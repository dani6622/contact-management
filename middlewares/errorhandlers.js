const {constants}=require("../constants.js");

const errorhandlers=(err,req,res,next)=>{
    const statusCode=res.statusCode ? res.statusCode : 500;
    switch(statusCode){
        case constants.ValidationError:
        res.json({
        title:"Validation Error",
        message:err.message,
        stack:err.stack
    });
    break;

    case constants.Unauthorized:
        res.json({
        title:"Unauthorized",
        message:err.message,
        stack:err.stack
    });
    break;

        case constants.Forbidden:
        res.json({
        title:"Forbidden",
        message:err.message,
        stack:err.stack
    });
    break;

        case constants.NotFound:
        res.json({
        title:"Not Found",
        message:err.message,
        stack:err.stack 
    });
    break;

        case constants.InternalServerError:
        res.json({
        title:"Internal Server Error",
        message:err.message,
        stack:err.stack
    });
    break;
}
}

module.exports={errorhandlers};