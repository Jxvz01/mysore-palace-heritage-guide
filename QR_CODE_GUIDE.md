# QR Code System - How It Works

## 📱 For Visitors (Real-World Usage)

### Step 1: Physical Setup
- Print QR codes for each palace location
- Mount them on plaques/signs at eye level
- Each QR code contains a URL like: `https://yourwebsite.com/place/[location-id]`

### Step 2: Visitor Scans
- Visitor uses their phone camera (no app needed!)
- Points camera at QR code
- Phone automatically detects and shows a link
- Visitor taps the link

### Step 3: Instant Access
- Website opens directly to that location's page
- Shows 4 content style options (Short, Casual, Descriptive, Story)
- Displays indoor map with "You are here" marker
- Shows real-time crowd insights
- Lists nearby attractions

---

## 🎯 How to Generate QR Codes

### Using the Admin Panel:

1. **Login to Admin Dashboard**
   - Go to: http://localhost:3000/admin/login
   - Email: admin@mysorepalace.com
   - Password: admin123

2. **Navigate to QR Generator**
   - Click "QR Code Generator" card
   - Or go to: http://localhost:3000/admin/qr-generator

3. **Update Base URL** (Important!)
   - For testing: Use `http://localhost:3000`
   - For production: Change to your deployed URL (e.g., `https://mysorepalace.com`)

4. **Generate QR Codes**
   - Each location automatically gets a QR code
   - Click "Download" to save as PNG
   - Click "Print" to print directly
   - Click "Test" to verify it works

5. **Physical Deployment**
   - Print QR codes at 300x300px minimum
   - Laminate for weather protection
   - Mount at each location
   - Test with multiple phones

---

## 🔄 Complete User Journey

```
Physical Location (Durbar Hall)
         ↓
    QR Code Sign
         ↓
  Visitor Scans
         ↓
Website Opens: /place/69440b4023e5aab91b030c5d
         ↓
   Place Detail Page Shows:
   - Location name: "Durbar Hall"
   - Content selector (4 styles)
   - Indoor map (You are here!)
   - Crowd insights
   - Nearby places
         ↓
  Visitor Selects "Story" Mode
         ↓
   Reads immersive narrative
         ↓
  Analytics Logged:
   - Place visited
   - Content style chosen
   - Time of visit
   - Device type
```

---

## 💡 Pro Tips

### For Best Results:
1. **Test First**: Scan QR codes with multiple phones before deployment
2. **Clear Signage**: Add text like "Scan to explore Durbar Hall"
3. **Good Lighting**: Ensure QR codes are well-lit
4. **Size Matters**: Minimum 3x3 inches for easy scanning
5. **High Contrast**: Black QR on white background works best

### For Production:
1. Deploy website to a live server (Netlify, Vercel, etc.)
2. Get a custom domain (mysorepalace.com)
3. Update base URL in QR Generator
4. Regenerate all QR codes with production URL
5. Print and deploy at physical locations

---

## 📊 What Gets Tracked

Every QR scan automatically logs:
- Which location was visited
- What content style was chosen
- Date and time of visit
- Day of week
- Hour of day
- Device type (mobile/tablet/desktop)

This data powers:
- Real-time crowd insights
- Peak hour calculations
- Content preference analytics
- Visitor traffic patterns

---

## 🎨 Customization Options

You can customize QR codes by:
1. Adding your logo in the center
2. Changing colors (keep high contrast!)
3. Adding decorative borders
4. Including location name below QR code

Use online tools like:
- QR Code Monkey
- QR Code Generator
- Canva (for design)

---

## 🚀 Quick Start (For Testing Now)

1. Go to: http://localhost:3000/admin/qr-generator
2. Keep base URL as `http://localhost:3000`
3. Click "Test" button on any location
4. See how it works!
5. Try scanning with your phone's camera (if on same network)

---

## 📝 Example QR Code URLs

- **Durbar Hall**: http://localhost:3000/place/69440b4023e5aab91b030c5d
- **Kalyana Mantapa**: http://localhost:3000/place/69440b4023e5aab91b030c5e
- **Amba Vilas Palace**: http://localhost:3000/place/69440b4023e5aab91b030c5f

Each URL is unique to its location and triggers the full visitor experience!
