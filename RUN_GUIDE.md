# 🚀 Small Business Listing App - Run Guide

## ⚠️ Prerequisites Installation

### Step 1: Install Node.js
1. Go to https://nodejs.org/
2. Download **LTS version** (v18 or v20)
3. Run installer and follow prompts
4. Verify installation:
   ```
   node --version
   npm --version
   ```

### Step 2: Install PostgreSQL
1. Go to https://www.postgresql.org/download/
2. Download and install PostgreSQL 14+
3. Remember your password during installation
4. Verify: Open pgAdmin or psql terminal

### Step 3: Install Expo CLI (for Mobile App)
```bash
npm install -g expo-cli
```

---

## 🛠️ Setup & Run Application

### Backend Setup (API Server)

```bash
# 1. Navigate to backend
cd "c:\SMB APP\backend"

# 2. Install dependencies
npm install

# 3. Create environment file
# Copy .env.example to .env and update with:
# - DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/smb_listing
# - JWT_SECRET=your_secure_key_here
# - TWILIO_ACCOUNT_SID=your_twilio_sid
# - TWILIO_AUTH_TOKEN=your_twilio_token
# - TWILIO_PHONE_NUMBER=+1234567890

# 4. Create & Setup Database
createdb smb_listing
psql smb_listing < database\schema.sql

# 5. Start Backend Server
npm run dev
# Server runs on http://localhost:3000
```

### Mobile App Setup (React Native)

```bash
# 1. Open NEW terminal/PowerShell
cd "c:\SMB APP\mobile-app"

# 2. Install dependencies
npm install

# 3. Create .env file with:
# API_BASE_URL=http://localhost:3000/api

# 4. Start Expo Development Server
npm start

# 5. In Expo terminal:
# - Press 'i' for iOS Simulator
# - Press 'a' for Android Emulator
# - Press 'w' for Web browser
# Or scan QR code with Expo Go app on your phone
```

---

## 📱 App Features to Test

### 1. **Splash Screen** (Auto-loads)
- Shows SMB Listing Logo
- Loading indicator
- Auto-redirects after 2 seconds

### 2. **Login Screen**
- Enter 10-digit mobile number
- Click "Send OTP"
- Or Register as new user

### 3. **OTP Verification**
- Enter 6-digit code
- Verify and login
- Or resend in 5 minutes

### 4. **Registration** (New Users)
- Choose user type:
  - Listing User (browse businesses)
  - Business Customer (manage listings)
  - Admin (view dashboard)
- Fill required fields: Phone, First Name
- Optional fields: Email, Address, City
- Verify OTP after registration

### 5. **Listing User Dashboard**
- **Browse Listings Tab**:
  - View Advertisements (10-15 sec)
  - After ads, see business listings
  - Business Name, Details, Remarks
  - WhatsApp button to contact
  
- **Search Tab**:
  - Select category
  - Filter and search
  
- **Profile Tab**:
  - View account info
  - Edit profile
  - Logout

### 6. **Business Customer Dashboard**
- **My Listings Tab**:
  - View active businesses
  - Create new listing
  - Edit existing listings
  - See expiry dates
  - Premium badge if upgraded
  
- **Analytics Tab**:
  - Toggle Weekly/Monthly
  - View total clicks
  - WhatsApp inquiries count
  - View click trends chart
  - Details: Calls, Emails, Views
  
- **Profile Tab**:
  - Edit business info
  - Change password
  - Logout

### 7. **Admin Dashboard**
- **System Statistics**:
  - Total Users
  - Active Businesses
  - Total Listings
  - Total System Clicks
  
- **Top Businesses Chart**:
  - Bar chart of top performers
  - Ordered by clicks
  
- **Business Expiry Alerts**:
  - List businesses expiring soon
  - 10-day advance warning
  - Marked with red flag
  
- **System Health**:
  - Database Status
  - OTP Service Status
  - WhatsApp API Status

---

## 🧪 Test Users (After Setup)

Use these phone numbers to test:

```
Listing User:      9876543210 (OTP: any 6 digits)
Business Customer: 9876543211
Admin:             9876543212
```

---

## 📊 Expected Screens

### User Flow:
```
Splash Screen
    ↓
Login/Registration
    ↓
OTP Verification
    ↓
Listing User / Business / Admin Dashboard
```

### Listing User Flow:
```
Browse Tab (with Ads) → Listings → Click WhatsApp → Send Message
    ↓
Search Tab → Select Category → Filter Listings
    ↓
Profile Tab → Edit/Logout
```

### Business Customer Flow:
```
My Listings Tab → Create/Edit Listing → Set Expiry
    ↓
Analytics Tab → View Charts → Click Trends
    ↓
Profile Tab → Edit Business Info
```

### Admin Flow:
```
Statistics Cards → Top Businesses Chart
    ↓
Expiry Alerts List
    ↓
System Health Status
```

---

## 🔧 Troubleshooting

### Node/npm not found
- Restart PowerShell/Terminal after installing Node.js
- Add Node to PATH if still not found

### Database connection error
- Ensure PostgreSQL is running
- Check DATABASE_URL format
- Verify postgres user password

### Expo error
- Clear cache: `expo start --clear`
- Delete node_modules: `rm -r node_modules`
- Reinstall: `npm install`

### Port already in use
- Backend uses 3000
- Change in .env: `PORT=3001`
- Kill process on port: `Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process`

### OTP not sending
- This is in development - just enter any 6 digits
- In production, configure Twilio

---

## 📱 Quick Start (After Prerequisites)

**Terminal 1 - Backend:**
```bash
cd "c:\SMB APP\backend"
npm install
npm run dev
```

**Terminal 2 - Mobile App:**
```bash
cd "c:\SMB APP\mobile-app"
npm install
npm start
```

Then select your platform (iOS/Android/Web in the Expo menu)

---

## 📚 API Endpoints (Backend Reference)

```
POST   /api/auth/send-otp        - Send OTP
POST   /api/auth/verify-otp      - Verify OTP
POST   /api/auth/register        - Register new user
GET    /api/listings             - Get all listings
GET    /api/listings/:id         - Get listing details
GET    /api/categories           - Get categories
GET    /api/advertisements       - Get ads
GET    /api/analytics/weekly     - Weekly stats
GET    /api/analytics/monthly    - Monthly stats
GET    /api/admin/dashboard      - Admin dashboard
```

---

## ✅ Next Steps

1. Install Node.js
2. Install PostgreSQL
3. Run backend server
4. Run mobile app
5. Login with test account
6. Explore features

Enjoy your Small Business Listing App! 🎉
