// In-memory store for notes
let notes = [];

function getAllNotes() {
  return notes.slice();
}

function getNoteById(id) {
  return notes.find(n => n.id === id) || null;
}

function createNote(note) {
  notes.push(note);
  return note;
}

function updateNote(id, payload) {
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return null;
  const existing = notes[index];
  const updated = {
    ...existing,
    title: payload.title !== undefined ? payload.title : existing.title,
    content: payload.content !== undefined ? payload.content : existing.content,
    updatedAt: new Date().toISOString()
  };
  notes[index] = updated;
  return updated;
}

function deleteNote(id) {
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return false;
  notes.splice(index, 1);
  return true;
}

function resetStore() {
  notes = [];
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  resetStore
};


