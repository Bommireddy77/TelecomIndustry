# Telecom Enterprise Platform - Quick Start Guide

## 🚀 5-Minute Quick Start

### Prerequisites
```bash
# Check if installed
node --version  # v18+
npm --version   # v9+
docker --version
```

### Option 1: Docker Compose (Fastest)

```bash
# Clone & navigate
git clone https://github.com/yourusername/telecom-enterprise-platform.git
cd telecom-enterprise-platform

# Create environment files
cp client/.env.example client/.env
cp server/.env.example server/.env

# Start all services
docker-compose up --build

# Wait 30 seconds for services to start
```

**Access:**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: mongodb://localhost:27017

**Demo Credentials:**
```
Email: admin@telecom.com
Password: password123
```

---

### Option 2: Local Development

#### Terminal 1 - Frontend
```bash
cd client
npm install
npm run dev
```

#### Terminal 2 - Backend
```bash
cd server
npm install
npm run dev
```

#### Terminal 3 - MongoDB (Docker only)
```bash
docker run -d \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password123 \
  mongo:7.0
```

---

## 📋 First Steps After Launch

### 1. Login
- Navigate to http://localhost:3000
- Email: `admin@telecom.com`
- Password: `password123`

### 2. Explore Modules
- **Dashboard**: View KPIs and analytics
- **Customers**: Manage subscriber database
- **NOC**: Monitor network in real-time
- **Billing**: Generate and track invoices
- **SIM Management**: Manage SIM inventory
- **Tickets**: Handle support requests

### 3. Create a Customer
```
1. Navigate to Customers
2. Click "Add Customer"
3. Fill in details
4. Submit
```

### 4. Activate a SIM
```
1. Go to SIM Management
2. Select SIM from inventory
3. Assign to customer
4. Generate phone number
5. Activate
```

---

## 🛠️ Configuration

### Update Environment Variables

**Frontend** (.env):
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_id
VITE_MICROSOFT_CLIENT_ID=your_microsoft_id
```

**Backend** (.env):
```env
MONGODB_URI=mongodb://admin:password123@localhost:27017/telecom
JWT_SECRET=your_secret_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## 📁 Project Structure

```
telecom-enterprise-platform/
├── client/               # React frontend
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── api/         # API calls
│   │   └── context/     # React context
│   └── package.json
├── server/              # Express backend
│   ├── src/
│   │   ├── models/      # MongoDB schemas
│   │   ├── routes/      # API routes
│   │   ├── controllers/ # Business logic
│   │   └── middleware/  # Auth & validation
│   └── package.json
├── docker-compose.yml
├── nginx/               # Reverse proxy
└── docs/               # Documentation
```

---

## 🔑 Key Features

✅ **Authentication**
- JWT-based auth
- Role-based access control
- Secure password hashing

✅ **Customer Management**
- Full CRM functionality
- KYC verification
- Usage tracking

✅ **Network Operations**
- Real-time monitoring
- Alert system
- Performance metrics

✅ **Billing**
- Invoice generation
- Payment processing
- Revenue reports

✅ **Responsive Design**
- Dark theme UI
- Mobile-friendly
- Glassmorphism design

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Error
```bash
docker-compose restart mongodb
```

### Rebuild Docker
```bash
docker-compose down -v
docker-compose up --build
```

---

## 📚 Documentation

- [Full README](./README.md)
- [API Documentation](./docs/API.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Troubleshooting](./docs/TROUBLESHOOTING.md)

---

## 🚀 Next Steps

1. **Customize Branding**
   - Update logo in client/public/
   - Modify colors in tailwind.config.js
   - Update company name

2. **Connect Database**
   - Set up MongoDB Atlas
   - Update MONGODB_URI

3. **Deploy**
   - Frontend: Vercel
   - Backend: Render/Railway
   - Database: MongoDB Atlas

4. **Add Features**
   - WebSocket for real-time updates
   - SMS/Email notifications
   - Advanced analytics

---

## 📞 Support

- **GitHub Issues**: Report bugs and request features
- **Documentation**: See `/docs` folder
- **Email**: support@telecomplatform.com

---

## 📈 Performance Tips

- Enable caching in production
- Use CDN for static assets
- Implement database indexes
- Monitor API response times
- Set up error tracking (Sentry)

---

**Happy coding! 🎉**

For enterprise support and consulting, contact: enterprise@telecomplatform.com
