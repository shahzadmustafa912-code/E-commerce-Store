const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const PLACEHOLDER_URL = 'https://via.placeholder.com/300x300?text=No+Image';

async function fixOldProductImages() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/grabivo', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const products = await Product.find();
  let updatedCount = 0;

  for (const product of products) {
    let needsUpdate = false;
    if (!product.images || !Array.isArray(product.images) || product.images.length === 0) {
      needsUpdate = true;
    } else if (!product.images[0].url || typeof product.images[0].url !== 'string' || product.images[0].url.trim() === '') {
      needsUpdate = true;
    }

    if (needsUpdate) {
      product.images = [{
        url: PLACEHOLDER_URL,
        public_id: 'placeholder',
        isPrimary: true
      }];
      await product.save();
      updatedCount++;
      console.log(`Updated product: ${product._id} (${product.name})`);
    }
  }

  console.log(`\nDone! Updated ${updatedCount} products with placeholder images.`);
  mongoose.disconnect();
}

fixOldProductImages().catch(err => {
  console.error('Error fixing old product images:', err);
  mongoose.disconnect();
}); 