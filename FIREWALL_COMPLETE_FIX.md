# 🔥 Complete Firewall Fix for ESP32

## Quick Solution: Temporarily Disable Firewall

**For immediate testing:**

1. **Open Windows Security**
   - Press `Win + I` → Windows Security → Firewall & network protection

2. **Turn off Private network firewall**
   - Click "Private network"
   - Turn off "Windows Defender Firewall"

3. **Test ESP32**
   - Reset ESP32
   - Check Serial Monitor
   - Should see: `HTTP Response Code: 201`

4. **Turn firewall back on after testing**

---

## Permanent Solution: Add Firewall Rules

**Run these commands in PowerShell as Administrator:**

### Inbound Rule
```powershell
New-NetFirewallRule -DisplayName "Node.js Backend Port 5000" -Direction Inbound -LocalPort 5000 -Protocol TCP -Action Allow
```

### Outbound Rule (if needed)
```powershell
New-NetFirewallRule -DisplayName "Node.js Backend Port 5000 Out" -Direction Outbound -LocalPort 5000 -Protocol TCP -Action Allow
```

### Allow Node.js Program
```powershell
New-NetFirewallRule -DisplayName "Node.js Application" -Direction Inbound -Program "C:\Program Files\nodejs\node.exe" -Action Allow
```

---

## Alternative: Use Windows Firewall GUI

1. **Open Windows Defender Firewall**
   - Search "Windows Defender Firewall" in Start menu

2. **Click "Advanced settings"**

3. **Inbound Rules** → **New Rule**
   - Rule Type: **Port**
   - Protocol: **TCP**
   - Specific local ports: **5000**
   - Action: **Allow the connection**
   - Profile: Check **Private** and **Public**
   - Name: **Node.js Backend Port 5000**

4. **Click Finish**

---

## 🧪 Test Connection

After adding rules:

```powershell
# From your PC
curl http://10.115.191.201:5000/api/health

# Should return
{"success":true,"message":"Server is running"}
```

---

## 🚀 Quick Test (Recommended)

**Just turn off the firewall temporarily:**
1. Windows Security → Firewall → Private network → OFF
2. Test ESP32
3. Turn firewall back ON
4. Add proper rules later

---

**Try turning off the Private network firewall first!** It's the fastest way to test. 🔥
