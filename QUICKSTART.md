# 🚀 Quick Start Guide - Real Estate Backend

Get up and running in 5 minutes!

---

## ⚡ Step 1: Seed the Database (1 min)

Run this command to create sample data:

```bash
npm run seed
```

**What this does:**
- ✅ Creates Admin account (admin@realestate.com / admin123)
- ✅ Creates Broker accounts  
- ✅ Creates 5 sample properties
- ✅ All properties are pre-approved

---

## ⚡ Step 2: Start Server (30 sec)

```bash
npm start
```

**Server URL:**
```
http://localhost:5000
```

**Test in browser:** Visit http://localhost:5000
Should see API info.

---

## ⚡ Step 3: Test API (2 min)

### Option A: Quick Browser Test

Visit in browser:
```
http://localhost:5000/api/properties
```

Should see list of properties! ✅

### Option B: Thunder Client (Recommended)

1. **Install Thunder Client** in VS Code
2. **Import collection**: `thunder-client/thunder-collection_Real-Estate-API.json`
3. **Test login**:
   - Open "Auth" → "Login Admin"
   - Click Send
   - Copy token

---

## ⚡ Step 4: Start Building Your Frontend! (1 min)

Create API service in your frontend:

```javascript
// services/api.js
const API_BASE_URL = 'http://localhost:5000';

// Get properties
fetch(`${API_BASE_URL}/api/properties`)
  .then(res => res.json())
  .then(data => console.log(data));
```

**For complete frontend guide:**
See `FRONTEND_INTEGRATION.md`

---

## 📦 What You Got

✅ Backend API running on port 5000
✅ MongoDB Atlas connected
✅ 4 user accounts (admin, brokers, user)
✅ 5 sample properties
✅ All endpoints working
✅ Ready for frontend connection!

---

## 🎯 Quick Test Workflow

1. **Login as Broker**
   ```
   POST http://localhost:5000/api/auth/login
   { "email": "broker@realestate.com", "password": "broker123" }
   ```

2. **Create Property** (use token from step 1)
   ```
   POST http://localhost:5000/api/properties
   Headers: { "Authorization": "Bearer YOUR_TOKEN" }
   ```

3. **Get All Properties** (public, no auth)
   ```
   GET http://localhost:5000/api/properties
   ```

---

## 🔥 Available Commands

```bash
npm start          # Start server
npm run dev        # Start with auto-reload
npm run seed       # Seed database
```

---

## 📚 Full Documentation

- **API Testing**: `API_TESTING.md`
- **Frontend Integration**: `FRONTEND_INTEGRATION.md`
- **Deployment**: `DEPLOYMENT.md`
- **Troubleshooting**: `TROUBLESHOOTING.md`

---

## 🎉 You're Ready!

Your backend is live and ready for your frontend!

**Next Step:** Start building your User/Broker/Admin panels!

---

## 💡 Quick Tips

- Seeded accounts work immediately
- All API endpoints are documented in `API_TESTING.md`
- Frontend examples in `FRONTEND_INTEGRATION.md`
- When ready, deploy with `DEPLOYMENT.md`

---

**Happy Coding! 🚀**
