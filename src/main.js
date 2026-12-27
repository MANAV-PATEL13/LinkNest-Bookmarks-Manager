import { createI18n, languages } from './features/i18n.js';
import './style.css';
import { createBookmarkSelection } from './selection.js';
import pinIcon from '../assets/pin-2.svg?raw';
import packageInfo from '../package.json';
import { createWidgetMarkup } from './features/widget-markup.js';
import { createWidgetControls } from './features/widget-controls.js';
import { createWallpaperFeatures } from './features/wallpapers.js';
import { showWelcomeGuide as startWelcomeGuide } from './features/welcome-guide.js';
import { createHelpGuidePanel } from './features/help-guide.js';
const firstVisit = !localStorage.getItem('bookmarkWorkspace') && !localStorage.getItem('linknestGuideSeen');
function showWelcomeGuide(startIndex = 0) {
  document.querySelector('#modal')?.replaceChildren();
  activeSettingsPanel = 'general';
  let openedDock = false;
  const dockToggle = document.querySelector('#dockToggle');
  if (dockToggle?.getAttribute('aria-expanded') === 'false') {
    dockToggle.click();
    openedDock = true;
  }
  let openedGroup = false;
  const closeTourForms = (section) => {
    if ((section !== 'pageName' && document.querySelector('#pageForm')) ||
        (section !== 'boardName' && document.querySelector('#boardForm'))) {
      document.querySelector('#modal').replaceChildren();
    }
  };
  const closeGroup = () => {
    const group = document.querySelector('.dock-group');
    if (openedGroup && group) group.open = false;
    openedGroup = false;
  };
  const closeSettings = () => {
    if (document.querySelector('.settings-layout')) {
      document.querySelector('#modal').replaceChildren();
      activeSettingsPanel = 'general';
    }
  };
  startWelcomeGuide({
    startIndex: Number.isInteger(startIndex) ? startIndex : 0,
    prepareStep(section, target) {
      closeTourForms(section);
      if (section !== 'tools') closeGroup();
      const needsWidgetSettings = (section === 'removeWidget' && !document.querySelector('.board-grid [data-remove-page-widget]')) ||
        (section === 'clockColor' && !document.querySelector('.board-grid [data-clock-color]'));
      if (section !== 'widgets' && !needsWidgetSettings && section !== 'pageName' && section !== 'boardName' && document.querySelector('#modal .veil')) {
        document.querySelector('#modal').replaceChildren();
      }
      if (section === 'widgets' || needsWidgetSettings) {
        if (!document.querySelector('.settings-layout')) customizeModal();
        document.querySelector('[data-settings-panel="widgets"]')?.click();
      } else {
        closeSettings();
        if (section === 'pageOptions') pageOptionsModal(data.activePage);
        if (section === 'pageName' && !document.querySelector('#pageForm')) {
          document.querySelector('.addpage')?.click();
        }
        if (section === 'boardName' && !document.querySelector('#boardForm')) boardModal();
        if (section === 'tools') {
          const toggle = document.querySelector('#dockToggle');
          if (toggle?.getAttribute('aria-expanded') !== 'true') {
            toggle?.click();
            openedDock = true;
          }
          const group = document.querySelector(target)?.closest('.dock-group');
          if (group && !group.open) {
            group.open = true;
            openedGroup = true;
          }
        }
      }
    },
    onClose() {
      closeSettings();
      closeTourForms();
      closeGroup();
      if (openedDock && document.querySelector('#dockToggle')?.getAttribute('aria-expanded') === 'true') {
        document.querySelector('#dockToggle').click();
      }
    },
  });
}
const APP_VERSION = packageInfo.version;
const seed = {
  pages: [{ id: 'home', name: 'Home' }],
  activePage: 'home',
  boards: [
    {
      id: 'workspace',
      page: 'home',
      title: 'My Workspace',
      links: [
        ['Gmail', 'https://mail.google.com', '✉️'],
        ['Google Docs', 'https://docs.google.com', '📘'],
        ['ChatGPT', 'https://chatgpt.com', '◉'],
        ['Google Calendar', 'https://calendar.google.com', '🗓️'],
        ['Notion', 'https://notion.so', '◻️'],
        ['WhatsApp Web', 'https://web.whatsapp.com', '🟢'],
      ],
    },
    {
      id: 'notes',
      page: 'home',
      title: 'Notes & Docs',
      links: [
        ['Evernote', 'https://evernote.com', '🐘'],
        ['Obsidian', 'https://obsidian.md', '💎'],
        ['Google Keep', 'https://keep.google.com', '🟨'],
      ],
    },
    {
      id: 'communication',
      page: 'home',
      title: 'Communication',
      links: [
        ['Slack', 'https://slack.com', '💬'],
        ['Discord', 'https://discord.com', '🎮'],
        ['Zoom', 'https://zoom.us', '🔵'],
      ],
    },
    {
      id: 'finance',
      page: 'home',
      title: 'Finance',
      links: [
        ['PayPal', 'https://paypal.com', '🔹'],
        ['Wise', 'https://wise.com', '💚'],
        ['Coinbase', 'https://coinbase.com', '🔵'],
      ],
    },
    {
      id: 'ai',
      page: 'home',
      title: 'AI Tools',
      links: [
        ['Claude', 'https://claude.ai', '✳️'],
        ['Perplexity', 'https://perplexity.ai', '✦'],
        ['Gemini', 'https://gemini.google.com', '💠'],
      ],
    },
    {
      id: 'cloud',
      page: 'home',
      title: 'Cloud Storage',
      links: [
        ['Google Drive', 'https://drive.google.com', '🔺'],
        ['Dropbox', 'https://dropbox.com', '📦'],
        ['OneDrive', 'https://onedrive.live.com', '☁️'],
      ],
    },
    {
      id: 'social',
      page: 'home',
      title: 'Social Media',
      links: [
        ['Instagram', 'https://instagram.com', '📸'],
        ['LinkedIn', 'https://linkedin.com', '🔷'],
        ['Reddit', 'https://reddit.com', '🟠'],
      ],
    },
    {
      id: 'tools',
      page: 'home',
      title: 'Everyday Tools',
      links: [
        ['Google Maps', 'https://maps.google.com', '📍'],
        ['YouTube', 'https://youtube.com', '▶️'],
        ['GitHub', 'https://github.com', '🐙'],
      ],
    },
  ],
  trash: [],
  theme: 'dark',
  language: 'en',
  privacy: false,
  wallpaper: null,
  wallpaperByTheme: { dark: '/wallpaper/custom/violet-mountain-night.webp', light: '/wallpaper/custom/arctic-water.jpg' },
  wallpaperMotionByTheme: { dark: false, light: false },
  wallpaperStyles: {
    dark: { primary: '#A8A8A8', boardColor: '#1B1C17', opacity: 50, blur: 16 },
    light: { primary: '#E29C89', boardColor: '#4F3C2B', opacity: 50, blur: 16 },
  },
  clockStyle: 'digital',
  clockPages: [],
  clockColumnByPage: {},
  widgetPositions: {},
  showClock: false,
  clockPosition: { x: 68, y: 110 },
  weather: { city: 'Vallabh Vidyanagar', latitude: 22.55, longitude: 72.93, source: 'city' },
  weatherPosition: { x: 68, y: 215 },
  weatherPages: [],
  showWeather: false,
  todos: [],
  todoPosition: { x: 68, y: 320 },
  showTodo: false,
  compactMode: false,
  groupTools: false,
  hideExtra: false,
  visibleBeforeHide: 10,
  shortTitles: true,
  openNewTab: true,
  pinnedPageIds: ['home'],
};
let storedData = {};
let data;
try {
  storedData = JSON.parse(localStorage.bookmarkWorkspace || '{}');
  data = { ...seed, ...storedData };
} catch {
  data = structuredClone(seed);
}
const legacyPinnedPage = storedData.pinnedPageId;
data.pinnedPageIds = [
  ...new Set(
    (Array.isArray(storedData.pinnedPageIds)
      ? storedData.pinnedPageIds
      : legacyPinnedPage
        ? [legacyPinnedPage]
        : Array.isArray(seed.pinnedPageIds)
          ? seed.pinnedPageIds
          : []
    ).filter((id) => data.pages.some((item) => item.id === id)),
  ),
];
delete data.pinnedPageId;
data.timerPages = Array.isArray(data.timerPages) ? data.timerPages : [];
data.stopwatchByPage =
  data.stopwatchByPage && typeof data.stopwatchByPage === 'object' ? data.stopwatchByPage : {};
data.stopwatchStyle = ['ring', 'classic', 'bar'].includes(data.stopwatchStyle)
  ? data.stopwatchStyle
  : 'ring';
const savedWidgetEnabled =
  data.widgetEnabled && typeof data.widgetEnabled === 'object' ? data.widgetEnabled : {};
const widgetPage = data.activePage || 'home';
data.clockPages =
  Array.isArray(storedData.clockPages) && (storedData.clockPages.length || !storedData.showClock)
    ? storedData.clockPages
    : savedWidgetEnabled.clock || storedData.showClock
      ? [widgetPage]
      : [];
data.clockWidgetsByPage =
  data.clockWidgetsByPage &&
  typeof data.clockWidgetsByPage === 'object' &&
  !Array.isArray(data.clockWidgetsByPage)
    ? data.clockWidgetsByPage
    : {};
for (const page of data.clockPages) {
  if (!Array.isArray(data.clockWidgetsByPage[page]))
    data.clockWidgetsByPage[page] = [
      {
        id: 'clock',
        style: ['digital', 'minimal', 'date-first', 'analog', 'flip'].includes(data.clockStyle)
          ? data.clockStyle
          : 'digital',
      },
    ];
}
data.weatherPages =
  Array.isArray(storedData.weatherPages) &&
  (storedData.weatherPages.length || !storedData.showWeather)
    ? storedData.weatherPages
    : savedWidgetEnabled.weather || storedData.showWeather
      ? [widgetPage]
      : [];
data.timerPages = Array.isArray(storedData.timerPages)
  ? storedData.timerPages
  : savedWidgetEnabled.stopwatch
    ? [widgetPage]
    : [];
data.countdownPages = Array.isArray(storedData.countdownPages)
  ? storedData.countdownPages
  : savedWidgetEnabled.timer
    ? [widgetPage]
    : [];
data.widgetColumnByPage =
  data.widgetColumnByPage && typeof data.widgetColumnByPage === 'object'
    ? data.widgetColumnByPage
    : {};
data.widgetSizesByPage =
  data.widgetSizesByPage && typeof data.widgetSizesByPage === 'object'
    ? data.widgetSizesByPage
    : {};
if (!data.widgetPairLayoutVersion) {
  for (const page of data.pages) {
    const columns = (data.widgetColumnByPage[page.id] ??= {});
    for (const [column, types] of [
      [0, ['clock', 'weather']],
      [1, ['stopwatch', 'timer']],
    ])
      for (const type of types)
        if (
          data[
            {
              clock: 'clockPages',
              weather: 'weatherPages',
              stopwatch: 'timerPages',
              timer: 'countdownPages',
            }[type]
          ]?.includes(page.id)
        )
          columns[type] = column;
    for (const orders of Object.values(data.canvasColumnOrder?.[page.id] || {}))
      if (Array.isArray(orders))
        for (let i = orders.length - 1; i >= 0; i--)
          if (orders[i].startsWith('widget:')) orders.splice(i, 1);
  }
  data.widgetPairLayoutVersion = 1;
}
data.widgetColumnByPage[widgetPage] ??= {};
const legacyWidgetColumns = data.widgetColumnByPage[widgetPage],
  savedWidgetColumn =
    data.widgetColumn && typeof data.widgetColumn === 'object' ? data.widgetColumn : {};
legacyWidgetColumns.weather ??=
  data.weatherColumnByPage?.[widgetPage] ?? savedWidgetColumn.weather ?? 3;
legacyWidgetColumns.clock ??= savedWidgetColumn.clock ?? 2;
legacyWidgetColumns.stopwatch ??= savedWidgetColumn.stopwatch ?? 1;
legacyWidgetColumns.timer ??= savedWidgetColumn.timer ?? 4;
data.stopwatchState =
  data.stopwatchState && typeof data.stopwatchState === 'object'
    ? data.stopwatchState
    : Object.values(data.stopwatchByPage).find((state) => state?.startedAt) ||
      Object.values(data.stopwatchByPage)[0] || { elapsedMs: 0, startedAt: null };
data.countdownState =
  data.countdownState && typeof data.countdownState === 'object'
    ? data.countdownState
    : { durationMs: 300000, remainingMs: 300000, startedAt: null };
