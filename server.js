const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();

// CORS Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

// JSON Middleware
app.use(express.json());

// Connect to MongoDB
connectDB();

// Import Routes
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

// Home Route
app.get('/', (req, res) => {
    res.send('User Management System API is Running');
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});