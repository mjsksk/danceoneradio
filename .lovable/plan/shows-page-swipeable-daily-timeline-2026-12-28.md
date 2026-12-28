# Shows page: swipeable daily timeline

## Experience

- Keep the current dark neon design, hero, show-type tabs, episode cards, playback, sharing, advertising, and latest-first ordering.
- Add a **Browse by date** panel between the show tabs and episode grid:

```text
[All Shows] [Future Dance Anthems] [Wh0 Plays Sessions]

Browse by date                                      [Calendar]
<  Mon 14   Tue 15   Wed 16   Thu 17  [Fri 18]  Sat 19   Sun 20  >

Friday, December 18, 2026 · 2 shows
```

- Provide a horizontally swipeable week strip:
  - Touch swiping on phones and trackpads, scroll snapping, and previous/next arrow buttons.
  - Days containing shows receive a small neon marker; the selected day uses the existing cyan/purple accent.
  - Moving through the strip changes the selected day without reloading the page or interrupting audio.
- Add a **Calendar** button using the existing Shadcn calendar inside a popover for jumping directly to any date. Give the calendar wrapper `pointer-events-auto` so it remains interactive.
- Keep the current latest-shows view as the default. Selecting a day filters the feed; **All dates** returns to the normal archive.
- Show the selected date and result count. For a day with no shows, display a clear empty state with **Previous show day** and **Next show day** actions instead of a dead end.
- Store the selection in the URL as `?date=YYYY-MM-DD`, alongside the existing `show` and `page` parameters, so filtered views are shareable and browser back/forward works. Changing show type or date resets pagination.
- Use Dance One Radio's Pacific broadcast date for filtering so episodes do not shift to another day based on the visitor's device timezone.

## Complete archive

- Add a checked-in Future Dance Anthems archive containing the existing 47 dedicated episode pages, using their saved titles, dates, and audio URLs.
- Merge that archive with the latest RSS episodes and Wh0 sessions, deduplicating by episode number and letting RSS supply fresher metadata when both exist.
- Make the archive the source for dedicated-page links on the Shows page, so older episodes such as episode 400 become discoverable even though the RSS feed currently contains only 10 items.
- Update `scripts/new-show.ts` so each newly generated Future Dance Anthems page is added to the same archive automatically.
- No database or schema changes are needed.

## Technical details

- Add `src/components/shows/ShowDateNavigator.tsx` for the swipeable date strip, arrows, calendar popover, and empty-day navigation controls.
- Add `src/utils/showTimeline.ts` with pure helpers for Pacific date keys, date filtering, available-day navigation, and archive deduplication.
- Add `src/utils/showTimeline.test.ts` using the project's `node:test` style. Cover exact-day filtering, timezone boundaries, duplicate RSS/archive episodes, and previous/next available show days.
- Add `src/data/fdaArchive.ts` and update `src/pages/Shows.tsx` to use the archive, timeline filtering, and URL state.
- Reuse `src/lib/broadcastTime.ts`, `src/components/ui/calendar.tsx`, and `src/components/ui/popover.tsx` rather than introducing another date library.

## Verification

- Run the unit tests and confirm the build/typecheck is clean.
- In the running app, verify the default Shows view still opens with the latest episodes.
- Verify `?date=2026-12-18` shows Future Dance Anthems 435 and Wh0 session 260 under **All Shows**, then only the correct episode under each show-type tab.
- Verify an older date opens its archived episode, an empty date offers working previous/next show-day actions, and direct URL loading plus browser back/forward preserve the selected date.
- Check touch-width swiping, arrow navigation, calendar selection, and the empty state at mobile and desktop sizes.
- Start playback, change dates and tabs, and confirm playback continues without interruption.
