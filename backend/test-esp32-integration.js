// ESP32 Test Script - Simulates ESP32 sending crowd data to backend
// Run this to test if the backend is receiving and processing ESP32 data correctly

// Configuration - Update these to match your setup
const SERVER_URL = 'http://localhost:5000/api/crowd/data';  // Use localhost for local testing
const API_KEY = 'mysore-palace-esp32-key';

// Test data
const testData = {
    locationId: 'TEST_LOCATION_01',
    locationName: 'Test Location',
    entry: 10,
    exit: 5,
    currentCrowd: 25
};

console.log('='.repeat(50));
console.log('ESP32 Integration Test');
console.log('='.repeat(50));
console.log('\nConfiguration:');
console.log(`Server URL: ${SERVER_URL}`);
console.log(`API Key: ${API_KEY}`);
console.log('\nTest Data:');
console.log(JSON.stringify(testData, null, 2));
console.log('\n' + '='.repeat(50));

// Send test request
async function testESP32Integration() {
    try {
        console.log('\n[1/3] Sending POST request to backend...');

        const response = await fetch(SERVER_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': API_KEY
            },
            body: JSON.stringify(testData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${JSON.stringify(data)}`);
        }

        console.log('✅ SUCCESS! Backend received the data');
        console.log('\nResponse:');
        console.log(JSON.stringify(data, null, 2));

        console.log('\n[2/3] Checking if data was saved...');
        if (data.success) {
            console.log('✅ Data saved successfully to MongoDB');
        }

        console.log('\n[3/3] WebSocket emission check...');
        console.log('⚠️  Check the backend console for:');
        console.log('    "Emitting crowdUpdate via WebSocket: {...}"');
        console.log('    "WebSocket emission complete"');

        console.log('\n' + '='.repeat(50));
        console.log('TEST COMPLETED SUCCESSFULLY');
        console.log('='.repeat(50));
        console.log('\nNext Steps:');
        console.log('1. Open the Crowd Control page: http://localhost:3000/admin/crowd-control');
        console.log('2. Check if "Test Location" appears with the data');
        console.log('3. If it appears, ESP32 integration is working!');
        console.log('4. If not, check the backend logs for WebSocket emission messages');

    } catch (error) {
        console.error('\n❌ ERROR! Failed to send data to backend');
        console.error('\nError Details:', error.message);

        if (error.message.includes('401')) {
            console.error('\n⚠️  AUTHENTICATION ERROR');
            console.error('The API key is incorrect or missing.');
            console.error(`Expected: ${API_KEY}`);
        } else if (error.message.includes('400')) {
            console.error('\n⚠️  BAD REQUEST');
            console.error('Missing required fields in the request body.');
        } else if (error.message.includes('fetch failed') || error.message.includes('ECONNREFUSED')) {
            console.error('\n⚠️  CONNECTION ERROR');
            console.error('Could not connect to the backend server.');
            console.error(`Server URL: ${SERVER_URL}`);
            console.error('\nPossible causes:');
            console.error('1. Backend server is not running');
            console.error('2. Wrong IP address or port');
            console.error('3. Firewall blocking the connection');
            console.error('4. Not on the same network');
        }

        console.log('\n' + '='.repeat(50));
        console.log('TEST FAILED');
        console.log('='.repeat(50));
        process.exit(1);
    }
}

// Run the test
testESP32Integration();
