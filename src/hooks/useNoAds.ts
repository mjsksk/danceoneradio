import { useEffect } from 'react';
import { AD_ELEMENT_SELECTOR, createAdSuppressor } from '@/utils/adSuppression';

type AdsWindow = Window & { adsbygoogle?: unknown[] & { pauseAdRequests?: number } };

/** Keeps a page free of Google ads while `active`, and gives them back afterwards. */
export const useNoAds = (active: boolean, tag = 'true') => {
  useEffect(() => {
    if (!active) return;
    const w = window as AdsWindow;
    const suppressor = createAdSuppressor();
    const sweep = () => suppressor.hide(document.querySelectorAll<HTMLElement>(AD_ELEMENT_SELECTOR));

    document.body.setAttribute('data-no-ads', tag);
    try {
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.pauseAdRequests = 1;
    } catch { /* ads unavailable: nothing to pause */ }

    sweep();
    const observer = new MutationObserver(sweep);
    observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'data-anchor-status', 'data-vignette-loaded'] });
    const timer = window.setInterval(sweep, 1000);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      suppressor.restore();
      if (document.body.getAttribute('data-no-ads') === tag) document.body.removeAttribute('data-no-ads');
      try { if (w.adsbygoogle) w.adsbygoogle.pauseAdRequests = 0; } catch { /* ignore */ }
    };
  }, [active, tag]);
};
