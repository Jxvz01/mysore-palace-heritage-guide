# 🚀 Railway Deployment - Step by Step Commands

Run these commands one by one in PowerShell.

---

## Step 1: Login to Railway

```powershell
railway login
```

**What happens:**
- Your browser will open
- Login with **GitHub** (recommended)
- Browser will show "You are now logged in"
- Return to PowerShell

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
1. "Create a new project?" → Type `Y` and press Enter
2. "Project name?" → Type `mysore-palace-backend` and press Enter
3. "Environment?" → Press Enter (default: production)

---

## Step 4: Get MongoDB Connection String

**Before continuing, you need your MongoDB Atlas connection string!**

Go to MongoDB Atlas:
1. Click "Connect" on your cluster
2. Choose "Drivers"
3. Copy the connection string

It looks like:
```
mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Replace `<password>` with your actual password!**

**Add `/mysore-palace` before the `?`:**
```
mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/mysore-palace?retryWrites=true&w=majority
```

---

## Step 5: Set Environment Variables

**Replace with your actual MongoDB connection string:**

```powershell
railway variables set MONGODB_URI="mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/mysore-palace?retryWrites=true&w=majority"
```

```powershell
railway variables set JWT_SECRET="mysore-palace-secret-key-2026"
```

```powershell
railway variables set NODE_ENV="production"
```

```powershell
railway variables set PORT="5000"
```

---

## Step 6: Deploy Backend

```powershell
railway up
```

**Wait 2-3 minutes** for deployment to complete.

You'll see:
- Building...
- Deploying...
- ✅ Deployment successful

---

## Step 7: Get Your Backend URL

```powershell
railway domain
```

**Copy the URL!** It will look like:
```
https://mysore-palace-backend-production.up.railway.app
```

**Save this URL - you'll need it next!**

---

## Step 8: Update Frontend Environment

Edit this file: `frontend/.env.production`

Change to your Railway URL:
```env
VITE_API_URL=https://your-railway-url.up.railway.app
```

---

## Step 9: Redeploy Frontend

```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
vercel --prod
```

Wait ~15 seconds for deployment.

---

## Step 10: Test Everything!

Go to: `https://mysore-palace.vercel.app`

✅ Places should load
✅ Login should work
✅ Everything functional!

---

**Start with Step 1 (railway login) now!** 🚀

**Let me know when you get stuck or need help!**
