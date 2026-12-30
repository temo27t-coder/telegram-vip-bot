import { Bot, webhookCallback } from "grammy";
import { BotStateStore, setupBot } from "./bot.js";

export interface WorkerEnv {
  BOT_TOKEN: string;
  WEBHOOK_SECRET?: string;
  BOT_STATE?: BotStateStore;
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return Response.json({ ok: true, service: "telegram-vip-bot" });
    }

    if (request.method === "POST" && (url.pathname === "/" || url.pathname === "/webhook")) {
      const token = env.BOT_TOKEN?.trim();
      if (!token) {
        console.error(JSON.stringify({ level: "error", msg: "Missing BOT_TOKEN secret" }));
        return new Response("Missing BOT_TOKEN", { status: 500 });
      }
      const bot = new Bot(token);
      setupBot(bot, env.BOT_STATE);
      const handle = webhookCallback(bot, "cloudflare-mod", {
        secretToken: env.WEBHOOK_SECRET?.trim() || undefined,
      });
      return handle(request);
    }

    return new Response("Not Found", { status: 404 });
  },
};
