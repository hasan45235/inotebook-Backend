const mongoose = require("mongoose");

const mongoURI = process.env.MONGO_URI;

const connectToMongo = () => {
  try {
    mongoose.connect(mongoURI);
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

module.exports = connectToMongo;
