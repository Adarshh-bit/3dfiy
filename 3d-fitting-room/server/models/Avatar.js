const mongoose = require('mongoose');

const avatarSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    default: 'My Avatar'
  },
  originalImage: {
    url: String,
    filename: String,
    size: Number
  },
  model3d: {
    glbUrl: String,
    fbxUrl: String,
    rigged: Boolean,
    skeleton: Object
  },
  measurements: {
    height: Number, // cm
    chest: Number,
    waist: Number,
    hips: Number,
    shoulderWidth: Number,
    armLength: Number,
    legLength: Number
  },
  metadata: {
    processingTime: Number,
    aiModel: String,
    version: String
  },
  poses: [{
    name: String,
    animationUrl: String,
    thumbnail: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Avatar', avatarSchema);