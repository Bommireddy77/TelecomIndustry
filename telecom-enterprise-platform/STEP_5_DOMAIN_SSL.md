# Step 5: Domain Name & SSL Certificate (HTTPS)

**Estimated Time:** 30 minutes  
**Cost:** $10-15/year for domain, SSL is FREE  
**Prerequisites:** Steps 1-4 completed, app running at `http://YOUR_SERVER_IP`

---

## Overview

In this step, you'll:
1. ✅ Buy a domain name
2. ✅ Point domain to your VPS
3. ✅ Install SSL certificate
4. ✅ Update Nginx configuration
5. ✅ Test secure HTTPS connection

**Result:** `https://yourdomain.com` with 🔒 green padlock!

---

## 5.1: Buy a Domain Name

### Where to Buy

Recommended registrars (cheapest):

| Registrar | Price | Notes |
|-----------|-------|-------|
| **Namecheap** | $8.88/yr | Easiest, best support |
| **GoDaddy** | $10/yr | Most popular |
| **Google Domains** | $12/yr | Google integrated |
| **Hostinger** | $2.99/yr | Very cheap first year |

**We recommend: Namecheap** (best for beginners)

### Buy on Namecheap

1. Go to: **https://www.namecheap.com**
2. Search bar: Type domain name you want
   - Example: `mycompany.com`
   - Or: `telecomapp.online`
3. See results:
   - Green = Available ✓
   - Red = Taken
4. If available, click and add to cart
5. Checkout:
   - Create account or login
   - Add payment method (card/PayPal)
   - **Uncheck** "Auto-renew" (first time)
   - Purchase

**🎯 You now own your domain!** 

**Remember:**
- Domain name: `yourdomain.com`
- Need to renew yearly (~$10)

---

## 5.2: Point Domain to VPS

### What We're Doing

```
When someone types: yourdomain.com
↓
Browser asks: Where is yourdomain.com?
↓
Looks up DNS records
↓
Finds: "It's at IP 123.45.67.89"
↓
Connects to your VPS
↓
Your app loads!
```

### Configure DNS (Namecheap)

1. Go to Namecheap dashboard
2. Find your domain → Click **"Manage"**
3. Go to **"Advanced DNS"** tab
4. Find **"A Record"**:
   - Existing A Record might point to somewhere else
   - Click **"Edit"** or add new record

**Add/Update A Record:**
```
Type:  A
Name:  @
Value: YOUR_SERVER_IP  (e.g., 123.45.67.89)
TTL:   3600
```

Click **"Save"**

**Add another A Record for www:**
```
Type:  A
Name:  www
Value: YOUR_SERVER_IP
TTL:   3600
```

Click **"Save"**

**🎯 DNS configured!**

---

## 5.3: Wait for DNS Propagation

**This takes 5 minutes to 48 hours** (usually 5-30 min)

During this time:
- Some people can access your domain
- Others still see old address
- DNS servers worldwide updating

### Test DNS

```powershell
nslookup yourdomain.com
```

**When it works, you'll see:**
```
Server: 8.8.8.8
Address: 8.8.8.8#53

Non-authoritative answer:
Name: yourdomain.com
Address: 123.45.67.89
```

✅ DNS is working!

---

## 5.4: Test HTTP Access

Once DNS propagates, test in browser:

```
http://yourdomain.com:3000
```

(Note the `:3000` - because app runs on port 3000)

**Expected:**
- React app loads
- See login page

If doesn't work:
- DNS still propagating (wait 10 min, try again)
- Firewall blocking port
- Check: `curl yourdomain.com` on server

---

## 5.5: Install SSL Certificate

### What is SSL?

**SSL** = Secure Socket Layer = HTTPS encryption

**You get:**
- 🔒 Green padlock in browser
- 🔐 Data encrypted
- ✅ Professional appearance
- ✅ Trusted by browsers

### Install Certbot (Free SSL)

**On your VPS via SSH:**

```bash
apt install -y certbot python3-certbot-nginx
```

### Request Certificate

```bash
certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com
```

**Replace:**
- `yourdomain.com` with your actual domain

**You'll be asked:**
```
Enter your email address:  your@email.com
Agree to terms?  (Y)es
```

Answer:
- Email: Your real email
- Terms: Type `Y` and press Enter

**⏳ Wait 10 seconds**

