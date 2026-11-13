import mongoose from 'mongoose';
import { env } from '../config/env.js';

// Connects to MongoDB Atlas when MONGODB_URI is set. Without it the API still starts (M0 health check).
export async function connectDb(): Promise<boolean> {
  if (!env.MONGODB_URI) {
    console.warn('[db] MONGODB_URI not set; running without database');
    return false;
  }
  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  console.log('[db] connected');
  return true;
}
