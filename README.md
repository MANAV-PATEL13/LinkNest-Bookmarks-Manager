# LinkNest

A free, independent, local-first bookmark dashboard inspired by the LumiList workflow. It includes site favicons, drag-and-drop bookmark and board organization, bookmark editing and trash/restore, pages, search, privacy mode, wallpaper/theme customization, browser bookmark import, and JSON backup/restore. It has no account, subscription, or paid feature gate. Your data stays in this browser profile unless you export it.

## Run as a web app

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the address printed by Vite.

## Install as a free Brave/Chrome new tab

1. Run `npm run build`.
2. Open `brave://extensions` (or `chrome://extensions`) and enable **Developer mode**.
3. Choose **Load unpacked** and select this project's `extension` folder.
4. Open a new tab to use the dashboard. The extension can read browser bookmarks only when you use its import option.

The dashboard keeps data in extension local storage for the extension build, or the site's local storage for the web build. Export a JSON backup to move your workspace to another browser profile. There is no cloud sync or paid service.

This is an independent implementation based on the behavior visible in the supplied LumiList extension. It does not include LumiList's private source code or backend services, and it cannot reproduce account-based sync or mobile apps.


## Developer

Created by [Manav Patel](https://github.com/MANAV-PATEL13).
