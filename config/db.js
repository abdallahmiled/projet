const mongoose = require('mongoose');

const connectDB = async () => {

  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/back-resto';
  
  console.log(MONGO_URI);
  
  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log(`${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
