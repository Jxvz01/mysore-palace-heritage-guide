# 🚀 Server Startup Commands - Copy These!

## Terminal 1: MongoDB
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```

## Terminal 2: Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```

## Terminal 3: Frontend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```

## Terminal 4: Backend ngrok Tunnel
```powershell
C:\ngrok\ngrok.exe http 5000
```
**→ COPY THE HTTPS URL from the "Forwarding" line**

## Terminal 5: Frontend ngrok Tunnel
```powershell
C:\ngrok\ngrok.exe http 3000
```
**→ COPY THE HTTPS URL from the "Forwarding" line**

---

## 📝 Save Your URLs Here

Backend ngrok URL: `_________________________________`

Frontend ngrok URL: `_________________________________`

---

## ✅ What to Look For

### MongoDB (Terminal 1)
✅ `waiting for connections on port 27017`

### Backend (Terminal 2)
✅ `Server running in development mode on 0.0.0.0:5000`
✅ `WebSocket server ready for crowd control updates`

### Frontend (Terminal 3)
✅ `Local: http://localhost:3000/`
✅ `ready in XXX ms`

### ngrok Tunnels (Terminals 4 & 5)
✅ `Session Status: online`
✅ `Forwarding: https://XXXXX.ngrok-free.app -> http://localhost:XXXX`

---

**Open 5 PowerShell windows and run these commands in order!**
