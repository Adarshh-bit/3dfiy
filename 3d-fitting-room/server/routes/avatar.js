const express = require('express');
const multer = require('multer');
const path = require('path');
const Avatar = require('../models/Avatar');
const avatarGenerationService = require('../services/avatarGeneration');

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/avatars/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Generate avatar from image
router.post('/generate', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    // For now, use mock userId. In production, use JWT auth
    const userId = req.body.userId || 'temp-user';
    
    // Generate 3D avatar
    const avatarData = await avatarGenerationService.generateFromImage(
      req.file.path,
      userId
    );
    
    // Save to database
    const avatar = new Avatar({
      userId,
      originalImage: {
        url: `/uploads/avatars/${req.file.filename}`,
        filename: req.file.filename,
        size: req.file.size
      },
      model3d: {
        glbUrl: avatarData.modelUrl,
        rigged: true,
        skeleton: avatarData.skeleton
      },
      measurements: avatarData.measurements,
      poses: avatarData.poses,
      metadata: avatarData.metadata
    });
    
    await avatar.save();
    
    res.json({
      success: true,
      avatar: avatar.toObject(),
      message: 'Avatar generated successfully'
    });
    
  } catch (error) {
    console.error('Avatar generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate avatar',
      details: error.message 
    });
  }
});

// Get user's avatars
router.get('/user/:userId', async (req, res) => {
  try {
    const avatars = await Avatar.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });
    
    res.json(avatars);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch avatars' });
  }
});

// Update avatar measurements
router.put('/:id/measurements', async (req, res) => {
  try {
    const { measurements } = req.body;
    
    const avatar = await Avatar.findByIdAndUpdate(
      req.params.id,
      { 
        measurements,
        updatedAt: Date.now()
      },
      { new: true }
    );
    
    res.json(avatar);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update measurements' });
  }
});

module.exports = router;