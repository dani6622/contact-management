const nodemailer = require('nodemailer');
require('dotenv').config();


console.log("entered send mail file..");
const sendEmail = async (email, subject, message) => {
    console.log("entered send mail func..")
  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject,
      text: message,
    });
    
    console.log("mail sent");
    
    return info;


  } catch (error) {
    throw error;
  }
};

// sendEmail("daniyalrao285@gmail.com","OTP verification","54545");

module.exports={sendEmail}