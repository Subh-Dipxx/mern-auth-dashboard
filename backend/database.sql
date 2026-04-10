-- Create Database
CREATE DATABASE IF NOT EXISTS mern_auth_db;
USE mern_auth_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  reset_token VARCHAR(255) DEFAULT NULL,
  reset_token_expiry DATETIME DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_reset_token (reset_token)
);

-- Items Table
CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('active', 'pending', 'completed') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status)
);

-- Sample Data (Optional)
INSERT INTO users (name, email, phone, password) VALUES 
('John Doe', 'john@example.com', '1234567890', '$2a$10$YIjlrHm8vJpTkBY1dBXiJeZzWqBkN0xnK3c8mzq3O0F5I1B5H5LYW'),
('Jane Smith', 'jane@example.com', '0987654321', '$2a$10$YIjlrHm8vJpTkBY1dBXiJeZzWqBkN0xnK3c8mzq3O0F5I1B5H5LYW');

INSERT INTO items (user_id, title, description, status) VALUES 
(1, 'Complete Project Documentation', 'Write comprehensive documentation for the MERN project', 'completed'),
(1, 'Setup Database', 'Configure MySQL database and create tables', 'completed'),
(1, 'Build API Endpoints', 'Create all required API endpoints', 'active'),
(1, 'Frontend Development', 'Build React components and pages', 'pending'),
(2, 'Learn React', 'Study React fundamentals and hooks', 'active'),
(2, 'Practice CRUD', 'Build CRUD application with React', 'pending');
