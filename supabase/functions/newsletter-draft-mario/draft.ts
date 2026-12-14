/**
 * Pure builders for Future Dance Anthems newsletter drafts.
 * Layout follows the sent campaign d4e8d65b ("New Windows, iOS and Android apps are out now"),
 * minus its app-specific blocks, plus a Music News block.
 * No network, database or email calls live here: a draft is only ever text to review.
 */

export const SITE = 'https://danceoneradio.com';
export const FEED_URL = 'https://feeds.blubrry.com/feeds/biggest_tunes_with_mario_135.xml';

export interface FeedEpisode {
  number: number;
  title: string;
  audioUrl: string;
  pubDate: string;
}

export interface NewsItem {
  title: string;
  source_name: string;
  source_url: string;
  is_featured?: boolean;
  published_at: string;
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export const decodeEntities = (s: string): string =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_m, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);

export const escapeHtml = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const safeUrl = (url: string): string => (/^https?:\/\//i.test(url) ? escapeHtml(url) : `${SITE}/news`);

/** Newest numbered episode in the feed; audioUrl is '' when the official audio is not there yet. */
export const parseLatestEpisode = (xml: string): FeedEpisode | null => {
  let latest: FeedEpisode | null = null;
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const item = m[1];
    const title = decodeEntities(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '').trim();
    const number = Number(title.match(/(\d{2,4})\s*$/)?.[1]);
    if (!Number.isInteger(number) || number <= 0) continue;
    const audioUrl = decodeEntities(item.match(/<enclosure[^>]*\burl="([^"]*)"/)?.[1] ?? '').trim();
    const pubDate = (item.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? '').trim();
    if (!latest || number > latest.number) latest = { number, title, audioUrl, pubDate };
  }
  return latest;
};

export type DraftDecision = 'create' | 'no-episode' | 'no-audio' | 'exists';

/** One draft per episode, and none before the official audio exists. */
export const decideDraft = (episode: FeedEpisode | null, existingEpisodeNumbers: number[]): DraftDecision => {
  if (!episode) return 'no-episode';
  if (!/^https?:\/\//i.test(episode.audioUrl)) return 'no-audio';
  if (existingEpisodeNumbers.includes(episode.number)) return 'exists';
  return 'create';
};

/** First few distinct artists in running order. */
export const pickArtists = (tracks: { artist: string }[], max = 6): string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of tracks) {
    const name = (t.artist ?? '').trim();
    const key = name.toLowerCase();
    if (!name || seen.has(key)) continue;
    seen.add(key);
    out.push(name);
    if (out.length === max) break;
  }
  return out;
};

/** Top story first, then newest. */
export const pickNews = (items: NewsItem[], max = 3): NewsItem[] =>
  [...items]
    .sort((a, b) => Number(!!b.is_featured) - Number(!!a.is_featured) || b.published_at.localeCompare(a.published_at))
    .slice(0, max);

const longDate = (value: string): string => {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
};

export const buildSubject = (n: number): string => `Future Dance Anthems ${n} is out now`;

const button = (href: string, label: string, primary: boolean): string =>
  `<td style="${primary ? 'background:#35F5F0;' : 'border:1px solid #31538B; background:#111A31;'} border-radius:10px;">
                    <a href="${href}" target="_blank" style="display:inline-block; padding:12px 16px; font-size:13px; font-weight:bold; color:${primary ? '#04101D' : '#EAF0FF'}; text-decoration:none; font-family:Arial,Helvetica,sans-serif;">${label}</a>
                  </td>`;

const CARD = 'width:600px; max-width:600px; background:#0A1020; border:1px solid #182344; border-radius:18px;';
const SPACER = '<div style="height:12px; line-height:12px;">&nbsp;</div>';

