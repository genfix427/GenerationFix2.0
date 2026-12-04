import mongoose from 'mongoose'; import { env } from './env.js';
export async function connectDatabase(uri = env.MONGODB_URI) { mongoose.set('strictQuery', true); await mongoose.connect(uri, { maxPoolSize: 20, serverSelectionTimeoutMS: 10000 }); return mongoose.connection; }
export async function disconnectDatabase() { await mongoose.disconnect(); }
