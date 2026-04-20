import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

import User from '../model/user.model.js';
import Blacklist from '../model/blacklist.model.js';

const register=async (req,res)=>{
    const {name,email,password,role}=req.body;
    if(!name || !email || !password || !role){
        return res.status(400).json({ message: 'All fields are required' });
    }
    if(await User.findOne({email:email})){
        return res.status(400).json({message:"User exist with same email id "})
    }
    const npassword=await bcrypt.hash(password,10)

    const newUser=new User({
        name,email,password:npassword,role
    })
    await newUser.save()
    const token=jwt.sign({id:newUser._id,username:newUser.name},process.env.JWT_SECREATE,{expiresIn:"1d"})
    res.cookie('token',token)

    res.status(201).json({ message: 'User registered successfully',token });
}

const login=async (req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({ message: 'All fields are required' });
    }
    const user=await User.findOne({email:email});
    if(!user){
        return res.status(400).json({message:"Invalid email or password"})
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.status(400).json({message:"Invalid email or password"})
    }
    const token=jwt.sign({id:user._id,username:user.name},process.env.JWT_SECREATE,{expiresIn:"1d"})
    res.cookie('token',token)
    res.status(200).json({ message: 'Login successful', token });
}

const logout=async (req,res)=>{
    
    Blacklist.create({ token: req.cookies.token });
    res.clearCookie('token');
    res.status(200).json({ message: 'Logout successful' });
}
export {register,login,logout};