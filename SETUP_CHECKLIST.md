# ✅ Backend Setup Checklist

Follow this checklist to get your real estate backend running.

---

## 📋 Pre-Setup (Already Done! ✅)

- [x] Node.js installed
- [x] npm packages installed (`npm install`)
- [x] MongoDB Atlas Cluster0 created (AWS Mumbai)
- [x] MongoDB Compass connected to cluster
- [x] Backend code files created

**Your Cluster Info**:
- Name: `Cluster0`
- Host: `cluster0.wnrszpyq.mongodb.net`
- Region: AWS Mumbai (ap-south-1)
- Tier: M0 (FREE) ⭐
- Status: ✅ Running

---

## 🔧 Setup Steps

### Step 1: Get MongoDB Credentials
- [ ] Open MongoDB Atlas (https://cloud.mongodb.com)
- [ ] Go to "Database Access" (left sidebar)
- [ ] Note your username (e.g., `admin`, `dbUser`)
- [ ] Reset password if needed (use letters/numbers only)
- [ ] Save username and password

**My credentials**:
```
Username: _________________
Password: _________________
```

---

### Step 2: Whitelist IP Address
- [ ] In MongoDB Atlas, go to "Network Access"
- [ ] Click "Add IP Address"
- [ ] Select "Allow Access from Anywhere" (0.0.0.0/0)
- [ ] Click "Confirm"
- [ ] Wait 1-2 minutes for changes to apply

---

### Step 3: Create .env File

**Choose One Method**:

**Method A: Automatic (Recommended)**
- [ ] Run PowerShell script:
  ```powershell
  cd d:\real-estate-backend
  .\setup-connection.ps1
  ```
- [ ] Paste connection string from Compass
- [ ] Script creates `.env` automatically

**Method B: Copy from Compass**
- [ ] Open MongoDB Compass
- [ ] Right-click `cluster0.wnrszpyq.mongodb.net`
- [ ] Select "Copy Connection String"
- [ ] Open Notepad
- [ ] Create file: `d:\real-estate-backend\.env`
- [ ] Paste and modify:
  ```env
  MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.wnrszpyq.mongodb.net/real-estate?retryWrites=true&w=majority
  JWT_SECRET=realEstate_Mumbai_Cluster_Secret_2026
  PORT=5000
  NODE_ENV=development
  ```
- [ ] Replace USERNAME and PASSWORD
- [ ] Save file

**Method C: Manual**
- [ ] Copy `.env.example` to `.env`
  ```powershell
  Copy-Item .env.example .env
  ```
- [ ] Edit `.env`:
  ```powershell
  notepad .env
  ```
- [ ] Replace USERNAME and PASSWORD
- [ ] Save file

---

### Step 4: Verify .env File
- [ ] File exists at `d:\real-estate-backend\.env`
- [ ] Contains `MONGODB_URI` with YOUR username and password
- [ ] Contains `JWT_SECRET`
- [ ] Contains `PORT=5000`
- [ ] Contains `NODE_ENV=development`

**Quick check**:
```powershell
cd d:\real-estate-backend
cat .env
```

---

### Step 5: Start the Server
- [ ] Open terminal/PowerShell
- [ ] Navigate to project:
  ```powershell
  cd d:\real-estate-backend
  ```
- [ ] Start server:
  ```powershell
  npm start
  ```
- [ ] Wait for success message

**Expected Output**:
```
✅ MongoDB Connected: cluster0.wnrszpyq.mongodb.net
📊 Database: real-estate
🚀 Server running on port 5000
📍 Environment: development
🌐 API URL: http://localhost:5000
```

**If you see this, SUCCESS! ✅**

---

### Step 6: Test the API
- [ ] Open browser
- [ ] Go to: http://localhost:5000
- [ ] Should see JSON response with API info

**Expected Response**:
```json
{
  "success": true,
  "message": "Real Estate Backend API",
  "version": "1.0.0",
  "endpoints": {
    "auth": "/api/auth",
    "properties": "/api/properties",
    "admin": "/api/admin",
    "users": "/api/users"
  }
}
```

---

### Step 7: Create Test Users

**Install Thunder Client** (VS Code extension) or use **Postman**

**Create Admin**:
- [ ] POST http://localhost:5000/api/auth/register
  ```json
  {
    "name": "Admin User",
    "email": "admin@realestate.com",
    "password": "admin123",
    "role": "admin",
    "phone": "9876543210"
  }
  ```
- [ ] Save the token from response

**Create Broker**:
- [ ] POST http://localhost:5000/api/auth/register
  ```json
  {
    "name": "Broker John",
    "email": "broker@realestate.com",
    "password": "broker123",
    "role": "broker",
    "phone": "9876543211"
  }
  ```
- [ ] Save the token

**Create User**:
- [ ] POST http://localhost:5000/api/auth/register
  ```json
  {
    "name": "User Mike",
    "email": "user@realestate.com",
    "password": "user123",
    "role": "user",
    "phone": "9876543212"
  }
  ```

---

### Step 8: Verify in MongoDB Compass
- [ ] Refresh MongoDB Compass
- [ ] Look for new database: `real-estate`
- [ ] Expand database
- [ ] Should see collections: `users`
- [ ] Click `users` collection
- [ ] Should see 3 users (admin, broker, user)

---

### Step 9: Test Property Creation

**Login as Broker**:
- [ ] POST http://localhost:5000/api/auth/login
  ```json
  {
    "email": "broker@realestate.com",
    "password": "broker123"
  }
  ```
- [ ] Copy token from response

**Create Property**:
- [ ] POST http://localhost:5000/api/properties
- [ ] Headers: `Authorization: Bearer YOUR_BROKER_TOKEN`
  ```json
  {
    "title": "Test Property",
    "description": "Beautiful apartment",
    "price": 5000000,
    "location": {
      "address": "123 Test Street",
      "city": "Mumbai",
      "state": "Maharashtra",
      "pincode": "400001"
    },
    "propertyType": "sell",
    "category": "apartment",
    "bedrooms": 3,
    "bathrooms": 2,
    "area": 1500,
    "amenities": ["Parking", "Gym"]
  }
  ```
- [ ] Should get success response
- [ ] Note the property ID

---

### Step 10: Test Admin Approval

**Login as Admin**:
- [ ] POST http://localhost:5000/api/auth/login
  ```json
  {
    "email": "admin@realestate.com",
    "password": "admin123"
  }
  ```
- [ ] Copy admin token

**Get Pending Properties**:
- [ ] GET http://localhost:5000/api/admin/properties/pending
- [ ] Headers: `Authorization: Bearer YOUR_ADMIN_TOKEN`
- [ ] Should see the property you created

**Approve Property**:
- [ ] PUT http://localhost:5000/api/admin/properties/PROPERTY_ID/verify
- [ ] Headers: `Authorization: Bearer YOUR_ADMIN_TOKEN`
- [ ] Should get success response

**View Approved Properties (Public)**:
- [ ] GET http://localhost:5000/api/properties
- [ ] No auth needed
- [ ] Should see the approved property

---

## 🎉 Final Verification

All these should be checked:

- [ ] ✅ Server starts without errors
- [ ] ✅ MongoDB connection successful
- [ ] ✅ Can access http://localhost:5000
- [ ] ✅ Can register users
- [ ] ✅ Can login and get tokens
- [ ] ✅ Broker can create properties
- [ ] ✅ Admin can approve properties
- [ ] ✅ Public can view approved properties
- [ ] ✅ Database `real-estate` visible in Compass
- [ ] ✅ Collections `users` and `properties` exist

---

## 🚀 You're Ready!

If all checkboxes are checked above, your backend is **100% operational**!

**Next Steps**:
1. 📱 Build your frontend (User/Broker/Admin panels)
2. 🔗 Connect frontend to this API
3. 🎨 Add property images to Cloudinary/AWS S3
4. 🌐 Deploy to Render/Railway when ready
5. 📊 Add analytics and monitoring

---

## 📚 Resources

- `README.md` - Complete documentation
- `API_TESTING.md` - All API endpoints
- `QUICK_SETUP.md` - Setup options
- `TROUBLESHOOTING.md` - Common issues
- `MONGODB_SETUP.md` - Database guide

---

## 🆘 Problems?

Check the troubleshooting guide:
```powershell
notepad TROUBLESHOOTING.md
```

Or review the error messages in your terminal where `npm start` is running.

---

**Print this checklist and check off items as you complete them!** ✅
