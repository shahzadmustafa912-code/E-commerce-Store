const express = require('express');
const router = express.Router();
const { adminLogin } = require('../controllers/adminController');
const { getReports, getInsights } = require('../controllers/analyticsController');

router.post('/login', adminLogin);

// Analytics routes
router.get('/reports', getReports);
router.get('/insights', getInsights);

module.exports = router;