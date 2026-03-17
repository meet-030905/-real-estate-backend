@echo off
echo ========================================
echo  Real Estate Platform
echo  Starting Backend + Frontend
echo ========================================
echo.

REM Start backend
start "Backend - Port 5000" cmd /k "npm start"

REM Wait 3 seconds
timeout /t 3 /nobreak > nul

REM Start frontend
start "Frontend - Port 3000" cmd /k "cd ..\real-estate-frontend && npm run dev"

echo.
echo ========================================
echo  Both servers started!
echo  Backend: http://localhost:5000
echo  Frontend: http://localhost:3000
echo ========================================
echo.
echo Close the server windows when done.
pause
