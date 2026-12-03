const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: function() { 
      // Only required if not an admin-created review
      return !this.isAdminCreated; 
    },
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: function() {
      // Only required if not an admin-created review
      return !this.isAdminCreated;
    },
  },
  // For admin-created reviews
  userName: {
    type: String,
    required: function() {
      return this.isAdminCreated;
    },
  },
  userEmail: {
    type: String,
    required: function() {
      return this.isAdminCreated;
    },
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    trim: true,
    maxlength: 1000,
  },
  isAdminCreated: {
    type: Boolean,
    default: false,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
