
const express = require("express");
const os = require("os");
const CONFIG = require("../config");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    brand: CONFIG.BRAND.NAME,
    system: CONFIG.BRAND.FULL_NAME,
    status: "ONLINE 🟢",
    version: CONFIG.SYSTEM.VERSION,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    platform: os.platform(),
    nodeVersion: process.version,
    message: "🛡️ Security platform is responding."
  });
});

router.get("/ready", (req, res) => {
  res.json({
    success: true,
    ready: true,
    service: CONFIG.BRAND.NAME,
    message: "🚀 System is ready."
  });
});

module.exports = router;
