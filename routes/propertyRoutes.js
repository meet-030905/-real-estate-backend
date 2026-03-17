const express = require('express');
const {
    getAllProperties,
    getProperty,
    createProperty,
    updateProperty,
    deleteProperty,
    getMyProperties,
} = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getAllProperties);
router.get('/:id', getProperty);

// Broker routes
router.post('/', protect, authorize('broker'), createProperty);
router.put('/:id', protect, authorize('broker'), updateProperty);
router.delete('/:id', protect, authorize('broker'), deleteProperty);
router.get('/broker/my-properties', protect, authorize('broker'), getMyProperties);

module.exports = router;
