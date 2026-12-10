import test from 'node:test';
import assert from 'node:assert/strict';
import { createAdSuppressor, type AdElementLike } from './adSuppression.ts';

const fakeAd = (value = '', priority = ''): AdElementLike & { read: () => string } => {
  let v = value, p = priority;
  return {
    style: {
      getPropertyValue: () => v,
      getPropertyPriority: () => p,
      setProperty: (_n, nv, np = '') => { v = nv; p = np; },
      removeProperty: () => { v = ''; p = ''; },
    },
    read: () => (v ? `${v}${p ? ' !' + p : ''}` : ''),
  };
};

test('an ad Google forces visible is hidden on an ad-free page', () => {
  const ad = fakeAd('block', 'important');
  createAdSuppressor().hide([ad]);
  assert.equal(ad.read(), 'none !important');
});

test('an ad Google shows again is hidden again', () => {
  const ad = fakeAd('block', 'important');
  const s = createAdSuppressor();
  s.hide([ad]);
  ad.style.setProperty('display', 'block', 'important');
  s.hide([ad]);
  assert.equal(ad.read(), 'none !important');
});

test('leaving the ad-free page gives every ad its original display back', () => {
  const forced = fakeAd('block', 'important');
  const plain = fakeAd();
  const s = createAdSuppressor();
  s.hide([forced, plain]);
  s.hide([forced, plain]);
  s.restore();
  assert.equal(forced.read(), 'block !important');
  assert.equal(plain.read(), '');
});
