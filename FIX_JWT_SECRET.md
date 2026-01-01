# Fix JWT Secret Error

## The Problem

You're seeing this error:
```
Error: secretOrPrivateKey must have a value
```

This means the `JWT_SECRET` environment variable is not set in your `.env` file.

## Quick Fix

### Step 1: Create/Update backend/.env file

Create a file named `.env` in the `backend` directory with this content:

```env
PORT=5000
MONGODB_URI=mongodb+srv://hussainghantiwala8_db_user:p00mxe011MSGcOze@cluster0.7gabdcw.mongodb.net/internship_db?retryWrites=true&w=majority
JWT_SECRET=7cb63b3e4265a6114402ba25e086d51f50f1f47bdcdbccd7e41f7173eec8116e
NODE_ENV=development
```

**Or use PowerShell to create it:**

```powershell
cd backend
@"
PORT=5000
MONGODB_URI=mongodb+srv://hussainghantiwala8_db_user:p00mxe011MSGcOze@cluster0.7gabdcw.mongodb.net/internship_db?retryWrites=true&w=majority
JWT_SECRET=7cb63b3e4265a6114402ba25e086d51f50f1f47bdcdbccd7e41f7173eec8116e
NODE_ENV=development
"@ | Out-File -FilePath .env -Encoding utf8
```

### Step 2: Restart the backend server

Stop the server (Ctrl+C) and restart it:

```powershell
cd backend
npm run dev
```

You should now see:
- ✅ Connected to MongoDB
- 🚀 Server running on port 5000

## Generate Your Own Secret (Optional)

If you want to generate a new secret:

```powershell
cd backend
node generate-secret.js
```

Then copy the generated secret to your `.env` file.

## Verify It's Working

After setting up the `.env` file:
1. Try registering a new user
2. Try logging in
3. Both should work without the JWT secret error

---

**Note:** The `.env` file should NOT be committed to git (it's already in `.gitignore`).

