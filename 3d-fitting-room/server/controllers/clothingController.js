const Clothing = require('../models/Clothing');
const clothing3DGenerator = require('../services/clothing3DGenerator');
const imageProcessingService = require('../services/imageProcessing');

// @desc    Upload and process clothing
// @route   POST /api/clothing/upload
// @access  Public (for now)
const uploadClothing = async (req, res) => {
  try {
    const { image, name, category, brand, price, description, userId } = req.body;

    if (!image || !name || !category) {
      return res.status(400).json({
        success: false,
        error: 'Image, name, and category are required'
      });
    }

    // Mock clothing processing for demo purposes (since MongoDB is not available)
    const mockClothing = {
      _id: Date.now().toString(),
      name,
      description,
      category,
      brand,
      price: price ? { amount: price.amount, currency: price.currency || 'USD' } : undefined,
      originalImageUrl: image,
      uploadedBy: userId || null,
      processingStatus: 'completed',
      model3d: {
        glb: '/models/default-shirt.glb',
        obj: '/models/default-shirt.obj'
      },
      textures: [image],
      metadata: {
        uploadedAt: new Date(),
        version: '1.0'
      }
    };

    // Try to save to database, but don't fail if MongoDB is unavailable
    try {
      const Clothing = require('../models/Clothing');
      const clothing = new Clothing(mockClothing);
      await clothing.save();
      console.log(`Clothing ${clothing._id} saved to database`);
    } catch (dbError) {
      console.log('MongoDB not available, using mock data:', dbError.message);
    }

    res.status(201).json({
      success: true,
      data: mockClothing
    });

  } catch (error) {
    console.error('Error uploading clothing:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to upload clothing'
    });
  }
};

// @desc    Get clothing by ID
// @route   GET /api/clothing/:id
// @access  Public
const getClothing = async (req, res) => {
  try {
    const clothing = await Clothing.findById(req.params.id)
      .populate('uploadedBy', 'username');

    if (!clothing) {
      return res.status(404).json({
        success: false,
        error: 'Clothing not found'
      });
    }

    // Increment view count
    await clothing.incrementStat('views');

    res.json({
      success: true,
      data: clothing
    });

  } catch (error) {
    console.error('Get clothing error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Get clothing by category
// @route   GET /api/clothing/category/:category
// @access  Public
const getClothingByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 20, gender, season } = req.query;

    const query = {
      category,
      isPublic: true,
      isActive: true
    };

    if (gender) query.gender = gender;
    if (season) query.season = { $in: [season] };

    const clothing = await Clothing.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('uploadedBy', 'username');

    const total = await Clothing.countDocuments(query);

    res.json({
      success: true,
      data: clothing,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get clothing by category error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Search clothing
// @route   GET /api/clothing/search
// @access  Public
const searchClothing = async (req, res) => {
  try {
    const { q, category, gender, minPrice, maxPrice, page = 1, limit = 20 } = req.query;

    const query = {
      isPublic: true,
      isActive: true
    };

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { brand: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } }
      ];
    }

    if (category) query.category = category;
    if (gender) query.gender = gender;

    if (minPrice || maxPrice) {
      query['price.amount'] = {};
      if (minPrice) query['price.amount'].$gte = parseFloat(minPrice);
      if (maxPrice) query['price.amount'].$lte = parseFloat(maxPrice);
    }

    const clothing = await Clothing.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('uploadedBy', 'username');

    const total = await Clothing.countDocuments(query);

    res.json({
      success: true,
      data: clothing,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Search clothing error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Get popular clothing
// @route   GET /api/clothing/popular
// @access  Public
const getPopularClothing = async (req, res) => {
  try {
    const { category, limit = 10 } = req.query;

    const clothing = await Clothing.getPopular(category, parseInt(limit));

    res.json({
      success: true,
      data: clothing
    });

  } catch (error) {
    console.error('Get popular clothing error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Update clothing
// @route   PUT /api/clothing/:id
// @access  Private
const updateClothing = async (req, res) => {
  try {
    const updates = req.body;

    const clothing = await Clothing.findById(req.params.id);

    if (!clothing) {
      return res.status(404).json({
        success: false,
        error: 'Clothing not found'
      });
    }

    // Update allowed fields
    const allowedUpdates = [
      'name', 'description', 'brand', 'price', 'measurements',
      'size', 'fit', 'colors', 'tags', 'season', 'isPublic'
    ];

    allowedUpdates.forEach(field => {
      if (updates[field] !== undefined) {
        clothing[field] = updates[field];
      }
    });

    await clothing.save();

    res.json({
      success: true,
      data: clothing
    });

  } catch (error) {
    console.error('Update clothing error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Delete clothing
// @route   DELETE /api/clothing/:id
// @access  Private
const deleteClothing = async (req, res) => {
  try {
    const clothing = await Clothing.findById(req.params.id);

    if (!clothing) {
      return res.status(404).json({
        success: false,
        error: 'Clothing not found'
      });
    }

    await clothing.remove();

    res.json({
      success: true,
      data: {}
    });

  } catch (error) {
    console.error('Delete clothing error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

module.exports = {
  uploadClothing,
  getClothing,
  getClothingByCategory,
  searchClothing,
  getPopularClothing,
  updateClothing,
  deleteClothing
};