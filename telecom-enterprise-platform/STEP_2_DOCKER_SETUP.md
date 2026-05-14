# Step 2: Local Docker Setup & Testing

**Estimated Time:** 30 minutes  
**Prerequisites:** Step 1 completed (MongoDB connection string ready)

---

## Overview

In this step, you'll:
1. ✅ Install Docker Desktop
2. ✅ Verify Docker works
3. ✅ Build Docker images for your app
4. ✅ Test app locally with Docker
5. ✅ Prepare for VPS deployment

---

## 2.1: Install Docker Desktop

### Windows Users

1. Go to: **https://www.docker.com/products/docker-desktop**
2. Click **"Download for Windows"**
3. Run the installer (`Docker Desktop Installer.exe`)
4. Follow installation prompts:
   - ✅ Check "Install required Windows components for WSL 2"
   - ✅ Agree to terms
   - ✅ Install in default location
5. **Restart your computer** when prompted
6. After restart, Docker Desktop app should open automatically

### Mac Users

1. Go to: **https://www.docker.com/products/docker-desktop**
2. Choose your Mac type:
   - **Apple Silicon** (M1/M2/M3 chip)
   - **Intel chip**
3. Download and run installer
4. Drag Docker.app to Applications folder
5. Open Docker from Applications

### Linux Users

Open terminal and run:

```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER
sudo service docker start
```

---

## 2.2: Verify Docker Installation

Open **PowerShell** (Windows) or **Terminal** (Mac/Linux) and run:

```bash
docker --version
docker ps
```

**Expected output:**
```
Docker version 24.x.x, build xxxxx
CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES
(empty list, which is fine)
```

✅ If you see version info, Docker is installed correctly!

---

## 2.3: Verify Your `.env` File

**Before building Docker images, ensure you have `.env` file:**

Location: `e:\AI2\telecom-enterprise-platform\.env`

Contents (from Step 1):
```env
MONGODB_URI=mongodb+srv://telecom_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/telecom?retryWrites=true&w=majority
NODE_ENV=development
PORT=5000
JWT_SECRET=your-random-secret-key
VITE_API_URL=http://localhost:5000/api
```

**Save and close the file.**

---

## 2.4: Build Docker Images

### Understand What We're Doing

```
Docker Image = Blueprint (like a cookie cutter)
Docker Container = Live instance (like a baked cookie)
```

We're creating:
- **Image 1:** React frontend (port 3000)
- **Image 2:** Express backend (port 5000)

### Build Images

Open PowerShell and navigate to your project:

```powershell
cd e:\AI2\telecom-enterprise-platform
```

**Build Server Image:**
```powershell
docker build -f docker/Dockerfile.server -t telecom-server:latest .
```

**Wait 3-5 minutes** while Docker:
- Downloads Node.js base image
- Installs dependencies
- Prepares your server code

**Expected output:**
```
[+] Building 3.5s (12/12) FINISHED
 => naming to docker.io/library/telecom-server:latest
```

**Build Client Image:**
```powershell
docker build -f docker/Dockerfile.client -t telecom-client:latest .
```

**Wait 2-3 minutes** (similar process for frontend)

### Verify Images Built

```powershell
docker images | findstr telecom
```

**Expected output:**
```
REPOSITORY          TAG       IMAGE ID      CREATED        SIZE
telecom-server      latest    abc1234567    2 minutes ago   500MB
telecom-client      latest    def7890123    1 minute ago    400MB
```

✅ If both images appear, you're good!

---

## 2.5: Test with Docker Compose Locally

### What is Docker Compose?

Docker Compose = Configuration file that says "run these containers together, with these settings"

Your file: `docker-compose.yml` (already exists in project)

### Start Services

```powershell
cd e:\AI2\telecom-enterprise-platform
docker-compose up -d
```

**Options:**
- `-d` = Run in background (detached mode)
- `-f docker-compose.yml` = Use this config file (default)

**Expected output:**
```
[+] Running 2/2
 ✓ Network telecom_default      Created
 ✓ Container telecom-server-1   Started
 ✓ Container telecom-client-1   Started
```

### Verify Containers Running

```powershell
docker ps
```

**Expected output:**
```
CONTAINER ID   IMAGE               PORTS                    NAMES
abc123def456   telecom-server:latest   0.0.0.0:5000->5000/tcp   telecom-server-1
def456abc123   telecom-client:latest   0.0.0.0:3000->3000/tcp   telecom-client-1
```

✅ Both containers should show "Up" status

---

## 2.6: Test the Application

### Test Frontend

Open browser and go to:
```
http://localhost:3000
```

**Expected:**
- ✅ React app loads
- ✅ See login page or dashboard

