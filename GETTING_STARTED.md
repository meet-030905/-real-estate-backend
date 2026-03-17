# 🚀 GETTING STARTED - Quick Setup Guide

## ⚡ 5-Minute Setup

Follow these steps to get your real estate backend running:

---

## ✅ Step 1: Verify Dependencies

Make sure you have installed all packages:

```bash
cd d:\real-estate-backend
npm install
```

You should see packages being installed.

---

## ✅ Step 2: Create .env File

### Option A: Manual Creation

1. **Create a new file** named `.env` in `d:\real-estate-backend\`
   
2. **Copy this template** and paste into `.env`:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.wnrszpyq.mongodb.net/real-estate?retryWrites=true&w=majority
JWT_SECRET=myRealEstateSecretKey2026
PORT=5000
NODE_ENV=development
```

3. **Replace**:
   - `YOUR_USERNAME` with your MongoDB Atlas username
   - `YOUR_PASSWORD` with your MongoDB Atlas password

### Option B: Quick PowerShell Command

```powershell
cd d:\real-estate-backend
Copy-Item .env.example .env
notepad .env
```

Then edit the MongoDB credentials and save.

---

## ✅ Step 3: Get MongoDB Connection String

### From MongoDB Compass (Easiest):

1. Open **MongoDB Compass**
2. You already have a connection to `cluster0.wnrszpyq.mongodb.net`
3. Right-click the connection → **Copy Connection String**
4. Paste into your `.env` file
5. Add `/real-estate` before the `?` in the connection string

### From MongoDB Atlas:

1. Go to https://cloud.mongodb.com
2. Login to your account
3. Click **"Connect"** on your cluster
4. Choose **"Connect your application"**
5. Copy the connection string
6. Update it with your username/password
7. Add `/real-estate` database name

**Final format should look like**:
```
mongodb+srv://username:password@cluster0.wnrszpyq.mongodb.net/real-estate?retryWrites=true&w=majority
```

---

## ✅ Step 4: Whitelist Your IP (Important!)

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com
2. Click **"Network Access"** (left sidebar)
3. Click **"Add IP Address"**
4. Choose **"Allow Access from Anywhere"** → `0.0.0.0/0`
5. Click **"Confirm"**

This allows your server to connect to MongoDB.

---

## ✅ Step 5: Start the Server

```bash
cd d:\real-estate-backend
npm start
```

### ✅ Expected Success Output:

```
✅ MongoDB Connected: cluster0.wnrszpyq.mongodb.net
📊 Database: real-estate
🚀 Server running on port 5000
📍 Environment: development
🌐 API URL: http://localhost:5000
```

### ❌ If You See Errors:

**"MongoDB Connection Error"**
- Check username/password in `.env`
- Verify IP is whitelisted
- Check internet connection

**"Port 5000 already in use"**
- Change PORT in `.env` to 5001
- Or kill the process using port 5000

**"Cannot find module"**
- Run `npm install` again

---

## ✅ Step 6: Test the API

### Quick Browser Test:

1. Open your browser
2. Go to: http://localhost:5000
3. You should see:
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

### Test Registration:

Use **Thunder Client** (VS Code extension) or **Postman**:

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test Admin",
  "email": "admin@test.com",
  "password": "admin123",
  "role": "admin",
  "phone": "1234567890"
}
```

If successful, you'll get a token!

---

## ✅ Step 7: Verify in MongoDB Compass

1. **Open MongoDB Compass**
2. **Connect** to your cluster
3. **Look for databases** on the left
4. **Find `real-estate` database**
5. **You should see**:
   - `users` collection (with your admin user)
   - `properties` collection (empty for now)

---

## 📋 Quick Checklist

Before you start developing:

- [ ] ✅ Node.js installed
- [ ] ✅ npm install completed
- [ ] ✅ `.env` file created with MongoDB credentials
- [ ] ✅ IP whitelisted in MongoDB Atlas
- [ ] ✅ Server starts without errors
- [ ] ✅ Root endpoint works (http://localhost:5000)
- [ ] ✅ Can register a user
- [ ] ✅ Can see user in MongoDB Compass

---

## 🎯 Next Steps

Once everything is working:

1. **Read API_TESTING.md** - Complete API testing guide
2. **Create test users** - Admin, Broker, User
3. **Test the workflow** - Create property → Approve → View
4. **Connect frontend** - Use the API in your frontend app
5. **Deploy** - When ready, deploy to Render/Railway

---

## 📚 Documentation Files

- **README.md** - Complete documentation
- **API_TESTING.md** - All API endpoints with examples
- **MONGODB_SETUP.md** - Detailed MongoDB connection guide
- **GETTING_STARTED.md** - This file (quick setup)

---

## 🆘 Need Help?

### Common Issues:

**Issue**: Server won't start
**Solution**: Check `.env` file exists and has correct format

**Issue**: MongoDB connection fails
**Solution**: 
1. Verify connection string format
2. Check username/password
3. Whitelist IP in Atlas

**Issue**: 401 Unauthorized on API calls
**Solution**: Include `Authorization: Bearer YOUR_TOKEN` header

**Issue**: Can't create `.env` file
**Solution**: Use PowerShell:
```powershell
New-Item .env -Type File
notepad .env
```

---

## 🎉 You're Ready!

If you can:
- ✅ Start the server
- ✅ See MongoDB connection success
- ✅ Register a user
- ✅ See the user in MongoDB Compass

**Then your backend is working perfectly!** 🚀

Start building your frontend or test all the API endpoints!

---

**Questions?** Check README.md or MONGODB_SETUP.md for more details.
