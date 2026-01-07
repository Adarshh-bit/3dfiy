const mongoose = require('mongoose');

const clothingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  category: {
    type: String,
    required: true,
    enum: ['shirt', 'pants', 'dress', 'jacket', 'shoes', 'accessories', 'hat', 'skirt', 'shorts', 'sweater'],
  },
  subcategory: {
    type: String,
    trim: true
  },
  brand: {
    type: String,
    trim: true,
    maxlength: 50
  },
  price: {
    amount: {
      type: Number,
      min: 0
    },
    currency: {
      type: String,
      default: 'USD',
      enum: ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD']
    }
  },
  modelUrl: {
    type: String,
    required: true
  },
  thumbnailUrl: {
    type: String
  },
  originalImageUrl: {
    type: String
  },
  textures: [{
    name: String,
    url: String,
    type: {
      type: String,
      enum: ['diffuse', 'normal', 'roughness', 'metallic', 'emissive']
    }
  }],
  materials: [{
    name: String,
    properties: {
      color: String,
      roughness: Number,
      metallic: Number,
      opacity: Number
    }
  }],
  measurements: {
    chest: Number,    // in cm
    waist: Number,    // in cm
    hips: Number,     // in cm
    length: Number,   // in cm
    sleeveLength: Number, // in cm
    shoulderWidth: Number, // in cm
    inseam: Number    // in cm (for pants)
  },
  size: {
    type: String,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'custom'],
    default: 'M'
  },
  fit: {
    type: String,
    enum: ['slim', 'regular', 'loose', 'oversized'],
    default: 'regular'
  },
  colors: [{
    name: String,
    hex: String,
    rgb: [Number]
  }],
  tags: [{
    type: String,
    trim: true
  }],
  gender: {
    type: String,
    enum: ['male', 'female', 'unisex'],
    default: 'unisex'
  },
  season: [{
    type: String,
    enum: ['spring', 'summer', 'fall', 'winter']
  }],
  isPublic: {
    type: Boolean,
    default: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  processingStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  processingError: {
    type: String
  },
  metadata: {
    fileSize: Number,
    format: String,
    version: String,
    generator: String
  },
  stats: {
    views: {
      type: Number,
      default: 0
    },
    likes: {
      type: Number,
      default: 0
    },
    tries: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});

// Indexes for better query performance
clothingSchema.index({ category: 1 });
clothingSchema.index({ gender: 1 });
clothingSchema.index({ isPublic: 1, isActive: 1 });
clothingSchema.index({ brand: 1 });
clothingSchema.index({ price: 1 });
clothingSchema.index({ createdAt: -1 });
clothingSchema.index({ 'stats.views': -1 });

// Virtual for display price
clothingSchema.virtual('displayPrice').get(function() {
  if (!this.price.amount) return 'Free';
  return `${this.price.currency} ${this.price.amount.toFixed(2)}`;
});

// Method to increment stats
clothingSchema.methods.incrementStat = function(statName) {
  if (this.stats[statName] !== undefined) {
    this.stats[statName] += 1;
    return this.save();
  }
};

// Static method to get popular clothing
clothingSchema.statics.getPopular = function(category = null, limit = 10) {
  const query = { isPublic: true, isActive: true };
  if (category) query.category = category;

  return this.find(query)
    .sort({ 'stats.views': -1 })
    .limit(limit);
};

module.exports = mongoose.model('Clothing', clothingSchema);