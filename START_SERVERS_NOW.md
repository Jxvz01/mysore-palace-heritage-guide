# 🚀 Start Servers - Quick Guide

Copy and paste these commands into **5 separate PowerShell windows**:

---

## Terminal 1: MongoDB
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
**Wait for:** `waiting for connections on port 27017`

---

## Terminal 2: Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```
**Wait for:** `Server running in development mode on 0.0.0.0:5000`

---

## Terminal 3: Frontend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```
**Wait for:** `Local: http://localhost:3000/`

---

## Terminal 4: Backend ngrok
```powershell
C:\ngrok\ngrok.exe http 5000
```
**Look for line:** `Forwarding    https://XXXXX.ngrok-free.app -> http://localhost:5000`
**📝 COPY THIS URL!**

---

## Terminal 5: Frontend ngrok
```powershell
C:\ngrok\ngrok.exe http 3000
```
**Look for line:** `Forwarding    https://XXXXX.ngrok-free.app -> http://localhost:3000`
**📝 COPY THIS URL!**

---

## 📋 Save Your URLs

Backend URL: `_________________________________`

Frontend URL: `_________________________________`

---

**Once you have both URLs, share them with me and I'll help you test and update ESP32/QR codes!**
