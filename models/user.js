const mongoose=require("mongoose")


const userSchema= new mongoose.Schema({
    username:{type:String},
    password:{type:String,required:true},
    email:{type:String,required:true}
})
const useModel=mongoose.model("users",userSchema)

module.exports=useModel