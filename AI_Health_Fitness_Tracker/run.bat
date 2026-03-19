@echo off
echo =========================================
echo  Starting AI Health & Fitness Tracker
echo =========================================

echo Installing dependencies (if missing)...
pip install -r requirements.txt

echo.
echo Starting Flask Backend Server...
start "FitAI Backend" cmd /k "cd backend && python app.py"

echo.
echo Waiting for backend to initialize...
timeout /t 3 /nobreak >nul

echo.
echo Launching Frontend...
start "" "frontend\index.html"

echo.
echo Application started! Close the backend terminal to stop the server.
