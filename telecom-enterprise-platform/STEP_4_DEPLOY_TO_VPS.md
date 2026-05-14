# Step 4: Deploy App to VPS

**Estimated Time:** 30 minutes  
**Prerequisites:** Steps 1-3 completed, SSH access to server

---

## Overview

In this step, you'll:
1. ✅ Upload your code to VPS
2. ✅ Set up environment on VPS
3. ✅ Start Docker containers
4. ✅ Verify app is running
5. ✅ Access app via browser

---

## 4.1: Upload Code to VPS

You have **2 options:**

### Option A: Using Git (Recommended)

**On your VPS (via SSH):**

```bash
cd /opt/telecom-enterprise-platform
git clone https://github.com/YOUR_USERNAME/telecom-enterprise-platform.git .
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- The `.` at end means "clone into current directory"

**If you haven't pushed to GitHub yet:**

First push locally:
```powershell
# On your computer
cd e:\AI2\telecom-enterprise-platform
git init
git add .
git commit -m "Initial deployment"
git remote add origin https://github.com/YOUR_USERNAME/telecom-enterprise-platform.git
git branch -M main
git push -u origin main
```

Then on VPS:
```bash
cd /opt/telecom-enterprise-platform
git clone https://github.com/YOUR_USERNAME/telecom-enterprise-platform.git .
```

### Option B: Using SCP (If no GitHub)

**On your computer (PowerShell):**

```powershell
# Copy entire project to VPS
scp -r e:\AI2\telecom-enterprise-platform\* root@YOUR_SERVER_IP:/opt/telecom-enterprise-platform/
```

Replace `YOUR_SERVER_IP` with your actual IP

**⏳ Wait 2-5 minutes** for upload (depends on file size)

---

## 4.2: Create `.env` File on VPS

**On your VPS (via SSH):**

```bash
cd /opt/telecom-enterprise-platform
nano .env
```

This opens text editor. Type/paste:

```env
# MongoDB Connection (from Step 1)
MONGODB_URI=mongodb+srv://telecom_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/telecom?retryWrites=true&w=majority

# Server Configuration
NODE_ENV=production
PORT=5000
JWT_SECRET=change-me-to-a-random-secure-string-like-THIS_IS_MY_SECURE_KEY_12345

# Client Configuration  
VITE_API_URL=http://YOUR_SERVER_IP:5000/api
```

**Replace:**
- `YOUR_PASSWORD` with your MongoDB password
- `cluster0.xxxxx` with your MongoDB cluster
- `YOUR_SERVER_IP` with your server IP (e.g., `123.45.67.89`)

**Save the file:**
- Press: `Ctrl + X`
- Then: `Y` (Yes, save)
- Then: `Enter` (Confirm filename)

✅ File saved!

---

## 4.3: Verify File Structure

Check that all files are on server:

```bash
ls -la /opt/telecom-enterprise-platform/
```

**You should see:**
```
.env                      (just created)
.env.example              (from repo)
docker-compose.yml        (from repo)
docker-compose.prod.yml   (from repo)
docker/                   (folder)
  ├── Dockerfile.client
  └── Dockerfile.server
client/                   (folder)
  ├── package.json
  ├── ...
server/                   (folder)
  ├── package.json
  ├── ...
nginx/                    (folder)
```

✅ If you see these, you're good!

---

## 4.4: Build Docker Images on VPS

```bash
cd /opt/telecom-enterprise-platform

# Build server image
docker build -f docker/Dockerfile.server -t telecom-server:latest .

# Build client image
docker build -f docker/Dockerfile.client -t telecom-client:latest .
```

**⏳ Wait 5-10 minutes** (first build takes longer)

**Expected output for each:**
```
[+] Building ...
...
=> naming to docker.io/library/telecom-server:latest
```

---

## 4.5: Start Application

```bash
cd /opt/telecom-enterprise-platform

# Start containers in background
docker-compose -f docker-compose.prod.yml up -d
```

**Expected output:**
```
[+] Running 2/2
 ✓ Container telecom-server-1    Started
 ✓ Container telecom-client-1    Started
```

### Verify Containers Running

```bash
docker ps
```

**Expected:**
```
CONTAINER ID   IMAGE                       PORTS                    NAMES
abc123         telecom-server:latest       0.0.0.0:5000->5000/tcp   telecom-server-1
def456         telecom-client:latest       0.0.0.0:3000->3000/tcp   telecom-client-1
```

✅ Both should show "Up" status

---

## 4.6: Check Logs

### Server Logs

```bash
docker logs telecom-server-1
```

**Look for:**
```
Server running on port 5000
Connected to MongoDB
```

**If errors:**
```bash
docker logs -f telecom-server-1
```

Press `Ctrl+C` to exit

### Client Logs

```bash
docker logs telecom-client-1
```

**Look for:**
```
VITE v4.x.x
Local: http://localhost:3000/
```

---

## 4.7: Test Application

### Test Frontend

Open your browser and go to:
```
http://YOUR_SERVER_IP:3000
```

Replace `YOUR_SERVER_IP` with your actual IP (e.g., `http://123.45.67.89:3000`)

