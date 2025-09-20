const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const validateToken = asyncHandler(async (req,res,next)=>{
    // let token;
    const authHeader = req.headers.authorization || req.headers.Authorization;    //new
    // let authHeader = req.headers.Authorization || req.headers.authorization;
    if(authHeader && authHeader.startsWith("Bearer")){
        const token = authHeader.split(" ")[1];   //const keyword added  const
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET,(err, decoded)=>{
            if(err){
                res.status(401);
                throw new Error("User is not authorized");
            }
            req.user = decoded.user;
            next();
            // console.log(decoded);

        });
        // if(!token){
        //     res.status(401);
        //     throw new Error("User is not authorized or token is missing");
        // }
    }    //after this newly added code
    else{
        res.status(401);
        throw new Error("User is not authorized or token is missing");
    }
});

module.exports = validateToken;