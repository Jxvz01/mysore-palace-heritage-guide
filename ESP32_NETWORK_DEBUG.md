# 🔍 ESP32 Connection Troubleshooting

## Issue: ESP32 Still Getting "Connection Refused"

Even though:
- ✅ Firewall rule is added
- ✅ Backend is running on `0.0.0.0:5000`
- ✅ PC can access `http://10.115.191.201:5000`

**The ESP32 still can't connect.**

---

## 🎯 Most Likely Cause

**ESP32 and PC are on DIFFERENT WiFi networks!**

### Check This:

**ESP32 WiFi:**
```cpp
const char *WIFI_SSID = "test";
```

**Your PC WiFi:**
- Check which WiFi network your PC is connected to
- Press `Win + I` → Network & Internet → WiFi
- Is it connected to "test"?

---

## ✅ Solution 1: Connect PC to Same WiFi as ESP32

1. **Disconnect from current WiFi**
2. **Connect to "test" WiFi** (password: `jeevan1910`)
3. **Check new IP address:**
   ```powershell
   ipconfig | Select-String "IPv4"
   ```
4. **Update ESP32 code** with new IP
5. **Upload and test**

---

## ✅ Solution 2: Connect ESP32 to PC's WiFi

**Find your PC's current WiFi name:**
```powershell
netsh wlan show interfaces | Select-String "SSID"
```

**Update ESP32 code:**
```cpp
const char *WIFI_SSID = "YOUR_PC_WIFI_NAME";
const char *WIFI_PASS = "YOUR_PC_WIFI_PASSWORD";
```

**Keep SERVER_URL as:**
```cpp
const char *SERVER_URL = "http://10.115.191.201:5000/api/crowd/data";
```

---

## ✅ Solution 3: Use ngrok (Works Anywhere)

**Advantage:** ESP32 and PC don't need to be on same network!

**Update ESP32:**
```cpp
const char *SERVER_URL = "https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/api/crowd/data";
```

**But:** ngrok free tier might show warning page to ESP32.

---

## 🧪 Quick Test: Are They on Same Network?

**From ESP32 Serial Monitor, check the IP:**
```
WiFi connected
IP address: 192.168.x.x
```

**From PC, check your IP:**
```powershell
ipconfig
```

**They should be in the same subnet!**
- ESP32: `192.168.1.100` ✅
- PC: `192.168.1.50` ✅
- **Same network!**

OR

- ESP32: `192.168.1.100` ❌
- PC: `10.115.191.201` ❌
- **Different networks!**

---

## 🎯 Recommended Fix

**Connect your PC to the "test" WiFi network**, then:
1. Get new IP: `ipconfig`
2. Update ESP32 code with new IP
3. Upload and test

---

**Check which WiFi your PC is connected to right now!** 📡
