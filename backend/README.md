# N2I website backend

Free to run. Uses a Google Sheet and Google Apps Script under the info@beevif.org account.

## What it does

- Saves every form to its own tab: Applications, Volunteers, Partners, Donation pledges, Messages, Newsletter.
- Emails info@beevif.org each time a form arrives. Replying to that email replies to the person who filled it in.
- Newsletter sign-ups are saved once per email address.
- Blocks bots (hidden field), repeat submissions (one per minute per email) and spreadsheet formula injection.

## Set up (about 10 minutes)

1. Sign in to Google as info@beevif.org and create a new Google Sheet called "N2I website submissions".
2. Copy the Sheet ID from its address: the long code between `/d/` and `/edit`.
3. In the Sheet, open Extensions > Apps Script. Delete the sample code and paste in `google-apps-script.gs`.
4. Replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with the Sheet ID. Save.
5. Click Deploy > New deployment > Web app. Set "Execute as" to Me and "Who has access" to Anyone. Deploy and approve the permissions.
6. Copy the web app URL (it ends in `/exec`).
7. Open `n2i-backend.js` in the website files and paste the URL into `endpoint: ''`.

Until step 7 is done, the forms and newsletter open the visitor's email app addressed to info@beevif.org instead.

## Keep it safe

- Share the Sheet only with staff who need it. It holds children's and guardians' details.
- After changing the script, use Deploy > Manage deployments > Edit > New version, or the change will not go live.
- To unsubscribe someone, delete their row in the Newsletter tab.
