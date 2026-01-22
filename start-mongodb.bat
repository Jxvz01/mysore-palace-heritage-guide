@echo off
echo Starting MongoDB service...
echo This requires administrator privileges.
echo.

net start MongoDB

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo MongoDB started successfully!
    echo ========================================
    echo.
) else (
    echo.
    echo ========================================
    echo Failed to start MongoDB
    echo Please run this script as Administrator
    echo ========================================
    echo.
)

pause
