import express from "express";
import { Server } from "http";
import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app";


dotenv.config();

let server: Server;


const port = process.env.PORT || 5000;
const mongoUri = process.env.DATABASE_URL as string;

if (!mongoUri) {
  console.error("DATABASE_URL is missing in .env file");
  process.exit(1);
}


async function main() {
  try {
    // Connect to MongoDB
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB using Mongoose");

    // Start Express server
    server = app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
}

main();

