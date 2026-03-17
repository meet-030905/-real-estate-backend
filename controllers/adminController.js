const Property = require('../models/Property');
const User = require('../models/User');

// @desc    Get all pending properties
// @route   GET /api/admin/properties/pending
// @access  Private (Admin only)
exports.getPendingProperties = async (req, res) => {
    try {
        const properties = await Property.find({ status: 'pending' })
            .populate('broker', 'name email phone')
            .sort('-createdAt');

        res.status(200).json({
            success: true,
            count: properties.length,
            data: properties,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Approve property
// @route   PUT /api/admin/properties/:id/verify
// @access  Private (Admin only)
exports.approveProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                success: false,
                message: 'Property not found',
            });
        }

        property.status = 'approved';
        property.verifiedBy = req.user._id;
        property.verificationDate = Date.now();
        property.rejectionReason = undefined;

        await property.save();

        res.status(200).json({
            success: true,
            message: 'Property approved successfully',
            data: property,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Reject property
// @route   PUT /api/admin/properties/:id/reject
// @access  Private (Admin only)
exports.rejectProperty = async (req, res) => {
    try {
        const { reason } = req.body;

        if (!reason) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a rejection reason',
            });
        }

        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                success: false,
                message: 'Property not found',
            });
        }

        property.status = 'rejected';
        property.verifiedBy = req.user._id;
        property.verificationDate = Date.now();
        property.rejectionReason = reason;

        await property.save();

        res.status(200).json({
            success: true,
            message: 'Property rejected',
            data: property,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Create property as admin
// @route   POST /api/admin/properties
// @access  Private (Admin only)
exports.createProperty = async (req, res) => {
    try {
        // Admin can create property
        // If broker is provided in request, use it; otherwise use admin as broker
        if (!req.body.broker) {
            req.body.broker = req.user._id;
        }

        // Admin-created properties are auto-approved
        req.body.status = 'approved';
        req.body.verifiedBy = req.user._id;
        req.body.verificationDate = Date.now();

        const property = await Property.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Property created and approved successfully',
            data: property,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin only)
exports.getAllUsers = async (req, res) => {
    try {
        const { role } = req.query;

        let query = {};
        if (role) query.role = role;

        const users = await User.find(query).select('-password');

        res.status(200).json({
            success: true,
            count: users.length,
            data: users,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin only)
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }

        // Prevent admin from deleting themselves
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot delete your own account',
            });
        }

        await user.deleteOne();

        res.status(200).json({
            success: true,
            message: 'User deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Get all properties (including pending/rejected)
// @route   GET /api/admin/properties
// @access  Private (Admin only)
exports.getAllPropertiesAdmin = async (req, res) => {
    try {
        const { status } = req.query;

        let query = {};
        if (status) query.status = status;

        const properties = await Property.find(query)
            .populate('broker', 'name email phone')
            .populate('verifiedBy', 'name email')
            .sort('-createdAt');

        res.status(200).json({
            success: true,
            count: properties.length,
            data: properties,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Update property (Admin - no ownership check)
// @route   PUT /api/admin/properties/:id
// @access  Private (Admin only)
exports.updateProperty = async (req, res) => {
    try {
        let property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                success: false,
                message: 'Property not found',
            });
        }

        // Admin can update any property - no ownership check
        property = await Property.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            success: true,
            message: 'Property updated successfully by admin',
            data: property,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Delete property (Admin - no ownership check)
// @route   DELETE /api/admin/properties/:id
// @access  Private (Admin only)
exports.deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                success: false,
                message: 'Property not found',
            });
        }

        // Admin can delete any property - no ownership check
        await property.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Property deleted successfully by admin',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

