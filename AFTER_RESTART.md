# 🔄 After PC Restart - Quick Recovery Guide

Your PC restarted, so all servers stopped. Here's how to get back up and running:

---

## 🚀 Quick Start (5 Servers Needed)

You need to start these 5 servers again:

### Terminal 1: MongoDB
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
**Wait for:** `waiting for connections on port 27017`

### Terminal 2: Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```
**Wait for:** `Server running in development mode on 0.0.0.0:5000`

### Terminal 3: Frontend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```
**Wait for:** `Local: http://localhost:3000/`

### Terminal 4: Backend ngrok
```powershell
C:\ngrok\ngrok.exe http 5000
```

### Terminal 5: Frontend ngrok
```powershell
C:\ngrok\ngrok.exe http 3000
```

---

## ⚠️ Important Note

**The ngrok URLs will have changed!** You'll get new URLs like:
- `https://something-new.ngrok-free.app`

**However, we were in the process of deploying to Railway to avoid this exact problem!**

---

## 🎯 Better Solution: Deploy to Railway

Instead of restarting ngrok (which has CORS issues), let's continue with Railway deployment:

1. **MongoDB Atlas** - You already set this up ✅
2. **Railway CLI** - Already installed ✅
3. **Deploy backend** - Let's do this now!

This way you get permanent URLs that don't change on restart.

---

## 📋 What Do You Want to Do?

**Option 1: Continue Railway Deployment (Recommended)**
- Permanent URLs
- No CORS issues
- Everything works globally
- Takes ~15 minutes

**Option 2: Restart Local Servers**
- Quick to start
- But ngrok URLs changed
- CORS issues remain
- Need to update ESP32 and QR codes again

---

**Which option do you prefer?** 🚀
