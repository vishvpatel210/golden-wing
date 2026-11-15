const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || 'mongodb://localhost:27017/goldenwing'
    );
    console.log(`[GoldenWing DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[GoldenWing DB] Connection Error: ${error.message}`);
    // Non-fatal in dev mode if MongoDB service isn't active yet
  }
};

module.exports = connectDB;
