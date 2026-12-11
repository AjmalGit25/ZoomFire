import mongoose from "mongoose";

// Connect Database
export const connectDatabase = async () => {
  const DB_URI = process.env.MONGO_URI;

  if (!DB_URI) {
    throw new Error("MONGO_URI is not defined in the environment");
  }

  try {
    await mongoose.connect(DB_URI);
    console.log("Database connected successfully!");
  } catch (error) {
    console.log("Database connection failed!", error);
    throw error;
  }
};