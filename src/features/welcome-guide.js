import './welcome-guide.css';

export const guideSteps = [
  { target: '.pages', title: 'Your pages', text: 'Switch between your pages here. Use the plus button to create another page.' },
  { target: '.addpage', title: 'Create a page', text: 'Click the plus button to open the page form.', advanceClick: true },
  { target: '#pageForm input[name="name"]', title: 'Name your page', text: 'Enter a name, then click Create page. You can also continue without creating one.', section: 'pageName' },
  { target: '.page-delete-action', title: 'Remove a page', text: 'Right-click a page tab, or open the pin menu and select a page under Page options. Choose Remove page to move it and its contents to Trash. Keep at least one page.', section: 'pageOptions' },
  { target: '#addBoard', title: 'Add a board', text: 'Click Add Board to open the board form.', advanceClick: true, form: '#boardForm' },
  { target: '#boardForm input[name="title"]', title: 'Name your board', text: 'Enter a title and click Create board. You can continue without creating one.', section: 'boardName', form: '#boardForm' },
  { target: '.board-title', fallback: '#addBoard', title: 'Move a board', text: 'Drag a board title to move it to another position.' },
  { target: '#dockToggle', title: 'Bottom toolbar', text: 'The toolbar stays open during this guide. Outside the guide, use this arrow to show or hide the quick tools.', section: 'dock' },
  { target: '#quickAdd', title: 'Save the current tab', text: 'Use this button to save the current browser tab to a board.', section: 'tools' },
  { target: '#exportBtn', title: 'Export backup', text: 'Download a copy of your workspace for later restoration.', section: 'tools' },
  { target: '#wallpaperBtn', title: 'Wallpaper gallery', text: 'Choose a background from the gallery.', section: 'tools' },
  { target: '#searchDock', title: 'Search bookmarks', text: 'Open search to find a saved link.', section: 'tools' },
  { target: '#importBtn', title: 'Import bookmarks', text: 'Bring in bookmarks from your browser or an exported file.', section: 'tools' },
  { target: '#layoutBtn', title: 'Compact layout', text: 'Adjust how densely your boards and links are displayed.', section: 'tools' },
  { target: '#trash', title: 'Trash', text: 'Review removed bookmarks and restore them when needed.', section: 'tools' },
  { target: '#privacy', title: 'Privacy mode', text: 'Toggle the appearance of private bookmarks.', section: 'tools' },
  { target: '#selectMode', title: 'Select bookmarks', text: 'Select several bookmarks to manage them together.', section: 'tools' },
  { target: '#customize', title: 'Settings', text: 'Open Settings to change your theme, wallpaper, language and workspace options.', section: 'tools' },
  { target: '.widget-drag-preview', title: 'Add a widget', text: 'In the Widgets panel, drag a preview onto your page. Use its corner handle to resize it.', section: 'widgets' },
  { target: '.clock-color-control', fallback: '#settingsWidgetsPanel .widget-drag-preview', title: 'Clock appearance', text: 'Hover over a clock to choose its text color. Use the reset button for the default color and the eye to show or hide its background. Add a clock from Widgets first if needed.', section: 'clockColor' },
  { target: '[data-remove-page-widget]', fallback: '#settingsWidgetsPanel .widget-drag-preview', title: 'Remove a widget', text: 'Hover over a widget and click its × button to remove it from this page. If the page has no widgets yet, drag one here from Settings → Widgets.', section: 'removeWidget' },
];

