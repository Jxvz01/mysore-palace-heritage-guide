# ✅ Vercel Installed Successfully!

Vercel CLI is now installed and ready to use.

---

## 🚀 Next Steps

### Step 1: Login to Vercel

Run this command:
```powershell
vercel login
```

**What will happen:**
1. Your browser will open
2. You'll see Vercel login page
3. Sign up/login with:
   - **GitHub** (recommended)
   - GitLab
   - Bitbucket  
   - Email

**After logging in:**
- Browser will show "You are now logged in"
- Return to PowerShell

---

### Step 2: Deploy Frontend

Run these commands:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
vercel
```

**Answer the prompts:**

1. **"Set up and deploy?"** → Type `Y` and press Enter
2. **"Which scope?"** → Press Enter (use your account)
3. **"Link to existing project?"** → Type `N` and press Enter
4. **"What's your project's name?"** → Type `mysore-palace` and press Enter
5. **"In which directory is your code located?"** → Press Enter (use ./)
6. **"Want to override the settings?"** → Type `N` and press Enter

**Vercel will:**
- Build your frontend
- Deploy to their servers
- Give you a URL

---

### Step 3: Set Environment Variable

After deployment, run:
```powershell
vercel env add VITE_API_URL
```

**When prompted:**
- **"What's the value?"** → Paste: `https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev`
- **"Add to which environment?"** → Select **Production** (press Enter)

---

### Step 4: Deploy to Production

Run:
```powershell
vercel --prod
```

This will deploy with the environment variable.

---

### Step 5: Get Your URL

Vercel will show:
```
✅ Production: https://mysore-palace-xxxxx.vercel.app
```

**Copy this URL!** This is what you'll share with your worker.

---

## 📱 Share with Your Worker

Once you have the URL, send this on WhatsApp:

```
Hi! Here's the link to view the Mysore Palace website:

https://mysore-palace-xxxxx.vercel.app

You can access it from anywhere!
```

---

## ⏱️ Estimated Time

- Login: 1 minute
- First deployment: 2-3 minutes
- Set environment: 1 minute
- Production deployment: 2-3 minutes

**Total: ~5-10 minutes**

---

**Start with Step 1 (vercel login) now!** 🚀

Let me know once you have the URL!
