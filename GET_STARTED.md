# 🚀 Quick Start Guide - Get Your Servers Public NOW!

Choose your path based on how quickly you need this done:

---

## ⚡ Option 1: ngrok (15 minutes - Recommended for Testing)

**Best for:** Quick testing, showing to friends, temporary access

### What You Need
- ngrok account (free)
- Your local servers running
- 15 minutes

### Steps

#### 1. Download ngrok
1. Go to [ngrok.com/download](https://ngrok.com/download)
2. Sign up (free)
3. Download for Windows
4. Extract to `C:\ngrok\`

#### 2. Setup ngrok
```powershell
cd C:\ngrok
.\ngrok config add-authtoken YOUR_TOKEN_FROM_NGROK_DASHBOARD
```

#### 3. Start Your Servers
```powershell
# Terminal 1: MongoDB
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat

# Terminal 2: Backend
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start

# Terminal 3: Frontend
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```

#### 4. Start ngrok Tunnels
```powershell
# Terminal 4: Backend tunnel
cd C:\ngrok
.\ngrok http 5000

# Terminal 5: Frontend tunnel  
cd C:\ngrok
.\ngrok http 3000
```

#### 5. Copy Your URLs
From the ngrok terminals, copy the HTTPS URLs:
- Backend: `https://abc123.ngrok-free.app`
- Frontend: `https://xyz789.ngrok-free.app`

#### 6. Update ESP32
Edit `sketch_dec28a\sketch_dec28a.ino` line 12:
```cpp
const char *SERVER_URL = "https://YOUR_BACKEND_URL/api/crowd/data";
```
Upload to ESP32.

#### 7. Update QR Codes
1. Visit your frontend URL
2. Login as admin
3. Go to QR Generator
4. Set Base URL to your frontend URL
5. Download all QR codes

**✅ DONE! Your app is now public!**

---

## ☁️ Option 2: Cloud Deployment (1-2 hours - Production Ready)

**Best for:** Permanent hosting, professional use, 24/7 availability

### What You Need
- GitHub account
- Railway account (free)
- Vercel account (free)
- MongoDB Atlas account (free)
- 1-2 hours

### Quick Steps Overview
1. Setup MongoDB Atlas (cloud database)
2. Deploy backend to Railway
3. Deploy frontend to Vercel
4. Update ESP32 with Railway URL
5. Update QR codes with Vercel URL

**📖 Full Guide:** See `CLOUD_DEPLOYMENT_GUIDE.md`

---

## 📊 Comparison

| Feature | ngrok | Cloud |
|---------|-------|-------|
| **Setup Time** | 15 min | 1-2 hours |
| **Cost** | Free | Free |
| **URL Stability** | Changes on restart | Permanent |
| **Uptime** | Only when PC is on | 24/7 |
| **Speed** | Fast | Very fast |
| **HTTPS** | ✅ Included | ✅ Included |
| **Best For** | Testing | Production |

---

## 🎯 My Recommendation

1. **Start with ngrok** (right now!)
   - Get it working in 15 minutes
   - Test with ESP32 and QR codes
   - Show it to others

2. **Then do cloud** (when ready)
   - Permanent solution
   - No need to keep PC running
   - Professional URLs

---

## 📁 All Your Guides

- **ngrok Setup:** `NGROK_SETUP_GUIDE.md` (detailed step-by-step)
- **Cloud Deployment:** `CLOUD_DEPLOYMENT_GUIDE.md` (Railway + Vercel)
- **Deployment Checklist:** `DEPLOYMENT_CHECKLIST.md` (track your progress)
- **Helper Script:** `start-ngrok.bat` (saves your URLs)

---

## 🆘 Need Help?

**For ngrok issues:**
- Make sure all 5 terminals are running
- Check ngrok URLs are copied correctly
- Verify ESP32 has the right URL

**For cloud issues:**
- Check deployment logs
- Verify environment variables
- Test backend health endpoint first

---

## ✅ Success Checklist

- [ ] Can access website from phone (not on WiFi)
- [ ] ESP32 sends data successfully
- [ ] QR codes work when scanned
- [ ] Admin panel accessible
- [ ] Real-time updates working

---

**Ready to start? Follow the ngrok steps above! 🚀**
