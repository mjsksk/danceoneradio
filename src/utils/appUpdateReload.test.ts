import { expect, test } from 'bun:test';
import { decideUpdateReload } from './appUpdateReload';

test('an untouched page with no audio may refresh for a new version', () => {
  expect(decideUpdateReload({ userInteracted: false, audioActive: false, pageHidden: false })).toBe('reload-now');
});

test('never refreshes after the listener pressed Listen Live', () => {
  expect(decideUpdateReload({ userInteracted: true, audioActive: true, pageHidden: false })).toBe('wait');
  expect(decideUpdateReload({ userInteracted: true, audioActive: false, pageHidden: false })).toBe('wait');
});

test('never refreshes while audio plays, even in a background tab', () => {
  expect(decideUpdateReload({ userInteracted: true, audioActive: true, pageHidden: true })).toBe('wait');
  expect(decideUpdateReload({ userInteracted: false, audioActive: true, pageHidden: true })).toBe('wait');
});

test('a used page refreshes only once it is in the background and silent', () => {
  expect(decideUpdateReload({ userInteracted: true, audioActive: false, pageHidden: true })).toBe('reload-now');
});
