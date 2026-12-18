
const CONFIG = require("../config");

const BRAND = CONFIG.BRAND.NAME;
const FOOTER = CONFIG.BRAND.FOOTER;

function line() {
  return "━━━━━━━━━━━━━━━━━━━━";
}

function title(text) {
  return `🛡️ ${text.toUpperCase()}`;
}

function formatMessage(content) {
  return [
    line(),
    `          ${BRAND}`,
    line(),
    "",
    content,
    "",
    line(),
    FOOTER,
    line()
  ].join("\n");
}

function formatMenu(commands) {
  return formatMessage([
    "⚡ MAIN MENU",
    "",
    "╭━━━『 🛡️ SECURITY 』━━━╮",
    "┃ 🔹 .status",
    "┃ 🔹 .report",
    "┃ 🔹 .info",
    "╰━━━━━━━━━━━━━━━━━━╯",
    "",
    "╭━━━『 ⚙️ SYSTEM 』━━━━╮",
    "┃ 🔹 .menu",
    "┃ 🔹 .alive",
    "┃ 🔹 .ping",
    "┃ 🔹 .uptime",
    "┃ 🔹 .version",
    "┃ 🔹 .owner",
    "┃ 🔹 .help",
    "┃ 🔹 .pair",
    "╰━━━━━━━━━━━━━━━━━━╯",
    "",
    "📵 ANTI-CALL: Manageable",
    "🔗 ANTI-LINK: Planned",
    "🦠 FILE SCANNER: Planned",
    "",
    "✨ Secure your digital world!"
  ].join("\n"));
}

function formatStatus(status) {
  return formatMessage([
    title("System Status"),
    "",
    `🌐 Status: ${status}`,
    `📦 Version: ${CONFIG.SYSTEM.VERSION}`,
    `👑 Brand: ${BRAND}`
  ].join("\n"));
}

function formatAlive(uptime) {
  return formatMessage([
    "🚀 SYSTEM IS ALIVE!",
    "",
    "🟢 Status: ONLINE",
    `⏱️ Uptime: ${uptime}`,
    "🛡️ Security Platform: Running"
  ].join("\n"));
}

function formatError(message) {
  return formatMessage([
    "⚠️ SYSTEM NOTICE",
    "",
    message
  ].join("\n"));
}

module.exports = {
  line,
  title,
  formatMessage,
  formatMenu,
  formatStatus,
  formatAlive,
  formatError
};