delete data.widgetEnabled;
delete data.widgetColumn;
delete data.widgetPositions;
delete data.weatherColumnByPage;
delete data.stopwatchByPage;
localStorage.setItem('bookmarkWorkspace', JSON.stringify(data));
data.boards.forEach((board, index) => {
  if (board.columnIndex == null) {
    board.columnIndex = index % 4;
    board.columnOrder = Math.floor(index / 4);
  }
});
if ((data.uiLayoutVersion || 0) < 2) {
  data.showClock = false;
  data.showWeather = false;
  data.showTodo = false;
  if (data.wallpaperByTheme?.dark === '/wallpaper/dark/10041.jpg')
    data.wallpaperByTheme.dark = '/wallpaper/custom/violet-mountain-night.webp';
  if (
    data.wallpaperStyles?.dark?.primary === '#429B65' &&
    data.wallpaperStyles.dark.boardColor === '#172B2A'
  )
    data.wallpaperStyles.dark = {
      primary: '#A8A8A8',
      boardColor: '#1B1C17',
      opacity: 50,
      blur: 16,
    };
  data.uiLayoutVersion = 2;
  data.boards.forEach((board, index) => {
    if (board.columnIndex == null) board.columnIndex = index % 4;
    if (board.columnOrder == null) board.columnOrder = Math.floor(index / 4);
  });
  localStorage.setItem('bookmarkWorkspace', JSON.stringify(data));
}
const save = () => localStorage.setItem('bookmarkWorkspace', JSON.stringify(data));
const migrateWallpaperPath = (value, theme = data.theme) => {
  if (typeof value !== 'string') return value;
  const removed = value.match(/^\/?wallpaper\/(dark|light)\/\d+\.(?:jpg|webp)$/i);
  if (removed) return removed[1].toLowerCase() === 'dark'
    ? '/wallpaper/custom/violet-mountain-night.webp'
    : '/wallpaper/custom/arctic-water.jpg';
  if (value.startsWith('/wallpaper/custom/')) {
    const retained = new Set([
      'alpine-lake-at-dusk.webp', 'alpine-starlight.jpg', 'arctic-water.jpg',
      'aurora-over-mountains.webp', 'black-sand-ripples.jpg', 'crimson-guardian.jpg',
      'emerald-ribbons.jpg', 'forest-ferns.jpg', 'harbour-at-night.jpg',
      'industrial-sunset.jpg', 'misty-forest.jpg', 'moonlit-mountains-illustration.jpg',
      'mustang-under-red-lights.webp', 'red-veil.webp', 'sunset-silhouette.jpg',
      'teal-ribbons.jpg', 'violet-mountain-night.webp', 'white-geometric-forms.jpg',
      'winter-tree.jpg', 'abstract-celestial-figure.webp',
    ]);
    const name = value.split('/').pop();
    if (retained.has(name)) return value;
    const webp = name.replace(/\.jpg$/i, '.webp');
    if (retained.has(webp)) return '/wallpaper/custom/' + webp;
    return theme === 'dark'
      ? '/wallpaper/custom/violet-mountain-night.webp'
      : '/wallpaper/custom/arctic-water.jpg';
  }
  return value.startsWith('/wallpaper/') ? value.replace(/\.jpg$/i, '.webp') : value;
};
const originalWallpaperPath = data.wallpaper;
let wallpaperPathsChanged = false;
data.wallpaper = migrateWallpaperPath(data.wallpaper);
wallpaperPathsChanged = data.wallpaper !== originalWallpaperPath;
for (const [theme, path] of Object.entries(data.wallpaperByTheme || {})) {
  const migrated = migrateWallpaperPath(path, theme);
  if (migrated !== path) {
    data.wallpaperByTheme[theme] = migrated;
    wallpaperPathsChanged = true;
  }
}
if (wallpaperPathsChanged) save();
const selection = createBookmarkSelection({ getData: () => data, save, render });
let query = '',
  activeSettingsPanel = 'general';
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const iconPaths = {
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  more: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  add: '<path d="M12 5v14M5 12h14"/>',
  addCircle: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  bookmarkAdd:
    '<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4z"/><path d="M12 7v6m-3-3h6"/>',
  grip: '<circle cx="8" cy="5" r="1"/><circle cx="16" cy="5" r="1"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/><circle cx="8" cy="19" r="1"/><circle cx="16" cy="19" r="1"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.72M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72"/>',
  external:
    '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  refresh:
    '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9a7 7 0 0 1 11.6-2L20 12M4 12l2.9 5a7 7 0 0 0 11.6-2"/>',
  edit: '<path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/>',
  import: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>',
  image:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="m4 4 16 16"/>',
  settings: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3"/><path d="M2 14h4m4-6h4m4 8h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.5 1.5c-.8 1-2.1 1.2-2.1 2.8M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  fullscreen:
    '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/>',
  compress: '<path d="M8 3v5H3m13-5v5h5M3 16h5v5m13-5h-5v5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"/>',
  restore: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5m4-1v5l3 2"/>',
  drop: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  chevronUp: '<path d="m6 15 6-6 6 6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  move: '<path d="M12 3v18M3 12h18M8 7l4-4 4 4M8 17l4 4 4-4M7 8l-4 4 4 4m10-8 4 4-4 4"/>',
  pin: '<path d="M8 3h8l-1 5 3 3v2H6v-2l3-3-1-5zm4 10v8"/>',
};
const icon = (name, extra = '') =>
  `<svg class="ui-icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.help}</svg>`;
