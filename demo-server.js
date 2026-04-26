const express = require('express');
const app = express();
const PORT = 5000;

// Mock data for the app
const mockListings = [
  {
    id: 1,
    name: "Excel Tuition Center",
    description: "Math, Science, and English Classes",
    category: "Tuition",
    rating: 4.5,
    established: 2015,
    image: "📚"
  },
  {
    id: 2,
    name: "Home Tiffin Service",
    description: "Fresh homemade meal delivery",
    category: "Tiffin",
    rating: 4.8,
    image: "🍱"
  },
  {
    id: 3,
    name: "Sewing Studio",
    description: "Professional stitching and alterations",
    category: "Stitching",
    rating: 4.6,
    image: "🧵"
  },
  {
    id: 4,
    name: "Happy Kids Day Care",
    description: "Safe and nurturing childcare",
    category: "Child Care",
    rating: 4.4,
    image: "👶"
  },
  {
    id: 5,
    name: "Senior Care Home",
    description: "Elderly care and assistance",
    category: "Old Age Care",
    rating: 4.7,
    image: "👴"
  },
  {
    id: 6,
    name: "Male Physio Clinic",
    description: "Physical therapy and rehabilitation",
    category: "Male Physio",
    rating: 4.5,
    image: "💪"
  },
  {
    id: 7,
    name: "Female Wellness Physio",
    description: "Women's physical therapy",
    category: "Female Physio",
    rating: 4.6,
    image: "🧘‍♀️"
  },
  {
    id: 8,
    name: "Dream Properties - Sale",
    description: "Residential homes for sale",
    category: "Sale Home",
    rating: 4.3,
    image: "🏠"
  },
  {
    id: 9,
    name: "Rental Apartments",
    description: "Affordable rental homes",
    category: "Rent Home",
    rating: 4.2,
    image: "🏘️"
  },
  {
    id: 10,
    name: "Beauty & Wellness Salon",
    description: "Professional beauty and grooming services",
    category: "Beauty Parlour",
    rating: 4.7,
    image: "💅"
  }
];

// Serve static assets
app.use(express.static('public'));
app.use(express.json());

// Mock user for demo
let currentUser = null;

