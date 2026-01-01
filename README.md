# Frontend Developer Intern Assignment

A scalable web application with authentication and dashboard, built with Next.js frontend and Node.js/Express backend.

## 🚀 Features

- ✅ **Frontend**: Next.js with TailwindCSS, responsive design
- ✅ **Backend**: Node.js/Express with MongoDB
- ✅ **Authentication**: JWT-based auth with password hashing
- ✅ **Dashboard**: User profile management and CRUD operations on tasks
- ✅ **Security**: Password hashing (bcrypt), JWT middleware, input validation
- ✅ **Scalability**: Modular code structure, error handling

## 📁 Project Structure

```
.
├── frontend/          # Next.js application
├── backend/           # Express API server
├── README.md
└── package.json
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

2. **Set up environment variables:**

   Create `backend/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/internship_db
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```

   Create `frontend/.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

3. **Start MongoDB:**
   - If using local MongoDB, ensure it's running
   - If using MongoDB Atlas, update `MONGODB_URI` in `backend/.env`

4. **Run the application:**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📚 API Documentation

See `API_DOCUMENTATION.md` for detailed API endpoints and Postman collection.

## 🔐 Authentication Flow

1. **Register**: POST `/api/auth/register`
2. **Login**: POST `/api/auth/login`
3. **Protected Routes**: Include JWT token in `Authorization: Bearer <token>` header

## 📝 Sample Entity: Tasks

The application includes CRUD operations for tasks:
- Create, Read, Update, Delete tasks
- Search and filter functionality
- User-specific tasks

## 🏗️ Scalability Considerations

See `SCALABILITY_NOTES.md` for detailed notes on how to scale this application for production.

## 🧪 Testing

- Use the provided Postman collection to test API endpoints
- Frontend includes form validation and error handling

## 📧 Submission

This project includes:
- ✅ Complete frontend and backend code
- ✅ Functional authentication system
- ✅ Dashboard with CRUD operations
- ✅ API documentation
- ✅ Scalability notes

---

**Built for Frontend Developer Intern Assignment**


