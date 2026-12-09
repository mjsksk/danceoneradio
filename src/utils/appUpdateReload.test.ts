import { it } from 'node:test';
import assert from 'node:assert/strict';
import { decideUpdateReload } from './appUpdateReload';

it('lets an untouched page with no audio refresh for a new version', () => {
  assert.equal(decideUpdateReload({ userInteracted: false, audioActive: false, pageHidden: false }), 'reload-now');
});

it('never refreshes after the listener pressed Listen Live', () => {
  assert.equal(decideUpdateReload({ userInteracted: true, audioActive: true, pageHidden: false }), 'wait');
  assert.equal(decideUpdateReload({ userInteracted: true, audioActive: false, pageHidden: false }), 'wait');
});

it('never refreshes while audio plays, even in a background tab', () => {
  assert.equal(decideUpdateReload({ userInteracted: true, audioActive: true, pageHidden: true }), 'wait');
  assert.equal(decideUpdateReload({ userInteracted: false, audioActive: true, pageHidden: true }), 'wait');
});

it('refreshes a used page only once it is in the background and silent', () => {
  assert.equal(decideUpdateReload({ userInteracted: true, audioActive: false, pageHidden: true }), 'reload-now');
});
