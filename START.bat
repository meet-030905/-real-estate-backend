@echo off
echo ============================================
echo   Real Estate Platform - Network Mode
echo ============================================
echo.

REM Get IP address
echo Finding your IP address...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do (
    set IP=%%a
)
set IP=%IP: =%
echo Your IP Address: %IP%
echo.

REM Start backend in a new window
start "Backend Server (Port 5000)" cmd /k "npm start"

REM Wait 3 seconds for backend to initialize
timeout /t 3 /nobreak > nul

REM Start frontend in a new window
start "Frontend Server (Port 3000)" cmd /k "cd ..\real-estate-frontend && npm run dev"

echo.
echo ============================================
echo   BOTH SERVERS ARE RUNNING!
echo ============================================
echo.
echo YOUR LAPTOP (Admin - You):
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo.
echo ============================================
echo   SHARE THESE URLs WITH YOUR TEAM:
echo ============================================
echo.
echo AMAN's LAPTOP (User Panel):
echo   Open browser: http://%IP%:3000
echo   Login as: User role
echo.
echo VICKY's LAPTOP (Broker Panel):
echo   Open browser: http://%IP%:3000
echo   Login as: Broker role
echo.
echo ============================================
echo   IMPORTANT: All 3 laptops must be on
echo   the SAME WiFi network!
echo ============================================
echo.
echo Close the two new windows to stop servers.
pause
