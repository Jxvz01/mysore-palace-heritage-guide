# ✅ ngrok Installed Successfully!

**Version:** ngrok 3.34.1
**Location:** C:\ngrok\ngrok.exe

---

## 🎯 Next Steps

### Step 1: Get Your Authtoken (DO THIS NOW)

1. **Go to:** https://dashboard.ngrok.com/get-started/your-authtoken
2. **Sign up/Login** if you haven't already
3. **Copy** your authtoken (long string of letters and numbers)

---

### Step 2: Authenticate ngrok

Open PowerShell and run:
```powershell
C:\ngrok\ngrok.exe config add-authtoken YOUR_TOKEN_HERE
```

Replace `YOUR_TOKEN_HERE` with the token you copied.

You should see: `Authtoken saved to configuration file`

---

### Step 3: Start Your Local Servers (3 Terminals)

**Terminal 1 - MongoDB:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
✅ Wait for: `waiting for connections on port 27017`

**Terminal 2 - Backend:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```
✅ Wait for: `Server running in development mode on 0.0.0.0:5000`

**Terminal 3 - Frontend:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```
✅ Wait for: `Local: http://localhost:3000/`

**KEEP ALL 3 TERMINALS RUNNING!**

---

### Step 4: Start ngrok Tunnels (2 More Terminals)

**Terminal 4 - Backend Tunnel:**
```powershell
C:\ngrok\ngrok.exe http 5000
```

Look for the line that says:
```
Forwarding    https://abc123def456.ngrok-free.app -> http://localhost:5000
```

**📝 COPY THE HTTPS URL!** (e.g., `https://abc123def456.ngrok-free.app`)

**Terminal 5 - Frontend Tunnel:**
```powershell
C:\ngrok\ngrok.exe http 3000
```

Look for:
```
Forwarding    https://xyz789ghi012.ngrok-free.app -> http://localhost:3000
```

**📝 COPY THE HTTPS URL!** (e.g., `https://xyz789ghi012.ngrok-free.app`)

---

## 📋 Save Your URLs

Once you have both ngrok URLs, save them:

```
Backend URL:  _________________________________

Frontend URL: _________________________________
```

---

## 🧪 Test Your Setup

### Test Backend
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

### Test Frontend
Open browser and go to:
```
https://YOUR_FRONTEND_URL
```

Should load your Mysore Palace website!

---

## 🎯 After Testing Works

### Update ESP32
1. Open Arduino IDE
2. Edit: `c:\Users\Shubha\Desktop\Mysore palace\sketch_dec28a\sketch_dec28a.ino`
3. Change line 12 to:
```cpp
const char *SERVER_URL = "https://YOUR_BACKEND_URL/api/crowd/data";
```
4. Upload to ESP32

### Update QR Codes
1. Go to: `https://YOUR_FRONTEND_URL`
2. Login as admin
3. Navigate to QR Code Generator
4. Update Base URL to: `https://YOUR_FRONTEND_URL`
5. Download all QR codes

---

## ✅ Quick Checklist

- [ ] Got authtoken from ngrok dashboard
- [ ] Ran: `ngrok config add-authtoken YOUR_TOKEN`
- [ ] Started MongoDB
- [ ] Started Backend
- [ ] Started Frontend
- [ ] Started Backend ngrok tunnel
- [ ] Started Frontend ngrok tunnel
- [ ] Copied both ngrok URLs
- [ ] Tested backend health endpoint
- [ ] Tested frontend website
- [ ] Updated ESP32 code
- [ ] Updated QR codes

---

**Start with Step 1 - Get your authtoken!** 🚀

Let me know once you have your authtoken and I'll help you through the rest!
