import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import askRoute from "./routes/ask.js";

// تحميل متغيرات البيئة
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/ask", askRoute);

// Health Check
app.get("/", (req, res) => {
  res.json({
    message: "Bio AI Server Running 🧬🔥",
    status: "active",
    version: "1.0.0",
    timestamp: new Date().toISOString()
  });
});

// Health endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
    path: req.path,
    method: req.method
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   منصة أحيائي 🧬 - Bio AI Server        ║
║   السيرفر يعمل بنجاح ✅                   ║
╠════════════════════════════════════════════╣
║   الرابط: http://localhost:${PORT}          ║
║   Health: http://localhost:${PORT}/health   ║
║   Ask API: POST http://localhost:${PORT}/ask ║
╚════════════════════════════════════════════╝
  `);
});
