@echo off
echo ========================================
echo ESP32 Access - Firewall Configuration
echo ========================================
echo.
echo This script will configure Windows Firewall to allow
echo ESP32 devices to connect to the backend server on port 5000.
echo.
echo NOTE: This requires Administrator privileges!
echo.
pause

echo.
echo [1/3] Adding firewall rule for port 5000...
netsh advfirewall firewall add rule name="Mysore Palace Backend - Port 5000" dir=in action=allow protocol=TCP localport=5000

if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Firewall rule added successfully!
) else (
    echo [ERROR] Failed to add firewall rule. Make sure you run this as Administrator.
    pause
    exit /b 1
)

echo.
echo [2/3] Verifying firewall rule...
netsh advfirewall firewall show rule name="Mysore Palace Backend - Port 5000"

echo.
echo [3/3] Testing backend accessibility...
curl http://10.181.71.201:5000/api/health

echo.
echo ========================================
echo Configuration Complete!
echo ========================================
echo.
echo Your backend server is now accessible to ESP32 devices at:
echo http://10.181.71.201:5000
echo.
echo Next steps:
echo 1. Upload the updated sketch to your ESP32
echo 2. Monitor the Serial output
echo 3. You should see HTTP 200 responses
echo.
pause
