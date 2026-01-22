import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Place from '../models/Place.js';

dotenv.config();

const getPlaceIds = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        const places = await Place.find({});
        console.log('\n📍 Available Places:');
        console.log('==================');
        places.forEach((place, index) => {
            console.log(`\n${index + 1}. ${place.name}`);
            console.log(`   ID: ${place._id}`);
            console.log(`   URL: http://localhost:3000/place/${place._id}`);
        });

        if (places.length > 0) {
            console.log('\n\n✨ Try visiting any of these URLs in your browser!');
            console.log(`\n🔗 First place: http://localhost:3000/place/${places[0]._id}`);
        }

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

getPlaceIds();
