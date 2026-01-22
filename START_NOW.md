# 🎯 Current Step: Start All Servers

You're ready to make your app public! Here's what to do:

---

## 📋 Quick Overview

You need to open **5 PowerShell terminals** and run these commands:

| Terminal | Command | What to Wait For |
|----------|---------|------------------|
| **1** | `.\start-mongodb.bat` | `waiting for connections on port 27017` |
| **2** | `npm start` (in backend folder) | `Server running...on 0.0.0.0:5000` |
| **3** | `npm run dev` (in frontend folder) | `Local: http://localhost:3000/` |
| **4** | `C:\ngrok\ngrok.exe http 5000` | Copy the HTTPS URL |
| **5** | `C:\ngrok\ngrok.exe http 3000` | Copy the HTTPS URL |

---

## 🚀 Step-by-Step Instructions

### Step 1: Open PowerShell Terminal #1
1. Press `Win + X` → Select "Windows PowerShell" or "Terminal"
2. Run:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
3. **Wait for:** `waiting for connections on port 27017`
4. **Leave this terminal open!**

---

### Step 2: Open PowerShell Terminal #2
1. Open a **NEW** PowerShell window
2. Run:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```
3. **Wait for:** `Server running in development mode on 0.0.0.0:5000`
4. **Leave this terminal open!**

---

### Step 3: Open PowerShell Terminal #3
1. Open a **NEW** PowerShell window
2. Run:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```
3. **Wait for:** `Local: http://localhost:3000/`
4. **Leave this terminal open!**

---

### Step 4: Open PowerShell Terminal #4 (Backend Tunnel)
1. Open a **NEW** PowerShell window
2. Run:
```powershell
C:\ngrok\ngrok.exe http 5000
```
3. **Look for this line:**
```
Forwarding    https://abc123def456.ngrok-free.app -> http://localhost:5000
```
4. **📝 COPY THE HTTPS URL** (e.g., `https://abc123def456.ngrok-free.app`)
5. **Leave this terminal open!**

---

### Step 5: Open PowerShell Terminal #5 (Frontend Tunnel)
1. Open a **NEW** PowerShell window
2. Run:
```powershell
C:\ngrok\ngrok.exe http 3000
```
3. **Look for this line:**
```
Forwarding    https://xyz789ghi012.ngrok-free.app -> http://localhost:3000
```
4. **📝 COPY THE HTTPS URL** (e.g., `https://xyz789ghi012.ngrok-free.app`)
5. **Leave this terminal open!**

---

## 📝 Save Your URLs

Write down both ngrok URLs:

```
Backend URL:  https://_________________________.ngrok-free.app

Frontend URL: https://_________________________.ngrok-free.app
```

---

## ✅ Checklist

- [ ] Terminal 1: MongoDB running
- [ ] Terminal 2: Backend running  
- [ ] Terminal 3: Frontend running
- [ ] Terminal 4: Backend ngrok tunnel running
- [ ] Terminal 5: Frontend ngrok tunnel running
- [ ] Copied backend ngrok URL
- [ ] Copied frontend ngrok URL

---

## 🧪 Quick Test

Once all 5 terminals are running:

1. **Test Backend:** Open browser → `https://YOUR_BACKEND_URL/api/health`
   - Should show: `{"success": true, "message": "Server is running"}`

2. **Test Frontend:** Open browser → `https://YOUR_FRONTEND_URL`
   - Should load your Mysore Palace website

---

## ⚠️ Important

- **Don't close any terminals!** All 5 must stay open
- **Start in order:** MongoDB → Backend → Frontend → ngrok tunnels
- **Wait for each to fully start** before moving to the next

---

## 🆘 Troubleshooting

**MongoDB won't start?**
- Check if MongoDB is already running
- Make sure port 27017 is not in use

**Backend/Frontend won't start?**
- Make sure MongoDB started first
- Check if ports 5000 or 3000 are already in use

**ngrok shows error?**
- Make sure the local server (5000 or 3000) is running first
- Check that ngrok is authenticated

---

**Start with Terminal #1 (MongoDB) and work your way down!** 🚀

Once all 5 are running and you have both URLs, let me know!
