# Mysore Palace - Smart Heritage Guide

A full-stack web application for Mysore Palace with QR-based content delivery, real-time crowd monitoring via ESP32, and admin dashboard.

## 🌟 Features

- **QR Code System** - Visitors scan QR codes to explore palace locations
- **Multiple Content Styles** - Short, Casual, Descriptive, and Story modes
- **Real-time Crowd Monitoring** - ESP32-based crowd tracking with WebSocket updates
- **Admin Dashboard** - Content management, analytics, and crowd control
- **Photo Gallery** - Beautiful image galleries for each location
- **Analytics** - Track visitor engagement and popular locations

## 🚀 Live Demo

- **Website**: https://mysore-palace.vercel.app
- **Admin Panel**: https://mysore-palace.vercel.app/admin

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- React Router
- Axios
- Chart.js
- Socket.IO Client

### Backend
- Node.js
- Express
- MongoDB
- Socket.IO
- JWT Authentication
- Multer (file uploads)

### Hardware
- ESP32
- Ultrasonic Sensors (HC-SR04)
- LEDs & Buzzer

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/mysore-palace.git
   cd mysore-palace
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   npm run seed  # Seed database
   npm start
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the app**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000
   - Admin: http://localhost:3000/admin/login

## 🌐 Deployment

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

Quick deploy to free services:
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas

## 🔐 Default Admin Credentials

- Email: `admin@mysorepalace.com`
- Password: `admin123`

**⚠️ Change these in production!**

## 📱 ESP32 Setup

1. Update WiFi credentials in `sketch_dec28a/sketch_dec28a.ino`
2. Update server URL to your backend
3. Upload to ESP32
4. Monitor crowd data in admin dashboard

## 📄 License

MIT License - feel free to use for your heritage site!

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

Made with ❤️ for Mysore Palace
