import { it } from 'node:test';
import assert from 'node:assert/strict';
import { isChristmasThemeActive } from './christmasTheme';

it('keeps the Christmas decorations through January 6 in Los Angeles', () => {
  assert.equal(isChristmasThemeActive(Date.parse('2027-01-07T07:59:59.999Z')), true);
});
it('removes the Christmas decorations at midnight January 7 in Los Angeles', () => {
  assert.equal(isChristmasThemeActive(Date.parse('2027-01-07T08:00:00Z')), false);
});
it('does not bring back the temporary theme after its expiry', () => {
  assert.equal(isChristmasThemeActive(Date.parse('2027-12-25T12:00:00Z')), false);
});
