import express from 'express';
import cors from 'cors';
import connectDB from './config/database.js';
import config from './config/server.js';
import authRoutes from './routes/auth.js';
import taskRoutes from './routes/tasks.js';
import categoryRoutes from './routes/categories.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors(config.cors));
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/categories', categoryRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Server is running!', 
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    port: config.port,
    database: 'Connected'
  });
});

// API info endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'Task Manager API',
    version: config.api.version,
    environment: config.nodeEnv,
    endpoints: {
      auth: '/api/auth',
      tasks: '/api/tasks',
      categories: '/api/categories',
      health: '/api/health'
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.originalUrl,
    method: req.method
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(config.port, () => {
  console.log('🚀 Server Configuration:');
  console.log(`   Environment: ${config.nodeEnv}`);
  console.log(`   Port: ${config.port}`);
  console.log(`   Database: ${config.mongodb.uri}`);
  console.log(`   Frontend URL: ${config.cors.origin}`);
  console.log(`   API Base URL: http://localhost:${config.port}${config.api.baseUrl}`);
  console.log(`   Health Check: http://localhost:${config.port}/api/health`);
  console.log('✅ Server is running successfully!');
});