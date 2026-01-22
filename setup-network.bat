@echo off
REM Setup Network Configuration for Mysore Palace
echo ========================================
echo Mysore Palace - Network Setup
echo ========================================
echo.

REM Get the current IP address
echo Detecting your network IP address...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set IP=%%a
    goto :found
)

:found
REM Trim leading spaces
for /f "tokens=* delims= " %%a in ("%IP%") do set IP=%%a

echo.
echo Your network IP address is: %IP%
echo.

REM Update the .env file
echo Updating frontend configuration...
(
echo # Backend API URL
echo # For local development on the same machine
echo # VITE_API_URL=http://localhost:5000
echo.
echo # For network access from other devices
echo VITE_API_URL=http://%IP%:5000
) > frontend\.env

echo.
echo ========================================
echo Configuration Complete!
echo ========================================
echo.
echo Your website will be accessible at:
echo   - On this PC: http://localhost:3000
echo   - On network:  http://%IP%:3000
echo.
echo Backend API will be at:
echo   - On this PC: http://localhost:5000
echo   - On network:  http://%IP%:5000
echo.
echo IMPORTANT: Make sure to:
echo 1. Restart both frontend and backend servers
echo 2. Ensure firewall rules are configured
echo 3. Connect your phone to the same WiFi network
echo.
echo ========================================
pause
