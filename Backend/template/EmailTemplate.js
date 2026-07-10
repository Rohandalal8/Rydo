
function VerificationEmailTemplate({ username, verificationCode }) {
    return `
        <html>
            <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px;">
                <div style="max-width: 500px; margin: auto; background: #fff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); padding: 30px;">
                    <h2 style="color: #007bff;">Welcome to Rydo!</h2>
                    <p>Hi ${username},</p>
                    <p>Thanks for signing up with Rydo, your trusted ride-hailing service.</p>
                    <p>To get started, please verify your email address using the code below:</p>
                    <div style="font-size: 24px; font-weight: bold; color: #007bff; margin: 20px 0;">
                        ${verificationCode}
                    </div>
                    <p>If you did not create a Rydo account, please ignore this email.</p>
                    <p style="color: #888;">Safe travels,<br/>The Rydo Team</p>
                </div>
            </body>
        </html>
    `;
}

module.exports = {
    VerificationEmailTemplate
};