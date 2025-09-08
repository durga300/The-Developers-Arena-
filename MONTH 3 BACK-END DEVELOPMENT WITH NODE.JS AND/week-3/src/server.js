const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { registerUser, loginUser, getUserById } = require('./auth');
const { authMiddleware } = require('./middleware');
const {
	listNotesForUser,
	createNote,
	getNoteByIdForUser,
	updateNoteForUser,
	deleteNoteForUser,
} = require('./notes');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Auth routes
app.post('/api/auth/register', async (req, res) => {
	try {
		const { username, password } = req.body || {};
		const result = await registerUser(username, password);
		res.status(201).json(result);
	} catch (err) {
		res.status(err.status || 500).json({ error: err.message || 'Server error' });
	}
});

app.post('/api/auth/login', async (req, res) => {
	try {
		const { username, password } = req.body || {};
		const result = await loginUser(username, password);
		res.json(result);
	} catch (err) {
		res.status(err.status || 500).json({ error: err.message || 'Server error' });
	}
});

// Notes routes (protected)
app.get('/api/notes', authMiddleware, (req, res) => {
	const notes = listNotesForUser(req.user.id);
	res.json(notes);
});

app.post('/api/notes', authMiddleware, (req, res) => {
	try {
		const { title, content } = req.body || {};
		const note = createNote(req.user.id, title, content);
		res.status(201).json(note);
	} catch (err) {
		res.status(err.status || 500).json({ error: err.message || 'Server error' });
	}
});

app.get('/api/notes/:id', authMiddleware, (req, res) => {
	const note = getNoteByIdForUser(req.user.id, req.params.id);
	if (!note) return res.status(404).json({ error: 'Not found' });
	res.json(note);
});

app.put('/api/notes/:id', authMiddleware, (req, res) => {
	const { title, content } = req.body || {};
	const note = updateNoteForUser(req.user.id, req.params.id, title, content);
	if (!note) return res.status(404).json({ error: 'Not found' });
	res.json(note);
});

app.delete('/api/notes/:id', authMiddleware, (req, res) => {
	const ok = deleteNoteForUser(req.user.id, req.params.id);
	if (!ok) return res.status(404).json({ error: 'Not found' });
	res.status(204).end();
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
	console.log(`Server listening on http://localhost:${port}`);
});


