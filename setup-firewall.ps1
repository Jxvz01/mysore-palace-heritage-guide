# Mysore Palace - Firewall Configuration Script
# Run this script as Administrator to allow network access

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Mysore Palace - Firewall Configuration" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERROR: This script must be run as Administrator!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Right-click on PowerShell and select 'Run as Administrator', then run this script again." -ForegroundColor Yellow
    Write-Host ""
    pause
    exit 1
}

Write-Host "Adding firewall rules..." -ForegroundColor Yellow
Write-Host ""

try {
    # Add rule for Frontend (Port 3000)
    Write-Host "[1/2] Adding rule for Frontend (Port 3000)..." -ForegroundColor White
    netsh advfirewall firewall add rule name="Mysore Palace Frontend" dir=in action=allow protocol=TCP localport=3000 | Out-Null
    Write-Host "✓ Frontend rule added successfully" -ForegroundColor Green
    
    # Add rule for Backend (Port 5000)
    Write-Host "[2/2] Adding rule for Backend (Port 5000)..." -ForegroundColor White
    netsh advfirewall firewall add rule name="Mysore Palace Backend" dir=in action=allow protocol=TCP localport=5000 | Out-Null
    Write-Host "✓ Backend rule added successfully" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "SUCCESS! Firewall configured." -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    
    # Display network information
    Write-Host "Your PC's IP Addresses:" -ForegroundColor Yellow
    $ipAddresses = Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike "127.*" } | Select-Object -ExpandProperty IPAddress
    foreach ($ip in $ipAddresses) {
        Write-Host "  • http://${ip}:3000" -ForegroundColor Cyan
    }
    
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Yellow
    Write-Host "1. Make sure your phone is on the SAME WiFi network as this PC" -ForegroundColor White
    Write-Host "2. On your phone, open one of the URLs above" -ForegroundColor White
    Write-Host "3. Or scan a QR code generated from the admin panel" -ForegroundColor White
    
} catch {
    Write-Host ""
    Write-Host "ERROR: Failed to add firewall rules" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    pause
    exit 1
}

Write-Host ""
pause
