# ✅ Railway CLI Installed!

Now let's deploy your backend to Railway.

---

## 🔑 First: Get Your MongoDB Connection String

1. Go to MongoDB Atlas dashboard
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. **Copy the connection string**

It looks like:
```
mongodb+srv://admin:<password>@cluster.xxxxx.mongodb.net/mysore-palace?retryWrites=true&w=majority
```

**Replace `<password>` with your actual password!**

**Save this - you'll need it in a moment!**

---

## 🚀 Next Steps

### Step 1: Login to Railway

Run this command:
```powershell
railway login
```

Your browser will open - **login with GitHub** (recommended)

### Step 2: Initialize Project

```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
railway init
```

**Answer:**
- "Create a new project?" → **Y**
- "Project name?" → **mysore-palace-backend**

### Step 3: Set Environment Variables

**Replace with your actual MongoDB connection string:**

```powershell
railway variables set MONGODB_URI="mongodb+srv://admin:YOUR_PASSWORD@cluster.xxxxx.mongodb.net/mysore-palace"
railway variables set JWT_SECRET="mysore-palace-secret-key-2026"
railway variables set NODE_ENV="production"
railway variables set PORT="5000"
```

### Step 4: Deploy

```powershell
railway up
```

Wait 2-3 minutes for deployment.

### Step 5: Get Your URL

```powershell
railway domain
```

**Copy the URL!** It will be like:
```
https://mysore-palace-backend-production.up.railway.app
```

---

## 📝 What to Do

1. **Get MongoDB connection string** from Atlas
2. **Tell me when you're ready** and I'll help you run the Railway commands
3. Or **run the commands above** yourself

Let me know when you have the MongoDB connection string!
