# 🚀 Quick Setup Script for Real Estate Backend

## Option 1: Automatic Setup (Recommended)

If you have your MongoDB connection string from Compass:

```powershell
# Run this script
cd d:\real-estate-backend
.\setup-connection.ps1
```

The script will:
1. Ask for your connection string from Compass
2. Extract username and password
3. Create `.env` file automatically
4. You're ready to run `npm start`!

---

## Option 2: Manual Setup

### Step 1: Get Connection String from Compass

1. **Open MongoDB Compass**
2. **Right-click** on `cluster0.wnrszpyq.mongodb.net`
3. **Select** "Copy Connection String"
4. **You'll get something like**:
   ```
   mongodb+srv://username:password@cluster0.wnrszpyq.mongodb.net/test
   ```

### Step 2: Create .env File

```powershell
# Copy the example file
cd d:\real-estate-backend
Copy-Item .env.example .env

# Open in editor
notepad .env
```

### Step 3: Update .env

Replace the placeholders with your actual credentials:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.wnrszpyq.mongodb.net/real-estate?retryWrites=true&w=majority
JWT_SECRET=realEstate_Mumbai_Cluster_Secret_2026
PORT=5000
NODE_ENV=development
```

**Example** (with real credentials):
```env
MONGODB_URI=mongodb+srv://admin123:MyPass456@cluster0.wnrszpyq.mongodb.net/real-estate?retryWrites=true&w=majority
JWT_SECRET=realEstate_Mumbai_Cluster_Secret_2026
PORT=5000
NODE_ENV=development
```

### Step 4: Start Server

```powershell
npm start
```

**Expected output**:
```
✅ MongoDB Connected: cluster0.wnrszpyq.mongodb.net
📊 Database: real-estate
🚀 Server running on port 5000
🌐 API URL: http://localhost:5000
```

---

## Option 3: I'll Do It For You!

**Share your MongoDB credentials** and I'll create the `.env` file for you.

Just provide:
1. Your MongoDB Atlas username
2. Your MongoDB Atlas password

I'll create the complete `.env` file with the correct connection string for your `cluster0.wnrszpyq.mongodb.net` cluster.

---

## ✅ Verify Setup

After creating `.env`, test the connection:

```powershell
# Start the server
npm start

# In another terminal, test the API
curl http://localhost:5000
```

You should see:
```json
{
  "success": true,
  "message": "Real Estate Backend API",
  "version": "1.0.0"
}
```

---

## 🆘 Troubleshooting

### Issue: "MongoDB Connection Error"

**Check:**
1. ✅ Username and password are correct
2. ✅ IP is whitelisted in MongoDB Atlas (Network Access → 0.0.0.0/0)
3. ✅ `.env` file exists in `d:\real-estate-backend\`
4. ✅ No typos in connection string

### Issue: "Cannot run script"

```powershell
# Enable script execution
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser

# Try again
.\setup-connection.ps1
```

### Issue: ".env file not loading"

```powershell
# Check if file exists
ls -Force .env

# Check file contents
cat .env
```

---

## 🎯 Next Steps After Setup

Once your server is running:

1. **Test Registration**:
   ```http
   POST http://localhost:5000/api/auth/register
   {
     "name": "Admin",
     "email": "admin@test.com",
     "password": "admin123",
     "role": "admin"
   }
   ```

2. **Check MongoDB Compass**:
   - Refresh the connection
   - You should see new database: `real-estate`
   - Collections: `users`, `properties`

3. **Start building your frontend!** 🎨

---

**Need help?** Check:
- `MONGODB_SETUP.md` - Detailed MongoDB guide
- `TROUBLESHOOTING.md` - Common issues
- `API_TESTING.md` - Test your endpoints
