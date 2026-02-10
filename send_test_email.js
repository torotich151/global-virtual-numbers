require('dotenv').config();
const nodemailer = require('nodemailer');

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

(async () => {
  const code = generateCode();
  const to = 'collinsrono359@gmail.com';
  const mailOptions = {
    from: process.env.FROM_EMAIL || process.env.SMTP_USER,
    to,
    subject: 'Test OTP Code',
    text: `Your test verification code is: ${code}`,
    html: `<p>Your test verification code is: <strong>${code}</strong></p>`
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.response || info);
  } catch (err) {
    console.error('Failed to send email:', err);
  }
})();
