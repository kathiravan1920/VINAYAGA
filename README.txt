VINAYAGA TRADERS BILLING - DESKTOP APP (Windows)

Build the installer (needs internet ONLY for this one time):
1. Install Node.js (LTS) from https://nodejs.org
2. Unzip this folder. Open it, click the address bar, type cmd, press Enter.
3. Run:   npm install
4. Test:  npm start          (the app window should open)
5. Build: npm run dist       (takes a few minutes)
6. Installer appears in the "dist" folder: "Vinayaga Traders Billing Setup 1.0.0.exe"
   Copy it to the shop computer and install. After that it works fully offline.

Notes:
- Data is saved inside the app on that computer. Use Settings > Copy backup every day.
- Printing (A4 / thermal) uses the normal Windows print window.
- Not tested on a real printer yet.