// HTML Home Page
app.get('/', (req, res) => {
  if (!currentUser) {
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>SMB Listing App</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FFFFF0; }
          .container { max-width: 400px; margin: 0 auto; padding: 20px; }
          .screen { background: white; border-radius: 20px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); margin: 20px 0; border: 4px solid #FFB6C1; box-shadow: 6px 6px 0px #FF69B4, 12px 12px 0px #FF1493; }
          .screen h1 { text-align: center; color: #333; margin-top: 20px; }
          .screen p { text-align: center; color: #666; margin: 10px 0; }
          .logo { text-align: center; font-size: 60px; margin: 20px 0; }
          input { width: 100%; padding: 12px; margin: 10px 0; border: 2px solid #FFB6C1; border-radius: 8px; font-size: 16px; box-shadow: 2px 2px 0px #FF69B4; }
          button { width: 100%; padding: 12px; margin: 10px 0; background: #2196F3; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; font-weight: bold; border: 2px solid #FFB6C1; box-shadow: 3px 3px 0px #FF69B4; }
          button:hover { background: #1976D2; }
          .link { text-align: center; color: #2196F3; cursor: pointer; text-decoration: underline; margin: 10px 0; }
          .user-type { display: flex; gap: 10px; margin: 15px 0; }
          .user-type button { flex: 1; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="screen">
            <div class="logo">
              <img src="/logo.jpg" style="max-width: 120px; border-radius: 15px;" alt="SMB Logo">
            </div>
            <h1>SMB Listing App</h1>
            <p><strong>By Jay Consultancy Services</strong></p>
            <p>Small Business Listing Platform</p>
            
            <h2 style="font-size: 18px; margin-top: 30px;">Login or Register</h2>
            
            <input type="text" id="phone" placeholder="Enter phone number (10 digits)" maxlength="10">
            <button onclick="sendOTP()">Send OTP</button>
            
            <div class="link" onclick="showRegister()">New User? Register Here</div>
          </div>
        </div>

        <script>
          function sendOTP() {
            const phone = document.getElementById('phone').value;
            if (phone.length !== 10 || isNaN(phone)) {
              alert('Please enter a valid 10-digit phone number');
              return;
            }
            fetch('/api/send-otp', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ phone })
            }).then(r => r.json()).then(data => {
              if (data.success) {
                window.location.href = '/otp?phone=' + phone;
              }
            });
          }
          function showRegister() {
            window.location.href = '/register';
          }
        </script>
      </body>
      </html>
    `);
  }

  // Show listings if logged in
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>SMB - Listings</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FFFFF0; }
        .container { max-width: 500px; margin: 0 auto; padding: 10px; }
        .header { background: white; padding: 15px; border-radius: 10px; margin: 10px 0; text-align: center; border: 3px solid #FFB6C1; box-shadow: 5px 5px 0px #FF69B4, 10px 10px 0px #FF1493; }
        .header h1 { font-size: 20px; color: #333; }
        .user-info { font-size: 14px; color: #666; margin: 5px 0; }
        .logout-btn { padding: 8px 15px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; margin-top: 10px; }
        
        .ad-box { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 10px; margin: 10px 0; text-align: center; border: 3px solid #FFB6C1; box-shadow: 5px 5px 0px #FF69B4, 10px 10px 0px #FF1493; }
        .ad-box h3 { margin: 10px 0; }
        .ad-timer { font-size: 24px; font-weight: bold; }
        
        .listing-card { background: white; padding: 15px; border-radius: 10px; margin: 10px 0; border: 2px solid #FFB6C1; box-shadow: 3px 3px 0px #FF69B4, 6px 6px 0px #FF1493; }
        .listing-icon { font-size: 32px; float: right; }
        .listing-name { font-size: 18px; font-weight: bold; color: #333; }
        .listing-desc { font-size: 14px; color: #666; margin: 5px 0; }
        .listing-meta { font-size: 12px; color: #999; margin: 5px 0; }
        .rating { color: #ff9800; }
        .whatsapp-btn { width: 100%; padding: 10px; background: #25D366; color: white; border: none; border-radius: 5px; cursor: pointer; margin-top: 10px; font-weight: bold; border: 2px solid #FFB6C1; box-shadow: 3px 3px 0px #FF69B4; }
        .whatsapp-btn:hover { background: #20BA5C; }
        
        .search-box { display: flex; gap: 5px; flex-wrap: wrap; margin: 10px 0; }
        .category-chip { padding: 8px 15px; background: white; border: 2px solid #FFB6C1; border-radius: 20px; cursor: pointer; box-shadow: 2px 2px 0px #FF69B4; transition: all 0.3s; }
        .category-chip:hover { background: #FFE4E1; transform: translate(-2px, -2px); box-shadow: 4px 4px 0px #FF69B4; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📋 SMB Listings</h1>
          <p style="font-size: 12px; color: #666; margin: 5px 0;"><strong>By Jay Consultancy Services</strong></p>
          <img src="/logo.jpg" style="max-width: 100px; margin: 10px 0; border-radius: 10px;" alt="Logo">
          <div class="user-info">Welcome, ${currentUser.name}!</div>
          <div class="user-info">Type: ${currentUser.type}</div>
          <div style="display: flex; gap: 10px; margin-top: 10px;">
            <button onclick="showProfile()" style="flex: 1; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer;">👤 Profile</button>
            <button class="logout-btn" onclick="logout()" style="flex: 1;">🚪 Logout</button>
          </div>
        </div>

        <div id="listings-view" style="display:none;">
          <div class="ad-box">
            <h3>🎬 Featured Advertisement</h3>
            <p>Special Offer - 20% Discount!</p>
            <div class="ad-timer" id="ad-timer">15s</div>
          </div>

          <div id="listings-container"></div>
        </div>

        <div id="search-view">
          <h3 style="margin: 10px 0;">Select a Category to Browse</h3>
          <div class="search-box" id="category-list"></div>
          <div id="search-results" style="display:none; margin-top: 20px;">
            <div id="ad-display" style="display:none;">
              <div class="ad-box">
                <h3>🎬 Featured Advertisement</h3>
                <p>Special Offer - 20% Discount!</p>
                <div class="ad-timer" id="search-ad-timer">10s</div>
              </div>
            </div>
            <div id="search-listings-container" style="display:none;"></div>
          </div>
        </div>

        <div id="profile-view" style="display:none;">
          <div style="background: white; padding: 20px; border-radius: 10px; margin: 10px 0; border: 2px solid #FFB6C1; box-shadow: 3px 3px 0px #FF69B4, 6px 6px 0px #FF1493;">
            <h3>Your Profile</h3>
            <p><strong>Name:</strong> <span id="profile-name"></span></p>
            <p><strong>Phone:</strong> <span id="profile-phone"></span></p>
            <p><strong>Type:</strong> <span id="profile-type"></span></p>
            <div id="business-profile" style="display:none; margin-top: 15px; padding-top: 15px; border-top: 2px solid #FFB6C1;">
              <h4 style="color: #d32f2f; margin-bottom: 10px;">Business Information</h4>
              <p><strong>Business Category:</strong> <span id="profile-category"></span></p>
              <p><strong>User Plan:</strong> <span id="profile-plan"></span></p>
              <p><strong>User Type:</strong> <span id="profile-user-type"></span></p>
              <p><strong>City:</strong> <span id="profile-city"></span></p>
              <p><strong>Area:</strong> <span id="profile-area"></span></p>
              <p><strong>Society:</strong> <span id="profile-society"></span></p>
              <p><strong>Address 1:</strong> <span id="profile-add1"></span></p>
              <p><strong>Address 2:</strong> <span id="profile-add2"></span></p>
              <p><strong>Address 3:</strong> <span id="profile-add3"></span></p>
              <p><strong>Email:</strong> <span id="profile-email"></span></p>
              <p><strong>Registered On:</strong> <span id="profile-reg-date"></span></p>
              <p><strong>Business Remarks:</strong> <span id="profile-remarks"></span></p>
            </div>
            <p style="font-size: 12px; color: #999; margin-top: 15px;"><strong>Member Since:</strong> 2026</p>
            <button onclick="hideProfile()" style="width: 100%; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; margin-top: 15px; border: 2px solid #FFB6C1; box-shadow: 3px 3px 0px #FF69B4;">Back to Search</button>
          </div>
        </div>
      </div>

      <script>
        let allListings = [];
        let selectedCategory = null;

        // Load listings
        fetch('/api/listings')
          .then(r => r.json())
          .then(listings => {
            allListings = listings;
            loadCategories();
          });

        // Load categories from listings
        function loadCategories() {
          const categories = [...new Set(allListings.map(l => l.category))];
          const categoryHTML = categories.map(cat => {
            const entry = allListings.find(l => l.category === cat);
            const icon = entry ? entry.image : '📦';
            return \`<div class="category-chip" onclick="searchCategory('\${cat}')" style="cursor: pointer; transition: all 0.3s;">\${icon} \${cat.replace('_', ' ')}</div>\`;
          }).join('');
          document.getElementById('category-list').innerHTML = categoryHTML;
        }

        // Search/select category - Show ad for 10 seconds first
        function searchCategory(category) {
          selectedCategory = category;
          const filtered = allListings.filter(l => l.category === category);
          
          // Show ad section
          document.getElementById('search-results').style.display = 'block';
          document.getElementById('ad-display').style.display = 'block';
          document.getElementById('search-listings-container').style.display = 'none';
          
          // Start 10-second ad timer
          let adTime = 10;
          document.getElementById('search-ad-timer').textContent = adTime + 's';
          
          const adInterval = setInterval(() => {
            adTime--;
            document.getElementById('search-ad-timer').textContent = adTime + 's';
            
            if (adTime <= 0) {
              clearInterval(adInterval);
              // After 10 seconds, hide ad and show results
              document.getElementById('ad-display').style.display = 'none';
              
              const html = filtered.map(l => \`
                <div class="listing-card">
                  <div style="display: flex; justify-content: space-between;">
                    <div>
                      <div class="listing-name">\${l.name}</div>
                      <div class="listing-desc">\${l.description}</div>
                      <div class="listing-meta">\${l.category} | Est. \${l.established} | <span class="rating">⭐ \${l.rating}</span></div>
                    </div>
                    <div class="listing-icon">\${l.image}</div>
                  </div>
                  <button class="whatsapp-btn" onclick="sendWhatsApp(\${l.id})">💬 Send WhatsApp Inquiry</button>
                </div>
              \`).join('');
              
              document.getElementById('search-listings-container').innerHTML = html;
              document.getElementById('search-listings-container').style.display = 'block';
            }
          }, 1000);
        }

        // Show profile
        function showProfile() {
          document.getElementById('search-view').style.display = 'none';
          document.getElementById('profile-view').style.display = 'block';
          
          // Get current user data from server
          fetch('/api/profile')
            .then(r => r.json())
            .then(user => {
              // Populate common fields
              document.getElementById('profile-name').textContent = user.name || 'N/A';
              document.getElementById('profile-phone').textContent = user.phone || 'N/A';
              document.getElementById('profile-type').textContent = user.type || 'N/A';
              
              // Populate business fields if business user
              if (user.type === 'Business' && user.businessData) {
                const bd = user.businessData;
                document.getElementById('business-profile').style.display = 'block';
                document.getElementById('profile-category').textContent = bd.businessCategory || 'N/A';
                document.getElementById('profile-plan').textContent = bd.userPlan || 'N/A';
                document.getElementById('profile-user-type').textContent = bd.userTypeOption || 'N/A';
                document.getElementById('profile-city').textContent = bd.userCity || 'N/A';
                document.getElementById('profile-area').textContent = bd.userArea || 'N/A';
                document.getElementById('profile-society').textContent = bd.userSociety || 'N/A';
                document.getElementById('profile-add1').textContent = bd.userAdd1 || 'N/A';
                document.getElementById('profile-add2').textContent = bd.userAdd2 || '-';
                document.getElementById('profile-add3').textContent = bd.userAdd3 || '-';
                document.getElementById('profile-email').textContent = bd.userEmail || '-';
                document.getElementById('profile-reg-date').textContent = bd.regDateTime || 'N/A';
                document.getElementById('profile-remarks').textContent = bd.businessRemarks || '-';
              }
            });
        }

        // Hide profile and go back to search
        function hideProfile() {
          document.getElementById('profile-view').style.display = 'none';
          document.getElementById('search-view').style.display = 'block';
          // Clear search results
          document.getElementById('search-results').style.display = 'none';
          document.getElementById('search-listings-container').innerHTML = '';
          document.getElementById('ad-display').style.display = 'none';
        }

        function sendWhatsApp(id) {
          const phoneNumber = '919879015142'; // Your WhatsApp number
          const message = 'I AM INTERESTED IN YOUR PRODUCT / SERVICES, PL. GIVE ME SOME DETAILS..';
          const whatsappLink = 'https://api.whatsapp.com/send?phone=' + phoneNumber + '&text=' + encodeURIComponent(message);
          window.open(whatsappLink, '_blank');
        }

        function logout() {
          fetch('/api/logout', { method: 'POST' }).then(() => {
            window.location.href = '/';
          });
        }
      </script>
    </body>
    </html>
  `);
});

// OTP Verification Page
app.get('/otp', (req, res) => {
  const phone = req.query.phone;
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Verify OTP</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FFFFF0; }
        .container { max-width: 400px; margin: 50px auto; padding: 20px; }
        .screen { background: white; border-radius: 20px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border: 4px solid #FFB6C1; box-shadow: 6px 6px 0px #FF69B4, 12px 12px 0px #FF1493; }
        h1 { text-align: center; margin: 20px 0; }
        .instruction { text-align: center; color: #666; margin: 15px 0; }
        input { width: 100%; padding: 12px; margin: 10px 0; border: 2px solid #FFB6C1; border-radius: 8px; font-size: 16px; letter-spacing: 5px; text-align: center; box-shadow: 2px 2px 0px #FF69B4; }
        button { width: 100%; padding: 12px; margin: 10px 0; background: #2196F3; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; font-weight: bold; border: 2px solid #FFB6C1; box-shadow: 3px 3px 0px #FF69B4; }
        button:hover { background: #1976D2; }
        .timer { text-align: center; color: #999; margin: 15px 0; }
        .link { text-align: center; color: #2196F3; cursor: pointer; text-decoration: underline; margin: 10px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="screen">
          <h1>Verify OTP</h1>
          <div class="instruction">Enter the 6-digit code sent to ${phone}</div>
          <input type="text" id="otp" placeholder="000000" maxlength="6" pattern="[0-9]*">
          <div class="timer" id="timer">OTP expires in: 4:32</div>
          <button onclick="verifyOTP('${phone}')">Verify OTP</button>
          <div class="link" onclick="sendOTP()">Resend OTP</div>
          <div class="link" onclick="goBack()">Back to Login</div>
        </div>
      </div>
      <script>
        function verifyOTP(phone) {
          const otp = document.getElementById('otp').value;
          if (otp.length !== 6) {
            alert('Please enter a 6-digit OTP');
            return;
          }
          fetch('/api/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, otp })
          }).then(r => r.json()).then(data => {
            if (data.success) {
              window.location.href = '/';
            } else {
              alert('Invalid OTP');
            }
          });
        }
        function sendOTP() {
          alert('OTP resent to ${phone}');
        }
        function goBack() {
          window.location.href = '/';
        }
      </script>
    </body>
    </html>
  `);
});

// Registration Page
app.get('/register', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Register</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #FFFFF0; }
        .container { max-width: 500px; margin: 20px auto; padding: 20px; }
        .screen { background: white; border-radius: 20px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border: 4px solid #FFB6C1; box-shadow: 6px 6px 0px #FF69B4, 12px 12px 0px #FF1493; max-height: 90vh; overflow-y: auto; }
        h1 { text-align: center; margin: 20px 0; }
        .user-type { display: flex; gap: 10px; margin: 15px 0; }
        .user-type button { flex: 1; padding: 12px; border: 2px solid #1e88e5; background: #42a5f5; color: white; cursor: pointer; border-radius: 8px; font-weight: bold; font-size: 16px; }
        .user-type button:hover { background: #1e88e5; }
        .user-type button.selected { background: #1565c0; color: white; border-color: #0d47a1; }
        input, select { width: 100%; padding: 10px; margin: 8px 0; border: 2px solid #FFB6C1; border-radius: 8px; box-shadow: 2px 2px 0px #FF69B4; font-size: 14px; }
        button { width: 100%; padding: 12px; margin: 15px 0; background: #2196F3; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; border: 2px solid #FFB6C1; box-shadow: 3px 3px 0px #FF69B4; }
        button:hover { background: #1976D2; }
        .link { text-align: center; color: #2196F3; cursor: pointer; text-decoration: underline; margin: 10px 0; }
        label { display: block; margin-top: 15px; font-weight: bold; color: #333; }
        .required { color: red; }
        .optional { color: #999; font-size: 12px; }
        .field-group { display: none; }
        .field-group.active { display: block; }
        .mandatory-section { background: #ffe0e6; padding: 10px; border-radius: 5px; margin: 15px 0; border-left: 4px solid #d32f2f; }
        .mandatory-section h3 { color: #d32f2f; margin-bottom: 10px; font-size: 14px; }
        .optional-section { background: #f5f5f5; padding: 10px; border-radius: 5px; margin: 15px 0; border-left: 4px solid #666; }
        .optional-section h3 { color: #666; margin-bottom: 10px; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="screen">
          <h2 style="text-align: center; color: #003399; font-weight: bold; font-size: 22px; margin-bottom: 20px;">Small Business Search Platform</h2>
          <h1>Create Account</h1>
          
          <label>I am a:</label>
          <div class="user-type">
            <button class="selected" onclick="selectType(this, 'Listing User')">🔍 Search User</button>
            <button onclick="selectType(this, 'Business')">🏢 Business Registration</button>
          </div>

          <!-- LISTING USER FORM -->
          <div id="listing-user-form" class="field-group active">
            <input type="text" id="phone" placeholder="Mobile Number *" maxlength="10">
            <input type="text" id="firstName" placeholder="First Name *">
            <input type="text" id="lastName" placeholder="Last Name (Optional)">
            <input type="email" id="email" placeholder="Email (Optional)">
            <input type="text" id="city" placeholder="City (Optional)">
          </div>

          <!-- BUSINESS USER FORM -->
          <div id="business-user-form" class="field-group">
            <div class="mandatory-section">
              <h3>📋 Mandatory Fields</h3>
              
              <label>User Name <span class="required">*</span></label>
              <input type="text" id="userName" placeholder="Enter business owner name">
              
              <label>User Mob <span class="required">*</span></label>
              <input type="text" id="userMob" placeholder="Enter mobile number" maxlength="10">
              
              <label>User City <span class="required">*</span></label>
              <input type="text" id="userCity" placeholder="Enter city">
              
              <label>User Area <span class="required">*</span></label>
              <input type="text" id="userArea" placeholder="Enter area/locality">
              
              <label>User Society <span class="required">*</span></label>
              <input type="text" id="userSociety" placeholder="Enter society/building name">
              
              <label>User Add 1 <span class="required">*</span></label>
              <input type="text" id="userAdd1" placeholder="Enter address line 1">
              
              <label>User Type <span class="required">*</span></label>
              <select id="userTypeOption">
                <option value="">Select User Type</option>
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </select>
              
              <label>Business Category <span class="required">*</span></label>
              <input type="text" id="businessCategory" placeholder="Enter business category">
              
              <label>User Plan <span class="required">*</span></label>
              <select id="userPlan">
                <option value="">Select Plan</option>
                <option value="Silver">Silver</option>
                <option value="Gold">Gold</option>
                <option value="Free">Free</option>
              </select>
            </div>

            <div class="optional-section">
              <h3>📝 Optional Fields</h3>
              
              <label>User Email <span class="optional">(Optional)</span></label>
              <input type="email" id="userEmail" placeholder="Enter email address">
              
              <label>User Add 2 <span class="optional">(Optional)</span></label>
              <input type="text" id="userAdd2" placeholder="Enter address line 2">
              
              <label>User Add 3 <span class="optional">(Optional)</span></label>
              <input type="text" id="userAdd3" placeholder="Enter address line 3">
              
              <label>Business Remarks <span class="optional">(Optional)</span></label>
              <textarea id="businessRemarks" placeholder="Enter business remarks" style="width: 100%; padding: 10px; margin: 8px 0; border: 2px solid #FFB6C1; border-radius: 8px; box-shadow: 2px 2px 0px #FF69B4; font-size: 14px; resize: vertical; min-height: 80px;"></textarea>
            </div>

            <label>Reg. Date Time</label>
            <input type="text" id="regDateTime" placeholder="Auto-filled" readonly style="background: #e8e8e8;">
          </div>

          <button onclick="register()">Register</button>
          <div class="link" onclick="goBack()">Already have account? Login</div>
        </div>
      </div>
      <script>
        let userType = 'Listing User';
        
        function selectType(btn, type) {
          document.querySelectorAll('.user-type button').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          userType = type;
          
          if (type === 'Business') {
            document.getElementById('listing-user-form').classList.remove('active');
            document.getElementById('business-user-form').classList.add('active');
            document.getElementById('regDateTime').value = new Date().toLocaleString();
          } else {
            document.getElementById('business-user-form').classList.remove('active');
            document.getElementById('listing-user-form').classList.add('active');
          }
        }
        
        function register() {
          if (userType === 'Business') {
            registerBusiness();
          } else {
            registerListingUser();
          }
        }
        
        function registerListingUser() {
          const data = {
            phone: document.getElementById('phone').value,
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            city: document.getElementById('city').value,
            type: 'Listing User'
          };
          if (!data.phone || !data.firstName) {
            alert('Phone and First Name are required');
            return;
          }
          if (data.phone.length !== 10 || isNaN(data.phone)) {
            alert('Mobile number must be 10 digits');
            return;
          }
          fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          }).then(r => r.json()).then(res => {
            if (res.success) {
              alert('Registration successful! You can now login.');
              window.location.href = '/';
            } else {
              alert('Registration failed: ' + (res.error || 'Unknown error'));
            }
          });
        }
        
        function registerBusiness() {
          const data = {
            type: 'Business',
            userName: document.getElementById('userName').value,
            userMob: document.getElementById('userMob').value,
            userEmail: document.getElementById('userEmail').value,
            userCity: document.getElementById('userCity').value,
            userArea: document.getElementById('userArea').value,
            userSociety: document.getElementById('userSociety').value,
            userAdd1: document.getElementById('userAdd1').value,
            userAdd2: document.getElementById('userAdd2').value,
            userAdd3: document.getElementById('userAdd3').value,
            userTypeOption: document.getElementById('userTypeOption').value,
            businessCategory: document.getElementById('businessCategory').value,
            businessRemarks: document.getElementById('businessRemarks').value,
            userPlan: document.getElementById('userPlan').value,
            regDateTime: document.getElementById('regDateTime').value
          };
          
          // Validate mandatory fields
          if (!data.userName || !data.userMob || !data.userCity || !data.userArea || !data.userSociety || !data.userAdd1 || !data.userTypeOption || !data.businessCategory || !data.userPlan) {
            alert('Please fill all mandatory fields (marked with *)');
            return;
          }
          
          if (data.userMob.length !== 10 || isNaN(data.userMob)) {
            alert('Mobile number must be 10 digits');
            return;
          }
          
          fetch('/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          }).then(r => r.json()).then(res => {
            if (res.success) {
              alert('Registration successful! You can now login.');
              window.location.href = '/';
            } else {
              alert('Registration failed: ' + (res.error || 'Unknown error'));
            }
          });
        }
        
        function goBack() {
          window.location.href = '/';
        }
      </script>
    </body>
    </html>
  `);
});

// API Endpoints
app.post('/api/send-otp', (req, res) => {
  const { phone } = req.body;
  console.log(`OTP sent to ${phone}: 123456`);
  res.json({ success: true, message: 'OTP sent' });
});

app.post('/api/verify-otp', (req, res) => {
  const { phone, otp } = req.body;
  if (otp === '123456' || otp.length === 6) { // Accept any 6-digit OTP for demo
    currentUser = {
      name: 'Jaymin Desai',
      phone: phone,
      type: 'Search User'
    };
    res.json({ success: true, token: 'jwt_token_demo' });
  } else {
    res.json({ success: false, error: 'Invalid OTP' });
  }
});

app.post('/api/register', (req, res) => {
  const { type, phone, firstName, lastName, email, city } = req.body;
  
  if (type === 'Listing User') {
    // Listing User Registration
    currentUser = {
      name: firstName + (lastName ? ' ' + lastName : ''),
      phone: phone,
      type: 'Listing User'
    };
    res.json({ success: true, token: 'jwt_token_demo', message: 'Listing user registered successfully' });
  } else if (type === 'Business') {
    // Business User Registration
    const {
      userName,
      userMob,
      userEmail,
      userCity,
      userArea,
      userSociety,
      userAdd1,
      userAdd2,
      userAdd3,
      userTypeOption,
      businessCategory,
      businessRemarks,
      userPlan,
      regDateTime
    } = req.body;
    
    // Store business user data
    currentUser = {
      name: userName,
      phone: userMob,
      email: userEmail,
      type: 'Business',
      businessData: {
        userCity,
        userArea,
        userSociety,
        userAdd1,
        userAdd2,
        userAdd3,
        userTypeOption,
        businessCategory,
        businessRemarks,
        userPlan,
        regDateTime
      }
    };
    
    res.json({ 
      success: true, 
      token: 'jwt_token_demo', 
      message: 'Business user registered successfully',
      data: {
        userName,
        userMob,
        userCity,
        businessCategory,
        userPlan,
        userTypeOption,
        regDateTime
      }
    });
  } else {
    res.json({ success: false, error: 'Invalid user type' });
  }
});

app.get('/api/listings', (req, res) => {
  res.json(mockListings);
});

app.get('/api/profile', (req, res) => {
  if (currentUser) {
    res.json(currentUser);
  } else {
    res.json({ error: 'No user logged in' });
  }
});

app.post('/api/logout', (req, res) => {
  currentUser = null;
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║                                                ║
║   ✅ SMB LISTING APP IS NOW RUNNING!           ║
║                                                ║
║   🌐 Open your browser:                        ║
║   👉 http://localhost:${PORT}                     ║
║                                                ║
║   📱 Features:                                 ║
║      • Login with OTP (OTP: 123456)           ║
║      • Register new account                   ║
║      • Browse business listings               ║
║      • Search by category                     ║
║      • Send WhatsApp inquiries                ║
║                                                ║
║   Test Credentials:                           ║
║   Phone: Any 10 digits (e.g., 9876543210)    ║
║   OTP:   Any 6 digits (e.g., 123456)         ║
║                                                ║
╚════════════════════════════════════════════════╝
  `);
});
