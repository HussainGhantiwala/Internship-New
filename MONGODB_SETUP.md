# MongoDB Setup Guide

## Quick Fix for Connection Error

If you're seeing the error: `MongoServerSelectionError: connect ECONNREFUSED`, MongoDB is not running or not accessible.

## Option 1: Use MongoDB Atlas (Recommended - Easiest)

MongoDB Atlas is a free cloud database service. This is the easiest option:

### Steps:

1. **Create a free account** at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)

2. **Create a new cluster** (choose the FREE tier)

3. **Create a database user:**
   - Go to "Database Access" → "Add New Database User"
   - Choose "Password" authentication
   - Create username and password (save these!)

4. **Whitelist your IP:**
   - Go to "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add your IP

5. **Get your connection string:**
   - Go to "Database" → "Connect" → "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)

6. **Update your `.env` file:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/internship_db?retryWrites=true&w=majority
   ```
   Replace `username`, `password`, and `cluster0.xxxxx` with your actual values.

7. **Restart your backend server**

---

## Option 2: Install MongoDB Locally

### Windows

1. **Download MongoDB:**
   - Visit: https://www.mongodb.com/try/download/community
   - Select Windows, MSI package
   - Download and run the installer

2. **Install MongoDB:**
   - Choose "Complete" installation
   - Install as a Windows Service (recommended)
   - Install MongoDB Compass (GUI tool) - optional but helpful

3. **Verify MongoDB is running:**
   - Open Services (Win + R, type `services.msc`)
   - Look for "MongoDB" service
   - It should be "Running"

4. **If not running, start it:**
   ```powershell
   # In PowerShell (as Administrator)
   net start MongoDB
   ```

5. **Test connection:**
   ```powershell
   mongosh
   ```
   If this works, MongoDB is running!

### macOS

1. **Install using Homebrew:**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community
   ```

2. **Start MongoDB:**
   ```bash
   brew services start mongodb-community
   ```

3. **Verify it's running:**
   ```bash
   brew services list
   ```

### Linux (Ubuntu/Debian)

1. **Import MongoDB public GPG key:**
   ```bash
   curl -fsSL https://pgp.mongodb.com/server-7.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor
   ```

2. **Add MongoDB repository:**
   ```bash
   echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
   ```

3. **Install MongoDB:**
   ```bash
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   ```

4. **Start MongoDB:**
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

5. **Verify it's running:**
   ```bash
   sudo systemctl status mongod
   ```

---

## Verify Your Setup

### Check if MongoDB is accessible:

**Windows PowerShell:**
```powershell
mongosh
```

**macOS/Linux:**
```bash
mongosh
```

If you see the MongoDB shell prompt, you're good to go!

### Test from Node.js:

Create a test file `test-mongo.js`:
```javascript
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/internship_db')
  .then(() => {
    console.log('✅ MongoDB connection successful!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  });
```

Run it:
```bash
node test-mongo.js
```

---

## Common Issues

### Issue: "MongoDB service won't start"

**Windows:**
- Check if port 27017 is already in use
- Run PowerShell as Administrator
- Check MongoDB logs: `C:\Program Files\MongoDB\Server\7.0\log\mongod.log`

**macOS/Linux:**
- Check if MongoDB is already running: `ps aux | grep mongod`
- Check logs: `/var/log/mongodb/mongod.log`

### Issue: "Permission denied"

**Linux:**
```bash
sudo chown -R mongodb:mongodb /var/lib/mongodb
sudo chown -R mongodb:mongodb /var/log/mongodb
```

### Issue: "Port 27017 already in use"

Find and kill the process:
```bash
# Windows
netstat -ano | findstr :27017
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:27017 | xargs kill
```

---

## Recommended: Use MongoDB Atlas

For this assignment, **MongoDB Atlas is recommended** because:
- ✅ No installation required
- ✅ Free tier available
- ✅ Works immediately
- ✅ No local setup needed
- ✅ Can access from anywhere

Just sign up, create a cluster, get the connection string, and update your `.env` file!

---

## Next Steps

Once MongoDB is running:

1. Make sure your `backend/.env` file has the correct `MONGODB_URI`
2. Restart your backend server: `npm run dev` (from backend directory)
3. You should see: `✅ Connected to MongoDB`
4. Then start your frontend: `npm run dev` (from frontend directory)

Happy coding! 🚀

