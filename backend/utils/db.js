import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`successfully connected to mongodb`);
  } catch (err) {
    console.log("Error in DB connection", err);
  }
};

export default connectDB;
