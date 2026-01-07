require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const avatarRoutes = require('./routes/avatar');
const clothingRoutes = require('./routes/clothing');
const productScraperRoutes = require('./routes/productScraper');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/models', express.static(path.join(__dirname, 'models')));

// Routes
app.use('/api/avatars', avatarRoutes);
app.use('/api/clothing', clothingRoutes);
app.use('/api/scraper', productScraperRoutes);

// Connect to MongoDB (optional for scraper endpoints)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fittingroom', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.log('MongoDB not available, but scraper endpoints will still work:', err.message));

// Start server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Scraper endpoints available at http://localhost:${PORT}/api/scraper`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});