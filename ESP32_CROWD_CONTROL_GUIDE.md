# ESP32 Crowd Control Integration Guide

## Overview
This guide explains how to configure your ESP32 device to send crowd data to the Mysore Palace admin panel.

## API Endpoint
**URL:** `http://YOUR_SERVER_IP:5000/api/crowd/data`  
**Method:** POST  
**Content-Type:** application/json

## Authentication
Include the API key in the request header:
```
x-api-key: mysore-palace-esp32-key
```

> **Note:** You can change the API key by setting the `ESP32_API_KEY` environment variable in your backend `.env` file.

## Request Format
Send JSON data with the following fields:

```json
{
  "locationId": "hall_1",
  "locationName": "Main Hall",
  "entry": 45,
  "exit": 12,
  "currentCrowd": 33
}
```

### Field Descriptions
- **locationId** (string, required): Unique identifier for the hall/corridor (e.g., "hall_1", "corridor_2")
- **locationName** (string, required): Display name for the location (e.g., "Main Hall", "East Corridor")
- **entry** (number, required): Total number of people who entered
- **exit** (number, required): Total number of people who exited
- **currentCrowd** (number, required): Current number of people in the location

## ESP32 Arduino Example Code

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// WiFi credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Server configuration
const char* serverUrl = "http://YOUR_SERVER_IP:5000/api/crowd/data";
const char* apiKey = "mysore-palace-esp32-key";

// Location configuration
const char* locationId = "hall_1";
const char* locationName = "Main Hall";

// Crowd counters
int entryCount = 0;
int exitCount = 0;
int currentCrowd = 0;

void setup() {
  Serial.begin(115200);
  
  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected to WiFi");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());
  
  // Initialize your sensors here
  // pinMode(ENTRY_SENSOR_PIN, INPUT);
  // pinMode(EXIT_SENSOR_PIN, INPUT);
}

void loop() {
  // Read sensors and update counts
  // This is where you'd read your IR sensors or other crowd detection sensors
  // Example:
  // if (digitalRead(ENTRY_SENSOR_PIN) == HIGH) {
  //   entryCount++;
  //   currentCrowd++;
  //   delay(500); // Debounce
  // }
  // if (digitalRead(EXIT_SENSOR_PIN) == HIGH) {
  //   exitCount++;
  //   currentCrowd--;
  //   delay(500); // Debounce
  // }
  
  // Send data every 5 seconds
  static unsigned long lastSend = 0;
  if (millis() - lastSend > 5000) {
    sendCrowdData();
    lastSend = millis();
  }
}

void sendCrowdData() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    
    // Prepare JSON data
    StaticJsonDocument<200> doc;
    doc["locationId"] = locationId;
    doc["locationName"] = locationName;
    doc["entry"] = entryCount;
    doc["exit"] = exitCount;
    doc["currentCrowd"] = currentCrowd;
    
    String jsonData;
    serializeJson(doc, jsonData);
    
    // Send HTTP POST request
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("x-api-key", apiKey);
    
    int httpResponseCode = http.POST(jsonData);
    
    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.print("Response code: ");
      Serial.println(httpResponseCode);
      Serial.print("Response: ");
      Serial.println(response);
    } else {
      Serial.print("Error code: ");
      Serial.println(httpResponseCode);
    }
    
    http.end();
  } else {
    Serial.println("WiFi Disconnected");
  }
}
```

## Required Arduino Libraries
Install these libraries via Arduino Library Manager:
- **WiFi** (built-in for ESP32)
- **HTTPClient** (built-in for ESP32)
- **ArduinoJson** by Benoit Blanchon (v6.x)

## Testing Your ESP32

### 1. Using Serial Monitor
Open the Arduino Serial Monitor (115200 baud) to see:
- WiFi connection status
- HTTP response codes
- Server responses

### 2. Using curl (for testing without ESP32)
```bash
curl -X POST http://localhost:5000/api/crowd/data \
  -H "Content-Type: application/json" \
  -H "x-api-key: mysore-palace-esp32-key" \
  -d '{
    "locationId": "hall_1",
    "locationName": "Main Hall",
    "entry": 45,
    "exit": 12,
    "currentCrowd": 33
  }'
```

## Viewing Real-Time Data

1. Start your backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start your frontend:
   ```bash
   cd frontend
   npm run dev
   ```

3. Login to admin panel at `http://localhost:5173/admin/login`

4. Navigate to **Crowd Control** from the dashboard

5. You should see real-time updates as your ESP32 sends data!

## Troubleshooting

### ESP32 can't connect to WiFi
- Check SSID and password
- Ensure ESP32 is in range of WiFi router
- Verify WiFi network is 2.4GHz (ESP32 doesn't support 5GHz)

### HTTP Error Codes
- **401 Unauthorized**: Check API key matches
- **400 Bad Request**: Verify JSON format is correct
- **404 Not Found**: Check server URL and ensure backend is running
- **500 Server Error**: Check backend logs for errors

### Data not appearing in dashboard
- Verify backend server is running
- Check browser console for WebSocket connection errors
- Ensure you're logged in to the admin panel
- Refresh the Crowd Control page

## Multiple Locations
To monitor multiple halls/corridors, deploy multiple ESP32 devices with different `locationId` values:
- `hall_1`, `hall_2`, `hall_3`
- `corridor_east`, `corridor_west`
- `entrance_main`, `entrance_side`

Each will appear as a separate card in the admin dashboard!

## Network Configuration
If accessing from mobile devices on the same network, replace `localhost` with your computer's IP address:
```cpp
const char* serverUrl = "http://192.168.1.100:5000/api/crowd/data";
```

Find your IP:
- **Windows**: `ipconfig` in Command Prompt
- **Mac/Linux**: `ifconfig` or `ip addr`
