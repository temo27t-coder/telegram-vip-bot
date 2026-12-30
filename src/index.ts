import "dotenv/config";
import { Bot } from "grammy";
import { setupBot } from "./bot.js";

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error("Missing BOT_TOKEN in .env file.");
  process.exit(1);
}

const bot = new Bot(token);
setupBot(bot);

// Graceful shutdown
process.once("SIGINT", () => bot.stop());
process.once("SIGTERM", () => bot.stop());

console.log("Starting Telegram bot...");
bot.start({
  onStart: async (botInfo) => {
    await bot.api.setMyCommands([
      { command: "start", description: "Welcome & language selection" },
      { command: "options", description: "Main menu (Register VIP / Change IB)" },
      { command: "language", description: "Change language" },
      { command: "help", description: "Show available commands" },
    ]);
    console.log(`Bot @${botInfo.username} is running!`);
  },
});
