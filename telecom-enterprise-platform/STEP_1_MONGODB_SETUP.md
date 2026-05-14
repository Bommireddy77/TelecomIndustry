# ✅ MongoDB Atlas Setup Checklist

Complete these steps in order. Estimated time: **15 minutes**

---

## Step 1.1: Create MongoDB Account ✓

**Complete these on MongoDB website:**

- [ ] Go to https://www.mongodb.com/cloud/atlas
- [ ] Click "Try Free" or "Register"
- [ ] Enter email, password, accept terms
- [ ] Verify email
- [ ] Login to MongoDB Atlas

**🎯 Expected result:** You're logged into MongoDB Atlas dashboard

---

## Step 1.2: Create Cluster ✓

**In MongoDB Atlas Dashboard:**

- [ ] Click "Create Deployment" (or "Create" → "Cluster")
- [ ] Choose **Free (M0)** tier ← **IMPORTANT**
- [ ] Cloud Provider: **AWS**
- [ ] Region: *Choose closest to your location*
  - For India: `ap-south-1` (Mumbai)
  - For US: `us-east-1` (N. Virginia)
  - For Europe: `eu-west-1` (Ireland)
- [ ] Click "Create"
- [ ] ⏳ **WAIT 2-3 minutes** for cluster to initialize

**🎯 Expected result:** Cluster shows status "Available" (green checkmark)

---

## Step 1.3: Create Database User ✓

**Still in MongoDB Atlas:**

- [ ] Click on your Cluster name
- [ ] Go to **Security** tab (left sidebar)
- [ ] Click **"Database Access"**
- [ ] Click **"Add New Database User"**

**Fill in:**
```
Username:     telecom_user
Password:     YourStrongPassword123!  ← Copy this!
Role:         Built-in Role
Select Role:  Atlas admin
```

- [ ] Click **"Add User"**

**🎯 Expected result:** User "telecom_user" appears in the Database Access list

---

## Step 1.4: Allow Network Access ✓

**Still in Security tab:**

- [ ] Click **"Network Access"** (left sidebar)
- [ ] Click **"Add IP Address"**
- [ ] Choose **"Allow Access from Anywhere"** button
- [ ] Click **"Confirm"**

**🎯 Expected result:** Shows "0.0.0.0/0" is allowed

---

## Step 1.5: Get Connection String ✓

**Go back to Clusters:**

- [ ] Click on your cluster card
- [ ] Click **"Connect"** button
- [ ] Click **"Drivers"** (3rd option)
- [ ] Choose **"Node.js"** from dropdown
- [ ] **Copy** the connection string

**The string looks like this:**
```
mongodb+srv://telecom_user:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Edit it to add database name:**
```
mongodb+srv://telecom_user:PASSWORD@cluster0.xxxxx.mongodb.net/telecom?retryWrites=true&w=majority
                                                                 ↑
                                                         ADD THIS: /telecom
```

**Replace PASSWORD with your actual password**

**🎯 Expected result:** You have a valid connection string

---

## Step 1.6: Create `.env` File Locally ✓

**On your computer:**

Open your project root: `e:\AI2\telecom-enterprise-platform\`

Create a new file called `.env` (use Notepad or VS Code)

**Copy this content:**
```
# MongoDB Connection
MONGODB_URI=mongodb+srv://telecom_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/telecom?retryWrites=true&w=majority

# Server Configuration
NODE_ENV=development
PORT=5000
JWT_SECRET=your-random-secret-key-make-it-long-and-random-12345678

# Client Configuration
VITE_API_URL=http://localhost:5000/api
```

**Replace:**
- `YOUR_PASSWORD` with your actual MongoDB password
- `cluster0.xxxxx` with your actual cluster name

**Save the file as `.env`** (no extension like .txt!)

**🎯 Expected result:** `.env` file exists in project root

---

## Step 1.7: Verify Setup ✓

**To verify everything works:**

1. Go to MongoDB Atlas
2. Click your cluster
3. Go to **Collections** tab
4. Click **"Create Database"**
5. Database Name: `telecom`
6. Collection Name: `test`
7. Click **"Create"**

**🎯 Expected result:** Collection appears

---

## ✨ Congratulations! Step 1 Complete!

You now have:
✅ MongoDB Atlas account
✅ Free cluster running
✅ Database user created
✅ Connection string ready
✅ `.env` file configured

---

## 🚀 Next Steps

When ready, we'll do:

**Step 2:** Install & test Docker locally (20 min)
**Step 3:** Create VPS account (10 min)
**Step 4:** Deploy to VPS (30 min)
**Step 5:** Setup domain & SSL (20 min)

---

## 🆘 Troubleshooting

**"Cluster won't initialize"**
- It takes 2-3 minutes. Refresh the page in a minute.

**"Connection denied"**
- Check that "0.0.0.0/0" is in Network Access
- Verify password in connection string

**"Authentication failed"**
- Copy the full connection string again carefully
- Make sure password doesn't have special characters that need escaping

---

## 📋 Checklist Summary

Before moving to Step 2, confirm:

- [ ] MongoDB account created
- [ ] Cluster is "Available"
- [ ] Database user "telecom_user" created
- [ ] Network access allows "0.0.0.0/0"
- [ ] Connection string copied
- [ ] `.env` file created locally
- [ ] `.env` contains your MongoDB URI

**Once all checked ✓ → Ready for Step 2!**

---

*Questions? Let me know at which step you get stuck.*
