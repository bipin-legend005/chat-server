import mongoose from "mongoose";
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/studentDB";

export const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB with URI:', MONGODB_URI);
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error('MongoDB failed to connect. Error details:');
    console.error('Error message:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
};