const express = require('express');
const router = express.Router();

const mongoose = require('mongoose');
const User = require('../models/user');
const bcrypt = require('bcryptjs');

const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// ALL USERS - ADMIN ONLY
router.get('/', auth, admin, async (req, res) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve users'
        });
    }
});

// VIEW OWN PROFILE
router.get('/me', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select('-password');

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to retrieve profile'
        });
    }
});

// UPDATE OWN PROFILE
router.put('/me', auth, async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const updateData = {};

        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({
                    message: 'Name cannot be empty'
                });
            }

            updateData.name = name.trim();
        }

        if (email !== undefined) {
            if (!email.trim()) {
                return res.status(400).json({
                    message: 'Email cannot be empty'
                });
            }

            updateData.email = email.trim().toLowerCase();
        }

        if (password !== undefined && password !== '') {
            if (password.length < 6) {
                return res.status(400).json({
                    message: 'Password must be at least 6 characters'
                });
            }

            updateData.password = await bcrypt.hash(password, 10);
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        res.status(200).json({
            message: 'Profile updated successfully',
            user
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// ADD USER - ADMIN ONLY
router.post('/', auth, admin, async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters'
            });
        }

        const user = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password
        });

        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// UPDATE ANY USER - ADMIN ONLY
router.put('/:id', auth, admin, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid User ID'
            });
        }

        const { name, email, password } = req.body;

        const updateData = {};

        if (name !== undefined) {
            if (!name.trim()) {
                return res.status(400).json({
                    message: 'Name cannot be empty'
                });
            }

            updateData.name = name.trim();
        }

        if (email !== undefined) {
            if (!email.trim()) {
                return res.status(400).json({
                    message: 'Email cannot be empty'
                });
            }

            updateData.email = email.trim().toLowerCase();
        }

        if (password) {
            if (password.length < 6) {
                return res.status(400).json({
                    message: 'Password must be at least 6 characters'
                });
            }

            updateData.password = await bcrypt.hash(password, 10);
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User updated successfully',
            user
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already exists'
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE USER - ADMIN ONLY
router.delete('/:id', auth, admin, async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid User ID'
            });
        }

        if (req.params.id === req.user.id) {
            return res.status(400).json({
                message: 'Admin cannot delete their own account here'
            });
        }

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete user'
        });
    }
});

module.exports = router;