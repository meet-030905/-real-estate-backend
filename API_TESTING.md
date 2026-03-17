# API Testing Guide - Real Estate Backend

This file contains ready-to-use API requests for testing your backend.

## Prerequisites
- Server running on http://localhost:5000
- Use **Postman**, **Thunder Client** (VS Code extension), or **REST Client** (VS Code extension)

---

## 1️⃣ Authentication Endpoints

### Register Admin User
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@realestate.com",
  "password": "admin123",
  "role": "admin",
  "phone": "9876543210"
}
```

### Register Broker
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Broker John",
  "email": "broker@realestate.com",
  "password": "broker123",
  "role": "broker",
  "phone": "9876543211"
}
```

### Register Normal User
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "User Mike",
  "email": "user@realestate.com",
  "password": "user123",
  "role": "user",
  "phone": "9876543212"
}
```

### Login (Get Token)
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "broker@realestate.com",
  "password": "broker123"
}
```
**Copy the token from response!**

---

## 2️⃣ Property Endpoints

### Get All Approved Properties (Public - No Auth)
```http
GET http://localhost:5000/api/properties
```

### Get Properties with Filters
```http
GET http://localhost:5000/api/properties?propertyType=sell&city=Mumbai&minPrice=1000000&maxPrice=10000000
```

### Get Single Property
```http
GET http://localhost:5000/api/properties/PROPERTY_ID_HERE
```

### Create Property (Broker Only) ⚡ REQUIRES TOKEN
```http
POST http://localhost:5000/api/properties
Authorization: Bearer YOUR_BROKER_TOKEN_HERE
Content-Type: application/json

{
  "title": "Luxurious 3BHK Apartment in Prime Location",
  "description": "Spacious 3BHK apartment with modern amenities, beautiful city views, and excellent connectivity to all major areas.",
  "price": 7500000,
  "location": {
    "address": "Tower A, Floor 12, Prestige Heights, Worli Sea Face",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400018"
  },
  "propertyType": "sell",
  "category": "apartment",
  "bedrooms": 3,
  "bathrooms": 2,
  "area": 1650,
  "amenities": ["Parking", "Gym", "Swimming Pool", "Security", "Power Backup", "Lift"],
  "images": [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
  ]
}
```

### Update Property (Broker - Own Properties Only) ⚡ REQUIRES TOKEN
```http
PUT http://localhost:5000/api/properties/PROPERTY_ID_HERE
Authorization: Bearer YOUR_BROKER_TOKEN_HERE
Content-Type: application/json

{
  "price": 8000000,
  "description": "Updated description with price change"
}
```

### Delete Property (Broker - Own Properties Only) ⚡ REQUIRES TOKEN
```http
DELETE http://localhost:5000/api/properties/PROPERTY_ID_HERE
Authorization: Bearer YOUR_BROKER_TOKEN_HERE
```

### Get My Properties (Broker) ⚡ REQUIRES TOKEN
```http
GET http://localhost:5000/api/properties/broker/my-properties
Authorization: Bearer YOUR_BROKER_TOKEN_HERE
```

---

## 3️⃣ Admin Endpoints

### Get All Properties (Including Pending/Rejected) ⚡ REQUIRES ADMIN TOKEN
```http
GET http://localhost:5000/api/admin/properties
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

### Get Pending Properties ⚡ REQUIRES ADMIN TOKEN
```http
GET http://localhost:5000/api/admin/properties/pending
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

### Approve Property ⚡ REQUIRES ADMIN TOKEN
```http
PUT http://localhost:5000/api/admin/properties/PROPERTY_ID_HERE/verify
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

### Reject Property ⚡ REQUIRES ADMIN TOKEN
```http
PUT http://localhost:5000/api/admin/properties/PROPERTY_ID_HERE/reject
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
Content-Type: application/json

{
  "reason": "Incomplete property information. Please add more details and images."
}
```

### Get All Users ⚡ REQUIRES ADMIN TOKEN
```http
GET http://localhost:5000/api/admin/users
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

### Get Users by Role ⚡ REQUIRES ADMIN TOKEN
```http
GET http://localhost:5000/api/admin/users?role=broker
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

### Delete User ⚡ REQUIRES ADMIN TOKEN
```http
DELETE http://localhost:5000/api/admin/users/USER_ID_HERE
Authorization: Bearer YOUR_ADMIN_TOKEN_HERE
```

---

## 4️⃣ User Profile Endpoints

### Get Profile ⚡ REQUIRES TOKEN
```http
GET http://localhost:5000/api/users/profile
Authorization: Bearer YOUR_TOKEN_HERE
```

### Update Profile ⚡ REQUIRES TOKEN
```http
PUT http://localhost:5000/api/users/profile
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "9999999999"
}
```

---

## 📝 Testing Workflow

Follow this order to test the complete system:

### Step 1: Create Users
1. Register Admin → Save token
2. Register Broker → Save token
3. Register User → Save token

### Step 2: Broker Creates Property
1. Login as Broker
2. Create property (status will be "pending")
3. Note the property ID from response

### Step 3: Admin Reviews
1. Login as Admin
2. Get pending properties
3. Approve or reject the property

### Step 4: Public View
1. Get all properties (no auth needed)
2. Property should now be visible

### Step 5: Test Filters
1. Search by city, price range, type
2. Test different filter combinations

---

## 🛠️ Using Thunder Client (VS Code)

1. Install **Thunder Client** extension in VS Code
2. Create a new request
3. Copy-paste the requests from above
4. For token-based requests:
   - Go to "Auth" tab
   - Select "Bearer"
   - Paste your token

---

## 🛠️ Using Postman

1. Create new collection "Real Estate API"
2. Add requests from above
3. For authorization:
   - Select "Bearer Token"
   - Paste token in the token field
4. Use Variables for BASE_URL and tokens

---

## 📌 Important Notes

- **Token expires after 24 hours** - login again to get a new token
- **Replace placeholders**:
  - `YOUR_BROKER_TOKEN_HERE` with actual broker token
  - `YOUR_ADMIN_TOKEN_HERE` with actual admin token
  - `PROPERTY_ID_HERE` with actual property ID
  - `USER_ID_HERE` with actual user ID

- **Test root endpoint** first:
  ```http
  GET http://localhost:5000
  ```
  Should return API info

---

## 🐛 Troubleshooting

**401 Unauthorized**
- Token missing or invalid
- Token expired (login again)
- Wrong role for the endpoint

**403 Forbidden**
- User doesn't have permission for this action
- Example: User trying to create property (only brokers can)

**404 Not Found**
- Wrong endpoint URL
- Property/User ID doesn't exist

**500 Internal Server Error**
- Check server logs
- MongoDB connection issue
- Validation error in request body

---

## 🎯 Quick Test Script

Run this in order:

1. ✅ GET / (check server is running)
2. ✅ POST /auth/register (create admin)
3. ✅ POST /auth/register (create broker)
4. ✅ POST /auth/login (login as broker)
5. ✅ POST /properties (create property with broker token)
6. ✅ POST /auth/login (login as admin)
7. ✅ GET /admin/properties/pending (view pending as admin)
8. ✅ PUT /admin/properties/:id/verify (approve as admin)
9. ✅ GET /properties (view approved properties - public)

**All working? Your backend is ready!** 🎉
