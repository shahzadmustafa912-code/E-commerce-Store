const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  getProductReviews,
  addProductReview,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join('uploads', 'products');
    // Create uploads folder if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname).toLowerCase();
    const filename = file.fieldname + '-' + uniqueSuffix + ext;
    cb(null, filename);
  }
});

// File filter for images only
const fileFilter = (req, file, cb) => {
  const filetypes = /jpe?g|png|webp|gif/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);
  
  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only images (jpg, jpeg, png, webp, gif) are allowed!'));
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { 
    fileSize: 10 * 1024 * 1024, // 10MB limit per file (increased from 5MB)
    files: 11, // 1 main image + 10 additional images
    fieldSize: 10 * 1024 * 1024 // 10MB limit for text fields
  }
});

// Handle multiple file uploads
const cpUpload = (req, res, next) => {
  console.log('=== MULTER UPLOAD DEBUG ===');
  console.log('Request headers:', req.headers);
  console.log('Request body before multer:', req.body);
  
  const uploadHandler = upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'images', maxCount: 10 }
  ]);
  
  uploadHandler(req, res, (err) => {
    console.log('Multer processing complete');
    console.log('Request files after multer:', req.files);
    console.log('Request body after multer:', req.body);
    
    if (err) {
      console.error('Multer error:', err);
      // Clean up any uploaded files if there was an error
      if (req.files) {
        for (const field in req.files) {
          const files = Array.isArray(req.files[field]) ? req.files[field] : [req.files[field]];
          files.forEach(file => {
            if (file.path) {
              fs.unlink(file.path, (unlinkErr) => {
                if (unlinkErr) console.error('Error cleaning up file:', unlinkErr);
              });
            }
          });
        }
      }
      
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'File too large. Maximum size is 10MB per file.'
        });
      } else if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({
          success: false,
          message: 'Too many files. Maximum 11 images (1 main + 10 additional) allowed.'
        });
      } else if (err.code === 'LIMIT_FIELD_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'Field too large. Maximum field size is 10MB.'
        });
      } else if (err.message) {
        return res.status(400).json({
          success: false,
          message: err.message
        });
      }
      
      return res.status(400).json({
        success: false,
        message: 'Error uploading files: ' + (err.message || 'Unknown error')
      });
    }
    next();
  });
};

// Apply file upload middleware to create and update routes
router.post('/', protect, admin, cpUpload, createProduct);
router.put('/:id', protect, admin, cpUpload, updateProduct);

// Other routes
router.get('/', getProducts);
router.get('/:id', getProduct);
router.delete('/:id', protect, admin, deleteProduct);

// Product reviews
router.get('/:id/reviews', getProductReviews);
router.post('/:id/reviews', protect, addProductReview);

module.exports = router;