**Success! You'll see:**
```
Congratulations! Your certificate is ready.
Path to certificate: /etc/letsencrypt/live/yourdomain.com/fullchain.pem
Path to private key: /etc/letsencrypt/live/yourdomain.com/privkey.pem
```

✅ Certificate installed!

---

## 5.6: Update Nginx Configuration

### Edit Nginx Config

```bash
nano /opt/telecom-enterprise-platform/nginx/nginx.prod.conf
```

**Replace entire content** with this:

```nginx
upstream api {
    server server:5000;
}

upstream frontend {
    server client:3000;
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }
    
    location / {
        return 301 https://$server_name$request_uri;
    }
}

# HTTPS Server
server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Certificates
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_cache_bypass $http_upgrade;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # API
    location /api {
        proxy_pass http://api;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Error pages
    error_page 404 /index.html;
}
```

**Replace:**
- `yourdomain.com` (2 places) with your actual domain
- `/etc/letsencrypt/live/yourdomain.com/` with your domain

**Save:**
- `Ctrl+X`, `Y`, `Enter`

### Update Docker Compose

Add Nginx container to `docker-compose.prod.yml`:

```bash
nano /opt/telecom-enterprise-platform/docker-compose.prod.yml
```

Add this to `services:` section:

```yaml
  nginx:
    image: nginx:latest
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.prod.conf:/etc/nginx/conf.d/default.conf:ro
      - /etc/letsencrypt:/etc/letsencrypt:ro
    depends_on:
      - server
      - client
    restart_policy:
      condition: always
```

**Save:** `Ctrl+X`, `Y`, `Enter`

---

## 5.7: Restart Application

```bash
cd /opt/telecom-enterprise-platform

# Stop everything
docker-compose down

# Start with new config
docker-compose -f docker-compose.prod.yml up -d
```

**Wait 5 seconds for Nginx to start**

### Verify Nginx Running

```bash
docker ps
```

**Should show 3 containers:**
```
server
client
nginx
```

---

## 5.8: Test HTTPS

### In Browser

Go to:
```
https://yourdomain.com
```

**Expected:**
- ✅ App loads
- ✅ Green padlock 🔒
- ✅ URL shows `https://`

**Click padlock** to see certificate details:
- Certificate info
- Issued by: Let's Encrypt ✓
- Valid until: 89 days

### Test API

```
https://yourdomain.com/api
```

Should respond with API data

### Test with curl

```bash
curl https://yourdomain.com
```

**Expected:**
- Returns HTML (app loads)
- No SSL errors

---

## 5.9: Auto-Renewal of SSL

Your SSL certificate expires in **90 days**

### Renew Automatically

```bash
# Test renewal (doesn't actually renew)
sudo certbot renew --dry-run
```

**Output should show:**
```
Congratulations, all renewals succeeded...
```

### Setup Auto-Renewal

```bash
# Create renewal script
cat > /opt/renew-ssl.sh << 'EOF'
#!/bin/bash
certbot renew --quiet
docker-compose -f /opt/telecom-enterprise-platform/docker-compose.prod.yml restart nginx
EOF

# Make executable
chmod +x /opt/renew-ssl.sh

# Add to crontab (runs daily)
(crontab -l 2>/dev/null; echo "0 0 * * * /opt/renew-ssl.sh") | crontab -
```

✅ SSL will auto-renew before expiration

---

## 5.10: Security Best Practices

### Update `.env` on VPS

Add production URL:

```bash
nano /opt/telecom-enterprise-platform/.env
```

Update:
```env
VITE_API_URL=https://yourdomain.com/api
NODE_ENV=production
```

Save and restart:
```bash
docker-compose restart
```

### Enable HSTS

*(Already in Nginx config above)*

This tells browsers to **always use HTTPS** for your domain

### Security Monitoring

```bash
# View logs
docker logs nginx

# Check certificate expiry
certbot certificates

# Monitor SSL rating: https://www.ssllabs.com/
```

---

## 5.11: Custom Domain Features

### Add Subdomain (Optional)

Create subdomains like `api.yourdomain.com`, `admin.yourdomain.com`:

In Namecheap **Advanced DNS**, add:
```
Type:  A
Name:  api
Value: YOUR_SERVER_IP
```

Then in Nginx config, add server block:
```nginx
server_name api.yourdomain.com;
location / {
    proxy_pass http://api;
}
```

### Email Forwarding (Optional)