export const buildDraftHtml = (episode: FeedEpisode, artists: string[], news: NewsItem[]): string => {
  const n = episode.number;
  const episodeUrl = `${SITE}/episode/${n}`;
  const released = longDate(episode.pubDate);
  const names = artists.map(escapeHtml).join(', ');
  const intro = names
    ? `Your clubbers' guide to the weekend is back. Episode ${n} brings fresh dance energy with names like ${names}, and more.`
    : `Your clubbers' guide to the weekend is back. Episode ${n} is ready with a fresh set of dance anthems.`;

  const newsRows = news
    .map((item) => {
      const date = longDate(item.published_at);
      const url = safeUrl(item.source_url);
      return `<tr>
                  <td style="padding:14px 16px; background:#111A31; border:1px solid #243254; border-radius:12px; font-family:Arial,Helvetica,sans-serif;">
                    <div style="font-size:11px; text-transform:uppercase; letter-spacing:1.2px; color:#9EB1FF; margin:0 0 6px 0;">${escapeHtml(decodeEntities(item.source_name))}${date ? ` &bull; ${date}` : ''}</div>
                    <div style="font-size:16px; line-height:1.4; font-weight:bold; margin:0 0 8px 0;"><a href="${url}" target="_blank" style="color:#FFFFFF; text-decoration:none;">${escapeHtml(decodeEntities(item.title))}</a></div>
                    <a href="${url}" target="_blank" style="font-size:13px; font-weight:bold; color:#35F5F0; text-decoration:none;">Read more &rarr;</a>
                  </td>
                </tr>
                <tr><td style="height:8px; line-height:8px;">&nbsp;</td></tr>`;
    })
    .join('\n                ');

  const newsBlock = news.length
    ? `${SPACER}

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="${CARD}">
          <tr>
            <td style="padding:22px 24px 24px; font-family:Arial,Helvetica,sans-serif;">
              <div style="font-size:13px; line-height:1.2; letter-spacing:1.5px; text-transform:uppercase; color:#35F5F0; margin:0 0 10px 0;">Music News</div>
              <div style="font-size:26px; line-height:1.2; font-weight:bold; color:#FFFFFF; margin:0 0 14px 0;">This week in dance music</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px 0;">
                ${newsRows}
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${button(`${SITE}/news`, 'More News', false)}</tr></table>
            </td>
          </tr>
        </table>`
    : '';

  return `<div style="display:none; max-height:0; overflow:hidden; opacity:0; mso-hide:all;">
    Episode ${n} of Future Dance Anthems is ready to play.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0; padding:0; background:#050711;">
    <tr>
      <td align="center" style="padding:18px 10px 24px;">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="${CARD} overflow:hidden;">
          <tr>
            <td>
              <img src="${SITE}/lovable-uploads/c8f83eb5-b5ed-4bfd-88eb-604ca3cd2fe8.png" width="600" alt="Dance One Radio newsletter header" style="display:block; width:100%; max-width:600px; height:auto; border:0;">
            </td>
          </tr>
          <tr>
            <td style="padding:24px 24px 22px; font-family:Arial,Helvetica,sans-serif;">
              <div style="font-size:12px; line-height:1.2; letter-spacing:1.8px; text-transform:uppercase; color:#35F5F0; margin:0 0 10px 0;">New Release Update</div>
              <div style="font-size:31px; line-height:1.12; font-weight:bold; margin:0 0 12px 0;">
                <span style="color:#35F5F0;">Future Dance Anthems</span>
                <span style="color:#B679FF;"> Episode ${n}</span>
              </div>
              <div style="font-size:15px; line-height:1.7; color:#D7DDFF; margin:0 0 18px 0;">
                The latest Future Dance Anthems with Mario session is ready to play${news.length ? ', and we have rounded up the newest dance music headlines for you too' : ''}.
              </div>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  ${button(episodeUrl, `Open Episode ${n}`, true)}
                </tr>
              </table>
            </td>
          </tr>
        </table>

        ${SPACER}

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="${CARD} overflow:hidden;">
          <tr>
            <td>
              <img src="${SITE}/lovable-uploads/mario-show.jpg" width="600" alt="Future Dance Anthems with Mario" style="display:block; width:100%; max-width:600px; height:auto; border:0;">
            </td>
          </tr>
          <tr>
            <td style="padding:22px 24px 24px; font-family:Arial,Helvetica,sans-serif;">
              <div style="font-size:13px; line-height:1.2; letter-spacing:1.5px; text-transform:uppercase; color:#B679FF; margin:0 0 10px 0;">New Episode</div>
              <div style="font-size:27px; line-height:1.2; font-weight:bold; margin:0 0 10px 0;">
                <span style="color:#35F5F0;">Anthems of the week</span>
                <span style="color:#FFFFFF;"> ${n}</span>
              </div>
              <div style="font-size:14px; line-height:1.7; color:#D7DDFF; margin:0 0 14px 0;">
                ${intro}
              </div>
              <div style="font-size:13px; line-height:1.6; color:#9FB0E9; margin:0 0 18px 0;">
                ${released ? `Released ${released}. ` : ''}We kept this email clean and skipped the full track list, so you can jump straight to the episode page.
              </div>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  ${button(episodeUrl, `Listen to Episode ${n}`, true)}
                  <td style="width:10px;">&nbsp;</td>
                  ${button(`${SITE}/shows`, 'Browse Shows', false)}
                </tr>
              </table>
            </td>
          </tr>
        </table>

        ${newsBlock}

        ${SPACER}

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px; max-width:600px; background:#070A12; border:1px solid #182344; border-radius:18px;">
          <tr>
            <td style="padding:16px 18px; font-family:Arial,Helvetica,sans-serif; text-align:center;">
              <div style="font-size:12px; line-height:1.6; color:#AFC0FF; margin:0 0 8px 0;">Dance One Radio keeps the stream moving.</div>
              <div style="font-size:12px; line-height:1.6; color:#AFC0FF; margin:0;">
                <a href="${SITE}" target="_blank" style="color:#35F5F0; text-decoration:none;">danceoneradio.com</a>
                &nbsp;|&nbsp;
                <a href="${SITE}/shows" target="_blank" style="color:#35F5F0; text-decoration:none;">Shows</a>
                &nbsp;|&nbsp;
                <a href="${episodeUrl}" target="_blank" style="color:#35F5F0; text-decoration:none;">Episode ${n}</a>
              </div>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>`;
};
