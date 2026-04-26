# Small Business Listing Mobile App

A comprehensive mobile application for listing and discovering small businesses with features like business search, advertisement display, OTP-based authentication, WhatsApp integration, and analytics dashboard.

## Features

### User Authentication
- Mobile number-based login and OTP verification
- Three user types: Business Customer, Listing User, and Admin
- User registration with required and optional fields

### Listing Management
- Browse business listings by category
- Search functionality for finding businesses
- WhatsApp integration for direct inquiries
- Default message template: "Hello I am interested in you product / service, Please send me details."

### Advertisement System
- 10-15 second advertisement display before showing listings (for Listing Users)
- Configurable ad display duration through database
- Ad rotation and management

### Analytics & Tracking
- Click tracking for each business
- Weekly and monthly analytics reports
- Admin dashboard for viewing business metrics
- Business expiry date alerts (10 days advance notice)

### User Roles

#### 1. Business Customer
- Register business with required details
- View analytics and click tracking
- Manage business listings
- Receive expiry alerts

#### 2. Listing User
- Browse business listings
- Search by category
- View advertisements
- Send WhatsApp inquiries

#### 3. Admin User
- Manage all businesses and users
- View analytics dashboard
- Configure advertisement settings
- Manage system parameters

## Project Structure

```
SMB APP/
├── mobile-app/               # React Native Frontend (Expo)
│   ├── src/
│   │   ├── screens/         # Screens/Pages
│   │   ├── components/      # Reusable components
│   │   ├── services/        # API services
│   │   ├── redux/           # State management
│   │   ├── navigation/      # Navigation config
│   │   └── utils/           # Utility functions
│   ├── app.json
│   └── package.json
│
├── backend/                  # Node.js Express API
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Route handlers
│   │   ├── models/          # Database models
│   │   ├── middleware/      # Middleware functions
│   │   ├── services/        # Business logic
│   │   ├── config/          # Configuration
│   │   └── utils/           # Utility functions
│   ├── database/
│   │   └── schema.sql       # Database schema
│   └── package.json
│
├── docs/                     # Documentation
│   ├── API.md              # API documentation
│   ├── DATABASE.md         # Database schema details
│   ├── SETUP.md            # Setup instructions
│   └── USER_FLOWS.md       # User flow diagrams
│
└── README.md
```

## Technology Stack

### Frontend
- **Framework**: React Native (Expo)
- **State Management**: Redux or Context API
- **Navigation**: React Navigation
- **HTTP Client**: Axios
- **UI Library**: React Native Paper or Native Base

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Cache**: Redis
- **OTP Service**: Twilio or Firebase Auth
- **Messaging**: WhatsApp Business API

### Database
- PostgreSQL for persistent data
- Redis for caching and session management

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- PostgreSQL
- Expo CLI (for mobile app development)
- Git

### Installation

#### 1. Clone the repository
```bash
cd "c:\SMB APP"
```

#### 2. Setup Backend
```bash
cd backend
npm install
# Configure .env file with database credentials
npm run dev
```

#### 3. Setup Mobile App
```bash
cd mobile-app
npm install
# or
expo install
expo start
```

#### 4. Setup Database
```bash
# Create database
createdb smb_listing

# Run migration
psql smb_listing < backend/database/schema.sql
```

## 📱 Build Demo APK for Mobile Testing

### Quick Start (Choose One)

**Option 1: Test on Phone Instantly (< 1 minute)**
```bash
cd mobile-app
npm install --legacy-peer-deps
npm start
# Install Expo Go app, scan QR code
```

**Option 2: Create Standalone APK (15 minutes)**
```bash
cd ..
demo-apk-builder.bat  # Windows batch file
# Or
.\demo-apk-builder.ps1  # PowerShell
```

**Option 3: Full Documentation**
```bash
Start: DEMO_APK_QUICK_START.md
Details: APK_BUILD_GUIDE.md
```

### Features to Test
- ✅ OTP Login/Verification
- ✅ Browse Business Listings
- ✅ Search by Category
- ✅ View Advertisements  
- ✅ WhatsApp Inquiries
- ✅ Admin Dashboard
- ✅ Navigate between screens

See [DEMO_APK_QUICK_START.md](DEMO_APK_QUICK_START.md) for detailed instructions.

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/smb_listing
JWT_SECRET=your_jwt_secret_key
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_number
WHATSAPP_BUSINESS_ACCOUNT_ID=your_whatsapp_id
WHATSAPP_BUSINESS_PHONE_ID=your_whatsapp_phone_id
WHATSAPP_BUSINESS_ACCESS_TOKEN=your_whatsapp_token
```

### Mobile App (.env)
```
API_BASE_URL=http://localhost:3000/api
```

## API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to mobile number
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/register` - Register new user
- `POST /api/auth/logout` - Logout user

### Listings
- `GET /api/listings` - Get all listings (with filters)
- `GET /api/listings/:id` - Get listing details
- `GET /api/categories` - Get available categories
- `POST /api/listings` - Create new listing (Business Customer only)
- `PUT /api/listings/:id` - Update listing (Business Customer only)

### Advertisements
- `GET /api/advertisements` - Get active advertisements
- `GET /api/advertisements/:id` - Get ad details

### Analytics
- `GET /api/analytics/clicks/:businessId` - Get click stats for business
- `GET /api/analytics/dashboard` - Get admin dashboard data
- `GET /api/analytics/weekly` - Get weekly analytics
- `GET /api/analytics/monthly` - Get monthly analytics

### Business Management
- `PUT /api/business/:id` - Update business details
- `GET /api/business/:id/expiry-status` - Check expiry status

## Development Guide

### Running the Project

#### Start Backend
```bash
cd backend
npm run dev
```

#### Start Mobile App
```bash
cd mobile-app
expo start
# Press 'i' for iOS simulator or 'a' for Android emulator
```

#### Start Admin Dashboard (Coming Soon)
```bash
cd admin-dashboard
npm start
```

### Database Migrations
```bash
cd backend
npm run migrate
```

## Features Implementation Roadmap

- [x] Project setup and structure
- [ ] Authentication system (OTP)
- [ ] User registration flows
- [ ] Business listing management
- [ ] Category search
- [ ] Advertisement display system
- [ ] WhatsApp integration
- [ ] Click tracking system
- [ ] Analytics dashboard
- [ ] Expiry alerts
- [ ] Admin panel
- [ ] Testing suite

## Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please create an issue in the GitHub repository.

## Contact

For more information, contact the development team.