const {
  timerWidgetMarkup,
  widgetPreviewMarkup,
  widgetSizeStyle,
  withWidgetResize,
  clockWidgetMarkup,
  weatherWidgetMarkup,
  stopwatchWidgetMarkup,
  boardColumnCount,
} = createWidgetMarkup({ data, icon, esc });
const {
  updateStopwatchWidgets,
  bindStopwatchWidgets,
  updateCountdownWidgets,
  bindTimerWidgets,
  bindWidgetResize,
  bindPageWidgetDrag,
} = createWidgetControls({ data, save, render, icon });
const {
  wallpaperGallery,
  moreWallpapersModal,
  wallpaperStyleModal,
  detectWallpaperPalette,
  cropWallpaperImage,
  openLiveWallpaperDb,
  storeLiveWallpaper,
  readLiveWallpaper,
  getMotionWallpaperFrame,
  liveWallpaperSelected,
  wallpaperSelected,
  applyWallpaper,
} = createWallpaperFeatures({ data, save, render, icon, esc, modal });
function boardMarkup(b) {
  const matches = b.links
    .map((l, i) => ({ l, i }))
    .filter(
      ({ l }) =>
        !query ||
        l[0].toLowerCase().includes(query.toLowerCase()) ||
        l[1].toLowerCase().includes(query.toLowerCase()),
    );
  const expanded = !!data.expandedBoards?.[b.id],
    filtered =
      data.hideExtra && !expanded
        ? matches.slice(0, Number(data.visibleBeforeHide) || 10)
        : matches;
  return `<article class="board" data-board="${b.id}"><div class="board-head"><h2 class="board-title" draggable="true" data-board-drag-handle="${b.id}">${esc(b.title)}</h2><div class="board-head-actions"><button class="board-quick-add" data-board-quick-add="${b.id}" title="Add URL to this board" aria-label="Add URL">${icon('add')}</button><button class="more" data-boardmenu="${b.id}" aria-label="Board options" aria-expanded="false">${icon('more')}</button><div class="board-context-menu" data-board-context="${b.id}" hidden><button data-board-action="open" data-board-id="${b.id}">${icon('external', 'menu-icon')}Open All URLs in New Tabs</button><button data-board-action="copy" data-board-id="${b.id}">${icon('copy', 'menu-icon')}Copy All URLs</button><button data-board-action="fetch" data-board-id="${b.id}">${icon('refresh', 'menu-icon')}Fetch All Titles</button><button data-board-action="edit" data-board-id="${b.id}">${icon('edit', 'menu-icon')}Edit Board</button><div class="menu-divider"></div><button class="danger" data-board-action="delete" data-board-id="${b.id}">${icon('trash', 'menu-icon')}Delete Board</button></div></div></div><div class="link-list">${filtered.map(({ l, i }) => `<div class="link-row ${selection.isSelected(b.id, i) ? 'is-selected' : ''}" draggable="true" data-link-board="${b.id}" data-link-index="${i}"><a href="${esc(l[1])}" target="${data.openNewTab === false ? '_self' : '_blank'}" rel="noreferrer"><img class="favicon" data-favicon="${esc(l[1])}" alt="" loading="lazy"><span class="link-title">${esc(l[0])}</span>${icon('external', 'link-open-icon')}</a><button class="edit-link" data-edit="${b.id}:${i}" title="Edit bookmark" aria-label="Edit bookmark">${icon('edit')}</button><button class="remove-link" data-remove="${b.id}:${i}" title="Move to trash" aria-label="Move bookmark to trash">${icon('close')}</button></div>`).join('')}${filtered.length === 0 ? '<div class="empty">No matching links</div>' : ''}${data.hideExtra && matches.length > (Number(data.visibleBeforeHide) || 10) ? `<button class="more-hidden" data-expand="${b.id}">${expanded ? 'Show less' : `Show ${matches.length - filtered.length} more`}</button>` : ''}</div><form class="quick-link-form" data-quick-link-form="${b.id}" hidden><input type="url" name="url" placeholder="https://example.com" aria-label="Website URL" required><button class="quick-link-submit" type="submit">Add Link</button><button class="quick-link-cancel" type="button" data-quick-cancel="${b.id}">Cancel</button></form></article>`;
}
const { apply: applyLanguage } = createI18n(() => data.language || 'en');
const languageObserver = new MutationObserver(() => applyLanguage());
languageObserver.observe(document.querySelector('#app') || document.body, {
  childList: true,
  subtree: true,
  characterData: true,
});
function render() {
  const page = data.activePage,
    boards = data.boards.filter((b) => b.page === page);
  document.documentElement.dataset.theme = data.theme;
  document.documentElement.dataset.compact = data.compactMode ? 'true' : 'false';
  document.documentElement.dataset.groupTools = data.groupTools ? 'true' : 'false';
  document.documentElement.dataset.shortTitles = data.shortTitles ? 'true' : 'false';
  document.documentElement.dataset.privacy = data.privacy ? 'true' : 'false';
  const wallpaperStyle = data.wallpaperStyles?.[data.theme] || {};
  document.documentElement.style.setProperty(
    '--accent',
    wallpaperStyle.primary || (data.theme === 'dark' ? '#A8A8A8' : '#AA9374'),
  );
  document.documentElement.style.setProperty(
    '--board-color',
    wallpaperStyle.boardColor || (data.theme === 'dark' ? '#1B1C17' : '#ECECEA'),
  );
  document.documentElement.style.setProperty(
    '--board-opacity',
    (Number(wallpaperStyle.opacity ?? 50) / 100).toString(),
  );
  document.documentElement.style.setProperty(
    '--board-blur',
    `${Number(wallpaperStyle.blur ?? 16)}px`,
  );
  document.documentElement.style.setProperty(
    '--wallpaper-dimming',
    (Number(wallpaperStyle.dimming ?? 22) / 100).toString(),
  );
  const hasWeatherWidget = data.weatherPages.includes(page),
    hasClockWidget = data.clockPages.includes(page),
    hasStopwatchWidget = data.timerPages.includes(page),
    hasTimerWidget = data.countdownPages.includes(page),
    columnCount = boardColumnCount(),
    columnFor = (value) => (((Number(value) || 0) % columnCount) + columnCount) % columnCount;
  data.canvasOrder ??= {};
  data.widgetColumnByPage ??= {};
  data.widgetColumnByPage[page] ??= {};
  data.canvasColumnOrder ??= {};
  const widgetColumns = data.widgetColumnByPage[page];
  const widgets = [
    ...(hasWeatherWidget
      ? [
          {
            key: 'widget:weather',
            column: columnFor(widgetColumns.weather ?? 3),
            markup: withWidgetResize(weatherWidgetMarkup(page), 'weather'),
          },
        ]
      : []),
    ...(data.clockWidgetsByPage[page] || []).map((clock) => ({
      key: 'widget:' + clock.id,
      column: columnFor(widgetColumns[clock.id] ?? 2),
      markup: withWidgetResize(clockWidgetMarkup(page, clock), clock.id),
    })),
    ...(hasStopwatchWidget
      ? [
          {
            key: 'widget:stopwatch',
            column: columnFor(widgetColumns.stopwatch ?? 1),
            markup: withWidgetResize(stopwatchWidgetMarkup(page), 'stopwatch'),
          },
        ]
      : []),
    ...(hasTimerWidget
      ? [
          {
            key: 'widget:timer',
            column: columnFor(widgetColumns.timer ?? 4),
            markup: withWidgetResize(timerWidgetMarkup(page), 'timer'),
          },
        ]
      : []),
  ];
  const columns = Array.from({ length: columnCount }, (_, column) => {
    const columnBoards = boards
      .filter((board) => columnFor(board.columnIndex ?? 0) === column)
      .sort((a, b) => (a.columnOrder ?? 0) - (b.columnOrder ?? 0))
      .map((board) => ({
        key: 'board:' + board.id,
        markup: boardMarkup(board),
        order: Number(board.columnOrder ?? 0),
      }));
    const columnWidgets = widgets
      .filter((widget) => widget.column === column)
      .map((widget, index) => ({ ...widget, order: 10000 + index }));
    const items = [...columnBoards, ...columnWidgets],
      saved = Array.isArray(data.canvasColumnOrder[page]?.[column])
        ? data.canvasColumnOrder[page][column]
        : [];
    items.sort((a, b) => {
      const ai = saved.indexOf(a.key),
        bi = saved.indexOf(b.key);
      if (ai >= 0 || bi >= 0)
        return (ai < 0 ? Number.MAX_SAFE_INTEGER : ai) - (bi < 0 ? Number.MAX_SAFE_INTEGER : bi);
      return a.order - b.order;
    });
    for (let i = 0; i < items.length;) {
      if (!items[i].key.startsWith('widget:')) {
        i++;
        continue;
      }
      let end = i + 1;
      while (end < items.length && items[end].key.startsWith('widget:')) end++;
      if ((end - i) % 2) {
        const lone = items[end - 1],
          type = lone.key.slice('widget:'.length),
          size = data.widgetSizesByPage?.[page]?.[type];
        if (!size || size.span === 2) lone.fullWidth = true;
      }
      i = end;
    }
    return `<div class="board-column" data-column="${column}">${items.map((item) => item.markup.replace('class="board page-widget', `class="board page-widget ${item.fullWidth ? 'widget-full-row' : ''}`)).join('')}${column === 0 ? `<button class="add-board-placeholder" id="addBoard">${icon('addCircle')} ADD BOARD</button>` : ''}</div>`;
  }).join('');
  const canvasContent = columns;
  const pinnedPages = data.pages.filter((item) => data.pinnedPageIds.includes(item.id));
  const otherPages = data.pages.filter((item) => !data.pinnedPageIds.includes(item.id));
  const pageCarousel = otherPages
    .map(
      (item) =>
        `<button class="page ${item.id === page ? 'active' : ''}" data-page="${item.id}" title="${esc(item.name)}">${esc(item.name)}</button>`,
    )
    .join('');
  const pinnedPageTabs = `<div class="pinned-page"><button class="page-pin" id="choosePinnedPage" title="Choose pinned pages" aria-label="Choose pinned pages">${pinIcon}</button>${pinnedPages.map((item) => `<button class="page ${item.id === page ? 'active' : ''}" data-page="${item.id}" title="${esc(item.name)}">${esc(item.name)}</button>`).join('')}</div>`;
  document.querySelector('#app').innerHTML =
    `<header class="top"><nav class="pages" aria-label="Pages">${pinnedPageTabs}<span class="page-divider" aria-hidden="true"></span><button class="page-scroll-arrow" id="pageScrollLeft" aria-label="Scroll pages left" title="Scroll pages left"><span aria-hidden="true">‹</span></button><div class="page-scroll" data-page-count="${otherPages.length}" tabindex="0" aria-label="Other pages">${pageCarousel}</div><button class="page-scroll-arrow" id="pageScrollRight" aria-label="Scroll pages right" title="Scroll pages right"><span aria-hidden="true">›</span></button><span class="page-divider" aria-hidden="true"></span><button class="icon addpage" title="Add page" aria-label="Add page">${icon('add')}</button></nav></header>   <main><section class="welcome"><div class="welcome-side"><label class="search"><span>${icon('search')}</span><input id="search" placeholder="Search bookmarks." value="${esc(query)}"><kbd>Ctrl K</kbd></label></div></section><section class="board-grid" style="--board-column-count:${columnCount}">${canvasContent}</section>${boards.length === 0 && !hasWeatherWidget && !hasClockWidget && !hasStopwatchWidget && !hasTimerWidget ? '<div class="empty-state">No boards on this page yet. Add one to start collecting links.</div>' : ''}  <div class="bottom-tool-dock" id="bottomToolDock"><button class="dock-peek" id="dockToggle" title="Show tools" aria-label="Show tools" aria-expanded="false">${icon('chevronUp')}</button><aside class="dock"><button title="Add bookmark" id="quickAdd">${icon('bookmarkAdd')}</button><button title="Export backup" id="exportBtn">${icon('download')}</button><button title="Wallpaper gallery" id="wallpaperBtn">${icon('image')}</button><button title="Search" id="searchDock" aria-label="Search">${icon('search')}</button>${data.groupTools ? `<details class="dock-group"><summary title="More tools">${icon('more')}</summary><div class="dock-menu"><button title="Import bookmarks" id="importBtn">${icon('import')}</button><button title="Compact layout" id="layoutBtn">${icon('grid')}</button><button title="Trash" id="trash">${icon('trash')}</button><button title="Privacy mode" id="privacy">${icon('eye')}</button><button title="Select bookmarks" id="selectMode" aria-label="Select bookmarks" aria-pressed="${selection.isActive()}">${icon('check')}</button></div></details>` : `<button title="Import bookmarks" id="importBtn">${icon('import')}</button><button title="Compact layout" id="layoutBtn">${icon('grid')}</button><button title="Trash" id="trash">${icon('trash')}</button><button title="Privacy mode" id="privacy">${icon('eye')}</button><button title="Select bookmarks" id="selectMode" aria-label="Select bookmarks" aria-pressed="${selection.isActive()}">${icon('check')}</button>`}<button title="Settings" id="customize">${icon('settings')}</button></aside></div>  ${selection.toolbarMarkup()}<input type="file" id="fileInput" accept=".html,.json,.txt,.csv" hidden><input type="file" id="wallpaperFile" accept="image/*" hidden><input type="file" id="liveWallpaperFile" accept="video/mp4,video/webm,image/gif,image/webp,image/apng" hidden><div id="modal"></div>`;
  document.querySelector('#privacy').classList.toggle('privacy-active', data.privacy);
  document.querySelector('#privacy').setAttribute('aria-pressed', String(data.privacy));
  bind();
  bindBoardDrag();
  bindPageWidgetDrag();
  bindStopwatchWidgets();
  bindTimerWidgets();
  bindWidgetResize();
}
function bindBoardDrag() {
  const grid = document.querySelector('.board-grid');
  if (!grid) return;
  let dragged = null,
    marker = null;
  const key = (item) =>
    item.matches('[data-board]')
      ? 'board:' + item.dataset.board
      : item.matches('[data-page-widget]')
        ? 'widget:' + item.dataset.pageWidget
        : null;
  const columnAt = (e) => {
    const direct = e.target.closest('.board-column');
    if (direct) return direct;
    const columns = [...grid.querySelectorAll('.board-column')];
    return (
      columns.reduce((best, column) => {
        const rect = column.getBoundingClientRect(),
          distance = Math.hypot(
            e.clientX - (rect.left + rect.width / 2),
            e.clientY - (rect.top + rect.height / 2),
          );
        return !best || distance < best.distance ? { column, distance } : best;
      }, null)?.column || null
    );
  };
  const clear = () => {
    marker?.remove();
    marker = null;
    dragged?.classList.remove('dragging');
    grid
      .querySelectorAll('.board-column.drop-target')
      .forEach((column) => column.classList.remove('drop-target'));
    document
      .querySelectorAll('.board-page-drop-target')
      .forEach((tab) => tab.classList.remove('board-page-drop-target'));
    dragged = null;
  };
  const place = (column, y) => {
    if (!marker) {
      marker = document.createElement('div');
      marker.className = 'drop-indicator';
      marker.innerHTML = `<span>${icon('drop')}</span><strong>Place here</strong>`;
    }
    const cards = [
        ...column.querySelectorAll(
          ':scope > .board:not(.dragging),:scope > .page-widget:not(.dragging)',
        ),
      ],
      before = cards.find(
        (card) => y < card.getBoundingClientRect().top + card.getBoundingClientRect().height / 2,
      );
    column.insertBefore(
      marker,
      before || column.querySelector(':scope > .add-board-placeholder') || null,
    );
    column.classList.add('drop-target');
  };
  grid.addEventListener('dragstart', (e) => {
    if (e.target.closest('button,input,select,textarea,a')) return;
    const boardHandle = e.target.closest('[data-board-drag-handle]'),
      widgetHandle = e.target.closest('[data-widget-drag-handle]');
    if (!boardHandle && !widgetHandle) return;
    dragged = widgetHandle
      ? widgetHandle.closest('.page-widget')
      : boardHandle.closest('.board[data-board]');
    if (!dragged) return;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', key(dragged));
    dragged.classList.add('dragging');
  });
  grid.addEventListener('dragover', (e) => {
    if (!dragged) return;
    const column = columnAt(e);
    if (!column) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    place(column, e.clientY);
  });
  grid.addEventListener('drop', (e) => {
    if (!dragged) return;
    const column = columnAt(e) || marker?.parentElement;
    if (!column) return;
    e.preventDefault();
    column.insertBefore(
      dragged,
      marker || column.querySelector(':scope > .add-board-placeholder') || null,
    );
    const columnIndex = Number(column.dataset.column);
    if (dragged.matches('[data-board]')) {
      const board = data.boards.find((item) => item.id === dragged.dataset.board);
      if (board) {
        board.columnIndex = columnIndex;
        board.columnOrder = [...column.children]
          .filter((item) => item.matches('[data-board]'))
          .indexOf(dragged);
      }
    } else {
      data.widgetColumnByPage[data.activePage] ??= {};
      data.widgetColumnByPage[data.activePage][dragged.dataset.pageWidget] = columnIndex;
    }
    data.canvasColumnOrder[data.activePage] ??= {};
    data.canvasColumnOrder[data.activePage][columnIndex] = [...column.children]
      .filter((item) => item.matches('[data-board],.page-widget'))
      .map((item) =>
        item.matches('[data-board]')
          ? 'board:' + item.dataset.board
          : 'widget:' + item.dataset.pageWidget,
      );
    save();
    clear();
    render();
  });
  grid.addEventListener('dragend', clear);
  document.querySelectorAll('.page[data-page]').forEach((tab) => {
    tab.addEventListener('dragover', (e) => {
      if (!dragged || !dragged.matches('[data-board]') || tab.dataset.page === data.activePage)
        return;
      e.preventDefault();
      tab.classList.add('board-page-drop-target');
    });
    tab.addEventListener('dragleave', (e) => {
      if (!tab.contains(e.relatedTarget)) tab.classList.remove('board-page-drop-target');
    });
    tab.addEventListener('drop', (e) => {
      if (!dragged || !dragged.matches('[data-board]') || tab.dataset.page === data.activePage)
        return;
      e.preventDefault();
      const moving = data.boards.find((board) => board.id === dragged.dataset.board);
      if (!moving) return;
      const targetPage = tab.dataset.page;
      moving.page = targetPage;
      moving.columnIndex = 0;
      moving.columnOrder = data.boards.filter(
        (board) => board.page === targetPage && Number(board.columnIndex ?? 0) === 0,
      ).length;
      data.activePage = targetPage;
      save();
      clear();
      render();
    });
  });
}
function closeBoardMenus() {
  document.querySelectorAll('[data-board-context]').forEach((menu) => {
    menu.hidden = true;
    document
      .querySelector(`[data-boardmenu="${menu.dataset.boardContext}"]`)
      ?.setAttribute('aria-expanded', 'false');
  });
}
function bindBoardMenus() {
  document.querySelectorAll('[data-boardmenu]').forEach(
    (button) =>
      (button.onclick = (e) => {
        e.stopPropagation();
        const menu = document.querySelector(`[data-board-context="${button.dataset.boardmenu}"]`),
          opening = menu?.hidden;
        closeBoardMenus();
        if (menu) {
          menu.hidden = !opening;
          button.setAttribute('aria-expanded', String(opening));
        }
      }),
  );
  document.querySelectorAll('[data-board-action]').forEach(
    (button) =>
      (button.onclick = async () => {
        const board = data.boards.find((item) => item.id === button.dataset.boardId);
        closeBoardMenus();
        if (!board) return;
        const action = button.dataset.boardAction;
        if (action === 'open') {
          openAllBoardLinks(board);
          return;
        }
        if (action === 'copy') {
          copyBoardLinks(board);
          return;
        }
        if (action === 'fetch') {
          fetchBoardTitles(board.id);
          return;
        }
        if (action === 'edit') {
          editBoardModal(board.id);
          return;
        }
        if (action === 'delete') {
          data.trash.push({ boardData: board });
          data.boards = data.boards.filter((item) => item !== board);
          save();
          render();
        }
      }),
  );
}
document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.board-head-actions')) closeBoardMenus();
});
function bindQuickLinkForms() {
  document.querySelectorAll('[data-board-quick-add]').forEach(
    (button) =>
      (button.onclick = () => {
        const form = document.querySelector(
          `[data-quick-link-form="${button.dataset.boardQuickAdd}"]`,
        );
        if (!form) return;
        const show = form.hidden;
        document
          .querySelectorAll('[data-quick-link-form]')
          .forEach((other) => (other.hidden = true));
        form.hidden = !show;
        if (show) form.querySelector('input').focus();
      }),
  );
  document.querySelectorAll('[data-quick-cancel]').forEach(
    (button) =>
      (button.onclick = () => {
        const form = document.querySelector(
          `[data-quick-link-form="${button.dataset.quickCancel}"]`,
        );
        form.hidden = true;
        form.reset();
      }),
  );
  document.querySelectorAll('[data-quick-link-form]').forEach(
    (form) =>
      (form.onsubmit = (event) => {
        event.preventDefault();
        const board = data.boards.find((item) => item.id === form.dataset.quickLinkForm);
        if (!board) return;
        let url;
        try {
          url = new URL(new FormData(form).get('url').trim());
          if (!['http:', 'https:'].includes(url.protocol)) throw Error('Invalid protocol');
        } catch {
          const input = form.querySelector('input');
          input.setCustomValidity('Enter a valid http or https link.');
          input.reportValidity();
          return;
        }
        form.querySelector('input').setCustomValidity('');
        board.links.push([url.hostname.replace(/^www\./i, ''), url.href, '']);
        save();
        render();
      }),
  );
}
function editBoardModal(boardId) {
  const board = data.boards.find((item) => item.id === boardId);
  if (!board) return;
  modal(
    'Edit Board',
    `<form id="renameForm"><label>Board title<input name="title" value="${esc(board.title)}" required></label><button class="primary">Save</button></form>`,
  );
  document.querySelector('#renameForm').onsubmit = (event) => {
    event.preventDefault();
    board.title = new FormData(event.target).get('title').trim();
    save();
    render();
  };
}
function showCopyFallback(board) {
  modal(
    'Copy links',
    `<p class="muted">Select and copy these links:</p><textarea id="copyLinks" rows="8" readonly>${esc(board.links.map((link) => link[1]).join('\n'))}</textarea>`,
  );
  const field = document.querySelector('#copyLinks');
  field.focus();
  field.select();
}
async function copyBoardLinks(board) {
  const urls = board.links.map((link) => link[1]).join('\n');
  try {
    await navigator.clipboard.writeText(urls);
    modal(
      'URLs copied',
      `<p class="muted">Copied ${board.links.length} URLs from ΓÇ£${esc(board.title)}ΓÇ¥.</p>`,
    );
    return;
  } catch {}
  const field = document.createElement('textarea');
  field.value = urls;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {}
  field.remove();
  if (copied)
    modal(
      'URLs copied',
      `<p class="muted">Copied ${board.links.length} URLs from ΓÇ£${esc(board.title)}ΓÇ¥.</p>`,
    );
  else showCopyFallback(board);
}
function showOpenFallback(board, links) {
  modal(
    'Open URLs in New Tabs',
    `<p class="muted">Your browser blocked bulk tab opening on this page. Click the URLs below to open them. In the installed LinkNest extension, Open All opens them directly in new tabs.</p><div class="open-fallback-list">${links.map((link) => `<a href="${esc(link[1])}" target="_blank" rel="noopener noreferrer">${esc(link[0])}<small>${esc(link[1])}</small></a>`).join('')}</div>`,
  );
}
async function openAllBoardLinks(board) {
  const links = board.links.filter(
    (link) => typeof link?.[1] === 'string' && /^https?:\/\//i.test(link[1]),
  );
  if (!links.length) {
    modal(
      'Open All URLs in New Tabs',
      '<p class="muted">This board has no valid web URLs yet.</p>',
    );
    return;
  }
  const api = globalThis.chrome?.tabs;
  if (api?.create) {
    const failed = [],
      created = [];
    for (let index = 0; index < links.length; index++) {
      const tab = await new Promise((resolve) => {
        try {
          api.create({ url: links[index][1], active: false }, (createdTab) =>
            resolve(globalThis.chrome?.runtime?.lastError ? null : createdTab || null),
          );
        } catch {
          resolve(null);
        }
      });
      if (tab?.id) created.push(tab);
      else failed.push(links[index]);
    }
    if (created.length && api.update)
      await new Promise((resolve) => {
        try {
          api.update(created[0].id, { active: true }, () =>
            resolve(!globalThis.chrome?.runtime?.lastError),
          );
        } catch {
          resolve(false);
        }
      });
    if (failed.length) showOpenFallback(board, failed);
    return;
  }
  const blocked = [];
  for (const link of links) {
    try {
      const tab = window.open(link[1], '_blank');
      if (tab) {
        try {
          tab.opener = null;
        } catch {}
      } else blocked.push(link);
    } catch {
      blocked.push(link);
    }
  }
  if (blocked.length) showOpenFallback(board, blocked);
}
async function fetchBoardTitles(boardId) {
  const board = data.boards.find((item) => item.id === boardId),
    api = globalThis.chrome?.tabs;
  if (!board) return;
  if (!api?.create || !api?.onUpdated) {
    modal(
      'Fetch titles unavailable',
      '<p class="muted">This action works in the installed browser extension.</p>',
    );
    return;
  }
  if (!board.links.length) {
    modal('Fetch titles', '<p class="muted">This board has no links yet.</p>');
    return;
  }
  const results = await Promise.all(
    board.links.map(async (link, index) => {
      let tab;
      try {
        tab = await api.create({ url: link[1], active: false });
        if (!tab?.id) return null;
        const title = await new Promise((resolve) => {
          let done = false;
          const finish = (value) => {
            if (done) return;
            done = true;
            clearTimeout(timer);
            api.onUpdated.removeListener(listener);
            resolve(value);
          };
          const listener = (id, change, updated) => {
            if (id === tab.id && change.status === 'complete') finish(updated.title);
          };
          const timer = setTimeout(() => finish(null), 18000);
          api.onUpdated.addListener(listener);
          api
            .get(tab.id)
            .then((current) => {
              if (current.status === 'complete') finish(current.title);
            })
            .catch(() => finish(null));
        });
        return title ? { index, title } : null;
      } catch {
        return null;
      } finally {
        if (tab?.id)
          try {
            await api.remove(tab.id);
          } catch {}
      }
    }),
  );
  let updated = 0;
  results.forEach((result) => {
    if (result && board.links[result.index]) {
      board.links[result.index][0] = result.title;
      updated++;
    }
  });
  save();
  render();
  modal(
    'Titles updated',
    `<p class="muted">Updated ${updated} of ${board.links.length} bookmark titles.</p>`,
  );
}
function modal(title, content) {
  document.querySelector('#modal').innerHTML =
    `<div class="veil"><section class="dialog"><div class="dialog-head"><h3>${title}</h3><button class="close" aria-label="Close">${icon('close')}</button></div>${content}</section></div>`;
  document.querySelector('.close').onclick = () => {
    document.querySelector('#modal').innerHTML = '';
    if (title === 'Settings') activeSettingsPanel = 'general';
  };
  document.querySelector('.veil').onclick = (e) => {
    if (e.target.classList.contains('veil')) {
      document.querySelector('#modal').innerHTML = '';
      if (title === 'Settings') activeSettingsPanel = 'general';
    }
  };
}
function bind() {
  document.querySelectorAll('[data-page]').forEach(
    (x) =>
      (x.onclick = () => {
        data.activePage = x.dataset.page;
        save();
        render();
      }),
  );
  document.querySelectorAll('.page[data-page]').forEach((tab) => {
    tab.title += ' · Right-click for page options';
    tab.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      pageOptionsModal(tab.dataset.page);
    });
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
        event.preventDefault();
        pageOptionsModal(tab.dataset.page);
      }
    });
  });
  const pageStrip = document.querySelector('.page-scroll');
  let pageScrollTimer;
  const centerTab = () => {
    if (!pageStrip) return;
    clearTimeout(pageScrollTimer);
    pageScrollTimer = setTimeout(() => {
      const tabs = [...pageStrip.querySelectorAll('.page')];
      if (!tabs.length) return;
      const center = pageStrip.getBoundingClientRect().left + pageStrip.clientWidth / 2;
      const active = tabs.reduce((best, tab) => {
        const box = tab.getBoundingClientRect(),
          distance = Math.abs((box.left + box.right) / 2 - center);
        return !best || distance < best.distance ? { tab, distance } : best;
      }, null)?.tab;
      if (!active) return;
      tabs.forEach((tab) => tab.classList.toggle('active', tab === active));
      if (data.activePage !== active.dataset.page) {
        data.activePage = active.dataset.page;
        save();
        render();
      }
    }, 220);
  };
  if (pageStrip) {
    const leftArrow = document.querySelector('#pageScrollLeft'),
      rightArrow = document.querySelector('#pageScrollRight');
    const updatePageArrows = () => {
      const maxScroll = Math.max(0, pageStrip.scrollWidth - pageStrip.clientWidth),
        canScroll = maxScroll > 2;
      if (leftArrow) leftArrow.hidden = !canScroll || pageStrip.scrollLeft <= 2;
      if (rightArrow) rightArrow.hidden = !canScroll || pageStrip.scrollLeft >= maxScroll - 2;
    };
    const scrollPages = (direction) => {
      const distance = Math.max(160, Math.floor(pageStrip.clientWidth * 0.72));
      pageStrip.scrollBy({ left: direction * distance, behavior: 'smooth' });
    };
    leftArrow?.addEventListener('click', () => scrollPages(-1));
    rightArrow?.addEventListener('click', () => scrollPages(1));
    const initial = pageStrip.querySelector(`.page[data-page="${CSS.escape(data.activePage)}"]`);
    if (initial) {
      const box = initial.getBoundingClientRect();
      pageStrip.scrollTo({
        left:
          pageStrip.scrollLeft +
          box.left +
          box.width / 2 -
          (pageStrip.getBoundingClientRect().left + pageStrip.clientWidth / 2),
        behavior: 'instant',
      });
    }
    pageStrip.addEventListener(
      'scroll',
      () => {
        updatePageArrows();
        centerTab();
      },
      { passive: true },
    );
    pageStrip.addEventListener(
      'wheel',
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          pageStrip.scrollLeft += e.deltaY;
          e.preventDefault();
        }
      },
      { passive: false },
    );
    window.addEventListener('resize', updatePageArrows);
    requestAnimationFrame(updatePageArrows);
  }
  document.querySelector('#choosePinnedPage').onclick = pinPageModal;
  document.querySelector('.addpage').onclick = () => {
    modal(
      'Create a page',
      `<form id="pageForm"><label>Page name<input name="name" placeholder="e.g. Learning" required></label><button class="primary">Create page</button></form>`,
    );
    document.querySelector('#pageForm').onsubmit = (e) => {
      e.preventDefault();
      let name = new FormData(e.target).get('name').trim();
      if (name) {
        const id = crypto.randomUUID();
        data.pages.push({ id, name });
        data.activePage = id;
        save();
        render();
      }
    };
  };
  document.querySelector('#addBoard').onclick = () => boardModal();
  document.querySelector('#quickAdd').onclick = () => saveCurrentTab();
  document.querySelectorAll('[data-edit]').forEach(
    (x) =>
      (x.onclick = () => {
        const [id, index] = x.dataset.edit.split(':');
        linkModal(id, +index);
      }),
  );
  document.querySelectorAll('[data-expand]').forEach(
    (x) =>
      (x.onclick = () => {
        data.expandedBoards = data.expandedBoards || {};
        const id = x.dataset.expand;
        data.expandedBoards[id] = !data.expandedBoards[id];
        save();
        render();
      }),
  );
  document.querySelectorAll('[data-remove]').forEach(
    (x) =>
      (x.onclick = () => {
        let [id, n] = x.dataset.remove.split(':');
        let b = data.boards.find((v) => v.id === id);
        selection.onBookmarkRemoved(id, +n);
        data.trash.push({ board: b.title, link: b.links.splice(+n, 1)[0] });
        save();
        render();
      }),
  );
  selection.bind();
  const dock = document.querySelector('#bottomToolDock'),
    dockToggle = document.querySelector('#dockToggle');
  dockToggle.onclick = () => {
    if (document.querySelector('.linknest-tour') && dock.classList.contains('dock-open')) return;
    const open = dock.classList.toggle('dock-open');
    dockToggle.innerHTML = icon(open ? 'chevronDown' : 'chevronUp');
    dockToggle.setAttribute('aria-expanded', String(open));
    dockToggle.setAttribute('aria-label', open ? 'Hide tools' : 'Show tools');
    dockToggle.title = open ? 'Hide tools' : 'Show tools';
  };
  dock.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse' && !document.querySelector('.linknest-tour')) {
      dock.classList.remove('dock-open');
      dockToggle.innerHTML = icon('chevronUp');
      dockToggle.setAttribute('aria-expanded', 'false');
      dockToggle.setAttribute('aria-label', 'Show tools');
      dockToggle.title = 'Show tools';
    }
  });
  if (document.querySelector('.linknest-tour') && dockToggle.getAttribute('aria-expanded') !== 'true') {
    dockToggle.click();
  }
  document.querySelectorAll('[data-favicon]').forEach((img) => {
    try {
      const faviconUrl = globalThis.chrome?.runtime?.getURL
        ? `${chrome.runtime.getURL('_favicon/')}?pageUrl=${encodeURIComponent(img.dataset.favicon)}&size=32`
        : `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(img.dataset.favicon).hostname)}&sz=64`;
      img.src = faviconUrl;
      img.onerror = () => {
        img.replaceWith(
          Object.assign(document.createElement('span'), {
            className: 'favicon fallback-favicon',
            textContent: '≡ƒöù',
          }),
        );
      };
    } catch {
      img.replaceWith(
        Object.assign(document.createElement('span'), {
          className: 'favicon fallback-favicon',
          textContent: '≡ƒöù',
        }),
      );
    }
  });
  bindBoardMenus();
  bindQuickLinkForms();
  document.querySelector('#privacy').onclick = togglePrivacy;
  document.querySelector('#layoutBtn').onclick = () => {
    data.compactMode = !data.compactMode;
    save();
    render();
  };
  document.querySelector('#search').oninput = (e) => {
    query = e.target.value;
    const pos = e.target.selectionStart;
    render();
    document.querySelector('.welcome-side').style.display = 'block';
    const input = document.querySelector('#search');
    input.closest('.search').classList.add('search-open');
    input.focus();
    input.setSelectionRange(pos, pos);
  };
  document.querySelector('#importBtn').onclick = () => {
    if (globalThis.chrome?.bookmarks?.getTree) showImportChoices();
    else document.querySelector('#fileInput').click();
  };
  document.querySelector('#fileInput').onchange = importFile;
  document.querySelector('#exportBtn').onclick = () =>
    download(JSON.stringify(data, null, 2), 'bookmark-backup.json', 'application/json');
  document.querySelector('#trash').onclick = showTrash;
  document.querySelector('#customize').onclick = customizeModal;
  document.querySelector('#wallpaperBtn').onclick = () =>
    document.querySelector('.wallpaper-panel')
      ? document.querySelector('#modal').replaceChildren()
      : wallpaperGallery();
  document.querySelector('#searchDock').onclick = () => {
    const side = document.querySelector('.welcome-side'),
      el = side.querySelector('.search'),
      open = side.style.display !== 'block';
    side.style.display = open ? 'block' : 'none';
    if (open) {
      el.classList.add('search-open');
      document.querySelector('#search').focus();
    } else el.classList.remove('search-open');
  };
  document.querySelector('.welcome-side .search').onclick = (e) => {
    if (!e.currentTarget.classList.contains('search-open')) {
      e.preventDefault();
      e.currentTarget.classList.add('search-open');
      document.querySelector('#search').focus();
    }
  };
  document.querySelector('#weatherEdit')?.addEventListener('click', () => {
    customizeModal();
    requestAnimationFrame(
      () => (
        document.querySelector('[data-settings-panel=widgets]')?.click(),
        document
          .querySelector('#widgetsSettingsCard')
          ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      ),
    );
  });
  bindTodos();
  document.querySelector('#wallpaperFile').onchange = wallpaperSelected;
  document.querySelector('#liveWallpaperFile').onchange = liveWallpaperSelected;
  updateClock();
  initClockDrag();
  initTodoDrag();
  loadWeather();
  clearInterval(window.clockTimer);
  window.clockTimer = setInterval(updateClock, 1000);
  document.addEventListener('keydown', hotkey, { once: true });
}
function updateClock() {
  const now = new Date();
  updateStopwatchWidgets();
  updateCountdownWidgets();
  updateFlipClocks(now);
  document.querySelectorAll('.clock-board-time,.clock-preview-time').forEach(
    (node) =>
      (node.textContent = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })),
  );
  document.querySelectorAll('.clock-board-date,.clock-preview-date').forEach(
    (node) =>
      (node.textContent = now.toLocaleDateString([], {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })),
  );
  document.querySelectorAll('.clock-style-analog .clock-analog-face').forEach((face) => {
    face.style.setProperty('--minute-angle', now.getMinutes() * 6 + now.getSeconds() / 10 + 'deg');
    face.style.setProperty(
      '--hour-angle',
      (now.getHours() % 12) * 30 + now.getMinutes() / 2 + 'deg',
    );
    face
      .closest('.clock-board-widget')
      ?.setAttribute(
        'aria-label',
        'Clock: ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      );
  });
  const root = document.querySelector('#clock');
  if (!root) return;
  root.querySelector('.clock-time').textContent = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: data.clockStyle === 'digital-seconds' ? '2-digit' : undefined,
    hour12: true,
  });
  root.querySelector('.clock-date').textContent = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}
