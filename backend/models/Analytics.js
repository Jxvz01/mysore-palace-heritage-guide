import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
    placeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Place',
        required: true
    },
    contentStyle: {
        type: String,
        enum: ['short', 'casual', 'descriptive', 'story'],
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now,
        required: true
    },
    // Day of week (0 = Sunday, 6 = Saturday)
    dayOfWeek: {
        type: Number,
        min: 0,
        max: 6
    },
    // Hour of day (0-23)
    hourOfDay: {
        type: Number,
        min: 0,
        max: 23
    },
    // Optional device info
    deviceType: {
        type: String,
        enum: ['mobile', 'tablet', 'desktop', 'unknown'],
        default: 'unknown'
    },
    userAgent: {
        type: String,
        default: ''
    }
});

// Indexes for efficient querying
analyticsSchema.index({ placeId: 1, timestamp: -1 });
analyticsSchema.index({ timestamp: -1 });
analyticsSchema.index({ dayOfWeek: 1, hourOfDay: 1 });

// Pre-save hook to extract day and hour
analyticsSchema.pre('save', function (next) {
    if (this.timestamp) {
        this.dayOfWeek = this.timestamp.getDay();
        this.hourOfDay = this.timestamp.getHours();
    }
    next();
});

const Analytics = mongoose.model('Analytics', analyticsSchema);

export default Analytics;
