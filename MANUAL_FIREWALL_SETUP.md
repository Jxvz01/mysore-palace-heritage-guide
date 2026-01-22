# Manual Firewall Configuration Guide

## The Issue
Your ESP32 cannot connect because Windows Firewall is blocking port 5000.

## Option 1: Run the Batch File (EASIEST)

1. Open File Explorer (Windows + E)
2. Go to: `C:\Users\Shubha\Desktop\Mysore palace`
3. Find: `open-firewall-port-5000.bat`
4. **Right-click** → **Run as administrator**
5. Click **"Yes"** when Windows asks for permission
6. Wait for "Firewall rules added successfully!" message

## Option 2: Manual Windows Firewall Configuration

If the batch file doesn't work, follow these steps:

### Step 1: Open Windows Defender Firewall
1. Press **Windows Key**
2. Type: `Windows Defender Firewall`
3. Click on it

### Step 2: Advanced Settings
1. Click **"Advanced settings"** on the left
2. This opens "Windows Defender Firewall with Advanced Security"

### Step 3: Create Inbound Rule
1. Click **"Inbound Rules"** on the left
2. Click **"New Rule..."** on the right
3. Select **"Port"** → Click **Next**
4. Select **"TCP"**
5. Enter **"5000"** in "Specific local ports"
6. Click **Next**
7. Select **"Allow the connection"** → Click **Next**
8. Check all boxes (Domain, Private, Public) → Click **Next**
9. Name: **"Mysore Palace Backend"** → Click **Finish**

### Step 4: Create Outbound Rule (Optional but recommended)
1. Click **"Outbound Rules"** on the left
2. Repeat steps from Step 3

## Option 3: Quick PowerShell Command

1. Press **Windows + X**
2. Select **"Windows PowerShell (Admin)"** or **"Terminal (Admin)"**
3. Click **"Yes"** on the UAC prompt
4. Paste this command:
```powershell
netsh advfirewall firewall add rule name="Mysore Palace Backend" dir=in action=allow protocol=TCP localport=5000
```
5. Press **Enter**
6. You should see: "Ok."

## Verify It Worked

After opening the firewall, test with this command:
```powershell
curl http://10.18.4.167:5000/api/health
```

**Success looks like:**
```json
{"success":true,"message":"Server is running","timestamp":"..."}
```

**Failure looks like:**
```
Unable to connect to the remote server
```

## After Firewall is Open

Your ESP32 should now work! You'll see:
- **ESP32 Serial Monitor:** POST Status: 200 or 201
- **Admin Dashboard:** Kalyana_Mantapa card appears with your data

## Still Not Working?

If you've opened the firewall and it still doesn't work:
1. Make sure ESP32 is on the same WiFi network
2. Verify your computer's IP hasn't changed (run `ipconfig`)
3. Restart your ESP32
4. Check the ESP32 code has the correct URL: `http://10.18.4.167:5000/api/crowd/data`
