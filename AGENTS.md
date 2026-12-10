# Project rules

- Create upcoming Wh0 session pages with the existing show generator and wire their feed entry, adjacent-session navigation, route, and sitemap together so each page is discoverable.
- Keep provided Wh0 cue timestamps in the page tracklist and mirror ordered artists/titles in `show_tracks` so the website and tracklist consumers agree.
- Create Future Dance Anthems pages with the existing generator, register their route, sitemap and dedicated-page feed lookup, and keep playback disabled until the official RSS audio exists; this preserves one permanent page per episode without guessed audio links.
- Keep the consent design preview presentation-only and reuse the Google CMP CSS classes; this lets layouts be reviewed without storing real choices or replacing the certified CMP.
- Initialize OpenAI measurement through the existing advertising consent adapter, deny unknown/GPC/CMP-refused choices, load nothing from OpenAI until Google's CMP has answered or is known not to apply (`gdprApplies: false`; in Lovable preview only, also a failed ad script or an elapsed grace period — public domains keep the pixel off without Google's answer), and disclose account-controlled matching in the consent notice; preserve existing pixel settings and never manually add customer identifiers to live-start events.
- Emit live-start conversions only inside the shared audio `playing` handler using a consumed user-intent marker; recovery events and unavailable pixels must never alter playback or replay old conversions.
- Keep episode recovery in the shared audio provider, driven by advancing media time with a bounded fresh-download retry and position restoration; source switches and manual pauses cancel stale work so a `play` request cannot leave silent playback or permanent loading.
- Route every automatic new-version page refresh through `decideUpdateReload`; a refresh may never happen after the visitor has interacted or while audio is active unless the tab is hidden and silent, so updates cannot stop playback.
- Render the homepage Gateway Flow as a local, decorative canvas with visibility/motion guards and cleanup, not the supplied demo iframe; this preserves playback controls and avoids unrelated third-party scripts.
- Build the Live Stage scene imperatively with plain three.js inside one effect, never with react-three-fiber JSX; the dev component tagger injects data-* props that crash R3F objects.
- Mark ad-free pages with the `useNoAds` hook, never CSS alone; Google forces its overlay ads visible with inline `!important`, which stylesheet rules cannot beat.
