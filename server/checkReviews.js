const mongoose = require('mongoose');
const Review = require('./models/Review');
const Product = require('./models/Product');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/grabivo-store';

async function checkReviews() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get all reviews
    const reviews = await Review.find({}).populate('product', 'name');
    console.log('All Reviews:', JSON.stringify(reviews, null, 2));

    // Get products with their average ratings
    const productsWithRatings = await Product.aggregate([
      {
        $lookup: {
          from: 'reviews',
          localField: '_id',
          foreignField: 'product',
          as: 'reviews'
        }
      },
      {
        $addFields: {
          averageRating: { $avg: '$reviews.rating' },
          numReviews: { $size: '$reviews' }
        }
      },
      {
        $match: {
          numReviews: { $gt: 0 }
        }
      },
      {
        $project: {
          name: 1,
          averageRating: 1,
          numReviews: 1,
          reviews: 1
        }
      }
    ]);

    console.log('\nProducts with Reviews:', JSON.stringify(productsWithRatings, null, 2));

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkReviews();
