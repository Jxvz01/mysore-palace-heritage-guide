import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Place from '../models/Place.js';
import Content from '../models/Content.js';
import Analytics from '../models/Analytics.js';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

const seedDatabase = async () => {
    try {
        await connectDB();

        console.log('Clearing existing data...');
        await User.deleteMany({});
        await Place.deleteMany({});
        await Content.deleteMany({});
        await Analytics.deleteMany({});

        console.log('Creating admin user...');
        const admin = await User.create({
            email: 'admin@mysorepalace.com',
            password: 'admin123',
            role: 'admin'
        });
        console.log('Admin created:', admin.email);

        console.log('Creating places...');
        const places = await Place.create([
            {
                name: 'Durbar Hall',
                description: 'The magnificent Durbar Hall is the ceremonial meeting hall of the royal court.',
                imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
                coordinates: { x: 250, y: 200 },
                peakHours: {
                    weekday: [10, 11, 14, 15, 16],
                    weekend: [10, 11, 12, 13, 14, 15, 16]
                }
            },
            {
                name: 'Kalyana Mantapa',
                description: 'The Royal Wedding Hall featuring stunning stained glass ceiling and ornate pillars.',
                imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800',
                coordinates: { x: 400, y: 250 },
                peakHours: {
                    weekday: [11, 12, 15, 16],
                    weekend: [10, 11, 12, 13, 14, 15, 16, 17]
                }
            },
            {
                name: 'Amba Vilas Palace',
                description: 'The main palace building showcasing Indo-Saracenic architecture at its finest.',
                imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
                coordinates: { x: 300, y: 300 },
                peakHours: {
                    weekday: [10, 11, 12, 14, 15, 16],
                    weekend: [9, 10, 11, 12, 13, 14, 15, 16, 17]
                }
            }
        ]);

        places[0].nearbyPlaces = [places[1]._id, places[2]._id];
        places[1].nearbyPlaces = [places[0]._id, places[2]._id];
        places[2].nearbyPlaces = [places[0]._id, places[1]._id];

        await Promise.all(places.map(place => place.save()));
        console.log(`Created ${places.length} places`);

        console.log('Creating content...');
        const contentData = [
            {
                placeId: places[0]._id,
                style: 'short',
                title: 'Durbar Hall',
                text: 'The ceremonial meeting hall of the Mysore royal court. Features ornate pillars and a stunning painted ceiling.',
                readingTime: 20
            },
            {
                placeId: places[0]._id,
                style: 'casual',
                title: 'The Royal Meeting Room',
                text: "This is where the Maharajas held their grand ceremonies! Check out those gorgeous pillars and the painted ceiling - it's absolutely breathtaking.",
                readingTime: 40
            },
            {
                placeId: places[0]._id,
                style: 'descriptive',
                title: 'Durbar Hall - The Ceremonial Heart',
                text: 'The Durbar Hall stands as the ceremonial heart of Mysore Palace, where the Wadiyar dynasty conducted official state functions and royal ceremonies. The hall features intricately carved wooden pillars.',
                readingTime: 90
            },
            {
                placeId: places[0]._id,
                style: 'story',
                title: 'Tales from the Durbar',
                text: 'Imagine the year 1912. The Maharaja sits on his golden throne as hundreds of nobles gather in this very hall. The air is thick with incense and anticipation.',
                readingTime: 120
            },
            {
                placeId: places[1]._id,
                style: 'short',
                title: 'Kalyana Mantapa',
                text: 'The Royal Wedding Hall with a magnificent stained glass ceiling and ornate decorative elements.',
                readingTime: 20
            },
            {
                placeId: places[1]._id,
                style: 'casual',
                title: 'The Wedding Hall',
                text: "Can you imagine getting married here? This is the royal wedding hall, and that ceiling is made of stained glass imported from England!",
                readingTime: 45
            },
            {
                placeId: places[1]._id,
                style: 'descriptive',
                title: 'Kalyana Mantapa - Palace of Light',
                text: 'The Kalyana Mantapa represents one of the most exquisite examples of royal architecture in the palace complex. The octagonal hall is crowned by a dome featuring stained glass.',
                readingTime: 95
            },
            {
                placeId: places[1]._id,
                style: 'story',
                title: 'A Royal Wedding',
                text: 'The year is 1938. Princess Gayatri Devi is being married in this very hall. The stained glass ceiling filters sunlight into a thousand colors.',
                readingTime: 130
            },
            {
                placeId: places[2]._id,
                style: 'short',
                title: 'Amba Vilas Palace',
                text: 'The main palace building showcasing Indo-Saracenic architecture with intricate carvings and royal chambers.',
                readingTime: 25
            },
            {
                placeId: places[2]._id,
                style: 'casual',
                title: 'The Main Palace',
                text: "This is the heart of the entire palace complex! Built in 1912 after a fire destroyed the old palace.",
                readingTime: 50
            },
            {
                placeId: places[2]._id,
                style: 'descriptive',
                title: 'Amba Vilas - The Architectural Marvel',
                text: 'Amba Vilas Palace was designed by British architect Henry Irwin and completed in 1912. The three-story structure is built in the Indo-Saracenic style.',
                readingTime: 110
            },
            {
                placeId: places[2]._id,
                style: 'story',
                title: 'Rising from the Ashes',
                text: 'February 1897. Flames engulf the old wooden palace. The Maharaja watches helplessly as centuries of history turn to ash.',
                readingTime: 140
            }
        ];

        await Content.insertMany(contentData);
        console.log(`Created ${contentData.length} content entries`);

        console.log('Creating sample analytics...');
        const analyticsData = [];
        const now = new Date();

        for (let day = 0; day < 7; day++) {
            for (let hour = 9; hour < 18; hour++) {
                const scanCount = hour >= 10 && hour <= 16 ?
                    Math.floor(Math.random() * 10) + 3 :
                    Math.floor(Math.random() * 3) + 1;

                for (let scan = 0; scan < scanCount; scan++) {
                    const scanDate = new Date(now);
                    scanDate.setDate(scanDate.getDate() - day);
                    scanDate.setHours(hour, Math.floor(Math.random() * 60), 0);

                    const randomPlace = places[Math.floor(Math.random() * places.length)];
                    const styles = ['short', 'casual', 'descriptive', 'story'];
                    const randomStyle = styles[Math.floor(Math.random() * styles.length)];
                    const devices = ['mobile', 'tablet', 'desktop'];
                    const randomDevice = devices[Math.floor(Math.random() * devices.length)];

                    analyticsData.push({
                        placeId: randomPlace._id,
                        contentStyle: randomStyle,
                        timestamp: scanDate,
                        deviceType: randomDevice
                    });
                }
            }
        }

        await Analytics.insertMany(analyticsData);
        console.log(`Created ${analyticsData.length} analytics entries`);

        console.log('\n✅ Database seeded successfully!');
        console.log('\n📝 Admin Credentials:');
        console.log('Email: admin@mysorepalace.com');
        console.log('Password: admin123');
        console.log('\n🏛️  Places created:', places.length);
        console.log('📄 Content entries:', contentData.length);
        console.log('📊 Analytics entries:', analyticsData.length);

        process.exit(0);
    } catch (error) {
        console.error('Seed error:', error);
        process.exit(1);
    }
};

seedDatabase();
