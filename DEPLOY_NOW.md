# 🚀 Your Railway Deployment Commands

Copy and paste these commands one by one into PowerShell.

---

## Step 1: Login to Railway

```powershell
railway login
```

**Browser will open** - login with GitHub, then return here.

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

**Answer:**
- "Create a new project?" → `Y`
- "Project name?" → `mysore-palace-backend`
- "Environment?" → Press Enter

---

## Step 4: Set Environment Variables

**Copy these commands exactly:**

```powershell
railway variables set MONGODB_URI="mongodb+srv://admin:admin123@cluster0.eednoyc.mongodb.net/mysore-palace?retryWrites=true&w=majority&appName=Cluster0"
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

## Step 5: Deploy Backend

```powershell
railway up
```

**Wait 2-3 minutes** for deployment.

---

## Step 6: Get Your Backend URL

```powershell
railway domain
```

**Copy the URL** - it will look like:
```
https://mysore-palace-backend-production.up.railway.app
```

**Tell me this URL when you get it!**

---

## Step 7: Update Frontend

I'll help you update the frontend once you have the Railway URL.

---

**Start with Step 1 now!** Let me know when you complete each step! 🚀
