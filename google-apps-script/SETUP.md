# RLH Google Apps Script email + spreadsheet setup

This Apps Script creates its own Google spreadsheet the first time a submission arrives. It stores buyer enquiries and newsletter subscribers, sends notifications to rusticalineageheritage@gmail.com, and sends acknowledgement emails to the submitter.

## One-time setup (using the free Gmail account)
1. Sign in to https://script.google.com/ using rusticalineageheritage@gmail.com.
2. Choose **New project**. Name it **RLH Website Forms**.
3. Replace the starter code in Code.gs with the contents of this repository file: `google-apps-script/Code.gs`.
4. Save the project.
5. Select **Deploy → New deployment**.
6. Click the gear beside “Select type”, choose **Web app**.
7. Set **Execute as: Me** and **Who has access: Anyone**. This is required so public website visitors can submit forms; the script validates fields and uses a hidden honeypot.
8. Click Deploy, review the permissions, and authorize Sheets and email access using the RLH Gmail account.
9. Copy the Web app URL ending in `/exec`.

## Vercel environment variable
In Vercel → RLH project → Settings → Environment Variables, add:
- Name: `GOOGLE_APPS_SCRIPT_URL`
- Value: the deployed Apps Script `/exec` URL

Apply to Production (and Preview if desired), then redeploy.

## Result
The first valid submission creates a Google spreadsheet named **RLH Buyer Enquiries & Newsletter** in the same Google account, with tabs **Buyer Enquiries** and **Newsletter Subscribers**. Internal alerts go to rusticalineageheritage@gmail.com. The spreadsheet URL is included in notification emails.

## Important
- Keep the deployment URL in Vercel environment variables, not in public source code.
- Do not share the spreadsheet publicly. It is owned by the Gmail account that authorizes the script.
- Apps Script and consumer Gmail have daily quotas and anti-abuse limits. This is intended for modest launch volume, not bulk marketing.
- Newsletter consent is recorded. Before sending promotional campaigns, use an unsubscribe process and comply with applicable privacy and anti-spam requirements.
- After changing Code.gs, create a new deployment version (Deploy → Manage deployments → Edit → New version).
