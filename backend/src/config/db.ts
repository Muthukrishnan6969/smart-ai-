import mongoose from 'mongoose';
import { ENV } from './env';

export const connectDB = async (): Promise<boolean> => {
  try {
    const conn = await mongoose.connect(ENV.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[SmartReco DB] MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error: any) {
    console.warn(`[SmartReco DB] MongoDB connection warning: ${error.message}`);
    console.log(`[SmartReco DB] Running with graceful database fallback.`);
    return false;
  }
};
