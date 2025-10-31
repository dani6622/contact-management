const jwt = require("jsonwebtoken");
const asyncHandler = require('express-async-handler');


const validateToken = asyncHandler(async(req, res, next) => {

    // const authHeader = req.headers.authorization || req.headers.Authorization;
    // if(!authHeader || !authHeader.startsWith("Bearer ")){
    //     res.status(400);
    //     throw new Error("No Token provided");
    //     }
    
    // const token = authHeader.split(" ")[1];
    
    const token = req.cookies.accessToken;
    console.log("Token in Validatior Middlewware:",token);

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err){
                res.status(401);
                throw new Error("Invalid token");
            }
            req.user = decoded;
            console.log("Decoded info:", decoded);
            next();

        })
    })

module.exports = {validateToken};