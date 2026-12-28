import { it } from 'node:test';
import assert from 'node:assert/strict';
import {
  dedupeByEpisodeNumber,
  filterByDateKey,
  findAdjacentShowDate,
  getShowDateKeys,
  getStationDateKey,
  isDateKey,
} from './showTimeline';

it('filters shows by their exact Pacific broadcast date', () => {
  const items = [
    { name: '435', dateKey: '2026-12-18' },
    { name: '260', dateKey: '2026-12-18' },
    { name: '434', dateKey: '2026-12-14' },
  ];
  assert.deepEqual(
    filterByDateKey(items, '2026-12-18').map((item) => item.name),
    ['435', '260'],
  );
  assert.equal(filterByDateKey(items, null).length, 3);
});

it('uses the Pacific date across UTC and daylight-saving boundaries', () => {
  assert.equal(getStationDateKey('2026-12-19T01:00:00Z'), '2026-12-18');
  assert.equal(getStationDateKey('2026-12-18T18:00:00'), '2026-12-18');
  assert.equal(getStationDateKey('2026-07-04T06:59:00Z'), '2026-07-03');
});

it('keeps fresh RSS metadata when an archive episode has the same number', () => {
  const episodes = dedupeByEpisodeNumber([
    { episodeNumber: 435, title: 'RSS title' },
    { episodeNumber: 435, title: 'Archive title' },
    { episodeNumber: 434, title: 'Previous episode' },
  ]);
  assert.deepEqual(episodes.map((episode) => episode.title), ['RSS title', 'Previous episode']);
});

it('finds the previous and next days that actually have shows', () => {
  const dates = ['2026-12-25', '2026-12-04', '2026-12-18', '2026-12-18'];
  assert.equal(findAdjacentShowDate(dates, '2026-12-19', 'previous'), '2026-12-18');
  assert.equal(findAdjacentShowDate(dates, '2026-12-19', 'next'), '2026-12-25');
  assert.equal(findAdjacentShowDate(dates, '2026-12-25', 'next'), null);
});

it('validates date keys and lists only dates that actually have shows', () => {
  assert.equal(isDateKey('2026-02-29'), false);
  assert.equal(isDateKey('2028-02-29'), true);
  assert.deepEqual(
    getShowDateKeys(['2026-12-25', '2026-12-18', '2026-12-18', '', 'not-a-date']),
    ['2026-12-18', '2026-12-25'],
  );
});
