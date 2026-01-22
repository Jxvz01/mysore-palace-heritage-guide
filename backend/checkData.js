import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Place from './models/Place.js';
import Content from './models/Content.js';
import Analytics from './models/Analytics.js';
import CrowdData from './models/CrowdData.js';

dotenv.config();

const checkDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mysore-palace');
        console.log('✅ Connected to MongoDB\n');

        // Check Places
        const places = await Place.find({});
        console.log(`📍 PLACES (${places.length} total):`);
        places.forEach((place, index) => {
            console.log(`  ${index + 1}. ${place.name}`);
            console.log(`     - Description: ${place.description.substring(0, 50)}...`);
            console.log(`     - Photos: ${place.photos?.length || 0}`);
            console.log(`     - Active: ${place.isActive}`);
            console.log(`     - Created: ${place.createdAt}`);
        });

        // Check Content
        console.log(`\n📝 CONTENT (${await Content.countDocuments()} total):`);
        const content = await Content.find({}).populate('placeId', 'name');
        content.forEach((c, index) => {
            console.log(`  ${index + 1}. ${c.placeId?.name || 'Unknown Place'} - ${c.style}`);
            console.log(`     - Title: ${c.title}`);
            console.log(`     - Text: ${c.text.substring(0, 50)}...`);
        });

        // Check Analytics
        const analytics = await Analytics.find({});
        console.log(`\n📊 ANALYTICS (${analytics.length} total scans):`);
        const scansByPlace = {};
        analytics.forEach(a => {
            const placeId = a.placeId.toString();
            scansByPlace[placeId] = (scansByPlace[placeId] || 0) + 1;
        });
        console.log('  Scans by place:', scansByPlace);

        // Check Crowd Data
        const crowdData = await CrowdData.find({}).sort({ timestamp: -1 }).limit(5);
        console.log(`\n👥 CROWD DATA (${await CrowdData.countDocuments()} total entries, showing latest 5):`);
        crowdData.forEach((cd, index) => {
            console.log(`  ${index + 1}. ${cd.location} - ${cd.crowdLevel} (${cd.count} people) at ${cd.timestamp}`);
        });

        await mongoose.connection.close();
        console.log('\n✅ Database check complete');
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

checkDatabase();
