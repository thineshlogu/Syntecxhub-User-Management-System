# User Management System

A full-stack User Management System built using React, Node.js, Express.js, and MongoDB.

## Project Description

The User Management System allows administrators to manage user accounts and regular users to manage their own profiles.

The system provides secure authentication and role-based access control.

## Features

### Admin Features
- Admin login
- View all registered users
- Add new users
- Edit user details
- Delete users
- View and update own profile

### Regular User Features
- User registration
- User login
- View personal dashboard
- View own profile
- Update own profile
- Update password
- Cannot manage other users

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Project Structure

```text
Syntecxhub_User_Management_System/
│
├── config/
│   └── db.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── middleware/
│   ├── admin.js
│   └── auth.js
│
├── models/
│   └── user.js
│
├── routes/
│   ├── authRoutes.js
│   └── userRoutes.js
│
├── server.js
├── package.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/thineshlogu/Syntecxhub-User-Management-System.git
```

### 2. Open the Project Folder

```bash
cd Syntecxhub-User-Management-System
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root project folder.

Add the required configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
```

Use your own MongoDB connection string and secret values. Never upload your `.env` file to GitHub.

### 5. Start the Backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## User Roles

| Feature | Admin | Regular User |
|---|---|---|
| Login | Yes | Yes |
| View All Users | Yes | No |
| Add Users | Yes | No |
| Edit Other Users | Yes | No |
| Delete Users | Yes | No |
| View Own Profile | Yes | Yes |
| Update Own Profile | Yes | Yes |

## Author

GitHub: https://github.com/thineshlogu

## Project

Syntecxhub Web Development Internship Project.