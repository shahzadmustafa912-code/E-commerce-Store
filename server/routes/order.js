const express = require('express');
const {
  createOrder,
  getOrders,
  getUserOrders,
  getOrder,
  updateOrderStatus,
  deleteOrder,
  confirmDelivery,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, admin, getOrders);
router.get('/myorders', protect, getUserOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/status', protect, admin, updateOrderStatus);
router.delete('/:id', protect, admin, deleteOrder);

// Client confirms delivery
router.patch('/:id/confirm-delivery', protect, confirmDelivery);

module.exports = router; 