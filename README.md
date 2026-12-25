# LinkNest

LinkNest is a local-first bookmark dashboard that replaces the browser new tab with a visual workspace. Organize links into boards and pages, customize the look, and keep your workspace in the browser profile. No account or cloud service is required.

## Features

- Create multiple pages and organize bookmarks into boards. Rename, move, sort, search, edit, and remove bookmarks; removed items can be restored from Trash.
- Import bookmarks from the browser in the extension, or import an HTML export, JSON backup, or text file of URLs.
- Export and restore a JSON workspace backup.
- Add clock, stopwatch, countdown timer, and weather widgets to pages. Weather can use a searched city or your device location.
- Drag widgets from **Settings → Widgets** onto a page and resize them using their corner handles. Hover over a widget and select **×** to remove it.
- Customize each clock's text color with its color picker. Use the eye button to show or hide its background and the reset button to restore the default text color.
- Right-click a page tab to open **Page options**, or use the pin menu to select a page under **Page options**. Removed pages and their contents can be restored from Trash. LinkNest keeps at least one page.
- Follow the interactive welcome guide on first use to explore pages, boards, the bottom toolbar, and widgets. Reopen the guide from **Settings → Info**.
- Choose included wallpapers or use an image from your device. Set theme-specific wallpaper and adjust board color, opacity, blur, and dimming.
- Switch between dark and light themes, choose a display language, and tune layout and bookmark display settings.
- Use drag and drop, multi-select, keyboard shortcuts, privacy mode, and quick actions to manage the workspace.

## Run locally

Requirements: Node.js 20 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The web app stores workspace data in this browser's local storage. For a production build, run:

```sh
npm run build
```

The build is written to the `extension` directory.

## Install the browser extension

LinkNest is a Chromium extension that replaces the new tab page. To load it in Chrome or Brave:

1. Run `npm install` and `npm run build`.
2. Open `chrome://extensions` or `brave://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select the generated `extension` directory.
4. Open a new tab to use LinkNest.

The extension requests bookmark access for importing browser bookmarks, tab access for saving the current tab, and favicon access for bookmark icons. Browser bookmarks are read only when you choose the import action. The extension build stores its workspace in extension local storage.

## Share a build

You can distribute a ZIP for manual installation:

```powershell
npm run build
Compress-Archive -Path .\extension\* -DestinationPath .\LinkNest.zip -Force
```

Share the resulting ZIP. Recipients should extract it, open `chrome://extensions` or `brave://extensions`, enable **Developer mode**, and choose **Load unpacked**, selecting the extracted directory that contains `manifest.json`. Updates do not install automatically; after replacing the extracted files, click **Reload** on the extensions page.

## Data and privacy

LinkNest has no account or cloud sync. Workspace data stays in the current browser profile unless you export a backup. Device wallpaper images and weather location settings are kept in that browser as well. Weather data is retrieved from Open-Meteo; city search uses a geocoding service.

## Development

- `npm run dev` starts the Vite development server.
- `npm run build` creates the extension build in `extension/`.
- `npm run preview` serves the production build locally.
- `npm run format` formats the JavaScript, CSS, HTML, package file, and Vite config.

## License

See [LICENSE](LICENSE).

## Author

Created by [Manav Patel](https://github.com/MANAV-PATEL13).
