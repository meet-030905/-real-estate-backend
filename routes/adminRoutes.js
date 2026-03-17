const express = require('express');
const {
    getPendingProperties,
    approveProperty,
    rejectProperty,
    getAllUsers,
    deleteUser,
    getAllPropertiesAdmin,
    updateProperty,
    deleteProperty,
    createProperty,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes are admin-only
router.use(protect, authorize('admin'));

// Property management
router.get('/properties', getAllPropertiesAdmin);
router.post('/properties', createProperty);
router.get('/properties/pending', getPendingProperties);
router.put('/properties/:id/verify', approveProperty);
router.put('/properties/:id/reject', rejectProperty);
router.put('/properties/:id', updateProperty);
router.delete('/properties/:id', deleteProperty);

// User management
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);

module.exports = router;
