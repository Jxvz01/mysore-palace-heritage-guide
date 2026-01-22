# 🔧 Admin Login Fix

## Issue
Admin login is failing on the Vercel deployment.

## Likely Causes

1. **ngrok Warning Page**: ngrok free tier shows a warning page that might block API calls
2. **CORS Headers**: Cross-origin requests might need additional configuration
3. **Credentials**: Cookies/sessions might not work across domains

## Quick Test

Open browser console on `https://mysore-palace.vercel.app/admin/login` and check for errors.

**Expected errors:**
- `Failed to fetch`
- `CORS policy`
- `Network error`

## Solution

### Option 1: Test Login Locally First

Try logging in at:
```
http://localhost:3000/admin/login
```

**Credentials:**
- Username: `admin`
- Password: `admin123`

If this works, the issue is with ngrok/Vercel connection.

### Option 2: Check ngrok Backend Directly

Open this in browser:
```
https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/api/health
```

1. Click "Visit Site" on ngrok warning
2. Should show: `{"success": true, "message": "Server is running"}`

### Option 3: Update Backend CORS (if needed)

If you see CORS errors, we may need to explicitly allow Vercel domain.

**Edit:** `backend/server.js` (line 47)

**Change from:**
```javascript
app.use(cors());
```

**To:**
```javascript
app.use(cors({
    origin: ['http://localhost:3000', 'https://mysore-palace.vercel.app'],
    credentials: true
}));
```

Then restart backend server.

---

## Quick Diagnosis

**Run this in browser console on the login page:**

```javascript
fetch('https://nonreprehensibly-uninterspersed-colette.ngrok-free.dev/api/auth/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({username: 'admin', password: 'admin123'})
})
.then(r => r.json())
.then(console.log)
.catch(console.error)
```

**Tell me what error you see!**

---

## Most Likely Fix

The ngrok warning page is probably blocking API calls. 

**Workaround:**
1. Open ngrok backend URL in a new tab
2. Click "Visit Site" to bypass warning
3. Then try login again

This "whitelists" the ngrok domain in your browser.

---

**What error are you seeing? Check browser console (F12) on the login page.**
