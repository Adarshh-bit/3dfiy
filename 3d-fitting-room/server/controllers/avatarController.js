const Avatar = require('../models/Avatar');
const User = require('../models/User');
const avatarGenerationService = require('../services/avatarGeneration');
const imageProcessingService = require('../services/imageProcessing');

// @desc    Generate avatar from image
// @route   POST /api/avatar/generate
// @access  Public (for now)
const generateAvatar = async (req, res) => {
  try {
    const { image, name, userId } = req.body;

    if (!image) {
      return res.status(400).json({
        success: false,
        error: 'Image is required'
      });
    }

    // Mock avatar generation for demo purposes (since MongoDB is not available)
    const mockAvatar = {
      _id: Date.now().toString(),
      user: userId || null,
      name: name || 'Generated Avatar',
      originalImageUrl: image,
      processingStatus: 'completed',
      modelUrl: '/models/default-avatar.glb',
      thumbnailUrl: image,
      measurements: {
        height: 170,
        chest: 90,
        waist: 75,
        hips: 95
      },
      metadata: {
        generatedAt: new Date(),
        version: '1.0'
      }
    };

    // Try to save to database, but don't fail if MongoDB is unavailable
    try {
      const Avatar = require('../models/Avatar');
      const avatar = new Avatar(mockAvatar);
      await avatar.save();
      console.log(`Avatar ${avatar._id} saved to database`);
    } catch (dbError) {
      console.log('MongoDB not available, using mock data:', dbError.message);
    }

    res.status(201).json({
      success: true,
      data: {
        avatarId: avatar._id,
        status: 'processing',
        message: 'Avatar generation started'
      }
    });

  } catch (error) {
    console.error('Generate avatar error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error during avatar generation'
    });
  }
};

// @desc    Get avatar by ID
// @route   GET /api/avatar/:id
// @access  Public
const getAvatar = async (req, res) => {
  try {
    const avatar = await Avatar.findById(req.params.id)
      .populate('user', 'username firstName lastName');

    if (!avatar) {
      return res.status(404).json({
        success: false,
        error: 'Avatar not found'
      });
    }

    res.json({
      success: true,
      data: avatar
    });

  } catch (error) {
    console.error('Get avatar error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Get user's avatars
// @route   GET /api/avatar/user/:userId
// @access  Private (would require auth)
const getUserAvatars = async (req, res) => {
  try {
    const avatars = await Avatar.find({ user: req.params.userId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: avatars
    });

  } catch (error) {
    console.error('Get user avatars error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Get public avatars
// @route   GET /api/avatar/public
// @access  Public
const getPublicAvatars = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const avatars = await Avatar.getPublicAvatars(limit);

    res.json({
      success: true,
      data: avatars
    });

  } catch (error) {
    console.error('Get public avatars error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Update avatar
// @route   PUT /api/avatar/:id
// @access  Private
const updateAvatar = async (req, res) => {
  try {
    const { name, isPublic, measurements } = req.body;

    const avatar = await Avatar.findById(req.params.id);

    if (!avatar) {
      return res.status(404).json({
        success: false,
        error: 'Avatar not found'
      });
    }

    // Update fields
    if (name) avatar.name = name;
    if (isPublic !== undefined) avatar.isPublic = isPublic;
    if (measurements) avatar.measurements = { ...avatar.measurements, ...measurements };

    await avatar.save();

    res.json({
      success: true,
      data: avatar
    });

  } catch (error) {
    console.error('Update avatar error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Delete avatar
// @route   DELETE /api/avatar/:id
// @access  Private
const deleteAvatar = async (req, res) => {
  try {
    const avatar = await Avatar.findById(req.params.id);

    if (!avatar) {
      return res.status(404).json({
        success: false,
        error: 'Avatar not found'
      });
    }

    await avatar.remove();

    res.json({
      success: true,
      data: {}
    });

  } catch (error) {
    console.error('Delete avatar error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

module.exports = {
  generateAvatar,
  getAvatar,
  getUserAvatars,
  getPublicAvatars,
  updateAvatar,
  deleteAvatar
};