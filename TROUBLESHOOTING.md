# 🔧 Troubleshooting Guide

Common issues and solutions for the Real Estate Backend.

---

## 🔴 MongoDB Connection Issues

### Error: "MongoDB Connection Error"

**Possible Causes:**
1. Username or password incorrect
2. IP not whitelisted
3. Network connection issue
4. Connection string format wrong

**Solutions:**

#### Check 1: Verify .env file
```bash
# Open .env file and check format
notepad .env
```

Make sure it looks exactly like this:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.wnrszpyq.mongodb.net/real-estate?retryWrites=true&w=majority
```

✅ **Common mistakes**:
- ❌ Missing `mongodb+srv://`
- ❌ Spaces in the connection string
- ❌ Wrong database name (should be `/real-estate`)
- ❌ Missing `?retryWrites=true&w=majority`

#### Check 2: Verify MongoDB Atlas Credentials

1. Go to https://cloud.mongodb.com
2. Click **"Database Access"** (left sidebar)
3. Check your username
4. Click **"Edit"** → **"Edit Password"**
5. Set a new simple password (letters and numbers only, no special characters)
6. Update `.env` with new password

#### Check 3: Whitelist IP Address

1. In MongoDB Atlas, click **"Network Access"**
2. Click **"Add IP Address"**
3. Select **"Allow Access from Anywhere"** (0.0.0.0/0)
4. Click **"Confirm"**
5. Wait 1-2 minutes for changes to apply

#### Check 4: Test Connection in Compass

1. Open **MongoDB Compass**
2. Paste your connection string from `.env`
3. Click **"Connect"**
4. If Compass connects, your credentials are correct!

---

## 🔴 Server Won't Start

### Error: "Cannot find module"

**Solution:**
```bash
cd d:\real-estate-backend
npm install
```

### Error: "Port 5000 already in use"

**Solution 1:** Change port in `.env`:
```env
PORT=5001
```

**Solution 2:** Kill process using port 5000:
```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F
```

### Error: ".env file not found"

**Solution:**
```powershell
cd d:\real-estate-backend
# Check if .env exists
ls -Force .env

# If not, create it
Copy-Item .env.example .env
notepad .env
```

---

## 🔴 API Request Errors

### Error: 401 Unauthorized

**Causes:**
- Missing Authorization header
- Invalid token
- Token expired

**Solution:**
1. Make sure you're including the header:
   ```
   Authorization: Bearer YOUR_TOKEN_HERE
   ```

2. Get a fresh token:
   ```http
   POST http://localhost:5000/api/auth/login
   Content-Type: application/json

   {
     "email": "your@email.com",
     "password": "yourpassword"
   }
   ```

3. Copy the new token from response

### Error: 403 Forbidden

**Cause:** User doesn't have the right role

**Example scenarios:**
- User trying to create property (only brokers can)
- Broker trying to approve property (only admins can)
- Regular user accessing admin routes

**Solution:** Use the correct role for the action:
- Creating properties → Login as **broker**
- Approving properties → Login as **admin**
- Viewing properties → No login needed (public)

### Error: 404 Not Found

**Causes:**
1. Wrong endpoint URL
2. Property/User ID doesn't exist

**Solutions:**

Check the endpoint:
```bash
# Correct endpoints
POST /api/auth/register     ✅
POST /api/register          ❌ Wrong

GET /api/properties         ✅
GET /properties             ❌ Wrong
```

Check if ID exists:
```http
# First, get all properties
GET http://localhost:5000/api/properties

# Then use a real ID from the response
GET http://localhost:5000/api/properties/REAL_ID_HERE
```

### Error: 500 Internal Server Error

**Check server logs in terminal** for detailed error

**Common causes:**
1. Missing required fields in request
2. Invalid data format
3. Database connection lost

**Solution:**
```http
# Make sure all required fields are included
POST http://localhost:5000/api/properties
Content-Type: application/json
Authorization: Bearer YOUR_TOKEN

{
  "title": "Required",
  "description": "Required",
  "price": 5000000,  // Must be number, not string
  "location": {
    "address": "Required",
    "city": "Required",
    "state": "Required",
    "pincode": "Required"
  },
  "propertyType": "sell",  // Must be: buy, sell, or rent
  "area": 1500  // Required, must be number
}
```

---

## 🔴 PowerShell Script Execution Errors

### Error: "running scripts is disabled"

When trying to run `npm` commands:

**Solution:**
```powershell
# Run PowerShell as Administrator
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser

# Then try npm command again
npm install
```

---

## 🔴 Authentication Issues

### Issue: Can't create admin user

**Solution:** Anyone can register with any role. To create admin:

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "admin123",
  "role": "admin",  // Specify admin role
  "phone": "1234567890"
}
```

### Issue: Forgot to save token

**Solution:** Just login again to get a new token:
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "your@email.com",
  "password": "yourpassword"
}
```

### Issue: Token expired

**Symptom:** Was working, now getting 401 errors

**Solution:** Tokens expire after 24 hours. Login again:
```http
POST http://localhost:5000/api/auth/login
```

---

## 🔴 Data Validation Errors

### Issue: "Please provide a name/email/password"

**Solution:** Make sure required fields are in request body:

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Must not be empty",
  "email": "must@be.email",
  "password": "min6chars"
}
```

### Issue: "User already exists"

**Solution:** Email is already registered. Either:
1. Use a different email
2. Login instead of register
3. Delete old user (as admin)

---

## 🔴 MongoDB Compass Issues

### Issue: Can't see collections

**Cause:** Collections only appear after you insert data

**Solution:**
1. Start your server: `npm start`
2. Register a user via API
3. Refresh Compass
4. Collections should appear!

### Issue: Can't connect in Compass

**Solution:** Use the exact same connection string from `.env`:

1. Copy connection string from `.env` file
2. Paste in Compass
3. Click Connect

---

## 🔴 Testing Issues

### Issue: Postman/Thunder Client not working

**Checklist:**
- [ ] Server is running (`npm start`)
- [ ] Using correct URL: `http://localhost:5000/api/...`
- [ ] Content-Type header set to `application/json`
- [ ] For protected routes: Authorization header included
- [ ] Request body is valid JSON

### Issue: Can't test in browser

**Note:** Browser can only test GET requests

For POST/PUT/DELETE, use:
- **Thunder Client** (VS Code extension) - Recommended
- **Postman** (Desktop app)
- **REST Client** (VS Code extension)

---

## 🔴 Deployment Issues

### Issue: Environment variables not working on Render/Railway

**Solution:**
1. Add ALL variables from `.env` to deployment platform
2. Don't include `.env` file in deployment
3. Check spelling of variable names (case-sensitive)

### Issue: MongoDB connection fails in production

**Solution:**
1. In MongoDB Atlas → Network Access
2. Make sure `0.0.0.0/0` is whitelisted
3. Or add your hosting platform's IP addresses

---

## ✅ Quick Diagnostic Checklist

Run through this if nothing works:

1. **Server running?**
   ```bash
   npm start
   # Should see: "✅ MongoDB Connected"
   ```

2. **MongoDB connected?**
   - Check Compass can connect
   - Check IP whitelisted
   - Check credentials

3. **Test simple endpoint:**
   ```bash
   # In browser
   http://localhost:5000
   # Should see JSON response
   ```

4. **Can register user?**
   ```http
   POST http://localhost:5000/api/auth/register
   # Should get token back
   ```

5. **If all above work:** Your backend is fine! Issue is with specific request.

---

## 📞 Still Having Issues?

### Debug Mode

Enable detailed error messages by setting in `.env`:
```env
NODE_ENV=development
```

Restart server and check console output for detailed errors.

### Check Server Logs

When you make a request, check the terminal running `npm start` for error messages.

### Common Log Messages

✅ **Good:**
```
✅ MongoDB Connected: cluster0.wnrszpyq.mongodb.net
📊 Database: real-estate
🚀 Server running on port 5000
```

❌ **Bad:**
```
❌ MongoDB Connection Error: ...
```
→ Check MongoDB setup

❌ **Error:**
```
Error: listen EADDRINUSE: address already in use :::5000
```
→ Port 5000 in use, change PORT in `.env`

---

## 🛠️ Reset Everything

If all else fails, start fresh:

```bash
# 1. Stop server (Ctrl+C)

# 2. Delete node_modules
cd d:\real-estate-backend
Remove-Item -Recurse -Force node_modules

# 3. Reinstall
npm install

# 4. Recreate .env
Copy-Item .env.example .env
notepad .env

# 5. Start fresh
npm start
```

---

**Most issues are solved by:**
1. ✅ Correct `.env` file format
2. ✅ IP whitelisted in MongoDB Atlas
3. ✅ Including Authorization header for protected routes
4. ✅ Using correct user role for actions

**Good luck!** 🚀
