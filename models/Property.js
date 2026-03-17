const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a property title'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
    },
    price: {
        type: Number,
        required: [true, 'Please provide a price'],
    },
    location: {
        address: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        state: {
            type: String,
            required: true,
        },
        pincode: {
            type: String,
            required: true,
        },
    },
    propertyType: {
        type: String,
        enum: ['buy', 'sell', 'rent'],
        required: [true, 'Please specify property type (buy/sell/rent)'],
    },
    category: {
        type: String,
        enum: ['apartment', 'house', 'villa', 'plot', 'commercial'],
        default: 'apartment',
    },
    bedrooms: {
        type: Number,
        default: 1,
    },
    bathrooms: {
        type: Number,
        default: 1,
    },
    area: {
        type: Number,
        required: [true, 'Please provide area in sq.ft'],
    },
    amenities: {
        type: [String],
        default: [],
    },
    images: {
        type: [String],
        default: [],
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    broker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    verificationDate: {
        type: Date,
    },
    rejectionReason: {
        type: String,
    },
}, {
    timestamps: true,
});

// Index for faster queries
propertySchema.index({ status: 1, propertyType: 1 });
propertySchema.index({ broker: 1 });

module.exports = mongoose.model('Property', propertySchema);
