# MERN Stack Authentication & Dashboard Application

A complete full-stack application built with **React.js**, **Express.js**, **Node.js**, and **MySQL** featuring user authentication and a comprehensive dashboard with CRUD operations.

## 🌟 Features

- ✅ User Registration & Login with JWT Authentication
- ✅ Password Reset with Email Verification
- ✅ Protected Routes & Token Management
- ✅ Dashboard with Statistics
- ✅ Full CRUD Operations for Items
- ✅ Responsive Design with Tailwind CSS
- ✅ SQL Injection Prevention with Parameterized Queries
- ✅ Secure Password Hashing with bcryptjs
- ✅ Global State Management with React Context API
- ✅ Error Handling & Validation
- ✅ Loading States & User Feedback

## 📋 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Relational database
- **mysql2** - MySQL client with Promise support
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **Nodemailer** - Email notifications
- **dotenv** - Environment configuration
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **Vite** - Build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **React Context API** - State management

## 📁 Project Structure

```
mern-stack-project/
├── backend/
│   ├── config/
│   │   └── db.js                    # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js        # Authentication logic
│   │   └── itemController.js        # CRUD operations
│   ├── middleware/
│   │   ├── auth.js                  # JWT verification
│   │   └── errorHandler.js          # Error handling
│   ├── routes/
│   │   ├── authRoutes.js            # Auth endpoints
│   │   └── itemRoutes.js            # Item endpoints
│   ├── .env.example                 # Environment template
│   ├── .gitignore
│   ├── database.sql                 # Database schema
│   ├── package.json
│   └── server.js                    # Entry point
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── axios.js             # Axios configuration
    │   │   ├── authApi.js           # Auth API calls
    │   │   └── itemApi.js           # Item API calls
    │   ├── context/
    │   │   ├── AuthContext.jsx       # Auth context
    │   │   └── useAuth.js           # Custom hook
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── ForgotPassword.jsx
    │   │   ├── ResetPassword.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   └── PublicRoute.jsx
    │   ├── App.jsx                  # Main app component
    │   ├── main.jsx                 # Entry point
    │   └── index.css                # Tailwind styles
    ├── index.html
    ├── .env.example
    ├── .gitignore
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+) installed
- MySQL Server installed and running
- Git installed

### 1. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Create database and tables
source backend/database.sql
```

Or use MySQL Workbench/phpMyAdmin to import the SQL file.

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Configure .env with your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=mern_auth_db
# JWT_SECRET=your_secret_key

# Start backend server
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Configure .env
# VITE_API_URL=http://localhost:5000/api

# Start frontend dev server
npm run dev
```

Frontend runs on `http://localhost:5173`

## 📚 API Endpoints

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Body: { name, email, phone, password, confirmPassword }
Response: { token, user }
```

#### Login User
```
POST /api/auth/login
Body: { email, password }
Response: { token, user }
```

#### Get Current User
```
GET /api/auth/me
Headers: Authorization: Bearer {token}
Response: { user }
```

#### Forgot Password
```
POST /api/auth/forgot-password
Body: { email }
Response: { message }
```

#### Reset Password
```
POST /api/auth/reset-password
Body: { token, password, confirmPassword }
Response: { message }
```

### Item Endpoints (Protected)

#### Get All Items
```
GET /api/items
Headers: Authorization: Bearer {token}
Response: { items }
```

#### Get Single Item
```
GET /api/items/:id
Headers: Authorization: Bearer {token}
Response: { item }
```

#### Create Item
```
POST /api/items
Headers: Authorization: Bearer {token}
Body: { title, description, status }
Response: { item }
```

#### Update Item
```
PUT /api/items/:id
Headers: Authorization: Bearer {token}
Body: { title, description, status }
Response: { item }
```

#### Delete Item
```
DELETE /api/items/:id
Headers: Authorization: Bearer {token}
Response: { message }
```

#### Get Statistics
```
GET /api/items/stats
Headers: Authorization: Bearer {token}
Response: { stats: { total, active, pending, completed } }
```

## 🔐 Security Features

✅ **Password Hashing** - bcryptjs with salt rounds
✅ **JWT Authentication** - Token-based authentication
✅ **Parameterized Queries** - SQL injection prevention
✅ **CORS** - Cross-origin protection
✅ **Environment Variables** - Sensitive data protection
✅ **Token Expiry** - Automatic token expiration
✅ **Protected Routes** - Frontend route protection
✅ **Error Handling** - Safe error messages

## 📦 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  reset_token VARCHAR(255) DEFAULT NULL,
  reset_token_expiry DATETIME DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Items Table
```sql
CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('active', 'pending', 'completed') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## 🎨 UI/UX Features

- **Responsive Design** - Works on mobile, tablet, and desktop
- **Loading States** - Visual feedback during API calls
- **Error Alerts** - Red alert boxes for errors
- **Success Messages** - Green alert boxes for confirmations
- **Form Validation** - Client-side validation
- **Smooth Transitions** - CSS transitions and hover effects
- **Statistics Dashboard** - Visual data representation
- **Delete Confirmation** - Modal confirmation before deletion
- **Navigation Bar** - User info and logout button

## 🔄 Workflow

1. **User Registers** → Password hashed → User created in DB
2. **User Logs In** → Credentials verified → JWT token generated
3. **User Accesses Dashboard** → Token validated → Protected route accessed
4. **CRUD Operations** → User can create, read, update, delete items
5. **User Logs Out** → Token cleared → Redirected to login

## 🧪 Testing the Application

### Test User Credentials (After running database.sql)
```
Email: john@example.com
Password: password123 (hash available in database.sql)
```

### Test Workflow
1. Navigate to http://localhost:5173
2. Register new user or login with test credentials
3. View dashboard with statistics
4. Create a new item
5. Edit item details
6. Update item status
7. Delete item with confirmation
8. Logout and verify redirect to login page

## 📝 Sample Data

The database.sql file includes sample data:
- 2 test users with pre-hashed passwords
- 6 sample items with different statuses
- Ready to test CRUD operations

## 🚨 Common Issues & Solutions

### Database Connection Error
- Verify MySQL is running
- Check DB credentials in .env
- Ensure database name is correct

### Token Expiry Issues
- Clear localStorage and refresh page
- Automatically logged out on 401 error
- Reset token valid for 1 hour

### CORS Errors
- Verify backend is running on port 5000
- Check VITE_API_URL in frontend .env
- Ensure CORS middleware is enabled

## 📄 Environment Variables

### Backend (.env)
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mern_auth_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🛠️ Available Scripts

### Backend
```bash
npm run dev      # Start with nodemon (hot reload)
npm start        # Start without nodemon
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📖 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Tailwind CSS](https://tailwindcss.com/)
- [JWT Documentation](https://jwt.io/)

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Built as a comprehensive MERN stack project demonstrating full-stack development practices.

---

**Happy Coding! 🚀**
