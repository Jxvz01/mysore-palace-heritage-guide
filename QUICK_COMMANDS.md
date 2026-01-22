# Quick Start Commands - Copy and Paste These!

## 1️⃣ Download ngrok
**Direct Download Link:** https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip

After downloading:
1. Extract the ZIP file
2. Copy `ngrok.exe` to `C:\ngrok\`

---

## 2️⃣ Get Your Authtoken
**Dashboard Link:** https://dashboard.ngrok.com/get-started/your-authtoken

(Sign up first if you haven't already)

---

## 3️⃣ Authenticate ngrok
```powershell
cd C:\ngrok
.\ngrok config add-authtoken YOUR_TOKEN_HERE
```

---

## 4️⃣ Start Servers (3 Terminals)

### Terminal 1: MongoDB
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```

### Terminal 2: Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```

### Terminal 3: Frontend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```

---

## 5️⃣ Start ngrok Tunnels (2 More Terminals)

### Terminal 4: Backend Tunnel
```powershell
cd C:\ngrok
.\ngrok http 5000
```
**→ COPY THE HTTPS URL!**

### Terminal 5: Frontend Tunnel
```powershell
cd C:\ngrok
.\ngrok http 3000
```
**→ COPY THE HTTPS URL!**

---

## 6️⃣ Save Your URLs

Backend URL: `_________________________________`

Frontend URL: `_________________________________`

---

## 7️⃣ Update ESP32

Edit: `c:\Users\Shubha\Desktop\Mysore palace\sketch_dec28a\sketch_dec28a.ino`

Line 12:
```cpp
const char *SERVER_URL = "https://YOUR_BACKEND_URL/api/crowd/data";
```

---

## 8️⃣ Update QR Codes

1. Go to: `https://YOUR_FRONTEND_URL`
2. Login as admin
3. QR Generator → Update Base URL to: `https://YOUR_FRONTEND_URL`
4. Download all QR codes

---

## ✅ Test Everything

- Backend: `https://YOUR_BACKEND_URL/api/health`
- Frontend: `https://YOUR_FRONTEND_URL`
- ESP32: Check Serial Monitor for "✅ Data sent successfully"
- QR Code: Scan with phone

---

**Start with step 1 and work your way down! 🚀**