function initClockDrag() {
  const clock = document.querySelector('#clock');
  if (!clock) return;
  let start = null;
  clock.querySelector('.drag-handle').onpointerdown = (e) => {
    e.preventDefault();
    start = { x: e.clientX - clock.offsetLeft, y: e.clientY - clock.offsetTop };
    clock.setPointerCapture(e.pointerId);
  };
  clock.onpointermove = (e) => {
    if (!start) return;
    const x = Math.max(0, Math.min(innerWidth - clock.offsetWidth, e.clientX - start.x)),
      y = Math.max(0, Math.min(innerHeight - clock.offsetHeight, e.clientY - start.y));
    clock.style.left = x + 'px';
    clock.style.top = y + 'px';
  };
  clock.onpointerup = () => {
    if (!start) return;
    data.clockPosition = { x: parseInt(clock.style.left) || 0, y: parseInt(clock.style.top) || 0 };
    start = null;
    save();
  };
}
function initTodoDrag() {
  const el = document.querySelector('#todoWidget');
  if (!el) return;
  let start = null;
  el.querySelector('.drag-handle').onpointerdown = (e) => {
    e.preventDefault();
    start = { x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop };
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove = (e) => {
    if (!start) return;
    el.style.left = Math.max(0, Math.min(innerWidth - el.offsetWidth, e.clientX - start.x)) + 'px';
    el.style.top = Math.max(0, Math.min(innerHeight - el.offsetHeight, e.clientY - start.y)) + 'px';
  };
  el.onpointerup = () => {
    if (!start) return;
    data.todoPosition = { x: parseInt(el.style.left) || 0, y: parseInt(el.style.top) || 0 };
    start = null;
    save();
  };
}
function bindTodos() {
  const form = document.querySelector('#todoForm');
  if (!form) return;
  form.onsubmit = (e) => {
    e.preventDefault();
    const text = new FormData(form).get('task').trim();
    if (text) {
      data.todos.unshift({ text, done: false });
      save();
      render();
    }
  };
  document.querySelectorAll('[data-todo-done]').forEach(
    (x) =>
      (x.onchange = () => {
        data.todos[+x.dataset.todoDone].done = x.checked;
        save();
        render();
      }),
  );
  document.querySelectorAll('[data-todo-delete]').forEach(
    (x) =>
      (x.onclick = () => {
        data.todos.splice(+x.dataset.todoDelete, 1);
        save();
        render();
      }),
  );
}
const weatherLabel = (code) =>
  code === 0
    ? 'Clear'
    : code <= 3
      ? 'Partly cloudy'
      : code <= 48
        ? 'Fog'
        : code <= 67
          ? 'Rain'
          : code <= 77
            ? 'Snow'
            : code <= 82
              ? 'Showers'
              : code <= 86
                ? 'Snow showers'
                : code >= 95
                  ? 'Thunderstorm'
                  : 'Cloudy';
const weatherSymbol = (code) =>
  code === 0
    ? '\u2600'
    : code <= 3
      ? '\u26C5'
      : code <= 48
        ? '\u{1F32B}'
        : code <= 67
          ? '\u{1F327}'
          : code <= 77
            ? '\u{1F328}'
            : code <= 86
              ? '\u{1F326}'
              : code >= 95
                ? '\u{1F329}'
                : '\u2601';
async function refreshWeatherPreview() {
  const root = document.querySelector('#widgetsSettingsCard'),
    card = root?.querySelector('[data-widget-preview="weather"]'),
    { latitude, longitude } = data.weather || {};
  if (!root || !card || !Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude)))
    return;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`,
      response = await fetch(url);
    if (!response.ok) throw Error();
    const result = await response.json(),
      current = result.current,
      daily = result.daily;
    if (!root.isConnected) return;
    card.querySelector('.weather-temp').textContent = `${Math.round(current.temperature_2m)}°`;
    card.querySelector('.weather-city').textContent = data.weather.city || 'My location';
    card.querySelector('.weather-icon').textContent = weatherSymbol(current.weather_code);
    card.querySelector('.weather-condition').textContent = weatherLabel(current.weather_code);
    card.querySelector('.weather-range').textContent =
      `H ${Math.round(daily.temperature_2m_max[0])}°  ·  L ${Math.round(daily.temperature_2m_min[0])}°`;
    card.title = `Feels like ${Math.round(current.apparent_temperature)}° · Humidity ${current.relative_humidity_2m}% · Wind ${Math.round(current.wind_speed_10m)} km/h`;
  } catch {
    if (root.isConnected) {
      card.querySelector('.weather-temp').textContent = '--°';
      card.querySelector('.weather-condition').textContent = 'Weather unavailable';
    }
  }
}
async function loadWeather() {
  const el = document.querySelector('#weather');
  if (!el) return;
  try {
    const { latitude, longitude } = data.weather || {};
    if (!Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude)))
      throw Error('Location missing');
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
    const response = await fetch(url);
    if (!response.ok) throw Error('Weather request failed');
    const weather = await response.json(),
      current = weather.current,
      daily = weather.daily;
    if (!current || !daily) throw Error('Weather data missing');
    el.querySelector('.weather-temp').textContent = `${Math.round(current.temperature_2m)}\u00B0`;
    el.querySelector('.weather-icon').textContent = weatherSymbol(current.weather_code);
    el.querySelector('.weather-condition').textContent = weatherLabel(current.weather_code);
    el.querySelector('.weather-range').textContent =
      `H ${Math.round(daily.temperature_2m_max[0])}°  ·  L ${Math.round(daily.temperature_2m_min[0])}°`;
    el.title = `Feels like ${Math.round(current.apparent_temperature)}\u00B0 · Humidity ${current.relative_humidity_2m}% · Wind ${Math.round(current.wind_speed_10m)} km/h`;
  } catch {
    el.querySelector('.weather-temp').textContent = '--\u00B0';
    el.querySelector('.weather-condition').textContent = 'Weather unavailable';
    el.querySelector('.weather-range').textContent = '';
    el.title = 'Weather unavailable. Check your internet connection.';
  }
}
async function weatherModal() {
  modal(
    'Weather location',
    `<form id="weatherForm"><label>City or town<input name="city" value="${esc(data.weather.city)}" placeholder="e.g. Anand" required></label><button class="primary">Find location</button><p class="muted">Uses Open-Meteo for location search and live conditions. No API key needed.</p></form>`,
  );
  document.querySelector('#weatherForm').onsubmit = async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.disabled = true;
    btn.textContent = 'Searching…';
    try {
      const city = new FormData(e.target).get('city').trim();
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
      ).then((r) => r.json());
      if (!geo.results?.length) throw Error('Location not found');
      const x = geo.results[0];
      data.weather = {
        city: [x.name, x.admin1, x.country].filter(Boolean).slice(0, 2).join(', '),
        latitude: x.latitude,
        longitude: x.longitude,
      };
      save();
      render();
    } catch {
      btn.disabled = false;
      btn.textContent = 'Find location';
      let msg = e.target.querySelector('.error');
      if (!msg) {
        msg = document.createElement('p');
        msg.className = 'error';
        e.target.append(msg);
      }
      msg.textContent = 'Location was not found or weather service is unavailable.';
    }
  };
}
function pinPageModal() {
  modal(
    'Pinned pages',
    `<p class="muted">Choose the pages that stay visible while you slide through the others.</p><div class="pin-page-options">${data.pages
      .map((item) => {
        const pinned = data.pinnedPageIds.includes(item.id);
        return `<button class="pin-page-choice ${pinned ? 'selected' : ''}" data-pin-page="${item.id}" aria-pressed="${pinned}">${icon(pinned ? 'pin' : 'globe')}<span>${esc(item.name)}</span><small>${pinned ? 'Pinned' : 'Pin page'}</small></button>`;
      })
      .join('')}</div><div class="page-options-list"><strong>Page options</strong>${data.pages.map((item) => `<button type="button" data-page-options="${item.id}">${esc(item.name)}</button>`).join('')}</div>`,
  );
  document.querySelectorAll('[data-page-options]').forEach((button) => {
    button.onclick = () => pageOptionsModal(button.dataset.pageOptions);
  });
  document.querySelectorAll('[data-pin-page]').forEach(
    (button) =>
      (button.onclick = () => {
        const id = button.dataset.pinPage;
        data.pinnedPageIds = data.pinnedPageIds.includes(id)
          ? data.pinnedPageIds.filter((item) => item !== id)
          : [...data.pinnedPageIds, id];
        save();
        render();
        pinPageModal();
      }),
  );
}
function bindWidgetPreviewDrag() {
  document.querySelectorAll('[data-widget-drag-source]').forEach((source) =>
    source.addEventListener('pointerdown', (event) => {
      if (event.target.closest('button,input,select,textarea,a,[contenteditable="true"]')) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      event.preventDefault();
      const type = source.dataset.widgetDragSource,
        page = data.activePage,
        clockStyle = source.dataset.clockStyle || data.clockStyle,
        stopwatchStyle = source.dataset.stopwatchStyle || data.stopwatchStyle,
        startX = event.clientX,
        startY = event.clientY,
        pointerId = event.pointerId;
      let armed = event.pointerType !== 'touch',
        dragging = false,
        holdTimer = null,
        ghost = null,
        marker = null,
        targetColumn = null;
      if (!armed)
        holdTimer = setTimeout(() => {
          armed = true;
        }, 260);
      const finish = () => {
        clearTimeout(holdTimer);
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        document.removeEventListener('pointercancel', cancel);
      };
      const removePlacement = () => {
        ghost?.remove();
        marker?.remove();
        ghost = null;
        marker = null;
        targetColumn = null;
      };
      const placeMarker = (x, y) => {
        const grid = document.querySelector('.board-grid'),
          bounds = grid?.getBoundingClientRect();
        if (
          !grid ||
          !bounds ||
          x < bounds.left ||
          x > bounds.right ||
          y < bounds.top ||
          y > bounds.bottom
        ) {
          marker?.remove();
          marker = null;
          targetColumn = null;
          return;
        }
        const columns = [...grid.querySelectorAll('.board-column')],
          direct = document.elementFromPoint(x, y)?.closest('.board-column'),
          column =
            direct ||
            columns.reduce((best, candidate) => {
              const box = candidate.getBoundingClientRect(),
                distance = Math.abs(x - (box.left + box.width / 2));
              return !best || distance < best.distance ? { column: candidate, distance } : best;
            }, null)?.column;
        if (!column) return;
        const existing =
            type === 'clock'
              ? null
              : grid.querySelector('.page-widget[data-page-widget="' + type + '"]'),
          cards = [...column.querySelectorAll(':scope > .board,:scope > .page-widget')].filter(
            (item) => item !== existing,
          ),
          before = cards.find(
            (item) =>
              y < item.getBoundingClientRect().top + item.getBoundingClientRect().height / 2,
          );
        if (!marker) {
          marker = document.createElement('div');
          marker.className = 'widget-drop-placeholder';
          marker.setAttribute('aria-hidden', 'true');
        }
        column.insertBefore(
          marker,
          before || column.querySelector(':scope > .add-board-placeholder') || null,
        );
        targetColumn = column;
      };
      const move = (moveEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        const distance = Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY);
        if (!armed) {
          if (distance > 14) finish();
          return;
        }
        if (distance < 7 && !dragging) return;
        moveEvent.preventDefault();
        if (!dragging) {
          dragging = true;
          document.querySelector('#modal').replaceChildren();
          const holder = document.createElement('div');
          holder.innerHTML = widgetPreviewMarkup(type, page, clockStyle, stopwatchStyle);
          ghost = holder.firstElementChild;
          ghost.classList.add('widget-placement-ghost');
          document.body.append(ghost);
        }
        ghost.style.left = moveEvent.clientX + 'px';
        ghost.style.top = moveEvent.clientY + 'px';
        placeMarker(moveEvent.clientX, moveEvent.clientY);
      };
      const up = (upEvent) => {
        if (upEvent.pointerId !== pointerId) return;
        if (dragging) placeMarker(upEvent.clientX, upEvent.clientY);
        finish();
        if (!dragging) return;
        if (!marker || !targetColumn) {
          removePlacement();
          customizeModal();
          return;
        }
        const grid = document.querySelector('.board-grid'),
          columnIndex = Number(targetColumn.dataset.column),
          field =
            type === 'weather'
              ? 'weatherPages'
              : type === 'stopwatch'
                ? 'timerPages'
                : type === 'timer'
                  ? 'countdownPages'
                  : 'clockPages',
          placedType =
            type === 'clock'
              ? 'clock-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7)
              : type,
          widgetKey = 'widget:' + placedType,
          existing =
            type === 'clock'
              ? null
              : grid.querySelector('.page-widget[data-page-widget="' + type + '"]');
        if (existing) existing.remove();
        if (type === 'clock') {
          data.clockWidgetsByPage[page] ??= [];
          data.clockWidgetsByPage[page].push({ id: placedType, style: clockStyle || 'digital' });
        }
        if (!data[field].includes(page)) data[field].push(page);
        if (type === 'stopwatch') {
          data.stopwatchStylesByPage ??= {};
          data.stopwatchStylesByPage[page] = stopwatchStyle;
        }
        data.widgetColumnByPage[page] ??= {};
        data.widgetColumnByPage[page][placedType] = columnIndex;
        data.canvasColumnOrder[page] ??= {};
        for (const savedColumn of Object.keys(data.canvasColumnOrder[page]))
          if (Array.isArray(data.canvasColumnOrder[page][savedColumn]))
            data.canvasColumnOrder[page][savedColumn] = data.canvasColumnOrder[page][
              savedColumn
            ].filter((key) => key !== widgetKey);
        data.canvasColumnOrder[page][columnIndex] = [...targetColumn.children]
          .filter((item) => item === marker || item.matches('[data-board],.page-widget'))
          .map((item) =>
            item === marker
              ? widgetKey
              : item.matches('[data-board]')
                ? 'board:' + item.dataset.board
                : 'widget:' + item.dataset.pageWidget,
          );
        removePlacement();
        save();
        render();
      };
      const cancel = (cancelEvent) => {
        if (cancelEvent.pointerId !== pointerId) return;
        finish();
        removePlacement();
        if (dragging) customizeModal();
      };
      document.addEventListener('pointermove', move, { passive: false });
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', cancel);
    }),
  );
}
function customizeModal() {
  const panelToRestore = activeSettingsPanel;
  const toggle = (id, title, description, checked) =>
    `<label class="setting-row"><span><strong>${title}</strong><small>${description}</small></span><input type="checkbox" id="${id}" ${checked ? 'checked' : ''}></label>`;
  const pageOptions = data.pages
      .map(
        (item) =>
          `<option value="${item.id}" ${item.id === data.activePage ? 'selected' : ''}>${esc(item.name)}</option>`,
      )
      .join(''),
    weatherSource = data.weather?.source || 'city';
  const widgetsSettings = `<section class="settings-card widgets-settings" id="widgetsSettingsCard"><h3>WIDGETS</h3><article class="widget-catalog-card clock-catalog-card"><div class="clock-variant-list">${[
    ['digital', 'Digital'],
    ['minimal', 'Minimal'],
    ['date-first', 'Date first'],
    ['analog', 'Analog'],
    ['flip', 'Flip'],
  ]
    .map(
      ([style, label]) =>
        `<div class="clock-variant"><div class="widget-drag-preview" data-widget-drag-source="clock" data-clock-style="${style}" title="Press and hold, then drag onto the page">${widgetPreviewMarkup('clock', data.activePage, style)}</div><span>${label}</span></div>`,
    )
    .join(
      '',
    )}</div><div class="widget-catalog-info"><div><strong>Clock</strong><small>Press and hold a design, then drag it onto the page. Each clock keeps its own design.</small></div></div><div class="clock-design-picker"><span>Clock design</span><div class="clock-design-options" role="group" aria-label="Clock design"><button type="button" data-clock-style-choice="digital" class="${(data.clockStyle || 'digital') === 'digital' ? 'active' : ''}">Digital</button><button type="button" data-clock-style-choice="minimal" class="${data.clockStyle === 'minimal' ? 'active' : ''}">Minimal</button><button type="button" data-clock-style-choice="date-first" class="${data.clockStyle === 'date-first' ? 'active' : ''}">Date first</button><button type="button" data-clock-style-choice="analog" class="${data.clockStyle === 'analog' ? 'active' : ''}">Analog</button></div></div><div class="clock-page-status"><span>${data.clockPages.includes(data.activePage) ? 'On this page' : 'Not on this page'}</span><button type="button" id="removeClockWidget" ${data.clockPages.includes(data.activePage) ? '' : 'hidden'}>Remove all clocks</button></div></article><article class="widget-catalog-card stopwatch-catalog-card"><div class="clock-variant-list stopwatch-variant-list">${[
    ['ring', 'Ring'],
    ['classic', 'Classic'],
    ['bar', 'Bar'],
  ]
    .map(
      ([style, label]) =>
        `<div class="clock-variant stopwatch-variant"><div class="widget-drag-preview" data-widget-drag-source="stopwatch" data-stopwatch-style="${style}" title="Press and hold, then drag onto the page">${widgetPreviewMarkup('stopwatch', data.activePage, undefined, style).replace('<article ', '<article inert ')}</div><span>${label}</span></div>`,
    )
    .join(
      '',
    )}</div><div class="widget-catalog-info"><div><strong>Stopwatch</strong><small>Press and hold the preview, then drag it onto this page.</small></div></div><div class="clock-design-picker"><span>Stopwatch design</span><div class="clock-design-options" role="group" aria-label="Stopwatch design"><button type="button" data-stopwatch-style-choice="ring" class="${(data.stopwatchStyle || 'ring') === 'ring' ? 'active' : ''}">Ring</button><button type="button" data-stopwatch-style-choice="classic" class="${data.stopwatchStyle === 'classic' ? 'active' : ''}">Classic</button><button type="button" data-stopwatch-style-choice="bar" class="${data.stopwatchStyle === 'bar' ? 'active' : ''}">Bar</button></div></div><div class="clock-page-status"><span>${data.timerPages.includes(data.activePage) ? 'On this page' : 'Not on this page'}</span><button type="button" id="removeStopwatchWidget" ${data.timerPages.includes(data.activePage) ? '' : 'hidden'}>Remove</button></div></article><article class="widget-catalog-card timer-catalog-card"><div class="widget-drag-preview" data-widget-drag-source="timer" title="Press and hold, then drag onto the page">${widgetPreviewMarkup('timer', data.activePage)}</div><div class="widget-catalog-info"><div><strong>Timer</strong><small>Countdown timer with Start, Pause, Reset, and duration controls.</small></div></div><div class="clock-page-status"><span>${data.countdownPages.includes(data.activePage) ? 'On this page' : 'Not on this page'}</span><button type="button" id="removeTimerWidget" ${data.countdownPages.includes(data.activePage) ? '' : 'hidden'}>Remove</button></div></article><article class="widget-catalog-card"><div class="widget-drag-preview" data-widget-drag-source="weather" title="Press and hold, then drag onto the page">${widgetPreviewMarkup('weather', data.activePage)}</div><div class="widget-catalog-info"><div><strong>Weather</strong><small>Current temperature and today's high and low.</small></div><span class="open-meteo-label">Open-Meteo</span></div><div class="widget-drag-hint">Press and hold this preview, then drag it onto the current page.</div><div class="widget-location-settings"><label class="widget-source-picker"><span>Location source</span><select id="weatherSource"><option value="city" ${weatherSource === 'city' ? 'selected' : ''}>Choose a city</option><option value="device" ${weatherSource === 'device' ? 'selected' : ''}>Use my current location</option></select></label><form id="weatherCityForm" ${weatherSource === 'city' ? '' : 'hidden'}><input name="city" value="${weatherSource === 'city' ? esc(data.weather?.city || '') : ''}" placeholder="Search city or town" aria-label="Search city or town"><button type="submit">Find city</button></form><div id="weatherDeviceControls" ${weatherSource === 'device' ? '' : 'hidden'}><p class="muted">Share your device location to get local weather. Your coordinates stay in this browser.</p><button type="button" id="useCurrentLocation">Use current location</button></div><p class="weather-location-error" id="weatherLocationError" hidden></p></div></article><div class="installed-widgets"><strong>On this page</strong>${
    data.weatherPages.includes(data.activePage)
      ? [data.activePage]
          .map((id) => {
            const pageInfo = data.pages.find((item) => item.id === id);
            return pageInfo
              ? `<div class="installed-widget-row"><span>${esc(pageInfo.name)} <small>Weather</small></span><button type="button" data-remove-weather-widget="${id}" aria-label="Remove weather from ${esc(pageInfo.name)}">Remove</button></div>`
              : '';
          })
          .join('')
      : '<p class="muted">No weather widgets added yet.</p>'
  }</div></section>`;
  modal(
    'Settings',
    `<div class="settings-layout"><aside class="settings-nav"><strong>Settings</strong><button class="selected" data-settings-panel="general">${icon('settings')} General</button><button data-settings-panel="widgets">${icon('grid')} Widgets</button><button data-settings-panel="language">${icon('globe')} Language</button><button data-settings-panel="info">${icon('info')} Info</button></aside><div class="settings-content"><button class="settings-x" aria-label="Close">${icon('close')}</button><div class="settings-panel" id="settingsGeneralPanel"><h2>General Settings</h2><section class="settings-card"><h3>APPEARANCE</h3>${toggle('compactMode', 'Compact mode', 'Reduce spacing to show more bookmarks.', data.compactMode)}${toggle('groupTools', 'Group right-side tools', 'Keep Search and Settings visible, and group other tools.', data.groupTools)}${toggle('hideExtra', 'Hide extra bookmarks in long boards', 'Automatically collapse long bookmark lists.', data.hideExtra)}<label class="setting-row" id="visibleBeforeHideRow" ${data.hideExtra ? '' : 'hidden'}><span><strong>Visible bookmarks before hide</strong><small>Choose how many bookmarks are shown before hiding the rest.</small></span><select id="visibleBeforeHide"><option ${data.visibleBeforeHide === 5 ? 'selected' : ''}>5</option><option ${data.visibleBeforeHide === 10 ? 'selected' : ''}>10</option><option ${data.visibleBeforeHide === 15 ? 'selected' : ''}>15</option><option ${data.visibleBeforeHide === 20 ? 'selected' : ''}>20</option></select></label>${toggle('shortTitles', 'Shorten long titles', 'Show long bookmark titles on one line.', data.shortTitles)}</section><section class="settings-card"><h3>BEHAVIOR</h3>${toggle('openNewTab', 'Open links in new tab', 'Open bookmarks in a new browser tab.', data.openNewTab)}<div class="settings-row"><span><strong>Import bookmarks</strong><small>Bring bookmarks from this browser or an exported backup.</small></span><button id="settingsImportBookmarks">Import</button></div><div class="settings-row"><span><strong>Wallpaper</strong><small>Choose an image from this device. It stays in this browser.</small></span><div class="settings-actions"><button id="chooseWallpaper">Choose image</button><button id="openGallery">Gallery</button></div></div><div class="settings-row"><span><strong>Theme</strong><small>Choose the dashboard appearance.</small></span><select id="themeChoice"><option value="dark" ${data.theme === 'dark' ? 'selected' : ''}>Dark</option><option value="light" ${data.theme === 'light' ? 'selected' : ''}>Light</option></select></div></section></div><div class="settings-panel" id="settingsWidgetsPanel" hidden><h2>Widgets</h2>${widgetsSettings}</div><div class="settings-panel" id="settingsLanguagePanel" hidden><h2>Language</h2><section class="settings-card"><h3>DISPLAY LANGUAGE</h3><label class="setting-row"><span><strong>Language</strong><small>Choose the language used across LinkNest.</small></span><div class="language-picker"><button type="button" class="language-picker-trigger" id="languageChoice" aria-haspopup="listbox" aria-expanded="false"><img src="/flags/${data.language || 'en'}.svg" alt=""><span>${languages[data.language] || languages.en}</span>${icon('chevronDown')}</button><div class="language-picker-menu" id="languageOptions" role="listbox" hidden>${Object.entries(
      languages,
    )
      .map(
        ([code, name]) =>
          `<button type="button" role="option" aria-selected="${data.language === code}" data-language-option="${code}"><img src="/flags/${code}.svg" alt=""><span>${name}</span></button>`,
      )
      .join(
        '',
      )}</div></div></label></section></div><div class="settings-panel" id="settingsInfoPanel" hidden><section class="settings-card info-project-card"><div class="info-hero"><div><div class="info-project-mark">LinkNest</div><span>Personal bookmark workspace</span></div><span class="info-version">v${APP_VERSION}</span></div><p>Keep bookmarks organized across custom pages and boards. Personalize your workspace with widgets, wallpapers, and quick actions.</p><div class="info-detail-row"><strong>Project</strong><a href="https://github.com/MANAV-PATEL13/LinkNest-Bookmarks-Manager" target="_blank" rel="noreferrer">Open LinkNest repository <span aria-hidden="true">↗</span></a></div><div class="info-detail-row"><strong>Developer</strong><a href="https://github.com/MANAV-PATEL13" target="_blank" rel="noreferrer">Manav Patel</a></div></section><section class="settings-card"><h3>CONTACT</h3><div class="info-detail-row"><strong>Email</strong><a href="mailto:manavjpatel2006@gmail.com">manavjpatel2006@gmail.com</a></div><div class="info-detail-row"><strong>GitHub</strong><a href="https://github.com/MANAV-PATEL13" target="_blank" rel="noreferrer">@MANAV-PATEL13 <span aria-hidden="true">↗</span></a></div></section></div></div></div>`,
  );
  const helpNav = document.createElement('button');
  helpNav.type = 'button';
  helpNav.dataset.settingsPanel = 'help';
  helpNav.innerHTML = icon('help') + ' Help &amp; Guide';
  document.querySelector('[data-settings-panel="info"]').before(helpNav);
  document.querySelector('.settings-content').append(createHelpGuidePanel({ esc, launchGuide: showWelcomeGuide }));
  document.querySelector('.settings-x').onclick = () => {
    document.querySelector('#modal').replaceChildren();
    activeSettingsPanel = 'general';
  };
  document.querySelectorAll('[data-settings-panel]').forEach(
    (button) =>
      (button.onclick = () => {
        activeSettingsPanel = button.dataset.settingsPanel;
        document
          .querySelectorAll('[data-settings-panel]')
          .forEach((item) => item.classList.toggle('selected', item === button));
        document.querySelector('#settingsGeneralPanel').hidden =
          button.dataset.settingsPanel !== 'general';
        document.querySelector('#settingsWidgetsPanel').hidden =
          button.dataset.settingsPanel !== 'widgets';
        document.querySelector('#settingsInfoPanel').hidden =
          button.dataset.settingsPanel !== 'info';
        document.querySelector('#settingsLanguagePanel').hidden =
          button.dataset.settingsPanel !== 'language';
        document.querySelector('#settingsHelpPanel').hidden =
          button.dataset.settingsPanel !== 'help';
      }),
  );
  document.querySelector(`[data-settings-panel="${panelToRestore}"]`)?.click();
  const languageTrigger = document.querySelector('#languageChoice');
  const languageOptions = document.querySelector('#languageOptions');
  languageTrigger.onclick = () => {
    languageOptions.hidden = !languageOptions.hidden;
    languageTrigger.setAttribute('aria-expanded', String(!languageOptions.hidden));
  };
  languageOptions.querySelectorAll('[data-language-option]').forEach((option) => {
    option.onclick = () => {
      data.language = option.dataset.languageOption;
      save();
      languageTrigger.querySelector('img').src = `/flags/${data.language}.svg`;
      languageTrigger.querySelector('span').textContent = languages[data.language];
      languageOptions
        .querySelectorAll('[role="option"]')
        .forEach((item) => item.setAttribute('aria-selected', String(item === option)));
      languageOptions.hidden = true;
      languageTrigger.setAttribute('aria-expanded', 'false');
      applyLanguage();
    };
  });
  document.querySelector('#chooseWallpaper').onclick = () =>
    document.querySelector('#wallpaperFile').click();
  document.querySelector('#openGallery').onclick = wallpaperGallery;
  document.querySelectorAll('[data-clock-style-choice]').forEach(
    (button) =>
      (button.onclick = () => {
        data.clockStyle = button.dataset.clockStyleChoice;
        save();
        render();
        customizeModal();
        requestAnimationFrame(updateClock);
      }),
  );
  document.querySelector('#removeClockWidget').onclick = () => {
    data.clockWidgetsByPage[data.activePage] = [];
    data.clockPages = data.clockPages.filter((id) => id !== data.activePage);
    save();
    render();
    customizeModal();
  };
  document.querySelectorAll('[data-stopwatch-style-choice]').forEach(
    (button) =>
      (button.onclick = () => {
        data.stopwatchStyle = button.dataset.stopwatchStyleChoice;
        save();
        render();
        customizeModal();
      }),
  );
  document.querySelector('#removeStopwatchWidget').onclick = () => {
    data.timerPages = data.timerPages.filter((id) => id !== data.activePage);
    save();
    render();
    customizeModal();
  };
  document.querySelector('#removeTimerWidget').onclick = () => {
    data.countdownPages = data.countdownPages.filter((id) => id !== data.activePage);
    save();
    render();
    customizeModal();
  };
  document.querySelector('#settingsImportBookmarks').onclick = showImportChoices;
  document.querySelector('#themeChoice').onchange = (e) => {
    data.theme = e.target.value;
    data.wallpaper = data.wallpaperByTheme?.[data.theme] || data.wallpaper;
    save();
    applyWallpaper();
    render();
    customizeModal();
  };
  document.querySelector('#visibleBeforeHide').onchange = (e) => {
    data.visibleBeforeHide = Number(e.target.value);
    save();
    render();
    customizeModal();
  };
  document.querySelector('#weatherSource').onchange = (e) => {
    data.weather = { ...data.weather, source: e.target.value };
    save();
    customizeModal();
  };
  document.querySelector('#weatherCityForm').onsubmit = async (e) => {
    e.preventDefault();
    const city = new FormData(e.target).get('city').trim(),
      button = e.target.querySelector('button'),
      error = document.querySelector('#weatherLocationError');
    if (!city) return;
    button.disabled = true;
    button.textContent = 'Searching...';
    error.hidden = true;
    try {
      const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
        ),
        result = await response.json(),
        place = result.results?.[0];
      if (!place) throw Error('City not found');
      data.weather = {
        ...data.weather,
        city: [place.name, place.admin1, place.country].filter(Boolean).slice(0, 2).join(', '),
        latitude: place.latitude,
        longitude: place.longitude,
        source: 'city',
      };
      save();
      render();
      customizeModal();
    } catch {
      error.textContent = 'Could not find that city. Try another name.';
      error.hidden = false;
      button.disabled = false;
      button.textContent = 'Find city';
    }
  };
  document.querySelector('#useCurrentLocation').onclick = () => {
    const button = document.querySelector('#useCurrentLocation'),
      error = document.querySelector('#weatherLocationError');
    if (!navigator.geolocation) {
      error.textContent = 'Location access is not available in this browser.';
      error.hidden = false;
      return;
    }
    button.disabled = true;
    button.textContent = 'Getting location...';
    navigator.geolocation.getCurrentPosition(
      (position) => {
        data.weather = {
          ...data.weather,
          city: 'My location',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          source: 'device',
        };
        save();
        render();
        customizeModal();
      },
      () => {
        error.textContent = 'Could not get your location. Allow location access and try again.';
        error.hidden = false;
        button.disabled = false;
        button.textContent = 'Use current location';
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 },
    );
  };

  document.querySelectorAll('[data-remove-weather-widget]').forEach(
    (button) =>
      (button.onclick = () => {
        data.weatherPages = data.weatherPages.filter((id) => id !== data.activePage);
        save();
        render();
        customizeModal();
      }),
  );
  ['compactMode', 'groupTools', 'hideExtra', 'shortTitles', 'openNewTab'].forEach(
    (id) =>
      (document.querySelector('#' + id).onchange = (e) => {
        data[id] = e.target.checked;
        save();
        render();
        customizeModal();
      }),
  );
  bindStopwatchWidgets();
  bindTimerWidgets();
  updateStopwatchWidgets();
  updateCountdownWidgets();
  bindWidgetPreviewDrag();
  refreshWeatherPreview();
}
function togglePrivacy() {
  data.privacy = !data.privacy;
  save();
  render();
}
function boardModal() {
  modal(
    'Create a board',
    `<form id="boardForm"><label>Board title<input name="title" placeholder="e.g. Research" required></label><button class="primary">Create board</button></form>`,
  );
  document.querySelector('#boardForm').onsubmit = (e) => {
    e.preventDefault();
    const counts = [0, 1, 2, 3, 4, 5].map(
        (column) =>
          data.boards.filter(
            (b) => b.page === data.activePage && Number(b.columnIndex ?? 0) === column,
          ).length,
      ),
      columnIndex = counts.indexOf(Math.min(...counts));
    data.boards.push({
      id: crypto.randomUUID(),
      page: data.activePage,
      title: new FormData(e.target).get('title').trim(),
      links: [],
      columnIndex,
      columnOrder: counts[columnIndex],
    });
    save();
    render();
  };
}
function linkModal(boardId, linkIndex = null) {
  const source = linkIndex == null ? null : data.boards.find((b) => b.id === boardId),
    link = source?.links[linkIndex];
  const opts = data.boards
    .filter((b) => b.page === data.activePage)
    .map(
      (b) =>
        `<option value="${b.id}" ${b.id === boardId ? 'selected' : ''}>${esc(b.title)}</option>`,
    )
    .join('');
  modal(
    link ? 'Edit bookmark' : 'Add a bookmark',
    `<form id="linkForm"><label>Website name<input name="title" value="${esc(link?.[0] || '')}" placeholder="Example: GitHub" required></label><label>Link<input name="url" type="url" value="${esc(link?.[1] || '')}" placeholder="https://example.com" required></label><label>Board<select name="board">${opts}</select></label><button class="primary">${link ? 'Save changes' : 'Save bookmark'}</button></form>`,
  );
  document.querySelector('#linkForm').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target),
      target = data.boards.find((b) => b.id === f.get('board'));
    if (!target) return;
    const edited = [f.get('title').trim(), f.get('url').trim(), '🔗'];
    if (link) {
      source.links.splice(linkIndex, 1);
      target.links.push(edited);
    } else target.links.push(edited);
    save();
    render();
  };
}
async function saveCurrentTab() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    if (!tab?.url || !/^https?:/i.test(tab.url)) {
      linkModal();
      return;
    }
    const host = new URL(tab.url).hostname;
    let board = data.boards.find((b) => b.page === data.activePage);
    if (!board) {
      board = {
        id: crypto.randomUUID(),
        page: data.activePage,
        title: 'My Bookmarks',
        links: [],
        columnIndex: 0,
      };
      data.boards.push(board);
    }
    if (board.links.some((link) => link[1] === tab.url)) {
      modal('Already saved', '<p class="muted">This page is already in your bookmarks.</p>');
      return;
    }
    board.links.push([tab.title || host, tab.url, '🔗']);
    save();
    render();
  } catch {
    linkModal();
  }
}
function showImportChoices() {
  modal(
    'Import bookmarks',
    `<div class="actions"><button id="nativeImport">Import this browser’s bookmarks</button><button id="fileImport">Import an HTML or JSON backup</button></div><p class="muted">Your bookmarks stay in this browser.</p>`,
  );
  document.querySelector('#fileImport').onclick = () =>
    document.querySelector('#fileInput').click();
  document.querySelector('#nativeImport').onclick = importNativeBookmarks;
}
async function importNativeBookmarks() {
  try {
    const [root] = await chrome.bookmarks.getTree();
    let count = 0;
    const walk = (nodes, parentName = 'Imported') => {
      for (const node of nodes || []) {
        if (node.url && /^https?:/i.test(node.url)) {
          let board = data.boards.find((b) => b.page === data.activePage && b.title === parentName);
          if (!board) {
            board = {
              id: crypto.randomUUID(),
              page: data.activePage,
              title: parentName,
              links: [],
              columnIndex: 0,
            };
            data.boards.push(board);
          }
          if (!board.links.some((link) => link[1] === node.url)) {
            board.links.push([node.title || new URL(node.url).hostname, node.url, '🔗']);
            count++;
          }
        } else if (node.children) walk(node.children, node.title || parentName);
      }
    };
    walk(root.children);
    save();
    render();
    if (!count) modal('Import bookmarks', '<p class="muted">No new web bookmarks were found.</p>');
  } catch {
    modal(
      'Import unavailable',
      '<p class="muted">Browser bookmark access is available in the installed extension. You can still import an HTML export.</p>',
    );
  }
}
function pageOptionsModal(id) {
  const page = data.pages.find((item) => item.id === id);
  if (!page) return;
  const boards = data.boards.filter((board) => board.page === id);
  const links = boards.reduce((count, board) => count + (board.links?.length || 0), 0);
  modal('Page options', `<div class="page-options-panel">
    <div class="page-options-summary"><span class="page-options-avatar" aria-hidden="true">${esc(page.name.slice(0, 1).toUpperCase())}</span><div><strong>${esc(page.name)}</strong><small>${boards.length} boards · ${links} bookmarks</small></div></div>
    <div class="page-options-section"><button type="button" class="page-delete-action page-action-row" ${data.pages.length < 2 ? 'disabled' : ''}>
      <span class="page-action-icon" aria-hidden="true">${icon('trash')}</span><span><strong>Remove page</strong><small>${data.pages.length < 2 ? 'Keep at least one page' : 'Move this page and its contents to Trash'}</small></span>
    </button></div></div>`);
  document.querySelector('.page-delete-action').onclick = () => {
    modal('Remove page?', `<div class="page-options-panel"><p class="page-confirm-copy">Move <strong>${esc(page.name)}</strong> and its contents to Trash? You can restore them later.</p><div class="page-confirm-actions"><button type="button" id="cancelRemovePage">Cancel</button><button type="button" class="page-confirm-delete" id="confirmRemovePage">${icon('trash')} Move to Trash</button></div></div>`);
    document.querySelector('#cancelRemovePage').onclick = () => pageOptionsModal(id);
    document.querySelector('#confirmRemovePage').onclick = () => {
      if (data.pages.length < 2) return;
      const fields = ['clockWidgetsByPage', 'widgetColumnByPage', 'widgetSizesByPage', 'canvasColumnOrder', 'weatherHiddenBackgroundByPage', 'widgetHiddenBackgroundByPage', 'stopwatchRingColorByPage'];
      const lists = ['clockPages', 'weatherPages', 'timerPages', 'countdownPages', 'pinnedPageIds'];
      const entry = { pageData: page, boards: data.boards.filter((board) => board.page === id), fields: {}, lists: {} };
      for (const field of fields) {
        if (data[field]?.[id] !== undefined) entry.fields[field] = data[field][id];
        if (data[field]) delete data[field][id];
      }
      for (const list of lists) {
        entry.lists[list] = data[list].includes(id);
        data[list] = data[list].filter((value) => value !== id);
      }
      data.trash.push(entry);
      data.boards = data.boards.filter((board) => board.page !== id);
      data.pages = data.pages.filter((item) => item.id !== id);
      if (data.activePage === id) data.activePage = data.pages[0].id;
      save();
      render();
    };
  };
}
function showTrash() {
  modal(
    'Recently deleted',
    data.trash.length
      ? `<div class="trash-list">${data.trash.map((x, i) => `<div class="trash-item"><span>${esc(x.pageData?.name || x.link?.[0] || x.boardData?.title || 'Board')}</span><button data-restore="${i}">Restore</button><button class="danger" data-purge="${i}">Delete</button></div>`).join('')}</div><button class="danger" id="emptyTrash">Empty trash</button>`
      : '<p class="muted">Trash is empty.</p>',
  );
  document.querySelectorAll('[data-restore]').forEach(
    (b) =>
      (b.onclick = () => {
        const x = data.trash.splice(+b.dataset.restore, 1)[0];
        if (x.link) {
          let board = data.boards.find((y) => y.title === x.board);
          if (board) board.links.push(x.link);
          else
            data.boards.push({
              id: crypto.randomUUID(),
              page: data.activePage,
              title: x.board,
              links: [x.link],
            });
        }
        if (x.boardData) data.boards.push(x.boardData);
        if (x.pageData) {
          data.pages.push(x.pageData);
          data.boards.push(...x.boards);
          for (const [field, value] of Object.entries(x.fields)) (data[field] ??= {})[x.pageData.id] = value;
          for (const [list, included] of Object.entries(x.lists)) if (included && !data[list].includes(x.pageData.id)) data[list].push(x.pageData.id);
          data.activePage = x.pageData.id;
        }
        save();
        render();
      }),
  );
  document.querySelectorAll('[data-purge]').forEach(
    (b) =>
      (b.onclick = () => {
        data.trash.splice(+b.dataset.purge, 1);
        save();
        showTrash();
      }),
  );
  document.querySelector('#emptyTrash')?.addEventListener('click', () => {
    data.trash = [];
    save();
    render();
  });
}
function download(text, name, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}
function importFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    let raw = String(reader.result),
      links = [];
    try {
      if (file.name.endsWith('.json')) {
        const obj = JSON.parse(raw);
        if (obj.boards) {
          data = { ...data, ...obj };
          save();
          render();
          return;
        }
        raw = JSON.stringify(obj);
      }
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      const anchors = [...doc.querySelectorAll('a[href]')];
      if (anchors.length)
        links = anchors.map((a) => [a.textContent.trim() || a.href, a.href, '🔗']);
      else
        links = raw
          .split(/[\r\n,\t]+/)
          .map((s) => s.trim())
          .filter((s) => /^https?:\/\//i.test(s))
          .map((url) => [new URL(url).hostname, url, '🔗']);
      if (!links.length) throw Error('No links found');
      let b = data.boards.find((x) => x.page === data.activePage);
      if (!b) {
        b = { id: crypto.randomUUID(), page: data.activePage, title: 'Imported', links: [] };
        data.boards.push(b);
      }
      b.links.push(...links);
      save();
      render();
    } catch (err) {
      alert(
        'Could not import this file. Use a browser bookmarks HTML export, a JSON backup, or a text file with one URL per line.',
      );
    }
  };
  reader.readAsText(file);
}
function hotkey(e) {
  if (e.key === 'Escape') {
    const modalRoot = document.querySelector('#modal');
    if (modalRoot?.firstElementChild) {
      modalRoot.replaceChildren();
      e.preventDefault();
      return;
    }
    if ([...document.querySelectorAll('[data-board-context]')].some((menu) => !menu.hidden)) {
      closeBoardMenus();
      e.preventDefault();
      return;
    }
    const quickForm = [...document.querySelectorAll('[data-quick-link-form]')].find(
      (form) => !form.hidden,
    );
    if (quickForm) {
      quickForm.hidden = true;
      quickForm.reset();
      e.preventDefault();
      return;
    }
    const side = document.querySelector('.welcome-side');
    if (side) {
      side.style.display = 'none';
      side.querySelector('.search')?.classList.remove('search-open');
    }
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    document.querySelector('#search')?.focus();
  }
  document.addEventListener('keydown', hotkey, { once: true });
}
let activeColumnCount = boardColumnCount();
window.addEventListener('resize', () => {
  const nextColumnCount = boardColumnCount();
  if (nextColumnCount !== activeColumnCount) {
    activeColumnCount = nextColumnCount;
    render();
  }
});
render();
applyWallpaper();
if (firstVisit) showWelcomeGuide();
function updateFlipClocks(now) {
  const hour = String(now.getHours() % 12 || 12).padStart(2, '0'),
    minute = String(now.getMinutes()).padStart(2, '0'),
    period = now.getHours() < 12 ? 'AM' : 'PM',
    reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.clock-style-flip .clock-flip').forEach((flip) => {
    [
      [flip.querySelector('.flip-hours .flip-value'), hour],
      [flip.querySelector('.flip-minutes .flip-value'), minute],
    ].forEach(([node, value]) => {
      if (node.textContent !== value) {
        const previous = node.textContent;
        node.textContent = value;
        if (previous !== '--' && !reduced) {
          const card = node.closest('.flip-card');
          card.querySelector('.flip-animation')?.remove();
          const flap = document.createElement('span');
          flap.className = 'flip-animation';
          flap.setAttribute('aria-hidden', 'true');
          const digit = document.createElement('span');
          digit.textContent = previous;
          flap.append(digit);
          card.append(flap);
          flap.addEventListener('animationend', () => flap.remove(), { once: true });
        }
      }
    });
    flip.querySelector('.flip-period').textContent = period;
    flip
      .closest('.clock-board-widget')
      .setAttribute(
        'aria-label',
        'Clock: ' +
          now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }),
      );
  });
}
