# LinkNest

LinkNest is a free, local-first bookmark dashboard for Chrome and Brave. Replace your new tab with a personal workspace of pages, boards, bookmarks, and widgets.

**Version 5.1.1** | [MIT License](LICENSE) | [GitHub repository](https://github.com/MANAV-PATEL13/LinkNest-Bookmarks-Manager)

## Preview

### Home dashboard

![LinkNest home dashboard with boards, clock, and a black hole wallpaper](assets/linknest-home-preview.webp)

### Settings

![LinkNest settings with project information and contact details](assets/linknest-settings-preview.webp)

## Features

- **Pages and boards** - Create and pin pages, rename and move boards, and organize your workspace. Right-click a page tab or use the pin menu to open Page options.
- **Bookmarks** - Add and edit links, search your workspace, select multiple bookmarks, and open board links together.
- **Widgets** - Place and resize clocks, weather, stopwatches, and countdown timers. Use the eye control to show or hide widget backgrounds.
- **Personalization** - Choose light or dark mode, select a bundled wallpaper or upload your own, and adjust board appearance. Clock text color can be customized per clock.
- **Backup and recovery** - Import browser bookmarks or supported files, export a JSON workspace backup, and restore removed items from Trash.
- **Help & Guide** - Search guide steps and common questions in Settings, or start an interactive walkthrough.

## Install in Chrome or Brave

### From the ZIP

1. Extract [linknest.zip](linknest.zip) into a folder you can keep.
2. Open `chrome://extensions` or `brave://extensions`.
3. Enable **Developer mode**, then select **Load unpacked**.
4. Select the extracted folder containing `manifest.json`.
5. Open a new tab.

To update an unpacked installation, replace the extracted files with the new build and select **Reload** on the extensions page.

### From source

Install Node.js 20 or newer, then run

```sh
npm install
npm run build
```

Load the generated `extension/` folder using the steps above.

## Quick start

1. Use **+** in the top navigation to create a page.
2. Select **Add Board** and add bookmarks to the board.
3. Open **Settings > Widgets**, then drag a widget preview onto the page. Drag its corner handle to resize it.
4. Open the bottom toolbar for search, import, export, wallpapers, and Trash.
5. Visit **Settings > Help & Guide** for searchable instructions and answers.

## Local development

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the Chromium extension in `extension/` |
| `npm run preview` | Preview the production build |
| `npm run format` | Format project source files |

To create a new installation archive in PowerShell

```powershell
npm run build
Compress-Archive -Path .\extension\* -DestinationPath .\linknest.zip -Force
```

## Data and privacy

Workspace data stays in the current browser profile. The extension uses local extension storage and the web development version uses browser local storage. There is no account or cloud sync. Export a backup before clearing browser or extension data.

The extension requests bookmark access for import, tab access for saving the current tab, and favicon access for bookmark icons. Weather requests use Open-Meteo and its geocoding service. Device location is requested only when you choose the location option.

## License

Distributed under the [MIT License](LICENSE).

## Author

**Manav Patel**

- GitHub - [MANAV-PATEL13](https://github.com/MANAV-PATEL13)
- Email - [manavjpatel2006@gmail.com](mailto:manavjpatel2006@gmail.com)
- Mobile - [+91 93277 15972](tel:+919327715972)
