@echo off
REM ============================================
REM Small Business Listing App - Auto Setup
REM Run this script to install and start the app
REM ============================================

echo.
echo ====================================
echo SMB Listing App - Setup Script
echo ====================================
echo.

REM Check Node.js Installation
echo [1/6] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, restart PowerShell and run this script again.
    pause
    exit /b 1
)
echo Node.js found: %NODE_VERSION%

REM Check npm Installation
echo [2/6] Checking npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: npm is not installed!
    echo Please ensure Node.js installation includes npm.
    pause
    exit /b 1
)
echo npm found: %NPM_VERSION%

REM Check PostgreSQL (optional for now)
echo [3/6] Checking PostgreSQL (optional)...
psql --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: PostgreSQL not found. Backend database won't work without it.
    echo Install from: https://www.postgresql.org/download/
) else (
    echo PostgreSQL found
)

REM Setup Backend
echo.
echo [4/6] Setting up Backend...
cd backend
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
)
cd ..
echo Backend ready.

REM Setup Mobile App
echo.
echo [5/6] Setting up Mobile App...
cd mobile-app
if not exist node_modules (
    echo Installing mobile app dependencies...
    call npm install
)
cd ..
echo Mobile app ready.

REM Create .env files if they don't exist
echo [6/6] Creating environment files...
if not exist backend\.env (
    echo Creating backend\.env...
    (
        echo NODE_ENV=development
        echo PORT=3000
        echo DATABASE_URL=postgresql://postgres:password@localhost:5432/smb_listing
        echo JWT_SECRET=dev_secret_key_change_in_production
        echo TWILIO_ACCOUNT_SID=your_twilio_sid
        echo TWILIO_AUTH_TOKEN=your_twilio_token
        echo TWILIO_PHONE_NUMBER=+1234567890
        echo WHATSAPP_BUSINESS_ACCOUNT_ID=your_whatsapp_id
        echo WHATSAPP_BUSINESS_PHONE_ID=your_phone_id
        echo WHATSAPP_BUSINESS_ACCESS_TOKEN=your_token
    ) > backend\.env
    echo Created backend\.env (Please update with your credentials)
)

if not exist mobile-app\.env (
    echo Creating mobile-app\.env...
    (
        echo API_BASE_URL=http://localhost:3000/api
    ) > mobile-app\.env
    echo Created mobile-app\.env
)

echo.
echo ====================================
echo Setup Complete! ✅
echo ====================================
echo.
echo Next steps:
echo.
echo IMPORTANT: Before running the app, you need:
echo.
echo 1. PostgreSQL installed (https://www.postgresql.org/download/)
echo 2. Update backend\.env with:
echo    - PostgreSQL credentials
echo    - Twilio API keys (for OTP)
echo    - WhatsApp Business API keys
echo.
echo 3. Create PostgreSQL database:
echo    createdb smb_listing
echo.
echo 4. Load database schema:
echo    psql smb_listing ^< backend\database\schema.sql
echo.
echo THEN run these commands in separate PowerShell windows:
echo.
echo TERMINAL 1 - Backend:
echo    cd backend
echo    npm run dev
echo.
echo TERMINAL 2 - Mobile App:
echo    cd mobile-app
echo    npm start
echo.
echo Then press 'i' for iOS, 'a' for Android, or 'w' for Web
echo.
pause
