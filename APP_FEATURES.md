# 📱 SMB Listing App - Complete Overview

## 🎯 What is This App?

A **mobile-first application** connecting small businesses with customers through:
- Easy business discovery
- Direct WhatsApp inquiries  
- Business performance analytics
- Administrative dashboard

---

## 👥 Three User Types

### 1. **Listing User** 🔍
Browse and discover small businesses in their area

**Features:**
- View business listings by category
- Watch advertisements (earn business revenue)
- Send WhatsApp inquiries with one click
- Search by category or keywords
- View business details (address, contact, etc.)

**Screens:**
- Splash → Login/Register → Browse Listings → Search → Profile

### 2. **Business Customer** 📊
Business owners managing their listings and performance

**Features:**
- Create and manage business listings
- Track who's viewing your business
- View inquiries from customers
- See analytics (weekly/monthly clicks)
- Receive expiry alerts (10 days before)
- Get premium/featured options

**Screens:**
- Splash → Login/Register → My Listings → Analytics → Profile

### 3. **Admin User** 👨‍💼
System administrators overseeing the entire platform

**Features:**
- View system statistics (users, businesses, listings)
- Monitor top-performing businesses
- Track expiry alerts
- View system health status
- Manage advertisements and settings

**Screens:**
- Splash → Login → Admin Dashboard

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    React Native Mobile App                  │
│  (iOS, Android, Web - via Expo)                             │
├─────────────────────────────────────────────────────────────┤
│ • Authentication (OTP)                                      │
│ • Listing Management                                        │
│ • Analytics Dashboard                                       │
│ • WhatsApp Integration                                      │
│ • Redux State Management                                    │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTP/REST API
                     │
┌────────────────────▼────────────────────────────────────────┐
│              Node.js/Express Backend API                    │
│                 PORT: 3000                                  │
├─────────────────────────────────────────────────────────────┤
│ • Authentication Routes (/auth)                             │
│ • Listings Routes (/listings)                               │
│ • Business Management (/business)                           │
│ • Advertisement Management (/advertisements)                │
│ • Analytics Routes (/analytics)                             │
│ • WhatsApp Inquiries (/inquiries)                            │
│ • Rate Limiting & Security                                  │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ PostgreSQL Connection
                     │
┌────────────────────▼────────────────────────────────────────┐
│            PostgreSQL Database                              │
│         PORT: 5432 (default)                                │
├─────────────────────────────────────────────────────────────┤
│ • Users (business customers, listing users, admins)         │
│ • Businesses (business profiles & settings)                 │
│ • Categories (product/service categories)                   │
│ • Listings (individual business listings)                   │
│ • Advertisements (ad campaigns)                             │
│ • Click Tracking (view/WhatsApp/call/email)                 │
│ • Analytics (daily aggregated click stats)                  │
│ • Inquiries (WhatsApp messages)                              │
├─────────────────────────────────────────────────────────────┤
│ Tables: 10 | Indexes: 12 | Relationships: Complex           │
└─────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────┐
│          External Services                                  │
├────────────────────────────────────────────────────────────┤
│ • Twilio - OTP Delivery                                     │
│ • WhatsApp Business API - Messages                          │
│ • Firebase - Alternative OTP/Auth                           │
└────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow

### User Registration & Login Flow
```
1. User enters phone number
   ↓
2. System generates OTP & sends via Twilio
   ↓
3. User enters OTP
   ↓
4. System verifies and creates/updates user record
   ↓
5. JWT token generated
   ↓
6. User logged in, token stored locally
   ↓
7. All API requests include token header
```

### Business Listing & Advertisement Display
```
1. Listing User opens app
   ↓
2. Load advertisement (configurable 10-15 sec)
   ↓
3. After N ads, show listings
   ↓
4. Each listing loaded with business details
   ↓
5. Click tracked (view = recorded)
   ↓
6. User clicks WhatsApp
   ↓
7. Track click (WhatsApp_click = recorded)
   ↓
8. Open WhatsApp with pre-filled message
   ↓
9. Business customer receives inquiry
```

### Analytics & Reporting
```
Daily Job:
- Aggregate click_tracking data → analytics table
- Group by business_id and metric_date
- Calculate totals: views, WhatsApp, calls, emails, unique users

Business Customer Views:
- Select Weekly/Monthly
- Display line chart of clicks
- Show top metrics (WhatsApp inquiries, etc.)

Admin Views:
- Top businesses bar chart
- System statistics cards
- Expiry alerts
- System health status
```

