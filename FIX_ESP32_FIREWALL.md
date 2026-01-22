# 🔥 Fix ESP32 Connection - Firewall Issue

## Problem

Backend is running on `0.0.0.0:5000` but ESP32 can't connect.

**Reason:** Windows Firewall is blocking external connections to port 5000.

---

## ✅ Solution: Add Firewall Rule

**Run PowerShell as Administrator** and execute:

```powershell
netsh advfirewall firewall add rule name="Node.js Server Port 5000" dir=in action=allow protocol=TCP localport=5000
```

**Expected output:**
```
Ok.
```

---

## 🧪 Test After Adding Rule

**From your PC:**
```powershell
curl http://10.115.191.201:5000/api/health
```

Should return:
```json
{"success":true,"message":"Server is running"}
```

---

## 🚀 Then Re-upload ESP32 Sketch

After adding the firewall rule:
1. **Reset ESP32** (press reset button)
2. **Watch Serial Monitor**

**Expected output:**
```
🚀 Sending data to: http://10.115.191.201:5000/api/crowd/data
📨 HTTP Response Code: 201
✅ Success!
```

---

## Alternative: Temporarily Disable Firewall (For Testing Only)

**Not recommended for production**, but for quick testing:

1. Open Windows Defender Firewall
2. Click "Turn Windows Defender Firewall on or off"
3. Turn off for Private networks
4. Test ESP32
5. **Turn firewall back on!**

---

## 🎯 Permanent Solution

Add the firewall rule above - it's safe and allows only port 5000 for your backend server.

---

**Run the firewall command as Administrator now!** 🚀
