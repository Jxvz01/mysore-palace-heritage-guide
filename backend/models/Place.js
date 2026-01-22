import mongoose from 'mongoose';

const placeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String,
        default: ''
    },
    // Multiple photos for the place
    photos: [{
        url: String,
        caption: String,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    // Coordinates for indoor map positioning
    coordinates: {
        x: {
            type: Number,
            required: true,
            default: 0
        },
        y: {
            type: Number,
            required: true,
            default: 0
        }
    },
    // Peak hours data for crowd insights
    peakHours: {
        weekday: {
            type: [Number], // Array of hours (0-23)
            default: [10, 11, 14, 15, 16]
        },
        weekend: {
            type: [Number],
            default: [10, 11, 12, 13, 14, 15, 16, 17]
        }
    },
    // Nearby places for navigation
    nearbyPlaces: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Place'
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamp on save
placeSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

const Place = mongoose.model('Place', placeSchema);

export default Place;
