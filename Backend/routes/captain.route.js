const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const captainController = require('../controllers/captain.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/register', [
    body('email').isEmail().withMessage('Please enter a valid email address'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('fullname.firstname').notEmpty().withMessage('First name is required'),
    body('vehicleType.color').notEmpty().withMessage('Vehicle color is required'),
    body('vehicleType.plate').notEmpty().withMessage('Vehicle plate is required'),
    body('vehicleType.capacity').isNumeric().withMessage('Vehicle capacity must be a number'),
    body('vehicleType.type').isIn(['bike', 'car', 'auto']).withMessage('Invalid vehicle type'),
], 
captainController.registerCaptain
);

router.post('/login', [
    body('email').isEmail().withMessage('Please enter a valid email address'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
], 
captainController.loginCaptain
);

router.get('/profile', authMiddleware.authCaptain, captainController.getCaptainProfile);

router.get('/logout', authMiddleware.authCaptain, captainController.logoutCaptain);

router.post('/verify', captainController.verifyCaptain);

module.exports = router;