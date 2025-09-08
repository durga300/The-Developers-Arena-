const mongoose = require('mongoose');

async function connectToDatabase() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/notes_db';
  const connectionOptions = {
    autoIndex: true,
  };
  await mongoose.connect(mongoUri, connectionOptions);
  console.log('Connected to MongoDB');
}

module.exports = { connectToDatabase };


