
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const CONFIG = require("./config");
const healthRoutes = require("./health");
const securityRoutes = require("./routes/security");

const app = express();
const PORT = process.env.PORT || CONFIG.SYSTEM.PORT || 3000;

// SERVER SETTINGS
app.disable("x-powered-by");
app.set("trust proxy", 1);

// BASIC SECURITY
app.use(helmet());

app.use(cors({
  origin: process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",")
    : false,
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({
  limit: CONFIG.SECURITY.MAX_JSON_SIZE,
  strict: true
}));

// REQUEST TIMEOUT
app.use((req, res, next) => {
  res.setTimeout(15000, () => {
    if (!res.headersSent) {
      res.status(408).json({
        success: false,
        message: "Request timeout."
      });
    }
  });

  next();
});

// RATE LIMIT
const limiter = rateLimit({
  windowMs: CONFIG.SECURITY.RATE_LIMIT_WINDOW,
  limit: CONFIG.SECURITY.RATE_LIMIT,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Try again later."
  }
});

app.use(limiter);

// MAIN ROUTE
app.get("/", (req, res) => {
  res.json({
    name: CONFIG.BRAND.NAME,
    title: CONFIG.BRAND.FULL_NAME,
    status: "ONLINE",
    version: CONFIG.SYSTEM.VERSION,
    message: "Security Platform is Running!"
  });
});

// HEALTH CHECK
app.get("/health", (req, res) => {
  res.json({
    status: "HEALTHY",
    brand: CONFIG.BRAND.NAME,
    uptime: Math.floor(process.uptime()),
    time: new Date().toISOString()
  });
});

// API ROUTES
app.use("/api/health", healthRoutes);
app.use("/api/security", securityRoutes);

// NOT FOUND
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

// ERROR HANDLER
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error("[DENU ERROR]", err.message);

  const status = err.status === 413
    ? 413
    : err.status === 400
      ? 400
      : 500;

  res.status(status).json({
    success: false,
    message: status === 500
      ? "Internal server error."
      : "Invalid request."
  });
});

// START SERVER
const server = app.listen(PORT, () => {
  console.log("====================================");
  console.log("       𝐃𝐄𝐍𝐔 🌐❗");
  console.log("     ANTI-BUG SECURITY SYSTEM");
  console.log("====================================");
  console.log("Server: ONLINE");
  console.log(`Port: ${PORT}`);
  console.log("====================================");
});

// GRACEFUL SHUTDOWN
function shutdown(signal) {
  console.log(`[DENU] ${signal} received. Shutting down...`);

  server.close(() => {
    console.log("[DENU] Server closed safely.");
    process.exit(0);
  });

  setTimeout(() => {
    console.error("[DENU] Shutdown timeout.");
    process.exit(1);
  }, 10000).unref();
}

process.once("SIGTERM", () => shutdown("SIGTERM"));
process.once("SIGINT", () => shutdown("SIGINT"));
module.exports = app;
