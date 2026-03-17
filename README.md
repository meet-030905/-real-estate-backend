# 🏠 Real Estate Backend API

A comprehensive Node.js/Express backend for a real estate platform with role-based access control supporting Users, Brokers, and Admins.

## 📚 Quick Links

- **[API Testing Guide](./API_TESTING.md)** - Test all endpoints with examples
- **[Frontend Integration](./FRONTEND_INTEGRATION.md)** - Connect your frontend
- **[Deployment Guide](./DEPLOYMENT.md)** - Deploy to Render (free hosting)
- **[MongoDB Setup](./MONGODB_SETUP.md)** - Database configuration
- **[Troubleshooting](./TROUBLESHOOTING.md)** - Common issues and solutions

---

## 🌟 Features

### 👤 User Roles
- **User**: Browse and search properties, view property details, manage profile
- **Broker**: List properties, manage own listings, view submission status
- **Admin**: Verify/reject properties, manage users, full system access

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Secure password hashing with bcryptjs

### 🏘️ Property Management
- Create, read, update, delete (CRUD) operations
- Property types: Buy, Sell, Rent
- Categories: Apartment, House, Villa, Plot, Commercial
- Status workflow: Pending → Approved/Rejected
- Rich property details (bedrooms, bathrooms, area, amenities, images)
- Location-based search

### 👨‍💼 Admin Controls
- Approve/reject property listings
- User management
- View all properties (including pending/rejected)

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (FREE tier)
- npm or yarn

### Installation

1. **Clone/Navigate to the project**
   ```bash
   cd d:\real-estate-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your MongoDB credentials:
   ```env
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/real-estate?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_this
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the server**
   
   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```

   Production mode:
   ```bash
   npm start
   ```

5. **Seed database with sample data** (Optional)
   ```bash
   npm run seed
   ```
   This creates:
   - Admin account (admin@realestate.com / admin123)
   - Broker accounts
   - Sample properties

6. **You should see:**
   ```
   ✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
   📊 Database: real-estate
   🚀 Server running on port 5000
   📍 Environment: development
   🌐 API URL: http://localhost:5000
   ```

---

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/auth/register` | Register new user | Public |
| POST | `/auth/login` | Login user | Public |

**Register Example:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user",
  "phone": "1234567890"
}
```

**Login Example:**
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Property Routes (`/api/properties`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/properties` | Get all approved properties | Public |
| GET | `/properties/:id` | Get single property | Public |
| POST | `/properties` | Create new property | Broker |
| PUT | `/properties/:id` | Update property | Broker (own) |
| DELETE | `/properties/:id` | Delete property | Broker (own) |
| GET | `/properties/broker/my-properties` | Get broker's properties | Broker |

**Query Parameters for GET /properties:**
- `propertyType`: buy, sell, rent
- `city`: filter by city
- `minPrice`: minimum price
- `maxPrice`: maximum price
- `category`: apartment, house, villa, plot, commercial

**Create Property Example (Broker):**
```json
POST /api/properties
Headers: { "Authorization": "Bearer YOUR_TOKEN" }

{
  "title": "Luxurious 3BHK Apartment",
  "description": "Spacious apartment with modern amenities",
  "price": 5000000,
  "location": {
    "address": "123 Main Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  },
  "propertyType": "sell",
  "category": "apartment",
  "bedrooms": 3,
  "bathrooms": 2,
  "area": 1500,
  "amenities": ["Parking", "Gym", "Swimming Pool"],
  "images": ["url1.jpg", "url2.jpg"]
}
```

---

### Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/admin/properties` | Get all properties | Admin |
| GET | `/admin/properties/pending` | Get pending properties | Admin |
| PUT | `/admin/properties/:id/verify` | Approve property | Admin |
| PUT | `/admin/properties/:id/reject` | Reject property | Admin |
| GET | `/admin/users` | Get all users | Admin |
| DELETE | `/admin/users/:id` | Delete user | Admin |

**Approve Property Example:**
```json
PUT /api/admin/properties/:id/verify
Headers: { "Authorization": "Bearer ADMIN_TOKEN" }
```

**Reject Property Example:**
```json
PUT /api/admin/properties/:id/reject
Headers: { "Authorization": "Bearer ADMIN_TOKEN" }

{
  "reason": "Incomplete property details"
}
```

---

### User Routes (`/api/users`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/users/profile` | Get user profile | Private |
| PUT | `/users/profile` | Update profile | Private |

---

## 🔑 Authorization

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

Get the token from login/register response and include it in subsequent requests.

