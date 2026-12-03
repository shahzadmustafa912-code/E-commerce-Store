const Review = require('../models/Review');
const Product = require('../models/Product');

// Create a review
exports.createReview = async (req, res) => {
  try {
    const { product, order, rating, comment, userName, userEmail, isAdminCreated } = req.body;
    
    // Basic validation
    if (!product || !rating) {
      return res.status(400).json({ message: 'Product and rating are required.' });
    }

    // For regular users, ensure they have an order and user ID
    if (!isAdminCreated) {
      if (!order || !req.user?._id) {
        return res.status(400).json({ message: 'Order and user authentication are required for this review.' });
      }
      // Check for duplicate review for regular users
      const exists = await Review.findOne({ product, order, user: req.user._id });
      if (exists) {
        return res.status(400).json({ message: 'You have already reviewed this product in this order.' });
      }
    }

    // For admin-created reviews, ensure we have user details
    if (isAdminCreated && (!userName || !userEmail)) {
      return res.status(400).json({ message: 'User name and email are required for admin-created reviews.' });
    }

    // Prepare review data
    const reviewData = {
      product,
      rating,
      comment: comment || '',
      isAdminCreated: !!isAdminCreated,
      isVerified: true, // Admin-created reviews are auto-verified
    };

    // Set user-specific fields based on review type
    if (isAdminCreated) {
      reviewData.userName = userName;
      reviewData.userEmail = userEmail;
    } else {
      reviewData.order = order;
      reviewData.user = req.user._id;
    }

    const review = await Review.create(reviewData);
    res.status(201).json(review);
  } catch (err) {
    console.error('Error creating review:', err);
    res.status(500).json({ message: err.message });
  }
};

// Get all reviews for a product
exports.getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name email');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all reviews for an order (for user)
exports.getOrderReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ order: req.params.orderId, user: req.user._id });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: Get all reviews
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('product', 'name')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    
    // Add debug logging
    console.log('Fetched reviews:', JSON.stringify(reviews, null, 2));
    
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ message: error.message });
  }
};

// Debug endpoint to get review stats
exports.getReviewStats = async (req, res) => {
  try {
    const stats = await Review.aggregate([
      {
        $group: {
          _id: '$product',
          averageRating: { $avg: '$rating' },
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $project: {
          productName: '$product.name',
          averageRating: { $round: ['$averageRating', 1] },
          count: 1
        }
      }
    ]);
    
    console.log('Review stats:', JSON.stringify(stats, null, 2));
    res.json(stats);
  } catch (error) {
    console.error('Error getting review stats:', error);
    res.status(500).json({ message: error.message });
  }
};

// Admin: Delete a review
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
