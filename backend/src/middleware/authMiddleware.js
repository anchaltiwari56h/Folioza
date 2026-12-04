

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const project = async(req, res, next)=>{
  try{
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Not Authorized, Please Login"
        })
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
        token , process.env.JWT_SECRET
    );

    const user = await User.findById(decoded.userId).select("-password");

    if(!user){
        return res.status(401).json({
            message: "User not exist"
        })
    }

    req.user = user;

    next();
  } catch(error){
    console.error("Auth MiddleWare error: ", error);

    return res.status(401).json({
        message: "Invalid Token"
    })
  }
};

module.exports = project;