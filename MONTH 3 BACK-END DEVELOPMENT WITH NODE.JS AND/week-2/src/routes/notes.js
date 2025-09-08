const express = require('express');
const Note = require('../models/note.model');

const router = express.Router();

// Create
router.post('/', async (req, res) => {
  try {
    const { title, content, tags, archived } = req.body;
    const note = await Note.create({ title, content, tags, archived });
    res.status(201).json(note);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'ValidationError', details: err.errors });
    }
    console.error(err);
    res.status(500).json({ error: 'InternalServerError' });
  }
});

// Read all (with basic filters)
router.get('/', async (req, res) => {
  try {
    const { q, archived } = req.query;
    const filter = {};
    if (typeof archived !== 'undefined') {
      filter.archived = archived === 'true';
    }
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
      ];
    }
    const notes = await Note.find(filter).sort({ updatedAt: -1 });
    res.json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'InternalServerError' });
  }
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: 'NotFound' });
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'InvalidId' });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const { title, content, tags, archived } = req.body;
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, tags, archived },
      { new: true, runValidators: true }
    );
    if (!note) return res.status(404).json({ error: 'NotFound' });
    res.json(note);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'ValidationError', details: err.errors });
    }
    console.error(err);
    res.status(400).json({ error: 'InvalidId' });
  }
});

// Partial update
router.patch('/:id', async (req, res) => {
  try {
    const updates = req.body;
    const note = await Note.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!note) return res.status(404).json({ error: 'NotFound' });
    res.json(note);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'ValidationError', details: err.errors });
    }
    console.error(err);
    res.status(400).json({ error: 'InvalidId' });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ error: 'NotFound' });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'InvalidId' });
  }
});

module.exports = router;


