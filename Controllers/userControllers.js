const mongoose = require("mongoose");
const userModel = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const useModel = require("../models/user");
require("dotenv").config()

const JWTSECRET="abhilash"

const signup = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    if (!email || !password) {
      return res.send("required all fileds");
    }

    const hashpassword = await bcrypt.hash(password, 10);

    const newuser = new userModel({
      username,
      email,
      password: hashpassword,
    });
    await newuser.save();

    const token = jwt.sign(
      { id: newuser._id, name: newuser.username },
      JWTSECRET,
      { expiresIn: "1hr" }
    );
    const {password:pwd,...userWithoutPassword}=newuser._doc

    res.status(201).json({ message: "signup successfully", newuser:userWithoutPassword, token });
  } catch (error) {
    console.log(error, "errord");
    res.status(400).json({ message: "user not register", error });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.send("required fields");
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      res.json({ message: "user not registerd" });
    }
    const ismatch = await bcrypt.compare(password, user.password);

    if (!ismatch) {
      res.json({ message: "inavalid password" });
    }

const token =jwt.sign({id:user._id},JWTSECRET,{expiresIn:"1hr"})


    res.status(201).json({
      message: "loggin successfully",
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        token
        // Do NOT include password
      },
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "invalid credentials" });
  }
};


const getprofile=async(req,res)=>{
  try {
    const get= await userModel.findById(req.user.id).select("-password")
    res.json({message:"user details",get})
  } catch (error) {
    res.json({message:error})
  }
}


const UpdateProfile=async(req,res)=>{
try {
  const {id}=req.params
    const update=await userModel.findByIdAndUpdate(id,{$set:req.body},{new:true})
    update.save()
  res.json(update)
} catch (error) {
  res.json(error)
}
}

const deleteuser=async(req,res)=>{
  try {
    const id =req.user.id;
    const remove =await useModel.findByIdAndDelete(id)
    res.status(201).json({message:"deleted successfully",remove})
  } catch (error) {
    res.json(error)
  }
}


module.exports = { signup, login,getprofile,UpdateProfile,deleteuser};
