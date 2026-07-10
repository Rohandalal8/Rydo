const BlacklistToken = require('../models/blacklistToken.model');
const captainModel = require('../models/captain.model');
const captainService = require('../services/captain.service');
const { validationResult } = require('express-validator');
const { sendVerificationCode } = require('../middlewares/Email');

module.exports.registerCaptain = async (req, res, next) => {
   try {
     const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { fullname, email, password, vehicleType } = req.body;

    const existingCaptain = await captainModel.findOne({ email });
    if (existingCaptain) {
        return res.status(400).json({ message: 'Captain already exists' });
    }

    const hashedPassword = await captainModel.hashPassword(password);
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

        const captain = await captainService.createCaptain({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email,
            password: hashedPassword,
            color: vehicleType.color,
            plate: vehicleType.plate,
            capacity: vehicleType.capacity,
            type: vehicleType.type,
            verificationCode,
        });

        sendVerificationCode(fullname.firstname, fullname.lastname, email, verificationCode);

        const token = captain.generateAuthToken();

        return res.status(201).json({ captain, token });
   } catch (error) {
       console.error('Captain registration error:', error);
       res.status(500).json({ message: 'Internal server error', error: error.message });
   }
};

module.exports.loginCaptain = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const captain = await captainModel.findOne({ email }).select('+password');
    if (!captain) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await captain.comparePassword(password);
    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = captain.generateAuthToken();

    res.cookie('token', token);

    res.status(200).json({ token, captain });
}

module.exports.getCaptainProfile = async (req, res, next) => {
    res.status(200).json({ captain: req.captain });
}

module.exports.logoutCaptain = async (req, res, next) => {
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

    await BlacklistToken.create({ token });

    res.clearCookie('token');
    res.status(200).json({ message: 'Logged out successfully' });
}

module.exports.verifyCaptain = async (req, res, next) => {
    try {
        const { verificationCode } = req.body;
        const captain = await captainModel.findOne({ verificationCode });
        if (!captain) {
            return res.status(404).json({ message: 'Invalid verification code' });
        }
        captain.isVerified = true;
        captain.verificationCode = undefined; // Clear verification code after successful verification
        captain.verificationExpires = undefined; // Clear expiration date
        await captain.save();
        res.status(200).json({ message: 'Email verified successfully', captain });
    } catch (error) {
        console.error('Verification error:', error);
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
}