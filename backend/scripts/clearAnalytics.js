import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Analytics from '../models/Analytics.js';

dotenv.config();

const clearAnalytics = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Delete all analytics data
        const result = await Analytics.deleteMany({});

        console.log('\n✅ Analytics data cleared successfully!');
        console.log(`📊 Deleted ${result.deletedCount} analytics entries`);
        console.log('\n🎯 Your analytics dashboard will now start from zero.');
        console.log('📈 New data will appear when visitors scan QR codes.\n');

        process.exit(0);
    } catch (error) {
        console.error('Error clearing analytics:', error);
        process.exit(1);
    }
};

clearAnalytics();
