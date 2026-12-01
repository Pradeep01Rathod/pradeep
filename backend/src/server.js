
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./config/database");
const villageRoutes = require("./routes/villageRoutes");
const assetRoutes = require("./routes/assetRoutes");

const app = express();

const PORT = process.env.PORT || 5000;
const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

// Middleware
app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Root API
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to GRAMMAP API",
    version: "1.0.0",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  try {
    db.prepare("SELECT 1").get();

    res.status(200).json({
      success: true,
      message: "GRAMMAP backend is running",
      database: "Connected",
    });
  } catch (error) {
    console.error("Health check failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Village APIs
app.use("/api/villages", villageRoutes);

// Asset APIs
app.use("/api/assets", assetRoutes);

// Unknown route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("GRAMMAP BACKEND STARTED");
  console.log("--------------------------------");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log(`Villages: http://localhost:${PORT}/api/villages`);
  console.log(`Assets: http://localhost:${PORT}/api/assets`);
  console.log("--------------------------------");
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
  } else {
    console.error("Server startup error:", error);
  }

  process.exit(1);
});
