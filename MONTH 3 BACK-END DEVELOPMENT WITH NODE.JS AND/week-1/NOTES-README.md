# 📝 Notes Manager - Simple REST API

A simple Express.js server with RESTful API for managing notes with full CRUD operations.

## 🚀 Features

- **RESTful API Design**: GET, POST, PUT, DELETE operations
- **Notes Management**: Create, read, update, and delete notes
- **Simple Web Interface**: Beautiful client for testing the API
- **Real-time Updates**: Auto-refresh after operations
- **API Documentation**: Built-in API docs and health checks

## 📋 Prerequisites

- Node.js (version 14.0.0 or higher)
- npm (Node Package Manager)

## 🛠️ Installation & Setup

### Step 1: Install Dependencies
```bash
# Copy the package.json content to package.json
cp notes-package.json package.json
npm install
```

### Step 2: Start the Server
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000`

## 🌐 Usage

### Web Interface
1. Open your browser and navigate to `http://localhost:3000`
2. Use the beautiful interface to:
   - Create new notes
   - View all notes
   - Edit existing notes
   - Delete notes
   - Test API endpoints

### API Endpoints

#### Base URL: `http://localhost:3000/api`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get note by ID |
| POST | `/api/notes` | Create new note |
| PUT | `/api/notes/:id` | Update note |
| DELETE | `/api/notes/:id` | Delete note |
| GET | `/api/health` | Health check |
| GET | `/api` | API documentation |

### Example API Calls

#### Create a Note
```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Note",
    "content": "This is the content of my note"
  }'
```

#### Get All Notes
```bash
curl http://localhost:3000/api/notes
```

#### Update a Note
```bash
curl -X PUT http://localhost:3000/api/notes/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Note Title",
    "content": "Updated content"
  }'
```

#### Delete a Note
```bash
curl -X DELETE http://localhost:3000/api/notes/1
```

## 📊 Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "count": 5
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

## 🏗️ Project Structure

```
notes-api/
├── notes-server.js          # Main server file
├── notes-package.json       # Dependencies
├── public/
│   └── notes.html          # Web client interface
└── NOTES-README.md         # This file
```

## 🔧 Configuration

The server runs on port 3000 by default. You can change this by setting the PORT environment variable:

```bash
PORT=8080 npm start
```

## 🧪 Testing

### Using the Web Interface
1. Open `http://localhost:3000`
2. Use the built-in forms and buttons
3. See real-time responses

### Using cURL
```bash
# Test health
curl http://localhost:3000/api/health

# Create note
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Test content"}'

# Get all notes
curl http://localhost:3000/api/notes
```

## 🎯 Key Features Explained

### 1. Simple Express.js Setup
- Minimal dependencies (Express + CORS)
- Clean middleware configuration
- Error handling

### 2. RESTful API Design
- Proper HTTP methods (GET, POST, PUT, DELETE)
- Consistent response format
- Status codes (200, 201, 404, 500)

### 3. In-Memory Storage
- Simple array-based storage
- Auto-incrementing IDs
- Timestamps for created/updated

### 4. Beautiful Web Client
- Responsive design
- Real-time updates
- Form validation
- Error handling

## 🚀 Getting Started

1. **Start the server**: `npm run dev`
2. **Open browser**: Go to `http://localhost:3000`
3. **Create a note**: Fill the form and click "Create Note"
4. **View notes**: See your notes in the grid below
5. **Edit/Delete**: Use the buttons on each note card
6. **Test API**: Use the API testing section

## 📚 Learning Points

This project demonstrates:
- Express.js server setup
- RESTful API design principles
- CRUD operations
- JSON API responses
- Frontend-backend communication
- Error handling
- Form validation

## 🔍 Troubleshooting

### Server won't start
- Check if port 3000 is available
- Make sure Node.js is installed
- Run `npm install` to install dependencies

### API not responding
- Check server console for errors
- Verify the server is running on port 3000
- Test with `curl http://localhost:3000/api/health`

### Web interface not working
- Check browser console for JavaScript errors
- Ensure server is running
- Try refreshing the page

## 🎉 Success!

You now have a working REST API for notes management with a beautiful web interface!

---

**Happy Coding! 📝✨**
