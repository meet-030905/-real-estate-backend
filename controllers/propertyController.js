const Property = require('../models/Property');

// @desc    Get all approved properties
// @route   GET /api/properties
// @access  Public
exports.getAllProperties = async (req, res) => {
    try {
        const { propertyType, city, minPrice, maxPrice, category, bedrooms } = req.query;

        // Build query
        let query = { status: 'approved' };

        if (propertyType) query.propertyType = propertyType;
        if (city) query['location.city'] = new RegExp(city, 'i');
        if (category) query.category = category;

        // Handle bedrooms filter
        if (bedrooms) {
            if (bedrooms === '4') {
                // 4+ bedrooms
                query.bedrooms = { $gte: 4 };
            } else {
                query.bedrooms = Number(bedrooms);
            }
        }

        // Handle price range
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        const properties = await Property.find(query)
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

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
exports.getProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id)
            .populate('broker', 'name email phone');

        if (!property) {
            return res.status(404).json({
                success: false,
                message: 'Property not found',
            });
        }

        res.status(200).json({
            success: true,
            data: property,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Create new property
// @route   POST /api/properties
// @access  Private (Broker only)
exports.createProperty = async (req, res) => {
    try {
        // Add broker ID from logged-in user
        req.body.broker = req.user._id;

        const property = await Property.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Property created successfully. Awaiting admin approval.',
            data: property,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (Broker - own properties only)
exports.updateProperty = async (req, res) => {
    try {
        let property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                success: false,
                message: 'Property not found',
            });
        }

        // Check if user is the property owner
        if (property.broker.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'You can only update your own properties',
            });
        }

        property = await Property.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            success: true,
            message: 'Property updated successfully',
            data: property,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (Broker - own properties only)
exports.deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                success: false,
                message: 'Property not found',
            });
        }

        // Check if user is the property owner
        if (property.broker.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'You can only delete your own properties',
            });
        }

        await property.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Property deleted successfully',
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// @desc    Get broker's own properties
// @route   GET /api/properties/broker/my-properties
// @access  Private (Broker only)
exports.getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({ broker: req.user._id })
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
