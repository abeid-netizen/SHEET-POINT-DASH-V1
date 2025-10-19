const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const googleSheetsRoutes = require('./routes/googleSheets');

// Routes
app.use('/api/demo', googleSheetsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'POS Demo API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`POS Demo API server is running on port ${PORT}`);
});