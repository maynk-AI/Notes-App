import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);

app.use(rateLimiter);

app.use("/api/notes", notesRoutes);

app.get("/", (req, res) => {
  res.send("API running...");
});

app.use((error, req, res, next) => {
  const statusCode = error.status || error.statusCode || 500;
  res.status(statusCode).json({
    message: statusCode === 500 ? "Internal Server Error" : error.message,
  });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}).catch(() => {
  console.error("MongoDB connection failed. Check MONGO_URI and database availability.");
  process.exitCode = 1;
});
