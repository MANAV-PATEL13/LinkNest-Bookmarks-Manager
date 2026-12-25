export function createBookmarkSelection({ getData, save, render }) {
  const selected = new Set();
  let active = false,
    boundApp = null;
  const key = (boardId, index) => `${boardId}:${index}`;
  const parse = (value) => {
    const split = value.lastIndexOf(':');
    return { boardId: value.slice(0, split), index: Number(value.slice(split + 1)) };
  };
  const selectedItems = () =>
    [...selected]
      .map(parse)
      .map((item) => {
        const board = getData().boards.find((candidate) => candidate.id === item.boardId);
        return board && board.links[item.index]
          ? { ...item, board, link: board.links[item.index] }
          : null;
      })
      .filter(Boolean)
      .sort(
        (a, b) =>
          getData().boards.indexOf(a.board) - getData().boards.indexOf(b.board) ||
          a.index - b.index,
      );
  const clear = () => selected.clear();
  const finish = () => {
    active = false;
    clear();
    render();
  };
  function removeSelected() {
    const items = selectedItems(),
      groups = new Map(),
      data = getData();
    for (const item of items) {
      data.trash.push({ board: item.board.title, link: item.link });
      if (!groups.has(item.boardId)) groups.set(item.boardId, []);
      groups.get(item.boardId).push(item.index);
    }
    for (const [boardId, indices] of groups) {
      const board = data.boards.find((candidate) => candidate.id === boardId);
      indices.sort((a, b) => b - a).forEach((index) => board.links.splice(index, 1));
    }
    save();
    finish();
  }
  function moveSelected(items, target, targetIndex) {
    const groups = new Map();
    for (const item of items) {
      if (!groups.has(item.boardId)) groups.set(item.boardId, []);
      groups.get(item.boardId).push(item.index);
    }
    const removedBefore = items.filter(
      (item) => item.board === target && item.index < targetIndex,
    ).length;
    for (const [boardId, indices] of groups) {
      const board = getData().boards.find((candidate) => candidate.id === boardId);
      indices.sort((a, b) => b - a).forEach((index) => board.links.splice(index, 1));
    }
    target.links.splice(
      Math.max(0, targetIndex - removedBefore),
      0,
      ...items.map((item) => item.link),
    );
    clear();
    save();
    render();
  }
  return {
    isActive: () => active,
    isSelected: (boardId, index) => selected.has(key(boardId, index)),
    onBookmarkRemoved(boardId, index) {
      const next = new Set();
      for (const value of selected) {
        const item = parse(value);
        if (item.boardId !== boardId) {
          next.add(value);
          continue;
        }
        if (item.index < index) next.add(value);
        else if (item.index > index) next.add(key(boardId, item.index - 1));
      }
      selected.clear();
      next.forEach((value) => selected.add(value));
    },
    toggleMode() {
      active = !active;
      if (!active) clear();
      render();
    },
    cancel: finish,
    done: finish,
    toolbarMarkup() {
      return `<div class="selection-bar ${active ? 'is-visible' : ''}" role="region" aria-label="Bookmark selection"><span class="selection-instructions">Click bookmarks to select <b>•</b> Drag to move</span><span class="selection-count">${selected.size ? `${selected.size} selected` : 'No bookmarks selected'}</span><button class="selection-delete" id="selectionDelete" ${selected.size ? '' : 'disabled'}>Delete</button><button id="selectionCancel">Cancel</button><button class="selection-done" id="selectionDone">Done</button></div>`;
    },
    bind() {
      const app = document.querySelector('#app');
      app.classList.toggle('selection-mode', active);
      document.querySelector('#selectMode').setAttribute('aria-pressed', String(active));
      document.querySelector('#selectMode').onclick = () => this.toggleMode();
      document.querySelector('#selectionCancel').onclick = () => this.cancel();
      document.querySelector('#selectionDone').onclick = () => this.done();
      document.querySelector('#selectionDelete').onclick = removeSelected;
      if (boundApp === app) return;
      boundApp = app;
      let dragging = null;
      app.addEventListener('click', (event) => {
        if (!active) return;
        const row = event.target.closest('.link-row');
        if (!row || event.target.closest('button')) return;
        event.preventDefault();
        event.stopPropagation();
        const id = key(row.dataset.linkBoard, Number(row.dataset.linkIndex));
        selected.has(id) ? selected.delete(id) : selected.add(id);
        render();
      });
      app.addEventListener('dragstart', (event) => {
        const row = event.target.closest('.link-row');
        if (!row) return;
        const source = { boardId: row.dataset.linkBoard, index: Number(row.dataset.linkIndex) },
          sourceKey = key(source.boardId, source.index);
        dragging =
          active && selected.has(sourceKey) ? selectedItems() : selectedItemsForOne(source);
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', 'bookmark');
        row.classList.add('is-dragging');
      });
      app.addEventListener('dragend', () => {
        app
          .querySelectorAll('.link-row.is-dragging,.link-row.drop-target')
          .forEach((row) => row.classList.remove('is-dragging', 'drop-target'));
        dragging = null;
      });
      app.addEventListener('dragover', (event) => {
        if (!dragging?.length) return;
        const row = event.target.closest('.link-row'),
          board = event.target.closest('.board');
        if (row || board) {
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
          app
            .querySelectorAll('.link-row.drop-target')
            .forEach((item) => item.classList.remove('drop-target'));
          row?.classList.add('drop-target');
        }
      });
      app.addEventListener('drop', (event) => {
        if (!dragging?.length) return;
        const targetRow = event.target.closest('.link-row'),
          targetBoardElement = event.target.closest('.board');
        if (!targetBoardElement) return;
        event.preventDefault();
        const target = getData().boards.find(
          (board) => board.id === targetBoardElement.dataset.board,
        );
        if (!target) return;
        const at = targetRow ? Number(targetRow.dataset.linkIndex) : target.links.length;
        moveSelected(dragging, target, at);
      });
    },
  };
  function selectedItemsForOne(item) {
    const board = getData().boards.find((candidate) => candidate.id === item.boardId);
    return board?.links[item.index] ? [{ ...item, board, link: board.links[item.index] }] : [];
  }
}
