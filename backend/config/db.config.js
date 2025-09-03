const mongoose = require('mongoose');
require('dotenv').config();

// ✅ Read URI directly from .env
const mongoURI = process.env.MONGO_URI;

module.exports = async function connectDB() {
  try {
    if (!mongoURI) {
      throw new Error("MongoDB URI is missing! Please set MONGO_URI in your .env");
    }

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB connected');
  } catch (error) {
    console.error('❌ MongoDB connection failed');
    console.error(error.message);
    process.exit(1); // Exit app if DB connection fails
  }
};
