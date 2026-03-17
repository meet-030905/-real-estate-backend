# Deployment Guide - Render (Free Tier)

Complete step-by-step guide to deploy your Real Estate Backend to **Render** for FREE.

---

## 📋 Prerequisites

Before deployment:

- ✅ Backend working locally
- ✅ MongoDB Atlas database configured
- ✅ GitHub account
- ✅ Code pushed to GitHub repository

---

## Part 1: Prepare Your Code

### Step 1: Update `.gitignore`

Ensure `.env` file is NOT committed to Git:

```gitignore
# Dependencies
node_modules/

# Environment variables
.env
.env.local
.env.*.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Thunder Client
thunder-tests/

# OS files
.DS_Store
Thumbs.db
```

### Step 2: Verify `package.json`

Make sure you have the start script:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node seeders/seedData.js"
  }
}
```

### Step 3: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit - Real Estate Backend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

---

## Part 2: Prepare MongoDB Atlas

### Step 1: Update Network Access

1. Go to **MongoDB Atlas** → Your Cluster
2. Click **Network Access** (left sidebar)
3. Click **Add IP Address**
4. Click **Allow Access from Anywhere** (0.0.0.0/0)
5. Click **Confirm**

> **Why?** Render uses dynamic IPs, so we need to allow all IPs for the free tier.

### Step 2: Copy Connection String

Your connection string should look like:
```
mongodb+srv://realstate_user:rLkvUq9D5zJWf0od@cluster0.wnszpyg.mongodb.net/real-estate?retryWrites=true&w=majority
```

---

## Part 3: Deploy to Render

### Step 1: Create Render Account

1. Go to [https://render.com](https://render.com)
2. Click **Sign Up**
3. Sign up with **GitHub** (recommended)
4. Authorize Render to access your GitHub

### Step 2: Create New Web Service

1. Click **New +** (top right)
2. Select **Web Service**
3. Connect your repository:
   - Click **Connect Account** if not connected
   - Find and select your backend repository
   - Click **Connect**

### Step 3: Configure Service

Fill in the following details:

| Field | Value |
|-------|-------|
| **Name** | `real-estate-backend` (or your choice) |
| **Region** | Choose closest to you (e.g., Singapore, Frankfurt) |
| **Branch** | `main` |
| **Root Directory** | Leave blank |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | **Free** |

### Step 4: Add Environment Variables

Click **Advanced** → **Add Environment Variable**

Add the following variables:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | `realEstate_Mumbai_Cluster_Secret_2026` |
| `PORT` | `5000` |
| `NODE_ENV` | `production` |

**Example:**

```
MONGODB_URI=mongodb+srv://realstate_user:rLkvUq9D5zJWf0od@cluster0.wnszpyg.mongodb.net/real-estate?retryWrites=true&w=majority

JWT_SECRET=realEstate_Mumbai_Cluster_Secret_2026

PORT=5000

