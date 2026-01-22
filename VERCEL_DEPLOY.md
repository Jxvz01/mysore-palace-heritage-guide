# 🚀 Deploy Frontend to Vercel - Quick Guide

Get a permanent public URL for your Mysore Palace website in minutes!

---

## 📋 What You'll Get

**Public URL:** `https://mysore-palace-xxxxx.vercel.app`

✅ Accessible from anywhere in the world
✅ Free hosting (Vercel free tier)
✅ HTTPS included
✅ Fast global CDN
✅ Permanent URL (doesn't change)

---

## 🎯 Quick Start

### Step 1: Install Vercel CLI

```powershell
npm install -g vercel
```

### Step 2: Login to Vercel

```powershell
vercel login
```

This will open your browser. Sign up/login with:
- GitHub (recommended)
- GitLab
- Bitbucket
- Email

### Step 3: Deploy

```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
vercel
```

**Follow the prompts:**
1. "Set up and deploy?" → **Y**
2. "Which scope?" → Select your account
3. "Link to existing project?" → **N**
4. "What's your project's name?" → **mysore-palace** (or any name)
5. "In which directory is your code located?" → **./** (press Enter)
6. "Want to override the settings?" → **N**

### Step 4: Set Environment Variable

After deployment, run:
```powershell
vercel env add VITE_API_URL
```

When prompted:
- Value: `https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev`
- Environment: **Production**

Then redeploy:
```powershell
vercel --prod
```

### Step 5: Get Your URL

Vercel will show your URL:
```
✅ Production: https://mysore-palace-xxxxx.vercel.app
```

**Copy this URL and share it on WhatsApp!**

---

## 📱 Share with Your Worker

Send this message:

```
Hi! Here's the link to view the Mysore Palace website:

https://mysore-palace-xxxxx.vercel.app

You can access it from anywhere!
```

---

## ✅ What's Already Done

- ✅ `vercel.json` configured
- ✅ `.env.production` created
- ✅ Build script ready
- ✅ Backend URL configured

---

## 🔧 Troubleshooting

**"Command not found: vercel"**
- Restart PowerShell after installing
- Or use: `npx vercel` instead

**Build fails?**
- Make sure you're in the frontend folder
- Run `npm install` first

**Website shows errors?**
- Check that ngrok backend is still running
- Verify environment variable is set correctly

---

## 🎉 After Deployment

1. **Test the URL** - Open in browser
2. **Share with worker** - Send on WhatsApp
3. **Update QR codes** - Use Vercel URL as base
4. **Keep ngrok running** - Frontend needs backend!

---

**Ready? Run the commands above!** 🚀
