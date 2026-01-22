# 🎉 Deployment URLs - Ready to Use!

## ✅ Your URLs

### Backend (for ESP32)
```
https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev
```
**Use this for:** ESP32 crowd sensor data

### Frontend (for QR Codes & Website Access)

**Option 1 - ngrok (same domain):**
```
https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev
```
*(Note: ngrok free tier assigned same domain to both tunnels)*

**Option 2 - Local Network IP (Recommended for QR codes):**
```
http://192.168.100.1:3000
```
**Use this for:** QR codes (works on local WiFi)

---

## 🤖 ESP32 Code Update

### File to Edit
`c:\Users\Shubha\Desktop\Mysore palace\sketch_dec28a\sketch_dec28a.ino`

### Change Line 12
**From:**
```cpp
const char *SERVER_URL = "http://10.181.71.201:5000/api/crowd/data";
```

**To:**
```cpp
const char *SERVER_URL = "https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/api/crowd/data";
```

### Upload to ESP32
1. Open Arduino IDE
2. Make the change above
3. Connect ESP32 via USB
4. Click Upload
5. Open Serial Monitor (115200 baud)
6. Look for: `✅ Data sent successfully`

---

## 📱 QR Code Update

### Option A: Use Local Network IP (Recommended)

1. Go to: `http://localhost:3000/admin/login`
2. Login as admin
3. Navigate to **QR Code Generator**
4. Update **Base URL** to: `http://192.168.100.1:3000`
5. Download all QR codes

**Pros:** Works reliably on local WiFi
**Cons:** Only works when users are on your network

### Option B: Use ngrok URL

1. Update **Base URL** to: `https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev`
2. Download all QR codes

**Pros:** Works globally
**Cons:** ngrok free tier shows warning page, same domain for both services

---

## 🧪 Testing

### Test Backend (ESP32 endpoint)
```
https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/api/health
```
Should return: `{"success": true, "message": "Server is running"}`

### Test Frontend
**Local:**
```
http://localhost:3000
```

**Network:**
```
http://192.168.100.1:3000
```

**ngrok:**
```
https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev
```

---

## ✅ Recommended Setup

**For ESP32:**
- Use: `https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/api/crowd/data`
- Works from anywhere!

**For QR Codes:**
- Use: `http://192.168.100.1:3000`
- Works reliably on local network
- No ngrok warning page

**For Remote Admin Access:**
- Use: `https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/admin/login`
- Manage from anywhere!

---

## 📝 Summary

✅ **Backend ngrok:** Running on port 5000
✅ **Frontend ngrok:** Running on port 3000  
✅ **MongoDB:** Running
✅ **All servers:** Operational

**Next steps:**
1. Update ESP32 code (see above)
2. Update QR codes (see above)
3. Test everything!

---

**Your application is now publicly accessible!** 🎉
