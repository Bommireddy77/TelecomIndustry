# Deployment Guide

## Local Development Setup

### 1. Prerequisites
```bash
# Install Node.js 18+
# Install Docker Desktop
# Install Git
```

### 2. Clone & Setup

```bash
git clone https://github.com/yourusername/telecom-enterprise-platform.git
cd telecom-enterprise-platform

# Create environment files
cp client/.env.example client/.env
cp server/.env.example server/.env
```

### 3. Local Development

**Terminal 1 - Frontend:**
```bash
cd client
npm install
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 - Backend:**
```bash
cd server
npm install
npm run dev
# Runs on http://localhost:5000
```

**Terminal 3 - MongoDB (Docker):**
```bash
docker run -d \
  --name telecom-mongo \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password123 \
  mongo:7.0
```

## Docker Deployment

### Quick Start with Docker Compose

```bash
# Build and run all services
docker-compose up --build

# Run in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Production Deployment

### Option 1: Vercel + Render + MongoDB Atlas

#### Frontend (Vercel)

1. Push code to GitHub
2. Connect GitHub to Vercel
3. Configure environment variables
4. Deploy automatically on push

#### Backend (Render)

1. Create account on render.com
2. New Web Service from GitHub
3. Set environment variables:
```
MONGODB_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
NODE_ENV=production
```
4. Deploy

#### Database (MongoDB Atlas)

1. Create cluster on mongodb.com/atlas
2. Get connection string
3. Add to Render environment

### Option 2: AWS Deployment

#### Using EC2 + RDS

```bash
# SSH into EC2 instance
ssh -i key.pem ec2-user@instance-ip

# Install Node.js & Docker
sudo yum install -y nodejs docker

# Clone repository
git clone https://github.com/yourusername/telecom-enterprise-platform.git
cd telecom-enterprise-platform

# Setup environment
cp server/.env.example server/.env
# Edit .env with RDS credentials

# Run with Docker
docker-compose up -d
```

#### Configure NGINX

```bash
sudo yum install -y nginx
sudo systemctl start nginx
```

Edit `/etc/nginx/sites-available/default` with the nginx.conf content.

### Option 3: DigitalOcean App Platform

1. Connect GitHub repository
2. Auto-detect services (Docker Compose)
3. Set environment variables
4. Deploy

## SSL/TLS Certificate

### Using Let's Encrypt with NGINX

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --standalone -d yourdomain.com

# Update nginx.conf with SSL paths
# ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
# ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

# Restart NGINX
sudo systemctl restart nginx
```

## Database Backup

### MongoDB Atlas Automated Backups
- Enable automatic backups in Atlas
- Set retention to 30 days
- Monitor backup status

### Manual Backup

```bash
# Export database
mongodump --uri="mongodb://admin:password@localhost:27017/telecom" --out ./backup

# Import database
mongorestore --uri="mongodb://admin:password@localhost:27017/telecom" ./backup
```

## Monitoring & Logging

### Application Monitoring

```bash
# View application logs
docker-compose logs -f server

# Monitor performance
# Install New Relic or Datadog agent
npm install newrelic
```

### Database Monitoring

- MongoDB Atlas provides built-in monitoring
- Set up alerts for CPU, memory, connections

## Scaling

### Horizontal Scaling

```bash
# Docker Compose scaling (development)
docker-compose up --scale server=3

# Production: Use Kubernetes
kubectl scale deployment telecom-server --replicas=3
```

### Load Balancing

NGINX automatically load balances across backend instances.

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Error

```bash
# Check MongoDB status
docker-compose logs mongodb

# Reset MongoDB
docker-compose down -v
docker-compose up
```

### CORS Issues

Ensure `FRONTEND_URL` environment variable matches your frontend domain.

## CI/CD Pipeline

GitHub Actions automatically:
1. Runs on every push to main/develop
2. Builds Docker images
3. Pushes to Docker Hub
4. Deploys to production

## Performance Optimization

### Frontend
- Enable Gzip compression
- Use CDN for static assets
- Implement lazy loading
- Optimize images

### Backend
- Enable caching
- Implement pagination
- Use database indexes
- Monitor query performance

---

For detailed documentation, see individual module docs in `/docs` directory.
