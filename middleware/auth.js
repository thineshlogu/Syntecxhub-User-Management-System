const jwt = require('jsonwebtoken');
const User = require('../models/user');

const auth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({
                message: 'User account not found'
            });
        }

        req.user = {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role:
                user.email.toLowerCase() ===
                process.env.ADMIN_EMAIL?.toLowerCase()
                    ? 'admin'
                    : 'user'
        };

        next();

    } catch (error) {
        console.error('JWT ERROR:', error.message);

        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};

module.exports = auth;