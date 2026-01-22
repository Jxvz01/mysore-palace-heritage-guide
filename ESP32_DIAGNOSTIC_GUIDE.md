# ESP32 Integration Diagnostic Guide

## Quick Test

Run this command to test if the backend can receive ESP32 data:

```bash
cd backend
node test-esp32-integration.js
```

This will:
1. Send a test POST request to the backend (simulating ESP32)
2. Verify the backend receives and saves the data
3. Check if WebSocket emission is working
4. Show you exactly what to look for in the Crowd Control page

## ESP32 Configuration Checklist

### ✅ Required ESP32 Code Configuration

Your ESP32 code **MUST** have these exact values:

```cpp
const char* SERVER_URL = "http://10.181.71.201:5000/api/crowd/data";
const char* API_KEY = "mysore-palace-esp32-key";
```

### ✅ HTTP Request Format

The ESP32 must send a POST request with:

**Headers:**
```
Content-Type: application/json
x-api-key: mysore-palace-esp32-key
```

**Body (JSON):**
```json
{
  "locationId": "LOCATION_01",
  "locationName": "Main Hall",
  "entry": 10,
  "exit": 5,
  "currentCrowd": 25
}
```

## Troubleshooting Steps

### Problem: ESP32 not sending data

**Check:**
1. ✅ ESP32 is powered on and running
2. ✅ ESP32 is connected to WiFi (same network as PC)
3. ✅ Serial monitor shows successful WiFi connection
4. ✅ SERVER_URL uses correct IP address: `10.181.71.201`
5. ✅ SERVER_URL uses correct port: `5000`
6. ✅ SERVER_URL uses correct endpoint: `/api/crowd/data`

**Common Issues:**
- **Wrong IP**: ESP32 using old IP like `192.168.100.1`
- **Wrong Port**: Using `3000` (frontend) instead of `5000` (backend)
- **WiFi Disconnected**: ESP32 lost WiFi connection
- **Code Not Uploaded**: Old code still running on ESP32

### Problem: Backend not receiving data

**Check Backend Logs:**
```
POST /api/crowd/data
```

If you see this, backend is receiving data ✅

If you DON'T see this:
- ESP32 is not sending data
- Firewall is blocking the connection
- Wrong IP address in ESP32 code

### Problem: Data received but not updating frontend

**Check Backend Logs for:**
```
Emitting crowdUpdate via WebSocket: { ... }
WebSocket emission complete
```

If you see this, WebSocket is working ✅

If you see:
```
Socket.IO instance not available
```
Then WebSocket is not initialized properly ❌

**Check Frontend:**
1. Open Crowd Control page: http://localhost:3000/admin/crowd-control
2. Check if status shows "Live" (green) or "Offline" (red)
3. Open browser console (F12)
4. Look for: `Connected to crowd control WebSocket`

## Network Configuration

### Current Network IP
Your PC's current IP address: **10.181.71.201**

### Access URLs

**From PC:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Crowd Control: http://localhost:3000/admin/crowd-control

**From ESP32 (same network):**
- Backend API: http://10.181.71.201:5000/api/crowd/data

**From Mobile (same network):**
- Frontend: http://10.181.71.201:3000

### Firewall Rules

Required firewall rules (already configured):
- Port 3000: Frontend access
- Port 5000: Backend API access

## Testing Workflow

### 1. Test Backend Connectivity
```bash
cd backend
node test-esp32-integration.js
```

Expected output:
```
✅ SUCCESS! Backend received the data
✅ Data saved successfully to MongoDB
```

### 2. Check Crowd Control Page
1. Navigate to: http://localhost:3000/admin/crowd-control
2. Login if needed
3. Look for "Test Location" card
4. Verify data matches test data

### 3. Test Real ESP32
1. Upload correct code to ESP32 with IP `10.181.71.201`
2. Open Serial Monitor
3. Look for successful POST responses
4. Check Crowd Control page for real-time updates

## Expected Behavior

When ESP32 sends data correctly:

1. **Backend Console:**
   ```
   POST /api/crowd/data
   Emitting crowdUpdate via WebSocket: { locationId: '...', ... }
   WebSocket emission complete
   ```

2. **Frontend (Crowd Control Page):**
   - Status shows "Live" (green)
   - Location card appears/updates immediately
   - Timestamp updates to current time
   - Entry/Exit/Current Crowd numbers update

3. **Browser Console:**
   ```
   Connected to crowd control WebSocket
   ```

## Still Not Working?

If you've followed all steps and it's still not working:

1. **Restart Everything:**
   - Stop backend server (Ctrl+C)
   - Stop frontend server (Ctrl+C)
   - Restart backend: `npm start`
   - Restart frontend: `npm run dev`
   - Reset ESP32

2. **Verify IP Address:**
   ```bash
   ipconfig
   ```
   Look for IPv4 Address under your WiFi adapter
   Update ESP32 code if IP changed

3. **Check MongoDB:**
   Make sure MongoDB service is running:
   ```bash
   net start MongoDB
   ```

4. **Test with Script First:**
   Always test with `test-esp32-integration.js` before testing with real ESP32
   This isolates whether the problem is with ESP32 or backend
