# Step 3: Get a VPS (Virtual Private Server)

**Estimated Time:** 15 minutes  
**Cost:** $5/month  
**Prerequisites:** Step 1 & 2 completed

---

## Overview

In this step, you'll:
1. ✅ Create DigitalOcean account
2. ✅ Create a Droplet (VPS)
3. ✅ Get server IP address
4. ✅ Connect to your server
5. ✅ Install Docker on server

---

## What is a VPS?

A **VPS** (Virtual Private Server) is a rented computer in a data center that:
- ✅ Runs 24/7
- ✅ Has a public IP address
- ✅ Can run Docker containers
- ✅ Is always accessible online
- ✅ Costs $5-15/month

Think of it like renting a small computer that lives in a data center instead of your home.

---

## Why DigitalOcean?

| Feature | DigitalOcean | AWS | Azure | GCP |
|---------|--------------|-----|-------|-----|
| Ease | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| Documentation | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ |
| Pricing | $5/mo | Complex | Complex | Complex |
| Beginner | ✅ Great | ⚠️ Hard | ✅ OK | ✅ OK |

**We recommend DigitalOcean for beginners** ✅

---

## 3.1: Create DigitalOcean Account

1. Go to: **https://www.digitalocean.com**
2. Click **"Sign Up"** (top right)
3. Choose signup method:
   - Email + password (simplest)
   - Or: Google/GitHub login
4. Fill in your details:
   - Email address
   - Password (strong!)
   - Full name
5. Click **"Create Account"**
6. **Verify your email** (check inbox)
7. Login to your account

**🎯 Expected:** You're logged into DigitalOcean dashboard

---

## 3.2: Create Your First Droplet

### Step A: Start Creation

1. In DigitalOcean dashboard, click **"Create"** (top left)
2. Click **"Droplets"**

### Step B: Choose Operating System

1. Under **"Choose an image"**, select:
   - **"Ubuntu"** tab
   - Choose **"Ubuntu 22.04 (LTS)"** ← **IMPORTANT**
   - (LTS = Long Term Support, stable for 5 years)

**💾 Operating System:** Ubuntu 22.04 x64

### Step C: Choose Size

1. Choose plan:
   - Regular Performance ← **SELECT THIS**
   - Size: **"Basic"** / **"$5/month"** (1GB RAM)

**Specs:**
- 1 GB Memory
- 25 GB SSD Disk
- 1 TB Transfer

### Step D: Choose Datacenter Region

1. Select **region** (data center location):
   - **For India users:** Choose "Bangalore" or "Singapore"
   - **For US users:** Choose "New York" or "San Francisco"
   - **For Europe users:** Choose "London" or "Frankfurt"
   - **General rule:** Pick closest to your users

**Why?** Lower latency = faster app

### Step E: Authentication Method

Choose **one** of:

**Option 1: SSH Key (Recommended for security)**
1. Click "New SSH Key"
2. Follow instructions (advanced, safer)

**Option 2: Password (Simpler for beginners)**
1. Click "Password" tab
2. DigitalOcean generates a random password
3. You'll receive it in email
4. **Keep it safe!**

*For now, choose **Password** if this is your first time*

### Step F: Hostname & Tags

1. **Hostname:** Name your droplet
   - Suggested: `telecom-app` or `production-server`
2. **Tags:** Leave empty (optional)

### Step G: Review & Create

1. Review everything:
   - OS: Ubuntu 22.04 ✓
   - Size: $5/month ✓
   - Region: Your chosen location ✓
   - Authentication: Password ✓
2. Click **"Create Droplet"**

**⏳ Wait 2-3 minutes** for droplet to initialize (watch progress bar)

**🎯 Expected:** Droplet shows "Initializing..." then "Running"

---

## 3.3: Get Your Server IP Address

Once droplet is running:

1. In DigitalOcean, click your droplet name
2. Find **"IPv4 Address"** on the right panel
3. **Copy this IP** (looks like: `123.45.67.89`)
4. **Save it somewhere** - you'll need it soon

**This is your:** `SERVER_IP = 123.45.67.89`

---

## 3.4: Connect to Your Server

### Get Your Password

If you chose password authentication:
1. Check your **email** from DigitalOcean
2. Find email with subject: "Your Droplet Is Ready"
3. **Copy the password** inside (one-time use)

### Connect via SSH

**Windows (PowerShell):**
```powershell
ssh root@YOUR_SERVER_IP
```

