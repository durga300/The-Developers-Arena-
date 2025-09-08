const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const { validateNotePayload } = require('./validators');
const store = require('./store');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// List notes
app.get('/api/notes', (_req, res) => {
  res.json(store.getAllNotes());
});

// Get note by id
app.get('/api/notes/:id', (req, res) => {
  const note = store.getNoteById(req.params.id);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.json(note);
});

// Create note
app.post('/api/notes', (req, res) => {
  const { error, value } = validateNotePayload(req.body, { isCreate: true });
  if (error) {
    return res.status(400).json({ error });
  }
  const now = new Date().toISOString();
  const created = {
    id: uuidv4(),
    title: value.title,
    content: value.content || '',
    createdAt: now,
    updatedAt: now
  };
  store.createNote(created);
  res.status(201).json(created);
});

// Update note
app.put('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  const existing = store.getNoteById(id);
  if (!existing) {
    return res.status(404).json({ error: 'Note not found' });
  }
  const { error, value } = validateNotePayload(req.body, { isCreate: false });
  if (error) {
    return res.status(400).json({ error });
  }
  const updated = store.updateNote(id, value);
  res.json(updated);
});

// Delete note
app.delete('/api/notes/:id', (req, res) => {
  const id = req.params.id;
  const removed = store.deleteNote(id);
  if (!removed) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(204).send();
});

// Serve static frontend (optional)
app.use('/', express.static(require('path').join(__dirname, '..', 'public')));

// Export app for tests
module.exports = { app };

// Start server unless running tests
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Notes API listening on http://localhost:${PORT}`);
  });
}


