@echo off
echo ========================================
echo Mysore Palace - Firewall Setup
echo ========================================
echo.
echo This will add firewall rules for ports 3000 and 5000
echo.

REM Check for admin privileges
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script must be run as Administrator!
    echo.
    echo Right-click this file and select "Run as administrator"
    echo.
    pause
    exit /b 1
)

echo Adding firewall rules...
echo.

REM Add Frontend rule
echo [1/2] Adding Frontend rule (Port 3000)...
netsh advfirewall firewall add rule name="Mysore Palace Frontend" dir=in action=allow protocol=TCP localport=3000 >nul 2>&1
if %errorLevel% equ 0 (
    echo [OK] Frontend rule added
) else (
    echo [SKIP] Frontend rule already exists or error occurred
)

REM Add Backend rule
echo [2/2] Adding Backend rule (Port 5000)...
netsh advfirewall firewall add rule name="Mysore Palace Backend" dir=in action=allow protocol=TCP localport=5000 >nul 2>&1
if %errorLevel% equ 0 (
    echo [OK] Backend rule added
) else (
    echo [SKIP] Backend rule already exists or error occurred
)

echo.
echo ========================================
echo SUCCESS! Firewall configured.
echo ========================================
echo.
echo Your WiFi IP address appears to be:
echo   http://10.123.147.201:3000
echo.
echo Try accessing this URL from your phone!
echo.
echo If it doesn't work, check:
echo 1. Phone is on the SAME WiFi network
echo 2. Windows Firewall is not blocking Node.js
echo.
pause
