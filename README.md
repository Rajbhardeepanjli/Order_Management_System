# 🛒 Order Management System

A full-stack web application that allows customers to place product orders and enables administrators to manage them securely via a protected dashboard.

---

## 🚀 Live Routes

- 🧾 Order Form: [http://localhost:3000/order](http://localhost:3000/order)
- 🔐 Admin Login: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- 📊 Admin Dashboard: [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard)

---

## 🌟 Features

### 🛍 Customer
- Fill out a form to place product orders
- Fields:
  - Customer Name (3–30 characters)
  - Email (valid format)
  - Contact Number (10 digits)
  - Shipping Address (max 100 characters)
  - Product Name (3–50 characters)
  - Quantity (1–100)
  - Product Image Upload (.jpg/.png, max 2MB)
- Form validation with success message

### 🛠 Admin
- JWT authentication for secure access
- View all orders in a table
- Filter orders by date or product name
- Edit quantity of an order
- Delete an order
- Real-time updates (via polling or WebSockets)

---

## 🧰 Tech Stack

### Frontend
- Next.js 14 (App Router)
- Tailwind CSS
- Redux Toolkit
- Axios

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- Multer for file uploads
- JWT for authentication
- MVC project structure

---

## 📁 Project Structure

/client # Frontend (Next.js)
/server # Backend (Express.js)
├── controllers # Business logic
├── routes # API endpoints
├── models # Mongoose schemas
├── middlewares # Auth & error handling
├── config # Database connection
├── uploads # Uploaded product images

Email: admin@example.com

Password: admin123

> These can be modified in the database or seed script.

---

## ⚙️ Installation Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/order-management-system.git
cd order-management-system
2. Setup Backend
bash
Copy code
cd server
npm install
Create a .env file in /server:

env
Copy code
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_secret_key
Start the backend server:

bash
Copy code
npm run dev
3. Setup Frontend
bash
Copy code
cd ../client
npm install
npm run dev
Frontend will run on: http://localhost:3000

📡 API Endpoints
Method	Endpoint	Description
POST	/api/orders	Create a new order
GET	/api/orders	Get all orders
GET	/api/orders/:id	Get a specific order
PUT	/api/orders/:id	Update order quantity
DELETE	/api/orders/:id	Delete an order
POST	/api/admin/login	Admin login

📋 Validation Summary
Field	Rule
Name	3–30 characters
Email	Must be a valid email
Contact	Exactly 10 digits
Address	Max 100 characters
Product Name	3–50 characters
Quantity	1–100
Product Image	.jpg/.png, Max 2MB

🧪 Testing
Use Postman or browser to test API routes

Optional: Provide a Postman collection for API testing