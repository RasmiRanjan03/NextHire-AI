import express from 'express';
import mongoose from 'mongoose';
import connectDB from './config/mongodbconnection.js';
const port = process.env.PORT || 3000;

const app = express();

import authRoutes from './routes/auth.routes.js';
connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {

  res.send('Hello, World!');
});

app.listen(port, () => {

  console.log(`Server is running on http://localhost:${port}`);
});