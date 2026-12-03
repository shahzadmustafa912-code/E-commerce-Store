const express = require('express');
const { 
  updateProfile, 
  getUsers,
  getUserById,
  updateUser,
  deleteUser 
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');
const { upload, handleUploadErrors } = require('../middleware/upload');

const router = express.Router();

// Public routes

// Protected routes (require authentication)
router.use(protect);

// Update user profile (with avatar upload)
router.put('/profile', upload.single('avatar'), handleUploadErrors, updateProfile);

// Admin routes
router.use(admin);

// Get all users (admin only)
router.get('/', getUsers);

// Get single user by ID (admin only)
router.get('/:id', getUserById);

// Update user (admin only)
router.put('/:id', updateUser);

// Delete user (admin only)
router.delete('/:id', deleteUser);

module.exports = router;