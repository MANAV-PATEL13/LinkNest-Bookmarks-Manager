let source = null;
let dimming = 0.22;
let frame = 0;
let canvas;
let colorCanvas;

function backgroundColor(widget) {
  colorCanvas ??= document.createElement('canvas');
  colorCanvas.width = colorCanvas.height = 1;
  const ctx = colorCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [0, 0];
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = getComputedStyle(widget).backgroundColor;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return [r * .2126 + g * .7152 + b * .0722, a / 255];
}

export function setWidgetWallpaper(image, dim = 22) {
  source = image;
  dimming = Math.max(0, Math.min(1, Number(dim) / 100));
  if (!image) document.querySelectorAll('.page-widget[data-local-ink]').forEach((widget) => {
    delete widget.dataset.localInk;
  });
  refreshWidgetContrast();
}

export function refreshWidgetContrast() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    if (!source) return;
    const width = source.naturalWidth || source.videoWidth || source.width;
    const height = source.naturalHeight || source.videoHeight || source.height;
    if (!width || !height) return;
    canvas ??= document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 12;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const scale = Math.max(vw / width, vh / height);
    const left = (vw - width * scale) / 2;
    const top = (vh - height * scale) / 2;
    document.querySelectorAll('.board-grid .page-widget').forEach((widget) => {
      const r = widget.getBoundingClientRect();
      const x = Math.max(0, r.left), y = Math.max(0, r.top);
      const right = Math.min(vw, r.right), bottom = Math.min(vh, r.bottom);
      if (right <= x || bottom <= y) return;
      try {
        ctx.drawImage(source, (x - left) / scale, (y - top) / scale,
          (right - x) / scale, (bottom - y) / scale, 0, 0, 16, 12);
        const pixels = ctx.getImageData(0, 0, 16, 12).data;
        let light = 0;
        for (let i = 0; i < pixels.length; i += 4)
          light += pixels[i] * .2126 + pixels[i + 1] * .7152 + pixels[i + 2] * .0722;
        light = light / (pixels.length / 4) * (1 - dimming) + 14 * dimming;
        if (widget.classList.contains('clock-board-widget') &&
            !widget.classList.contains('clock-no-background')) {
          const [background, opacity] = backgroundColor(widget);
          light = light * (1 - opacity) + background * opacity;
        }
        const ink = light > 145 ? 'dark' : 'light';
        widget.dataset.localInk = ink;
        const picker = widget.querySelector('[data-clock-color]');
        if (picker && !widget.style.getPropertyValue('--clock-text'))
          picker.value = ink === 'dark' ? '#211b13' : '#ffffff';
      } catch {
        delete widget.dataset.localInk;
      }
    });
  });
}

window.addEventListener('scroll', refreshWidgetContrast, { passive: true, capture: true });
window.addEventListener('resize', refreshWidgetContrast, { passive: true });