NODE_ENV=production
```

### Step 5: Deploy!

1. Click **Create Web Service**
2. Wait for deployment (5-10 minutes)
3. Watch the logs for any errors

---

## Part 4: Verify Deployment

### Step 1: Check Service URL

Once deployed, you'll get a URL like:
```
https://real-estate-backend-xxxx.onrender.com
```

### Step 2: Test Root Endpoint

Open browser and visit:
```
https://your-app-name.onrender.com
```

You should see:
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

### Step 3: Test API Endpoints

Use Thunder Client or Postman with your Render URL:

**Example: Get Properties**
```
GET https://your-app-name.onrender.com/api/properties
```

---

## Part 5: Seed Production Database (Optional)

### Option 1: Using Render Shell

1. Go to Render Dashboard → Your Service
2. Click **Shell** tab
3. Run: `npm run seed`

### Option 2: Temporarily Update Start Command

1. Change **Start Command** to: `npm run seed && npm start`
2. Wait for deployment
3. Change back to: `npm start`

---

## Part 6: Update Frontend

Update your frontend to use the Render URL:

```javascript
// .env.production
NEXT_PUBLIC_API_URL=https://your-app-name.onrender.com
```

---

## 🎯 Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas allows access from anywhere (0.0.0.0/0)
- [ ] Render account created
- [ ] Web service created and configured
- [ ] Environment variables added
- [ ] Deployment successful (check logs)
- [ ] Root endpoint accessible
- [ ] API endpoints working
- [ ] Database seeded (optional)
- [ ] Frontend updated with new URL

---

## ⚡ Important Notes

### Free Tier Limitations

**Render Free Tier:**
- ✅ 750 hours/month (enough for one service)
- ✅ Automatic HTTPS
- ✅ Continuous deployment from GitHub
- ⚠️ **Spins down after 15 minutes of inactivity**
- ⚠️ **Cold starts take 30-50 seconds**

**What this means:**
- First request after inactivity will be slow
- Perfect for development/testing
- Not ideal for production with high traffic

### Keeping Service Active

If you want to prevent spin-down, use a service like:
- **UptimeRobot** (free): Pings your API every 5 minutes
- **Cron-Job.org**: Schedule periodic requests

---

## 🔄 Continuous Deployment

**Auto-deploy on every Git push:**

1. Make changes to your code
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update feature"
   git push
   ```
3. Render automatically detects and deploys!

---

## 🐛 Troubleshooting

### Build Failed

**Check Render logs for errors:**
- Missing dependencies? Run `npm install` locally
- Syntax errors? Fix in code
- Wrong Node version? Add `"engines"` to package.json:
  ```json
  "engines": {
    "node": "18.x"
  }
  ```

### MongoDB Connection Failed

- ✅ Check MongoDB Atlas IP whitelist (should be 0.0.0.0/0)
- ✅ Verify `MONGODB_URI` environment variable
- ✅ Check MongoDB Atlas cluster is running

### 500 Internal Server Error

- Check Render logs for specific error
- Usually JWT_SECRET or MONGODB_URI issue

### Service Not Responding

- Free tier spins down after 15 minutes
- First request takes 30-50 seconds to wake up
- This is normal for free tier

---

## 📊 Monitoring

### View Logs

1. Go to Render Dashboard
2. Select your service
3. Click **Logs** tab
4. See real-time server logs

### Metrics

Free tier includes:
- Request count
- Response time
- Memory usage
- CPU usage

---

## 🚀 Upgrade Options

When ready for production:

### Render Paid Plans

**Starter ($7/month):**
- No spin-down
- Better performance
- More resources

**Standard ($25/month):**
- Even better performance
- More memory/CPU

### Alternatives

- **Railway** (similar pricing)
- **Fly.io** (free tier available)
- **DigitalOcean App Platform** ($5/month)
- **Heroku** (no free tier anymore)

---

## 🎓 Next Steps

After successful deployment:

1. **Test all endpoints** with production URL
2. **Update frontend** to use production API
3. **Deploy frontend** (Vercel, Netlify, etc.)
4. **Set up monitoring** (UptimeRobot)
5. **Add custom domain** (optional, available in paid plans)

---

## 📝 Quick Reference

### Your Service URLs

**Render Dashboard:**
```
https://dashboard.render.com
```

**Your API:**
```
https://your-app-name.onrender.com
```

**Endpoints:**
- Auth: `https://your-app-name.onrender.com/api/auth`
- Properties: `https://your-app-name.onrender.com/api/properties`
- Admin: `https://your-app-name.onrender.com/api/admin`
- Users: `https://your-app-name.onrender.com/api/users`

---

## ✅ Success!

Your backend is now live and accessible worldwide! 🌍

**Share your API with your frontend team** and start building amazing applications!

---

## Need Help?

- Render Documentation: https://render.com/docs
- Render Community: https://community.render.com
- MongoDB Atlas Support: https://www.mongodb.com/docs/atlas

---

**Happy Deploying! 🚀**
