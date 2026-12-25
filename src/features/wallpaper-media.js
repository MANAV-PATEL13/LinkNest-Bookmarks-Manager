export function createWallpaperMedia({ data, save, render, icon, esc, modal }) {
  async function detectWallpaperPalette(source) {
    const image = new Image();
    image.src = source;
    await image.decode();
    const size = 64,
      canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return null;
    context.drawImage(image, 0, 0, size, size);
    const pixels = context.getImageData(0, 0, size, size).data,
      bins = Array.from({ length: 18 }, () => ({
        weight: 0,
        r: 0,
        g: 0,
        b: 0,
        saturation: 0,
        hue: 0,
      }));
    for (let i = 0; i < pixels.length; i += 4) {
      const r = pixels[i],
        g = pixels[i + 1],
        b = pixels[i + 2],
        alpha = pixels[i + 3] / 255;
      if (alpha < 0.55) continue;
      const max = Math.max(r, g, b),
        min = Math.min(r, g, b),
        delta = max - min,
        light = (max + min) / 510,
        saturation = delta === 0 ? 0 : delta / (255 - Math.abs(max + min - 255)),
        hue =
          delta === 0
            ? 0
            : max === r
              ? 60 * (((g - b) / delta) % 6)
              : max === g
                ? 60 * ((b - r) / delta + 2)
                : 60 * ((r - g) / delta + 4),
        normalizedHue = (hue + 360) % 360;
      const weight = alpha * (0.2 + saturation) * (0.45 + Math.sin(Math.PI * light) * 0.55),
        bin = bins[Math.floor(normalizedHue / 20) % 18];
      bin.weight += weight;
      bin.r += r * weight;
      bin.g += g * weight;
      bin.b += b * weight;
      bin.saturation += saturation * weight;
      bin.hue += normalizedHue * weight;
    }
    const strongest = bins.reduce((best, bin) => (bin.weight > best.weight ? bin : best), bins[0]);
    if (!strongest.weight) return null;
    const rgb = [strongest.r, strongest.g, strongest.b].map((value) =>
        Math.round(value / strongest.weight),
      ),
      hex = '#' + rgb.map((value) => value.toString(16).padStart(2, '0')).join('');
    const hue = strongest.hue / strongest.weight,
      saturation = Math.max(0.18, Math.min(0.72, (strongest.saturation / strongest.weight) * 0.72)),
      lightness = data.theme === 'dark' ? 0.16 : 0.9;
    const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation,
      x = chroma * (1 - Math.abs(((hue / 60) % 2) - 1)),
      m = lightness - chroma / 2;
    let channels =
      hue < 60
        ? [chroma, x, 0]
        : hue < 120
          ? [x, chroma, 0]
          : hue < 180
            ? [0, chroma, x]
            : hue < 240
              ? [0, x, chroma]
              : hue < 300
                ? [x, 0, chroma]
                : [chroma, 0, x];
    const boardColor =
      '#' +
      channels
        .map((value) =>
          Math.round((value + m) * 255)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('');
    return { primary: hex, boardColor };
  }
  function cropWallpaperImage(source, mimeType) {
    return new Promise((resolve) => {
      modal(
        'Crop wallpaper',
        `<div class="crop-editor"><div class="crop-help"><strong>Choose the visible area</strong><span>Display-shaped crop · Drag to move, handles to resize</span></div><div class="crop-viewport"><div class="crop-stage"><img id="cropImage" src="${esc(source)}" alt="Wallpaper crop preview"><div class="crop-selection" id="cropSelection"><div class="crop-grid-lines"></div>${['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].map((handle) => `<span class="crop-handle crop-${handle}" data-crop-handle="${handle}"></span>`).join('')}</div></div></div><div class="crop-actions"><button id="cropReset">Reset selection</button><span></span><button id="cropCancel">Cancel</button><button class="primary" id="cropApply">Use crop</button></div></div>`,
      );
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        document.querySelector('#modal').replaceChildren();
        resolve(value);
      };
      document.querySelector('.close').onclick = () => finish(null);
      document.querySelector('.veil').onclick = (event) => {
        if (event.target.classList.contains('veil')) finish(null);
      };
      document.querySelector('#cropCancel').onclick = () => finish(null);
      const image = document.querySelector('#cropImage'),
        stage = document.querySelector('.crop-stage'),
        selectionBox = document.querySelector('#cropSelection'),
        aspect = innerWidth / innerHeight;
      let bounds = null,
        selection = null,
        drag = null,
        drawPending = false;
      const draw = () => {
        if (!selection || drawPending) return;
        drawPending = true;
        requestAnimationFrame(() => {
          drawPending = false;
          if (!selection) return;
          selectionBox.style.left = `${selection.x}px`;
          selectionBox.style.top = `${selection.y}px`;
          selectionBox.style.width = `${selection.w}px`;
          selectionBox.style.height = `${selection.h}px`;
        });
      };
      const resetSelection = () => {
        if (!bounds) return;
        let w, h;
        if (bounds.width / bounds.height > aspect) {
          h = bounds.height * 0.9;
          w = h * aspect;
        } else {
          w = bounds.width * 0.9;
          h = w / aspect;
        }
        selection = { x: (bounds.width - w) / 2, y: (bounds.height - h) / 2, w, h };
        draw();
      };
      const initialize = () => {
        if (!image.naturalWidth || settled) return;
        const scale = Math.min(
            1000 / image.naturalWidth,
            (innerWidth * 0.78) / image.naturalWidth,
            (innerHeight * 0.56) / image.naturalHeight,
            1,
          ),
          width = Math.max(1, Math.round(image.naturalWidth * scale)),
          height = Math.max(1, Math.round(image.naturalHeight * scale));
        bounds = { width, height };
        stage.style.width = `${width}px`;
        stage.style.height = `${height}px`;
        resetSelection();
      };
      if (image.complete && image.naturalWidth) initialize();
      else image.addEventListener('load', initialize, { once: true });
      image.addEventListener('error', () => finish(null), { once: true });
      selectionBox.onpointerdown = (event) => {
        if (!bounds) return;
        event.preventDefault();
        const handle = event.target.closest('[data-crop-handle]')?.dataset.cropHandle || 'move';
        drag = {
          handle,
          pointerX: event.clientX,
          pointerY: event.clientY,
          startX: selection.x,
          startY: selection.y,
          startW: selection.w,
          startH: selection.h,
        };
        selectionBox.setPointerCapture(event.pointerId);
      };
      selectionBox.onpointermove = (event) => {
        if (!drag) return;
        const dx = event.clientX - drag.pointerX,
          dy = event.clientY - drag.pointerY,
          sx = drag.startX,
          sy = drag.startY,
          sw = drag.startW,
          sh = drag.startH,
          handle = drag.handle;
        let x = sx,
          y = sy,
          w = sw,
          h = sh;
        const minH = Math.min(28, bounds.height, bounds.width / aspect),
          minW = minH * aspect,
          clamp = (value, min, max) => Math.max(min, Math.min(max, value));
        if (handle === 'move') {
          x = clamp(sx + dx, 0, bounds.width - sw);
          y = clamp(sy + dy, 0, bounds.height - sh);
        } else if (handle.includes('w') || handle.includes('e')) {
          const dirX = handle.includes('w') ? -1 : 1,
            anchorX = dirX < 0 ? sx + sw : sx,
            centerY = sy + sh / 2,
            maxW = Math.min(
              dirX < 0 ? anchorX : bounds.width - anchorX,
              Math.min(centerY, bounds.height - centerY) * 2 * aspect,
            );
          if (handle.includes('n') || handle.includes('s')) {
            const dirY = handle.includes('n') ? -1 : 1,
              anchorY = dirY < 0 ? sy + sh : sy,
              delta = (dx * dirX + (dy * dirY) / aspect) / (1 + 1 / (aspect * aspect)),
              limit = Math.min(
                dirX < 0 ? anchorX : bounds.width - anchorX,
                (dirY < 0 ? anchorY : bounds.height - anchorY) * aspect,
              );
            w = clamp(sw + delta, minW, limit);
            h = w / aspect;
            x = dirX < 0 ? anchorX - w : anchorX;
            y = dirY < 0 ? anchorY - h : anchorY;
          } else {
            w = clamp(sw + dx * dirX, minW, maxW);
            h = w / aspect;
            x = dirX < 0 ? anchorX - w : anchorX;
            y = centerY - h / 2;
          }
        } else {
          const dirY = handle.includes('n') ? -1 : 1,
            anchorY = dirY < 0 ? sy + sh : sy,
            centerX = sx + sw / 2,
            maxH = Math.min(
              dirY < 0 ? anchorY : bounds.height - anchorY,
              (Math.min(centerX, bounds.width - centerX) * 2) / aspect,
            );
          h = clamp(sh + dy * dirY, minH, maxH);
          w = h * aspect;
          x = centerX - w / 2;
          y = dirY < 0 ? anchorY - h : anchorY;
        }
        selection = { x, y, w, h };
        draw();
      };
      selectionBox.onpointerup = () => {
        drag = null;
      };
      selectionBox.onpointercancel = () => {
        drag = null;
      };
      document.querySelector('#cropReset').onclick = resetSelection;
      document.querySelector('#cropApply').onclick = () => {
        if (!bounds || !selection) return;
        const sx = image.naturalWidth / bounds.width,
          sy = image.naturalHeight / bounds.height,
          sourceX = Math.round(selection.x * sx),
          sourceY = Math.round(selection.y * sy),
          sourceW = Math.round(selection.w * sx),
          sourceH = Math.round(selection.h * sy),
          scale = Math.min(1, 1920 / Math.max(sourceW, sourceH)),
          canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(sourceW * scale));
        canvas.height = Math.max(1, Math.round(sourceH * scale));
        const context = canvas.getContext('2d');
        if (!context) {
          finish(null);
          return;
        }
        context.drawImage(
          image,
          sourceX,
          sourceY,
          sourceW,
          sourceH,
          0,
          0,
          canvas.width,
          canvas.height,
        );
        let cropped;
        try {
          cropped = canvas.toDataURL('image/webp', 0.72);
        } catch {
          cropped = canvas.toDataURL('image/png');
        }
        finish(cropped);
      };
    });
  }
  const LIVE_WALLPAPER_DB = 'linknest-media';
  function openLiveWallpaperDb() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(LIVE_WALLPAPER_DB, 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains('wallpapers'))
          request.result.createObjectStore('wallpapers');
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function storeLiveWallpaper(theme, blob) {
    const db = await openLiveWallpaperDb();
    return new Promise((resolve, reject) => {
      const request = db
        .transaction('wallpapers', 'readwrite')
        .objectStore('wallpapers')
        .put(blob, theme);
      request.onsuccess = () => {
        db.close();
        resolve();
      };
      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  }
  async function readLiveWallpaper(theme) {
    const db = await openLiveWallpaperDb();
    return new Promise((resolve, reject) => {
      const request = db.transaction('wallpapers', 'readonly').objectStore('wallpapers').get(theme);
      request.onsuccess = () => {
        db.close();
        resolve(request.result || null);
      };
      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  }
  async function getMotionWallpaperFrame(file) {
    const url = URL.createObjectURL(file);
    try {
      let source;
      if (file.type.startsWith('video/')) {
        const video = document.createElement('video');
        video.muted = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.src = url;
        await new Promise((resolve, reject) => {
          video.onloadeddata = resolve;
          video.onerror = reject;
        });
        if (Number.isFinite(video.duration) && video.duration > 0.2) {
          video.currentTime = Math.min(0.5, video.duration / 2);
          await new Promise((resolve) => {
            video.onseeked = resolve;
            setTimeout(resolve, 500);
          });
        }
        source = video;
      } else {
        const image = new Image();
        image.src = url;
        await image.decode();
        source = image;
      }
      const canvas = document.createElement('canvas');
      canvas.width = 96;
      canvas.height = 96;
      const context = canvas.getContext('2d');
      if (!context) return null;
      context.drawImage(source, 0, 0, 96, 96);
      return canvas.toDataURL('image/jpeg', 0.8);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  return {
    detectWallpaperPalette,
    cropWallpaperImage,
    openLiveWallpaperDb,
    storeLiveWallpaper,
    readLiveWallpaper,
    getMotionWallpaperFrame,
  };
}
