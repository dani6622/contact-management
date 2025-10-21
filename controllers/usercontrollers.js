const asyncHandler = require("express-async-handler");
const User = require("../models/userschema.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const registeruser = asyncHandler(async(req, res)=>{

    const {name,password,email}=req.body;
    console.log(name,password,email);
    if(!name || !password || !email){
        res.status(400);
        throw new Error("Please fill all the details");
    }
    
    const existinguser = await User.findOne({email});
    
    if(existinguser){
        res.status(400);
        throw new Error("User already exists");
    }
    const hashpassword = await bcrypt.hash(password,10);
    console.log("Hashed Password:", hashpassword);
    const user = await User.create({
        name,
        email,
        password:hashpassword
    });
    console.log(hashpassword);
        res.status(201);
        res.json({
            message: "User registered successfully",
            _id: user.id,
             name: user.name,
            email: user.email
        })
    

});




const loginuser = asyncHandler(async(req, res)=>{

    const {email,password}=req.body;

    if(!email || !password){
        res.status(400);
        throw new Error("Please fill all the details");
    }

    const user = await User.findOne({email});

    if(user && (await bcrypt.compare(password,user.password))){
        const accesstoken = jwt.sign({
            user: {
                username: user.name,
                email: user.email,
                id: user.id
            },

        },
        process.env.ACCESS_SECRET_TOKEN,
        {expiresIn:"15m"}
    );
    res.status(200);
    res.json({message:"User Login successful", accesstoken})
    }
    else{
        res.status(401);
        throw new Error("Invalid credentials");
    }
});

const currentuser = asyncHandler(async(req, res)=>{
    res.json(req.user);
    console.log("current user",req.user);
});

module.exports = {registeruser, loginuser, currentuser};