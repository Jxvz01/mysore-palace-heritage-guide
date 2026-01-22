# 🔧 MongoDB Administrator Fix

## Issue
MongoDB service requires administrator privileges to start.

## ✅ Solution

### Option 1: Run PowerShell as Administrator

1. **Close current PowerShell**
2. **Right-click** on PowerShell icon
3. Select **"Run as Administrator"**
4. Then run:
   ```powershell
   cd "c:\Users\Shubha\Desktop\Mysore palace"
   .\start-mongodb.bat
   ```

### Option 2: Start MongoDB Service Manually

In **Administrator PowerShell**:
```powershell
net start MongoDB
```

### Option 3: Check if MongoDB is Already Running

```powershell
Get-Service MongoDB
```

If it shows "Running", you're good! Just restart the backend.

---

## After MongoDB Starts

Restart your backend:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```

Should show:
```
Server running in development mode on 0.0.0.0:5000
WebSocket server ready for crowd control updates
MongoDB Connected: localhost
```

---

## ✅ Quick Steps

1. **Open PowerShell as Administrator** (Right-click → Run as Administrator)
2. **Start MongoDB:**
   ```powershell
   net start MongoDB
   ```
3. **In regular PowerShell, start backend:**
   ```powershell
   cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
   npm start
   ```

---

**Your ngrok is already running, so once backend connects to MongoDB, everything will work!** 🚀
