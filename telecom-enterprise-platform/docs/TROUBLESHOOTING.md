# Troubleshooting Guide

## Common Issues & Solutions

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### MongoDB Connection Error

**Error**: `MongoServerError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution**:
```bash
# Check if MongoDB is running
docker ps

# Start MongoDB
docker-compose up mongodb

# Verify connection string in .env
MONGODB_URI=mongodb://localhost:27017/telecom
```

### CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution**:
```javascript
// In server/src/index.js
import cors from 'cors'

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))

// Update .env
FRONTEND_URL=http://localhost:3000
```

### JWT Token Invalid

**Error**: `Invalid or expired token`

**Solution**:
1. Clear browser localStorage
2. Login again
3. Check JWT_SECRET matches between login and protected routes
4. Verify token not expired (check JWT_EXPIRE in .env)

### Docker Build Fails

**Error**: `Error building image`

**Solution**:
```bash
# Clean up Docker
docker system prune -a

# Rebuild
docker-compose build --no-cache

# Check Dockerfile syntax
docker build -t test-image -f docker/Dockerfile.server .
```

## Performance Issues

### Slow API Responses

**Check**:
1. Database indexes created
2. Query optimization
3. Add pagination to list endpoints
4. Enable response caching

```javascript
// Example: Add index for faster queries
db.customers.createIndex({ email: 1 })
db.customers.createIndex({ status: 1 })
```

### High Memory Usage

**Solution**:
```bash
# Check Node.js memory
node --max-old-space-size=2048 src/index.js

# Use clustering for multiple processes
npm install cluster
```

### Slow Frontend Load

**Check**:
1. Network tab in DevTools
2. Code splitting enabled
3. Images optimized
4. CSS/JS minified
5. Run Lighthouse audit

## Database Issues

### Database Backup Issues

```bash
# Export database
mongodump --uri="mongodb://admin:password@localhost:27017/telecom" --out ./backup

# Check backup
ls -la backup/telecom/
```

### Database Restore

```bash
# Restore from backup
mongorestore --uri="mongodb://admin:password@localhost:27017" ./backup
```

## Authentication Issues

### Login Loop

**Cause**: Token stored but not validated

**Fix**:
```javascript
// In AuthContext.jsx, verify token on mount
useEffect(() => {
  const verifyToken = async () => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        await authAPI.getMe()
        // Valid token
      } catch {
        localStorage.removeItem('token')
      }
    }
  }
  verifyToken()
}, [])
```

### Session Timeout

**Solution**: Implement token refresh
```javascript
// Refresh token before expiry
const refreshToken = async () => {
  try {
    const response = await axios.post('/api/auth/refresh')
    localStorage.setItem('token', response.data.token)
  } catch {
    logout()
  }
}
```

## Deployment Issues

### 502 Bad Gateway

**Cause**: Backend not responding

**Fix**:
```bash
# Check backend health
curl http://localhost:5000/api/health

# Check Docker logs
docker-compose logs server

# Restart service
docker-compose restart server
```

### SSL Certificate Error

**Solution**:
```bash
# Install Let's Encrypt certificate
sudo certbot certonly --standalone -d yourdomain.com

# Update NGINX config
# ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;

# Reload NGINX
sudo nginx -s reload
```

## Development Troubleshooting

### Vite Hot Module Reload Not Working

**Solution**:
```bash
# Restart dev server
npm run dev

# Check VITE config in vite.config.js
# Ensure HMR configured correctly
```

### npm Dependency Conflicts

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Git Push Rejected

**Solution**:
```bash
# Pull latest changes first
git pull origin main

# Resolve conflicts
git merge

# Then push
git push origin main
```

## Logs & Debugging

### View Application Logs

```bash
# Docker logs
docker-compose logs -f server
docker-compose logs -f client

# File logs (if configured)
tail -f logs/error.log
tail -f logs/combined.log
```

### Enable Debug Logging

```javascript
// In backend
process.env.DEBUG = 'app:*'

// In frontend
localStorage.debug = 'app:*'
```

### Browser DevTools

- F12 to open DevTools
- Network tab to debug API calls
- Console for JavaScript errors
- Storage tab to check localStorage/cookies
- Application tab for service workers

## Reporting Issues

When reporting bugs, include:
1. Error message (full stack trace)
2. Steps to reproduce
3. Environment (OS, Node version, browser)
4. Browser/server logs
5. Screenshots if applicable

---

For additional help, see GitHub Issues or contact support.
