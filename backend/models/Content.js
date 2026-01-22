import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
    placeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Place',
        required: true
    },
    style: {
        type: String,
        enum: ['short', 'casual', 'descriptive', 'story'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: true
    },
    // Optional audio guide URL
    audioUrl: {
        type: String,
        default: ''
    },
    // Estimated reading time in seconds
    readingTime: {
        type: Number,
        default: 60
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

// Compound index to ensure one content per style per place
contentSchema.index({ placeId: 1, style: 1 }, { unique: true });

// Update timestamp on save
contentSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

const Content = mongoose.model('Content', contentSchema);

export default Content;
