const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.GMAIL_USER, // generate user
        pass: process.env.GMAIL_PASS // generated password
    }
});

module.exports = transporter;