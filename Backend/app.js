import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import connectDB from './config/mongodbconnection.js';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';

const port = process.env.PORT || 3000;


const app = express();
app.use(cors({
    origin: 'http://localhost:5173', // Replace with your frontend URL
    credentials: true, // Allow cookies to be sent
}));
import authRoutes from './routes/auth.routes.js';
connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {

  res.send('Hello, World!');
});

app.listen(port, () => {

  console.log(`Server is running on http://localhost:${port}`);
});