**If blank page:**
- Wait 30 seconds (React may still compiling)
- Refresh page
- Check logs: `docker logs telecom-client-1`

### Test Backend API

```powershell
curl http://localhost:5000/api
```

**Or** open browser: `http://localhost:5000/api`

**Expected:**
- Status 200 or 404 (either means server running)

### Check Logs

```powershell
# Backend logs
docker logs telecom-server-1

# Frontend logs
docker logs telecom-client-1

# Follow logs live (Ctrl+C to stop)
docker logs -f telecom-server-1
```

### Test Database Connection

Open **PowerShell** in your project root:

```powershell
# Install dotenv if not already
npm install mongodb dotenv --save

# Run connection test
node test-db-connection.js
```

**Expected output:**
```
🔄 Testing MongoDB connection...
✅ Connected to MongoDB!
✅ Ping successful: { ok: 1 }
📦 Databases: admin, config, local, telecom
✨ MongoDB is ready! You can now deploy.
```

✅ If you see this, everything is connected!

---

## 2.7: Try Application Features

**Login to your app:**

1. Go to `http://localhost:3000`
2. Look for login page
3. Try default credentials (or check `Login.jsx` for test accounts)

**Test features:**
- [ ] Login works
- [ ] Dashboard loads
- [ ] Can navigate between pages
- [ ] Can create invoice
- [ ] Can add customer
- [ ] Can manage SIMs

---

## 2.8: Stop and Restart

### Stop All Containers

```powershell
docker-compose down
```

**Expected:**
```
[+] Running 2/2
 ✓ Container telecom-server-1    Removed
 ✓ Container telecom-client-1    Removed
 ✓ Network telecom_default       Removed
```

### Start Again

```powershell
docker-compose up -d
```

✅ Services restart in seconds

### Remove Everything (Clean Slate)

```powershell
docker-compose down -v
```

The `-v` flag removes volumes (persistent data)

---

## 2.9: Common Docker Commands

```powershell
# View all containers (running + stopped)
docker ps -a

# View images
docker images

# View logs
docker logs CONTAINER_NAME

# Execute command in container
docker exec CONTAINER_NAME bash

# Stop specific container
docker stop CONTAINER_NAME

# Remove container
docker rm CONTAINER_NAME

# Remove image
docker rmi IMAGE_NAME:TAG

# Clean up unused images and containers
docker system prune
```

---

## 2.10: Troubleshooting Docker

### Problem: "Docker daemon is not running"

**Solution:**
- Windows: Open Docker Desktop app (it takes 30 seconds to start)
- Mac: Open Docker from Applications
- Linux: `sudo systemctl start docker`

### Problem: "Port 3000/5000 already in use"

**Solution (Windows):**
```powershell
# Find process using port
netstat -ano | findstr :5000

# Kill process (replace PID with number from above)
taskkill /PID 1234 /F
```

**Solution (Mac/Linux):**
```bash
lsof -i :5000
kill -9 <PID>
```

### Problem: "Cannot connect to Docker daemon"

**Solution:**
- Restart Docker Desktop
- Windows: Check that WSL 2 is enabled

### Problem: "Build failed: file not found"

**Solution:**
- Ensure you're in project root directory
- Check that `docker/` folder exists
- Run: `ls docker/` or `dir docker/` to verify

### Problem: "MongoDB connection timeout"

**Solution:**
- Check `.env` file has correct `MONGODB_URI`
- Verify MongoDB Atlas Network Access allows "0.0.0.0/0"
- Wait a few minutes and try again

---

## ✅ Step 2 Checklist

Before moving to Step 3, confirm:

- [ ] Docker Desktop installed and running
- [ ] `docker --version` works
- [ ] Images built: `docker images | findstr telecom`
- [ ] Containers running: `docker ps` shows 2 containers
- [ ] Frontend loads: `http://localhost:3000` works
- [ ] Backend responds: `http://localhost:5000/api` responds
- [ ] MongoDB connection test passes
- [ ] Can start/stop containers: `docker-compose up/down` works

---

## 🎉 You've Completed Local Docker Setup!

Your app is now:
✅ Containerized
✅ Running locally
✅ Ready to deploy

---

## Next Step: Get a VPS

When ready, go to **STEP_3_VPS_SETUP.md**

You'll:
1. Create a DigitalOcean account
2. Launch a $5/month server
3. Install Docker on it
4. Deploy your containerized app

---

## Docker Resources

- Official Docker Docs: https://docs.docker.com
- Docker Tutorial: https://www.youtube.com/watch?v=_dfLOzuIg2Q
- Docker Compose Docs: https://docs.docker.com/compose

---

**Stuck? Let me know which step and I'll help debug!** 🚀
