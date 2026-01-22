# 🚀 ngrok Setup - Step by Step Instructions

Follow these steps to make your Mysore Palace app publicly accessible!

---

## Step 1: Download ngrok ⬇️

### Option A: Direct Download (Easiest)
1. **Download Link**: [Click here to download ngrok for Windows](https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip)
2. **Extract**: Unzip the file to `C:\ngrok\` (create this folder if it doesn't exist)
3. You should now have: `C:\ngrok\ngrok.exe`

### Option B: Using WinGet (if you have it)
```powershell
winget install ngrok.ngrok
```

---

## Step 2: Get Your ngrok Authtoken 🔑

1. **Sign up**: Go to [ngrok.com](https://ngrok.com) and create a free account
2. **Get token**: After signing in, go to [Your Authtoken](https://dashboard.ngrok.com/get-started/your-authtoken)
3. **Copy** the authtoken (looks like: `2abc123def456ghi789jkl012mno345_6pqr789stu012vwx345yz`)

---

## Step 3: Authenticate ngrok 🔐

Open PowerShell and run:

```powershell
cd C:\ngrok
.\ngrok config add-authtoken YOUR_AUTH_TOKEN_HERE
```

Replace `YOUR_AUTH_TOKEN_HERE` with the token you copied.

You should see: `Authtoken saved to configuration file`

---

## Step 4: Start Your Local Servers 🖥️

You need **3 terminals** running:

### Terminal 1: MongoDB
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
✅ Wait for: `waiting for connections on port 27017`

### Terminal 2: Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```
✅ Wait for: `Server running in development mode on 0.0.0.0:5000`

### Terminal 3: Frontend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```
✅ Wait for: `Local: http://localhost:3000/`

**IMPORTANT**: Keep all 3 terminals running!

---

## Step 5: Start ngrok Tunnels 🌐

Now open **2 MORE terminals** for ngrok:

### Terminal 4: Backend Tunnel
```powershell
cd C:\ngrok
.\ngrok http 5000
```

You'll see something like:
```
Session Status                online
Forwarding                    https://abc123def456.ngrok-free.app -> http://localhost:5000
```

**📝 COPY THE HTTPS URL!** Example: `https://abc123def456.ngrok-free.app`

### Terminal 5: Frontend Tunnel
```powershell
cd C:\ngrok
.\ngrok http 3000
```

You'll see:
```
Session Status                online
Forwarding                    https://xyz789ghi012.ngrok-free.app -> http://localhost:3000
```

**📝 COPY THE HTTPS URL!** Example: `https://xyz789ghi012.ngrok-free.app`

---

## Step 6: Save Your URLs 📋

Create a text file and save both URLs:

```
Backend ngrok URL:  https://abc123def456.ngrok-free.app
Frontend ngrok URL: https://xyz789ghi012.ngrok-free.app
```

**KEEP ALL 5 TERMINALS RUNNING!**

---

## Step 7: Test Your Public URLs 🧪

### Test Backend
1. Open browser
2. Go to: `https://YOUR_BACKEND_URL/api/health`
3. You should see:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Test Frontend
1. Open browser
2. Go to: `https://YOUR_FRONTEND_URL`
3. You should see your Mysore Palace website!

---

## Step 8: Update ESP32 Code 🤖

1. **Open Arduino IDE**
2. **Open file**: `c:\Users\Shubha\Desktop\Mysore palace\sketch_dec28a\sketch_dec28a.ino`
3. **Find line 12**:
```cpp
const char *SERVER_URL = "http://10.181.71.201:5000/api/crowd/data";
```

4. **Replace with your ngrok backend URL**:
```cpp
const char *SERVER_URL = "https://YOUR_BACKEND_URL/api/crowd/data";
```

Example:
```cpp
const char *SERVER_URL = "https://abc123def456.ngrok-free.app/api/crowd/data";
```

5. **Upload to ESP32**:
   - Connect ESP32 via USB
   - Select correct COM port
   - Click Upload button
   - Wait for "Done uploading"

6. **Test ESP32**:
   - Open Serial Monitor (115200 baud)
   - You should see:
   ```
   ✅ WiFi Connected
   📍 ESP32 IP: 192.168.x.x
   ✅ Data sent successfully
   ```

---

## Step 9: Update QR Codes 📱

1. **Open your frontend** in browser: `https://YOUR_FRONTEND_URL`

2. **Login as admin**:
   - Click "Admin" in navigation
   - Enter your admin credentials

3. **Go to QR Generator**:
   - Click "QR Code Generator" in admin dashboard

4. **Update Base URL**:
   - Find the "Base URL Configuration" section
   - Replace the URL with: `https://YOUR_FRONTEND_URL`
   - Example: `https://xyz789ghi012.ngrok-free.app`

5. **Download QR Codes**:
   - Click "Download" button for each place
   - Save all QR codes to a folder

6. **Test a QR Code**:
   - Open a QR code scanner on your phone
   - Scan one of the downloaded QR codes
   - It should open your website!

---

## ✅ Success Checklist

- [ ] ngrok installed and authenticated
- [ ] MongoDB running
- [ ] Backend running
- [ ] Frontend running
- [ ] Backend ngrok tunnel running
- [ ] Frontend ngrok tunnel running
- [ ] Backend URL saved
- [ ] Frontend URL saved
- [ ] Backend health check works
- [ ] Frontend website loads
- [ ] ESP32 code updated
- [ ] ESP32 uploaded successfully
- [ ] ESP32 sends data (check Serial Monitor)
- [ ] QR codes updated
- [ ] QR codes downloaded
- [ ] QR code tested and works

---

## 🎉 You're Done!

Your application is now **publicly accessible**!

- ✅ Anyone can access your website via the frontend URL
- ✅ ESP32 can send data from anywhere
- ✅ QR codes work globally

---

## ⚠️ Important Notes

### Keep Terminals Running
All 5 terminals must stay open:
1. MongoDB
2. Backend server
3. Frontend server
4. Backend ngrok tunnel
5. Frontend ngrok tunnel

If you close any terminal, that part will stop working!

### URLs Change on Restart
If you close ngrok and restart it, you'll get **NEW URLs**. You'll need to:
1. Update ESP32 code with new backend URL
2. Update QR codes with new frontend URL
3. Re-download all QR codes

### Free Tier Warning Page
The free ngrok plan shows a warning page before your site. Users need to click "Visit Site" to continue. This is normal!

To remove the warning page, upgrade to ngrok Pro ($8/month).

---

## 🆘 Troubleshooting

### "ngrok not found"
- Make sure you're in the `C:\ngrok` folder
- Or add ngrok to your PATH

### Backend tunnel shows error
- Make sure backend server is running first
- Check port 5000 is not used by another app

### ESP32 shows "POST Status: -1"
- Verify SERVER_URL is correct (with `/api/crowd/data` at the end)
- Make sure you uploaded the updated code
- Check ESP32 WiFi connection

### QR codes don't work
- Make sure you updated the Base URL in QR Generator
- Re-download QR codes after updating
- Test the frontend URL in browser first

---

## 📞 Need Help?

If something doesn't work:
1. Check all 5 terminals are running
2. Verify URLs are copied correctly (HTTPS, not HTTP)
3. Test backend health endpoint first
4. Test frontend in browser before updating QR codes
5. Check ESP32 Serial Monitor for error messages

---

**Ready? Start with Step 1! 🚀**
