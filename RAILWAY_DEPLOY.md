# 🚀 Deploy Backend to Railway - Quick Guide

Get your backend permanently hosted in the cloud!

---

## 📋 What You'll Get

✅ **Permanent backend URL** (no more ngrok)
✅ **Login works** from anywhere
✅ **Places display** correctly
✅ **All API calls work** from Vercel
✅ **Free hosting** (Railway + MongoDB Atlas)

---

## Step 1: Create MongoDB Atlas Account (5 minutes)

### 1.1 Sign Up
Go to: https://www.mongodb.com/cloud/atlas/register

- Sign up with email or Google
- Choose "Free" tier

### 1.2 Create Cluster
1. Click "Build a Database"
2. Choose **FREE** (M0)
3. Select region: **Mumbai** (closest to you)
4. Cluster name: `mysore-palace`
5. Click "Create"

### 1.3 Create Database User
1. Username: `admin`
2. Password: `admin123` (or generate secure one)
3. Click "Create User"

### 1.4 Network Access
1. Click "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### 1.5 Get Connection String
1. Click "Database" → "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your password

**Example:**
```
mongodb+srv://admin:admin123@mysore-palace.xxxxx.mongodb.net/mysore-palace?retryWrites=true&w=majority
```

**Save this! You'll need it soon.**

---

## Step 2: Install Railway CLI (2 minutes)

```powershell
npm install -g @railway/cli
```

---

## Step 3: Deploy to Railway (10 minutes)

### 3.1 Login
```powershell
railway login
```

Browser will open - login with GitHub (recommended)

### 3.2 Deploy Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
railway init
```

**Answer prompts:**
- "Create a new project?" → **Y**
- "Project name?" → **mysore-palace-backend**
- "Environment?" → **production**

### 3.3 Set Environment Variables
```powershell
railway variables set MONGODB_URI="your-mongodb-atlas-connection-string"
railway variables set JWT_SECRET="your-secret-key-123"
railway variables set NODE_ENV="production"
```

Replace with your actual MongoDB connection string!

### 3.4 Deploy
```powershell
railway up
```

Wait 2-3 minutes for deployment.

### 3.5 Get Your URL
```powershell
railway domain
```

Or go to: https://railway.app/dashboard

Your URL will be like: `https://mysore-palace-backend-production.up.railway.app`

**Copy this URL!**

---

## Step 4: Update Frontend (5 minutes)

### 4.1 Update Environment Variable
Edit: `frontend/.env.production`

```env
VITE_API_URL=https://your-railway-url.up.railway.app
```

Replace with your actual Railway URL!

### 4.2 Redeploy to Vercel
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
vercel --prod
```

---

## Step 5: Test Everything (5 minutes)

### Test Backend
Open: `https://your-railway-url.up.railway.app/api/health`

Should show: `{"success": true, "message": "Server is running"}`

### Test Frontend
Open: `https://mysore-palace.vercel.app`

- ✅ Places should load
- ✅ Login should work
- ✅ All features working

---

## 🎉 Success!

Your entire application is now in the cloud:
- ✅ Frontend: Vercel
- ✅ Backend: Railway
- ✅ Database: MongoDB Atlas

**All free, all permanent, all working!**

---

## 📝 Save These URLs

**Frontend:** `https://mysore-palace.vercel.app`
**Backend:** `https://your-app.up.railway.app`
**Database:** MongoDB Atlas connection string

---

**Ready? Start with Step 1 (MongoDB Atlas)!** 🚀
