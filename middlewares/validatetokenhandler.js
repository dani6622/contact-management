const asynchandler = require("express-async-handler");
const jwt = require("jsonwebtoken");


const validatetoken = asynchandler(async(req,res,next)=>{
    const authheader = req.headers.authorization || req.headers.Authorization;
    console.log("Authorization Header:", authheader);
    if(authheader && authheader.startsWith("Bearer")){
        const token = authheader.split(" ")[1];
                
        jwt.verify(token,process.env.ACCESS_SECRET_TOKEN,(err,decoded)=>{
            if(err){
                res.status(400);
                throw new Error("User is not authorized");
            }
            req.user=decoded.user;
            console.log("Decoded User:", decoded);
            next();
        });

    }
    if(!authheader){ 
            res.status(401);
            throw new Error("User not found or No token found");
        }

});

module.exports={validatetoken};