---

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (hashed),
  role: ['user', 'broker', 'admin'],
  phone: String,
  createdAt: Date
}
```

### Property Model
```javascript
{
  title: String (required),
  description: String (required),
  price: Number (required),
  location: {
    address: String,
    city: String,
    state: String,
    pincode: String
  },
  propertyType: ['buy', 'sell', 'rent'],
  category: ['apartment', 'house', 'villa', 'plot', 'commercial'],
  bedrooms: Number,
  bathrooms: Number,
  area: Number (sq.ft),
  amenities: [String],
  images: [String],
  status: ['pending', 'approved', 'rejected'],
  broker: ObjectId (ref: User),
  verifiedBy: ObjectId (ref: User),
  verificationDate: Date,
  rejectionReason: String,
  timestamps: true
}
```

---

## 🌐 Deployment

### Deploy to Render.com (FREE)

1. **Create account** at [render.com](https://render.com)

2. **Create new Web Service**
   - Connect your GitHub repository
   - or upload your code

3. **Configure:**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables from `.env`

4. **Deploy** and get your public URL like:
   ```
   https://your-app.onrender.com
   ```

### Deploy to Railway.app (FREE)

1. **Create account** at [railway.app](https://railway.app)

2. **New Project → Deploy from GitHub**

3. **Add environment variables**

4. **Deploy** and get your URL

---

## 📊 MongoDB Atlas Setup (FREE)

1. **Go to** [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. **Create FREE account**

3. **Create a Cluster**
   - Choose **M0 FREE tier** (512MB)
   - Select region closest to you
   - Create cluster

4. **Create Database User**
   - Database Access → Add New User
   - Username: `your_username`
   - Password: `your_password`
   - Save

5. **Whitelist IP**
   - Network Access → Add IP Address
   - Allow Access from Anywhere: `0.0.0.0/0` (for development)

6. **Get Connection String**
   - Clusters → Connect → Connect your application
   - Copy connection string:
     ```
     mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/real-estate?retryWrites=true&w=majority
     ```
   - Replace `<password>` with your actual password

7. **Add to `.env` file**

---

## 🧪 Testing with Postman/Thunder Client

### Create Admin User (First Time)

Since you need an admin to verify properties, create the first admin user manually:

**Option 1: Register with role**
```json
POST /api/auth/register
{
  "name": "Admin User",
  "email": "admin@realestate.com",
  "password": "admin123",
  "role": "admin"
}
```

**Option 2: Update role in MongoDB Compass**
1. Register as normal user
2. Open MongoDB Compass
3. Connect to your cluster
4. Find user in `users` collection
5. Edit `role` field to `"admin"`

### Workflow Test

1. **Register Users**
   - Register a broker (role: "broker")
   - Register a user (role: "user")
   - Register an admin (role: "admin")

2. **Broker Creates Property**
   - Login as broker (get token)
   - Create property → Status: "pending"

3. **Admin Verifies**
   - Login as admin (get token)
   - Get pending properties
   - Approve or reject

4. **User Browses**
   - Get all approved properties (no auth needed)
   - Search with filters

---

## 📁 Project Structure

```
real-estate-backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── propertyController.js # Property CRUD
│   ├── adminController.js   # Admin operations
│   └── userController.js    # User profile
├── middleware/
│   └── auth.js              # JWT & role verification
├── models/
│   ├── User.js              # User schema
│   └── Property.js          # Property schema
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── propertyRoutes.js    # Property endpoints
│   ├── adminRoutes.js       # Admin endpoints
│   └── userRoutes.js        # User endpoints
├── .env                     # Environment variables (create this)
├── .env.example             # Environment template
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
├── server.js               # Entry point
└── README.md              # This file
```

---

## 🔒 Security Best Practices

1. **Change JWT_SECRET** in production to a strong random string
2. **Use HTTPS** in production (Render/Railway provide this)
3. **Whitelist specific IPs** in MongoDB Atlas for production
4. **Don't commit `.env`** file to Git
5. **Validate input** on frontend before API calls
6. **Set rate limiting** for production (future enhancement)

---

## 🎯 Next Steps

1. **Frontend Integration**
   - Connect your frontend to this API
   - Store JWT token in localStorage/cookies
   - Add axios/fetch calls to endpoints

2. **Image Upload**
   - Integrate Cloudinary or AWS S3 for property images
   - Add multer middleware for file handling

3. **Advanced Features**
   - Property favorites/wishlist
   - Contact broker functionality
   - Email notifications
   - Search with filters (price range, location)
   - Pagination for property listings

---

## 🐛 Common Issues

### "MongoDB Connection Error"
- Check your `MONGODB_URI` in `.env`
- Ensure IP is whitelisted in MongoDB Atlas
- Verify username/password are correct

### "Not authorized"
- Include `Authorization: Bearer TOKEN` header
- Token expires after 24 hours, login again

### "Port already in use"
- Change `PORT` in `.env` file
- Or kill process using port 5000

---

## 📞 Support

For issues or questions, check:
- MongoDB Atlas docs: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- Express.js docs: [expressjs.com](https://expressjs.com)
- JWT docs: [jwt.io](https://jwt.io)

---

## 📝 License

ISC

---

**Built with ❤️ for Real Estate Platform**
