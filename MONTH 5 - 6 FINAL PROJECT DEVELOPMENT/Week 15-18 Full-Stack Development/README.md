# Full-Stack Task Manager

A modern, full-stack web application built with React, Node.js/Express, and MongoDB. This project demonstrates the integration of frontend and backend technologies with a complete task management system.

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Category System**: Organize tasks with custom categories and colors
- **Priority Levels**: Set task priorities (low, medium, high)
- **Due Dates**: Track task deadlines
- **Real-time Updates**: Instant UI updates with API integration
- **Responsive Design**: Modern UI that works on all devices
- **Data Validation**: Comprehensive input validation on both frontend and backend

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Development Tools
- **ESLint** - Code linting
- **Nodemon** - Auto-restart server
- **Concurrently** - Run multiple commands

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd fullstack-task-manager
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/taskmanager

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here

# Frontend Configuration
VITE_API_URL=http://localhost:3001/api
```

### 4. Database Setup
Make sure MongoDB is running on your system:

**Local MongoDB:**
```bash
# Start MongoDB service
mongod
```

**MongoDB Atlas (Cloud):**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a new cluster
- Get your connection string and update `MONGODB_URI` in `.env`

### 5. Start the Application
```bash
# Start both frontend and backend
npm run dev

# Or start them separately:
npm run client  # Frontend only (port 5173)
npm run server  # Backend only (port 3001)
```

### 6. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api
- Health Check: http://localhost:3001/api/health

## 🏗️ Project Structure

```
fullstack-task-manager/
├── server/                 # Backend code
│   ├── config/
│   │   └── database.js     # MongoDB connection
│   ├── middleware/
│   │   └── auth.js         # JWT authentication middleware
│   ├── models/             # Mongoose models
│   │   ├── User.js
│   │   ├── Task.js
│   │   └── Category.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   └── categories.js
│   └── index.js            # Server entry point
├── src/                    # Frontend code
│   ├── components/         # React components
│   │   ├── auth/           # Authentication components
│   │   ├── dashboard/      # Dashboard components
│   │   ├── tasks/          # Task-related components
│   │   ├── categories/     # Category components
│   │   └── layout/         # Layout components
│   ├── contexts/           # React contexts
│   ├── lib/                # Utility functions
│   ├── types/              # TypeScript type definitions
│   └── main.tsx            # Frontend entry point
├── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Categories
- `GET /api/categories` - Get all categories for authenticated user
- `POST /api/categories` - Create new category
- `DELETE /api/categories/:id` - Delete category

## 🗄️ Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String,
  priority: String (enum: ['low', 'medium', 'high']),
  completed: Boolean (default: false),
  dueDate: Date,
  category: ObjectId (ref: 'Category'),
  user: ObjectId (ref: 'User', required),
  createdAt: Date,
  updatedAt: Date
}
```

### Category Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  color: String (required, hex color),
  user: ObjectId (ref: 'User', required),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication Flow

1. User registers/logs in through frontend
2. Backend validates credentials and creates/verifies user
3. JWT token is generated and sent to frontend
4. Frontend stores token in localStorage
5. All subsequent API requests include the token in Authorization header
6. Backend middleware validates token on protected routes

## 🎨 Frontend Features

### State Management
- React Context for authentication state
- Local state for component-specific data
- API client for centralized HTTP requests

### UI Components
- **AuthPage**: Login and registration forms
- **Dashboard**: Main application interface
- **TaskCard**: Individual task display
- **TaskForm**: Create/edit task modal
- **CategoryManager**: Category management interface
- **StatsCard**: Statistics display

### Styling
- Tailwind CSS for utility-first styling
- Responsive design for mobile and desktop
- Modern gradient backgrounds and shadows
- Smooth transitions and hover effects

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Set environment variables for production API URL

### Backend (Railway/Heroku)
1. Set up MongoDB Atlas for production database
2. Configure environment variables
3. Deploy the server folder
4. Update frontend API URL to point to production backend

## 🧪 Testing

```bash
# Run linting
npm run lint

# Test API endpoints (using tools like Postman or curl)
curl http://localhost:3001/api/health
```

## 📝 Development Notes

### What Was Installed and Why

1. **MongoDB & Mongoose**: 
   - `mongoose`: ODM for MongoDB, provides schema validation and easy database operations
   - `mongodb`: Official MongoDB driver (used by Mongoose)

2. **Authentication**:
   - `jsonwebtoken`: For creating and verifying JWT tokens
   - `bcryptjs`: For securely hashing passwords

3. **Development Tools**:
   - `nodemon`: Auto-restarts server during development
   - `concurrently`: Runs frontend and backend simultaneously
   - `cors`: Enables cross-origin requests between frontend and backend

4. **Frontend Dependencies**:
   - `lucide-react`: Modern icon library
   - `tailwindcss`: Utility-first CSS framework
   - `@types/*`: TypeScript type definitions

### Key Integration Points

1. **API Client**: Centralized HTTP client with automatic token management
2. **Type Safety**: Shared TypeScript interfaces between frontend and backend
3. **Error Handling**: Consistent error responses and user feedback
4. **Authentication**: JWT-based auth with automatic token refresh
5. **Data Flow**: Unidirectional data flow with React state management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**:
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network access for MongoDB Atlas

2. **CORS Errors**:
   - Check that backend CORS is configured
   - Verify frontend is making requests to correct API URL

3. **Authentication Issues**:
   - Check JWT_SECRET is set in environment
   - Verify token is being sent in Authorization header
   - Check token expiration

4. **Build Errors**:
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check TypeScript errors: `npm run lint`

For more help, please open an issue in the repository.
