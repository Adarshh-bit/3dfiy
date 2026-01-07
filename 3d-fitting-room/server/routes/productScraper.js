const express = require('express');
const router = express.Router();
const productScraperController = require('../controllers/productScraperController');

// POST /api/scraper/scrape - Scrape a product from URL
router.post('/scrape', productScraperController.scrapeProduct);

// GET /api/scraper/domains - Get supported domains
router.get('/domains', productScraperController.getSupportedDomains);

// POST /api/scraper/validate - Validate a URL
router.post('/validate', productScraperController.validateUrl);

module.exports = router;