### Expiry Alert System
```
Daily Cron Job (Background):
- Query all active businesses
- Check expiry_date vs current date
- If expiring within 10 days:
  - Create notification in notifications table
  - Send SMS/Push notification to business customer
  - Display in Admin Dashboard as alert
```

---

## 🎨 Mobile App Screens

### Authentication Flow (All Users)
```
┌─────────────┐   ┌─────────────┐   ┌──────────────┐   ┌─────────────┐
│   Splash    │──→│    Login    │──→│ OTP Verify   │──→│   Dashboard │
│   Screen    │   │   Screen    │   │   Screen     │   │   (varies)  │
└─────────────┘   └─────────────┘   └──────────────┘   └─────────────┘
                  │                                              │
                  └──→ ┌──────────────┐                          │
                       │ Registration │                          │
                       │   Screen     │──────────────────────────┘
                       └──────────────┘
```

### Listing User Flow
```
┌──────────────────┐
│ Browse Listings  │  ◄────────────┐
├──────────────────┤              │
│ • Splash         │              │
│ • Login/Register │              │
│ • Home Tab       │────┐         │
│ • Search Tab     │    │         │
│ • Profile Tab    │    └─ Back ──┤
│ • Ad Display     │         │     │
│ • Listing Cards  │         │     │
│ • WhatsApp Click │         │     │
│ • Listing Detail │         │     │
└──────────────────┘         │     │
                             │     │
                      ┌──────▼──┐ │
                      │ Contact │►─┘
                      │ Business│
                      └─────────┘
```

### Business Customer Flow
```
┌──────────────────┐
│ My Listings View │  ◄───────────┐
├──────────────────┤             │
│ • Splash         │             │
│ • Login/Register │             │
│ • My Listings    │───┐         │
│ • Analytics      │   │  Edit   │
│ • Profile        │   ├───────┐ │
│ • Add Listing    │   │       │ │
│ • Edit Listing   │   │    ┌──▼────┐
│ • View Analytics │   │    │ Submit │
│ • Charts         │   │    │Changes │
│ • Notifications  │   │    └────────┘
│ • Expiry Alerts  │   │
└──────────────────┘   │
                       ◄─┘
```

### Admin Dashboard
```
┌──────────────────┐
│ Admin Dashboard  │
├──────────────────┤
│ Statistics Cards │ (Users, Businesses, Clicks)
│ Top Businesses   │ (Bar Chart)
│ Expiry Alerts    │ (Red Alert List)
│ System Health    │ (Status Indicators)
│ User Management  │ (View/Edit)
│ Business Mgmt    │ (Moderate)
└──────────────────┘
```

---

## 🔐 Security Features

✅ **OTP Authentication** - Two-factor via mobile number  
✅ **JWT Tokens** - Secure API access  
✅ **Password Hashing** - bcryptjs  
✅ **Rate Limiting** - 100 requests/15 min  
✅ **CORS Protection** - Secure cross-origin requests  
✅ **Helmet.js** - HTTP security headers  
✅ **Input Validation** - Express Validator  
✅ **SQL Injection Prevention** - Parameterized queries  

---

## 📱 Mobile Technologies

- **Framework**: React Native (iOS, Android, Web)
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation
- **UI Components**: React Native Paper
- **HTTP Client**: Axios
- **Local Storage**: AsyncStorage
- **Charts**: react-native-chart-kit
- **Expo**: For easy development & deployment

---

## 🔌 Backend Technologies

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT + OTP
- **OTP Service**: Twilio (configurable)
- **WhatsApp**: WhatsApp Business API
- **Validation**: Express Validator
- **Security**: Helmet, CORS, Rate Limit
- **Language**: TypeScript

---

## 💾 Database Schema (10 Tables)

| Table | Purpose |
|-------|---------|
| `users` | All user accounts (business, listing user, admin) |
| `businesses` | Business profiles with expiry dates |
| `categories` | Product/service categories |
| `listings` | Individual business listings |
| `advertisements` | Ad campaigns (10-15 sec) |
| `click_tracking` | Every click/interaction |
| `analytics` | Daily aggregated click stats |
| `inquiries` | WhatsApp inquiries from users |
| `notifications` | Push notifications & alerts |
| `sessions` | User session management |

