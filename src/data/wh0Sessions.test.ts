import { it } from 'node:test';
import assert from 'node:assert/strict';
import { WH0_SESSIONS } from './wh0Sessions';

it('schedules session 258 with Rue Jay for Friday December 4 at the existing 6 PM Pacific slot', () => {
  const session = WH0_SESSIONS.find((show) => show.number === 258);
  assert.ok(session);
  assert.equal(session.broadcastDate, '2026-12-04T18:00:00');
  assert.equal(session.guest, 'Rue Jay');
});

it('schedules session 259 with Bad Intentions for Friday December 11 at 6 PM Pacific', () => {
  const session = WH0_SESSIONS.find((show) => show.number === 259);
  assert.ok(session);
  assert.equal(session.broadcastDate, '2026-12-11T18:00:00');
  assert.equal(session.guest, 'Bad Intentions');
});

it('schedules session 260 for Friday December 18 at 6 PM Pacific without an invented guest', () => {
  const session = WH0_SESSIONS.find((show) => show.number === 260);
  assert.ok(session);
  assert.equal(session.broadcastDate, '2026-12-18T18:00:00');
  assert.equal(session.guest, undefined);
});

it('schedules session 262 for Friday January 1, 2027 at 6 PM Pacific', () => {
  const session = WH0_SESSIONS.find((show) => show.number === 262);
  assert.ok(session);
  assert.equal(session.broadcastDate, '2027-01-01T18:00:00');
  assert.equal(session.guest, undefined);
});
