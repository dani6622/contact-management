const nodemailer = require('nodemailer');
require('dotenv').config();
const asyncHandler = require('express-async-handler');


const sendEmail = asyncHandler (async (email, subject, message) => {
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
    console.log("error sending mail:", error.message);
    // res.status(400);
    throw error();
  }
});


// sendEmail("daniyalrao285@gmail.com","OTP verification","54545");

module.exports={sendEmail}