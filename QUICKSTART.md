# MERN Stack Authentication & Dashboard

[C] Complete full-stack application with user authentication and dashboard CRUD operations.

## Quick Start

### 1. Database Setup
```bash
mysql -u root -p < backend/database.sql
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```
Backend runs on http://localhost:5000

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on http://localhost:5173

## Test Credentials
```
Email: john@example.com
Password: password123
```

## Features
✅ JWT Authentication  
✅ Password Reset  
✅ Dashboard with Stats  
✅ Full CRUD Operations  
✅ Responsive Design  
✅ SQL Injection Prevention  
✅ Protected Routes  

## Project Structure
- `backend/` - Express.js + MySQL
- `frontend/` - React.js + Tailwind CSS
- `README.md` - Full documentation
- `database.sql` - Database schema

## API Endpoints
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Current user
- `GET/POST/PUT/DELETE /api/items` - CRUD

See README.md for complete documentation.