Replace `YOUR_SERVER_IP` with your actual IP (e.g., `ssh root@123.45.67.89`)

**Mac/Linux (Terminal):**
```bash
ssh root@YOUR_SERVER_IP
```

**What happens:**
```
The authenticity of host '123.45.67.89' can't be established...
Are you sure you want to continue connecting (yes/no/[fingerprint])?
```

Type: `yes` and press Enter

**Then:**
```
root@123.45.67.89's password:
```

Paste your password (it won't show, that's normal)

**Success! You see:**
```
Welcome to Ubuntu 22.04 LTS
root@telecom-app:~#
```

✅ You're now connected to your server!

---

## 3.5: Initial Server Setup

Once connected via SSH, run these commands:

### Update System

```bash
apt update && apt upgrade -y
```

**This:**
- Updates package list
- Installs latest security patches
- `-y` means "yes to all prompts"

**⏳ Wait 1-2 minutes**

### Install Essential Tools

```bash
apt install -y curl git wget vim
```

**This installs:**
- `curl`: Download files from internet
- `git`: Version control
- `wget`: Another download tool
- `vim`: Text editor

---

## 3.6: Install Docker on Server

Once on your server (via SSH), run:

### Download Docker Install Script

```bash
curl -fsSL https://get.docker.com -o get-docker.sh
```

### Run Installation

```bash
sudo sh get-docker.sh
```

**⏳ Wait 2-3 minutes** for Docker to install

### Verify Installation

```bash
docker --version
```

**Expected:**
```
Docker version 24.x.x, build xxxxx
```

### Install Docker Compose

```bash
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### Verify Docker Compose

```bash
docker-compose --version
```

**Expected:**
```
Docker Compose version 2.x.x
```

---

## 3.7: Setup Application Directory

Create folder for your app:

```bash
mkdir -p /opt/telecom-enterprise-platform
cd /opt/telecom-enterprise-platform
```

This creates `/opt/telecom-enterprise-platform` directory

---

## 3.8: Get Your Server Info

Still connected to server, run:

```bash
hostname -I
```

**This shows your server's IP** (for reference)

---

## ✅ Step 3 Checklist

Before moving to Step 4, confirm:

- [ ] DigitalOcean account created
- [ ] Droplet running (shows "Running" status)
- [ ] Server IP address copied
- [ ] Connected via SSH successfully
- [ ] Docker installed: `docker --version` works
- [ ] Docker Compose installed: `docker-compose --version` works
- [ ] `/opt/telecom-enterprise-platform` directory created

---

## 🎉 Your Server is Ready!

You now have:
✅ VPS running 24/7
✅ Docker installed
✅ Ready to deploy app

---

## Useful SSH Commands

```bash
# Check server uptime
uptime

# View available disk space
df -h

# View memory usage
free -h

# View what's running
ps aux

# Exit SSH connection
exit
```

---

## Keep Connection Info Safe

Save these somewhere safe (password manager):

```
DigitalOcean Account Email: your@email.com
DigitalOcean Account Password: xxxxxxxx

Server IP: 123.45.67.89
SSH Username: root
SSH Password: (from email)
```

---

## If Connection Drops

Just reconnect:
```bash
ssh root@YOUR_SERVER_IP
```

Your droplet keeps running even if you disconnect.

---

## Troubleshooting

### Problem: "Connection refused"

**Solution:**
- Wait 5 minutes (droplet still initializing)
- Check IP address is correct
- Try again

### Problem: "Permission denied (publickey)"

**Solution:**
- You chose SSH key but didn't add it
- Use password authentication instead
- Or: Generate SSH key locally and add to DigitalOcean

### Problem: "Cannot connect to Docker daemon"

**Solution:**
```bash
sudo systemctl start docker
sudo systemctl enable docker
```

### Problem: "Docker: command not found"

**Solution:**
- Docker install failed
- Run: `curl -fsSL https://get.docker.com -o get-docker.sh && sudo sh get-docker.sh`

---

## Next Step: Deploy to VPS!

When you're done here, go to **STEP_4_DEPLOY_TO_VPS.md**

You'll:
1. Upload your code to VPS
2. Configure environment
3. Start Docker containers
4. See your app live! 🎉

---

## Cost Verification

✅ Your first month: **$5** (1 droplet)
✅ Each month after: **$5** (auto-charged)
✅ Can delete anytime (no contract)

Check your invoice in DigitalOcean → Billing

---

**Ready to deploy? Let's go!** 🚀
