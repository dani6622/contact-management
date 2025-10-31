const asyncHandler = require('express-async-handler');
const User = require('../Models/userModels');
const OtpModel = require('../Models/otpModel.js');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {sendEmail} = require('../utils/sendEmail.js')

const refreshAccessToken = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies.refreshAccessToken;

    if (!refreshToken) {
        res.status(401)
        res.json("Reresh Token Expired!")
    }

    jwt.verify(refreshToken, process.env.REFRESH_ACCESS_SECRET, (err, decoded) => {
        if (err) {
            res.status(401);
            throw new Error("Invalid Refresh Token");
        }
        console.log("decoded info from refreshToken:",decoded)
        req.user = decoded;
        const accessToken = jwt.sign({ id: decoded.id },
            process.env.JWT_SECRET,
            { expiresIn: '10m' });

        const options = {
        httpOnly: true,
        secure: false
        }

        res.status(200)
        res.cookie("accessToken",accessToken,options)
        res.json("Access Token refreshed successfully")
        
        console.log("Decoded info:", decoded);

    })


})


const registerUser = asyncHandler(async (req, res) => {

    const {name, email, password} = req.body;
    if(!name || !email || !password){
        res.status(400);
        throw new Error("All fields are mandatory!");
    }
    const existingUser = await User.findOne({email});
    if(existingUser){
        res.status(400);
        throw new Error("User with this email already exists");
    }
const hashpassword = await bcrypt.hash(password,10);

    const user = await User.create({
        name,
        email,
        password: hashpassword
    })
    res.status(201).json({message: "User registered successfully", id: user.id, 
        email: user.email,
        name: user.name});

})


const login = asyncHandler(async (req, res) => {
    
    const {email, password} = req.body;
    
    if(!email || !password){
        res.status(400);
        throw new Error("All fields are mandatory!");
    }

    const user = await User.findOne({email});
 
    if (user && (await bcrypt.compare(password, user.password))){
    
        const accessToken = jwt.sign({id: user.id, email:user.email},
            process.env.JWT_SECRET,
            {expiresIn: '10m'});
        
        const refreshToken = jwt.sign({id: user.id},
            process.env.REFRESH_ACCESS_SECRET,
            {expiresIn: '7d'});
        

            const options = {
            httpOnly: true,
            secure: false
            }


        res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshAccessToken", refreshToken, options)
        .json({message: "Login successful", 
        accessToken,
        userID:user.id,
        email:user.email});

    }
    else{
        res.status(401);
        throw new Error("Invalid email or password");
    }
})

const forgotPassword = asyncHandler(async(req,res)=>{

    console.log("forgot password route..")
    
    const {email} = req.body;
    
    if(!email){
        res.status(400);
        throw new Error("Email is mandatory!");
    }

    const user = await User.findOne({email});
 
    if(!user)
    {
        res.status(400);
        throw new Error ("User doesn't exist");
    }
    
    const otp = Math.floor(100000+Math.random()*999999);
    console.log("OTP: ",otp);

    const newOTP =  await OtpModel.create({
        email,
        otp
    })

    console.log("new OTP:", newOTP);

    const message = `Your verification code for password reset is: ${otp}`;
    try{
    const info =  await sendEmail(email,"OTP Verification",message);
    
     res.status(200).json({
      success: true,
      message: "Email sent successfully",
      sentTo: info.accepted[0],
    });

    }
    catch(err){
        res.status(401);
    throw new Error("Failed to send email");
    }

    // console.log("mail sent")

})

const verifyOtp = asyncHandler(async(req,res)=>{

    console.log("verify OTP route..")

    const {email, otp} = req.body;
    if(!email || !otp){ 
        res.status(400);
        throw new Error("Email and OTP are mandatory");
       }

    console.log("checking otp in DB..");
    const otpRecord = await OtpModel.findOne({email});
       
       console.log("got otp from DB");

    if(!otpRecord || Date.now() > otpRecord.createdAt.getTime() + 60*60*1000 ){
        res.status(401);
        throw new Error("Invalid OTP");
    }

    res.status(200).json({message:"OTP verified!"});


})

const updatePassword = asyncHandler(async(req,res)=>{

    console.log("update password route..")

    const {email, newPassword} = req.body;
    
    if(!email || !newPassword){
        res.status(400);
        throw new Error("Email & Password are mandatory!");
    }

    console.log("finding user")
    const user = await User.findOne({email});
    console.log("user found",user);
    if(!user){
        res.status(402);
        throw new Error("Incorrect Email, Please enter the valid Email");
    }

    const hashpassword = await bcrypt.hash(newPassword,10);
    
    User.password = hashpassword;
    console.log("saving updated password");
    await User.updateOne({ email }, { $set: { password: hashpassword } });
    console.log("saved pdated password");


    // await OtpModel.deleteMany({email});

    res.status(200).json({message:"Password has been updated successfully"});
})


const currentUser = asyncHandler(async (req, res) => {

    const currentUserInfo = await User.findById(req.user.id).select("-password")

    res.status(200).json(currentUserInfo);
    
})

module.exports = {registerUser, login, currentUser, refreshAccessToken,forgotPassword, verifyOtp, updatePassword};