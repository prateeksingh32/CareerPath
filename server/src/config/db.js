import mongoose from 'mongoose';

let isConnected = false;
let isFallbackMode = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/careerpath';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    isConnected = true;
    isFallbackMode = false;
    console.log(`[MongoDB] Connected to database: ${conn.connection.host}`);
  } catch (err) {
    isConnected = false;
    isFallbackMode = true;
    console.warn(`[MongoDB Warning] Could not connect to MongoDB at ${uri}.`);
    console.warn(`[Database Mode] Operating in-memory fallback mode. All features (Auth, Assessment, Simulations, Roadmaps) will function seamlessly in memory.`);
  }
};

export const getDbStatus = () => ({
  isConnected,
  isFallbackMode,
});
