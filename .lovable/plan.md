# Make Show Drafts visible

## What I confirmed
- The live website's newsletter screen does not contain the Show Drafts interface; the supplied screenshot matches that older screen.
- The current project includes Show Drafts immediately above Subject Line in the Send Newsletter Campaign card.
- The episode 434 draft, "Future Dance Anthems 434 is out now," remains saved with Draft status.

## Steps
1. Publish the current project so the existing Show Drafts interface reaches the live website.
2. Sign in with the admin account and open `/admin`.
3. Scroll to Send Newsletter Campaign and confirm Show Drafts appears above Subject Line.
4. Confirm the episode 434 draft is listed, then select Open and verify its subject and email content load into the composer.
5. Do not send the campaign during verification.
6. If the list is still missing after publishing, inspect the browser's draft request and the `newsletter-draft-mario` function logs, then fix the specific failure found.

## Technical notes
- No database change is needed for the missing list.
- No newsletter code change is needed unless verification after publishing reveals another fault.
- Publishing updates the website; it does not send the draft.
