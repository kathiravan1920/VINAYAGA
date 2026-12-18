# VINAYAGA TRADERS — Billing & Inventory

Windows desktop billing and stock-management app built with Electron.

## Features
- GST and normal billing
- Product, stock, purchase and customer records
- Sales reports and customer dues
- Backup and restore from Settings
- A4 and thermal print layouts

## Run locally
1. Install Node.js LTS.
2. Run `npm install` in this folder.
3. Run `npm start` to launch the desktop app.
4. Run `npm run dist` to build the Windows installer.

The installer is generated in `dist/`. Keep regular backups from Settings; data is stored locally on each computer and does not sync between devices.

## Windows installer from GitHub
Every push to `main` runs the Windows build workflow. When it completes, open the repository's **Actions** tab and download the `vinayaga-traders-windows-installer` artifact from the successful run.

Printer compatibility should be tested with the shop's actual A4/thermal printer before using it for live billing.
