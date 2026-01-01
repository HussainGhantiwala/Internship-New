# Quick Start Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)
- **npm** or **yarn** package manager

## Installation Steps

### 1. Install Dependencies

From the root directory, run:

```bash
npm run install:all
```

This will install dependencies for:
- Root project (concurrently for running both servers)
- Frontend (Next.js application)
- Backend (Express API server)

### 2. Set Up Environment Variables

#### Backend Environment Variables

Create a file `backend/.env` (copy from `backend/env.example`):

```bash
cd backend
cp env.example .env
```

Edit `backend/.env` and update the values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/internship_db
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
NODE_ENV=development
```

**Important Notes:**
- If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string
- Change `JWT_SECRET` to a strong, random string (at least 32 characters)
- For production, use a secure secret management system

#### Frontend Environment Variables

Create a file `frontend/.env.local` (copy from `frontend/.env.local.example`):

```bash
cd frontend
cp .env.local.example .env.local
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

#### Option A: Local MongoDB

If you have MongoDB installed locally, start it:

**Windows:**
```bash
# MongoDB should start automatically as a service
# Or start manually:
mongod
```

**macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in `backend/.env` with your Atlas connection string

### 4. Run the Application

From the root directory, run:

```bash
npm run dev
```

This will start both servers:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### 5. Access the Application

1. Open your browser and navigate to: http://localhost:3000
2. You'll be redirected to the login page
3. Click "Create a new account" to register
4. After registration, you'll be automatically logged in and redirected to the dashboard

## Testing the API

### Using Postman

1. Import the `postman_collection.json` file into Postman
2. Set the `baseUrl` variable to `http://localhost:5000/api`
3. Run the "Register" or "Login" request to get a token
4. The token will be automatically saved to the `token` variable
5. All protected routes will use this token automatically

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Get Tasks (with token):**
```bash
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Project Structure

```
.
├── frontend/                 # Next.js frontend application
│   ├── app/                 # Next.js app directory
│   │   ├── dashboard/       # Dashboard page
│   │   ├── login/          # Login page
│   │   ├── register/       # Register page
│   │   └── layout.js       # Root layout
│   ├── components/          # React components
│   ├── lib/                 # Utility functions
│   └── package.json
├── backend/                 # Express API server
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── utils/              # Utility functions
│   ├── server.js           # Server entry point
│   └── package.json
├── README.md               # Main documentation
├── API_DOCUMENTATION.md    # API endpoint documentation
├── SCALABILITY_NOTES.md   # Production scaling guide
├── postman_collection.json # Postman collection
└── package.json            # Root package.json
```

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoServerError: connect ECONNREFUSED"**

- Ensure MongoDB is running
- Check if the `MONGODB_URI` in `backend/.env` is correct
- For local MongoDB, verify it's running on port 27017

### Port Already in Use

**Error: "Port 5000 is already in use"**

- Change the `PORT` in `backend/.env` to a different port (e.g., 5001)
- Update `NEXT_PUBLIC_API_URL` in `frontend/.env.local` accordingly

### Frontend Can't Connect to Backend

- Ensure the backend is running on the correct port
- Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`
- Verify CORS is enabled in the backend (already configured)

### JWT Token Issues

- Ensure `JWT_SECRET` in `backend/.env` is set
- Clear browser cookies and re-login
- Check token expiration (default: 7 days)

## Next Steps

1. **Explore the Dashboard**: Create, edit, and delete tasks
2. **Update Your Profile**: Add bio, phone, and location
3. **Test API Endpoints**: Use Postman collection to test all endpoints
4. **Review Documentation**: Read `API_DOCUMENTATION.md` and `SCALABILITY_NOTES.md`

## Development Commands

```bash
# Install all dependencies
npm run install:all

# Run both frontend and backend
npm run dev

# Run only frontend
npm run dev:frontend

# Run only backend
npm run dev:backend

# Build frontend for production
npm run build
```

## Production Deployment

See `SCALABILITY_NOTES.md` for detailed production deployment guidelines.

---

**Happy Coding! 🚀**


