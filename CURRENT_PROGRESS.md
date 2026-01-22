# 🎯 ngrok Setup - Current Progress

## ✅ What We've Done
- Created comprehensive setup guides
- Opened ngrok download page
- Prepared helper scripts

## 📍 Where You Are Now
You're on the ngrok download page. Let's get you set up!

---

## 🚀 Next Steps (Follow These in Order)

### Step 1: Download ngrok (DO THIS NOW)
On the page you have open:
1. Click the **"Download for Windows (64-bit)"** button
2. Save the ZIP file
3. Extract it to `C:\ngrok\` (create this folder first)
4. You should have: `C:\ngrok\ngrok.exe`

### Step 2: Get Your Authtoken
1. If you haven't signed up yet, click "Sign up" on ngrok.com
2. After signing in, go to: https://dashboard.ngrok.com/get-started/your-authtoken
3. Copy your authtoken (looks like a long string of letters and numbers)

### Step 3: Authenticate ngrok
Open PowerShell and run:
```powershell
cd C:\ngrok
.\ngrok config add-authtoken YOUR_TOKEN_HERE
```
Replace `YOUR_TOKEN_HERE` with your actual token.

### Step 4: Start Your Local Servers

**Terminal 1 - MongoDB:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```
Wait for: `waiting for connections on port 27017`

**Terminal 2 - Backend:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```
Wait for: `Server running in development mode on 0.0.0.0:5000`

**Terminal 3 - Frontend:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```
Wait for: `Local: http://localhost:3000/`

### Step 5: Start ngrok Tunnels

**Terminal 4 - Backend Tunnel:**
```powershell
cd C:\ngrok
.\ngrok http 5000
```
**COPY THE HTTPS URL** (e.g., `https://abc123.ngrok-free.app`)

**Terminal 5 - Frontend Tunnel:**
```powershell
cd C:\ngrok
.\ngrok http 3000
```
**COPY THE HTTPS URL** (e.g., `https://xyz789.ngrok-free.app`)

---

## 📋 Quick Checklist

- [ ] Downloaded ngrok ZIP
- [ ] Extracted to C:\ngrok\
- [ ] Got authtoken from dashboard
- [ ] Ran: `ngrok config add-authtoken YOUR_TOKEN`
- [ ] Started MongoDB
- [ ] Started Backend
- [ ] Started Frontend
- [ ] Started Backend ngrok tunnel
- [ ] Started Frontend ngrok tunnel
- [ ] Saved both ngrok URLs

---

## 🆘 Need Help?

**Can't find ngrok.exe after extracting?**
- Make sure you extracted the ZIP file
- Look inside the extracted folder for `ngrok.exe`
- Move it to `C:\ngrok\`

**"ngrok not found" error?**
- Make sure you're in the `C:\ngrok` folder
- Run `cd C:\ngrok` first

**Server won't start?**
- Make sure MongoDB is running first
- Check if ports 5000 or 3000 are already in use

---

## 💡 What to Do After Setup

Once all 5 terminals are running and you have your ngrok URLs:

1. **Test backend**: Open `https://YOUR_BACKEND_URL/api/health` in browser
2. **Test frontend**: Open `https://YOUR_FRONTEND_URL` in browser
3. **Update ESP32**: Edit the Arduino code with your backend URL
4. **Update QR codes**: Login to admin panel and update base URL

---

**Ready? Start with Step 1 above! 🚀**

Let me know when you've completed each step and I'll help you with the next one!
