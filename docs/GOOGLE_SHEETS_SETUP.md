# Google Sheets & Apps Script Setup Guide

This guide explains how to connect the **Nico Coaching Classes** Admission Enquiry and Contact forms to a Google Sheet using Google Apps Script.

> **Important:** Do not mark the enquiry integration as live until you have completed these steps and verified a real row appearing in your Google Sheet.

---

## Step 1: Create the Google Sheet

1. Sign in to [Google Sheets](https://sheets.google.com/).
2. Create a new blank spreadsheet.
3. Rename the spreadsheet to:
   `Nico Coaching Classes - Enquiries`
4. Rename the first tab (sheet) to `Enquiries` (optional — `Code.gs` also creates/renames it automatically on the first submission).
5. The script automatically creates and freezes these columns in Row 1:
   - **A:** `Enquiry ID`
   - **B:** `Date & Time`
   - **C:** `Student Name`
   - **D:** `Parent Name`
   - **E:** `Phone Number`
   - **F:** `Class`
   - **G:** `Course`
   - **H:** `Message`
   - **I:** `Lead Source`
   - **J:** `Status` *(defaults to `New`)*

---

## Step 2: Add the Google Apps Script

1. Inside your Google Sheet, open **Extensions → Apps Script**.
2. Delete any placeholder code in `Code.gs`.
3. Copy the entire contents of [`apps-script/Code.gs`](../apps-script/Code.gs) from this repository and paste it into the Apps Script editor.
4. Click **Save** (or press `Ctrl + S`) and name the project `Nico Coaching Enquiries Backend`.

---

## Step 3: Deploy as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Configure the deployment:
   - **Description:** `v1 - Admission Enquiries`
   - **Execute as:** `Me` *(your Google account)*
   - **Who has access:** `Anyone`
4. Click **Deploy**.
5. When prompted, click **Authorize access**, choose your Google account, and approve permissions for Google Sheets.
6. Copy the generated **Web app URL** (it ends in `/exec`).

---

## Step 4: Configure the Frontend Environment

1. Copy `.env.example` to `.env` in the project root:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_ENQUIRY_ENDPOINT` to your Web app URL:
   ```env
   VITE_ENQUIRY_ENDPOINT=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
3. For Vercel deployments, add `VITE_ENQUIRY_ENDPOINT` under **Project Settings → Environment Variables** and redeploy.

---

## Step 5: Test Form Submission

1. Start the local dev server (`npm run dev`) or open your deployed site.
2. Navigate to `/admissions`.
3. Fill in all required fields with a valid 10-digit Indian mobile number (starting with `6`–`9`), accept the privacy consent checkbox, and click **Submit Admission Enquiry**.
4. Confirm:
   - The UI displays **Enquiry Submitted Successfully** along with a generated `NCC-YYYYMMDD-XXXX` Enquiry ID.
   - A new row appears in your `Nico Coaching Classes - Enquiries` Google Sheet with Status set to `New`.
   - Submitting the exact same mobile number and course again immediately is blocked with a duplicate-protection message.

---

## Troubleshooting

- **CORS / Fetch Errors:** Ensure `Who has access` is set to **Anyone** (not *Only myself*) and that you are using the `/exec` URL rather than `/dev`.
- **No Spreadsheet Access:** Verify you created the Apps Script from **Extensions → Apps Script** inside the target Google Sheet so `SpreadsheetApp.getActiveSpreadsheet()` binds to it.
- **After Editing `Code.gs`:** Always deploy a **New version** under **Deploy → Manage deployments** so changes take effect on the live `/exec` URL.
