const Product = require('../models/Product');
const Review = require('../models/Review');
const fs = require('fs');
const cloudinary = require('cloudinary').v2;
const mongoose = require('mongoose');

// Check if Cloudinary is properly configured
const isCloudinaryConfigured = () => {
  console.log('Environment variables check:', {
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || 'NOT SET',
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY ? 'SET (hidden)' : 'NOT SET',
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET ? 'SET (hidden)' : 'NOT SET'
  });
  
  const hasCloudName = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name_here';
  const hasApiKey = process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_KEY !== 'your_api_key_here';
  const hasApiSecret = process.env.CLOUDINARY_API_SECRET && process.env.CLOUDINARY_API_SECRET !== 'your_api_secret_here';
  
  console.log('Cloudinary config check:', {
    cloudName: hasCloudName ? 'SET' : 'NOT SET',
    apiKey: hasApiKey ? 'SET' : 'NOT SET', 
    apiSecret: hasApiSecret ? 'SET' : 'NOT SET'
  });
  
  return hasCloudName && hasApiKey && hasApiSecret;
};

// Only configure Cloudinary if credentials are available
if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
  console.log('Cloudinary configured successfully');
} else {
  console.log('Cloudinary not configured, using local storage');
}

exports.createProduct = async (req, res) => {
  console.log('=== CREATE PRODUCT DEBUG ===');
  console.log('Request body:', req.body);
  console.log('Request files:', req.files);
  console.log('Request headers:', req.headers);
  
  const files = req.files;
  const images = [];
  
  try {
    // Check if Cloudinary is configured
    const cloudinaryConfigured = isCloudinaryConfigured();
    console.log('Cloudinary configured:', cloudinaryConfigured);
    
    if (!cloudinaryConfigured) {
      console.log('Cloudinary not configured, using local file storage');
      
      // Upload main image if exists (local storage)
      if (files?.image) {
        console.log('Processing main image (local storage):', files.image);
        const imagePath = files.image[0].path;
        // Get just the filename and construct the URL
        const filename = path.basename(imagePath);
        const imageUrl = `/uploads/products/${filename}`;
        
        // Move the file to the products directory
        const targetPath = path.join(__dirname, '../uploads/products', filename);
        fs.renameSync(imagePath, targetPath);
        
        images.push({
          url: imageUrl,
          public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          isPrimary: true
        });
        console.log('Main image stored locally:', imageUrl);
      }
      
      // Upload additional images if exist (local storage)
      if (files?.images && files.images.length > 0) {
        console.log('Processing additional images (local storage):', files.images.length);
        for (const file of files.images) {
          const imagePath = file.path;
          // Get just the filename and construct the URL
          const filename = path.basename(imagePath);
          const imageUrl = `/uploads/products/${filename}`;
          
          // Move the file to the products directory
          const targetPath = path.join(__dirname, '../uploads/products', filename);
          fs.renameSync(imagePath, targetPath);
          
          images.push({
            url: imageUrl,
            public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            isPrimary: false
          });
          console.log('Additional image stored locally:', imageUrl);
        }
        console.log('All additional images processed');
      }
    } else {
      // Use Cloudinary for image uploads
      console.log('Cloudinary configured, using cloud storage');
      
      // Upload main image if exists
      if (files?.image) {
        console.log('Processing main image:', files.image);
        try {
          const result = await cloudinary.uploader.upload(files.image[0].path, {
            folder: 'products',
            width: 800,
            height: 800,
            crop: 'limit'
          });
          
          images.push({
            url: result.secure_url,
            public_id: result.public_id,
            isPrimary: true
          });
          console.log('Main image uploaded successfully');
        } catch (cloudinaryError) {
          console.error('Cloudinary upload failed, falling back to local storage:', cloudinaryError.message);
          // Fallback to local storage
          const imagePath = files.image[0].path;
          const imageUrl = `http://localhost:5000/${imagePath.replace(/\\/g, '/')}`;
          
          images.push({
            url: imageUrl,
            public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            isPrimary: true
          });
          console.log('Main image stored locally (fallback):', imageUrl);
        }
      }
      
      // Upload additional images if exist
      if (files?.images && files.images.length > 0) {
        console.log('Processing additional images:', files.images.length);
        for (const file of files.images) {
          try {
            const result = await cloudinary.uploader.upload(file.path, {
              folder: 'products',
              width: 800,
              height: 800,
              crop: 'limit'
            });
            
            images.push({
              url: result.secure_url,
              public_id: result.public_id,
              isPrimary: false
            });
          } catch (cloudinaryError) {
            console.error('Cloudinary upload failed for additional image, falling back to local storage:', cloudinaryError.message);
            // Fallback to local storage
            const imagePath = file.path;
            const imageUrl = `http://localhost:5000/${imagePath.replace(/\\/g, '/')}`;
            
            images.push({
              url: imageUrl,
              public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              isPrimary: false
            });
            console.log('Additional image stored locally (fallback):', imageUrl);
          }
        }
        console.log('Additional images processed');
      }
    }
    
    // Parse dimensions if provided
    let dimensions = {};
    if (req.body.dimensions) {
      try {
        dimensions = typeof req.body.dimensions === 'string' 
          ? JSON.parse(req.body.dimensions) 
          : req.body.dimensions;
        console.log('Parsed dimensions:', dimensions);
      } catch (err) {
        console.error('Error parsing dimensions:', err);
      }
    }
    
    // Parse tags if provided
    const tags = typeof req.body.tags === 'string' 
      ? req.body.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      : Array.isArray(req.body.tags) ? req.body.tags : [];
    console.log('Parsed tags:', tags);
    
    // Create product with all fields
    const productData = {
      ...req.body,
      dimensions,
      tags,
      images: images.length > 0 ? images : undefined
    };
    
    console.log('Product data before processing:', productData);
    
    // Convert string booleans to actual booleans
    if (typeof productData.isFeatured === 'string') {
      productData.isFeatured = productData.isFeatured === 'true';
    }
    if (typeof productData.isTrending === 'string') {
      productData.isTrending = productData.isTrending === 'true';
    }
    
    // Convert price and stock to numbers
    if (productData.price) {
      productData.price = parseFloat(productData.price);
    }
    if (productData.stock) {
      productData.stock = parseInt(productData.stock, 10);
    }
    if (productData.weight) {
      productData.weight = parseFloat(productData.weight);
    }
    
    console.log('Final product data:', productData);
    
    // Ensure required fields are present
    if (!productData.name || !productData.price || !productData.category) {
      return res.status(400).json({
        success: false,
        message: 'Name, price, and category are required fields'
      });
    }
    
    // Check if product with same name already exists
    const existingProduct = await Product.findOne({ name: productData.name });
    if (existingProduct) {
      // Cleanup uploaded images if product already exists
      if (images.length > 0 && isCloudinaryConfigured()) {
        for (const image of images) {
          if (image.public_id && !image.public_id.startsWith('local_')) {
            await cloudinary.uploader.destroy(image.public_id);
          }
        }
      }
      return res.status(400).json({
        success: false,
        message: 'A product with this name already exists'
      });
    }
    
    const product = await Product.create(productData);
    console.log('Product created successfully:', product._id);
    
    // Cleanup uploaded files from the server ONLY if Cloudinary is configured
    if (isCloudinaryConfigured() && files) {
      for (const field in files) {
        const fileArray = Array.isArray(files[field]) ? files[field] : [files[field]];
        for (const file of fileArray) {
          if (file.path) {
            fs.unlink(file.path, (err) => {
              if (err) console.error(`Error deleting file ${file.path}:`, err);
            });
          }
        }
      }
    }
    
    res.status(201).json({
      success: true,
      data: product,
      message: images.length > 0 && images.some(img => img.public_id && img.public_id.startsWith('local_')) 
        ? 'Product created successfully using local storage (cloud service unavailable)'
        : 'Product created successfully'
    });
  } catch (err) {
    console.error('Error creating product:', err);
    
    // Cleanup any uploaded images if there was an error
    if (images && images.length > 0 && isCloudinaryConfigured()) {
      for (const image of images) {
        if (image.public_id && !image.public_id.startsWith('local_')) {
          try {
            await cloudinary.uploader.destroy(image.public_id);
          } catch (cleanupErr) {
            console.error('Error cleaning up image:', cleanupErr);
          }
        }
      }
    }
    
    res.status(400).json({
      success: false,
      message: err.message || 'Error creating product',
      error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
};

// @desc    Get all products with filtering, sorting and pagination
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
  try {
    // Parse pagination parameters
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;

    // Copy req.query
    const reqQuery = { ...req.query };
    
    // Fields to exclude from filtering
    const removeFields = ['select', 'sort', 'page', 'limit'];
    
    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);
    
    // Get rating filter if exists
    let minRating = null;
    if (req.query.rating && req.query.rating.gte) {
      minRating = parseFloat(req.query.rating.gte);
    } else if (req.query['rating[gte]']) {
      minRating = parseFloat(req.query['rating[gte]']);
    }
    
    // Handle search query separately if name is provided
    let queryObj = { ...reqQuery };
    
    // If name is provided in query, use regex for partial matching
    if (queryObj.name) {
      // Remove the name from queryObj to avoid conflict
      const searchTerm = queryObj.name;
      delete queryObj.name;
      
      // Add regex search for case-insensitive partial matching
      queryObj.name = { $regex: searchTerm, $options: 'i' };
    }
    
    // Convert remaining query parameters to string for operator processing
    let queryStr = JSON.stringify(queryObj);
    
    // Create operators ($gt, $gte, etc) for other filters
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);
    
    // Parse the query string back to an object
    queryObj = JSON.parse(queryStr);
    
    // Handle sort
    let sort = {};
    if (req.query.sort) {
      const sortFields = req.query.sort.split(',');
      sort = sortFields.reduce((acc, field) => {
        const sortOrder = field.startsWith('-') ? -1 : 1;
        const fieldName = field.replace(/^-/, '');
        acc[fieldName] = sortOrder;
        return acc;
      }, {});
    } else {
      sort = { createdAt: -1 }; // Default sort
    }

    // If we have a rating filter, we'll use aggregation
    if (minRating !== null) {
      // Ensure minRating is a number
      const minRatingNum = parseFloat(minRating);
      console.log('Applying rating filter with minRating:', minRating, 'parsed:', minRatingNum);
      
      try {
        // First, get all products that match the base query
        const baseQuery = { ...queryObj };
        // Remove the rating from the base query as we'll handle it separately
        delete baseQuery.rating;
        
        // Get products with their average ratings in a single aggregation
        const aggregationPipeline = [
          // Match products based on other filters
          { $match: baseQuery },
          // Lookup reviews for these products
          {
            $lookup: {
              from: 'reviews',
              localField: '_id',
              foreignField: 'product',
              as: 'reviews'
            }
          },
          // Calculate average rating and review count
          {
            $addFields: {
              reviews: {
                $ifNull: ['$reviews', []]
              },
              numReviews: { $size: '$reviews' },
              averageRating: {
                $let: {
                  vars: {
                    avg: { $avg: '$reviews.rating' },
                    count: { $size: '$reviews' }
                  },
                  in: {
                    $cond: [
                      { $gte: ['$$count', 1] },
                      { 
                        // Round to nearest 0.5 to match star ratings
                        $divide: [
                          { $round: { $multiply: ['$$avg', 2] } },
                          2
                        ]
                      },
                      null
                    ]
                  }
                }
              }
            }
          },
          // Filter out products with no reviews or null average rating
          {
            $match: {
              $and: [
                { numReviews: { $gt: 0 } },
                { averageRating: { $ne: null } }
              ]
            }
          },
          // Filter by rating using ranges that include fractional ratings
          {
            $match: {
              $expr: {
                $switch: {
                  branches: [
                    // For 5 stars, include 4.5 and above
                    {
                      case: { $eq: [minRatingNum, 5] },
                      then: { $gte: ['$averageRating', 4.5] }
                    },
                    // For 4 stars, include 3.5 to 4.49
                    {
                      case: { $eq: [minRatingNum, 4] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 3.5] },
                          { $lt: ['$averageRating', 4.5] }
                        ]
                      }
                    },
                    // For 3 stars, include 2.5 to 3.49
                    {
                      case: { $eq: [minRatingNum, 3] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 2.5] },
                          { $lt: ['$averageRating', 3.5] }
                        ]
                      }
                    },
                    // For 2 stars, include 1.5 to 2.49
                    {
                      case: { $eq: [minRatingNum, 2] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 1.5] },
                          { $lt: ['$averageRating', 2.5] }
                        ]
                      }
                    },
                    // For 1 star, include 0.5 to 1.49
                    {
                      case: { $eq: [minRatingNum, 1] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 0.5] },
                          { $lt: ['$averageRating', 1.5] }
                        ]
                      }
                    }
                  ],
                  default: { $gte: ['$averageRating', minRatingNum] }
                }
              }
            }
          },
          // Lookup category details
          {
            $lookup: {
              from: 'categories',
              localField: 'category',
              foreignField: '_id',
              as: 'category'
            }
          },
          { $unwind: '$category' },
          // Project only needed fields
          {
            $project: {
              reviews: 0,
              __v: 0,
              'category.__v': 0
            }
          },
          // Apply sorting
          { $sort: sort },
          // Apply pagination
          { $skip: (page - 1) * limit },
          { $limit: limit }
        ];

        // Get total count for pagination (using a separate aggregation for better performance)
        const countPipeline = [
          { $match: baseQuery },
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
              reviews: {
                $ifNull: ['$reviews', []]
              },
              numReviews: { $size: '$reviews' },
              averageRating: {
                $let: {
                  vars: {
                    avg: { $avg: '$reviews.rating' },
                    count: { $size: '$reviews' }
                  },
                  in: {
                    $cond: [
                      { $gte: ['$$count', 1] },
                      { 
                        $divide: [
                          { $round: { $multiply: ['$$avg', 2] } },
                          2
                        ]
                      },
                      null
                    ]
                  }
                }
              }
            }
          },
          // Filter out products with no reviews or null average rating
          {
            $match: {
              $and: [
                { numReviews: { $gt: 0 } },
                { averageRating: { $ne: null } }
              ]
            }
          },
          // Filter by rating using ranges that include fractional ratings
          {
            $match: {
              $expr: {
                $switch: {
                  branches: [
                    // For 5 stars, include 4.5 and above
                    {
                      case: { $eq: [minRatingNum, 5] },
                      then: { $gte: ['$averageRating', 4.5] }
                    },
                    // For 4 stars, include 3.5 to 4.49
                    {
                      case: { $eq: [minRatingNum, 4] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 3.5] },
                          { $lt: ['$averageRating', 4.5] }
                        ]
                      }
                    },
                    // For 3 stars, include 2.5 to 3.49
                    {
                      case: { $eq: [minRatingNum, 3] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 2.5] },
                          { $lt: ['$averageRating', 3.5] }
                        ]
                      }
                    },
                    // For 2 stars, include 1.5 to 2.49
                    {
                      case: { $eq: [minRatingNum, 2] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 1.5] },
                          { $lt: ['$averageRating', 2.5] }
                        ]
                      }
                    },
                    // For 1 star, include 0.5 to 1.49
                    {
                      case: { $eq: [minRatingNum, 1] },
                      then: { 
                        $and: [
                          { $gte: ['$averageRating', 0.5] },
                          { $lt: ['$averageRating', 1.5] }
                        ]
                      }
                    }
                  ],
                  default: { $gte: ['$averageRating', minRatingNum] }
                }
              }
            }
          },
          { $count: 'total' }
        ];

        // Execute both aggregations in parallel
        const [products, countResult] = await Promise.all([
          Product.aggregate(aggregationPipeline),
          Product.aggregate(countPipeline)
        ]);

        const total = countResult.length > 0 ? countResult[0].total : 0;

        // Only send response if headers haven't been sent yet
        if (!res.headersSent) {
          return res.status(200).json({
            success: true,
            count: products.length,
            pagination: {
              total,
              page,
              pages: Math.ceil(total / limit)
            },
            data: products
          });
        }
      } catch (error) {
        console.error('Error filtering products by rating:', error);
        if (!res.headersSent) {
          return res.status(500).json({
            success: false,
            message: 'Error filtering products by rating',
            error: error.message
          });
        }
      }
    }
    
    // If no rating filter, use the regular find query
    let query = Product.find(queryObj).populate('category', 'name');
    
    // Select Fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }
    
    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Product.countDocuments(queryObj);

    query = query.skip(startIndex).limit(limit);
    
    // Execute query and get products with their average ratings
    let products = await query.lean();
    
    // Add average rating to each product
    products = await Promise.all(products.map(async (product) => {
      // Get average rating for the product
      const result = await mongoose.model('Review').aggregate([
        { $match: { product: product._id } },
        { $group: { _id: null, averageRating: { $avg: '$rating' }, reviewCount: { $sum: 1 } } }
      ]);
      
      // Add the average rating and review count to the product
      if (result.length > 0) {
        product.ratings = result[0].averageRating.toFixed(1);
        product.numReviews = result[0].reviewCount;
      } else {
        product.ratings = 0;
        product.numReviews = 0;
      }
      
      return product;
    }));
    
    // Pagination result
    const pagination = {};
    
    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }
    
    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }
    
    res.status(200).json({
      success: true,
      count: products.length,
      pagination,
      data: products
    });
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false,
      message: 'Server Error',
      error: err.message 
    });
  }
};

exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  let product;
  const files = req.files;
  let images = [];
  let uploadedImages = [];
  
  try {
    // Find the existing product
    product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Start with existing images
    images = [...(product.images || [])];
    
    const cloudinaryConfigured = isCloudinaryConfigured();

    // Handle main image upload if provided
    if (files?.image) {
      // Delete old main image if exists (Cloudinary only)
      const oldMainImage = images.find(img => img.isPrimary);
      if (cloudinaryConfigured && oldMainImage?.public_id && !oldMainImage.public_id.startsWith('local_')) {
        await cloudinary.uploader.destroy(oldMainImage.public_id);
      }

      if (!cloudinaryConfigured) {
        // Local storage
        const imagePath = files.image[0].path;
        const imageUrl = `http://localhost:5000/${imagePath.replace(/\\/g, '/')}`;
        const newMainImage = {
          url: imageUrl,
          public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          isPrimary: true
        };
        // Replace or add the main image
        const mainImageIndex = images.findIndex(img => img.isPrimary);
        if (mainImageIndex >= 0) {
          images[mainImageIndex] = newMainImage;
        } else {
          images.unshift(newMainImage);
        }
      } else {
        // Try Cloudinary, fallback to local storage
        try {
          const result = await cloudinary.uploader.upload(files.image[0].path, {
            folder: 'products',
            width: 800,
            height: 800,
            crop: 'limit'
          });
          const newMainImage = {
            url: result.secure_url,
            public_id: result.public_id,
            isPrimary: true
          };
          uploadedImages.push(newMainImage);
          const mainImageIndex = images.findIndex(img => img.isPrimary);
          if (mainImageIndex >= 0) {
            images[mainImageIndex] = newMainImage;
          } else {
            images.unshift(newMainImage);
          }
        } catch (cloudinaryError) {
          console.error('Cloudinary upload failed, falling back to local storage:', cloudinaryError.message);
          const imagePath = files.image[0].path;
          const imageUrl = `http://localhost:5000/${imagePath.replace(/\\/g, '/')}`;
          const newMainImage = {
            url: imageUrl,
            public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            isPrimary: true
          };
          const mainImageIndex = images.findIndex(img => img.isPrimary);
          if (mainImageIndex >= 0) {
            images[mainImageIndex] = newMainImage;
          } else {
            images.unshift(newMainImage);
          }
        }
      }
    }
    
    // Handle additional images if provided
    if (files?.images && files.images.length > 0) {
      for (const file of files.images) {
        if (!cloudinaryConfigured) {
          // Local storage
          const imagePath = file.path;
          const imageUrl = `http://localhost:5000/${imagePath.replace(/\\/g, '/')}`;
          const newImage = {
            url: imageUrl,
            public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            isPrimary: false
          };
          images.push(newImage);
        } else {
          // Try Cloudinary, fallback to local storage
          try {
            const result = await cloudinary.uploader.upload(file.path, {
              folder: 'products',
              width: 800,
              height: 800,
              crop: 'limit'
            });
            const newImage = {
              url: result.secure_url,
              public_id: result.public_id,
              isPrimary: false
            };
            images.push(newImage);
            uploadedImages.push(newImage);
          } catch (cloudinaryError) {
            console.error('Cloudinary upload failed for additional image, falling back to local storage:', cloudinaryError.message);
            const imagePath = file.path;
            const imageUrl = `http://localhost:5000/${imagePath.replace(/\\/g, '/')}`;
            const newImage = {
              url: imageUrl,
              public_id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              isPrimary: false
            };
            images.push(newImage);
          }
        }
      }
    }
    
    // Process dimensions if provided
    let dimensions = { ...(product.dimensions || {}) };
    if (req.body.dimensions) {
      try {
        const newDimensions = typeof req.body.dimensions === 'string' 
          ? JSON.parse(req.body.dimensions)
          : req.body.dimensions;
        dimensions = { ...dimensions, ...newDimensions };
      } catch (err) {
        console.error('Error parsing dimensions:', err);
        // Don't fail the request, just keep existing dimensions
      }
    }
    
    // Process tags if provided
    let tags = [...(product.tags || [])];
    if (req.body.tags !== undefined) {
      tags = typeof req.body.tags === 'string' 
        ? req.body.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
        : Array.isArray(req.body.tags) ? req.body.tags : [];
    }
    
    // Prepare update data
    const updateData = { ...req.body };
    
    // Only update images if we have new ones or explicit empty array
    if (files?.image || files?.images || req.body.images === '[]') {
      updateData.images = images;
    }
    
    // Update other fields
    if (Object.keys(dimensions).length > 0) {
      updateData.dimensions = dimensions;
    }
    
    if (tags.length > 0 || req.body.tags === '') {
      updateData.tags = tags;
    }
    
    // Convert string booleans to actual booleans
    if (typeof updateData.isFeatured === 'string') {
      updateData.isFeatured = updateData.isFeatured === 'true';
    }
    if (typeof updateData.isTrending === 'string') {
      updateData.isTrending = updateData.isTrending === 'true';
    }
    
    // Convert numeric fields
    if (updateData.price) updateData.price = parseFloat(updateData.price);
    if (updateData.stock) updateData.stock = parseInt(updateData.stock, 10);
    if (updateData.weight) updateData.weight = parseFloat(updateData.weight);
    
    // Check for existing product with the same name (if name is being updated)
    if (updateData.name && updateData.name !== product.name) {
      const existingProduct = await Product.findOne({ name: updateData.name });
      if (existingProduct) {
        return res.status(400).json({
          success: false,
          message: 'A product with this name already exists'
        });
      }
    }
    
    // Update the product
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    // Cleanup uploaded files from the server ONLY if Cloudinary is configured
    if (cloudinaryConfigured && files) {
      for (const field in files) {
        const fileArray = Array.isArray(files[field]) ? files[field] : [files[field]];
        for (const file of fileArray) {
          if (file.path) {
            fs.unlink(file.path, (err) => {
              if (err) console.error(`Error deleting file ${file.path}:`, err);
            });
          }
        }
      }
    }
    
    res.json({
      success: true,
      data: updatedProduct
    });
  } catch (err) {
    console.error('Error updating product:', err);
    
    // Cleanup any uploaded images if there was an error
    if (uploadedImages.length > 0 && isCloudinaryConfigured()) {
      for (const image of uploadedImages) {
        if (image.public_id && !image.public_id.startsWith('local_')) {
          try {
            await cloudinary.uploader.destroy(image.public_id);
          } catch (cleanupErr) {
            console.error('Error cleaning up image:', cleanupErr);
          }
        }
      }
    }
    
    res.status(400).json({
      success: false,
      message: err.message || 'Error updating product',
      error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
};

exports.deleteProduct = async (req, res) => {
  let product;
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    // Find the product with a read concern to ensure we have the latest data
    product = await Product.findById(req.params.id).session(session);
    
    if (!product) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    // Delete all associated images from Cloudinary
    if (product.images && product.images.length > 0 && isCloudinaryConfigured()) {
      const deletePromises = product.images.map(async (image) => {
        if (image.public_id && !image.public_id.startsWith('local_')) {
          try {
            await cloudinary.uploader.destroy(image.public_id);
          } catch (err) {
            console.error(`Error deleting image ${image.public_id}:`, err);
            // Don't fail the entire operation if one image fails to delete
          }
        }
      });
      
      // Wait for all image deletions to complete
      await Promise.all(deletePromises);
    }
    
    // Delete the product from the database
    await Product.findByIdAndDelete(req.params.id).session(session);
    
    // Commit the transaction
    await session.commitTransaction();
    session.endSession();
    
    res.json({
      success: true,
      message: 'Product deleted successfully',
      data: { id: req.params.id }
    });
    
  } catch (err) {
    console.error('Error in deleteProduct:', err);
    
    // Abort the transaction in case of any error
    if (session && session.inTransaction()) {
      await session.abortTransaction();
    }
    
    // End session in case of error
    if (session) {
      await session.endSession();
    }
    
    // Handle specific error types
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'An error occurred while deleting the product',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// @desc    Get product reviews
// @route   GET /api/products/:id/reviews
// @access  Public
exports.getProductReviews = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('reviews.user', 'name')
      .select('reviews');
      
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product.reviews);
  } catch (err) {
    res.status(500).json({ 
      success: false,
      message: 'Error fetching product reviews',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// @desc    Add a product review
// @route   POST /api/products/:id/reviews
// @access  Private
exports.addProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    
    // Validate rating
    if (!rating || isNaN(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide a valid rating between 1 and 5'
      });
    }
    
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ 
        success: false,
        message: 'Product not found' 
      });
    }

    // Check if user already reviewed
    const alreadyReviewed = product.reviews.some(
      review => review.user.toString() === req.user._id.toString()
    );
    
    if (alreadyReviewed) {
      return res.status(400).json({ 
        success: false,
        message: 'Product already reviewed by this user' 
      });
    }

    const review = {
      user: req.user._id,
      rating: Number(rating),
      comment: comment || '',
      createdAt: new Date()
    };
    
    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    
    // Calculate average rating
    product.ratings = product.reviews.reduce(
      (acc, item) => item.rating + acc, 0
    ) / product.reviews.length;
    
    await product.save();
    
    // Populate user info in the response
    await product.populate('reviews.user', 'name email');
    const newReview = product.reviews[product.reviews.length - 1];
    
    res.status(201).json({
      success: true,
      data: newReview
    });
    
  } catch (err) {
    console.error('Error adding review:', err);
    res.status(400).json({ 
      success: false,
      message: 'Error adding review',
      error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};