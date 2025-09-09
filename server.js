const express=require("express")
const mongoose=require("mongoose")
require("dotenv").config()
const app=express()
const userRoutes=require("./Routes/userRoutes")


mongoose.connect("mongodb://localhost:27017/Authentication")
.then(()=>console.log("connected to mongoDB"))
.catch(()=>console.log("not conected to mongoDb"))


app.use(express.json())


app.use("/api",userRoutes)


app.listen(3000,(req,res)=>{
    console.log("port working on 3000")

})


