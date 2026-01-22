@echo off
echo ========================================
echo   ngrok Tunnel Startup Script
echo   Mysore Palace Application
echo ========================================
echo.

echo This script will help you start ngrok tunnels for both backend and frontend.
echo You need to run ngrok in TWO SEPARATE terminals.
echo.

echo STEP 1: Start Backend Tunnel
echo -----------------------------
echo Open a NEW terminal and run:
echo    cd C:\ngrok
echo    .\ngrok http 5000
echo.
echo Copy the HTTPS URL (e.g., https://abc123.ngrok-free.app)
echo.

set /p BACKEND_URL="Paste your backend ngrok URL here: "
echo.
echo Backend URL saved: %BACKEND_URL%
echo.

echo STEP 2: Start Frontend Tunnel
echo -----------------------------
echo Open ANOTHER NEW terminal and run:
echo    cd C:\ngrok
echo    .\ngrok http 3000
echo.
echo Copy the HTTPS URL (e.g., https://xyz789.ngrok-free.app)
echo.

set /p FRONTEND_URL="Paste your frontend ngrok URL here: "
echo.
echo Frontend URL saved: %FRONTEND_URL%
echo.

echo ========================================
echo   Your ngrok URLs
echo ========================================
echo Backend:  %BACKEND_URL%
echo Frontend: %FRONTEND_URL%
echo ========================================
echo.

echo NEXT STEPS:
echo.
echo 1. Update ESP32 code:
echo    const char *SERVER_URL = "%BACKEND_URL%/api/crowd/data";
echo.
echo 2. Update QR codes:
echo    - Login to admin panel at: %FRONTEND_URL%
echo    - Go to QR Code Generator
echo    - Set Base URL to: %FRONTEND_URL%
echo    - Download all QR codes
echo.

echo Press any key to save these URLs to a file...
pause > nul

echo # ngrok URLs > ngrok-urls.txt
echo Generated on: %date% %time% >> ngrok-urls.txt
echo. >> ngrok-urls.txt
echo Backend URL:  %BACKEND_URL% >> ngrok-urls.txt
echo Frontend URL: %FRONTEND_URL% >> ngrok-urls.txt
echo. >> ngrok-urls.txt
echo ESP32 Configuration: >> ngrok-urls.txt
echo const char *SERVER_URL = "%BACKEND_URL%/api/crowd/data"; >> ngrok-urls.txt
echo. >> ngrok-urls.txt
echo QR Code Base URL: %FRONTEND_URL% >> ngrok-urls.txt

echo.
echo ✓ URLs saved to ngrok-urls.txt
echo.
echo Keep the ngrok terminals running!
echo Press any key to exit...
pause > nul
