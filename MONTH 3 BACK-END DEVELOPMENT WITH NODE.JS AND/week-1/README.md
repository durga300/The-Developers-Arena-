# Express REST API - Node.js Web Application

A comprehensive RESTful API web application built with Node.js and Express.js, featuring user management, product management, and a beautiful web interface for testing and exploring the API endpoints.

## 🚀 Features

- **RESTful API Design**: Follows REST principles with proper HTTP methods and status codes
- **User Management**: Complete CRUD operations for user data
- **Product Management**: Advanced product management with filtering and search capabilities
- **Security Features**: Built-in security with Helmet, CORS, and comprehensive error handling
- **Modern Web Interface**: Beautiful, responsive web UI for testing API endpoints
- **Request Logging**: Morgan middleware for comprehensive request logging
- **Error Handling**: Robust error handling with proper HTTP status codes
- **Data Validation**: Input validation and sanitization
- **API Documentation**: Built-in API documentation and health checks

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14.0.0 or higher)
- **npm** (Node Package Manager) or **yarn**

## 🛠️ Installation

### Step 1: Clone or Download the Project
```bash
# If using git
git clone <repository-url>
cd express-rest-api

# Or simply download and extract the project files
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Application
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The application will start on `http://localhost:3000`

## 🌐 Usage

### Web Interface
1. Open your browser and navigate to `http://localhost:3000`
2. Use the tabbed interface to explore different API features:
   - **Overview**: General information and available endpoints
   - **Users API**: Create, read, update, and delete users
   - **Products API**: Manage products with advanced filtering
   - **API Testing**: Test various endpoints and view responses

### API Endpoints

#### Base URL
```
http://localhost:3000/api
```

#### Authentication & Health
- `GET /api` - API documentation and information
- `GET /api/health` - Health check endpoint

#### Users API
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

#### Products API
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Query Parameters for Products

The products endpoint supports various filtering options:

```
GET /api/products?search=laptop&category=Electronics&minPrice=500&maxPrice=1000
```

- `search`: Search in product name and description
- `category`: Filter by product category
- `minPrice`: Minimum price filter
- `maxPrice`: Maximum price filter

### Example API Calls

#### Create a User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }'
```

#### Get All Products
```bash
curl http://localhost:3000/api/products
```

#### Create a Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gaming Laptop",
    "description": "High-performance gaming laptop",
    "price": 1299.99,
    "category": "Electronics",
    "stock": 25
  }'
```

## 🏗️ Project Structure

```
express-rest-api/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── routes/                # API route handlers
│   ├── api.js            # Main API routes
│   ├── users.js          # User management routes
│   └── products.js       # Product management routes
├── public/                # Static files
│   └── index.html        # Web interface
└── README.md             # This file
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory to customize settings:

```env
PORT=3000
NODE_ENV=development
```

### Port Configuration
The application runs on port 3000 by default. You can change this by:
- Setting the `PORT` environment variable
- Modifying the `PORT` constant in `server.js`

## 🚀 Development

### Available Scripts
- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon (auto-restart)
- `npm test` - Run tests (placeholder)

### Adding New Routes
1. Create a new route file in the `routes/` directory
2. Import and use it in `server.js`
3. Follow the existing pattern for consistency

### Database Integration
Currently, the application uses in-memory storage. To integrate with a database:

1. Install a database driver (e.g., `mongoose` for MongoDB, `pg` for PostgreSQL)
2. Replace the in-memory arrays with database queries
3. Add connection handling and error management

## 🛡️ Security Features

- **Helmet**: Security headers for protection against common vulnerabilities
- **CORS**: Cross-Origin Resource Sharing configuration
- **Input Validation**: Request data validation and sanitization
- **Error Handling**: Comprehensive error handling without exposing sensitive information

## 📊 Monitoring & Logging

- **Morgan**: HTTP request logging
- **Health Checks**: Built-in health monitoring endpoint
- **Error Logging**: Server-side error logging for debugging

## 🧪 Testing

The web interface provides an interactive way to test all API endpoints. You can also use tools like:

- **Postman**: API testing and documentation
- **Insomnia**: REST client for testing APIs
- **cURL**: Command-line HTTP client
- **Thunder Client**: VS Code extension for API testing

## 🔍 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Change the port in .env file or server.js
   PORT=3001
   ```

2. **Dependencies not installed**
   ```bash
   npm install
   ```

3. **Node.js version too old**
   ```bash
   # Update Node.js to version 14 or higher
   node --version
   ```

### Debug Mode
Enable debug logging by setting the environment variable:
```bash
DEBUG=* npm run dev
```

## 📚 Learning Resources

- [Express.js Official Documentation](https://expressjs.com/)
- [Node.js Official Documentation](https://nodejs.org/)
- [REST API Design Best Practices](https://restfulapi.net/)
- [HTTP Status Codes](https://httpstatuses.com/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Express.js team for the amazing framework
- Node.js community for continuous improvements
- Open source contributors for various packages used

---

**Happy Coding! 🎉**

For questions or support, please open an issue in the repository.
