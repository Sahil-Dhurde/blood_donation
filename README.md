# Blood Donation Portal (HTML, CSS, JS + Google Sheets)

A simple Blood Donation Portal built with plain **HTML, CSS, and JavaScript** that stores and reads donor registrations directly from a **Google Sheet** using Google Apps Script (no backend server required).

## Project Structure

```text
Blood_Donation/
├── index.html             # Main portal page, registration form, and donor list
├── style.css              # Responsive red/white styling
├── script.js              # Form submission, blood-group filter, Google Sheets API
├── google-apps-script.js  # Backend script to paste into Google Sheets Apps Script
├── vercel.json            # Vercel static hosting & security header config
├── .vercelignore          # Excludes non-public files (Apps Script, docs) from Vercel
├── .gitignore             # Excludes local/Vercel temp files from Git
└── README.md              # Setup and deployment guide
```

## How to Connect Google Sheets (2-Minute Setup)

1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet.
2. Click **Extensions → Apps Script**.
3. Delete any default code in `Code.gs` and paste the entire contents of `google-apps-script.js`.
4. Click **Save**, then **Deploy → New deployment → Web app**.
5. Set **Execute as:** `Me` and **Who has access:** `Anyone`, then click **Deploy** and copy the `/exec` URL.
6. Paste the URL into `GOOGLE_SCRIPT_URL` at line 2 of `script.js`.

## How to Deploy on Vercel (Recommended)

1. Push the project to GitHub:
   ```bash
   git add .
   git commit -m "Configure project for Vercel deployment"
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New… → Project** and import your **`blood_donation`** repository.
4. Keep the defaults (**Framework Preset:** `Other`, **Root Directory:** `./`, **Build Command:** empty, **Output Directory:** empty) and click **Deploy**.
5. Vercel will publish your live public URL (e.g. `https://blood-donation-xxx.vercel.app`) in ~30 seconds, and every future `git push` will auto-redeploy.
