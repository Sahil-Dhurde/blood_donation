# Blood Donation Portal (HTML, CSS, JS + Google Sheets)

A simple Blood Donation Portal built with plain **HTML, CSS, and JavaScript** that stores and reads donor registrations directly from a **Google Sheet** using Google Apps Script (no backend server required).

## Project Files

- `index.html` — Page structure, donor registration form, and registered donors table
- `style.css` — Clean responsive styling
- `script.js` — Form submission, blood-group filtering, and Google Sheets API calls (with local demo fallback)
- `google-apps-script.js` — Code to paste into Google Sheets Apps Script

## How to Connect Google Sheets (2-Minute Setup)

1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet (name it e.g. `Blood Donation Donors`).
2. In the top menu, click **Extensions → Apps Script**.
3. Delete any default code in `Code.gs` and paste the entire contents of `google-apps-script.js`.
4. Click **Save** (disk icon).
5. Click **Deploy → New deployment**.
6. Click the gear icon next to **Select type** and choose **Web app**.
7. Set:
   - **Description:** `Blood Donation API`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
8. Click **Deploy**, authorize permissions if asked, and copy the **Web app URL** (it ends in `/exec`).
9. Open `script.js` and replace `YOUR_GOOGLE_APPS_SCRIPT_URL` on line 2 with your copied URL:
   ```js
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_ID/exec";
   ```
10. Open `index.html` in your browser (or via VS Code Live Server).

> **Note:** Until you paste your Google Apps Script URL, the portal automatically runs in **Demo Mode** using browser `localStorage` so you can test the form and donor filter right away.

## How to Publish a Live URL on GitHub Pages

1. Go to [GitHub](https://github.com) and create a new **public** repository named **`blood-donation-portal`**.
2. Upload these project files (`index.html`, `style.css`, `script.js`, `README.md`) to the repository (using **Add file → Upload files** or `git push`).
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait ~1 minute and refresh **Settings → Pages** — your live URL will appear as:
   `https://<your-github-username>.github.io/blood-donation-portal/`
