const express = require('express');
const router = express.Router();
const {
  uploadClothing,
  getClothing,
  getClothingByCategory,
  searchClothing,
  getPopularClothing,
  updateClothing,
  deleteClothing
} = require('../controllers/clothingController');

// @route   POST /api/clothing/upload
// @desc    Upload and process clothing
// @access  Public
router.post('/upload', uploadClothing);

// @route   GET /api/clothing/search
// @desc    Search clothing
// @access  Public
router.get('/search', searchClothing);

// @route   GET /api/clothing/popular
// @desc    Get popular clothing
// @access  Public
router.get('/popular', getPopularClothing);

// @route   GET /api/clothing/category/:category
// @desc    Get clothing by category
// @access  Public
router.get('/category/:category', getClothingByCategory);

// @route   GET /api/clothing/:id
// @desc    Get clothing by ID
// @access  Public
router.get('/:id', getClothing);

// @route   PUT /api/clothing/:id
// @desc    Update clothing
// @access  Private
router.put('/:id', updateClothing);

// @route   DELETE /api/clothing/:id
// @desc    Delete clothing
// @access  Private
router.delete('/:id', deleteClothing);

module.exports = router;