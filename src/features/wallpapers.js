import { createWallpaperMedia } from './wallpaper-media.js';
import { setWidgetWallpaper } from './widget-contrast.js';

export function createWallpaperFeatures({ data, save, render, icon, esc, modal }) {
  function updateWallpaperInk(image, dimming = 22) {
    setWidgetWallpaper(image, dimming);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 32;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(image, 0, 0, 32, 32);
      const pixels = ctx.getImageData(0, 0, 32, 32).data;
      let light = 0;
      for (let i = 0; i < pixels.length; i += 4)
        light += (pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722);
      const brightness = (light / (pixels.length / 4)) * (1 - dimming / 100) + 14 * dimming / 100;
      document.body.dataset.wallpaperInk = brightness > 145 ? 'dark' : 'light';
    } catch {
      delete document.body.dataset.wallpaperInk;
    }
  }
  let liveWallpaperObjectUrl = null;
  let liveWallpaperApplyToken = 0;
  const isLiveSelected = (theme, file) =>
    !!data.wallpaperMotionByTheme?.[theme] && data.bundledLiveByTheme?.[theme] === file;
  const liveCardMedia = (item) =>
    `<video src="/${item.file}#t=0.1" preload="metadata" muted playsinline aria-hidden="true"></video>`;
  function selectGalleryWallpaper(item, theme, live = false) {
    data.wallpaperByTheme ??= {};
    data.wallpaperMotionByTheme ??= {};
    data.bundledLiveByTheme ??= {};
    data.wallpaperMotionByTheme[theme] = live;
    if (live) data.bundledLiveByTheme[theme] = item.file;
    else {
      delete data.bundledLiveByTheme[theme];
      data.wallpaperByTheme[theme] = `/${item.file}`;
      if (theme === data.theme) data.wallpaper = `/${item.file}`;
    }
    const style = item.style;
    if (style) {
      data.wallpaperStyles ??= {};
      data.wallpaperStyles[theme] = {
        primary: style.primary,
        boardColor: style.boardBackgroundColor,
        opacity: Math.round(style.boardBackgroundOpacity * 100),
        blur: style.boardBackdropBlur,
      };
    }
    save();
    applyWallpaper();
    render();
  }
  async function wallpaperGallery() {
    data.wallpaper = data.wallpaperByTheme?.[data.theme] || data.wallpaper;
    let showAll = false;
    const draw = async () => {
      const catalog = await fetch('/wallpaper/catalog.json').then((r) => r.json()),
        items = catalog.themes[data.theme] || [],
        grid = document.querySelector('#wallpaperGrid');
      if (!grid) return;
      document.querySelector('#starterWallpaperCount').textContent = items.length;
      const liveItems = catalog.liveWallpapers || [];
      const liveGrid = document.querySelector('#liveWallpaperGrid');
      liveGrid.innerHTML = liveItems.map((item, index) =>
        `<button class="wallpaper-card ${isLiveSelected(data.theme, item.file) ? 'selected' : ''}" data-live-index="${index}" title="${esc(item.label)}">${liveCardMedia(item)}<span>${esc(item.label)} · Live</span></button>`
      ).join('');
      liveGrid.querySelectorAll('[data-live-index]').forEach((card) => {
        card.onclick = () => {
          selectGalleryWallpaper(liveItems[Number(card.dataset.liveIndex)], data.theme, true);
          wallpaperGallery();
        };
      });
      const current = data.wallpaperByTheme?.[data.theme] || data.wallpaper;
      const userImages = [
        ...new Set(
          [current].filter((src) => typeof src === 'string' && src.startsWith('data:image/')),
        ),
      ];
      document.querySelector('#yourWallpaperCount').textContent = userImages.length;
      document.querySelector('#yourWallpaperItems').innerHTML = userImages.length
        ? userImages
            .map(
              (src, i) =>
                `<article class="your-wallpaper-card"><img src="${src}" alt="Your wallpaper"><div class="your-wallpaper-actions"><button data-user-edit="${i}" title="Adjust wallpaper style" aria-label="Adjust wallpaper style">${icon('edit')}</button><button data-user-download="${i}" title="Download wallpaper" aria-label="Download wallpaper">${icon('download')}</button><button data-user-delete="${i}" title="Remove wallpaper" aria-label="Remove wallpaper">${icon('trash')}</button></div></article>`,
            )
            .join('')
        : '<p class="wallpaper-empty">Uploaded wallpapers will appear here.</p>';
      document
        .querySelectorAll('[data-user-edit]')
        .forEach((btn) => (btn.onclick = wallpaperStyleModal));
      document
        .querySelectorAll('[data-user-download]')
        .forEach(
          (btn) =>
            (btn.onclick = () =>
              download(
                userImages[Number(btn.dataset.userDownload)],
                'my-wallpaper.png',
                'image/png',
              )),
        );
      document.querySelectorAll('[data-user-delete]').forEach(
        (btn) =>
          (btn.onclick = () => {
            const fallback =
              data.theme === 'dark' ? '/wallpaper/custom/violet-mountain-night.webp' : '/wallpaper/custom/arctic-water.jpg';
            data.wallpaperByTheme[data.theme] = fallback;
            data.wallpaper = fallback;
            save();
            applyWallpaper();
            render();
            wallpaperGallery();
          }),
      );
      const visible = showAll ? items : items.slice(0, 6);
      grid.innerHTML = visible
        .map(
          (w) =>
            `<button class="wallpaper-card ${!data.wallpaperMotionByTheme?.[data.theme] && current === `/${w.file}` ? 'selected' : ''}" data-wallpaper="/${w.file}" title="${esc(w.label)}"><img src="/${w.file}" loading="lazy" alt=""><span>${esc(w.label)}</span></button>`,
        )
        .join('');
      grid.querySelectorAll('[data-wallpaper]').forEach(
        (card) =>
          (card.onclick = () => {
            selectGalleryWallpaper(items.find((item) => `/${item.file}` === card.dataset.wallpaper), data.theme);
            wallpaperGallery();
          }),
      );
      const more = document.querySelector('#wallpaperMore');
      more.textContent = showAll ? 'Show fewer' : 'More Wallpapers';
      more.onclick = moreWallpapersModal;
    };
    modal(
      'Wallpaper',
      `<div class="wallpaper-panel"><div class="wallpaper-panel-head"><h3>Style</h3><div class="wallpaper-theme-toggle"><button data-gallery-theme="dark" class="${data.theme === 'dark' ? 'active' : ''}">Dark</button><button data-gallery-theme="light" class="${data.theme === 'light' ? 'active' : ''}">Light</button></div></div><div class="wallpaper-panel-scroll"><details class="wallpaper-section" open><summary>Your Wallpapers <span id="yourWallpaperCount">0</span></summary><div class="your-wallpaper-items" id="yourWallpaperItems"></div></details><details class="wallpaper-section" open><summary>Live Wallpapers</summary><div class="wallpaper-grid" id="liveWallpaperGrid"></div></details><details class="wallpaper-section" open><summary>Starter Wallpapers <span id="starterWallpaperCount">${data.wallpaperCatalogCount || 27}</span></summary><div class="wallpaper-grid" id="wallpaperGrid"><p class="muted">Loading wallpapers...</p></div></details></div><div class="wallpaper-panel-footer"><button id="adjustWallpaperStyle">Adjust style</button><button id="wallpaperUpload">Upload Wallpaper</button><button id="wallpaperLiveUpload">Upload Live Wallpaper</button>${data.wallpaperMotionByTheme?.[data.theme] ? `<button id="removeLiveWallpaper">Remove Live Wallpaper</button>` : ``}<button id="wallpaperMore">More Wallpapers</button></div></div>`,
    );
    document.querySelectorAll('[data-gallery-theme]').forEach(
      (btn) =>
        (btn.onclick = () => {
          data.theme = btn.dataset.galleryTheme;
          data.wallpaper = data.wallpaperByTheme?.[data.theme] || null;
          save();
          applyWallpaper();
          render();
          wallpaperGallery();
        }),
    );
    document.querySelector('#adjustWallpaperStyle').onclick = wallpaperStyleModal;
    document.querySelector('#wallpaperUpload').onclick = () =>
      document.querySelector('#wallpaperFile').click();
    document.querySelector('#wallpaperLiveUpload').onclick = () =>
      document.querySelector('#liveWallpaperFile').click();
    document.querySelector('#removeLiveWallpaper')?.addEventListener('click', () => {
      data.wallpaperMotionByTheme[data.theme] = false;
      if (data.bundledLiveByTheme) delete data.bundledLiveByTheme[data.theme];
      save();
      applyWallpaper();
      render();
      wallpaperGallery();
    });
    try {
      await draw();
    } catch {
      const grid = document.querySelector('#wallpaperGrid');
      if (grid) grid.innerHTML = '<p class="wallpaper-empty">Wallpaper gallery could not load.</p>';
    }
  }
  async function moreWallpapersModal() {
    let category = 'All',
      themeFilter = 'Both',
      sortMode = 'Recent',
      query = '';
    const featured = ['violet-mountain-night', 'mustang-under-red-lights', 'aurora-over-mountains', 'alpine-starlight'];
    const tags = {
      Cars: ['mustang-under-red-lights'],
      Cities: ['harbour-at-night', 'industrial-sunset'],
      Nature: ['alpine-lake-at-dusk', 'aurora-over-mountains', 'alpine-starlight', 'arctic-water', 'black-sand-ripples', 'forest-ferns', 'misty-forest', 'winter-tree', 'sunset-silhouette', 'violet-mountain-night'],
      Art: ['abstract-celestial-figure', 'red-veil', 'crimson-guardian', 'moonlit-mountains-illustration', 'emerald-ribbons', 'teal-ribbons', 'white-geometric-forms'],
    };
    let catalog;
    try {
      catalog = await fetch('/wallpaper/catalog.json').then((r) => r.json());
    } catch {
      return;
    }
    const all = Object.entries(catalog.themes).flatMap(([theme, items]) =>
      [...items, ...(catalog.liveWallpapers || []).map((item) => ({ ...item, live: true }))].map(
        (item, order) => ({ ...item, theme, order, id: item.live ? item.id : item.file.split('/').pop().replace(/\.(webp|jpg)$/i, '') }),
      ),
    );
    modal(
      'More Wallpapers',
      `<div class="more-wallpapers"><header class="more-wallpapers-head"><h2>More Wallpapers</h2><label class="wallpaper-search"><span>${icon('search')}</span><input id="wallpaperSearch" placeholder="Search here"></label><div class="more-wallpapers-tools"><button id="wallpaperFullscreen" title="Toggle fullscreen" aria-label="Toggle fullscreen">${icon('fullscreen')}</button><button id="wallpaperClose" title="Close" aria-label="Close">${icon('close')}</button></div></header><div class="more-wallpapers-filters"><nav class="wallpaper-categories">${['All', 'Featured', 'Live', 'Cars', 'Cities', 'Nature', 'Art'].map((name) => `<button data-category="${name}" class="${name === category ? 'active' : ''}">${name}</button>`).join('')}</nav><div class="wallpaper-filter-right"><div class="wallpaper-mode">${['Both', 'Dark', 'Light'].map((name) => `<button data-theme-filter="${name}" class="${name === themeFilter ? 'active' : ''}">${name}</button>`).join('')}</div><select id="wallpaperSort" aria-label="Sort wallpapers"><option>Recent</option><option>Oldest</option><option>Name</option></select></div></div><div class="more-wallpapers-grid" id="moreWallpaperGrid"></div></div>`,
    );
    const grid = document.querySelector('#moreWallpaperGrid');
    const draw = () => {
      let items = all.filter(
        (item) =>
          (themeFilter === 'Both' || item.theme === themeFilter.toLowerCase()) &&
          (!query || item.label.toLowerCase().includes(query.toLowerCase())),
      );
      if (themeFilter === 'Both') {
        const unique = new Map();
        for (const item of items) {
          const existing = unique.get(item.file);
          if (!existing || item.theme === data.theme) unique.set(item.file, item);
        }
        items = [...unique.values()];
      }
      if (category === 'Live') items = items.filter((item) => item.live);
      else if (category === 'Featured') items = items.filter((item) => featured.includes(item.id));
      else if (tags[category]) items = items.filter((item) => tags[category].includes(item.id));
      if (sortMode === 'Recent') items.sort((a, b) => b.order - a.order);
      else if (sortMode === 'Oldest') items.sort((a, b) => a.order - b.order);
      else items.sort((a, b) => a.label.localeCompare(b.label));
      grid.innerHTML = items.length
        ? items
            .map(
              (item) =>
                `<button class="more-wallpaper-card ${(item.live ? isLiveSelected(item.theme, item.file) : !data.wallpaperMotionByTheme?.[item.theme] && data.wallpaperByTheme?.[item.theme] === `/${item.file}`) ? 'selected' : ''}" data-wallpaper="/${item.file}" data-wallpaper-theme="${item.theme}" title="${esc(item.label)}">${item.live ? liveCardMedia(item) : `<img src="/${item.file}" loading="lazy" alt="">`}<span>${esc(item.label)}${item.live ? " · Live" : ""}</span></button>`,
            )
            .join('')
        : '<p class="wallpaper-empty">No wallpapers match these filters.</p>';
      grid.querySelectorAll('[data-wallpaper]').forEach(
        (card) =>
          (card.onclick = () => {
            const selectedTheme = card.dataset.wallpaperTheme;
            const selected = [...catalog.themes[selectedTheme], ...(catalog.liveWallpapers || [])].find(
              (item) => `/${item.file}` === card.dataset.wallpaper,
            );
            if (!selected) return;
            selectGalleryWallpaper(selected, selectedTheme, selected.file.startsWith('wallpaper/live/'));
            moreWallpapersModal();
          }),
      );
    };
    const select = (selector, fn) =>
      document.querySelectorAll(selector).forEach(
        (btn) =>
          (btn.onclick = () => {
            fn(btn);
            document
              .querySelectorAll(selector)
              .forEach((other) => other.classList.toggle('active', other === btn));
            draw();
          }),
      );
    select('[data-category]', (btn) => (category = btn.dataset.category));
    select('[data-theme-filter]', (btn) => (themeFilter = btn.dataset.themeFilter));
    document.querySelector('#wallpaperSearch').oninput = (e) => {
      query = e.target.value;
      draw();
    };
    document.querySelector('#wallpaperSort').onchange = (e) => {
      sortMode = e.target.value;
      draw();
    };
    document.querySelector('#wallpaperClose').onclick = wallpaperGallery;
    document.querySelector('#wallpaperFullscreen').onclick = () => {
      const dialog = document.querySelector('.dialog:has(.more-wallpapers)');
      dialog.classList.toggle('wallpaper-fullscreen');
      document.querySelector('#wallpaperFullscreen').innerHTML = icon(
        dialog.classList.contains('wallpaper-fullscreen') ? 'compress' : 'fullscreen',
      );
    };
    draw();
  }
  function wallpaperStyleModal() {
    const current = data.wallpaperStyles?.[data.theme] || {
      primary: data.theme === 'dark' ? '#A8A8A8' : '#AA9374',
      boardColor: data.theme === 'dark' ? '#1B1C17' : '#ECECEA',
      opacity: 50,
      blur: 16,
    };
    const defaults = {
      primary: data.theme === 'dark' ? '#A8A8A8' : '#AA9374',
      boardColor: data.theme === 'dark' ? '#1B1C17' : '#ECECEA',
      opacity: 50,
      blur: 16,
      dimming: 22,
    };
    modal(
      'Adjust Wallpaper Style',
      `<div class="wallpaper-style"><p>Customize this theme on this device. Changes preview live.</p><div class="style-colors"><label>Primary color<input type="color" id="stylePrimary" value="${current.primary}"></label><label>Board color<input type="color" id="styleBoard" value="${current.boardColor}"></label></div><label class="range-row">Board opacity <output id="opacityValue">${current.opacity}%</output><input type="range" min="0" max="100" id="styleOpacity" value="${current.opacity}"></label><label class="range-row">Board blur <output id="blurValue">${current.blur}px</output><input type="range" min="0" max="32" id="styleBlur" value="${current.blur}"></label><label class="range-row">Wallpaper dimming <output id="dimmingValue">${current.dimming ?? 22}%</output><input type="range" min="0" max="60" id="styleDimming" value="${current.dimming ?? 22}"></label><div class="modal-actions"><button id="styleCancel">Cancel</button><button id="styleReset">Reset</button><button class="primary" id="styleSave">Save</button></div></div>`,
    );
    const primary = document.querySelector('#stylePrimary'),
      board = document.querySelector('#styleBoard'),
      opacity = document.querySelector('#styleOpacity'),
      blur = document.querySelector('#styleBlur'),
      dimming = document.querySelector('#styleDimming');
    const preview = () => {
      document.documentElement.style.setProperty('--accent', primary.value);
      document.documentElement.style.setProperty('--board-color', board.value);
      document.documentElement.style.setProperty(
        '--board-opacity',
        (Number(opacity.value) / 100).toString(),
      );
      document.documentElement.style.setProperty('--board-blur', `${Number(blur.value)}px`);
      document.documentElement.style.setProperty(
        '--wallpaper-dimming',
        (Number(dimming.value) / 100).toString(),
      );
      document.querySelector('#opacityValue').textContent = opacity.value + '%';
      document.querySelector('#blurValue').textContent = blur.value + 'px';
      document.querySelector('#dimmingValue').textContent = dimming.value + '%';
    };
    [primary, board, opacity, blur, dimming].forEach((input) =>
      input.addEventListener('input', preview),
    );
    document.querySelector('#styleCancel').onclick = () => {
      render();
      wallpaperGallery();
    };
    document.querySelector('#styleReset').onclick = () => {
      primary.value = defaults.primary;
      board.value = defaults.boardColor;
      opacity.value = defaults.opacity;
      blur.value = defaults.blur;
      dimming.value = defaults.dimming;
      preview();
    };
    document.querySelector('#styleSave').onclick = () => {
      data.wallpaperStyles = data.wallpaperStyles || {};
      data.wallpaperStyles[data.theme] = {
        primary: primary.value,
        boardColor: board.value,
        opacity: Number(opacity.value),
        blur: Number(blur.value),
        dimming: Number(dimming.value),
      };
      save();
      render();
      wallpaperGallery();
    };
  }
  const {
    detectWallpaperPalette,
    cropWallpaperImage,
    openLiveWallpaperDb,
    storeLiveWallpaper,
    readLiveWallpaper,
    getMotionWallpaperFrame,
  } = createWallpaperMedia({ data, save, render, icon, esc, modal });

  async function liveWallpaperSelected(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const supported =
      file.type.startsWith('video/') ||
      ['image/gif', 'image/webp', 'image/apng'].includes(file.type);
    if (!supported) {
      alert('Choose an MP4, WebM, GIF, or WebP live wallpaper.');
      return;
    }
    try {
      if (navigator.storage?.persist) await navigator.storage.persist();
      if (navigator.storage?.estimate) {
        const estimate = await navigator.storage.estimate(),
          available = Math.max(0, (estimate.quota || 0) - (estimate.usage || 0));
        if (available && file.size > available * 0.9) {
          const free = (available / 1024 / 1024).toFixed(0);
          alert(
            'This browser has about ' +
              free +
              ' MB of storage available. Free browser storage or use a shorter/lower-resolution wallpaper.',
          );
          return;
        }
      }
    } catch {}
    const theme = data.theme,
      previousStyle = data.wallpaperStyles?.[theme];
    try {
      const frame = await getMotionWallpaperFrame(file);
      await storeLiveWallpaper(theme, file);
      data.wallpaperMotionByTheme = data.wallpaperMotionByTheme || {};
      data.wallpaperMotionByTheme[theme] = true;
      if (data.bundledLiveByTheme) delete data.bundledLiveByTheme[theme];
      data.wallpaperByTheme = data.wallpaperByTheme || {};
      data.wallpaperByTheme[theme] = null;
      let palette = null;
      try {
        if (frame) palette = await detectWallpaperPalette(frame);
      } catch {}
      if (palette) {
        data.wallpaperStyles = data.wallpaperStyles || {};
        const style = previousStyle || {
          primary: theme === 'dark' ? '#A8A8A8' : '#E29C89',
          boardColor: theme === 'dark' ? '#1B1C17' : '#ECECEA',
          opacity: 50,
          blur: 16,
        };
        data.wallpaperStyles[theme] = { ...style, ...palette };
      }
      save();
      await applyWallpaper();
      render();
      wallpaperGallery();
    } catch (error) {
      const message =
        error?.name === 'QuotaExceededError'
          ? 'Browser storage is full. Remove an old wallpaper or free browser storage, then try again.'
          : 'Could not save this wallpaper. Check that the file is a valid MP4, WebM, GIF, or WebP and try again.';
      alert(message);
    }
  }
  async function wallpaperSelected(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Choose an image file.');
      e.target.value = '';
      return;
    }
    const sourceUrl = URL.createObjectURL(file);
    const cropped = await cropWallpaperImage(sourceUrl, file.type);
    URL.revokeObjectURL(sourceUrl);
    if (!cropped) {
      wallpaperGallery();
      return;
    }
    const theme = data.theme,
      previousWallpaper = data.wallpaper,
      previousThemeWallpaper = data.wallpaperByTheme?.[theme],
      previousStyle = data.wallpaperStyles?.[theme],
      previousMotion = data.wallpaperMotionByTheme?.[theme];
    let palette = null;
    try {
      palette = await detectWallpaperPalette(cropped);
    } catch {}
    data.wallpaper = data.wallpaperByTheme?.[theme] || cropped;
    data.wallpaperMotionByTheme = data.wallpaperMotionByTheme || {};
    data.wallpaperMotionByTheme[theme] = false;
    data.wallpaperByTheme = data.wallpaperByTheme || {};
    data.wallpaperByTheme[theme] = cropped;
    if (palette) {
      data.wallpaperStyles = data.wallpaperStyles || {};
      const style = data.wallpaperStyles[theme] || {
        primary: theme === 'dark' ? '#A8A8A8' : '#E29C89',
        boardColor: theme === 'dark' ? '#1B1C17' : '#ECECEA',
        opacity: 50,
        blur: 16,
      };
      data.wallpaperStyles[theme] = { ...style, ...palette };
    }
    try {
      save();
    } catch {
      data.wallpaper = previousWallpaper;
      if (previousThemeWallpaper === undefined) delete data.wallpaperByTheme[theme];
      else data.wallpaperByTheme[theme] = previousThemeWallpaper;
      if (previousStyle === undefined) delete data.wallpaperStyles?.[theme];
      else data.wallpaperStyles[theme] = previousStyle;
      data.wallpaperMotionByTheme[theme] = previousMotion;
      alert(
        'Could not save wallpaper. Source file: ' +
          (file.size / 1048576).toFixed(2) +
          ' MB; processed image: ' +
          (Math.ceil((cropped.length * 3) / 4) / 1048576).toFixed(2) +
          ' MB. Browser storage may be full.',
      );
      wallpaperGallery();
      return;
    }
    await applyWallpaper();
    document.querySelector('#modal').innerHTML = '';
    render();
    e.target.value = '';
  }
  async function applyWallpaper() {
    const token = ++liveWallpaperApplyToken,
      theme = data.theme;
    let layer = document.querySelector('#wallpaperMotionLayer');
    if (data.wallpaperMotionByTheme?.[theme]) {
      setWidgetWallpaper(null);
      delete document.body.dataset.wallpaperInk;
      document.body.style.backgroundColor = 'transparent';
      document.body.style.backgroundImage =
        'linear-gradient(rgba(12,14,15,.25),rgba(12,14,15,.25))';
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundPosition = 'center';
      document.body.style.backgroundAttachment = 'fixed';
      try {
        const bundled = data.bundledLiveByTheme?.[theme];
        const blob = bundled ? null : await readLiveWallpaper(theme);
        if (token !== liveWallpaperApplyToken) return;
        if (!bundled && !blob) throw Error('Wallpaper media is missing');
        if (!layer) {
          layer = document.createElement('div');
          layer.id = 'wallpaperMotionLayer';
          layer.setAttribute('aria-hidden', 'true');
          document.body.prepend(layer);
        }
        if (liveWallpaperObjectUrl) URL.revokeObjectURL(liveWallpaperObjectUrl);
        liveWallpaperObjectUrl = bundled ? null : URL.createObjectURL(blob);
        const media = bundled || blob.type.startsWith('video/')
          ? document.createElement('video')
          : document.createElement('img');
        if (media instanceof HTMLVideoElement) {
          media.autoplay = true;
          media.muted = true;
          media.loop = true;
          media.playsInline = true;
          media.preload = 'auto';
        }
        media.src = bundled ? `/${bundled}` : liveWallpaperObjectUrl;
        media.addEventListener(media instanceof HTMLVideoElement ? 'loadeddata' : 'load', () => {
          if (token === liveWallpaperApplyToken) updateWallpaperInk(media, 22);
        }, { once: true });
        media.addEventListener('error', () => {
          if (token !== liveWallpaperApplyToken) return;
          data.wallpaperMotionByTheme[theme] = false;
          save();
          applyWallpaper();
        }, { once: true });
        layer.replaceChildren(media);
        if (media instanceof HTMLVideoElement) media.play().catch(() => {});
        return;
      } catch {
        if (token !== liveWallpaperApplyToken) return;
        data.wallpaperMotionByTheme[theme] = false;
        save();
        layer?.remove();
        if (liveWallpaperObjectUrl) URL.revokeObjectURL(liveWallpaperObjectUrl);
        liveWallpaperObjectUrl = null;
      }
    } else {
      layer?.remove();
      if (liveWallpaperObjectUrl) URL.revokeObjectURL(liveWallpaperObjectUrl);
      liveWallpaperObjectUrl = null;
    }
    const defaultWallpaper =
      theme === 'dark' ? '/wallpaper/custom/violet-mountain-night.webp' : '/wallpaper/custom/arctic-water.jpg';
    let wallpaper = data.wallpaperByTheme?.[theme] || data.wallpaper || defaultWallpaper;
    const wallpaperLoaded = await new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = wallpaper;
      if (image.complete) resolve(image.naturalWidth > 0 ? image : null);
    });
    if (token !== liveWallpaperApplyToken) return;
    if (!wallpaperLoaded) {
      wallpaper = defaultWallpaper;
      data.wallpaperByTheme ??= {};
      data.wallpaperByTheme[theme] = defaultWallpaper;
      data.wallpaper = defaultWallpaper;
      const fallback = new Image();
      fallback.onload = () => {
        if (token === liveWallpaperApplyToken) updateWallpaperInk(fallback, data.wallpaperStyles?.[theme]?.dimming ?? 22);
      };
      fallback.src = defaultWallpaper;
      try {
        save();
      } catch {
        // The built-in wallpaper still renders if browser storage is full.
      }
    }
    if (wallpaperLoaded) updateWallpaperInk(wallpaperLoaded, data.wallpaperStyles?.[theme]?.dimming ?? 22);
    document.body.style.backgroundColor = '';
    document.body.style.backgroundImage = `linear-gradient(rgba(12,14,15,var(--wallpaper-dimming,.22)),rgba(12,14,15,var(--wallpaper-dimming,.22))),url("${wallpaper}")`;
    document.body.style.backgroundSize = 'cover,cover';
    document.body.style.backgroundPosition = 'center,center';
    document.body.style.backgroundAttachment = 'fixed,fixed';
  }

  return {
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
  };
}
