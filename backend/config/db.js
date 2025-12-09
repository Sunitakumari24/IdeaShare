const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.log("  MONGO_URI not found in environment variables");
      console.log("  Server will run without database (using in-memory storage)");
      return;
    }

    console.log("Connecting to MongoDB...");
    console.log(" URI:", process.env.MONGO_URI);

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
    
    mongoose.connection.on('disconnected', () => {
      console.log(' MongoDB disconnected');
    });

    mongoose.connection.on('error', (err) => {
      console.error(' MongoDB error:', err);
    });

    mongoose.connection.on('reconnected', () => {
      console.log(' MongoDB reconnected');
    });

  } catch (error) {
    console.error(" MongoDB Connection Failed:", error.message);
    console.log("Server will run without database. Install MongoDB or use Atlas.");
  
  }
};

module.exports = connectDB;