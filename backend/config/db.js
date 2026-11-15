const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri =
      process.env.MONGODB_URI ||
      process.env.MONGO_URI ||
      'mongodb://127.0.0.1:27017/goldenwing';

    const conn = await mongoose.connect(mongoUri);
    console.log(`[GoldenWing DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[GoldenWing DB] Connection Error: ${error.message}`);
    // Non-fatal in dev mode if MongoDB service isn't active yet
  }
};

module.exports = connectDB;
