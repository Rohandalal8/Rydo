const { VerificationEmailTemplate } = require("../template/EmailTemplate.js");
const transporter = require("./Email.config");

const sendVerificationCode = async (firstname, lastname, email, verificationCode) => {
    try {
        const response = await transporter.sendMail({
            from: "Rydo Support",
            to: email,
            subject: 'Email Verification',
            text: `Verify your email`,
            html: VerificationEmailTemplate({ username: `${firstname} ${lastname}`, verificationCode })
        });
    } catch (error) {
        console.error('Error sending email:', error);
    }
}

module.exports = {
    sendVerificationCode
};