Namecheap provides free email forwarding:
```
Forward: contact@yourdomain.com
To: your-real@email.com
```

Then people can email you at your domain!

---

## Troubleshooting

### Problem: "Unable to locate certificate"

**Solution:**
```bash
# Check certificate exists
ls -la /etc/letsencrypt/live/yourdomain.com/

# If not, request again
certbot certonly --standalone -d yourdomain.com
```

### Problem: "SSL certificate error"

**Solution:**
1. Check domain name in Nginx config matches your actual domain
2. Check certificate path is correct
3. Restart Nginx: `docker-compose restart nginx`

### Problem: "Nginx fails to start"

**Solution:**
```bash
# Check logs
docker logs nginx

# Test nginx config
docker run --rm -v /opt/telecom-enterprise-platform/nginx:/etc/nginx/conf.d:ro nginx nginx -t
```

### Problem: "Certificate renews but app breaks"

**Solution:**
```bash
# Restart containers after renewal
docker-compose restart nginx
```

### Problem: "Domain points to wrong server"

**Solution:**
1. Check DNS: `nslookup yourdomain.com`
2. Wait 48 hours for full propagation
3. Check A record in registrar (Namecheap)
4. Verify value is YOUR_SERVER_IP

---

## ✅ Step 5 Checklist

Confirm before declaring complete:

- [ ] Domain purchased
- [ ] A records added (@ and www)
- [ ] DNS propagated: `nslookup` shows correct IP
- [ ] HTTP access works: `http://yourdomain.com`
- [ ] SSL certificate installed
- [ ] Nginx container running: `docker ps`
- [ ] HTTPS works: `https://yourdomain.com`
- [ ] Green padlock shows 🔒
- [ ] Can login and use app
- [ ] Auto-renewal setup

---

## 🎉 DEPLOYMENT COMPLETE!

### What You Now Have:

✅ Professional domain: `https://yourdomain.com`
✅ Secure HTTPS with SSL certificate 🔒
✅ Auto-renewing SSL (every 90 days)
✅ App running 24/7 on VPS
✅ MongoDB database in cloud
✅ Proper Docker containerization
✅ Nginx reverse proxy
✅ Security headers configured

### Your App is Ready for Customers! 🚀

---

## Post-Deployment Maintenance

### Daily
- Monitor logs: `docker logs -f server`
- Check uptime

### Weekly
- Check server resources: `docker stats`
- Review MongoDB Atlas

### Monthly
- Backup data
- Check for updates
- Review security

### Yearly
- Renew domain name
- Review SSL certificate
- Update dependencies

---

## Next Steps

### Grow Your App

1. **Add more features** based on user feedback
2. **Monitor performance** with tools like:
   - New Relic
   - DataDog
   - CloudWatch
3. **Scale if needed:**
   - Upgrade VPS to 2GB+ RAM
   - Add load balancing
   - Use CDN for static files
4. **Backup regularly:**
   - MongoDB automated backups
   - Code repository backups

### Share Your App

```
📱 Share: https://yourdomain.com
📧 Email: contact@yourdomain.com
🐦 Tweet: "My app is live! yourdomain.com"
```

---

## Getting Help

### Documentation

- Docker: https://docs.docker.com
- Nginx: https://nginx.org/en/docs
- Certbot: https://certbot.eff.org
- MongoDB: https://docs.mongodb.com

### Support Communities

- Stack Overflow
- Docker Community
- MongoDB Community
- Reddit: r/devops, r/nginx

---

## Final Checklist: Deployment Success

| Item | Status | Date |
|------|--------|------|
| MongoDB Atlas setup | ✅ | |
| Docker tested locally | ✅ | |
| VPS created | ✅ | |
| App deployed to VPS | ✅ | |
| Domain purchased | ✅ | |
| DNS configured | ✅ | |
| SSL certificate installed | ✅ | |
| HTTPS working | ✅ | |
| **DEPLOYMENT COMPLETE** | ✅ | |

---

## Celebrate! 🎉

You've successfully:
- ✅ Built a full-stack application
- ✅ Containerized with Docker
- ✅ Deployed to VPS
- ✅ Configured domain & SSL
- ✅ Made it production-ready

**Your app is now live for the world!**

---

**Congratulations on your deployment!** 🚀

For questions or issues, refer back to the appropriate step guide.

Need to scale up? We can help!
