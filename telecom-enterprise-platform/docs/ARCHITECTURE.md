# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CDN (Static Assets)                  │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                   NGINX Load Balancer                   │
│              (Reverse Proxy, SSL/TLS)                   │
└─────────────────────────────────────────────────────────┘
           ↓                               ↓
┌──────────────────────┐    ┌──────────────────────┐
│   Frontend (React)   │    │   Backend (Express)  │
│   • SPA Application  │    │   • REST API         │
│   • Dark UI Theme    │    │   • JWT Auth         │
│   • Responsive       │    │   • RBAC             │
└──────────────────────┘    └──────────────────────┘
           ↓                       ↓
    ┌──────────────────────────────────┐
    │   MongoDB Database (Atlas)       │
    │   • Users                        │
    │   • Customers                    │
    │   • SIMs, Tickets, Billing       │
    └──────────────────────────────────┘
```

## Component Architecture

### Frontend

```
App
├── Auth Layer
│   ├── Login Page
│   ├── Register Page
│   └── Protected Routes
├── Main Layout
│   ├── Sidebar Navigation
│   ├── Top Bar
│   └── Main Content
├── Pages
│   ├── Dashboard
│   ├── NOC
│   ├── Customers
│   ├── Billing
│   ├── SIM Management
│   ├── Tickets
│   └── Analytics
└── Shared
    ├── API Client
    ├── Context (Auth)
    ├── Hooks
    └── Components
```

### Backend

```
Express Server
├── Auth Routes
│   ├── Register
│   ├── Login
│   └── Verify Token
├── Customer Routes
│   ├── List, Create, Update, Delete
│   └── KYC Management
├── SIM Routes
│   ├── List, Activate, Deactivate
│   └── Number Allocation
├── Ticket Routes
│   ├── Create, List, Update
│   └── Assignment
├── Billing Routes
│   ├── Invoice Generation
│   ├── Payment Processing
│   └── Reports
├── Middleware
│   ├── Auth Guard
│   ├── RBAC
│   ├── Error Handler
│   └── Validation
└── Database Layer
    └── MongoDB Models
```

## Data Flow

### User Authentication

```
1. User enters credentials
2. Frontend calls POST /api/auth/login
3. Backend validates credentials against MongoDB
4. Backend generates JWT token
5. Frontend stores token in localStorage
6. Subsequent requests include token in Authorization header
7. Backend middleware verifies token
8. Request processed if valid
```

### Customer Management

```
1. Admin views customer list
2. Frontend calls GET /api/customers
3. Backend retrieves from MongoDB
4. Frontend displays with pagination
5. Admin creates/updates/deletes customer
6. Frontend calls appropriate endpoint
7. Backend updates MongoDB
8. UI updates with response
```

### SIM Activation

```
1. Admin selects SIM from inventory
2. Assigns to customer
3. Calls POST /api/sims/activate
4. Backend updates SIM status
5. Generates phone number
6. Updates MongoDB
7. Frontend displays success
8. SIM now active for customer
```

## Technology Stack Details

### Frontend Stack

- **React 18**: UI library
- **Vite**: Build tool & dev server
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Animations
- **Recharts**: Data visualization
- **React Router**: Routing
- **React Hook Form**: Form handling
- **Axios**: HTTP client
- **Jotai**: State management

### Backend Stack

- **Node.js**: Runtime
- **Express.js**: Framework
- **MongoDB**: Database
- **Mongoose**: ODM
- **JWT**: Authentication
- **bcrypt**: Password hashing
- **Helmet**: Security headers
- **CORS**: Cross-origin support

### DevOps Stack

- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **NGINX**: Reverse proxy
- **GitHub Actions**: CI/CD
- **MongoDB Atlas**: Managed database

## Security Architecture

### Authentication Flow

```
Client                    Backend              Database
  │                         │                      │
  ├──── POST /login ───────>│                      │
  │                         ├─ Hash password ─────>│
  │                         │<─ User found ────────┤
  │                         ├─ Compare hashes      │
  │                         ├─ Generate JWT        │
  │<─── JWT token ──────────┤                      │
  │                         │                      │
  ├─ Store in localStorage  │                      │
  │                         │                      │
  ├─ POST /customers ─────>│                      │
  │ (with token header)      ├─ Verify JWT         │
  │                         ├─ Check RBAC         │
  │                         ├─ Process request ───>│
```

### Database Security

- Encrypted connections (SSL/TLS)
- User authentication required
- Role-based access control
- Audit logging
- Regular backups

## Scalability Considerations

### Horizontal Scaling

- Stateless backend allows multiple instances
- Load balanced via NGINX
- Database replicas in MongoDB Atlas
- CDN for static assets

### Caching Strategy

- Redis for session/token caching
- API response caching
- Frontend client-side caching
- Browser cache optimization

### Performance Optimization

- Database indexing on frequently queried fields
- Query pagination
- API response compression (gzip)
- Image optimization
- Code splitting in frontend
- Lazy loading components

## Disaster Recovery

- Automated MongoDB backups
- Multi-region backup strategy
- Database restore procedures
- Failover mechanisms
- Incident response plan

---

For detailed technical documentation, see other docs in this directory.
