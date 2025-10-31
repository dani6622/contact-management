constants = {
    ValidationError: 400,
    Unauthorized: 401,
    Forbidden: 403,
    NotFound: 404,
    InternalServerError: 500
}


const errorHandlers=(err,req,res,next)=>{
    const statuscode = res.statusCode ? res.statusCode : 500;
    
    switch(statuscode){
        case constants.ValidationError:
            res.json({
                title: "Validation Error",
                message: err.message,
                stackTrace: err.stack
            });
            break;

        case constants.Unauthorized:
            res.json({
                title: "Unauthorized",
                message: err.message,
                stackTrace: err.stack
            });
            break;

            case constants.Forbidden:
            res.json({
                title: "Forbidden",
                message: err.message,
                stackTrace: err.stack
            });
            break;

            case constants.NotFound:
            res.json({
                title: "Not Found",
                message: err.message,
                stackTrace: err.stack
            });
            break;

        case constants.InternalServerError:
            res.json({
                title: "Internal Server Error",
                message: err.message,
                stackTrace: err.stack
            });
            break;
    }
}

module.exports=errorHandlers;