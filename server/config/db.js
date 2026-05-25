import mongoose from 'mongoose';

export async function connectDB() {
  if (!process.env.MONGO_URI || process.env.MONGO_URI === 'mongodb_optional_for_later') {
    console.log('MongoDB skipped for MVP (optional).');
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed, continuing without DB:', error.message);
  }
}
