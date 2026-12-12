'use strict';

const notePrefixes = {3: 'draconia-book-three-note:', 4: 'draconia-book-four-note:'};
const noteStoragePrefix = notePrefixes[bookNumber];
const noteLimit = 30000;
const notes = new Map();
let loadError = '', editor = null, repaintFrame = 0;

const emptyNote = () => ({text: '', updatedAt: null});
function stateFor(key) {
  if (!notes.has(key)) {
    notes.set(key, {base: emptyNote(), value: '', issue: '', conflict: null, timer: 0});
  }
  return notes.get(key);
}
function hasNote(key) { return !!notes.get(key)?.value.trim(); }
function pending(note) { return note.value !== note.base.text || !!note.conflict; }
function noteName(key) {
  const [kind, id] = key.split(':');
  return kind === 'person' ? people[id]?.name : places[id]?.name;
}
function scheduleMarkers() {
  if (repaintFrame) return;
  repaintFrame = requestAnimationFrame(() => {
    repaintFrame = 0;
    for (const b of root.querySelectorAll('[data-character]')) {
      b.dataset.noted = String(hasNote('person:' + b.dataset.character));
    }
    for (const option of [...placeSelect.options, ...castSelect.options]) {
      const kind = option.closest('select') === placeSelect ? 'place' : 'person';
      if (!option.dataset.label) option.dataset.label = option.textContent;
      const text = option.dataset.label + (hasNote(kind + ':' + option.value) ? ' · Note' : '');
      if (option.textContent !== text) option.textContent = text;
    }
    if (activeTab === 'locations' && geometry && viewW) labels();
    const jump = editor && root.querySelector('[data-jump="' + editor.key + '"]');
    if (jump) jump.textContent = hasNote(editor.key) ? 'View note' : 'Add note';
    if (activeTab === 'notes') renderNotes();
  });
}
function validRecord(record) {
  return typeof record?.text === 'string' && record.text.length <= noteLimit &&
    typeof record.updatedAt === 'string' && Number.isFinite(Date.parse(record.updatedAt));
}
function readNote(storage, key, book = bookNumber) {
  const raw = storage.getItem(notePrefixes[book] + key);
  if (raw === null) return emptyNote();
  const record = JSON.parse(raw);
  if (!validRecord(record)) {
    throw new SyntaxError('Invalid note');
  }
  return record;
}
function commitSnapshot(note, item) {
  note.base = item;
  note.value = item.text;
  note.conflict = null;
  note.issue = '';
}
function applySnapshot(note, item) {
  if (item.text === note.value || !pending(note)) {
    commitSnapshot(note, item);
  } else {
    note.conflict = item.text === note.base.text ? null : item;
  }
}
function refreshNotes() {
  try {
    const storage = window.localStorage;
    const keys = [
      ...Object.keys(places).map(id => 'place:' + id),
      ...Object.keys(people).map(id => 'person:' + id)
    ];
    const saved = keys.map(key => [key, readNote(storage, key)]);
    for (const [key, item] of saved) {
      if (item.text || notes.has(key)) applySnapshot(stateFor(key), item);
    }
    loadError = '';
  } catch (error) {
    loadError = error.name === 'SyntaxError'
      ? 'A saved note could not be read.'
      : 'Saved notes are unavailable in this browser.';
  }
  refreshEditor();
  scheduleMarkers();
}
function retryLater(key, note) {
  clearTimeout(note.timer);
  note.timer = setTimeout(() => saveNote(key), 700);
}
function saveNote(key) {
  const note = notes.get(key);
  if (!note || note.conflict) return;
  clearTimeout(note.timer);
  if (!pending(note)) {
    note.issue = '';
    refreshEditor();
    return;
  }
  try {
    const storage = window.localStorage;
    applySnapshot(note, readNote(storage, key));
    if (pending(note) && !note.conflict) {
      const storageKey = noteStoragePrefix + key;
      const item = note.value.trim()
        ? {text: note.value, updatedAt: new Date().toISOString()}
        : emptyNote();
      if (item.text) storage.setItem(storageKey, JSON.stringify(item));
      else storage.removeItem(storageKey);
      commitSnapshot(note, item);
    }
  } catch (error) {
    if (error.name === 'QuotaExceededError') {
      note.issue = 'Browser storage is full. Your draft is still here.';
    } else if (error.name === 'SyntaxError') {
      note.issue = 'The saved note could not be read. Your draft is still here.';
    } else {
      note.issue = 'Browser storage is unavailable. Your draft is still here.';
    }
  }
  refreshEditor();
  scheduleMarkers();
}
function refreshEditor() {
  if (!editor) return;
  const {key, input, status, save, issueBox, updated} = editor;
  const note = stateFor(key);
  if (input.value !== note.value) input.value = note.value;
  const dirty = note.value !== note.base.text;
  const error = note.issue || loadError;
  updated.textContent = note.base.updatedAt && note.base.text
    ? 'Saved ' + new Date(note.base.updatedAt).toLocaleDateString(undefined, {day: 'numeric', month: 'short'})
    : '';
  status.textContent = note.conflict ? 'Two versions found' : error || (dirty
    ? 'Unsaved changes'
    : note.base.updatedAt ? 'Saved in this browser' : 'Saves automatically in this browser');
  status.classList.toggle('warn', !!(error || note.conflict));
  const actionText = error ? 'Retry' : dirty ? 'Save now' : 'Save';
  if (save.textContent !== actionText) save.textContent = actionText;
  save.disabled = !!note.conflict || (!error && !dirty);

  if (note.conflict && editor.shownConflict !== note.conflict.text) {
    const title = make('strong', '', 'This note changed in another tab.');
    const other = make('p', '', note.conflict.text || 'The other note was cleared.');
    const row = make('div', 'row');
    row.append(button('Use saved version', () => {
      commitSnapshot(note, note.conflict);
      refreshEditor();
      scheduleMarkers();
    }), button('Save my version', () => {
      note.base = note.conflict;
      note.conflict = null;
      note.issue = '';
      saveNote(key);
    }));
    issueBox.replaceChildren(title, other, row);
    editor.shownConflict = note.conflict.text;
  }
  if (!note.conflict) editor.shownConflict = null;
  issueBox.hidden = !note.conflict;
}
function flushEditor() {
  if (!editor) return;
  const note = stateFor(editor.key);
  if (!note.issue && pending(note)) saveNote(editor.key);
}
function detachEditor() {
  flushEditor();
  editor = null;
}
function jumpToEditor() {
  if (!editor) return;
  editor.input.focus({preventScroll: true});
  editor.input.scrollIntoView({block: 'center', behavior: 'instant'});
}
function noteShortcut(key) {
  const b = button(hasNote(key) ? 'View note' : 'Add note', jumpToEditor, 'jump');
  b.dataset.jump = key;
  return b;
}
function notesField(key, blank = false) {
  const note = stateFor(key);
  const section = make('section', 'note-panel' + (blank ? ' notebook-blank' : ''));
  const top = make('div', 'note-heading'), label = make('label', '', 'My notes'), updated = make('span');
  const input = make('textarea');
  input.id = 'note-' + key.replace(':', '-');
  label.htmlFor = input.id;
  input.placeholder = 'Write your notes here…';
  input.rows = blank ? 9 : 5;
  input.maxLength = noteLimit;
  input.setAttribute('aria-label', 'Notes for ' + noteName(key));
  input.value = note.value;
  input.autocomplete = 'off';
  top.append(label, updated);

  const actions = make('div', 'note-actions'), status = make('output'), issueBox = make('div', 'conflict');
  status.setAttribute('aria-live', 'polite');
  const save = button('Save', () => {
    if (loadError) refreshNotes();
    if (pending(note)) saveNote(key);
  });
  input.oninput = () => {
    const marked = hasNote(key);
    note.value = input.value;
    note.issue = '';
    if (note.conflict && note.value === note.conflict.text) commitSnapshot(note, note.conflict);
    refreshEditor();
    if (marked !== hasNote(key)) scheduleMarkers();
    retryLater(key, note);
  };
  input.addEventListener('blur', () => { if (!note.issue) saveNote(key); });
  input.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
      event.preventDefault();
      saveNote(key);
    }
  });
  actions.append(status, save);
  section.append(top, input, issueBox, actions);
  editor = {key, input, status, save, issueBox, updated, shownConflict: null};
  refreshEditor();
  return section;
}
function viewNote(key) {
  const [kind, id] = key.split(':');
  if (kind === 'person') openPerson(id);
  else openPlace(id);
  const back = button('Back to My notes', () => openNotes(), 'return-index');
  editor.input.parentElement.append(back);
  requestAnimationFrame(jumpToEditor);
}
function renderNotes() {
  const tab = el('notes');
  // Only replace the list on autosave. Keep file selection, status and focus intact.
  if (!tab.childElementCount) {
    const head = make('div', 'index-heading'), actions = make('div', 'row');
    actions.append(button('Refresh', refreshNotes), noteFiles.importButton);
    head.append(make('h2', '', 'My notes'), actions);
    const content = make('div');
    content.id = 'da-note-list';
    tab.append(head, noteFiles.toolbar, content);
  }
  const main = el('note-list');
  const entries = [...notes].filter(([key, note]) => hasNote(key) || pending(note))
    .sort((a, b) => Number(pending(b[1])) - Number(pending(a[1])) ||
      (b[1].base.updatedAt || '').localeCompare(a[1].base.updatedAt || ''));
  const summary = make('p', 'muted', bookLabel + ' · ' + entries.length +
    (entries.length === 1 ? ' note' : ' notes') + ' · Clearing site data removes saved notes.');
  main.replaceChildren(summary);
  if (loadError) main.append(make('p', 'muted', loadError));
  if (!entries.length) {
    const empty = make('article', 'blank-state'), row = make('div', 'row');
    row.append(button('Atlas', () => openPlace(current, !scene)), button('Characters', () => openPerson(character)));
    empty.append(make('h3', '', 'No notes yet'),
      make('p', '', 'Write under a location or character to see your notes here.'), row);
    main.append(empty);
    return;
  }
  const list = make('div', 'notes-list');
  for (const [key, note] of entries) {
    const tile = button('', () => viewNote(key), 'note-tile');
    const meta = make('span', 'note-kind', key.startsWith('place:') ? 'Location' : 'Character');
    const date = note.base.updatedAt
      ? new Date(note.base.updatedAt).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'})
      : '';
    meta.append(make('span', '', note.conflict ? 'Review changes' : note.issue ? 'Not saved' : pending(note) ? 'Unsaved' : date));
    tile.append(meta, make('strong', '', noteName(key)), make('span', 'note-preview', note.value || 'Empty note'));
    list.append(tile);
  }
  main.append(list);
}
window.addEventListener('storage', event => {
  if (event.key === null || event.key.startsWith(noteStoragePrefix)) refreshNotes();
});
document.addEventListener('visibilitychange', () => document.hidden ? flushEditor() : refreshNotes());
window.addEventListener('pagehide', flushEditor);
window.addEventListener('beforeunload', event => {
  flushEditor();
  if ([...notes.values()].some(pending)) {
    event.preventDefault();
    event.returnValue = true;
  }
});
