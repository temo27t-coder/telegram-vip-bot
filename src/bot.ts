import { Bot } from "grammy";
import {
  clearUserStep,
  getUserStep,
  registerCommands,
  sendChangeIbFlow,
  sendLanguageMenu,
  sendRegisterExnessCheck,
  verifyAndReply,
} from "./commands/index.js";
import { getUserLanguage, MESSAGES } from "./i18n/messages.js";

export interface BotStateStore {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

const PAUSED_KEY = "registration_paused";
let registrationPaused = false;

function isAdmin(userId?: number): boolean {
  const adminChatId = process.env.ADMIN_CHAT_ID?.trim();
  return Boolean(adminChatId && userId !== undefined && String(userId) === adminChatId);
}

export function setupBot(bot: Bot, stateStore?: BotStateStore): void {
  const isRegistrationPaused = async (): Promise<boolean> => {
    if (stateStore) {
      return (await stateStore.get(PAUSED_KEY)) === "1";
    }
    return registrationPaused;
  };

  const setRegistrationPaused = async (paused: boolean): Promise<void> => {
    registrationPaused = paused;
    if (stateStore) {
      await stateStore.put(PAUSED_KEY, paused ? "1" : "0");
    }
  };

  // When registration is paused, block every inline button except language selection
  bot.use(async (ctx, next) => {
    const callbackData = ctx.callbackQuery?.data;
    if (
      callbackData !== undefined &&
      !callbackData.startsWith("lang:") &&
      (await isRegistrationPaused())
    ) {
      const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
      await ctx.answerCallbackQuery();
      await ctx.reply(MESSAGES[lang].registrationPaused, {
        parse_mode: "HTML",
      });
      return;
    }
    await next();
  });

  // Register slash commands and inline button callbacks
  registerCommands(bot);

  // Log channel ID when a post is made in a channel where the bot is admin
  bot.on("channel_post", (ctx) => {
    console.log(
      `Channel post from chat ID: ${ctx.chat.id} (${ctx.chat.title ?? "Untitled"})`
    );
  });

  // Handle persistent bottom menu buttons, admin pause/resume, and multi-step input
  bot.on("message:text", async (ctx) => {
    const text = ctx.message.text.trim();
    const lower = text.toLowerCase();
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);

    if (isAdmin(ctx.from?.id)) {
      if (lower === "pause registration") {
        await setRegistrationPaused(true);
        await ctx.reply("⏸ Registration is now paused.");
        return;
      }
      if (lower === "resume registration") {
        await setRegistrationPaused(false);
        await ctx.reply("▶️ Registration has been resumed.");
        return;
      }
    }

    const allMessages = Object.values(MESSAGES);
    if (allMessages.some((m) => m.registerButton === text)) {
      clearUserStep(ctx.from?.id);
      if (await isRegistrationPaused()) {
        await ctx.reply(MESSAGES[lang].registrationPaused, { parse_mode: "HTML" });
        return;
      }
      await sendRegisterExnessCheck(ctx, lang);
      return;
    }
    if (allMessages.some((m) => m.changeIbPartnerButton === text)) {
      clearUserStep(ctx.from?.id);
      if (await isRegistrationPaused()) {
        await ctx.reply(MESSAGES[lang].registrationPaused, { parse_mode: "HTML" });
        return;
      }
      await sendChangeIbFlow(ctx, lang);
      return;
    }
    if (allMessages.some((m) => m.languageButton === text)) {
      clearUserStep(ctx.from?.id);
      await sendLanguageMenu(ctx);
      return;
    }
    if (allMessages.some((m) => m.helpButton === text)) {
      clearUserStep(ctx.from?.id);
      await ctx.reply(MESSAGES[lang].help, {
        parse_mode: "HTML",
        reply_markup: {
          keyboard: [
            [
              { text: MESSAGES[lang].registerButton },
              { text: MESSAGES[lang].changeIbPartnerButton },
            ],
            [
              { text: MESSAGES[lang].languageButton },
              { text: MESSAGES[lang].helpButton },
            ],
          ],
          resize_keyboard: true,
          is_persistent: true,
        },
      });
      return;
    }

    const step = getUserStep(ctx.from?.id);
    if (step && ctx.from) {
      clearUserStep(ctx.from.id);
      if (await isRegistrationPaused()) {
        await ctx.reply(MESSAGES[lang].registrationPaused, { parse_mode: "HTML" });
        return;
      }
      await verifyAndReply(ctx, lang, text);
    }
  });

  // Global error handler
  bot.catch((err) => {
    console.error(
      `Error while handling update ${err.ctx.update.update_id}:`,
      err.error
    );
  });
}
