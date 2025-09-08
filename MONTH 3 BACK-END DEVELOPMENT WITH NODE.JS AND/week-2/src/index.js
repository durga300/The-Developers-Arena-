require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const { connectToDatabase } = require('./lib/mongo');
const notesRouter = require('./routes/notes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Notes API' });
});

app.use('/api/notes', notesRouter);

const PORT = process.env.PORT || 3000;

connectToDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Fatal: cannot start server without DB connection:', err);
    process.exit(1);
  });


