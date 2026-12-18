
const crypto = require("crypto");

const SUSPICIOUS_EXTENSIONS = [
  ".exe", ".apk", ".bat", ".cmd",
  ".scr", ".msi", ".vbs", ".js"
];

const BLOCKED_PROTOCOLS = [
  "javascript:",
  "data:",
  "file:",
  "vbscript:"
];

function createSHA256(buffer) {
  if (!Buffer.isBuffer(buffer)) {
    throw new TypeError("Input must be a Buffer");
  }

  return crypto
    .createHash("sha256")
    .update(buffer)
    .digest("hex");
}

function checkFileExtension(filename) {
  if (typeof filename !== "string") {
    return {
      suspicious: true,
      reason: "Invalid filename"
    };
  }

  const extension = filename
    .toLowerCase()
    .slice(filename.lastIndexOf("."));

  return {
    suspicious: SUSPICIOUS_EXTENSIONS.includes(extension),
    extension,
    reason: SUSPICIOUS_EXTENSIONS.includes(extension)
      ? "Potentially risky file extension"
      : "No flagged extension detected"
  };
}

function checkURL(input) {
  if (typeof input !== "string" || input.length > 2048) {
    return {
      safe: false,
      reason: "Invalid or oversized URL"
    };
  }

  try {
    const url = new URL(input);

    if (!["http:", "https:"].includes(url.protocol)) {
      return {
        safe: false,
        reason: "Unsupported URL protocol"
      };
    }

    if (
      url.username ||
      url.password ||
      url.hostname === "localhost" ||
      url.hostname.endsWith(".local")
    ) {
      return {
        safe: false,
        reason: "URL requires additional security review"
      };
    }

    return {
      safe: true,
      hostname: url.hostname,
      reason: "No basic URL warning detected"
    };
  } catch {
    return {
      safe: false,
      reason: "Invalid URL"
    };
  }
}

function analyzeText(text) {
  if (typeof text !== "string") {
    return {
      suspicious: false,
      reason: "Invalid text input"
    };
  }

  const patterns = [
    /verify.{0,30}password/i,
    /send.{0,20}otp/i,
    /account.{0,20}suspended/i,
    /claim.{0,20}prize/i,
    /urgent.{0,20}payment/i
  ];

  const matches = patterns.some(pattern => pattern.test(text));

  return {
    suspicious: matches,
    reason: matches
      ? "Potential scam indicators detected"
      : "No configured scam indicators detected"
  };
}

module.exports = {
  createSHA256,
  checkFileExtension,
  checkURL,
  analyzeText
};
