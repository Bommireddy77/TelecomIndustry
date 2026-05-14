# AI Agent Customization for Telecom Enterprise Platform

This file helps AI coding agents understand the codebase structure, conventions, and how to be immediately productive.

## 🏗️ Project Overview

**Telecom Enterprise Platform** is a production-ready full-stack SaaS application for telecommunications management with:
- **Frontend**: React 18 + Vite + Tailwind CSS with dark theme & animations
- **Backend**: Node.js + Express + MongoDB with JWT auth & RBAC
- **Database**: MongoDB with 6 schemas (Users, Customers, SIMs, Tickets, Billing, OTP)
- **Deployment**: Docker Compose, Kubernetes, NGINX

**Status**: ✅ Production-ready | **Lines of Code**: 15,000+ | **Files**: 60+

---

## 📁 Repository Structure

```
telecom-enterprise-platform/
├── client/                    # React frontend (Vite)
│   ├── src/
│   │   ├── pages/            # Full-page components (8 pages)
│   │   ├── components/       # Reusable components
│   │   ├── context/          # AuthContext.jsx (auth state)
│   │   ├── api/              # Axios client & endpoints
│   │   ├── layouts/          # MainLayout wrapper
│   │   ├── hooks/            # Custom React hooks
│   │   └── styles/           # globals.css (Tailwind)
│   ├── vite.config.js        # Vite configuration
│   ├── tailwind.config.js    # Tailwind theme config
│   └── package.json          # npm scripts: dev, build, lint, format
│
├── server/                    # Node.js backend (Express)
│   ├── src/
│   │   ├── controllers/      # Business logic (5 controllers)
│   │   ├── models/           # Mongoose schemas (6 models)
│   │   ├── routes/           # REST endpoints (5 route files)
│   │   ├── middleware/       # Auth middleware & RBAC
│   │   ├── config/           # Database connection
│   │   ├── utils/            # Utilities (tokenUtils.js)
│   │   └── index.js          # Express server entry point
│   └── package.json          # npm scripts: dev, start, lint
│
├── docker/                    # Docker configurations
│   ├── Dockerfile.client     # Frontend container
│   └── Dockerfile.server     # Backend container
│
├── nginx/                     # NGINX reverse proxy configs
│   ├── nginx.conf            # Development
│   └── nginx.prod.conf       # Production
│
├── kubernetes/               # K8s deployment files
│   └── deploy.sh            # Deployment script
│
├── docs/                      # Comprehensive documentation
│   ├── ARCHITECTURE.md       # System & component architecture
│   ├── API.md                # API documentation
│   ├── DEPLOYMENT.md         # Deployment guide
│   ├── CONFIGURATION.md      # Configuration options
│   ├── TESTING.md            # Testing strategy
│   └── TROUBLESHOOTING.md    # Common issues & fixes
│
├── docker-compose.yml         # Development environment
├── docker-compose.prod.yml    # Production environment
└── [QUICKSTART.md](QUICKSTART.md) | [README.md](README.md) | [CONTRIBUTING.md](CONTRIBUTING.md)
```

---

## 🚀 Development Commands

### Frontend Development
```bash
cd client
npm install              # First time setup
npm run dev             # Start dev server (http://localhost:3000)
npm run build           # Production build
npm run lint            # ESLint check
npm run format          # Prettier formatting
```

### Backend Development
```bash
cd server
npm install             # First time setup
npm run dev            # Start dev server (http://localhost:5000, requires MongoDB)
npm start              # Production start
npm run lint           # ESLint check
```

### Full Stack (Docker Compose)
```bash
docker-compose up --build        # Development environment
docker-compose -f docker-compose.prod.yml up --build  # Production

# Demo credentials
Email: admin@telecom.com
Password: password123
```

### Access Points
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: mongodb://localhost:27017 (Docker Compose default)

---

## 🎯 Key Directories & Their Purpose

### `/client/src/pages/`
**Full-page components for each feature module**
- `Login.jsx` - Glassmorphism auth UI
- `Dashboard.jsx` - KPI metrics & charts
- `NOC.jsx` - Network Operations Center (real-time monitoring)
- `Customers.jsx` - Customer/subscriber management
- `Billing.jsx` - Invoice & payment management
- `SIMManagement.jsx` - SIM lifecycle & activation
- `Tickets.jsx` - Support ticket management
- `Analytics.jsx` - Reports & insights

### `/client/src/components/`
**Reusable UI components**
- `ProtectedRoute.jsx` - Wraps routes requiring authentication
- `Layout/Sidebar.jsx` - Main navigation sidebar
- `Dashboard/AnalyticsChart.jsx` - Recharts visualization
- `Dashboard/DashboardStats.jsx` - KPI widgets

### `/client/src/context/`
**Global state management**
- `AuthContext.jsx` - User authentication & token state

### `/client/src/api/`
**HTTP client configuration**
- `client.js` - Axios instance with interceptors & base config
- `index.js` - All API endpoint definitions

