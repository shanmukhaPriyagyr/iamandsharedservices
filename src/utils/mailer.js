// utils/mailer.js
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // or your SMTP provider
  auth: {
    user: "support@gyroitsolutions.com",
    pass: "fkwrwkjdcafgtpej",
  },
});

const sendVCEmail = async ({ to, subject, text }) => {
  const mailOptions = {
    from: process.env.SMTP_USER,
    to,
    subject,
    text,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = {
  sendVCEmail,
};