**Expected:**
- ✅ React app loads
- ✅ See login page

**If blank page:**
- Wait 60 seconds (build might still happening)
- Refresh browser
- Check logs: `docker logs telecom-client-1`

### Test Backend

```
http://YOUR_SERVER_IP:5000/api
```

**Expected:**
- Returns JSON or 404 (means server is running)

### Test Database

```bash
# On VPS via SSH
docker exec telecom-server-1 npm run test
```

Or test manually by creating something in the app:
1. Login at `http://YOUR_SERVER_IP:3000`
2. Try to create an invoice
3. Should work without errors

---

## 4.8: Verify Persistence

**Test that data saves:**

1. Login to app
2. Create something (customer, invoice, SIM)
3. Restart container: `docker-compose restart`
4. Login again
5. **Data should still exist** ✓

If data gone → database issue

---

## 🎉 Your App is Live!

Your app is now accessible at:

```
Frontend: http://YOUR_SERVER_IP:3000
Backend:  http://YOUR_SERVER_IP:5000/api
```

---

## 4.9: Useful Management Commands

### View Real-Time Logs

```bash
docker-compose logs -f
```

Press `Ctrl+C` to stop

### Restart Services

```bash
docker-compose restart
```

### Restart Specific Service

```bash
docker-compose restart server
docker-compose restart client
```

### Stop Application

```bash
docker-compose down
```

### Start Again

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### View All Containers

```bash
docker ps -a
```

### Clean Up

```bash
docker system prune -a
```

---

## 4.10: Enable Auto-Restart

Make containers restart if server reboots:

```bash
# Edit docker-compose.prod.yml
nano docker-compose.prod.yml
```

Find the services section and add `restart_policy`:

```yaml
services:
  server:
    restart_policy:
      condition: always
  client:
    restart_policy:
      condition: always
```

Save: `Ctrl+X`, `Y`, `Enter`

Then restart:
```bash
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up -d
```

---

## 4.11: View System Resources

Check if server has enough resources:

```bash
# CPU & Memory usage
docker stats

# Press Ctrl+C to exit

# Disk space
df -h

# Memory available
free -h
```

**Monitor these:**
- CPU usage: Should be <50%
- Memory: Should have >200MB free
- Disk: Should have >5GB free

---

## 4.12: Backup Your Data

### Backup MongoDB

```bash
# Create backup
mongodump --uri "mongodb+srv://telecom_user:PASSWORD@cluster0.xxxxx.mongodb.net/telecom" --out /opt/telecom-backups

# Replace PASSWORD and cluster name
```

### Backup Code

```bash
cd /opt/telecom-enterprise-platform
tar -czf telecom-backup-$(date +%Y%m%d).tar.gz .
```

---

## Troubleshooting

### Problem: "Cannot connect to Docker daemon"

**Solution:**
```bash
sudo systemctl start docker
sudo systemctl status docker
```

### Problem: "Port already in use"

**Solution:**
```bash
# Kill process on port
sudo lsof -i :5000
sudo kill -9 <PID>
```

### Problem: "MongoDB connection failed"

**Solution:**
1. Check `.env` file: `cat .env | grep MONGODB`
2. Verify MongoDB Atlas allows this IP
3. In MongoDB Atlas → Security → Network Access → Add your server IP

### Problem: "Out of memory"

**Solution:**
1. Upgrade VPS to 2GB RAM
2. Or optimize Docker memory limits

### Problem: "Frontend shows blank page"

**Solution:**
1. Check client logs: `docker logs telecom-client-1`
2. Check `VITE_API_URL` points to correct backend
3. Wait 60 seconds (build in progress)
4. Refresh browser hard: `Ctrl+Shift+R`

---

## ✅ Step 4 Checklist

Before moving to Step 5:

- [ ] Code uploaded to VPS
- [ ] `.env` file created on VPS
- [ ] Docker images built successfully
- [ ] Containers running: `docker ps` shows 2 containers
- [ ] Frontend loads: `http://YOUR_SERVER_IP:3000` works
- [ ] Backend responds: `http://YOUR_SERVER_IP:5000/api` works
- [ ] Can login to app
- [ ] Data persists after restart

---

## 🎯 You're Almost There!

Your app is running, but without:
- ❌ Domain name (still using IP)
- ❌ HTTPS/SSL (not secure)
- ❌ Nice URL to share

Next step fixes all of this! ✨

---

## Next: Domain & SSL

Go to **STEP_5_DOMAIN_AND_SSL.md**

You'll:
1. Buy a domain
2. Point it to your server
3. Add HTTPS
4. Have professional app! 🚀

---

## Staying Secure

**DO:**
- ✅ Keep `.env` file private
- ✅ Use strong JWT_SECRET
- ✅ Update packages regularly
- ✅ Monitor server resources
- ✅ Backup data regularly

**DON'T:**
- ❌ Share `.env` file
- ❌ Use weak passwords
- ❌ Expose MongoDB to entire internet
- ❌ Leave SSH on default ports

---

**Your app is now LIVE!** 🎉

Next: Add a domain and SSL certificate → **Step 5**
