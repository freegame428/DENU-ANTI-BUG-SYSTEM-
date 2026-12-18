
const CONFIG = Object.freeze({
  BRAND: {
    NAME: "𝐃𝐄𝐍𝐔 🌐❗",
    FULL_NAME: "𝐃𝐄𝐍𝐔 🌐❗ ANTI-BUG SYSTEM",
    SLOGAN: "NO CRASH DAMAGE. MAXIMUM POSSIBLE PROTECTION.",
    FOOTER: "🛡️ Powered by 𝐃𝐄𝐍𝐔 🌐❗"
  },

  SYSTEM: {
    VERSION: "1.0.0",
    PORT: process.env.PORT || 3000,
    TIMEZONE: "Asia/Colombo"
  },

  FEATURES: {
    ANTI_BUG: true,
    ANTI_CRASH: true,
    ANTI_SPAM: true,
    ANTI_LINK: true,
    ANTI_CALL: false,
    VIRUSTOTAL: false,
    FILE_SCANNER: false,
    SECURITY_ALERTS: true,
    SECURITY_REPORTS: true,
    ADMIN_PANEL: true,
    WHATSAPP_CONNECTION: false
  },

  MENU: {
    BANNER: true,
    STYLISH_TEXT: true,
    EMOJIS: true,
    SHOW_VERSION: true
  },

  SECURITY: {
    RATE_LIMIT: 100,
    RATE_LIMIT_WINDOW: 900000,
    MAX_JSON_SIZE: "1mb"
  },

  COMMANDS: [
    "menu",
    "alive",
    "ping",
    "status",
    "uptime",
    "version",
    "owner",
    "help",
    "info",
    "report",
    "pair"
  ]
});

module.exports = CONFIG;
