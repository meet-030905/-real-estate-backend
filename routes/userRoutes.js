const express = require('express');
const { getProfile, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Protected routes - any authenticated user
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);

module.exports = router;
