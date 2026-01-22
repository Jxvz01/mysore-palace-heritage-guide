# 🎉 ngrok Authenticated Successfully!

**Status:** ✅ Ready to create tunnels!
**Config saved to:** `C:\Users\Shubha\AppData\Local\ngrok\ngrok.yml`

---

## 🚀 Next: Start Your Servers

You need to open **5 separate PowerShell terminals**. Here's what to run in each:

---

### Terminal 1: MongoDB 🗄️
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
**Wait for:** `waiting for connections on port 27017`

---

### Terminal 2: Backend Server 🔧
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```
**Wait for:** `Server running in development mode on 0.0.0.0:5000`

---

### Terminal 3: Frontend Server 🌐
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```
**Wait for:** `Local: http://localhost:3000/`

---

### Terminal 4: Backend ngrok Tunnel 🌍
```powershell
C:\ngrok\ngrok.exe http 5000
```

**Look for this line:**
```
Forwarding    https://abc123def456.ngrok-free.app -> http://localhost:5000
```

**📝 COPY THE HTTPS URL!**

Example: `https://abc123def456.ngrok-free.app`

---

### Terminal 5: Frontend ngrok Tunnel 🌍
```powershell
C:\ngrok\ngrok.exe http 3000
```

**Look for this line:**
```
Forwarding    https://xyz789ghi012.ngrok-free.app -> http://localhost:3000
```

**📝 COPY THE HTTPS URL!**

Example: `https://xyz789ghi012.ngrok-free.app`

---

## 📋 Save Your URLs

Once you have both ngrok URLs running, write them down:

```
Backend ngrok URL:  _________________________________

Frontend ngrok URL: _________________________________
```

---

## 🧪 Test Your Setup

### 1. Test Backend
Open browser and go to:
```
https://YOUR_BACKEND_URL/api/health
```

Should show:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### 2. Test Frontend
Open browser and go to:
```
https://YOUR_FRONTEND_URL
```

Should load your Mysore Palace website!

---

## ⚠️ Important Notes

1. **Keep all 5 terminals running** - Don't close any of them!
2. **Start in order** - MongoDB first, then backend, then frontend, then ngrok tunnels
3. **Wait for each to start** - Make sure each server is fully running before starting the next
4. **Free tier warning** - ngrok free plan shows a warning page before your site (users click "Visit Site")

---

## 🎯 After Everything is Running

Once you have both ngrok URLs and they're working:

### Update ESP32
1. Open Arduino IDE
2. Edit: `sketch_dec28a\sketch_dec28a.ino`
3. Line 12: `const char *SERVER_URL = "https://YOUR_BACKEND_URL/api/crowd/data";`
4. Upload to ESP32

### Update QR Codes
1. Go to: `https://YOUR_FRONTEND_URL`
2. Login as admin
3. QR Generator → Update Base URL to: `https://YOUR_FRONTEND_URL`
4. Download all QR codes

---

## ✅ Quick Checklist

- [ ] Terminal 1: MongoDB running
- [ ] Terminal 2: Backend running
- [ ] Terminal 3: Frontend running
- [ ] Terminal 4: Backend ngrok tunnel running
- [ ] Terminal 5: Frontend ngrok tunnel running
- [ ] Copied backend ngrok URL
- [ ] Copied frontend ngrok URL
- [ ] Tested backend health endpoint
- [ ] Tested frontend website
- [ ] Updated ESP32 code
- [ ] Updated QR codes

---

**Start opening terminals and running the commands above!** 🚀

Let me know once all 5 terminals are running and you have your ngrok URLs!
