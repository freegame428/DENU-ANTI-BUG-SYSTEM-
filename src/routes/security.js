
const express = require("express");

const {
  createSHA256,
  checkFileExtension,
  checkURL,
  analyzeText
} = require("../security");

const router = express.Router();

// 🔐 SHA-256 HASH CHECK
router.post("/hash", (req, res) => {
  try {
    const { text } = req.body || {};

    if (typeof text !== "string" || text.length > 100000) {
      return res.status(400).json({
        success: false,
        message: "Invalid text input."
      });
    }

    const hash = createSHA256(
      Buffer.from(text, "utf8")
    );

    return res.json({
      success: true,
      brand: "𝐃𝐄𝐍𝐔 🌐❗",
      algorithm: "SHA-256",
      hash
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Hash generation failed."
    });
  }
});

// 📁 FILE EXTENSION CHECK
router.post("/file-check", (req, res) => {
  const { filename } = req.body || {};

  if (
    typeof filename !== "string" ||
    filename.length === 0 ||
    filename.length > 255
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid filename."
    });
  }

  return res.json({
    success: true,
    brand: "𝐃𝐄𝐍𝐔 🌐❗",
    result: checkFileExtension(filename),
    note: "This is not a malware scan."
  });
});

// 🔗 URL CHECK
router.post("/url-check", (req, res) => {
  const { url } = req.body || {};

  if (typeof url !== "string" || url.length > 2048) {
    return res.status(400).json({
      success: false,
      message: "Invalid URL."
    });
  }

  return res.json({
    success: true,
    brand: "𝐃𝐄𝐍𝐔 🌐❗",
    result: checkURL(url),
    note: "Basic URL validation only. VirusTotal is not connected yet."
  });
});

// 🚨 SUSPICIOUS TEXT CHECK
router.post("/text-check", (req, res) => {
  const { text } = req.body || {};

  if (typeof text !== "string" || text.length > 10000) {
    return res.status(400).json({
      success: false,
      message: "Invalid text input."
    });
  }

  return res.json({
    success: true,
    brand: "𝐃𝐄𝐍𝐔 🌐❗",
    result: analyzeText(text),
    note: "Basic pattern analysis only."
  });
});

module.exports = router;