const steps = guideSteps;
export function showWelcomeGuide({ prepareStep = () => {}, onClose = () => {}, startIndex = 0 } = {}) {
  if (document.querySelector('#linknest-guide')) return;
  const root = document.createElement('div');
  root.id = 'linknest-guide';
  root.className = 'linknest-tour';
  root.innerHTML = '<div class="tour-spotlight" aria-hidden="true"></div><section class="tour-card" role="dialog" aria-label="LinkNest guide"><div class="tour-arrow" aria-hidden="true"></div><div class="tour-content"></div></section>';
  document.body.append(root);
  const spotlight = root.querySelector('.tour-spotlight');
  const card = root.querySelector('.tour-card');
  const content = root.querySelector('.tour-content');
  let index = Math.max(0, Math.min(steps.length - 1, Number.isInteger(startIndex) ? startIndex : 0)), target = null, frame = 0, closed = false;
  const visibleTarget = () => {
    const step = steps[index];
    return document.querySelector(step.target) || (step.fallback && document.querySelector(step.fallback));
  };
  const position = () => {
    if (closed) return;
    const nextTarget = visibleTarget();
    if (target !== nextTarget) target?.classList.remove('tour-target');
    target = nextTarget;
    target?.classList.add('tour-target');
    if (!target) { spotlight.hidden = true; card.dataset.side = 'none'; card.style.left = '12px'; card.style.bottom = '12px'; card.style.top = 'auto'; return; }
    const r = target.getBoundingClientRect(), pad = 5, gap = 13;
    const anchor = target.closest('.dialog')?.getBoundingClientRect() || r;
    if (!r.width || !r.height) { spotlight.hidden = true; return; }
    spotlight.hidden = false;
    Object.assign(spotlight.style, { left: (r.left - pad) + 'px', top: (r.top - pad) + 'px', width: (r.width + pad * 2) + 'px', height: (r.height + pad * 2) + 'px' });
    const w = card.offsetWidth, h = card.offsetHeight, vw = innerWidth, vh = innerHeight;
    const clamp = (n, min, max) => Math.max(min, Math.min(n, Math.max(min, max)));
    let side, x, y;
    if (target.closest('.dialog') && anchor.right + gap + w + 12 <= vw) { side = 'right'; x = anchor.right + gap; y = clamp(r.top + r.height / 2 - h / 2, 12, vh - h - 12); }
    else if (target.closest('.dialog') && anchor.left - gap - w >= 12) { side = 'left'; x = anchor.left - gap - w; y = clamp(r.top + r.height / 2 - h / 2, 12, vh - h - 12); }
    else if (anchor.bottom + gap + h + 12 <= vh) { side = 'below'; x = clamp(r.left + r.width / 2 - w / 2, 12, vw - w - 12); y = anchor.bottom + gap; }
    else if (anchor.top - gap - h >= 12) { side = 'above'; x = clamp(r.left + r.width / 2 - w / 2, 12, vw - w - 12); y = anchor.top - gap - h; }
    else if (r.right + gap + w + 12 <= vw) { side = 'right'; x = r.right + gap; y = clamp(r.top + r.height / 2 - h / 2, 12, vh - h - 12); }
    else if (r.left - gap - w >= 12) { side = 'left'; x = r.left - gap - w; y = clamp(r.top + r.height / 2 - h / 2, 12, vh - h - 12); }
    else { side = 'none'; x = 12; y = Math.max(12, vh - h - 12); }
    card.dataset.side = side;
    Object.assign(card.style, { left: x + 'px', top: y + 'px', bottom: 'auto' });
    card.style.setProperty('--arrow-x', clamp(r.left + r.width / 2 - x, 18, w - 18) + 'px');
    card.style.setProperty('--arrow-y', clamp(r.top + r.height / 2 - y, 18, h - 18) + 'px');
  };
  const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(position); };
  const close = () => {
    closed = true;
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', schedule);
    document.removeEventListener('transitionend', schedule, true);
    document.removeEventListener('animationend', schedule, true);
    document.removeEventListener('scroll', schedule, true);
    document.removeEventListener('keydown', keydown);
    document.removeEventListener('click', onAction, true);
    document.removeEventListener('submit', onAction, true);
    observer.disconnect();
    target?.classList.remove('tour-target');
    root.remove();
    localStorage.setItem('linknestGuideSeen', '1');
    onClose();
  };
  const draw = () => {
    const step = steps[index];
    prepareStep(step.section, step.target);
    root.dataset.formStep = String(step.section === 'pageName' || step.section === 'boardName');
    content.innerHTML = '<div class="tour-top"><span>LinkNest guide · ' + (index + 1) + ' / ' + steps.length + '</span><button type="button" data-close aria-label="Close guide">×</button></div><h2>' + step.title + '</h2><p>' + step.text + '</p><div class="tour-actions"><button type="button" data-close>Skip</button><div><button type="button" data-back ' + (index === 0 ? 'disabled' : '') + '>Back</button><button type="button" data-next>' + (index === steps.length - 1 ? 'Finish' : 'Next') + '</button></div></div>';
    content.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
    content.querySelector('[data-back]').onclick = () => { if (index > 0) { index--; draw(); } };
    content.querySelector('[data-next]').onclick = () => {
      if (step.advanceClick && !document.querySelector(step.form || '#pageForm')) document.querySelector(step.target)?.click();
      if (step.section === 'pageName' || step.section === 'boardName') {
        const form = document.querySelector(step.form || '#pageForm');
        if (form?.querySelector('input')?.value.trim()) { form.requestSubmit(); return; }
      }
      advance();
    };
    target?.classList.remove('tour-target');
    target = visibleTarget();
    target?.classList.add('tour-target');
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    position();
    schedule();
  };
  const advance = () => { if (index === steps.length - 1) close(); else { index++; draw(); } };
  const onAction = event => {
    const current = index;
    const step = steps[current];
    if (step.section === 'removeWidget' && event.type === 'click' && event.target.closest('[data-remove-page-widget]')) {
      setTimeout(() => { if (!closed && index === current) advance(); }, 0);
    }
    if ((step.advanceClick && event.type === 'click' && event.target.closest(step.target)) ||
        ((step.section === 'pageName' || step.section === 'boardName') && event.type === 'submit' && event.target.matches(step.form || '#pageForm'))) {
      setTimeout(() => { if (!closed && index === current) advance(); }, 0);
    }
    if ((step.section === 'pageName' || step.section === 'boardName') && event.type === 'click' &&
        (event.target.closest('#modal .close') || event.target.matches('#modal .veil'))) {
      setTimeout(() => { if (!closed && index === current) { index--; draw(); } }, 0);
    }
  };
  const keydown = e => { if (e.key === 'Escape') close(); };
  window.addEventListener('resize', schedule);
  document.addEventListener('transitionend', schedule, true);
  document.addEventListener('animationend', schedule, true);
  document.addEventListener('scroll', schedule, true);
  document.addEventListener('keydown', keydown);
  document.addEventListener('click', onAction, true);
  document.addEventListener('submit', onAction, true);
  draw();
  // Targets can be replaced when LinkNest renders a new page.
  const observer = new MutationObserver(() => { if (!root.isConnected) { observer.disconnect(); return; } schedule(); });
  observer.observe(document.querySelector('#app'), { childList: true, subtree: true });
}
