# MongoDB-backed Notes API (Express + Mongoose)

A complete REST API with web interface for notes using Express and Mongoose. Demonstrates MongoDB CRUD operations with a beautiful frontend.

## 🚀 Quick Start

### 1. Install MongoDB
**Option A: Chocolatey (Recommended)**
```powershell
# Run PowerShell as Administrator
choco install mongodb-community mongosh -y
net start MongoDB
```

**Option B: Manual Install**
1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run MSI installer → Choose "Complete" → Install as Service
3. Download MongoDB Shell (mongosh) and install

### 2. Setup Project
```powershell
# Install dependencies
npm install

# Create environment file
echo "PORT=3000" > .env
echo "MONGODB_URI=mongodb://127.0.0.1:27017/notes_db" >> .env
```

### 3. Run Application
```powershell
npm run dev
```

### 4. Access Web Interface
Open browser: **http://localhost:3000**

## 📋 MongoDB CRUD Operations Explained

### Connection Setup (`src/lib/mongo.js`)
```javascript
const mongoose = require('mongoose');

async function connectToDatabase() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/notes_db';
  await mongoose.connect(mongoUri, { autoIndex: true });
  console.log('Connected to MongoDB');
}
```

### Schema Definition (`src/models/note.model.js`)
```javascript
const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 120 },
  content: { type: String, required: true, maxlength: 5000 },
  tags: { type: [String], default: [] },
  archived: { type: Boolean, default: false }
}, { timestamps: true });
```

### CRUD Operations (`src/routes/notes.js`)

#### CREATE (POST)
```javascript
router.post('/', async (req, res) => {
  const { title, content, tags, archived } = req.body;
  const note = await Note.create({ title, content, tags, archived });
  res.status(201).json(note);
});
```

#### READ (GET)
```javascript
// Get all notes with filtering
router.get('/', async (req, res) => {
  const { q, archived } = req.query;
  const filter = {};
  if (archived !== undefined) filter.archived = archived === 'true';
  if (q) filter.$or = [
    { title: { $regex: q, $options: 'i' } },
    { content: { $regex: q, $options: 'i' } }
  ];
  const notes = await Note.find(filter).sort({ updatedAt: -1 });
  res.json(notes);
});

// Get single note
router.get('/:id', async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ error: 'NotFound' });
  res.json(note);
});
```

#### UPDATE (PUT/PATCH)
```javascript
// Full update
router.put('/:id', async (req, res) => {
  const { title, content, tags, archived } = req.body;
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    { title, content, tags, archived },
    { new: true, runValidators: true }
  );
  res.json(note);
});

// Partial update
router.patch('/:id', async (req, res) => {
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(note);
});
```

#### DELETE
```javascript
router.delete('/:id', async (req, res) => {
  const note = await Note.findByIdAndDelete(req.params.id);
  if (!note) return res.status(404).json({ error: 'NotFound' });
  res.status(204).send();
});
```

## 🌐 Web Interface Features

The web app (`public/index.html`) provides:

- **Create Notes**: Form with title, content, tags, archive status
- **View Notes**: Grid layout with search and filtering
- **Edit Notes**: Click edit to modify existing notes
- **Archive/Unarchive**: Toggle note status
- **Delete Notes**: Remove notes with confirmation
- **Search**: Find notes by title or content
- **Filter**: Show active, archived, or all notes

## 🔧 API Endpoints

Base URL: `http://localhost:3000/api/notes`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API health check |
| GET | `/api/notes` | List all notes (with `?q=search&archived=true`) |
| GET | `/api/notes/:id` | Get single note |
| POST | `/api/notes` | Create new note |
| PUT | `/api/notes/:id` | Replace entire note |
| PATCH | `/api/notes/:id` | Partial update |
| DELETE | `/api/notes/:id` | Delete note |

## 🧪 Testing with PowerShell

```powershell
# Create note
$body = @{ title="Test Note"; content="Hello MongoDB"; tags=@("test") } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/notes" -Method Post -ContentType "application/json" -Body $body

# List notes
Invoke-RestMethod -Uri "http://localhost:3000/api/notes" -Method Get

# Search notes
Invoke-RestMethod -Uri "http://localhost:3000/api/notes?q=test" -Method Get

# Update note (replace <ID> with actual note ID)
$update = @{ title="Updated Note"; content="Updated content"; archived=$true } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/api/notes/<ID>" -Method Put -ContentType "application/json" -Body $update

# Delete note
Invoke-RestMethod -Uri "http://localhost:3000/api/notes/<ID>" -Method Delete
```

## 📁 Project Structure
```
├── src/
│   ├── index.js          # Express app setup
│   ├── lib/
│   │   └── mongo.js      # MongoDB connection
│   ├── models/
│   │   └── note.model.js # Mongoose schema
│   └── routes/
│       └── notes.js      # CRUD routes
├── public/
│   └── index.html        # Web interface
├── package.json
└── README.md
```

## 🔍 MongoDB Commands (mongosh)

```javascript
// Connect to database
mongosh "mongodb://127.0.0.1:27017/notes_db"

// View collections
show collections

// View notes
db.notes.find().pretty()

// Count notes
db.notes.countDocuments()

// Search notes
db.notes.find({ title: /test/i })

// Archive notes
db.notes.updateMany({}, { $set: { archived: true } })

// Delete all notes
db.notes.deleteMany({})
```

## 🛠️ Troubleshooting

**MongoDB Connection Issues:**
- Ensure MongoDB service is running: `net start MongoDB`
- Check connection string in `.env`
- For Atlas: Use full connection string with credentials

**Port Issues:**
- Change `PORT=3001` in `.env` if 3000 is busy
- Restart server after changing port

**Web Interface Not Loading:**
- Check browser console for errors
- Ensure server is running on correct port
- Try `http://127.0.0.1:3000` instead of `localhost`

**API Errors:**
- Check server console for error messages
- Validate JSON format in requests
- Ensure required fields (title, content) are provided
