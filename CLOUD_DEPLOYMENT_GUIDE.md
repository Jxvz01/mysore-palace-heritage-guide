# ☁️ Cloud Deployment Guide - Production Setup

This guide will help you deploy your Mysore Palace application to the cloud for permanent, professional hosting.

## 🎯 What You'll Get
- ✅ Permanent URLs that never change
- ✅ 24/7 uptime (no need to keep your PC on)
- ✅ Professional HTTPS domains
- ✅ Scalable infrastructure
- ✅ Free tier available

---

## 📊 Recommended Stack

| Component | Service | Cost | Why |
|-----------|---------|------|-----|
| **Backend** | Railway | Free ($5/month credit) | Easy Node.js deployment, built-in MongoDB |
| **Frontend** | Vercel | Free | Perfect for React/Vite, auto-deploys |
| **Database** | MongoDB Atlas | Free | Cloud MongoDB, 512MB free tier |

---

# Part 1: Deploy Backend to Railway

## Step 1: Prepare Backend for Deployment

### 1.1 Create `.env` file (if not exists)
Create `backend\.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mysore-palace
JWT_SECRET=your-super-secret-jwt-key-change-this
NODE_ENV=production
```

### 1.2 Update `package.json`
Ensure your `backend/package.json` has:
```json
{
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### 1.3 Create `.gitignore` (if not exists)
Create `backend\.gitignore`:
```
node_modules/
.env
uploads/
*.log
```

---

## Step 2: Setup MongoDB Atlas (Cloud Database)

### 2.1 Create Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new project: "Mysore Palace"

### 2.2 Create Cluster
1. Click **"Build a Database"**
2. Choose **FREE** tier (M0)
3. Select region closest to you (e.g., Mumbai for India)
4. Cluster name: `mysore-palace-cluster`
5. Click **Create**

### 2.3 Setup Database Access
1. Go to **Database Access** (left sidebar)
2. Click **Add New Database User**
3. Username: `mysore-admin`
4. Password: Generate a secure password (SAVE THIS!)
5. Database User Privileges: **Read and write to any database**
6. Click **Add User**

### 2.4 Setup Network Access
1. Go to **Network Access** (left sidebar)
2. Click **Add IP Address**
3. Click **Allow Access from Anywhere** (0.0.0.0/0)
4. Click **Confirm**

### 2.5 Get Connection String
1. Go to **Database** (left sidebar)
2. Click **Connect** on your cluster
3. Choose **Connect your application**
4. Copy the connection string:
```
mongodb+srv://mysore-admin:<password>@mysore-palace-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
```
5. Replace `<password>` with your actual password
6. Add database name at the end:
```
mongodb+srv://mysore-admin:YOUR_PASSWORD@mysore-palace-cluster.xxxxx.mongodb.net/mysore-palace?retryWrites=true&w=majority
```

**📝 SAVE THIS CONNECTION STRING!**

---

## Step 3: Deploy to Railway

### 3.1 Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (recommended)

### 3.2 Create New Project
1. Click **New Project**
2. Choose **Deploy from GitHub repo**
3. If not connected, connect your GitHub account
4. **OR** choose **Deploy from local directory**

### 3.3 Option A: Deploy from GitHub (Recommended)

#### Push to GitHub first:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
git init
git add .
git commit -m "Initial backend commit"
# Create a new repo on GitHub called "mysore-palace-backend"
git remote add origin https://github.com/YOUR_USERNAME/mysore-palace-backend.git
git push -u origin main
```

#### Deploy on Railway:
1. Select your `mysore-palace-backend` repo
2. Railway will auto-detect Node.js
3. Click **Deploy**

### 3.3 Option B: Deploy from CLI

#### Install Railway CLI:
```powershell
npm install -g @railway/cli
```

#### Deploy:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
railway login
railway init
railway up
```

### 3.4 Configure Environment Variables
1. In Railway dashboard, click your project
2. Go to **Variables** tab
3. Add these variables:

```
PORT=5000
MONGODB_URI=mongodb+srv://mysore-admin:YOUR_PASSWORD@mysore-palace-cluster.xxxxx.mongodb.net/mysore-palace?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-to-something-random
NODE_ENV=production
```

4. Click **Deploy** to restart with new variables

### 3.5 Get Your Backend URL
1. Go to **Settings** tab
2. Find **Domains** section
3. Click **Generate Domain**
4. You'll get a URL like: `https://mysore-palace-backend.up.railway.app`

**📝 SAVE THIS URL!**

### 3.6 Test Backend
Open in browser: `https://YOUR_RAILWAY_URL/api/health`

Should show:
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

# Part 2: Deploy Frontend to Vercel

## Step 1: Prepare Frontend for Deployment

### 1.1 Update API Configuration
Edit `frontend/src/services/api.js`:

