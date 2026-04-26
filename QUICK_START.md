# ⚡ Quick Start Guide - 5 Minutes to Running App

## 🛑 Prerequisites Check
Before starting, you need:
- ✅ **Node.js** installed (https://nodejs.org/)
- ✅ **PostgreSQL** installed (https://www.postgresql.org/)
- ✅ **Git** (optional, already have the code)

---

## 📋 Step-by-Step Setup (Windows)

### Step 1: Install Node.js (5 minutes)
1. Go to https://nodejs.org/
2. Download **LTS Version** (e.g., v20.x)
3. Run installer → Next → Next → Install
4. **Restart your PowerShell/Terminal completely**
5. Verify:
   ```powershell
   node --version
   npm --version
   ```

### Step 2: Install PostgreSQL (10 minutes)
1. Go to https://www.postgresql.org/download/
2. Download PostgreSQL 14 or 15
3. Run installer → Set password (remember it!) → Install
4. Verify:
   ```powershell
   psql --version
   ```

---

## 🚀 Run the Application

### Method 1: Automatic Setup (Recommended)

**In PowerShell as Administrator:**

```powershell
cd "c:\SMB APP"
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
.\setup.ps1
```

This will:
- ✅ Check Node.js/npm
- ✅ Install backend dependencies
- ✅ Install mobile app dependencies  
- ✅ Create `.env` files
- ✅ Guide you through next steps

### Method 2: Manual Setup

#### Terminal 1 - Setup & Start Backend:
```powershell
# Navigate to project
cd "c:\SMB APP"

# Create database
createdb smb_listing

# Load schema
psql smb_listing -f backend\database\schema.sql

# Go to backend
cd backend

# Install dependencies
npm install

# Start server
npm run dev
```

**Output should show:**
```
Server is running on port 3000
```

#### Terminal 2 - Setup & Start Mobile App:
```powershell
cd "c:\SMB APP\mobile-app"

npm install

npm start
```

**Output should show:**
```
Connected to Metro Bundler
Expo QR Code...
```

---

## 📱 Test the App

### On Web Browser (Easiest)
1. When Expo shows `Press 'w' for web`
2. Press `w` or go to http://localhost:19006
3. App opens in Google Chrome

### On Mobile (with Expo Go app)
1. **iOS**: Download "Expo Go" from App Store
2. **Android**: Download "Expo Go" from Play Store
3. Scan QR code from Expo terminal
4. App loads on your phone

---

## 👤 Test Login

Once app is running:

### Test as Listing User (Browse Businesses)
```
Phone:     9876543210
OTP:       123456 (any 6 digits in development)
User Type: Listing User (auto-selected)
```

**See:**
- Browse listings
- Watch ads
- Search by category
- Click WhatsApp to contact

### Test as Business Customer (Manage Listing)
```
Phone:     9876543211  
OTP:       123456
User Type: Business Customer (select on registration)
```

**See:**
- Create/manage listings
- View analytics charts
- Track WhatsApp inquiries
- Receive expiry alerts

### Test as Admin (Dashboard)
```
Phone:     9876543212
OTP:       123456
User Type: Admin (special account)
```

**See:**
- System statistics
- Top businesses chart
- Expiry alerts
- System health status

---

## 🔧 Update Environment Variables

Edit these files to add your actual API keys:

### Backend Configuration
File: `backend/.env`

```env
# Database (Update with your PostgreSQL password)
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/smb_listing

# Twilio OTP (Get from https://www.twilio.com)
TWILIO_ACCOUNT_SID=your_actual_sid
TWILIO_AUTH_TOKEN=your_actual_token
TWILIO_PHONE_NUMBER=+1234567890

# WhatsApp API (Get from Meta)
WHATSAPP_BUSINESS_ACCOUNT_ID=your_id
WHATSAPP_BUSINESS_PHONE_ID=your_phone_id
WHATSAPP_BUSINESS_ACCESS_TOKEN=your_token

# Security
JWT_SECRET=change_this_to_random_string_123456
```

### Mobile App Configuration
File: `mobile-app/.env`

```env
API_BASE_URL=http://localhost:3000/api
```

---

## 📊 Verify Everything is Working

### Backend API Test
```powershell
# In PowerShell
Invoke-WebRequest -Uri "http://localhost:3000/api/health"

# Should return:
# {"status":"API is running"}
```

### Database Connection Test
```powershell
psql smb_listing -c "SELECT COUNT(*) FROM users;"

# Should return:
# count
# -------
#     0
# (1 row)
```

### Check Services Running
```powershell
# Backend on port 3000
Get-NetTCPConnection -LocalPort 3000 2>$null | Select-Object OwningProcess

# Mobile on port 19006
Get-NetTCPConnection -LocalPort 19006 2>$null | Select-Object OwningProcess
```

---

## 🆘 Troubleshooting

### "npm command not found"
**Solution:** Node.js not installed or PowerShell not restarted after installation
```powershell
# Restart PowerShell completely (close and reopen)
node --version  # Should show v20.x.x or similar
```

### "Port 3000 already in use"
**Solution:** Kill the process
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Or change port in backend/.env:
# PORT=3001
```

### "Database connection refused"
**Solution:** PostgreSQL not running
```powershell
# Check if PostgreSQL is running
Get-Service "PostgreSQL*"

# If not, start it (Windows Services)
# OR reinstall PostgreSQL
```

### "EXPO not found"
**Solution:** Install globally
```powershell
npm install -g expo-cli

# Then in mobile-app folder
expo start
```

### "localhost:19006 not loading"
**Solution:** Port in use or Expo server crashed
```powershell
# Kill all node processes
Get-Process node | Stop-Process -Force

# Clear Expo cache and restart
cd mobile-app
expo start --clear
```

---

## 📚 Next: Learn the Architecture

Once running, check these files:

- **RUN_GUIDE.md** - Detailed run instructions
- **APP_FEATURES.md** - All features & screens
- **API.md** - Backend API documentation
- **DATABASE.md** - Database schema
- **USER_FLOWS.md** - User interaction flows

---

## ✅ Summary

```
✓ Install Node.js
✓ Install PostgreSQL  
✓ Run setup.ps1
✓ Setup database (createdb smb_listing)
✓ Start backend (npm run dev)
✓ Start mobile app (npm start)
✓ Access http://localhost:19006
✓ Login as test user (9876543210, OTP: 123456)
✓ Explore all features!
```

---

## 🎉 You're Done!

Your Small Business Listing App is now running! 

**What's Working:**
- ✅ Full authentication system
- ✅ Three user types with different dashboards
- ✅ Business listing management
- ✅ Analytics & reporting
- ✅ Click tracking
- ✅ Admin controls
- ✅ WhatsApp integration ready

**Enjoy exploring! 🚀**
