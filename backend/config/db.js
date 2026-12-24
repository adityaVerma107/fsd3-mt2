import mongoose from 'mongoose';

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri || mongoUri === 'YOUR_MONGODB_CONNECTION_STRING') {
    throw new Error(
      'MONGO_URI is not configured. Set a valid MongoDB connection string in backend/.env.'
    );
  }

  const conn = await mongoose.connect(mongoUri, {
    dbName: 'CampusComplaintDB',
    serverSelectionTimeoutMS: 5000,
  });

  console.log(`MongoDB connected: ${conn.connection.host} (DB: ${conn.connection.name})`);
  return conn;
};

export default connectDB;
