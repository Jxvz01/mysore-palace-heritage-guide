# 🚀 Deploy Backend to Render (Free)

Render offers a free tier that will work perfectly for your backend!

---

## Step 1: Sign Up for Render

Go to: https://render.com/register

- Sign up with **GitHub** (recommended)
- Or use email

---

## Step 2: Create Web Service

1. Click **"New +"** → **"Web Service"**

2. **Connect GitHub** (if you have it)
   - Or choose **"Public Git repository"**
   - Or **"Deploy from local"**

3. For now, choose **"Build and deploy from a Git repository"**
   - Click "Connect account" for GitHub
   - Or click "Public Git repository" and we'll set it up manually

---

## Step 3: Manual Deployment (Easier)

Since you might not have GitHub connected, let's do manual deployment:

1. Click **"New +"** → **"Web Service"**

2. Choose **"Build and deploy from a Git repository"**

3. Click **"Public Git repository"**

4. **Repository URL:** Leave blank for now (we'll upload manually)

**OR** we can use Render's dashboard to deploy directly.

---

## Alternative: Deploy via Render Dashboard

1. Go to Render dashboard
2. Click **"New +"** → **"Web Service"**
3. Choose **"Deploy an existing image from a registry"** → **Skip this**
4. Instead, choose **"Build and deploy from a Git repository"**

Actually, let me give you the **easiest method**:

---

## ✅ Easiest Method: Render Blueprint

1. Go to: https://render.com/
2. Click **"Get Started"**
3. Sign up/Login
4. Click **"New +"** → **"Web Service"**
5. Choose **"Deploy without Git"**

**Fill in:**
- **Name:** `mysore-palace-backend`
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Plan:** `Free`

**Environment Variables:**
- `MONGODB_URI` = `mongodb+srv://admin:admin123@cluster0.eednoyc.mongodb.net/mysore-palace?retryWrites=true&w=majority&appName=Cluster0`
- `JWT_SECRET` = `mysore-palace-secret-key-2026`
- `NODE_ENV` = `production`
- `PORT` = `10000` (Render uses port 10000)

---

## 🎯 Simplest Approach

Let me create a `render.yaml` file for you, then you can deploy easily!

**Tell me: Do you have a GitHub account?**
- If **YES** → We'll push code to GitHub and deploy from there (5 min)
- If **NO** → We'll use Render's manual upload (10 min)

---

**Which do you prefer?** 🚀
