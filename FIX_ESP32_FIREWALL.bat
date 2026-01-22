@echo off
echo ========================================
echo ESP32 Firewall Fix for Mysore Palace
echo ========================================
echo.
echo This script will open port 5000 to allow ESP32 to connect to your backend.
echo.

REM Add inbound rule for port 5000
echo Adding inbound firewall rule...
netsh advfirewall firewall add rule name="Mysore Palace Backend - Port 5000" dir=in action=allow protocol=TCP localport=5000

if %ERRORLEVEL% EQU 0 (
    echo ✅ Inbound rule added successfully!
) else (
    echo ❌ Failed to add inbound rule. Make sure you run as Administrator!
    goto :error
)

REM Add outbound rule for port 5000
echo Adding outbound firewall rule...
netsh advfirewall firewall add rule name="Mysore Palace Backend - Port 5000 Out" dir=out action=allow protocol=TCP localport=5000

if %ERRORLEVEL% EQU 0 (
    echo ✅ Outbound rule added successfully!
) else (
    echo ❌ Failed to add outbound rule.
    goto :error
)

echo.
echo ========================================
echo ✅ SUCCESS! Firewall configured!
echo ========================================
echo.
echo Your ESP32 can now connect to:
echo http://192.168.100.1:5000/api/crowd/data
echo.
echo Alternative IPs (if first doesn't work):
echo http://172.26.86.201:5000/api/crowd/data
echo http://192.168.174.1:5000/api/crowd/data
echo.
pause
exit /b 0

:error
echo.
echo ========================================
echo ❌ FAILED!
echo ========================================
echo.
echo Please run this script as Administrator:
echo 1. Right-click on this file
echo 2. Select "Run as administrator"
echo.
pause
exit /b 1
