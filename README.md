# Inventory Management System

A full-stack inventory management application with role-based access control built with Angular, Node.js, Express, and MongoDB. Features comprehensive product and supplier management with real-time dashboard analytics.

## 🌟 Project Overview

This inventory management system enables businesses to efficiently track products, manage suppliers, and monitor stock levels. It features a modern Angular frontend with a RESTful Node.js/Express backend and MongoDB database.

### Key Capabilities

- 📦 **Product Management** - Full CRUD operations with stock tracking
- 🏢 **Supplier Management** - Maintain supplier database with contact information
- 📊 **Real-time Dashboard** - Live statistics and analytics
- 🔐 **Secure Authentication** - JWT-based auth with role-based access control
- 👤 **User Profile Management** - Update credentials including username, email, and password
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [User Roles & Permissions](#user-roles--permissions)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Screenshots](#screenshots)
- [Deployment](#deployment)

## ✨ Features

### Authentication & Authorization

- 🔐 JWT-based authentication with secure token management
- 👥 Role-Based Access Control (Admin & User roles)
- 🛡️ Protected routes with Angular guards
- 🔄 Password hashing with bcrypt
- 👤 User profile updates with password change functionality

### Product Management

- 📦 Complete CRUD operations for products
- 🔍 Search and pagination functionality
- 📊 Stock level tracking and alerts
- 💰 Price management
- 🏢 Supplier assignment and relationship tracking
- ✅ SKU (Stock Keeping Unit) validation

### Supplier Management

- 🏢 Full supplier database with contact information
- 📝 Create, read, update, and delete suppliers
- 📧 Email and phone validation
- 🔗 Product-supplier relationship management

### Dashboard Analytics

- 📊 Real-time statistics display
- 📈 Total products count
- 🏢 Total suppliers count
- 💵 Total inventory value calculation
- ⚠️ Low stock alerts (products below 20 units)
- 🎯 Quick action buttons for common tasks

### User Experience

- 🎨 Modern UI with Tailwind CSS
- ⚡ Loading states with animated spinners
- 🔔 Success/error notifications
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎯 Empty state handling
- 🔄 Real-time data updates

- 🎨 Modern UI with Tailwind CSS
- ⚡ Real-time loading states with spinners
- 🔔 Success/error notifications
- 📱 Fully responsive design
- 🎯 Empty state handling
- 🔍 HTTP request logging with Morgan

## 🛠️ Tech Stack

### Frontend

- **Framework**: Angular 20.3.0 (Standalone Components)
- **Language**: TypeScript 5.7.3
- **Styling**: Tailwind CSS v3.4.17
- **HTTP Client**: Angular HttpClient with interceptors
- **State Management**: RxJS with BehaviorSubject
- **Routing**: Angular Router with guards
- **Forms**: Reactive Forms with validation

### Backend

- **Runtime**: Node.js
- **Framework**: Express.js 4.21.2
- **Database**: MongoDB with Mongoose 8.9.4
- **Authentication**: JWT (jsonwebtoken 9.0.2)
- **Password Hashing**: bcryptjs 2.4.3
- **CORS**: cors 2.8.5
- **Environment**: dotenv 16.4.7

### Development Tools

- **Version Control**: Git & GitHub
- **API Testing**: Thunder Client / Postman
- **Database GUI**: MongoDB Compass

### Deployment (Ready)

- **Frontend**: Vercel / Netlify
- **Backend**: Render / Railway
- **Database**: MongoDB Atlas

## 📦 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)
- Git

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/stepskeita/web-2-finals-project.git
cd inventory-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/inventory-app?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=30d
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

The API URL is already configured in `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: "http://localhost:5000/api",
};
```

## 🔐 Environment Variables

### Backend (.env)

| Variable   | Description                          | Required | Default |
| ---------- | ------------------------------------ | -------- | ------- |
| PORT       | Server port                          | Yes      | 5000    |
| MONGO_URI  | MongoDB connection string            | Yes      | -       |
| JWT_SECRET | Secret key for JWT token generation  | Yes      | -       |
| JWT_EXPIRE | JWT token expiration time            | No       | 30d     |
| NODE_ENV   | Environment (development/production) | No       | dev     |

### Frontend (environment.ts / environment.prod.ts)

| Variable   | Description          |
| ---------- | -------------------- |
| production | Production mode flag |
| apiUrl     | Backend API base URL |

## 🏃 Running the Application

### Development Mode

**Backend (Terminal 1):**

```bash
cd backend
npm run dev
# or
node server.js
```

**Frontend (Terminal 2):**

```bash
cd frontend
npm start
# or
ng serve
```

Access the application at `http://localhost:4200`

### Production Build

**Frontend:**

```bash
cd frontend
npm run build
```

The build artifacts will be stored in `dist/frontend/browser/`

## 📁 Project Structure

```
inventory-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                    # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js        # Authentication & profile
│   │   │   ├── productController.js     # Product CRUD operations
│   │   │   └── supplierController.js    # Supplier CRUD operations
│   │   ├── middleware/
│   │   │   └── authMiddleware.js        # JWT & role authorization
│   │   ├── models/
│   │   │   ├── User.js                  # User schema with roles
│   │   │   ├── Product.js               # Product schema
│   │   │   └── Supplier.js              # Supplier schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js            # Auth & profile routes
│   │   │   ├── productRoutes.js         # Product API routes
│   │   │   └── supplierRoutes.js        # Supplier API routes
│   │   └── services/
│   │       ├── authService.js           # Auth business logic
│   │       ├── productService.js        # Product business logic
│   │       └── supplierService.js       # Supplier business logic
│   ├── .env                             # Environment variables
│   ├── server.js                        # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── dashboard/           # Dashboard with statistics
│   │   │   │   ├── login/               # Login form
│   │   │   │   ├── register/            # Registration with role
│   │   │   │   ├── profile/             # User profile management
│   │   │   │   ├── layout/              # App layout with sidebar
│   │   │   │   ├── product-list/        # Product listing & search
│   │   │   │   ├── product-form/        # Create/Edit product
│   │   │   │   ├── supplier-list/       # Supplier listing
│   │   │   │   └── supplier-form/       # Create/Edit supplier
│   │   │   ├── guards/
│   │   │   │   ├── auth.guard.ts        # Authentication guard
│   │   │   │   └── admin.guard.ts       # Admin role guard
│   │   │   ├── interceptors/
│   │   │   │   └── token.interceptor.ts # JWT token injection
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts      # Auth API calls
│   │   │   │   ├── product.service.ts   # Product API calls
│   │   │   │   └── supplier.service.ts  # Supplier API calls
│   │   │   ├── app.component.ts         # Root component
│   │   │   ├── app.config.ts            # App configuration
│   │   │   └── app.routes.ts            # Route definitions
│   │   ├── environments/
│   │   │   ├── environment.ts           # Development config
│   │   │   └── environment.prod.ts      # Production config
│   │   └── index.html
│   ├── tailwind.config.js               # Tailwind CSS config
│   ├── angular.json                     # Angular CLI config
│   └── package.json
│
└── README.md
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── articles/
    │   │   │   ├── components/
    │   │   │   │   ├── article-list/
    │   │   │   │   ├── article-create/
    │   │   │   │   └── article-edit/
    │   │   │   └── services/
    │   │   │       └── article.service.ts
    │   │   ├── auth/
    │   │   │   ├── components/
    │   │   │   │   ├── login/
    │   │   │   │   └── register/
    │   │   │   └── services/
    │   │   │       └── auth.service.ts
    │   │   ├── core/
    │   │   │   ├── components/
    │   │   │   │   ├── navbar/
    │   │   │   │   └── unauthorized/
    │   │   │   ├── guards/
    │   │   │   │   ├── auth.guard.ts
    │   │   │   │   ├── permission.guard.ts
    │   │   │   │   └── super-admin.guard.ts
    │   │   │   ├── interceptors/
    │   │   │   │   ├── auth.interceptor.ts
    │   │   │   │   └── error.interceptor.ts
    │   │   │   └── models/
    │   │   ├── permissions/
    │   │   │   └── components/
    │   │   │       └── permission-list/
    │   │   └── roles/
    │   │       └── components/
    │   │           ├── role-list/
    │   │           └── access-matrix/
    │   ├── environments/
    │   │   ├── environment.ts
    │   │   └── environment.prod.ts
    │   └── styles.css
    ├── angular.json
    ├── package.json
    ├── tailwind.config.js
    ├── tsconfig.json
    └── vercel.json
```

## 👥 User Roles & Permissions

### Role Hierarchy

| Role      | Permissions                               | Description                           |
| --------- | ----------------------------------------- | ------------------------------------- |
| **Admin** | Full CRUD on products, suppliers, users   | Complete system access and management |
| **User**  | View products, view suppliers (read-only) | Limited access for viewing inventory  |

### Permission Breakdown

**Admin Capabilities:**

- ✅ Create, edit, and delete products
- ✅ Create, edit, and delete suppliers
- ✅ View dashboard with full analytics
- ✅ Manage inventory levels
- ✅ Update own profile

**User Capabilities:**

- ✅ View products list with search and pagination
- ✅ View suppliers list
- ✅ View dashboard statistics (read-only)
- ✅ Update own profile
- ❌ Cannot create, edit, or delete products/suppliers

### Test Users

You can register new users and assign them roles (Admin or User) during registration.

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/register        # Register new user with role selection
POST   /api/auth/login           # Login user and receive JWT token
PUT    /api/auth/profile         # Update user profile (Protected)
```

### Products

```
GET    /api/products             # Get all products with pagination & search
GET    /api/products/:id         # Get single product by ID
POST   /api/products             # Create new product (Admin only)
PUT    /api/products/:id         # Update product (Admin only)
DELETE /api/products/:id         # Delete product (Admin only)
```

**Query Parameters for GET /api/products:**

- `search` - Search by name, SKU, or category
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

### Suppliers

```
GET    /api/suppliers            # Get all suppliers
GET    /api/suppliers/:id        # Get single supplier by ID
POST   /api/suppliers            # Create new supplier (Admin only)
PUT    /api/suppliers/:id        # Update supplier (Admin only)
DELETE /api/suppliers/:id        # Delete supplier (Admin only)
```

### Middleware & Protection

- **protect**: Verifies JWT token and authenticates user
- **authorize(role)**: Checks if user has required role (e.g., Admin)

## 🗄️ Database Schema

### User Model

```javascript
{
  username: String (required, trim)
  email: String (required, unique, lowercase)
  password: String (required, minlength: 6, hashed)
  role: String (enum: ['Admin', 'User'], default: 'User')
  createdAt: Date
  updatedAt: Date
}
```

### Product Model

```javascript
{
  name: String (required, trim)
  sku: String (required, unique, uppercase)
  description: String
  price: Number (required, min: 0)
  stock: Number (required, min: 0, default: 0)
  category: String (required)
  supplier: ObjectId (ref: 'Supplier')
  createdAt: Date
  updatedAt: Date
}
```

### Supplier Model

```javascript
{
  name: String (required, unique, trim)
  email: String (required, match: email regex)
  contact: String (required)
  address: String
  createdAt: Date
  updatedAt: Date
}
```

## 📸 Screenshots

### Dashboard

````

## 🚀 Deployment

### Backend Deployment (Render)

1. Create a new Web Service on Render
Real-time statistics, low stock alerts, quick action buttons

### Product Management
Product listing with search, pagination, create/edit forms

### Supplier Management
Supplier listing and management forms

### User Profile
Update username, email, and password

## 🚀 Deployment

### Prerequisites
- MongoDB Atlas account (database)
- Vercel or Netlify account (frontend)
- Render or Railway account (backend)

### Backend Deployment (Render)

1. Create a new Web Service on Render
2. Connect your GitHub repository (backend folder)
3. Configure:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment Variables**:
     ```
     MONGO_URI=mongodb+srv://...
     JWT_SECRET=your_secret_key
     JWT_EXPIRE=30d
     NODE_ENV=production
     ```
4. Deploy

**Note**: Free tier spins down after 15 minutes of inactivity. First request may take 30-60 seconds.

### Frontend Deployment (Vercel)

1. Navigate to frontend directory
2. Update `src/environments/environment.prod.ts`:
   ```typescript
   export const environment = {
     production: true,
     apiUrl: 'https://web-2-finals-project.onrender.com/api'
   };
````

3. Deploy:
   ```bash
   npm install -g vercel
   vercel
   ```
4. Follow the prompts

### MongoDB Atlas Setup

1. Create free cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create database user
3. Whitelist IP addresses (0.0.0.0/0 for all IPs or specific IPs)
4. Get connection string and update `MONGO_URI` in backend `.env`

## 🔧 Development Tips

### Testing Authentication

1. Register a new user with Admin role
2. Login with credentials
3. Access dashboard to see statistics
4. Admin users can create/edit/delete products and suppliers
5. Regular users have read-only access

### Adding Sample Data

Manually add products and suppliers through the UI after logging in as Admin.

### Debugging

- Backend errors are logged to console with full stack traces
- Frontend errors appear in browser console
- Check MongoDB Compass to verify database changes
- Use browser DevTools Network tab to inspect API calls

### Common Issues

**Port Already in Use**:

```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 4200
lsof -ti:4200 | xargs kill -9
```

**CORS Errors**:

- Ensure backend CORS is configured for your frontend URL
- Check `environment.ts` has correct API URL

**JWT Token Issues**:

- Token expires after 30 days by default
- Logout and login again to get fresh token
- Check localStorage in browser DevTools

## 📝 License

This project is created for educational purposes as part of Web Development coursework.

## 👨‍💻 Author

**Steps Keita**

- GitHub: [@stepskeita](https://github.com/stepskeita)
- Repository: [web-2-finals-project](https://github.com/stepskeita/web-2-finals-project)

## 🙏 Acknowledgments

- Angular Team for the amazing framework
- MongoDB for the database platform
- Tailwind CSS for the utility-first CSS framework
- Express.js community for backend tools

---

**Note**: This project is developed for educational purposes as part of Web Development coursework (Final Project - 2026). For production deployment, ensure proper security measures, environment configuration, and error handling are in place.
