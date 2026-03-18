const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const bookingsRouter = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/bookings', bookingsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Catch-all: serve index.html for SPA routing
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🧹 Maria's Cleaning Service is running on http://localhost:${PORT}`);
  console.log(`📱 Booking page: http://localhost:${PORT}`);
  console.log(`📊 Admin page: http://localhost:${PORT}/admin.html`);
});
