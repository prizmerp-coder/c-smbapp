# Small Business Listing App - PowerShell Setup Script
# Run: powershell -ExecutionPolicy Bypass -File "setup.ps1"

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "SMB Listing App - Setup Script" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "[1/6] Checking Node.js installation..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install from: https://nodejs.org/" -ForegroundColor Red
    Write-Host "After installation, restart PowerShell and run this script again." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green

# Check npm
Write-Host "[2/6] Checking npm installation..." -ForegroundColor Yellow
$npmVersion = npm --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ ERROR: npm is not installed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}
Write-Host "✅ npm found: $npmVersion" -ForegroundColor Green

# Check PostgreSQL (Optional)
Write-Host "[3/6] Checking PostgreSQL (optional)..." -ForegroundColor Yellow
$psqlVersion = psql --version 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ PostgreSQL found: $psqlVersion" -ForegroundColor Green
} else {
    Write-Host "⚠️  WARNING: PostgreSQL not found" -ForegroundColor Yellow
    Write-Host "Install from: https://www.postgresql.org/download/" -ForegroundColor Yellow
}

# Setup Backend
Write-Host ""
Write-Host "[4/6] Setting up Backend..." -ForegroundColor Yellow
Set-Location backend
if (!(Test-Path "node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    npm install
}
Set-Location ..
Write-Host "✅ Backend ready" -ForegroundColor Green

# Setup Mobile App
Write-Host ""
Write-Host "[5/6] Setting up Mobile App..." -ForegroundColor Yellow
Set-Location mobile-app
if (!(Test-Path "node_modules")) {
    Write-Host "Installing mobile app dependencies..." -ForegroundColor Yellow
    npm install
}
Set-Location ..
Write-Host "✅ Mobile app ready" -ForegroundColor Green

# Create environment files
Write-Host ""
Write-Host "[6/6] Creating environment files..." -ForegroundColor Yellow

$backendEnv = @"
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:password@localhost:5432/smb_listing
JWT_SECRET=dev_secret_key_change_in_production
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=+1234567890
WHATSAPP_BUSINESS_ACCOUNT_ID=your_whatsapp_id
WHATSAPP_BUSINESS_PHONE_ID=your_phone_id
WHATSAPP_BUSINESS_ACCESS_TOKEN=your_token
"@

if (!(Test-Path "backend\.env")) {
    $backendEnv | Out-File "backend\.env" -Encoding UTF8
    Write-Host "✅ Created backend\.env (Please update with your credentials)" -ForegroundColor Green
}

$mobileEnv = @"
API_BASE_URL=http://localhost:3000/api
"@

if (!(Test-Path "mobile-app\.env")) {
    $mobileEnv | Out-File "mobile-app\.env" -Encoding UTF8
    Write-Host "✅ Created mobile-app\.env" -ForegroundColor Green
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Setup Complete! ✅" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "IMPORTANT: Before running the app, you need:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. PostgreSQL installed (https://www.postgresql.org/download/)" -ForegroundColor White
Write-Host ""
Write-Host "2. Update backend\.env with:" -ForegroundColor White
Write-Host "   - PostgreSQL credentials (username, password)" -ForegroundColor Gray
Write-Host "   - Twilio API keys (for OTP)" -ForegroundColor Gray
Write-Host "   - WhatsApp Business API keys" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Create PostgreSQL database:" -ForegroundColor White
Write-Host "   createdb smb_listing" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Load database schema:" -ForegroundColor White
Write-Host "   psql smb_listing < backend\database\schema.sql" -ForegroundColor Gray
Write-Host ""
Write-Host "THEN run these commands in separate PowerShell windows:" -ForegroundColor Cyan
Write-Host ""
Write-Host "TERMINAL 1 - Backend:" -ForegroundColor White
Write-Host "   cd backend" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "TERMINAL 2 - Mobile App:" -ForegroundColor White
Write-Host "   cd mobile-app" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "Then press 'i' for iOS, 'a' for Android, or 'w' for Web" -ForegroundColor Green
Write-Host ""
Write-Host "💡 TIP: Check RUN_GUIDE.md for detailed instructions" -ForegroundColor Cyan
Write-Host ""

Read-Host "Press Enter to close"
