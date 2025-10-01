const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false }));

app.use('/api', (req, res, next) => {
  const source = req.headers['x-source'];

  if (source !== 'api-gateway') {
    return res.status(403).json({
      success: false,
      message: 'Direct access not allowed'
    });
  }

  next();
});

// Routes
app.use('/api/reviews', require('./routes'));

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Reviews API',
    version: '1.0.0',
    endpoints: {
      'GET /api/reviews': 'Get all reviews',
      'GET /api/reviews/:id': 'Get review by ID',
      'GET /api/reviews/user/:email': 'Get reviews by user email',
      'POST /api/reviews': 'Create new review',
      'DELETE /api/reviews/:id': 'Delete review'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on ${HOST}:${PORT}`);
});
