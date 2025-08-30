import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export const sendOTPEmail = async (to: string, otp: string) => {
  const mailOptions = {
    from: process.env.GMAIL_USER,
    to,
    subject: 'Your OTP for Note App',
    text: `Your OTP is: ${otp}`,
  };
  await transporter.sendMail(mailOptions);
};
