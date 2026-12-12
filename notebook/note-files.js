'use strict';

// Transfer files stay on the device. Only known planner keys are ever read or written.
const noteFiles = (() => {
  const books = [
    {number: 3, title: 'Prisoner of Azkaban', data: bookThree},
    {number: 4, title: 'Goblet of Fire', data: bookFour}
  ];
  const catalog = new Map();
  for (const {number, data} of books) {
    const placesInOrder = new Set([...bookLocationOrder[number], ...Object.keys(data.places)]);
    const peopleByName = Object.keys(data.people).sort((a, b) =>
      data.people[a].name.localeCompare(data.people[b].name, 'en'));
    for (const [type, ids, source] of [['place', placesInOrder, data.places], ['person', peopleByName, data.people]]) {
      for (const id of ids) {
        const key = type + ':' + id;
        const storageKey = notePrefixes[number] + key;
        catalog.set(number + '/' + key, {book: number, type, key, storageKey, name: source[id].name});
      }
    }
  }

  const toolbar = make('section', 'file-tools');
  toolbar.setAttribute('aria-label', 'Export notes and outlines');
  const scope = make('select');
  scope.setAttribute('aria-label', 'Books to export');
  scope.add(new Option('Both books', 'all'));
  for (const book of books) scope.add(new Option('Book ' + book.number + ' only', String(book.number)));
  const choice = make('label', 'select');
  choice.append(scope);
  const actions = make('div', 'file-actions');
  const message = make('p', 'file-message');
  message.setAttribute('role', 'status');
  function report(text = '', error = false) {
    message.textContent = text;
    message.classList.toggle('file-error', error);
  }
  scope.onchange = () => report();
  actions.append(choice, button('Export notes', () => exportFile(false), 'backup-action'),
    button('Export story outline', () => exportFile(true), 'primary outline-action'));
  const fileInput = make('input');
  fileInput.type = 'file';
  fileInput.accept = '.json,application/json';
  fileInput.hidden = true;
  const importButton = button('Import notes', () => fileInput.click(), 'import-action');
  toolbar.append(actions, make('p', 'file-hint',
    'Save a JSON backup to move your notes between devices, or download an editable Word outline.'), fileInput, message);

  function collect(number, now) {
    const rows = [];
    for (const item of catalog.values()) {
      if (number && item.book !== number) continue;
      const draft = item.book === bookNumber && notes.get(item.key);
      if (draft?.conflict) throw new Error('Review the two versions of the note for ' + item.name + ' before exporting.');
      const record = draft && pending(draft) ? {text: draft.value, updatedAt: now}
        : readNote(window.localStorage, item.key, item.book);
      if (record.text.trim()) rows.push({...item, text: record.text, updatedAt: record.updatedAt});
    }
    return rows;
  }

  function outlineBooks(rows) {
    return books.map(({number, title}) => {
      const entries = type => rows.filter(row => row.book === number && row.type === type)
        .map(({name, text}) => ({name, text}));
      return {number, title, locations: entries('place'), characters: entries('person')};
    }).filter(book => book.locations.length + book.characters.length);
  }

  function download(blob, name) {
    const link = make('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }

  function exportFile(outline) {
    const date = new Date(), stamp = date.toISOString();
    const number = scope.value === 'all' ? 0 : Number(scope.value);
    const fileName = 'malfoid-' + (number ? 'book-' + number : 'books-3-4') + '-' + stamp.slice(0, 10);
    try {
      const rows = collect(number, stamp);
      if (!rows.length) {
        report('There are no notes to export' + (number ? ' for Book ' + number : '') + '. Add a note under a location or character first.');
        return;
      }
      if (outline) {
        download(makeOutlineDocx(outlineBooks(rows), date), fileName + '-outline.docx');
      } else {
        const backup = {
          format: 'malfoid-notes', version: 1, exportedAt: stamp,
          notes: rows.map(({book, key, text, updatedAt}) => ({book, key, text, updatedAt}))
        };
        const json = JSON.stringify(backup, null, 2);
        download(new Blob([json], {type: 'application/json;charset=utf-8'}), fileName + '-notes.json');
      }
      report((outline ? 'Word outline' : 'JSON backup') + ' prepared with ' + countNotes(rows.length) + '.');
    } catch (error) {
      report(error.message?.startsWith('Review the two versions') ? error.message :
        'Could not export the notes. Check browser storage and try again.', true);
    }
  }

  function countNotes(n) { return n + (n === 1 ? ' note' : ' notes'); }

  // Validate the entire file before presenting it. Keys and labels come from the
  // local catalog, never from an arbitrary browser-storage path in a file.
  function parseBackup(text) {
    const file = JSON.parse(text.replace(/^\uFEFF/, ''));
    if (file?.format !== 'malfoid-notes' || file.version !== 1 || !Array.isArray(file.notes) ||
        !file.notes.length || file.notes.length > catalog.size) throw new SyntaxError();
    const seen = new Set();
    return file.notes.map(row => {
      if (!validRecord(row) || !row.text.trim() || !Number.isInteger(row.book) ||
          typeof row.key !== 'string') throw new SyntaxError();
      const item = catalog.get(row.book + '/' + row.key);
      if (!item || seen.has(item.storageKey)) throw new SyntaxError();
      seen.add(item.storageKey);
      return {...item, incoming: {text: row.text, updatedAt: row.updatedAt}};
    });
  }

  function getPreview(rows) {
    const storage = window.localStorage;
    for (const row of rows) {
      const draft = row.book === bookNumber && notes.get(row.key);
      if (draft && pending(draft)) throw new Error('Save or resolve the note for ' + row.name + ' before importing.');
      row.original = storage.getItem(row.storageKey);
      row.local = readNote(storage, row.key, row.book);
      row.mode = row.local.text ? 'keep' : 'add';
    }
    return rows;
  }

  function commit(rows) {
    const storage = window.localStorage;
    const planned = rows.filter(row => row.mode !== 'keep');
    for (const row of planned) {
      if (storage.getItem(row.storageKey) !== row.original) {
        throw new Error('A note changed during review. Close this window and import the backup again.');
      }
    }
    const written = [];
    try {
      for (const row of planned) {
        const record = row.mode === 'merge' ?
          {text: row.local.text + '\n\n' + row.incoming.text, updatedAt: new Date().toISOString()} : row.incoming;
        const value = JSON.stringify(record);
        storage.setItem(row.storageKey, value);
        written.push({row, value});
      }
    } catch (error) {
      // Roll back a partial batch if the browser runs out of storage space.
      let restored = true;
      for (const {row, value} of written.reverse()) {
        try {
          if (storage.getItem(row.storageKey) !== value) { restored = false; continue; }
          if (row.original === null) storage.removeItem(row.storageKey);
          else storage.setItem(row.storageKey, row.original);
        } catch { restored = false; }
      }
      if (!restored) throw new Error('Some changes could not be undone. Check My notes before retrying.');
      throw new Error(error.name === 'QuotaExceededError'
        ? 'There is not enough browser storage for this backup. No notes were changed.'
        : 'This browser could not save your backup. No notes were changed.');
    }
    return planned;
  }

  function conflictChoice(row, update) {
    const item = make('section', 'import-conflict');
    const title = 'Book ' + row.book + ' · ' + row.name;
    const select = make('select');
    select.setAttribute('aria-label', 'Choose a version for ' + title);
    select.add(new Option('Keep current note', 'keep'));
    select.add(new Option('Use backup instead', 'replace'));
    const canMerge = row.local.text.length + row.incoming.text.length + 2 <= noteLimit;
    if (canMerge) select.add(new Option('Keep both in one note', 'merge'));
    select.onchange = () => { row.mode = select.value; update(); };
    const box = make('label', 'select');
    box.append(select);
    const copies = make('div', 'note-versions');
    for (const [name, record] of [['Current note', row.local], ['Backup', row.incoming]]) {
      const side = make('div');
      side.append(make('strong', '', name), make('p', '', record.text));
      copies.append(side);
    }
    item.append(make('h4', '', title), copies, box);
    if (!canMerge) item.append(make('p', 'muted', 'These versions exceed the limit for a single note.'));
    return item;
  }

  function review(rows) {
    const dialog = make('dialog', 'import-dialog');
    dialog.setAttribute('aria-labelledby', 'import-title');
    const title = make('h2', '', 'Review import');
    title.id = 'import-title';
    const body = make('div', 'import-body');
    const groups = books.filter(b => rows.some(row => row.book === b.number));
    for (const group of groups) {
      const matches = rows.filter(row => row.book === group.number);
      const added = matches.filter(row => row.mode === 'add').length;
      const same = matches.filter(row => row.local.text === row.incoming.text).length;
      const different = matches.length - added - same;
      const summary = make('div', 'import-summary');
      summary.append(make('strong', '', 'Book ' + group.number + ' · ' + group.title),
        make('p', 'muted', [added + ' new', same + ' identical', different + ' different'].join(' · ')));
      body.append(summary);
    }
    const controls = make('div', 'import-controls');
    const cancel = button('Cancel', () => dialog.close());
    const status = make('p', 'file-message file-error');
    status.setAttribute('role', 'alert');
    const confirm = button('Import', () => {
      try {
        const changed = commit(rows);
        const importedBooks = groups.filter(b => changed.some(row => row.book === b.number));
        const names = importedBooks.map(b => 'Book ' + b.number).join(' and ');
        dialog.close();
        refreshNotes();
        report('Imported ' + countNotes(changed.length) + ' into ' + names + '.');
      } catch (error) {
        status.textContent = error instanceof DOMException ? 'Browser storage is unavailable.' : error.message;
        refreshNotes();
      }
    }, 'primary');
    function update() {
      const n = rows.filter(row => row.mode !== 'keep').length;
      confirm.disabled = !n;
      confirm.textContent = n ? 'Import ' + countNotes(n) : 'Import notes';
    }
    const conflicts = rows.filter(row => row.local.text && row.local.text !== row.incoming.text);
    if (conflicts.length) {
      body.append(make('p', '', 'Choose what to do with each difference. Your current version is selected by default.'));
      for (const row of conflicts) body.append(conflictChoice(row, update));
    } else if (rows.every(row => row.mode === 'keep')) {
      body.append(make('p', '', 'All these notes are already saved in this browser.'));
      cancel.textContent = 'Close';
      confirm.hidden = true;
    } else {
      body.append(make('p', '', 'Only new notes will be added. Existing notes will stay as they are.'));
    }
    update();
    controls.append(cancel, confirm);
    dialog.append(title, body, status, controls);
    root.append(dialog);
    dialog.addEventListener('close', () => { dialog.remove(); importButton.focus({preventScroll: true}); });
    dialog.showModal();
    body.scrollTop = 0;
  }

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    report();
    // Even a fully escaped JSON backup of every 30,000-character note fits this limit.
    if (file.size > 20 * 1024 * 1024) {
      report('This file is too large. Choose a Malfoid JSON backup under 20 MB.', true);
      return;
    }
    let rows;
    try {
      rows = parseBackup(await file.text());
    } catch {
      report('Choose a valid JSON backup made with Export notes. No notes were changed.', true);
      return;
    }
    if (activeTab !== 'notes') return;
    try {
      review(getPreview(rows));
    } catch (error) {
      report(error.message?.startsWith('Save or resolve') ? error.message :
        'Could not read saved notes in this browser. No notes were changed.', true);
    }
  });

  return {toolbar, importButton};
})();

