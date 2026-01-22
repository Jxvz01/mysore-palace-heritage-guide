@echo off
echo ========================================
echo   ngrok Quick Start Helper
echo   Mysore Palace Application
echo ========================================
echo.
echo This script will help you track your ngrok setup.
echo.
echo BEFORE RUNNING ngrok, make sure you have:
echo.
echo [1] Downloaded ngrok from: https://ngrok.com/download
echo [2] Extracted ngrok.exe to: C:\ngrok\
echo [3] Got your authtoken from: https://dashboard.ngrok.com/get-started/your-authtoken
echo [4] Authenticated ngrok with: ngrok config add-authtoken YOUR_TOKEN
echo.
pause
echo.
echo ========================================
echo   STEP 1: Start Your Local Servers
echo ========================================
echo.
echo You need to open 3 SEPARATE terminals and run:
echo.
echo Terminal 1 - MongoDB:
echo    cd "c:\Users\Shubha\Desktop\Mysore palace"
echo    .\start-mongodb.bat
echo.
echo Terminal 2 - Backend:
echo    cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
echo    npm start
echo.
echo Terminal 3 - Frontend:
echo    cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
echo    npm run dev
echo.
echo Press any key after all 3 servers are running...
pause > nul
echo.
echo ========================================
echo   STEP 2: Start ngrok Tunnels
echo ========================================
echo.
echo Now open 2 MORE terminals and run:
echo.
echo Terminal 4 - Backend Tunnel:
echo    cd C:\ngrok
echo    .\ngrok http 5000
echo.
echo Terminal 5 - Frontend Tunnel:
echo    cd C:\ngrok
echo    .\ngrok http 3000
echo.
echo Press any key after both ngrok tunnels are running...
pause > nul
echo.
echo ========================================
echo   STEP 3: Save Your URLs
echo ========================================
echo.
echo From the ngrok terminals, copy the HTTPS URLs:
echo.

set /p BACKEND_URL="Paste your BACKEND ngrok URL (https://...): "
set /p FRONTEND_URL="Paste your FRONTEND ngrok URL (https://...): "

echo.
echo ========================================
echo   Your ngrok Configuration
echo ========================================
echo.
echo Backend URL:  %BACKEND_URL%
echo Frontend URL: %FRONTEND_URL%
echo.
echo ========================================
echo   STEP 4: ESP32 Configuration
echo ========================================
echo.
echo Open Arduino IDE and edit:
echo    c:\Users\Shubha\Desktop\Mysore palace\sketch_dec28a\sketch_dec28a.ino
echo.
echo Change line 12 to:
echo    const char *SERVER_URL = "%BACKEND_URL%/api/crowd/data";
echo.
echo Then upload to ESP32.
echo.
echo ========================================
echo   STEP 5: Update QR Codes
echo ========================================
echo.
echo 1. Open browser and go to: %FRONTEND_URL%
echo 2. Login as admin
echo 3. Go to QR Code Generator
echo 4. Set Base URL to: %FRONTEND_URL%
echo 5. Download all QR codes
echo.
echo ========================================
echo   Saving Configuration
echo ========================================
echo.

echo # ngrok Configuration > ngrok-config.txt
echo Generated: %date% %time% >> ngrok-config.txt
echo. >> ngrok-config.txt
echo Backend URL:  %BACKEND_URL% >> ngrok-config.txt
echo Frontend URL: %FRONTEND_URL% >> ngrok-config.txt
echo. >> ngrok-config.txt
echo ESP32 Configuration: >> ngrok-config.txt
echo const char *SERVER_URL = "%BACKEND_URL%/api/crowd/data"; >> ngrok-config.txt
echo. >> ngrok-config.txt
echo QR Code Base URL: %FRONTEND_URL% >> ngrok-config.txt
echo. >> ngrok-config.txt
echo Test URLs: >> ngrok-config.txt
echo Backend Health: %BACKEND_URL%/api/health >> ngrok-config.txt
echo Frontend: %FRONTEND_URL% >> ngrok-config.txt

echo.
echo ✓ Configuration saved to: ngrok-config.txt
echo.
echo ========================================
echo   Test Your Setup
echo ========================================
echo.
echo Backend Health Check:
echo    %BACKEND_URL%/api/health
echo.
echo Frontend Website:
echo    %FRONTEND_URL%
echo.
echo ========================================
echo   IMPORTANT REMINDERS
echo ========================================
echo.
echo ✓ Keep all 5 terminals running
echo ✓ If you restart ngrok, URLs will change
echo ✓ Update ESP32 and QR codes if URLs change
echo ✓ Free ngrok shows warning page (click "Visit Site")
echo.
echo Press any key to exit...
pause > nul
