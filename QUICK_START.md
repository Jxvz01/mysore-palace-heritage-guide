# Mysore Palace - Quick Start Guide

## 🚀 Getting Servers Online

### Start Both Servers
```bash
# Terminal 1 - Backend
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start

# Terminal 2 - Frontend  
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```

**Access URLs:**
- Frontend: `http://10.181.71.201:3000`
- Backend: `http://10.181.71.201:5000`

---

## 🔧 ESP32 Setup (One-Time)

### Step 1: Configure Firewall (REQUIRED)
Right-click `FIX_FIREWALL_PERMANENT.bat` → **"Run as Administrator"**

This permanently opens port 5000 for ESP32 connections.

### Step 2: Verify Network Access
Test from your phone browser:
```
http://10.181.71.201:5000/api/health
```

Should return: `{"success":true,"message":"Server is running",...}`

### Step 3: Upload ESP32 Code
1. Open `sketch_dec28a\sketch_dec28a.ino` in Arduino IDE
2. Verify these settings:
   ```cpp
   const char* WIFI_SSID = "Rishu";
   const char* SERVER_URL = "http://10.181.71.201:5000/api/crowd/data";
   ```
3. Upload to ESP32
4. Open Serial Monitor (115200 baud)

**Expected Output:**
```
✅ WiFi Connected
📍 ESP32 IP: 10.181.71.XXX
📨 HTTP Response Code: 200
✅ Data sent successfully
```

---

## 📱 Mobile Access

Scan QR codes or visit:
```
http://10.181.71.201:3000
```

---

## 🛠️ Troubleshooting

### ESP32 "Connection Refused"
1. Run `FIX_FIREWALL_PERMANENT.bat` as Admin
2. Verify ESP32 and PC on same WiFi (Rishu)
3. Check both have 10.181.71.x IP addresses

### Servers Not Starting
```bash
# Check if ports are in use
netstat -an | Select-String ":5000"
netstat -an | Select-String ":3000"
```

### IP Address Changed
1. Run `ipconfig` to get new IP
2. Update ESP32 code with new IP
3. Regenerate QR codes if needed

---

## 📂 Important Files

- `FIX_FIREWALL_PERMANENT.bat` - Firewall configuration (run as Admin)
- `sketch_dec28a\sketch_dec28a.ino` - ESP32 code
- `backend\server.js` - Backend server
- `frontend\` - React frontend

---

## 🔑 Quick Commands

```powershell
# Get your current IP
ipconfig | Select-String "IPv4"

# Check if backend is running
curl http://localhost:5000/api/health

# Check firewall rules
netsh advfirewall firewall show rule name="Mysore Palace Backend - Port 5000"
```
