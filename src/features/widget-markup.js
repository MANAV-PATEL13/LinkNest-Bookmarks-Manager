export function createWidgetMarkup({ data, icon, esc }) {
  function timerWidgetMarkup(page) {
    return `<article style="${widgetSizeStyle('timer', page)}" class="board page-widget countdown-widget" data-page-widget="timer" data-countdown="true" draggable="true" data-widget-drag-handle="timer" aria-label="Countdown timer"><div class="countdown-header"><div><strong>Timer</strong><small>Countdown</small></div><button type="button" class="widget-remove" data-remove-page-widget="timer" aria-label="Remove timer">x</button></div><div class="countdown-readout" data-countdown-time>05:00</div><label class="countdown-duration"><span>Minutes</span><input type="number" min="1" max="999" step="1" value="5" data-countdown-minutes aria-label="Timer duration in minutes"></label><div class="countdown-actions"><button type="button" data-countdown-action="toggle" aria-label="Start countdown" title="Start countdown">${icon('play')}</button><button type="button" data-countdown-action="reset" aria-label="Reset countdown" title="Reset countdown">${icon('refresh')}</button><button type="button" data-countdown-action="set">Set</button></div></article>`;
  }
  function widgetPreviewMarkup(
    type,
    page,
    clockStyle = data.clockStyle,
    stopwatchStyle = data.stopwatchStylesByPage?.[page] || data.stopwatchStyle,
  ) {
    const markup =
      type === 'clock'
        ? clockWidgetMarkup(page, { id: 'clock', style: clockStyle })
        : type === 'weather'
          ? weatherWidgetMarkup(page)
          : type === 'timer'
            ? timerWidgetMarkup(page)
            : stopwatchWidgetMarkup(page, stopwatchStyle);
    return markup
      .replace('draggable="true"', 'draggable="false"')
      .replace(' id="weather"', ' data-widget-preview="weather"')
      .replace('id="weatherEdit"', 'data-weather-preview-settings')
      .replace(`data-remove-page-widget="${type}"`, 'data-preview-widget-remove');
  }

  function widgetSizeStyle(type, page) {
    const size = data.widgetSizesByPage?.[page]?.[type];
    return size
      ? `--widget-span:${size.span === 2 ? 2 : 1};--widget-height:${Math.max(100, Number(size.height) || 0)}px;`
      : '';
  }
  function withWidgetResize(markup, type) {
    if (type === 'stopwatch' && markup.includes('stopwatch-style-ring')) {
      const saved = data.stopwatchRingColorByPage?.[data.activePage];
      const color = /^#[0-9a-f]{6}$/i.test(saved || '') ? saved : '';
      if (color) markup = markup.replace('<article style="', '<article style="--ring-color:' + color + ';');
      markup = markup.replace('</article>',
        `<label class="ring-color-control" title="Ring color"><input type="color" data-ring-color aria-label="Stopwatch ring color" value="${color || '#72a7ff'}"></label><button type="button" class="ring-color-reset" data-ring-color-reset title="Reset ring color" aria-label="Reset ring color">↺</button></article>`);
    }
    if (type === 'timer' || type === 'stopwatch') {
      const hidden = Boolean(data.widgetHiddenBackgroundByPage?.[data.activePage]?.[type]);
      if (hidden) markup = markup.replace('page-widget ', 'page-widget widget-no-background ');
      markup = markup.replace('</article>',
        `<button type="button" class="widget-appearance" data-widget-appearance="${type}" aria-label="${hidden ? 'Show' : 'Hide'} ${type} background" title="${hidden ? 'Show' : 'Hide'} background" aria-pressed="${hidden}">${icon('eye')}</button></article>`);
    }
    if (type === 'weather') {
      const hidden = Boolean(data.weatherHiddenBackgroundByPage?.[data.activePage]);
      if (hidden) markup = markup.replace('weather-board-widget"', 'weather-board-widget weather-no-background"');
      markup = markup.replace('<div class="weather-board-header">',
        `<button type="button" class="weather-appearance" data-weather-appearance aria-label="${hidden ? 'Show' : 'Hide'} weather background" title="${hidden ? 'Show' : 'Hide'} background" aria-pressed="${hidden}">${icon('eye')}</button><div class="weather-board-header">`);
    }
    if (type.startsWith('clock')) {
      const clock = (data.clockWidgetsByPage?.[data.activePage] || []).find((item) => item.id === type);
      const color = /^#[0-9a-f]{6}$/i.test(clock?.textColor || '') ? clock.textColor : '';
      if (color) markup = markup.replace('<article style="', '<article style="--clock-text:' + color + ';');
      markup = markup.replace('<div class="clock-board-header">',
        '<label class="clock-color-control" title="Clock text color"><input type="color" data-clock-color aria-label="Clock text color" value="' + (color || '#ffffff') + '"></label><button type="button" class="clock-color-reset" data-clock-color-reset title="Reset clock text color" aria-label="Reset clock text color">↺</button><div class="clock-board-header">');
    }
    const remove = markup.match(/<button type="button" class="widget-remove"[^>]*>.*?<\/button>/)?.[0];
    if (remove) markup = markup.replace(remove, '').replace('</article>', remove + '</article>');
    return markup.replace(
      '</article>',
      `<button type="button" class="widget-resize-handle" data-widget-resize="${type}" aria-label="Resize widget" title="Drag to resize"></button></article>`,
    );
  }
  function clockWidgetMarkup(page, clock = { id: 'clock', style: data.clockStyle }) {
    const style = ['digital', 'minimal', 'date-first', 'analog', 'flip'].includes(clock.style)
      ? clock.style
      : 'digital';
    return `<article style="${widgetSizeStyle(clock.id, page)}" class="board page-widget clock-board-widget clock-style-${style} ${clock.hideBackground ? 'clock-no-background' : ''}" data-page-widget="${clock.id}" draggable="true" data-widget-drag-handle="${clock.id}" aria-label="Clock"><button type="button" class="clock-appearance" data-clock-appearance aria-label="${clock.hideBackground ? 'Show clock background' : 'Hide clock background'}" title="${clock.hideBackground ? 'Show background' : 'Hide background'}" aria-pressed="${clock.hideBackground ? 'true' : 'false'}">${icon('eye')}</button><div class="clock-board-header"><button type="button" class="widget-remove" data-remove-page-widget="clock" aria-label="Remove clock">x</button></div><div class="clock-board-content"><div class="clock-flip" aria-hidden="true"><div class="flip-card flip-hours"><span class="flip-period">--</span><span class="flip-value">--</span></div><div class="flip-card flip-minutes"><span class="flip-value">--</span></div></div><div class="clock-analog-face" aria-hidden="true"><i></i><b></b></div><div class="clock-board-readout"><time class="clock-board-time">--:--</time><span class="clock-board-date">Loading date</span></div></div></article>`;
  }
  function weatherWidgetMarkup(page) {
    return `<article style="${widgetSizeStyle('weather', page)}" class="board page-widget weather-board-widget" id="weather" data-page-widget="weather" draggable="true" data-widget-drag-handle="weather" aria-label="Current weather"><div class="weather-board-header"><div><strong>Weather</strong><small class="weather-city">${esc(data.weather?.city || 'Choose a location')}</small></div><button class="weather-edit" id="weatherEdit" title="Weather settings" aria-label="Weather settings">${icon('settings')}</button><button type="button" class="widget-remove" data-remove-page-widget="weather" aria-label="Remove weather">x</button></div><div class="weather-board-current"><span class="weather-icon" aria-hidden="true">${icon('sun')}</span><strong class="weather-temp">--&#176;</strong></div><div class="weather-condition">Loading weather...</div><div class="weather-range"></div><a class="weather-credit" href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></article>`;
  }
  function stopwatchWidgetMarkup(
    page,
    style = data.stopwatchStylesByPage?.[page] || data.stopwatchStyle || 'ring',
  ) {
    style = ['ring', 'classic', 'bar'].includes(style) ? style : 'ring';
    return `<article style="${widgetSizeStyle('stopwatch', page)}" class="board page-widget stopwatch-widget stopwatch-style-${style}" data-page-widget="stopwatch" draggable="true" data-widget-drag-handle="stopwatch" data-stopwatch="global" aria-label="Stopwatch"><div class="stopwatch-header"><div><strong>Stopwatch</strong></div><button type="button" class="widget-remove" data-remove-page-widget="stopwatch" aria-label="Remove stopwatch">x</button></div><div class="stopwatch-body"><div class="stopwatch-ring"><svg viewBox="0 0 72 72" aria-hidden="true"><circle class="stopwatch-ring-track" cx="36" cy="36" r="33"/><circle class="stopwatch-ring-progress hours" cx="36" cy="36" r="33" pathLength="100"/><circle class="stopwatch-ring-track" cx="36" cy="36" r="30"/><circle class="stopwatch-ring-progress minutes" cx="36" cy="36" r="30" pathLength="100"/><circle class="stopwatch-ring-track" cx="36" cy="36" r="27"/><circle class="stopwatch-ring-progress seconds" cx="36" cy="36" r="27" pathLength="100"/></svg><output class="stopwatch-time" data-stopwatch-time>00:00:00</output></div><div class="stopwatch-bar" aria-hidden="true"><i data-stopwatch-bar-fill></i></div>${style === 'ring' ? '' : '</div>'}<div class="stopwatch-actions"><button type="button" data-stopwatch-action="toggle">Start</button><button type="button" data-stopwatch-action="reset">Reset</button></div>${style === 'ring' ? '</div>' : ''}</article>`;
  }
  function boardColumnCount() {
    return innerWidth >= 1600 ? 6 : innerWidth >= 760 ? 4 : innerWidth >= 360 ? 2 : 1;
  }

  return {
    timerWidgetMarkup,
    widgetPreviewMarkup,
    widgetSizeStyle,
    withWidgetResize,
    clockWidgetMarkup,
    weatherWidgetMarkup,
    stopwatchWidgetMarkup,
    boardColumnCount,
  };
}
