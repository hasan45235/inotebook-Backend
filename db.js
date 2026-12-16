const mongoose = require("mongoose");

const connectToMongo = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    console.error("Error connecting to MongoDB: MONGO_URI is not set in environment variables");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

module.exports = connectToMongo;
