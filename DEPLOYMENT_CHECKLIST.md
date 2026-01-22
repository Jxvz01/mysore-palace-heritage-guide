# 🚀 Deployment Quick Checklist

Use this checklist to track your deployment progress.

---

## ✅ Pre-Deployment Checklist

- [ ] MongoDB is running locally
- [ ] Backend server starts without errors (`npm start`)
- [ ] Frontend server starts without errors (`npm run dev`)
- [ ] Admin login works locally
- [ ] All pages load correctly locally

---

## 🔧 ngrok Deployment (Quick Testing)

### Setup
- [ ] Downloaded and installed ngrok
- [ ] Authenticated ngrok with authtoken
- [ ] Started backend tunnel: `ngrok http 5000`
- [ ] Started frontend tunnel: `ngrok http 3000`
- [ ] Saved both ngrok URLs

### Backend Configuration
- [ ] Backend ngrok URL: `_______________________________`
- [ ] Tested health endpoint: `https://YOUR_BACKEND_URL/api/health`
- [ ] Health check returns success

### Frontend Configuration
- [ ] Frontend ngrok URL: `_______________________________`
- [ ] Website loads via ngrok URL
- [ ] Admin login works via ngrok
- [ ] API calls work (check browser console)

### ESP32 Update
- [ ] Updated `SERVER_URL` in `sketch_dec28a.ino`
- [ ] Uploaded code to ESP32
- [ ] ESP32 connects to WiFi
- [ ] ESP32 sends data successfully (check Serial Monitor)
- [ ] Data appears in Crowd Control dashboard

### QR Code Update
- [ ] Logged into admin panel via ngrok URL
- [ ] Navigated to QR Code Generator
- [ ] Updated Base URL to ngrok frontend URL
- [ ] Downloaded all QR codes
- [ ] Tested scanning QR code from phone
- [ ] QR code opens website correctly

---

## ☁️ Cloud Deployment (Production)

### MongoDB Atlas
- [ ] Created MongoDB Atlas account
- [ ] Created free cluster (M0)
- [ ] Created database user
- [ ] Whitelisted all IPs (0.0.0.0/0)
- [ ] Got connection string
- [ ] Connection string: `_______________________________`
- [ ] Tested connection with MongoDB Compass

### Railway Backend
- [ ] Created Railway account
- [ ] Created new project
- [ ] Deployed backend (GitHub or CLI)
- [ ] Added environment variables:
  - [ ] `PORT=5000`
  - [ ] `MONGODB_URI=<Atlas connection string>`
  - [ ] `JWT_SECRET=<random secret>`
  - [ ] `NODE_ENV=production`
- [ ] Generated domain
- [ ] Railway URL: `_______________________________`
- [ ] Tested health endpoint
- [ ] Deployment successful (no errors in logs)

### Vercel Frontend
- [ ] Created Vercel account
- [ ] Created new project
- [ ] Deployed frontend (GitHub or CLI)
- [ ] Added environment variable:
  - [ ] `VITE_API_URL=<Railway backend URL>`
- [ ] Build successful
- [ ] Vercel URL: `_______________________________`
- [ ] Website loads correctly
- [ ] Admin login works
- [ ] API calls work

### Database Migration
- [ ] Backed up local MongoDB data
- [ ] Exported local database (`mongodump`)
- [ ] Imported to MongoDB Atlas (`mongorestore`)
- [ ] Verified data in Atlas (MongoDB Compass)
- [ ] Tested admin login with migrated data

### ESP32 Cloud Update
- [ ] Updated `SERVER_URL` with Railway URL
- [ ] Re-uploaded code to ESP32
- [ ] ESP32 connects and sends data
- [ ] Data appears in cloud dashboard

### QR Code Cloud Update
- [ ] Updated Base URL to Vercel URL
- [ ] Downloaded all new QR codes
- [ ] Tested scanning from multiple devices
- [ ] All QR codes work correctly

---

## 🧪 Final Testing

### Backend Tests
- [ ] Health endpoint responds
- [ ] Auth endpoints work (login/register)
- [ ] Places API returns data
- [ ] Content API works
- [ ] Analytics API works
- [ ] Crowd API receives ESP32 data
- [ ] WebSocket connection established

### Frontend Tests
- [ ] Home page loads
- [ ] All place pages load
- [ ] Admin login works
- [ ] Admin dashboard loads
- [ ] Places management works
- [ ] QR Generator works
- [ ] Crowd Control dashboard updates in real-time
- [ ] Analytics display correctly

### Integration Tests
- [ ] ESP32 → Backend → Database (data flow works)
- [ ] ESP32 → Backend → WebSocket → Frontend (real-time updates)
- [ ] QR Code → Place Page (navigation works)
- [ ] Mobile responsiveness (test on phone)

---

## 📝 Documentation

- [ ] Saved all URLs in safe place
- [ ] Documented ESP32 configuration
- [ ] Saved QR codes in organized folder
- [ ] Updated README with deployment info
- [ ] Created backup of configuration files

---

## 🎉 Deployment Complete!

**Your URLs:**
- Frontend: `_______________________________`
- Backend: `_______________________________`
- Database: `_______________________________`

**Next Steps:**
- [ ] Print and laminate QR codes
- [ ] Mount QR codes at palace locations
- [ ] Monitor ESP32 devices
- [ ] Check analytics regularly
- [ ] Plan for custom domain (optional)

---

## 🆘 Troubleshooting

If something doesn't work:

1. **Check all terminals are running** (for ngrok)
2. **Check deployment logs** (for cloud)
3. **Verify environment variables** are set correctly
4. **Test each component individually** (backend, frontend, ESP32)
5. **Check browser console** for errors
6. **Review the guides**: `NGROK_SETUP_GUIDE.md` or `CLOUD_DEPLOYMENT_GUIDE.md`

---

**Date Started:** `_______________________________`
**Date Completed:** `_______________________________`
