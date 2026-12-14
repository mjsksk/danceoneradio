import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildDraftHtml, decideDraft, parseLatestEpisode, pickNews } from './draft.ts';

const item = (n: number, enclosure: string) =>
  `<item><title>Anthems of the week ${n}</title><pubDate>Mon, 14 Dec 2026 15:42:54 +0000</pubDate>${enclosure}</item>`;
const AUDIO = '<enclosure url="https://media.example.com/434.mp3?a=1&amp;b=2" length="1" type="audio/mpeg" />';

test('a new show with official audio gets a draft, but only one per episode', () => {
  const episode = parseLatestEpisode(`<rss>${item(434, AUDIO)}${item(433, AUDIO)}</rss>`);
  assert.equal(episode?.number, 434);
  assert.equal(episode?.audioUrl, 'https://media.example.com/434.mp3?a=1&b=2');
  assert.equal(decideDraft(episode, [433]), 'create');
  assert.equal(decideDraft(episode, [433, 434]), 'exists');
});

test('no draft is made before the official audio is in the feed', () => {
  const episode = parseLatestEpisode(`<rss>${item(435, '')}${item(434, AUDIO)}</rss>`);
  assert.equal(episode?.number, 435);
  assert.equal(decideDraft(episode, []), 'no-audio');
  assert.equal(decideDraft(null, []), 'no-episode');
});

test('the draft carries the episode links and three news stories, top story first', () => {
  const news = pickNews([
    { title: 'Newest', source_name: 'A', source_url: 'https://a.example/1', published_at: '2026-12-11T12:00:00Z' },
    { title: 'Top <b>story</b> &#038; more', source_name: 'B', source_url: 'https://b.example/2', is_featured: true, published_at: '2026-12-10T12:00:00Z' },
    { title: 'Older', source_name: 'C', source_url: 'https://c.example/3', published_at: '2026-12-09T12:00:00Z' },
    { title: 'Oldest', source_name: 'D', source_url: 'javascript:alert(1)', published_at: '2026-12-01T12:00:00Z' },
  ]);
  assert.deepEqual(news.map((n) => n.title), ['Top <b>story</b> &#038; more', 'Newest', 'Older']);

  const html = buildDraftHtml(
    { number: 434, title: 'Anthems of the week 434', audioUrl: 'https://x/434.mp3', pubDate: 'Mon, 14 Dec 2026 15:42:54 +0000' },
    ['Hilel Lev', 'NERVO'],
    news,
  );
  assert.ok(html.includes('https://danceoneradio.com/episode/434'));
  assert.ok(html.includes('Listen to Episode 434'));
  assert.ok(html.includes('Released December 14, 2026.'));
  assert.ok(html.includes('names like Hilel Lev, NERVO, and more'));
  assert.ok(html.includes('Top &lt;b&gt;story&lt;/b&gt; &amp; more'));
  assert.ok(!html.includes('<b>story</b>'));
  assert.ok(!html.includes('Oldest'));
});

test('preparing a draft never sends email', () => {
  for (const file of ['index.ts', 'draft.ts']) {
    const source = readFileSync(new URL(`./${file}`, import.meta.url), 'utf8');
    assert.ok(!/resend|newsletter-campaign|newsletter_subscribers/i.test(source.replace(/^\s*\/\/.*$/gm, '')), `${file} must not send`);
  }
});
