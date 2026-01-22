# 🧪 End-to-End Testing Guide

This guide will help you test your entire deployment from start to finish.

---

## 📋 Pre-Test Checklist

Before we start testing, make sure you have:

- [ ] All 5 terminals running (MongoDB, Backend, Frontend, 2x ngrok)
- [ ] Backend ngrok URL copied
- [ ] Frontend ngrok URL copied
- [ ] Servers started in this order: MongoDB → Backend → Frontend → ngrok tunnels

---

## 🧪 Test 1: Local Servers

### Test Backend Locally
```powershell
curl http://localhost:5000/api/health
```

**Expected Result:**
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Test Frontend Locally
Open browser: `http://localhost:3000`

**Expected Result:** Mysore Palace website loads

---

## 🌍 Test 2: ngrok Tunnels

### Test Backend Tunnel
Open browser: `https://YOUR_BACKEND_URL/api/health`

Replace `YOUR_BACKEND_URL` with your actual ngrok backend URL.

**Expected Result:**
- ngrok warning page appears (click "Visit Site")
- Then shows: `{"success": true, "message": "Server is running"}`

### Test Frontend Tunnel
Open browser: `https://YOUR_FRONTEND_URL`

Replace `YOUR_FRONTEND_URL` with your actual ngrok frontend URL.

**Expected Result:**
- ngrok warning page appears (click "Visit Site")
- Mysore Palace website loads
- All images and content display correctly

---

## 🔐 Test 3: Admin Access

### Login to Admin Panel
1. Go to: `https://YOUR_FRONTEND_URL/admin/login`
2. Enter your admin credentials
3. Click Login

**Expected Result:**
- Successfully logged in
- Redirected to Admin Dashboard
- Can see all admin features

### Test Admin Features
- [ ] Places Management loads
- [ ] Content Management loads
- [ ] QR Generator loads
- [ ] Crowd Control dashboard loads
- [ ] Analytics display correctly

---

## 📱 Test 4: QR Code Update

### Update QR Codes
1. In Admin Dashboard, go to **QR Code Generator**
2. Update **Base URL** to: `https://YOUR_FRONTEND_URL`
3. Click on each place and download the QR code
4. Save all QR codes to a folder

### Test QR Code
1. Open a QR code scanner on your phone
2. Scan one of the downloaded QR codes
3. Should open: `https://YOUR_FRONTEND_URL/place/PLACE_ID`

**Expected Result:**
- QR code scans successfully
- Opens the website on your phone
- Place details page loads correctly
- Works even when phone is NOT on your WiFi

---

## 🤖 Test 5: ESP32 Configuration

### Update ESP32 Code
1. Open Arduino IDE
2. Open: `c:\Users\Shubha\Desktop\Mysore palace\sketch_dec28a\sketch_dec28a.ino`
3. Find line 12:
```cpp
const char *SERVER_URL = "http://10.181.71.201:5000/api/crowd/data";
```

4. Replace with:
```cpp
const char *SERVER_URL = "https://YOUR_BACKEND_URL/api/crowd/data";
```

5. Upload to ESP32

### Test ESP32 Connectivity
1. Open Serial Monitor (115200 baud)
2. Reset ESP32

**Expected Output:**
```
📡 Connecting to WiFi...
✅ WiFi Connected
📍 ESP32 IP: 192.168.x.x
🚀 Sending data to: https://YOUR_BACKEND_URL/api/crowd/data
📦 Payload: {...}
📨 HTTP Response Code: 200
✅ Data sent successfully
```

### Verify Data in Dashboard
1. Go to: `https://YOUR_FRONTEND_URL/admin/dashboard`
2. Click on **Crowd Control**
3. Should see real-time data from ESP32

**Expected Result:**
- Crowd data updates in real-time
- Entry/exit counts increment
- Current crowd number displays correctly

---

## 🌐 Test 6: External Access

### Test from Another Device
1. **On your phone** (disconnect from WiFi, use mobile data)
2. Open browser
3. Go to: `https://YOUR_FRONTEND_URL`

**Expected Result:**
- Website loads from anywhere in the world
- All features work
- Images load correctly

### Test from Another Computer
1. **On a different computer** (friend's laptop, etc.)
2. Open browser
3. Go to: `https://YOUR_FRONTEND_URL`

**Expected Result:**
- Website accessible
- No connection to your local network needed

---

## 🔄 Test 7: Real-Time Updates

### Test WebSocket Connection
1. Open Admin Dashboard: `https://YOUR_FRONTEND_URL/admin/dashboard`
2. Go to Crowd Control
3. Trigger ESP32 sensor (wave hand in front of ultrasonic sensor)

**Expected Result:**
- Dashboard updates immediately
- No page refresh needed
- Entry/exit counts change in real-time

---

## ✅ Complete Test Checklist

### Local Tests
- [ ] Backend health check works locally
- [ ] Frontend loads locally
- [ ] MongoDB is running

### ngrok Tests
- [ ] Backend ngrok URL works
- [ ] Frontend ngrok URL works
- [ ] Admin login works via ngrok

### QR Code Tests
- [ ] QR codes updated with ngrok URL
- [ ] QR codes scan correctly
- [ ] QR codes work from external device

### ESP32 Tests
- [ ] ESP32 code updated with ngrok URL
- [ ] ESP32 connects to WiFi
- [ ] ESP32 sends data successfully
- [ ] Data appears in Crowd Control dashboard

### External Access Tests
- [ ] Website accessible from phone (mobile data)
- [ ] Website accessible from another computer
- [ ] Real-time updates work globally

### End-to-End Flow
- [ ] Scan QR code → Opens website
- [ ] ESP32 sends data → Updates dashboard
- [ ] Admin can manage content remotely
- [ ] All features work from anywhere

---

## 🆘 Troubleshooting

### Backend ngrok URL doesn't work
- Check if backend server is running
- Verify ngrok tunnel for port 5000 is active
- Test local backend first: `http://localhost:5000/api/health`

### Frontend ngrok URL doesn't work
- Check if frontend server is running
- Verify ngrok tunnel for port 3000 is active
- Test local frontend first: `http://localhost:3000`

### ESP32 shows "POST Status: -1"
- Verify SERVER_URL is correct (includes `/api/crowd/data`)
- Check ESP32 WiFi connection
- Make sure backend ngrok tunnel is running

### QR codes don't work
- Verify Base URL in QR Generator is correct
- Re-download QR codes after updating URL
- Test frontend URL in browser first

### Real-time updates don't work
- Check browser console for WebSocket errors
- Verify both backend and frontend ngrok tunnels are running
- Refresh the Crowd Control page

---

## 📊 Success Criteria

Your deployment is successful if:

✅ **Local servers work** (MongoDB, Backend, Frontend)
✅ **ngrok tunnels work** (Both URLs accessible)
✅ **Admin access works** (Can login and manage)
✅ **QR codes work** (Scan and open website)
✅ **ESP32 works** (Sends data, appears in dashboard)
✅ **External access works** (Accessible from anywhere)
✅ **Real-time updates work** (WebSocket functioning)

---

## 🎉 Next Steps After Testing

Once all tests pass:

1. **Print QR codes** - Print and laminate for durability
2. **Deploy ESP32** - Install at actual palace locations
3. **Monitor** - Check dashboard regularly
4. **Share** - Give frontend URL to visitors

---

**Start with Test 1 and work your way through!** 🚀

Let me know which test you're on and if you encounter any issues!
