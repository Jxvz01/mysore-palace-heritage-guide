import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';

const BASE_URL = 'http://localhost:5000/api';
let authToken = '';
let placeId = '';
let contentId = '';

// Test admin features
async function testAdminFeatures() {
    try {
        console.log('🧪 Testing Admin Features...\n');

        // 1. Login
        console.log('1️⃣  Logging in as admin...');
        const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
            email: 'admin@mysorepalace.com',
            password: 'admin123'
        });
        authToken = loginRes.data.data.token;
        console.log('✅ Login successful\n');

        // 2. Get first place
        console.log('2️⃣  Getting places...');
        const placesRes = await axios.get(`${BASE_URL}/places`);
        placeId = placesRes.data.data[0]._id;
        console.log(`✅ Got place: ${placesRes.data.data[0].name}\n`);

        // 3. Get content for place
        console.log('3️⃣  Getting content...');
        const contentRes = await axios.get(`${BASE_URL}/content/${placeId}`);
        contentId = contentRes.data.data[0]._id;
        console.log(`✅ Got ${contentRes.data.count} content entries\n`);

        // 4. Update content
        console.log('4️⃣  Updating content text...');
        const updateRes = await axios.put(
            `${BASE_URL}/content/${contentId}`,
            {
                title: 'Updated Title - Test',
                text: 'This content was updated via API test!',
                readingTime: 30
            },
            {
                headers: { Authorization: `Bearer ${authToken}` }
            }
        );
        console.log('✅ Content updated successfully\n');

        // 5. Get photos
        console.log('5️⃣  Getting photos for place...');
        const photosRes = await axios.get(`${BASE_URL}/photos/${placeId}/photos`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`✅ Place has ${photosRes.data.data.length} photos\n`);

        console.log('🎉 All tests passed!\n');
        console.log('📝 Summary:');
        console.log(`   - Place ID: ${placeId}`);
        console.log(`   - Content ID: ${contentId}`);
        console.log(`   - Auth Token: ${authToken.substring(0, 20)}...`);
        console.log('\n✨ Backend admin features are working correctly!');

    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
    }
}

// Run tests
testAdminFeatures();
