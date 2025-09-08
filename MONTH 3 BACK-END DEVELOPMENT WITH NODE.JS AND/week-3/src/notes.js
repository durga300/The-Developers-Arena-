// In-memory notes store: { id, userId, title, content }
const notes = [];
let nextNoteId = 1;

function listNotesForUser(userId) {
	return notes.filter(n => n.userId === String(userId));
}

function createNote(userId, title, content) {
	if (!title) {
		const error = new Error('Title is required');
		error.status = 400;
		throw error;
	}
	const note = { id: String(nextNoteId++), userId: String(userId), title, content: content || '' };
	notes.push(note);
	return note;
}

function getNoteByIdForUser(userId, id) {
	const note = notes.find(n => n.id === String(id) && n.userId === String(userId));
	return note || null;
}

function updateNoteForUser(userId, id, title, content) {
	const note = notes.find(n => n.id === String(id) && n.userId === String(userId));
	if (!note) return null;
	if (typeof title === 'string') note.title = title;
	if (typeof content === 'string') note.content = content;
	return note;
}

function deleteNoteForUser(userId, id) {
	const idx = notes.findIndex(n => n.id === String(id) && n.userId === String(userId));
	if (idx === -1) return false;
	notes.splice(idx, 1);
	return true;
}

module.exports = {
	listNotesForUser,
	createNote,
	getNoteByIdForUser,
	updateNoteForUser,
	deleteNoteForUser,
};


