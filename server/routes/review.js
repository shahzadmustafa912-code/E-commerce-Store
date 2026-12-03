const express = require('express');
const { protect, admin } = require('../middleware/authMiddleware');
const {
  createReview,
  getProductReviews,
  getOrderReviews,
  getAllReviews,
  deleteReview,
  getReviewStats
} = require('../controllers/reviewController');

const router = express.Router();

// User creates a review
router.post('/', protect, createReview);

// Get reviews for a product (public)
router.get('/product/:productId', getProductReviews);

// Get reviews for an order (user only)
router.get('/order/:orderId', protect, getOrderReviews);

// Admin: get all reviews
router.get('/', protect, admin, getAllReviews);

// Admin: delete review
router.delete('/:id', protect, admin, deleteReview);

// Debug: get review statistics (temporary route for debugging)
router.get('/debug/stats', getReviewStats);

module.exports = router;
