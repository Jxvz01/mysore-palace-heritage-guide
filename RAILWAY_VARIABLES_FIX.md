# 🔧 Railway Environment Variables - Corrected Commands

The Railway CLI syntax has changed. Use these commands instead:

---

## Set Environment Variables (One at a Time)

### 1. MongoDB URI
```powershell
railway variables --set MONGODB_URI="mongodb+srv://admin:admin123@cluster0.eednoyc.mongodb.net/mysore-palace?retryWrites=true&w=majority&appName=Cluster0"
```

### 2. JWT Secret
```powershell
railway variables --set JWT_SECRET="mysore-palace-secret-key-2026"
```

### 3. Node Environment
```powershell
railway variables --set NODE_ENV="production"
```

### 4. Port
```powershell
railway variables --set PORT="5000"
```

---

## Alternative: Set via Dashboard

If the CLI commands don't work, you can set variables via the Railway dashboard:

1. Go to: https://railway.com/project/0f2b5195-6c84-46b9-86ae-6a6d8b8e5206
2. Click on your service
3. Go to "Variables" tab
4. Click "New Variable"
5. Add each variable:
   - `MONGODB_URI` = `mongodb+srv://admin:admin123@cluster0.eednoyc.mongodb.net/mysore-palace?retryWrites=true&w=majority&appName=Cluster0`
   - `JWT_SECRET` = `mysore-palace-secret-key-2026`
   - `NODE_ENV` = `production`
   - `PORT` = `5000`

---

## After Setting Variables

Deploy with:
```powershell
railway up
```

---

**Try the corrected commands above!** 🚀
