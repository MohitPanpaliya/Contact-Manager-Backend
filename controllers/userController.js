const express = require("express");
const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { default: mongoose } = require("mongoose");

//@desc Register a user
//@route POST /api/users/register
//@access public
const registerUser = asyncHandler(async (req,res) => {
    const {username,email,password} = req.body;
    console.log("Received request:",req.body);
    if(!username || !email || !password){
        res.status(404);
        throw new Error("All fields are mandatory!");
    }
    console.log("Checking if user exists");
    const userAvailable = await User.findOne({email});
    console.log("User check done:", userAvailable);
    if(userAvailable){
        // console.log()
        res.status(400);
        throw new Error("User already Registered!");
    }
    //Hash password
    console.log("Hashing password...");
    const hashedPassword = await bcrypt.hash(password,10);
    console.log("Hashed Password: ",hashedPassword);
    console.log("Creating user...");
    const user = await User.create({
        username, 
        email,
        password:hashedPassword,
    });
    console.log("User Created:",user);
    if (user){
        res.status(201).json({_id: user.id, email: user.email});
    }
    else{
        res.status(400);
        throw new Error("User data is not valid");
    }
    res.status(201).json({message:"Register the user",user});
});
//@desc Login a user
//@route POST /api/users/login
//@access public
const loginUser = asyncHandler(async (req,res) => {
    const {email, password} = req.body;
    if(!email || !password){
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const user = await User.findOne({email});
    //compare password with hashedpassword  : password is the password reveiced from user & user.password is the hashed password 
    if(user && (await bcrypt.compare(password,user.password))){
        const accessToken = jwt.sign({
            user:{
                username: user.username,
                email: user.email,
                id : user.id,
            },

        },process.env.ACCESS_TOKEN_SECRET,
       {expiresIn:"15m"}
        );
        res.status(200).json({accessToken});
    }
    else{
        res.status(401)
        throw new Error("email or Password is not valid");
    }
    
});

//@desc Current user Info
//@route GET /api/users/current
//@access private
const currentUser = asyncHandler(async (req,res) => {
    // res.json({message:"Current user information"});
    res.json(req.user);
});
module.exports = {registerUser,loginUser,currentUser};