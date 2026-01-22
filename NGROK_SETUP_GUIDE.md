# 🚀 ngrok Setup Guide - Make Your Servers Public

This guide will help you make your Mysore Palace application accessible from anywhere in the world using ngrok.

## 📋 What You'll Achieve
- ✅ Backend API accessible globally
- ✅ Frontend website accessible globally  
- ✅ ESP32 can send data from anywhere
- ✅ QR codes work for anyone, anywhere

---

## Step 1: Install ngrok

### Option A: Download Executable (Recommended)
1. Go to [ngrok.com/download](https://ngrok.com/download)
2. Sign up for a free account
3. Download ngrok for Windows
4. Extract `ngrok.exe` to a folder (e.g., `C:\ngrok\`)

### Option B: Using Chocolatey
```powershell
choco install ngrok
```

---

## Step 2: Authenticate ngrok

1. Login to [ngrok.com](https://ngrok.com)
2. Go to **Your Authtoken** page
3. Copy your authtoken
4. Run in PowerShell:

```powershell
cd C:\ngrok  # Navigate to where you extracted ngrok.exe
.\ngrok config add-authtoken YOUR_AUTH_TOKEN_HERE
```

---

## Step 3: Start Your Local Servers

### Terminal 1: Start MongoDB
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```

### Terminal 2: Start Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```

### Terminal 3: Start Frontend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```

**Wait for all servers to start successfully!**

---

## Step 4: Create ngrok Tunnels

### Terminal 4: Backend Tunnel
```powershell
cd C:\ngrok
.\ngrok http 5000
```

You'll see output like:
```
Forwarding   https://abc123def456.ngrok-free.app -> http://localhost:5000
```

**📝 COPY THIS URL!** Example: `https://abc123def456.ngrok-free.app`

### Terminal 5: Frontend Tunnel
```powershell
cd C:\ngrok
.\ngrok http 3000
```

You'll see output like:
```
Forwarding   https://xyz789ghi012.ngrok-free.app -> http://localhost:3000
```

**📝 COPY THIS URL!** Example: `https://xyz789ghi012.ngrok-free.app`

---

## Step 5: Update ESP32 Code

1. Open `sketch_dec28a.ino` in Arduino IDE
2. Find line 12:
```cpp
const char *SERVER_URL = "http://10.181.71.201:5000/api/crowd/data";
```

3. Replace with your ngrok backend URL:
```cpp
const char *SERVER_URL = "https://abc123def456.ngrok-free.app/api/crowd/data";
```

4. **Upload to ESP32**

---

## Step 6: Update QR Codes

1. Open your frontend in browser: Use your ngrok frontend URL
   - Example: `https://xyz789ghi012.ngrok-free.app`

2. Login as admin

3. Go to **QR Code Generator** page

4. Update the **Base URL** field to your ngrok frontend URL:
   - Example: `https://xyz789ghi012.ngrok-free.app`

5. **Download all QR codes** - they now work globally!

---

## Step 7: Test Everything

### Test Backend
Open in browser: `https://YOUR_BACKEND_URL/api/health`

Should show:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Test Frontend
Open in browser: `https://YOUR_FRONTEND_URL`

Should load the website!

### Test ESP32
1. Power on ESP32
2. Check Serial Monitor
3. Should see: `✅ Data sent successfully`

### Test QR Codes
1. Scan any QR code with your phone
2. Should open the website from anywhere!

---

## ⚠️ Important Notes

### Free Plan Limitations
- ✅ Unlimited bandwidth
- ✅ HTTPS included
- ❌ URLs change every time you restart ngrok
- ❌ Shows ngrok warning page before your site

### Keeping URLs Stable
**Option 1: Keep ngrok running**
- Don't close the ngrok terminals
- URLs stay the same as long as ngrok is running

**Option 2: Upgrade to ngrok Pro ($8/month)**
- Get static URLs that never change
- No warning page
- Custom domains

### When You Restart ngrok
If you close ngrok and restart it:
1. You'll get NEW URLs
2. Update ESP32 code with new backend URL
3. Update QR Generator with new frontend URL
4. Re-download all QR codes

---

## 🎯 Quick Reference

### Your URLs (Fill these in)
```
Backend ngrok URL:  _________________________________
Frontend ngrok URL: _________________________________
```

### ESP32 Configuration
```cpp
const char *SERVER_URL = "YOUR_BACKEND_URL/api/crowd/data";
```

### QR Code Base URL
```
YOUR_FRONTEND_URL
```

---

## 🆘 Troubleshooting

### ESP32 shows "POST Status: -1"
- ✅ Check if backend ngrok tunnel is running
- ✅ Verify SERVER_URL in ESP32 code is correct
- ✅ Make sure you uploaded the updated code to ESP32

### QR codes don't work
- ✅ Check if frontend ngrok tunnel is running
- ✅ Verify Base URL in QR Generator is correct
- ✅ Re-download QR codes after updating Base URL

### "ngrok not found" error
- ✅ Navigate to the folder where ngrok.exe is located
- ✅ Or add ngrok to your PATH environment variable

### Tunnel disconnects
- ✅ Free plan has 2-hour session limit
- ✅ Just restart ngrok (you'll get new URLs)

---

## 🚀 Next Steps

Once you've tested ngrok and everything works, consider:
1. **Cloud Deployment** for permanent URLs (see `CLOUD_DEPLOYMENT_GUIDE.md`)
2. **Custom Domain** for professional branding
3. **MongoDB Atlas** for cloud database

---

## 📞 Need Help?

If you encounter issues:
1. Check all 5 terminals are running (MongoDB, Backend, Frontend, 2x ngrok)
2. Verify URLs are copied correctly
3. Test backend health endpoint first
4. Check ESP32 Serial Monitor for errors
