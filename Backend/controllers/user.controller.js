const { validationResult } = require('express-validator');
const userModel = require('../models/user.model');
const userService = require('../services/user.service');
const BlacklistToken = require('../models/blacklistToken.model');
const { sendVerificationCode } = require('../middlewares/Email');

module.exports.registerUser = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() })
        }

        const { fullname, email, password } = req.body;

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await userModel.hashPassword(password);
        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

        const user = await userService.createUser({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email,
            password: hashedPassword,
            verificationCode,
        });

        sendVerificationCode(fullname.firstname, fullname.lastname, email, verificationCode);

        const token = user.generateAuthToken();

        res.status(201).json({ token, user });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}

module.exports.loginUser = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }

    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select('+password');
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = user.generateAuthToken();

    res.cookie('token', token)

    res.status(200).json({ token, user });
}

module.exports.getUserProfile = async (req, res, next) => {
    res.status(200).json(req.user);
}

module.exports.logoutUser = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

    await BlacklistToken.create({ token });

    res.clearCookie('token');
    res.status(200).json({ message: 'Logged out successfully' });
}

module.exports.verifyUser = async (req, res, next) => {
    try {
        const { verificationCode } = req.body;
        const user = await userModel.findOne({ verificationCode });
        if (!user) {
            return res.status(400).json({ message: 'Invalid verification code' });
        }
        user.isVerified = true;
        user.verificationCode = undefined; // Clear the verification code after successful verification
        user.verificationExpires = undefined; // Remove TTL so user won't be auto-deleted
        await user.save();
        res.status(200).json({ message: 'Email verified successfully', user });
    } catch (error) {
        console.error('Verification error:', error);
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}