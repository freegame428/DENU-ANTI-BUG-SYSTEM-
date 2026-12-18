
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const CONFIG = require("./config");
const healthRoutes = require("./routes/health");
const securityRoutes = require("./routes/security");

const app = express();
const PORT = process.env.PORT || 3000;

// 🔐 BASIC SECURITY
app.disable("x-powered-by");
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// 🚦 RATE LIMIT
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

// 🏠 MAIN ROUTE
app.get("/", (req, res) => {
  res.json({
    name: "𝐃𝐄𝐍𝐔 🌐❗",
    title: "DENU ANTI-BUG SECURITY SYSTEM",
    status: "ONLINE",
    version: CONFIG.SYSTEM.VERSION,
    message: "Security Platform is Running!"
  });
});

// ❤️ HEALTH CHECK
app.get("/health", (req, res) => {
  res.json({
    status: "HEALTHY",
    brand: "𝐃𝐄𝐍𝐔 🌐❗",
    time: new Date().toISOString()
  });
});

// 🩺 HEALTH API ROUTES
app.use("/api/health", healthRoutes);

// 🛡️ SECURITY API ROUTES
app.use("/api/security", securityRoutes);

// ❌ NOT FOUND
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found."
  });
});

// ⚠️ ERROR HANDLER
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});

// 🚀 START SERVER
app.listen(PORT, () => {
  console.log("");
  console.log("====================================");
  console.log("       𝐃𝐄𝐍𝐔 🌐❗");
  console.log("     ANTI-BUG SECURITY SYSTEM");
  console.log("====================================");
  console.log("🛡️ Server: ONLINE");
  console.log(`🚀 Port: ${PORT}`);
  console.log("====================================");
});
