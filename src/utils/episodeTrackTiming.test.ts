import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { EPISODE_CUE_TIMES } from '@/data/episodeCueTimes';
import { getActiveTrackIndex, parseCueTimeToSeconds } from './episodeTrackTiming';

describe('parseCueTimeToSeconds', () => {
  it('parses MM:SS and HH:MM:SS timestamps', () => {
    assert.equal(parseCueTimeToSeconds('00:00'), 0);
    assert.equal(parseCueTimeToSeconds('03:50'), 230);
    assert.equal(parseCueTimeToSeconds('55:31'), 3331);
    assert.equal(parseCueTimeToSeconds('1:05:10'), 3910);
  });

  it('rejects invalid timestamps', () => {
    assert.equal(parseCueTimeToSeconds(''), null);
    assert.equal(parseCueTimeToSeconds('abc'), null);
    assert.equal(parseCueTimeToSeconds('03:75'), null);
    assert.equal(parseCueTimeToSeconds('-1:00'), null);
  });
});

describe('getActiveTrackIndex', () => {
  const ep435Cues = EPISODE_CUE_TIMES[435];

  it('matches Episode 435 track boundaries accurately', () => {
    assert.equal(getActiveTrackIndex(0, ep435Cues), 0);
    assert.equal(getActiveTrackIndex(229.9, ep435Cues), 0);
    assert.equal(getActiveTrackIndex(230, ep435Cues), 1);
    assert.equal(getActiveTrackIndex(3331, ep435Cues), 14);
    assert.equal(getActiveTrackIndex(3500, ep435Cues), 14);
  });

  it('returns -1 before the first cue or when cue times are missing', () => {
    assert.equal(getActiveTrackIndex(30, ['00:55', '04:10']), -1);
    assert.equal(getActiveTrackIndex(120, undefined), -1);
    assert.equal(getActiveTrackIndex(120, []), -1);
    assert.equal(getActiveTrackIndex(-5, ep435Cues), -1);
  });
});