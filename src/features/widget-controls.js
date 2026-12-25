export function createWidgetControls({ data, save, render, icon }) {
  function stopwatchElapsed(state, now = Date.now()) {
    return (
      Math.max(0, Number(state?.elapsedMs) || 0) +
      (state?.startedAt ? Math.max(0, now - state.startedAt) : 0)
    );
  }
  function formatStopwatch(ms) {
    const seconds = Math.floor(ms / 1000),
      hours = Math.floor(seconds / 3600),
      minutes = Math.floor((seconds % 3600) / 60),
      remainder = seconds % 60;
    return [hours, minutes, remainder].map((value) => String(value).padStart(2, '0')).join(':');
  }
  function updateStopwatchWidgets() {
    document.querySelectorAll('[data-stopwatch]').forEach((widget) => {
      const state = data.stopwatchState || { elapsedMs: 0, startedAt: null },
        elapsed = stopwatchElapsed(state);
      widget.querySelector('[data-stopwatch-time]').textContent = formatStopwatch(elapsed);
      widget.style.setProperty('--stopwatch-progress', (elapsed % 60000) / 60000);
      widget.style.setProperty('--stopwatch-minutes', (elapsed % 3600000) / 3600000);
      widget.style.setProperty('--stopwatch-hours', (elapsed % 86400000) / 86400000);
      const toggle = widget.querySelector('[data-stopwatch-action="toggle"]');
      if (toggle) {
        toggle.textContent = state.startedAt ? 'Pause' : 'Start';
        toggle.setAttribute('aria-label', state.startedAt ? 'Pause stopwatch' : 'Start stopwatch');
      }
    });
  }
  function bindStopwatchWidgets() {
    document.querySelectorAll('[data-stopwatch-action]').forEach(
      (button) =>
        (button.onclick = () => {
          const action = button.dataset.stopwatchAction;
          data.stopwatchState ??= { elapsedMs: 0, startedAt: null };
          const state = data.stopwatchState;
          if (action === 'toggle') {
            if (state.startedAt) {
              state.elapsedMs = stopwatchElapsed(state);
              state.startedAt = null;
            } else state.startedAt = Date.now();
          } else if (action === 'reset') {
            state.elapsedMs = 0;
            state.startedAt = null;
          }
          save();
          updateStopwatchWidgets();
        }),
    );
  }
  function countdownRemaining(state, now = Date.now()) {
    return state.startedAt
      ? Math.max(0, (Number(state.remainingMs) || 0) - (now - state.startedAt))
      : Math.max(0, Number(state.remainingMs) || 0);
  }
  function formatCountdown(ms) {
    const totalSeconds = Math.ceil(Math.max(0, ms) / 1000),
      minutes = Math.floor(totalSeconds / 60),
      seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  function updateCountdownWidgets() {
    document.querySelectorAll('[data-countdown]').forEach((widget) => {
      const state = data.countdownState,
        remaining = countdownRemaining(state);
      widget.querySelector('[data-countdown-time]').textContent = formatCountdown(remaining);
      const toggle = widget.querySelector('[data-countdown-action="toggle"]');
      if (toggle) {
        const running = !!state.startedAt && remaining > 0,
          label = running ? 'Pause countdown' : 'Start countdown';
        toggle.innerHTML = icon(running ? 'pause' : 'play');
        toggle.setAttribute('aria-label', label);
        toggle.title = label;
      }
      const input = widget.querySelector('[data-countdown-minutes]');
      if (input && document.activeElement !== input)
        input.value = String(Math.max(1, Math.round((Number(state.durationMs) || 300000) / 60000)));
      if (state.startedAt && remaining === 0) {
        state.remainingMs = 0;
        state.startedAt = null;
        save();
      }
    });
  }
  function bindTimerWidgets() {
    document.querySelectorAll('[data-countdown-action]').forEach(
      (button) =>
        (button.onclick = () => {
          const action = button.dataset.countdownAction,
            state = (data.countdownState ??= {
              durationMs: 300000,
              remainingMs: 300000,
              startedAt: null,
            }),
            widget = button.closest('[data-countdown]');
          if (action === 'toggle') {
            if (state.startedAt) {
              state.remainingMs = countdownRemaining(state);
              state.startedAt = null;
            } else {
              if (countdownRemaining(state) <= 0) state.remainingMs = state.durationMs || 300000;
              state.startedAt = Date.now();
            }
          } else if (action === 'reset') {
            state.remainingMs = state.durationMs || 300000;
            state.startedAt = null;
          } else if (action === 'set') {
            const minutes = Math.max(
              1,
              Math.min(999, Number(widget.querySelector('[data-countdown-minutes]').value) || 5),
            );
            state.durationMs = minutes * 60000;
            state.remainingMs = state.durationMs;
            state.startedAt = null;
          }
          save();
          updateCountdownWidgets();
        }),
    );
  }
  function bindWidgetResize() {
    document.querySelectorAll('[data-widget-resize]').forEach(
      (handle) =>
        (handle.onpointerdown = (event) => {
          event.preventDefault();
          event.stopPropagation();
          const widget = handle.closest('.page-widget'),
            type = handle.dataset.widgetResize,
            page = data.activePage,
            startX = event.clientX,
            startY = event.clientY,
            rect = widget.getBoundingClientRect(),
            column = widget.parentElement,
            half = column.clientWidth / 2;
          handle.setPointerCapture?.(event.pointerId);
          const move = (e) => {
            const span = e.clientX - startX + rect.width > half * 1.55 ? 2 : 1,
              height = Math.max(100, rect.height + e.clientY - startY);
            widget.classList.remove('widget-full-row');
            widget.style.setProperty('--widget-span', span);
            widget.style.setProperty('--widget-height', height + 'px');
            widget.dataset.resizeSpan = span;
            widget.dataset.resizeHeight = Math.round(height);
          };
          const up = (e) => {
            if (e.pointerId !== event.pointerId) return;
            document.removeEventListener('pointermove', move);
            document.removeEventListener('pointerup', up);
            data.widgetSizesByPage[page] ??= {};
            data.widgetSizesByPage[page][type] = {
              span: Number(widget.dataset.resizeSpan) || 1,
              height: Number(widget.dataset.resizeHeight) || Math.round(rect.height),
            };
            delete widget.dataset.resizeSpan;
            delete widget.dataset.resizeHeight;
            save();
          };
          document.addEventListener('pointermove', move, { passive: true });
          document.addEventListener('pointerup', up);
        }),
    );
  }
  function bindPageWidgetDrag() {
    const page = data.activePage;
    document.querySelectorAll('[data-clock-color], [data-clock-color-reset]').forEach((control) => {
      control.addEventListener('click', (event) => event.stopPropagation());
      control.addEventListener('dragstart', (event) => event.preventDefault());
      const widget = control.closest('[data-page-widget]');
      const clock = (data.clockWidgetsByPage?.[page] || []).find((item) => item.id === widget?.dataset.pageWidget);
      if (!clock) return;
      if (control.matches('[data-clock-color]')) {
        control.addEventListener('input', () => widget.style.setProperty('--clock-text', control.value));
        control.addEventListener('change', () => {
          clock.textColor = control.value;
          save();
        });
      } else {
        control.addEventListener('click', () => {
          delete clock.textColor;
          widget.style.removeProperty('--clock-text');
          const input = widget.querySelector('[data-clock-color]');
          if (input) input.value = clock.hideBackground ? '#28231f' : '#ffffff';
          save();
        });
      }
    });
    document
      .querySelectorAll('.clock-board-widget[data-page-widget] [data-clock-appearance]')
      .forEach((button) => {
        button.addEventListener('click', (event) => {
          event.stopPropagation();
          const widget = button.closest('[data-page-widget]');
          const clock = (data.clockWidgetsByPage[page] || []).find(
            (item) => item.id === widget.dataset.pageWidget,
          );
          if (!clock) return;
          clock.hideBackground = !clock.hideBackground;
          widget.classList.toggle('clock-no-background', clock.hideBackground);
          const color = widget.querySelector('[data-clock-color]');
          if (color && !clock.textColor) color.value = clock.hideBackground ? '#28231f' : '#ffffff';
          const label = clock.hideBackground ? 'Show clock background' : 'Hide clock background';
          button.setAttribute('aria-label', label);
          button.setAttribute('aria-pressed', String(clock.hideBackground));
          button.title = label;
          save();
        });
      });
    document.querySelectorAll('.page-widget[data-page-widget]').forEach((item) => {
      const remove = item.querySelector('[data-remove-page-widget]');
      if (remove) remove.title = 'Remove widget';
      remove?.addEventListener('click', () => {
        if (item.dataset.pageWidget.startsWith('clock')) {
          const id = item.dataset.pageWidget;
          data.clockWidgetsByPage[page] = (data.clockWidgetsByPage[page] || []).filter(
            (clock) => clock.id !== id,
          );
          if (!data.clockWidgetsByPage[page].length)
            data.clockPages = data.clockPages.filter((p) => p !== page);
          if (data.widgetColumnByPage?.[page]) delete data.widgetColumnByPage[page][id];
          if (data.widgetSizesByPage?.[page]) delete data.widgetSizesByPage[page][id];
          for (const order of Object.values(data.canvasColumnOrder?.[page] || {}))
            if (Array.isArray(order)) {
              const index = order.indexOf('widget:' + id);
              if (index !== -1) order.splice(index, 1);
            }
          save();
          render();
          return;
        }
        const field =
          item.dataset.pageWidget === 'weather'
            ? 'weatherPages'
            : item.dataset.pageWidget === 'stopwatch'
              ? 'timerPages'
              : item.dataset.pageWidget === 'timer'
                ? 'countdownPages'
                : 'clockPages';
        data[field] = data[field].filter((id) => id !== page);
        if (data.widgetColumnByPage?.[page])
          delete data.widgetColumnByPage[page][item.dataset.pageWidget];
        save();
        render();
      });
    });
  }
  /* Widgets and boards use the same per-page canvas placement. */

  return {
    updateStopwatchWidgets,
    bindStopwatchWidgets,
    updateCountdownWidgets,
    bindTimerWidgets,
    bindWidgetResize,
    bindPageWidgetDrag,
  };
}
