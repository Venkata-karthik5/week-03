const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  coordinates: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    }
  },
  wifiQuality: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  powerOutlets: {
    type: Boolean,
    default: false
  },
  quietness: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  coffeeQuality: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  price: {
    type: String,
    enum: ['$', '$$', '$$$', '$$$$'],
    required: true
  },
  hours: {
    type: String,
    required: true
  },
  reviews: [{
    author: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true
    },
    comment: {
      type: String,
      required: true,
      trim: true
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  averageRating: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the average rating when reviews are added/modified
locationSchema.pre('save', function(next) {
  if (this.reviews.length > 0) {
    const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    this.averageRating = totalRating / this.reviews.length;
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Location', locationSchema);
