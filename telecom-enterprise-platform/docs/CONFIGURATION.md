# Configuration Guide

## Environment Variables

### Frontend (.env)

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# OAuth
VITE_GOOGLE_CLIENT_ID=your_google_client_id
VITE_MICROSOFT_CLIENT_ID=your_microsoft_client_id

# App
VITE_APP_NAME=Telecom Enterprise Platform
VITE_ENVIRONMENT=development
```

### Backend (.env)

```env
# Database
MONGODB_URI=mongodb://admin:password@localhost:27017/telecom

# JWT
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_EXPIRE=7d
REFRESH_TOKEN_EXPIRE=30d

# Server
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password

# OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
MICROSOFT_CLIENT_ID=your_microsoft_client_id
MICROSOFT_CLIENT_SECRET=your_microsoft_client_secret
```

## Production Configuration

### Security Headers (NGINX)

```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

### Database Indexes

```javascript
// Create indexes for optimal performance
db.users.createIndex({ email: 1 }, { unique: true })
db.customers.createIndex({ email: 1 }, { unique: true })
db.customers.createIndex({ status: 1 })
db.sims.createIndex({ simNumber: 1 }, { unique: true })
db.sims.createIndex({ customerId: 1 })
db.tickets.createIndex({ status: 1 })
db.tickets.createIndex({ customerId: 1 })
```

### Rate Limiting Configuration

```javascript
// Backend rate limiting setup
const rateLimit = require('express-rate-limit')

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 attempts
  skipSuccessfulRequests: true
})
```

## Docker Configuration

### Build Arguments

```dockerfile
# Dockerfile.client
ARG NODE_ENV=production
ARG VITE_API_URL=https://api.telecomplatform.com
```

### Environment File

```bash
# .env for docker-compose
MONGODB_ROOT_USERNAME=admin
MONGODB_ROOT_PASSWORD=secure_password_here
MONGODB_DATABASE=telecom
JWT_SECRET=your_secure_jwt_key
NODE_ENV=production
```

## CI/CD Configuration

### GitHub Secrets

Set these in GitHub Settings > Secrets:

- `DOCKER_USERNAME`: Docker Hub username
- `DOCKER_PASSWORD`: Docker Hub password
- `MONGODB_URI`: Production MongoDB connection string
- `JWT_SECRET`: Production JWT secret
- `DEPLOY_KEY`: SSH key for deployment server

## Performance Optimization

### Frontend

```javascript
// Vite optimization config
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'ui-vendor': ['framer-motion', 'lucide-react']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
```

### Backend

```javascript
// Enable connection pooling
mongoose.connect(MONGODB_URI, {
  maxPoolSize: 10,
  minPoolSize: 5
})

// Cache configuration
const redis = new Redis({
  host: 'localhost',
  port: 6379,
  retryStrategy: (times) => Math.min(times * 50, 2000)
})
```

## Monitoring & Logging

### Application Logging

```javascript
// Winston logger setup
import winston from 'winston'

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
})
```

### Error Tracking (Sentry)

```javascript
import * as Sentry from "@sentry/react"

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
})
```

---

For more details, see individual module documentation.
