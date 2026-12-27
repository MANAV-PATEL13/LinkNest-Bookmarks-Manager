import { guideSteps } from './welcome-guide.js';

const questions = [
  ['How do I create a page?', 'Select the + button in the top navigation, enter a page name, and select Create page.'],
  ['How do I remove or restore a page?', 'Right-click its tab or select it under Page options in the pin menu. Choose Remove page and confirm. Restore it from Trash in the bottom toolbar. At least one page must remain.'],
  ['How do I add a board?', 'Select Add Board on the page, enter a title, and create the board. Drag its title to move it.'],
  ['How do I add or resize a widget?', 'Open Settings → Widgets. Press and hold a widget preview, then drag it onto the page. Drag the widget’s corner handle to resize it.'],
  ['How do I remove a widget?', 'Hover over the widget and select ×. On touch screens the remove button is visible on the widget.'],
  ['How do I change clock text color?', 'Hover over a clock and select its color picker. Use the reset button for the default color or the eye button to show or hide the background.'],
  ['How do I show or hide the weather background?', 'Hover over the weather widget and select the eye button. Select it again to restore the background. The button is always visible on touch screens.'],
  ['How do I change the stopwatch ring color?', 'Choose the Ring stopwatch design, then hover over it and select the color picker. Use the reset button to return to the theme color.'],
  ['How do I import or back up bookmarks?', 'Open the bottom toolbar. Use Import bookmarks to bring in links or a backup, and Export backup to download your workspace.'],
  ['Where are my deleted bookmarks?', 'Open Trash from the bottom toolbar and select Restore next to the item.'],
  ['How do I change my wallpaper?', 'Open Settings → General to choose an image or open the gallery. You can also open Wallpaper gallery from the bottom toolbar.'],
  ['Where is my data stored?', 'Your workspace is stored in the current browser profile. Export a backup before clearing browser or extension data.'],
];

export function createHelpGuidePanel({ esc, launchGuide }) {
  const panel = document.createElement('div');
  panel.className = 'settings-panel help-guide-panel';
  panel.id = 'settingsHelpPanel';
  panel.hidden = true;
  panel.innerHTML = `<h2>Help &amp; Guide</h2>
    <label class="help-search"><span>Search help</span><input type="search" placeholder="Search guides and questions" aria-label="Search guides and questions"></label>
    <button type="button" class="help-start">Start full interactive guide</button>
    <section class="settings-card"><h3>GUIDE STEPS</h3><div class="help-step-list">${guideSteps.map((step, i) =>
      `<button type="button" class="help-step" data-guide-index="${i}"><span class="help-number">${i + 1}</span><span><strong>${esc(step.title)}</strong><small>${esc(step.text)}</small></span></button>`
    ).join('')}</div></section>
    <section class="settings-card"><h3>QUESTIONS &amp; ANSWERS</h3><div class="help-faq-list">${questions.map(([q, a]) =>
      `<details class="help-faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`
    ).join('')}</div></section><p class="help-empty" hidden>No matching help topics.</p>`;
  panel.querySelector('.help-start').onclick = () => launchGuide(0);
  panel.querySelectorAll('[data-guide-index]').forEach((button) => {
    button.onclick = () => launchGuide(Number(button.dataset.guideIndex));
  });
  const search = panel.querySelector('input');
  search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase();
    let matches = 0;
    panel.querySelectorAll('.help-step, .help-faq').forEach((item) => {
      const match = !query || item.textContent.toLocaleLowerCase().includes(query);
      item.hidden = !match;
      if (match) matches++;
    });
    panel.querySelectorAll('.settings-card').forEach((card) => {
      card.hidden = ![...card.querySelectorAll('.help-step, .help-faq')].some((item) => !item.hidden);
    });
    panel.querySelector('.help-empty').hidden = matches > 0;
    panel.querySelector('.help-start').hidden = Boolean(query);
  });
  return panel;
}
