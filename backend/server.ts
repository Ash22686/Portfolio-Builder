import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import 'dotenv/config';
import { signup, login, getMe } from "./routes/auth.js";
import { protect } from "./middleware/auth.js";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 5001;
  const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

  // MongoDB Connection
  if (process.env.MONGO_URI) {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('✅ MongoDB connected');
    } catch (error) {
      console.error('❌ MongoDB connection failed:', error);
      process.exit(1);
    }
  } else {
    console.warn('⚠️ MONGO_URI not set - skipping MongoDB connection ');
  }

  // Middleware
  app.use(cors({
    origin: CORS_ORIGIN,
    credentials: true
  }));

  app.use(express.json({ limit: '50mb' }));

  // Routes
  app.post('/api/auth/signup', signup);
  app.post('/api/auth/login', login);
  app.get('/api/auth/me', protect, getMe);

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Start server
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Backend server running on http://localhost:${PORT}`);
    console.log(`📡 CORS enabled for: ${CORS_ORIGIN}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
