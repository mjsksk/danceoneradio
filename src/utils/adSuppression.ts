// Google sets `display: … !important` inline on its overlay ads, which beats any
// stylesheet rule. Pages that must stay ad-free therefore hide ad elements inline
// and put the original value back when the visitor leaves.

export const AD_ELEMENT_SELECTOR = [
  'ins.adsbygoogle',
  '.adsbygoogle-noablate',
  '.google-auto-placed',
  '[data-anchor-status]',
  '[data-vignette-loaded]',
  'iframe[id^="aswift_"]',
  'iframe[src*="googlesyndication"]',
  'iframe[src*="doubleclick"]',
  '[id^="google_ads"]',
].join(',');

type StyleLike = {
  getPropertyValue(name: string): string;
  getPropertyPriority(name: string): string;
  setProperty(name: string, value: string, priority?: string): void;
  removeProperty(name: string): unknown;
};
export type AdElementLike = { style: StyleLike };

type Saved = { value: string; priority: string };

export const createAdSuppressor = () => {
  const saved = new Map<AdElementLike, Saved>();

  const hide = (elements: Iterable<AdElementLike>) => {
    for (const el of elements) {
      const { style } = el;
      const hidden = style.getPropertyValue('display') === 'none' && style.getPropertyPriority('display') === 'important';
      if (hidden) continue;
      if (!saved.has(el)) {
        saved.set(el, { value: style.getPropertyValue('display'), priority: style.getPropertyPriority('display') });
      }
      style.setProperty('display', 'none', 'important');
    }
  };

  const restore = () => {
    saved.forEach(({ value, priority }, el) => {
      if (value) el.style.setProperty('display', value, priority);
      else el.style.removeProperty('display');
    });
    saved.clear();
  };

  return { hide, restore };
};
