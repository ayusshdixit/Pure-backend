import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";

import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async function () {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(`\nMongoDB is connected!! ${connectionInstance.connection.host}`);
  } catch (error) {
    console.error(`ERROR: SOMETHING WENT WRONG ${error}`);
    process.exit(1);
  }
};



/*
  mongoose.connect() returns the Mongoose object, stored in connectionInstance.
  connectionInstance.connection = the active DB connection
    (holds host, port, database name, and connection status)
  .host = which MongoDB server we are actually connected to
*/

export default connectDB;