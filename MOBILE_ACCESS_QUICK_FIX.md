# Quick Fix for Mobile Access

## The Problem
Your phone can't access the website because Windows Firewall is blocking ports 3000 and 5000.

## The Solution

### ✅ STEP 1: Run the Firewall Setup
1. Find this file: `setup-firewall.bat` (in your Mysore palace folder)
2. **RIGHT-CLICK** on it
3. Select **"Run as administrator"**
4. Click "Yes" when Windows asks

### ✅ STEP 2: Access from Phone
Open this URL on your phone:
```
http://10.123.147.201:3000
```

**Important:** Your phone MUST be on the same WiFi as your PC!

---

## Still Not Working?

### Check 1: Are you on the same WiFi?
- On your phone, check WiFi settings
- Your phone's IP should start with `10.123.`
- If not, connect to the same WiFi as your PC

### Check 2: Did the firewall script run?
- You should have seen a success message
- If you got an error, you didn't run as administrator

### Check 3: Test on PC first
- On your PC, open: `http://localhost:3000`
- If this doesn't work, the servers aren't running

---

## For QR Codes

Use this format:
```
http://10.123.147.201:3000/places/[place-id]
```

Examples:
- `http://10.123.147.201:3000/places/durbar-hall`
- `http://10.123.147.201:3000/places/kalyana-mantapa`
