# ✅ ESP32 Configuration - Complete Guide

## 🔧 The Issue

The ngrok URL **IS working**, but the ESP32 code needs to send the correct data format.

---

## 📋 Required Data Format

The backend expects these fields:
```json
{
  "locationId": "HALL_01",
  "locationName": "Kalyana Mantapa",
  "entry": 0,
  "exit": 0,
  "currentCrowd": 5
}
```

---

## ✅ Correct ESP32 Configuration

**File:** `sketch_dec28a.ino`

### Server Configuration (Lines 11-13)
```cpp
/* ================= SERVER ================= */
const char *SERVER_URL = "https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/api/crowd/data";
const char *API_KEY = "mysore-palace-esp32-key";
```

### WiFi Configuration (Lines 7-9)
```cpp
/* ================= WIFI ================= */
const char *WIFI_SSID = "Rishu";
const char *WIFI_PASS = "qwertyui";
```

### Location Configuration (Lines 14-16)
```cpp
/* ================= LOCATION ================= */
String locationId = "HALL_01";
String locationName = "Kalyana Mantapa";
```

---

## 🧪 Test the Backend Endpoint

**Test locally first:**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/crowd/data" -Method POST -Headers @{"Content-Type"="application/json"; "x-api-key"="mysore-palace-esp32-key"} -Body '{"locationId":"HALL_01","locationName":"Kalyana Mantapa","entry":0,"exit":0,"currentCrowd":5}'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Crowd data received successfully"
}
```

---

## 📱 ESP32 Upload Steps

1. **Open Arduino IDE**
2. **Open** `sketch_dec28a.ino`
3. **Verify** the configuration above is correct
4. **Select Board:** ESP32 Dev Module
5. **Select Port:** Your ESP32's COM port
6. **Upload** (Ctrl + U)
7. **Open Serial Monitor** (115200 baud)

---

## 🔍 Expected Serial Monitor Output

```
Connecting to WiFi...
WiFi connected
IP address: 192.168.x.x
Sending crowd data...
POST Status: 201
Response: {"success":true,"message":"Crowd data received successfully"}
```

---

## ⚠️ Important Notes

### ngrok Warning Page
- **First request** from ESP32 might fail due to ngrok warning page
- **Solution:** The ESP32 code should handle this automatically
- If it doesn't work, you may need to add User-Agent header

### Alternative: Use Local IP for ESP32
If ngrok doesn't work for ESP32, use your PC's local IP:

**Find your IP:**
```powershell
ipconfig
```
Look for "IPv4 Address" (e.g., `192.168.1.100`)

**Update ESP32:**
```cpp
const char *SERVER_URL = "http://192.168.1.100:5000/api/crowd/data";
```

**Pros:** No ngrok issues  
**Cons:** Only works on same WiFi network

---

## 🎯 Recommendation

**For Testing:** Use local IP (`http://192.168.x.x:5000/api/crowd/data`)  
**For Production:** Use ngrok URL (works from anywhere)

---

**The URL is correct! The ESP32 just needs to send the right data format.** ✅
