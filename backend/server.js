//------------- express-setup---------------------
import express from 'express';
const app=express();
const PORT=process.env.PORT||5000;
import cors from 'cors'
//----------------Env-setup------------------------
import dotenv from 'dotenv';
dotenv.config();
//---------------Health Check Route----------------
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// --------------------Middleware----------------------
app.use(cors());
app.use(express.json()); // parse JSON request body
app.use(express.urlencoded({ extended: true })); // parse form data
//---------------Mongo-Connection-----------------
import mongoose from "mongoose";
import mongoConnection from "./config/db.js";
mongoConnection
  .then(() => {
    console.log("Database connected........");
  })
  .catch((error) => {
    console.log("Error in connecting mongoDB..!!!", error);
  });

//----------------Api-----------------

import userRoutes from './routes/userRoutes.js'
app.use('/api/users',userRoutes);

import orderRoutes from './routes/orderRoutes.js'
app.use("/api/orders",orderRoutes)


app.listen(PORT,'0.0.0.0',()=>{
    console.log(`app is listening to ${PORT}`)
})
