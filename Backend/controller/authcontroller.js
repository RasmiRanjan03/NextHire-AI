import express from 'express';
// import jwt from 'jsonwebtoken';

import User from '../model/user.model.js';
const register=async (req,res)=>{
    const {name,email,password,role}=req.body;
    const newUser=new User({
        name,email,password,role
    })
    await newUser.save()
    res.status(201).json({ message: 'User registered successfully' });
}
export {register};