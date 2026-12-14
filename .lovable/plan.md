# Newsletter drafts for new Future Dance Anthems with Mario shows

## What you get

- Each time a new Mario show appears in the official show feed, a newsletter email is prepared for it and saved as a draft in your Newsletter section.
- Nothing is ever sent automatically. A draft only goes out when you open it and press Send yourself.
- The first draft will be for episode 434, so you can judge the result straight away.

## What each draft looks like

It follows your last sent email ("New Windows, iOS and Android apps are out now", March 23), with the same dark design, header, buttons and footer:

1. Hidden preview line: "Episode 434 of Future Dance Anthems is ready to play."
2. Top block: "New Release Update" label, the episode as the headline, and a short intro.
3. New Episode block: episode title, release date, a sentence naming some of the artists in the show, and the "Listen to Episode 434" and "Browse Shows" buttons. Like the last email, the full track list is left out.
4. Music News block (new): the three latest stories from your News section, top story first, each with its headline, source and a "Read more" link, plus a "More news" button.
5. Footer: danceoneradio.com, Shows and the episode link.

Left out of the copied layout, because they belonged to that one announcement: the Windows app sections and the "Pulse and Cosmos" section. Say so if you want either kept.

Subject line: "Future Dance Anthems 434 is out now" (editable).

## How you review and send

- The Newsletter section gets a "Drafts" list above the composer, showing each draft's episode, date created and status (Draft, Sent or Dismissed).
- "Open" loads the draft into the existing composer, where you can edit the subject and the email, preview it, and send yourself a test.
- "Save changes" keeps your edits on the draft. "Send" works exactly as today and then marks the draft as Sent. "Dismiss" hides a draft you do not want.
- A "Check for new show" button prepares a draft on demand.

## When drafts are created

- The check runs when you open the Newsletter section, and when you press "Check for new show". It makes no draft when one already exists for that episode, so you never get duplicates.
- A draft is made only once the show's official audio is in the feed, so the Listen button always works.

## Build steps

1. Add storage for drafts, visible to admins only.
2. Add the draft builder: reads the newest Mario episode from the official feed, takes the artists from the episode's saved track list, picks the three latest news stories, and fills the email layout.
3. Add the Drafts list and the Open, Save, Dismiss and "Check for new show" actions to the Newsletter section; mark a draft Sent after a real send.
4. Create the episode 434 draft and check it: preview, links, test email to your admin address, and that no second draft appears on a repeat check.
5. Add tests for the rules: one draft per episode, no draft without official audio, drafts never send by themselves.

## Technical details

- New table `newsletter_drafts`: `episode_number` (unique), `subject`, `content`, `status` (`draft` | `sent` | `dismissed`), `source_campaign_id`, timestamps; grants plus RLS limited to `has_role(auth.uid(), 'admin')`.
- New edge function `newsletter-draft-mario` (`verify_jwt = true`, server-side admin check like `newsletter-campaign`): fetches the blubrry feed, requires a non-empty enclosure, reads `show_tracks` and `edm_news_articles` (featured first, then newest), renders the layout, inserts with conflict-ignore on `episode_number`.
- The email layout is a template file in the function, taken from campaign `d4e8d65b` with the app-specific blocks removed and a news block added; all feed and news text is HTML-escaped.
- `NewsletterCampaign.tsx`: drafts list, load into existing `subject`/`content` state, save, dismiss; after a successful non-test send, set status `sent`. `newsletter-campaign` sending logic is unchanged.
- No scheduled job is added; the check is triggered by opening the section.

## Optional ideas

- A once-a-day background check, with a notification to you when a new draft is waiting, so you do not have to open the Newsletter section first.
- Include the full track list as a collapsible-style block at the bottom of the email.
