@echo off
echo Opening Windows Firewall for Mysore Palace Backend (Port 5000)...
echo.

REM Add inbound rule for port 5000
netsh advfirewall firewall add rule name="Mysore Palace Backend - Port 5000" dir=in action=allow protocol=TCP localport=5000

REM Add outbound rule for port 5000
netsh advfirewall firewall add rule name="Mysore Palace Backend - Port 5000 Out" dir=out action=allow protocol=TCP localport=5000

echo.
echo Firewall rules added successfully!
echo Your backend server on port 5000 is now accessible from other devices on your network.
echo.
echo Your computer's IP address is: 10.18.4.167
echo ESP32 should connect to: http://10.18.4.167:5000/api/crowd/data
echo.
pause
