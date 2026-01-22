# 📍 ngrok Installation - Next Steps

## Current Status
✅ You downloaded ngrok
❌ ngrok.exe is not in `C:\ngrok\` yet

The `C:\ngrok` folder exists but is empty. You need to extract `ngrok.exe` from the ZIP file.

---

## 🎯 What to Do Now

### Step 1: Find Your Downloaded ZIP File
Look in your **Downloads** folder for:
- `ngrok-v3-stable-windows-amd64.zip`

### Step 2: Extract ngrok.exe
1. **Right-click** on the ZIP file
2. Click **"Extract All..."**
3. Choose `C:\ngrok` as the destination
4. Click **Extract**

**OR** simply:
1. **Open** the ZIP file (double-click)
2. **Drag** `ngrok.exe` to `C:\ngrok\`

### Step 3: Verify
After extraction, you should have:
```
C:\ngrok\ngrok.exe
```

---

## 🔍 Quick Check

Open PowerShell and run:
```powershell
Test-Path "C:\ngrok\ngrok.exe"
```

Should return: `True`

Then test ngrok:
```powershell
C:\ngrok\ngrok.exe version
```

Should show: `ngrok version 3.x.x`

---

## ⚡ Once ngrok.exe is in Place

### 1. Get Your Authtoken
Go to: https://dashboard.ngrok.com/get-started/your-authtoken
(Sign up first if you haven't)

### 2. Authenticate
```powershell
C:\ngrok\ngrok.exe config add-authtoken YOUR_TOKEN_HERE
```

### 3. Start Your Servers

**Terminal 1 - MongoDB:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```

**Terminal 2 - Backend:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```

**Terminal 3 - Frontend:**
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
npm run dev
```

### 4. Start ngrok Tunnels

**Terminal 4 - Backend Tunnel:**
```powershell
C:\ngrok\ngrok.exe http 5000
```
**→ COPY THE HTTPS URL**

**Terminal 5 - Frontend Tunnel:**
```powershell
C:\ngrok\ngrok.exe http 3000
```
**→ COPY THE HTTPS URL**

---

## 🆘 Troubleshooting

### Can't find the ZIP file?
- Check your **Downloads** folder
- Look for: `ngrok-v3-stable-windows-amd64.zip`
- If you can't find it, download again: https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip

### Extraction failed?
- Make sure you have permissions to write to `C:\ngrok`
- Try extracting to Desktop first, then move `ngrok.exe` to `C:\ngrok`

### Still can't find ngrok.exe?
- After extracting, look inside the extracted folder
- There might be a subfolder - look for `ngrok.exe` inside
- Copy it directly to `C:\ngrok\`

---

## ✅ What You Need

Just one file in the right place:
```
C:\
└── ngrok\
    └── ngrok.exe  ← This file!
```

---

**Let me know once you've extracted ngrok.exe to C:\ngrok and I'll help you with the next steps!** 🚀
