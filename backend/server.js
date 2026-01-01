const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Validate required environment variables
if (!process.env.JWT_SECRET) {
  console.error('❌ ERROR: JWT_SECRET is not set in .env file');
  console.log('\n📝 To fix this:');
  console.log('   1. Create a .env file in the backend directory');
  console.log('   2. Add: JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars');
  console.log('   3. Generate a secure secret: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"');
  console.log('\n   The server will not start without JWT_SECRET.\n');
  process.exit(1);
}

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/tasks', require('./routes/tasks'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI

mongoose
  .connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
  })
  .then(() => {
    console.log('✅ Connected to MongoDB');
    startServer();
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('\n📝 To fix this issue:');
    console.log('   1. Make sure MongoDB is running locally, OR');
    console.log('   2. Use MongoDB Atlas (cloud) and update MONGODB_URI in .env file');
    console.log('   3. For local MongoDB:');
    console.log('      - Windows: Start MongoDB service or run "mongod"');
    console.log('      - macOS: "brew services start mongodb-community"');
    console.log('      - Linux: "sudo systemctl start mongod"');
    console.log('\n   The server will not start until MongoDB is connected.\n');
    process.exit(1);
  });

function startServer() {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api`);
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {},
  });
});

module.exports = app;


