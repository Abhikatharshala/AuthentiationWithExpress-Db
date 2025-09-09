const express=require("express")
const route=express.Router()
const {signup,login, getprofile,UpdateProfile,deleteuser}=require("../Controllers/userControllers")
const authMiddleware = require("../middleware/Authmidleware")

route.post("/signup",signup)
route.post("/login",login)
route.get("/profile",authMiddleware,getprofile)
route.put("/:id",authMiddleware,UpdateProfile)
route.delete("/delete",authMiddleware,deleteuser)


module.exports=route



