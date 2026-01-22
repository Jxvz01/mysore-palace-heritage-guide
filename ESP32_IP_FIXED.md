# ✅ ESP32 IP Address Fixed!

## 🔧 Your PC's IP Addresses

Found these IP addresses on your PC:
- `192.168.100.1` - Virtual adapter
- `192.168.174.1` - Virtual adapter  
- **`10.115.191.201`** ⭐ Main network IP (use this one!)
- `192.168.137.1` - Virtual adapter

---

## ✅ Updated ESP32 Configuration

**File:** `sketch_dec28a.ino`

```cpp
/* ================= WIFI ================= */
const char *WIFI_SSID = "test";
const char *WIFI_PASS = "jeevan1910";

/* ================= SERVER ================= */
const char *SERVER_URL = "http://10.115.191.201:5000/api/crowd/data";
const char *API_KEY = "mysore-palace-esp32-key";

/* ================= LOCATION ================= */
String locationId = "HALL_01";
String locationName = "Kalyana Mantapa";
```

---

## 🚀 Next Steps

1. **Upload to ESP32:**
   - Open Arduino IDE
   - Upload the sketch (Ctrl + U)
   
2. **Open Serial Monitor:**
   - Set baud rate to 115200
   - Watch for connection

3. **Expected Output:**
   ```
   Connecting to WiFi...
   WiFi connected
   IP address: 192.168.x.x
   🚀 Sending data to: http://10.115.191.201:5000/api/crowd/data
   📨 HTTP Response Code: 201
   ✅ Success!
   ```

---

## ⚠️ Important

**Make sure:**
- ✅ Backend server is running (`npm start` in backend folder)
- ✅ ESP32 and PC are on the **same WiFi network** ("test")
- ✅ Firewall allows port 5000 (should already be configured)

---

## 🔍 Troubleshooting

**If still getting "connection refused":**

1. **Check backend is running:**
   ```powershell
   curl http://localhost:5000/api/health
   ```
   Should return: `{"success":true,"message":"Server is running"}`

2. **Test from ESP32's network:**
   ```powershell
   curl http://10.115.191.201:5000/api/health
   ```

3. **Check firewall:**
   - Windows Defender Firewall should allow Node.js

---

**Upload the updated sketch now and it should work!** 🎉
