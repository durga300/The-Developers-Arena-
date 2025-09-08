const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// In-memory storage for notes
let notes = [
    {
        id: 1,
        title: 'Welcome Note',
        content: 'This is your first note! You can edit or delete it.',
        createdAt: new Date().toISOString()
    }
];
let nextNoteId = 2;

// Notes API (CRUD)
// CREATE
app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ success: false, error: 'Title and content are required' });
    }
    const newNote = {
        id: nextNoteId++,
        title: String(title),
        content: String(content),
        createdAt: new Date().toISOString()
    };
    notes.push(newNote);
    return res.status(201).json({ success: true, message: 'Note created', data: newNote });
});

// READ all
app.get('/api/notes', (req, res) => {
    return res.json({ success: true, count: notes.length, data: notes });
});

// READ by id
app.get('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const note = notes.find(n => n.id === id);
    if (!note) return res.status(404).json({ success: false, error: 'Note not found' });
    return res.json({ success: true, data: note });
});

// UPDATE
app.put('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, content } = req.body;
    const idx = notes.findIndex(n => n.id === id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Note not found' });
    if (title) notes[idx].title = String(title);
    if (content) notes[idx].content = String(content);
    notes[idx].updatedAt = new Date().toISOString();
    return res.json({ success: true, message: 'Note updated', data: notes[idx] });
});

// DELETE
app.delete('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const idx = notes.findIndex(n => n.id === id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Note not found' });
    const deleted = notes.splice(idx, 1)[0];
    return res.json({ success: true, message: 'Note deleted', data: deleted });
});

// API info and health
app.get('/api', (req, res) => {
    return res.json({
        message: 'Notes API',
        version: '1.0.0',
        endpoints: {
            list: 'GET /api/notes',
            get: 'GET /api/notes/:id',
            create: 'POST /api/notes',
            update: 'PUT /api/notes/:id',
            remove: 'DELETE /api/notes/:id',
            health: 'GET /api/health',
            basicGet: 'GET /api/hello',
            basicPost: 'POST /api/echo'
        }
    });
});

app.get('/api/health', (req, res) => {
    return res.json({ status: 'OK', timestamp: new Date().toISOString(), totalNotes: notes.length });
});

// Basic examples (GET and POST)
app.get('/api/hello', (req, res) => {
    return res.json({ message: 'Hello from Express!', timestamp: new Date().toISOString() });
});

app.post('/api/echo', (req, res) => {
    return res.status(201).json({ received: req.body, message: 'Echo successful' });
});

// Home -> notes UI
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'notes.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
