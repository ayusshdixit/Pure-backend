
import dotenv from "dotenv"
import connectDB from "./db/index.js"
import {app} from './app.js'

dotenv.config({
  path: './.env'
})

 
const PORT = process.env.PORT || 8000

connectDB()
  .then(() => {
    app.listen(PORT , ()=>{
      console.log(`SERVER IS RUNNING ON PORT ${PORT}`);
      
    } )
  })
  .catch((err) => {
    console.log(err);
  })







/*
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { DB_NAME } from "./constant.js";

const app = express();

;(async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    console.log("MongoDB connected");

    const PORT = process.env.PORT || 8000;

    const server = app.listen(PORT, (error) => {
      if (error) {
        console.error("Server failed to start:", error.message);
        process.exit(1);
      }
      console.log(`APPLICATION IS RUNNING ON PORT ${PORT}`);
    });

    server.on("error", (error) => {
      console.error("Server error:", error.message);
      process.exit(1);
    });
  } catch (error) {
    console.error("SOMETHING WENT WRONG:", error);
    process.exit(1);
  }
})();
*/