# ESP32 Connection Fix Guide

## Problem
Your ESP32 is showing **POST Status: -1**, which means it cannot connect to your backend server.

## Root Cause
The Windows Firewall is blocking incoming connections on port 5000, preventing your ESP32 from reaching the backend server.

## Solution

### Step 1: Open Firewall Port

**Right-click** on `open-firewall-port-5000.bat` and select **"Run as administrator"**

This will:
- Allow incoming connections on port 5000
- Allow outgoing connections on port 5000
- Make your backend accessible from ESP32 devices on your network

### Step 2: Update ESP32 Code

Your ESP32 should use this configuration:

```cpp
// WiFi Configuration
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";

// Server Configuration
const char* serverUrl = "http://10.18.4.167:5000/api/crowd/data";
const char* apiKey = "mysore-palace-esp32-key";

// Your location details
const char* locationId = "KMP_01";
const char* locationName = "Kalyana_Mantapa";
```

### Step 3: Verify Connection

After running the batch file, test the connection:

1. **From your computer:**
   ```bash
   curl http://10.18.4.167:5000/api/health
   ```
   Should return: `{"success":true,"message":"Server is running",...}`

2. **From ESP32:**
   Upload your code and check the Serial Monitor. You should see:
   ```
   POST Status: 200  (or 201)
   Response: {"success":true,"message":"Crowd data received successfully",...}
   ```

### Step 4: Monitor Dashboard

1. Open: `http://localhost:3000/admin/crowd-control`
2. You should see your location card appear with real-time data!

## Troubleshooting

### Still getting POST Status: -1?

1. **Check WiFi:** Ensure ESP32 is connected to the same WiFi network as your computer
2. **Check IP:** Run `ipconfig` to verify your IP hasn't changed
3. **Restart Backend:** Stop and restart the backend server
4. **Check Firewall:** Make sure you ran the batch file as administrator

### Getting POST Status: 401?

- Check the API key in your ESP32 code matches: `mysore-palace-esp32-key`

### Getting POST Status: 400?

- Verify your JSON format is correct
- Make sure all required fields are present: locationId, locationName, entry, exit, currentCrowd

## Your Current Configuration

**Computer IP:** `10.18.4.167`  
**Backend Port:** `5000`  
**ESP32 Endpoint:** `http://10.18.4.167:5000/api/crowd/data`  
**API Key:** `mysore-palace-esp32-key`

**Location Data from your ESP32:**
```json
{
  "locationId": "KMP_01",
  "locationName": "Kalyana_Mantapa",
  "entry": 15,
  "exit": 1,
  "currentCrowd": 14
}
```

This looks perfect! Once you open the firewall port, this data will flow through successfully.
