import { Env } from "./env.config";
import mongoose from "mongoose";

const connectDatabase = async () => {
  try {
    const connection = await mongoose.connect(Env.DATABASE_URL);
    console.log("database connected host:", connection.connection.host);
  } catch (error) {
    console.error("database connection error:", error);
    process.exit(1);
  }
};

export default connectDatabase;
