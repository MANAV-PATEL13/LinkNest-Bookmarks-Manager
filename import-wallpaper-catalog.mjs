import fs from 'node:fs';

const catalogPath = 'public/wallpaper/catalog.json';
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const additions = [
  ['black-sand-ripples', 'Black Sand Ripples'],
  ['alpine-starlight', 'Alpine Starlight'],
  ['arctic-water', 'Arctic Water'],
  ['winter-tree', 'Winter Tree'],
  ['harbour-at-night', 'Harbour at Night'],
  ['sunset-silhouette', 'Sunset Silhouette'],
  ['moonlit-mountains-illustration', 'Moonlit Mountains Illustration'],
  ['misty-forest', 'Misty Forest'],
  ['emerald-ribbons', 'Emerald Ribbons'],
  ['teal-ribbons', 'Teal Ribbons'],
  ['industrial-sunset', 'Industrial Sunset'],
  ['crimson-guardian', 'Crimson Guardian'],
  ['white-geometric-forms', 'White Geometric Forms'],
  ['forest-ferns', 'Forest Ferns'],
];
for (const theme of ['dark', 'light']) {
  const defaults = catalog.themeDefaults[theme];
  for (const [name, label] of additions) {
    const file = `wallpaper/custom/${name}.jpg`;
    if (catalog.themes[theme].some((item) => item.file === file)) continue;
    catalog.themes[theme].push({
      id: `${theme}/custom/${name}`,
      file,
      label,
      style: {
        primary: defaults.primary,
        boardBackgroundColor: defaults.boardBackgroundColor,
        boardBackgroundOpacity: defaults.boardBackgroundOpacity,
        boardBackdropBlur: defaults.boardBackdropBlur,
      },
    });
  }
}
catalog.liveWallpapers = [
  { id: 'formula-one-racing', label: 'Formula One Racing', file: 'wallpaper/live/formula-one-racing.mp4' },
  { id: 'mercedes-f1', label: 'Mercedes F1', file: 'wallpaper/live/mercedes-f1.mp4' },
  { id: 'interstellar-black-hole', label: 'Interstellar Black Hole', file: 'wallpaper/live/interstellar-black-hole.mp4' },
];
fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
