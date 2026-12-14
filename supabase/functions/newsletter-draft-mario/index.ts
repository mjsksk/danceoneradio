import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import {
  FEED_URL,
  buildDraftHtml,
  buildSubject,
  decideDraft,
  parseLatestEpisode,
  pickArtists,
  pickNews,
} from './draft.ts';

// Prepares and stores newsletter drafts for new Mario shows. It never emails anyone:
// sending stays with the admin pressing Send in the composer.

const SOURCE_CAMPAIGN_ID = 'd4e8d65b-d0c6-4114-a7a8-2119e87444da';

const Body = z.discriminatedUnion('action', [
  z.object({ action: z.literal('list') }),
  z.object({ action: z.literal('check') }),
  z.object({
    action: z.literal('save'),
    id: z.string().uuid(),
    subject: z.string().trim().min(1).max(300),
    content: z.string().trim().min(1).max(500_000),
  }),
  z.object({
    action: z.literal('status'),
    id: z.string().uuid(),
    status: z.enum(['draft', 'sent', 'dismissed']),
  }),
]);

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const COLUMNS = 'id, episode_number, subject, content, status, created_at, updated_at';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) return json({ error: 'Unauthorized' }, 401);

    const url = Deno.env.get('SUPABASE_URL') ?? '';
    const authClient = createClient(url, Deno.env.get('SUPABASE_ANON_KEY') ?? '');
    const { data: userData, error: authError } = await authClient.auth.getUser(authHeader.replace('Bearer ', ''));
    if (authError || !userData?.user) return json({ error: 'Unauthorized' }, 401);

    const db = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
    const { data: isAdmin, error: roleError } = await db.rpc('has_role', { _user_id: userData.user.id, _role: 'admin' });
    if (roleError || !isAdmin) return json({ error: 'Forbidden - admin role required' }, 403);

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);
    const body = parsed.data;

    const listDrafts = async () => {
      const { data, error } = await db.from('newsletter_drafts').select(COLUMNS).order('episode_number', { ascending: false }).limit(20);
      if (error) throw error;
      return data ?? [];
    };

    if (body.action === 'list') return json({ drafts: await listDrafts() });

    if (body.action === 'save') {
      const { error } = await db.from('newsletter_drafts').update({ subject: body.subject, content: body.content }).eq('id', body.id);
      if (error) throw error;
      return json({ drafts: await listDrafts() });
    }

    if (body.action === 'status') {
      const { error } = await db.from('newsletter_drafts').update({ status: body.status }).eq('id', body.id);
      if (error) throw error;
      return json({ drafts: await listDrafts() });
    }

    // action === 'check'
    const feed = await fetch(`${FEED_URL}?t=${Date.now()}`, { headers: { 'User-Agent': 'DanceOneRadio/1.0' } });
    if (!feed.ok) return json({ error: 'The show feed could not be read right now' }, 502);
    const episode = parseLatestEpisode(await feed.text());

    const { data: existing, error: existingError } = await db.from('newsletter_drafts').select('episode_number');
    if (existingError) throw existingError;

    const decision = decideDraft(episode, (existing ?? []).map((r) => r.episode_number));
    if (decision !== 'create' || !episode) {
      return json({ result: decision, episode_number: episode?.number ?? null, drafts: await listDrafts() });
    }

    const [{ data: tracks }, { data: news }] = await Promise.all([
      db.from('show_tracks').select('artist').eq('episode_number', episode.number).order('track_order'),
      db.from('edm_news_articles').select('title, source_name, source_url, is_featured, published_at').order('published_at', { ascending: false }).limit(20),
    ]);

    const content = buildDraftHtml(episode, pickArtists(tracks ?? []), pickNews(news ?? []));
    const { error: insertError } = await db
      .from('newsletter_drafts')
      .upsert(
        { episode_number: episode.number, subject: buildSubject(episode.number), content, source_campaign_id: SOURCE_CAMPAIGN_ID },
        { onConflict: 'episode_number', ignoreDuplicates: true },
      );
    if (insertError) throw insertError;

    return json({ result: 'created', episode_number: episode.number, drafts: await listDrafts() });
  } catch (error) {
    console.error('newsletter-draft-mario failed:', error);
    return json({ error: 'Something went wrong preparing the draft' }, 500);
  }
});
