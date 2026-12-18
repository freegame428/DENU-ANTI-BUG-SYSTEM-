
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.get("/", (req, res) => {
  res.json({
    name: "𝘿𝙀𝙉𝙐™",
    title: "⚡ ANTI-BUG SECURITY SYSTEM ⚡",
    status: "ONLINE 🟢",
    version: "1.0.0",
    message: "🛡️ Security Platform is Running!"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "HEALTHY 🟢",
    time: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log("");
  console.log("╔══════════════════════════════════╗");
  console.log("║                                  ║");
  console.log("║       👑 𝘿𝙀𝙉𝙐™ 👑              ║");
  console.log("║                                  ║");
  console.log("║     ⚡ ANTI-BUG SYSTEM ⚡         ║");
  console.log("║                                  ║");
  console.log("║  🛡️ SECURITY: INITIALIZING       ║");
  console.log("║  🌐 SERVER: ONLINE               ║");
  console.log("║  🚀 VERSION: 1.0.0               ║");
  console.log("║                                  ║");
  console.log("║  💎 POWERED BY 𝘿𝙀𝙉𝙐™           ║");
  console.log("║                                  ║");
  console.log("╚══════════════════════════════════╝");
  console.log("");
  console.log(`🚀 Server running on port ${PORT}`);
});