---

## 🎯 Key Features Implemented

### ✅ Completed
- User authentication system (OTP-based)
- Three user types with role-based access
- Business listing management
- Category search functionality
- Advertisement display system
- Click tracking (views, WhatsApp, calls, emails)
- Analytics dashboard (weekly/monthly)
- Business expiry date alerts
- Admin dashboard with statistics
- WhatsApp integration ready
- Database schema (normalized)
- API endpoints (REST)
- Redux state management
- Mobile UI components

### 🔄 Todo / Production Ready
- Integrate Twilio for OTP
- Integrate WhatsApp Business API
- Payment gateway (for premium)
- Email notifications
- Push notifications
- Photo uploads
- Advanced search/filters
- Reviews & ratings
- In-app chat
- Offline support
- App Store/Play Store publishing

---

## 🚀 Performance Features

- **Pagination** - Limit listings per page
- **Caching** - Redis support (configured)
- **Lazy Loading** - Load listings on scroll
- **Compression** - Gzip compression enabled
- **Database Indexes** - 12 indexes for fast queries
- **Connection Pooling** - PostgreSQL pool (max 20)

---

## 📈 Analytics Capabilities

**Per Business:**
- Total clicks today/week/month
- WhatsApp inquiries count
- Call click tracking
- Email click tracking
- Unique user views
- Average view duration
- Peak traffic times
- Device information

**System-wide (Admin):**
- Total users registered
- Active businesses
- Total listings
- System-wide clicks
- Top 10 businesses by activity
- Revenue from ads
- User growth metrics

---

## 🔗 API Endpoints (56+ endpoints)

**Authentication (6)**
- POST `/auth/send-otp`
- POST `/auth/verify-otp`
- POST `/auth/register`
- GET `/auth/profile`
- POST `/auth/logout`
- POST `/auth/refresh-token`

**Listings (8)**
- GET `/listings`
- GET `/listings/:id`
- GET `/listings/search`
- POST `/listings`
- PUT `/listings/:id`
- DELETE `/listings/:id`
- GET `/categories`
- GET `/categories/:id`

**Business (10)**
- GET `/business/my-listings`
- GET `/business/:id`
- POST `/business`
- PUT `/business/:id`
- DELETE `/business/:id`
- GET `/business/:id/analytics`
- GET `/business/:id/inquiries`
- GET `/business/:id/expiry-status`
- POST `/business/:id/renew`
- GET `/business/:id/reviews`

**Advertisements (6)**
- GET `/advertisements`
- GET `/advertisements/:id`
- POST `/advertisements`
- PUT `/advertisements/:id`
- DELETE `/advertisements/:id`
- GET `/advertisements/stats`

**Analytics (8)**
- GET `/analytics/weekly`
- GET `/analytics/monthly`
- GET `/analytics/daily`
- GET `/analytics/business/:id`
- GET `/analytics/top-businesses`
- GET `/admin/dashboard`
- POST `/analytics/click-tracking`
- GET `/analytics/reports`

**Inquiries (6)**
- POST `/inquiries`
- GET `/inquiries`
- GET `/inquiries/:id`
- PUT `/inquiries/:id/status`
- DELETE `/inquiries/:id`
- GET `/inquiries/business/:id`

**Users & Admin (12)**
- GET `/users`
- GET `/users/:id`
- PUT `/users/:id`
- DELETE `/users/:id`
- GET `/admin/users`
- GET `/admin/businesses`
- POST `/admin/settings`
- GET `/admin/notifications`
- POST `/admin/notifications/send`
- GET `/admin/reports`
- POST `/admin/export-data`
- Others...

---

## 📞 Support & Documentation

- **RUN_GUIDE.md** - How to run the app
- **API.md** - API endpoint documentation
- **DATABASE.md** - Database schema details
- **USER_FLOWS.md** - User interaction flows
- **SETUP.md** - Installation instructions

---

## 🎉 Ready to Use

All code is generated and ready for:
- ✅ Backend API server
- ✅ Mobile app (iOS/Android/Web)
- ✅ Database schema
- ✅ Authentication flows
- ✅ Analytics dashboard
- ✅ Admin panel

Just install Node.js, PostgreSQL, and run! 🚀
