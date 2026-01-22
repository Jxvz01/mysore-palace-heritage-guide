# 🚀 Railway Deployment - Fresh Start

Let's deploy your backend to Railway to fix the CORS issues and get everything working!

---

## ✅ What We Have

- ✅ Railway CLI installed
- ✅ MongoDB Atlas account created
- ✅ Vercel frontend deployed

## 🎯 What We Need

Deploy backend to Railway so the Vercel frontend can access it properly.

---

## Step 1: Login to Railway

```powershell
railway login
```

**This will:**
- Open your browser
- Ask you to login with GitHub (recommended)
- Return to terminal when done

---

## Step 2: Navigate to Backend

```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
```

---

## Step 3: Initialize Railway Project

```powershell
railway init
```

**Answer the prompts:**
- "Create a new project?" → Type `Y` and press Enter
- "Project name?" → Type `mysore-palace-backend` and press Enter
- "Environment?" → Press Enter (use production)

---

## Step 4: Set Environment Variables

**You need your MongoDB Atlas connection string first!**

If you have it, run these commands (replace with your actual values):

```powershell
railway variables set MONGODB_URI="your-mongodb-connection-string"
railway variables set JWT_SECRET="mysore-palace-secret-2026"
railway variables set NODE_ENV="production"
railway variables set PORT="5000"
```

**If you don't have the MongoDB connection string:**
1. Go to MongoDB Atlas dashboard
2. Click "Connect" on your cluster
3. Choose "Drivers"
4. Copy the connection string
5. Replace `<password>` with your password

---

## Step 5: Deploy

```powershell
railway up
```

Wait 2-3 minutes for deployment to complete.

---

## Step 6: Get Your Backend URL

```powershell
railway domain
```

**Copy the URL!** It will look like:
```
https://mysore-palace-backend-production.up.railway.app
```

---

## Step 7: Update Frontend

Edit: `frontend/.env.production`

```env
VITE_API_URL=https://your-railway-url.up.railway.app
```

Then redeploy:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
vercel --prod
```

---

## 🎉 After Deployment

Test your website:
- Go to: `https://mysore-palace.vercel.app`
- Places should load ✅
- Login should work ✅
- Everything functional ✅

---

**Start with Step 1 (railway login) and let me know if you need help!** 🚀
