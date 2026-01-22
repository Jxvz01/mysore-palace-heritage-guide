@echo off
:: Mysore Palace - Permanent Firewall Fix for ESP32
:: Run this as Administrator to permanently allow ESP32 connections

echo ========================================
echo Mysore Palace - Firewall Configuration
echo ========================================
echo.

:: Check for admin privileges
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script requires Administrator privileges!
    echo.
    echo Right-click this file and select "Run as Administrator"
    echo.
    pause
    exit /b 1
)

echo Running with Administrator privileges...
echo.

:: Remove any existing rules to avoid conflicts
echo [1/3] Removing old firewall rules...
netsh advfirewall firewall delete rule name="Mysore Palace Backend - Port 5000" >nul 2>&1
netsh advfirewall firewall delete rule name="Node.js Server Port 5000" >nul 2>&1
echo Done.

:: Add permanent firewall rule for all profiles
echo.
echo [2/3] Adding permanent firewall rule for port 5000...
netsh advfirewall firewall add rule name="Mysore Palace Backend - Port 5000" dir=in action=allow protocol=TCP localport=5000 profile=any

if %errorLevel% equ 0 (
    echo SUCCESS: Firewall rule added!
) else (
    echo ERROR: Failed to add firewall rule.
    pause
    exit /b 1
)

:: Verify the rule
echo.
echo [3/3] Verifying firewall rule...
netsh advfirewall firewall show rule name="Mysore Palace Backend - Port 5000"

echo.
echo ========================================
echo Configuration Complete!
echo ========================================
echo.
echo Port 5000 is now PERMANENTLY open for:
echo - ESP32 devices
echo - Mobile devices
echo - Any device on your network
echo.
echo Backend Server: http://10.181.71.201:5000
echo Frontend Server: http://10.181.71.201:3000
echo.
echo You can now upload your ESP32 sketch and it should connect successfully!
echo.
pause
