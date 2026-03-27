import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MONGO_URI not found");
    }

    await mongoose.connect(uri);

    console.log("MongoDB connected");
  } catch (error: any) {
    console.log("DB Error:", error.message);
    process.exit(1);
  }
};