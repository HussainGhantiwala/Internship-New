# Environment Setup

## Quick Setup

You need to create a `.env` file in the `backend` directory.

### Step 1: Create the .env file

**Windows PowerShell:**
```powershell
cd backend
Copy-Item env.example .env
```

**macOS/Linux:**
```bash
cd backend
cp env.example .env
```

### Step 2: Edit the .env file

Open `backend/.env` and update the values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/internship_db
JWT_SECRET=change-this-to-a-random-secret-key-at-least-32-characters-long
NODE_ENV=development
```

**Important:**
- If using **MongoDB Atlas** (cloud), replace `MONGODB_URI` with your Atlas connection string
- Change `JWT_SECRET` to a strong random string (at least 32 characters)
  - You can generate one: https://randomkeygen.com/
  - Or use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

### Step 3: For MongoDB Atlas users

If you're using MongoDB Atlas, your `MONGODB_URI` should look like:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/internship_db?retryWrites=true&w=majority
```

Replace:
- `username` with your MongoDB Atlas username
- `password` with your MongoDB Atlas password
- `cluster0.xxxxx` with your actual cluster address

---

## Frontend Environment

Also create `frontend/.env.local`:

**Windows PowerShell:**
```powershell
cd frontend
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
```

**macOS/Linux:**
```bash
cd frontend
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
```

Or manually create the file with:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Verify Setup

After creating the `.env` files:

1. Make sure MongoDB is running (see `MONGODB_SETUP.md`)
2. Start the backend: `cd backend && npm run dev`
3. You should see: `✅ Connected to MongoDB`

If you still see connection errors, check `MONGODB_SETUP.md` for troubleshooting.

