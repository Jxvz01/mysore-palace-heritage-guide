import mongoose from 'mongoose';

const crowdDataSchema = new mongoose.Schema({
    locationId: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    locationName: {
        type: String,
        required: true,
        trim: true
    },
    entry: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    exit: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    currentCrowd: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    }
}, {
    timestamps: true
});

// Compound index for efficient querying
crowdDataSchema.index({ locationId: 1, timestamp: -1 });

const CrowdData = mongoose.model('CrowdData', crowdDataSchema);

export default CrowdData;
