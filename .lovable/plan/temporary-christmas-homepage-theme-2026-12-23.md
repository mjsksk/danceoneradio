# Temporary Christmas homepage theme

## Design
Add a full festive scene that complements the existing dark neon homepage:
- Slow, softly glowing snowfall.
- A curved string of purple and cyan fairy lights along the upper edges, with restrained warm highlights.
- Small hanging baubles, stars, and evergreen corner details framing the page rather than covering its content.
- Keep the centre clear so the station logo, now-playing information, and listening controls remain the focus.

Preserve the existing logo, lettering, layout, Gateway Flow background, navigation, ads, and audio behaviour. Decorations appear only on the homepage, with smaller and fewer ornaments on phones.

## Temporary schedule
Show the decorations once the update is published, then remove them automatically at the start of January 7, 2027, in the station's Los Angeles timezone. Removal restores the normal homepage without a page refresh or interrupting audio, including for a tab left open overnight.

## Implementation order
1. Create a self-contained decorative Christmas layer and add it to the homepage.
2. Add matching seasonal colour tokens and scoped styles without changing existing sitewide fonts or colours.
3. Add the January 7 expiry check and safe cleanup.
4. Check desktop and mobile presentation, interaction, motion preferences, and automatic removal.

## Technical details
- The homepage is composed in `src/pages/Index.tsx`; its opening section in `src/components/HeroSection.tsx` already includes Gateway Flow and listening controls.
- Use lightweight local CSS/SVG decorations and a bounded snowfall canvas, not external scripts, an iframe, or a new 3D scene. No generated media is needed for this treatment.
- Make the decorative layer non-interactive and hidden from assistive technology. Keep it below navigation, dialogs, consent notices, and audio controls.
- Honour reduced-motion preferences with static decorations and no moving snowfall. Pause animation when the document is hidden; clean up frames, observers, and timers on navigation or expiry.
- Reuse the existing station timezone convention, `America/Los_Angeles`, for the cutoff. Keep the expiry policy in a small pure helper and test the instant before and at the cutoff.
- No database, sign-in, tracking, or playback logic changes.

## Acceptance checks
- Desktop at 1280×1800 and mobile: festive framing is visible without obscuring content or creating horizontal overflow.
- Homepage links and listening controls remain clickable; navigation away removes the decorations.
- Reduced-motion mode has no snowfall or twinkling animation; hidden tabs stop animation work.
- Date tests verify the theme is visible before January 7 and absent from midnight onward in Los Angeles; a browser check verifies removal without reloading.
- Check the latest build results and run the relevant tests before reporting completion.
