# FIX QR CODES - Simple Steps

## The Problem
**Your QR codes don't work because Windows Firewall is blocking network access.**

## The Solution (3 Easy Steps)

### Step 1: Open PowerShell as Administrator
1. Press `Windows key`
2. Type: `powershell`
3. **Right-click** on "Windows PowerShell"
4. Click **"Run as administrator"**
5. Click "Yes" when asked

### Step 2: Run These 2 Commands

Copy and paste each command, press Enter after each:

```powershell
netsh advfirewall firewall add rule name="Mysore Palace Frontend" dir=in action=allow protocol=TCP localport=3000
```

Then:

```powershell
netsh advfirewall firewall add rule name="Mysore Palace Backend" dir=in action=allow protocol=TCP localport=5000
```

You should see "Ok." after each command.

### Step 3: Test from Your Phone

1. Make sure your phone is on the SAME WiFi as your PC
2. Open your phone's camera
3. Scan a QR code from the QR Generator page
4. It should open: `http://10.123.147.201:3000/place/...`

---

## Alternative: Use the Batch File

1. Find `setup-firewall.bat` in your Mysore palace folder
2. **Right-click** it
3. Select **"Run as administrator"**
4. Click "Yes"
5. Wait for success message

---

## How to Verify It Worked

After running the commands, test this URL on your phone:
```
http://10.123.147.201:3000
```

If you see the Mysore Palace website, it's working! ✅

---

## Still Not Working?

### Check 1: Are you on the same WiFi?
- On your phone, go to WiFi settings
- Your IP should start with `10.123.`
- If not, connect to the same WiFi as your PC

### Check 2: Did the commands work?
- You should have seen "Ok." after each command
- If you got an error, you didn't run PowerShell as administrator

### Check 3: Is the website running?
- On your PC, open: `http://localhost:3000`
- If this doesn't work, the servers aren't running
