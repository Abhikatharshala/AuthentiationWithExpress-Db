const jwt =require("jsonwebtoken")
require('dotenv').config
JWTSECRET="abhilash"


const authMiddleware=(req,res,next)=>{
  const token = req.headers["authorization"];

  if(!token){
    return res.json({message:"not provided token"})
  }

  try {
    const decoded=jwt.verify(token.split(" ")[1],JWTSECRET)
    req.user=decoded
    next();
  } catch (error) {
      return res.status(400).json({ message: "Invalid token" });
  }
}

module.exports=authMiddleware

