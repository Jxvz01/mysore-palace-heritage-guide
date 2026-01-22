# 🔧 MongoDB Administrator Fix

## Issue
MongoDB requires administrator privileges to start.

## Solution

### Option 1: Run PowerShell as Administrator (Recommended)

1. **Close the current PowerShell window**
2. **Right-click** on PowerShell or Windows Terminal
3. Select **"Run as Administrator"**
4. Then run:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```

### Option 2: Start MongoDB Service Manually

If MongoDB is already installed as a service:
```powershell
# Run PowerShell as Administrator, then:
net start MongoDB
```

### Option 3: Skip MongoDB Service (Use Direct Start)

If you don't need MongoDB as a service, you can start it directly:
```powershell
# In regular PowerShell (no admin needed):
cd "c:\Users\Shubha\Desktop\Mysore palace"
mongod --dbpath="C:\data\db"
```

---

## ✅ Complete Startup Sequence (With Admin Fix)

### Window 1: MongoDB (Run as Administrator)
1. **Right-click PowerShell → Run as Administrator**
2. Run:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
**OR** if that doesn't work:
```powershell
net start MongoDB
```

### Window 2: Backend (Regular PowerShell)
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```

### Window 3: Frontend (Regular PowerShell)
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```

### Window 4: Backend ngrok (Regular PowerShell)
```powershell
C:\ngrok\ngrok.exe http 5000
```
**→ COPY THE HTTPS URL**

### Window 5: Frontend ngrok (Regular PowerShell)
```powershell
C:\ngrok\ngrok.exe http 3000
```
**→ COPY THE HTTPS URL**

---

## 🆘 If MongoDB Still Won't Start

Check if MongoDB is already running:
```powershell
Get-Process mongod
```

If it's running, you can skip starting it and just proceed with backend/frontend!

---

**Try Option 1 first (Run PowerShell as Administrator)!**
