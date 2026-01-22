# 🚀 Quick Fix: Start Local Backend + Deploy to Render Later

## Step 1: Start Local Servers (5 minutes)

Open 3 PowerShell windows and run these:

### Terminal 1: MongoDB
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace"
.\start-mongodb.bat
```

### Terminal 2: Backend
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\backend"
npm start
```

### Terminal 3: Start ngrok for Backend
```powershell
C:\ngrok\ngrok.exe http 5000
```

**Copy the ngrok HTTPS URL** from Terminal 3 (looks like `https://xxxxx.ngrok-free.app`)

---

## Step 2: Update Vercel Frontend

Edit: `frontend/.env.production`

```env
VITE_API_URL=https://your-ngrok-url-here.ngrok-free.app
```

Then redeploy:
```powershell
cd "c:\Users\Shubha\Desktop\Mysore palace\frontend"
vercel --prod
```

---

## Step 3: Test

Go to: `https://mysore-palace.vercel.app`

✅ Places should load
✅ Everything should work

**Share this URL with your worker!**

---

## Later: Deploy to Render (Without Git)

When you're ready for permanent hosting:

1. Go to render.com
2. Sign up
3. Create Web Service
4. Upload your backend folder as ZIP
5. Set environment variables
6. Deploy

I'll help you with this when you're ready!

---

**For now, start with Step 1 to get everything working!** 🚀
