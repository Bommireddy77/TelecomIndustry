# Complete Deployment Guide - Step by Step

**Telecom Enterprise Platform | Beginner-Friendly Deployment**

---

## 📋 Table of Contents
1. [Prerequisites & Setup](#prerequisites)
2. [Recommended Deployment Option](#recommended-option)
3. [Step 1: Prepare Your Application](#step-1-prepare-application)
4. [Step 2: Containerize with Docker](#step-2-docker)
5. [Step 3: Get a VPS](#step-3-vps)
6. [Step 4: Deploy to VPS](#step-4-deploy-vps)
7. [Step 5: Setup Domain & SSL](#step-5-domain-ssl)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites {#prerequisites}

You'll need:
- ✅ This application (you have it!)
- ✅ MongoDB database (free tier at MongoDB Atlas)
- ✅ Docker installed on your local machine
- ✅ A VPS/Server (recommended: DigitalOcean, Linode, Vultr, or AWS)
- ✅ A domain name (optional, can use server IP initially)
- ✅ Git installed

---

## Recommended Deployment Option {#recommended-option}

### **Best for You: Docker + DigitalOcean VPS**

**Why?**
- ✅ Easiest for beginners
- ✅ Affordable ($4-6/month to start)
- ✅ Everything runs in containers (no dependency conflicts)
- ✅ MongoDB Atlas (free tier) for database
- ✅ Your app + database isolated & scalable
- ✅ Zero DevOps knowledge needed

**Estimated Cost:**
- DigitalOcean VPS: $5-15/month
- MongoDB Atlas: Free tier or $57/month
- Domain: $10-15/year
- **Total: ~$5-30/month**

---

## Step 1: Prepare Your Application {#step-1-prepare-application}

### 1.1 Verify File Structure

Your app should have:
```
├── server/          ✅ Backend code
├── client/          ✅ Frontend code
├── docker-compose.yml
├── docker/
│   ├── Dockerfile.client
│   └── Dockerfile.server
└── .env.example
```

### 1.2 Create Environment Files

**Create `.env` file in root:**
```env
# Database
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/telecom?retryWrites=true&w=majority

# Server
NODE_ENV=production
PORT=5000
JWT_SECRET=your-super-secret-key-change-this

# Client
VITE_API_URL=http://your-domain.com/api
```

**Create `.env.production` for server:**
```env
NODE_ENV=production
PORT=5000
JWT_SECRET=generate-a-random-string-here
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/telecom
```

### 1.3 Get MongoDB Atlas Setup

1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create a **Cluster** (free tier available)
4. Create a **Database User**
5. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/db`
6. Save this connection string in `.env`

---

## Step 2: Containerize with Docker {#step-2-docker}

### 2.1 Install Docker

**Windows:**
- Download: https://www.docker.com/products/docker-desktop
- Install & restart

**Mac/Linux:**
```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
```

### 2.2 Verify Docker Works

```bash
docker --version
docker run hello-world
```

### 2.3 Build Docker Images

Navigate to project root and run:

```bash
# Build both images
docker build -f docker/Dockerfile.server -t telecom-server:latest .
docker build -f docker/Dockerfile.client -t telecom-client:latest .

# Verify images built
docker images | grep telecom
```

### 2.4 Test Locally with Docker Compose

```bash
# Update docker-compose.yml to use your MongoDB URI
docker-compose up -d

# Verify services running
docker ps

# Check logs
docker logs telecom-server
docker logs telecom-client

# Stop when done testing
docker-compose down
```

---

## Step 3: Get a VPS {#step-3-vps}

### Beginner-Friendly Options:

| Platform | Cost | Specs | Support |
|----------|------|-------|---------|
| **DigitalOcean** (Recommended) | $5/mo | 1GB RAM, 25GB SSD | Excellent |
| Linode | $5/mo | 1GB RAM, 25GB SSD | Very Good |
| Vultr | $2.50/mo | 512MB RAM, 20GB SSD | Good |
| AWS | Varies | Free tier available | Complex for beginners |

### DigitalOcean Setup (Step-by-Step):

1. **Create Account:** https://www.digitalocean.com/
2. **Create Droplet:**
   - Click "Create" → "Droplet"
   - Choose **Ubuntu 22.04 LTS**
   - Size: **Basic, $5/month (1GB RAM)**
   - Region: Closest to your users
   - Authentication: **SSH Key** (recommended) or Password
   - Click "Create Droplet"

3. **Get Your Server IP:**
   - Copy the IP address shown (e.g., `123.45.67.89`)
   - This is your `SERVER_IP`

---

## Step 4: Deploy to VPS {#step-4-deploy-vps}

### 4.1 Connect to Your VPS

**Windows (PowerShell):**
```powershell
ssh root@YOUR_SERVER_IP
```

**Mac/Linux:**
```bash
ssh root@YOUR_SERVER_IP
```

### 4.2 Install Docker on VPS

Once connected, run:

```bash
# Update system
apt update && apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Verify installation
docker --version

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
docker-compose --version
```

### 4.3 Upload Your Code

**Option A: Using Git (Recommended)**

On VPS:
```bash
cd /opt
git clone https://github.com/YOUR_USERNAME/telecom-enterprise-platform.git
cd telecom-enterprise-platform
```

**Option B: Using SCP**

From your local machine:
```bash
scp -r . root@YOUR_SERVER_IP:/opt/telecom-enterprise-platform/
```

### 4.4 Configure Environment

On VPS:
```bash
cd /opt/telecom-enterprise-platform

# Create .env file
nano .env
```

Paste your environment variables:
```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/telecom
NODE_ENV=production
JWT_SECRET=change-me-to-something-random
```

Save: `Ctrl+X`, then `Y`, then `Enter`

### 4.5 Start the Application

```bash
# Make sure you're in the project root
cd /opt/telecom-enterprise-platform

# Pull latest images or build
docker-compose -f docker-compose.prod.yml up -d

# Check status
docker ps

# View logs
docker-compose logs -f
```

### 4.6 Verify It's Running

Open your browser:
```
http://YOUR_SERVER_IP:3000      (Frontend)
http://YOUR_SERVER_IP:5000/api  (Backend API)
```

---

## Step 5: Setup Domain & SSL {#step-5-domain-ssl}

### 5.1 Buy a Domain

Recommended:
- **Namecheap** (cheap, good support)
- **Bluehost** (integrated with hosting)
- **Google Domains** (simple)

### 5.2 Point Domain to VPS

1. Go to your domain registrar
2. Find **DNS Settings** or **Nameservers**
3. Add an **A Record:**
   - Name: `@` (or leave blank)
   - Value: `YOUR_SERVER_IP`
   - TTL: 3600

Wait 5-30 minutes for DNS to propagate.

### 5.3 Setup SSL Certificate (Free)

On VPS:

```bash
# Install Certbot
apt install certbot python3-certbot-nginx -y

# Get certificate (replace with your domain)
certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com

# Certificate saved at:
# /etc/letsencrypt/live/yourdomain.com/
```

### 5.4 Update Nginx Configuration

Create/edit `/opt/telecom-enterprise-platform/nginx/nginx.prod.conf`:

```nginx
upstream api {
    server server:5000;
}

upstream client {
    server client:3000;
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Frontend
    location / {
        proxy_pass http://client;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_cache_bypass $http_upgrade;
    }

    # API
    location /api {
        proxy_pass http://api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 5.5 Restart Services

```bash
cd /opt/telecom-enterprise-platform

# Restart docker compose with new config
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up -d

# Check if running
docker ps
```

Visit: `https://yourdomain.com` 🎉

---

## Maintenance & Monitoring {#maintenance}

### Check Application Status
```bash
# View running containers
docker ps

# Check logs
docker-compose logs -f server
docker-compose logs -f client

# Stop application
docker-compose down

# Start application
docker-compose up -d
```

### Update Application

```bash
cd /opt/telecom-enterprise-platform

# Pull latest code
git pull origin main

# Rebuild and restart
docker-compose build
docker-compose down
docker-compose up -d
```

### Backup Database

```bash
# Create backup
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/telecom" --out ./backups

# Restore backup
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/telecom" ./backups/telecom
```

---

## Troubleshooting {#troubleshooting}

### Application not starting?

```bash
# Check Docker errors
docker logs telecom-server
docker logs telecom-client

# Restart services
docker-compose restart
```

### Database connection failing?

- Verify `MONGODB_URI` is correct
- Check MongoDB Atlas network whitelist: Add `0.0.0.0/0` (allow all IPs)
- Test connection locally first

### Nginx/SSL issues?

```bash
# Test nginx config
nginx -t

# Renew SSL certificate
certbot renew --dry-run
```

### Can't connect via domain?

- Wait 30 minutes for DNS propagation
- Test with: `nslookup yourdomain.com`
- Check firewall rules on VPS

---

## Summary Checklist

- [ ] Set up MongoDB Atlas (free tier)
- [ ] Create `.env` file with MongoDB URI
- [ ] Install Docker locally
- [ ] Test Docker locally
- [ ] Create VPS (DigitalOcean recommended)
- [ ] Install Docker on VPS
- [ ] Upload code to VPS
- [ ] Start docker-compose
- [ ] Test at `http://SERVER_IP`
- [ ] Buy domain name
- [ ] Point domain to VPS
- [ ] Install SSL certificate
- [ ] Update Nginx config
- [ ] Test at `https://yourdomain.com` ✅

---

## Next Steps

1. **Start with:** MongoDB Atlas (5 min)
2. **Then:** Set up DigitalOcean account (10 min)
3. **Then:** Follow Steps 1-5 in order (1-2 hours total)

**Ready? Let's go! Which step would you like to start with?**

---

*Last Updated: May 14, 2026*