### `/server/src/controllers/`
**Business logic for each feature (follows MVC pattern)**
- `authController.js` - User registration, login, JWT verification
- `customerController.js` - CRUD: customer management
- `simController.js` - SIM activation, deactivation, inventory
- `ticketController.js` - Ticket creation, assignment, resolution
- `billingController.js` - Invoice generation, payment tracking

### `/server/src/models/`
**Mongoose schemas (database structure)**
- `User.js` - Admin/staff users with roles
- `Customer.js` - Telecom subscribers
- `SIM.js` - SIM inventory & activation status
- `Ticket.js` - Support requests with assignment
- `Billing.js` - Invoices & payments
- `OTP.js` - Email verification tokens (auto-expires)

### `/server/src/routes/`
**REST API endpoint mapping**
- `authRoutes.js` - `/api/auth/*`
- `customerRoutes.js` - `/api/customers/*`
- `simRoutes.js` - `/api/sims/*`
- `ticketRoutes.js` - `/api/tickets/*`
- `billingRoutes.js` - `/api/billing/*`

### `/server/src/middleware/`
**Middleware functions**
- `auth.js` - JWT verification & RBAC enforcement

---

## 💡 Common Development Patterns

### Frontend

#### React Component Structure
```javascript
// Functional components with hooks (never class components)
export default function MyComponent() {
  const [state, setState] = useState(null);
  return <div>{state}</div>;
}
```

#### API Calls
```javascript
// Use axios through context or direct imports from api/index.js
import { fetchCustomers } from '../api/index.js';
```

#### Protected Routes
```javascript
// Wrap routes requiring auth with ProtectedRoute component
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

#### Styling
```javascript
// Use Tailwind CSS class names (never inline styles)
<div className="bg-slate-900 text-white p-4 rounded-lg">
```

#### Dark Theme
- Default dark theme with neon accents
- Tailwind classes: `bg-slate-900`, `text-neon-cyan`, etc.
- See `tailwind.config.js` for custom colors

### Backend

#### Controller Pattern
```javascript
// Each controller method handles a single endpoint
export async function createCustomer(req, res) {
  try {
    // validation, business logic, response
  } catch (error) {
    // error handling
  }
}
```

#### Route Definition
```javascript
// Attach controllers to routes with auth middleware when needed
router.post('/register', authController.register);
router.post('/login', authController.login);
```

#### Error Handling
- Use try/catch in controllers
- Return proper HTTP status codes (200, 201, 400, 401, 403, 404, 500)
- Use descriptive error messages

#### Environment Variables
```javascript
// Always use process.env for configuration
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;
```

#### Database Models
```javascript
// Use Mongoose schema for data validation & persistence
const userSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'staff'], default: 'staff' }
});
```

---

## 🔐 Authentication & Authorization

### JWT Flow
1. User logs in → Backend generates JWT token
2. Token stored in localStorage (frontend)
3. Axios interceptor adds token to all requests
4. Backend middleware verifies token & user role

### RBAC Roles
- `admin` - Full access to all features
- `staff` - Limited access (depends on configuration)

### Protected Endpoints
```javascript
// Backend routes can require authentication
router.get('/profile', auth, userController.getProfile);  // requires token

// Frontend routes protected via ProtectedRoute wrapper
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

---

## 📊 API Response Format

All API endpoints follow RESTful conventions:

```javascript
// Success Response (2xx)
{
  success: true,
  data: { /* response data */ },
  message: "Operation successful"
}

// Error Response (4xx, 5xx)
{
  success: false,
  error: "Validation failed",
  message: "Email already exists"
}
```

---

## 🧪 Testing & Quality

### Linting
```bash
# Frontend
cd client && npm run lint

# Backend
cd server && npm run lint
```

### Code Formatting
```bash
# Frontend (Prettier)
cd client && npm run format
```

### Manual Testing
- Test locally before committing: `npm run dev`
- Use Postman/Thunder Client to test API endpoints
- Check responsive design on mobile viewports

---

## 🔗 Documentation Links

For detailed information, refer to:
- **[QUICKSTART.md](QUICKSTART.md)** - Get running in 5 minutes
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** - System & component architecture
- **[docs/API.md](docs/API.md)** - Complete API documentation
- **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** - Production deployment guide
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - Contribution guidelines & commit standards

---

## ⚠️ Common Pitfalls

1. **Forgot to start MongoDB** - Backend won't connect. Use Docker: `docker-compose up` or run MongoDB separately
2. **Missing `.env` files** - Copy `.env.example` to `.env` in both `client/` and `server/`
3. **Port conflicts** - If ports 3000/5000 taken, update `.env` or `vite.config.js`
4. **CORS errors** - Backend should have CORS enabled for frontend origin
5. **Token expiration** - Check JWT expiry config in backend; refresh tokens in frontend

---

## 🎓 When to Ask Questions

Ask for clarification on:
- Which controller/route to modify for a specific feature
- Database schema changes and migration strategy
- API response format for a new endpoint
- Frontend component structure for a new page
- Deployment & DevOps configuration

Exploration checklist before starting:
- ✅ Understand the feature request scope
- ✅ Identify affected files (frontend, backend, or both)
- ✅ Check existing patterns in similar features
- ✅ Verify API endpoints needed
- ✅ Plan database schema changes if needed
