import mongoose from "mongoose";

const ATLAS_OPTIONS = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
};

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Add your MongoDB Atlas connection string to server/.env"
    );
  }

  if (uri.includes("your_username") || uri.includes("your_cluster")) {
    throw new Error(
      "Replace the placeholder values in MONGODB_URI with your actual MongoDB Atlas credentials in server/.env"
    );
  }

  await mongoose.connect(uri, ATLAS_OPTIONS);
  console.log("Connected to MongoDB Atlas");
}
