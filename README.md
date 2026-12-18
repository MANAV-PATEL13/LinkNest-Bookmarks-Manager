# LinkNest

![LinkNest dashboard preview](assets/linknest-preview.webp)

A free, independent, local-first bookmark dashboard inspired by the LumiList workflow. It includes site favicons, drag-and-drop bookmark and board organization, bookmark editing and trash/restore, pages, search, privacy mode, wallpaper/theme customization, browser bookmark import, and JSON backup/restore. It has no account, subscription, or paid feature gate. Your data stays in this browser profile unless you export it.

I built LinkNest as a free alternative to LumiList because I wanted this kind of bookmark dashboard without paying a monthly subscription. The extension is available as a direct ZIP download, so you can install it manually for free.

## Run as a web app

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the address printed by Vite.

## Install as a free Brave/Chrome new tab

1. Run `npm run build`.
2. Open `brave://extensions` (or `chrome://extensions`) and enable **Developer mode**.
3. Choose **Load unpacked** and select this project's `extension` folder.
4. Open a new tab to use the dashboard. The extension can read browser bookmarks only when you use its import option.

## Share it for free

You can share LinkNest without publishing it to the Chrome Web Store. Recipients will need to install it manually, and updates will not install automatically.

[Download the LinkNest extension ZIP](linknest.zip)

1. Build the extension:
   ```powershell
   npm run build
   ```
2. Create a ZIP containing the contents of the `extension` folder:
   ```powershell
   Compress-Archive -Path .\extension\* -DestinationPath .\LinkNest.zip -Force
   ```
3. Upload the ZIP as a GitHub Release asset or share it from another download page. The repository also includes a [direct ZIP download](linknest.zip).
4. Recipients download and extract the ZIP, open `brave://extensions` or `chrome://extensions`, enable **Developer mode**, and choose **Load unpacked**. They must select the extracted folder containing `manifest.json`.

To update, replace the extracted files with the new release and click **Reload** for LinkNest on the browser's extensions page.

The dashboard keeps data in extension local storage for the extension build, or the site's local storage for the web build. Export a JSON backup to move your workspace to another browser profile. There is no cloud sync or paid service.

This is an independent implementation based on the behavior visible in the supplied LumiList extension. It does not include LumiList's private source code or backend services, and it cannot reproduce account-based sync or mobile apps.


## Developer

Created by [Manav Patel](https://github.com/MANAV-PATEL13).