Find the baseURL configuration and update it:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
    baseURL: `${API_BASE_URL}/api`,
    headers: {
        'Content-Type': 'application/json'
    }
});
```

### 1.2 Create `.env.production` file
Create `frontend\.env.production`:
```env
VITE_API_URL=https://YOUR_RAILWAY_URL
```
Replace `YOUR_RAILWAY_URL` with your Railway backend URL.

### 1.3 Update Socket.IO Connection
Find where Socket.IO is initialized (likely in `CrowdControl.jsx` or similar):

```javascript
const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const socket = io(SOCKET_URL);
```

### 1.4 Create `vercel.json`
Create `frontend\vercel.json`:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## Step 2: Deploy to Vercel

### 2.1 Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (recommended)

### 2.2 Option A: Deploy from GitHub (Recommended)

#### Push to GitHub:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
git init
git add .
git commit -m "Initial frontend commit"
# Create a new repo on GitHub called "mysore-palace-frontend"
git remote add origin https://github.com/YOUR_USERNAME/mysore-palace-frontend.git
git push -u origin main
```

#### Deploy on Vercel:
1. Click **Add New Project**
2. Import your `mysore-palace-frontend` repo
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (or leave default)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: `https://YOUR_RAILWAY_URL`
5. Click **Deploy**

### 2.2 Option B: Deploy from CLI

#### Install Vercel CLI:
```powershell
npm install -g vercel
```

#### Deploy:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
vercel login
vercel
```

Follow prompts and add environment variable when asked.

### 2.3 Get Your Frontend URL
After deployment, you'll get a URL like:
- `https://mysore-palace-frontend.vercel.app`

**📝 SAVE THIS URL!**

### 2.4 Test Frontend
Open in browser: `https://YOUR_VERCEL_URL`

Should load your website!

---

# Part 3: Update ESP32 & QR Codes

## Step 1: Update ESP32 Code

Edit `sketch_dec28a.ino`:
```cpp
const char *SERVER_URL = "https://YOUR_RAILWAY_URL/api/crowd/data";
```

Upload to ESP32.

## Step 2: Update QR Codes

1. Visit: `https://YOUR_VERCEL_URL`
2. Login as admin
3. Go to QR Code Generator
4. Update Base URL to: `https://YOUR_VERCEL_URL`
5. Download all QR codes

---

# Part 4: Migrate Database Data

## Option 1: Export/Import (Recommended)

### Export from Local MongoDB:
```powershell
mongodump --db mysore-palace --out ./backup
```

### Import to MongoDB Atlas:
```powershell
mongorestore --uri "mongodb+srv://mysore-admin:YOUR_PASSWORD@mysore-palace-cluster.xxxxx.mongodb.net/mysore-palace" ./backup/mysore-palace
```

## Option 2: Recreate Data
1. Login to your deployed admin panel
2. Manually add places, content, etc.

---

# 📊 Final Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured
- [ ] Database data migrated
- [ ] ESP32 updated with Railway URL
- [ ] QR codes regenerated with Vercel URL
- [ ] All endpoints tested
- [ ] ESP32 sending data successfully
- [ ] QR codes working globally

---

# 🎯 Your Production URLs

```
Frontend (Vercel):  _________________________________
Backend (Railway):  _________________________________
Database (Atlas):   _________________________________
```

---

# 💰 Cost Breakdown

| Service | Free Tier | Paid Plans |
|---------|-----------|------------|
| **Vercel** | Unlimited websites, 100GB bandwidth/month | $20/month for team features |
| **Railway** | $5 credit/month (~550 hours) | $0.000231/min after credit |
| **MongoDB Atlas** | 512MB storage, shared cluster | $9/month for dedicated |

**Total Free Tier**: Enough for testing and moderate traffic!

---

# 🔄 Auto-Deployment

Once connected to GitHub:
- ✅ Push code → Auto-deploys
- ✅ No manual uploads needed
- ✅ Instant rollbacks available

---

# 🆘 Troubleshooting

### Backend deployment fails
- Check `package.json` has correct start script
- Verify all dependencies are in `package.json`
- Check Railway logs for errors

### Frontend can't connect to backend
- Verify `VITE_API_URL` environment variable
- Check CORS settings in backend
- Test backend health endpoint

### Database connection fails
- Verify MongoDB Atlas IP whitelist (0.0.0.0/0)
- Check connection string password
- Ensure database user has correct permissions

---

# 🚀 Next Steps

1. **Custom Domain**: Add your own domain (e.g., mysorepalace.com)
2. **SSL Certificate**: Automatic with Vercel/Railway
3. **Monitoring**: Setup error tracking (Sentry)
4. **Analytics**: Add Google Analytics
5. **CDN**: Already included with Vercel!

---

**Congratulations! Your app is now live globally! 🎉**
