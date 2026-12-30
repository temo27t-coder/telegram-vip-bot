import { Bot, Context, InlineKeyboard, Keyboard } from "grammy";
import {
  getUserLanguage,
  isLanguageCode,
  LanguageCode,
  MESSAGES,
  setUserLanguage,
  SUPPORTED_LANGUAGES,
} from "../i18n/messages.js";
import { checkExnessAffiliation } from "../services/exness.js";

export type UserStep = "awaiting_exness_register" | "awaiting_exness_ib_change";

const userSteps = new Map<number, UserStep>();
const lastCheckedEmails = new Map<number, string>();
const lastWelcomeMessages = new Map<
  number,
  { chatId: number; messageId: number }
>();

async function deleteLastWelcomeMessage(ctx: Context): Promise<void> {
  if (!ctx.from) return;
  const prev = lastWelcomeMessages.get(ctx.from.id);
  if (prev) {
    lastWelcomeMessages.delete(ctx.from.id);
    await ctx.api.deleteMessage(prev.chatId, prev.messageId).catch(() => { });
  }
}

export function getUserStep(userId?: number): UserStep | undefined {
  if (!userId) return undefined;
  return userSteps.get(userId);
}

export function setUserStep(userId: number, step: UserStep): void {
  userSteps.set(userId, step);
}

export function clearUserStep(userId?: number): void {
  if (userId) {
    userSteps.delete(userId);
  }
}

export function buildLanguageKeyboard(): InlineKeyboard {
  const keyboard = new InlineKeyboard();
  SUPPORTED_LANGUAGES.forEach((lang, index) => {
    keyboard.text(lang.label, `lang:${lang.code}`);
    if (index % 2 === 1 && index < SUPPORTED_LANGUAGES.length - 1) {
      keyboard.row();
    }
  });
  return keyboard;
}

export function buildOptionsKeyboard(lang: LanguageCode): InlineKeyboard {
  return new InlineKeyboard().text(
    MESSAGES[lang].registerButton,
    "action:register"
  );
}

export function buildMainReplyKeyboard(lang: LanguageCode): Keyboard {
  return new Keyboard()
    .text(MESSAGES[lang].registerButton)
    .text(MESSAGES[lang].changeIbPartnerButton)
    .row()
    .text(MESSAGES[lang].languageButton)
    .text(MESSAGES[lang].helpButton)
    .resized()
    .persistent();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function notifyAdmin(ctx: Context, text: string): Promise<void> {
  const adminChatId = process.env.ADMIN_CHAT_ID?.trim();
  if (!adminChatId) return;
  await ctx.api
    .sendMessage(adminChatId, `🚨 <b>Bot Error</b>\n${escapeHtml(text)}`, {
      parse_mode: "HTML",
    })
    .catch((err) => console.error("Failed to notify admin:", err));
}

export async function sendLanguageMenu(ctx: Context): Promise<void> {
  const name = escapeHtml(ctx.from?.first_name ?? "there");

  const caption = [
    `👋 <b>Welcome, ${name}!</b>`,
    "",
    "Please choose your preferred language below to get started with <b>VIP Registration</b> and <b>Exness IB Verification</b>.",
  ].join("\n");

  const welcomePhotoFileId = process.env.WELCOME_BANNER_FILE_ID?.trim();
  if (welcomePhotoFileId) {
    try {
      await ctx.replyWithPhoto(welcomePhotoFileId, {
        caption,
        parse_mode: "HTML",
        reply_markup: buildLanguageKeyboard(),
      });
      return;
    } catch (err) {
      console.error("Failed to send WELCOME_BANNER_FILE_ID:", err);
      await notifyAdmin(ctx, `WELCOME_BANNER_FILE_ID failed: ${err}`);
    }
  }
  await ctx.reply(caption, {
    parse_mode: "HTML",
    reply_markup: buildLanguageKeyboard(),
  });
}

export async function sendOptionsMenu(
  ctx: Context,
  lang: LanguageCode
): Promise<void> {
  const sent = await ctx.reply(MESSAGES[lang].optionsTitle, {
    parse_mode: "HTML",
    reply_markup: buildOptionsKeyboard(lang),
  });
  if (ctx.from) {
    lastWelcomeMessages.set(ctx.from.id, {
      chatId: sent.chat.id,
      messageId: sent.message_id,
    });
  }
}

export async function sendRegisterExnessCheck(
  ctx: Context,
  lang: LanguageCode
): Promise<void> {
  if (await isUserInVipChannel(ctx)) {
    await ctx.reply(MESSAGES[lang].alreadyInVipChannel, {
      parse_mode: "HTML",
      reply_markup: buildMainReplyKeyboard(lang),
    });
    return;
  }

  const exnessCheckKeyboard = new InlineKeyboard()
    .text(MESSAGES[lang].noExnessButton, "action:has_exness_no")
    .row()
    .text(MESSAGES[lang].yesHasExnessButton, "action:has_exness_yes")
    .row()
    .text(MESSAGES[lang].cancelButton, "action:cancel_register");

  await ctx.reply(MESSAGES[lang].exnessAccountQuestion, {
    parse_mode: "HTML",
    reply_markup: exnessCheckKeyboard,
  });
}

export async function sendChangeIbFlow(
  ctx: Context,
  lang: LanguageCode
): Promise<void> {
  clearUserStep(ctx.from?.id);
  const ibKeyboard = new InlineKeyboard()
    .text(MESSAGES[lang].continueButton, "action:continue_ib_change")
    .row()
    .text(MESSAGES[lang].cancelButton, "action:cancel_register");
  const ibVideoFileId = process.env.HOW_TO_CHANGE_IB_FILE_ID?.trim();
  if (ibVideoFileId) {
    try {
      await ctx.replyWithVideo(ibVideoFileId, {
        caption: MESSAGES[lang].changeIbInstructions,
        parse_mode: "HTML",
        reply_markup: ibKeyboard,
      });
      return;
    } catch (err) {
      console.error("Failed to send HOW_TO_CHANGE_IB_FILE_ID:", err);
      await notifyAdmin(ctx, `HOW_TO_CHANGE_IB_FILE_ID failed: ${err}`);
    }
  }
  await ctx.reply(MESSAGES[lang].changeIbInstructions, {
    parse_mode: "HTML",
    reply_markup: ibKeyboard,
  });
}

async function isUserInVipChannel(ctx: Context): Promise<boolean> {
  const vipChannelId = process.env.VIP_CHANNEL_ID?.trim();
  if (!vipChannelId || !ctx.from) return false;

  try {
    const member = await ctx.api.getChatMember(vipChannelId, ctx.from.id);
    return ["creator", "administrator", "member", "restricted"].includes(
      member.status
    );
  } catch (err) {
    console.error("Failed to check VIP channel membership:", err);
    return false;
  }
}

async function sendQualifiedResult(
  ctx: Context,
  lang: LanguageCode
): Promise<void> {
  if (await isUserInVipChannel(ctx)) {
    await ctx.reply(MESSAGES[lang].alreadyInVipChannel, {
      parse_mode: "HTML",
      reply_markup: buildMainReplyKeyboard(lang),
    });
    return;
  }

  const vipChannelId = process.env.VIP_CHANNEL_ID?.trim();
  let inviteMarkup: InlineKeyboard | undefined;

  if (vipChannelId) {
    try {
      const invite = await ctx.api.createChatInviteLink(vipChannelId, {
        member_limit: 1,
        expire_date: Math.floor(Date.now() / 1000) + 86400,
      });
      inviteMarkup = new InlineKeyboard().url(
        MESSAGES[lang].joinVipChannelButton,
        invite.invite_link
      );
    } catch (err) {
      console.error("Failed to create VIP channel invite link:", err);
    }
  }

  if (!inviteMarkup) {
    await ctx.reply(
      `${MESSAGES[lang].verifyVerifiedAll}\n\n⚠️ ${MESSAGES[lang].inviteLinkUnavailable}`,
      {
        parse_mode: "HTML",
        reply_markup: buildMainReplyKeyboard(lang),
      }
    );
    return;
  }

  await ctx.reply(MESSAGES[lang].verifyVerifiedAll, {
    parse_mode: "HTML",
    reply_markup: inviteMarkup,
  });
}

function buildRetryKeyboard(lang: LanguageCode, email?: string): InlineKeyboard {
  const retryData =
    email && Buffer.byteLength(`r:${email}`, "utf8") <= 64
      ? `r:${email}`
      : "action:retry_verify";
  return new InlineKeyboard()
    .text(MESSAGES[lang].retryButton, retryData)
    .text(MESSAGES[lang].changeButton, "action:change_exness_account")
    .row()
    .text(MESSAGES[lang].changeIbPartnerButton, "action:change_ib_partner");
}

export async function verifyAndReply(
  ctx: Context,
  lang: LanguageCode,
  email: string
): Promise<void> {
  if (ctx.from) {
    lastCheckedEmails.set(ctx.from.id, email);
  }

  const check = await checkExnessAffiliation(email);
  const qualified = Boolean(
    check.checked && check.affiliated && check.meetsMinBalance
  );

  if (qualified) {
    await sendQualifiedResult(ctx, lang);
    return;
  }

  const resultMessage = check.checked
    ? !check.affiliated
      ? MESSAGES[lang].verifyNotAffiliated
      : MESSAGES[lang].verifyBalanceNotMet
    : MESSAGES[lang].verifyUnavailable;

  await ctx.reply(resultMessage, {
    parse_mode: "HTML",
    reply_markup: buildRetryKeyboard(lang, email),
  });
}

/**
 * Register bot commands and interactive button callbacks.
 */
export function registerCommands(bot: Bot): void {
  bot.command("start", async (ctx) => {
    clearUserStep(ctx.from?.id);
    await sendLanguageMenu(ctx);
  });

  bot.command("language", async (ctx) => {
    clearUserStep(ctx.from?.id);
    await sendLanguageMenu(ctx);
  });

  bot.command("options", async (ctx) => {
    clearUserStep(ctx.from?.id);
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await sendOptionsMenu(ctx, lang);
  });

  bot.callbackQuery(/^lang:(.+)$/, async (ctx) => {
    const code = ctx.match[1];
    if (!isLanguageCode(code)) {
      await ctx.answerCallbackQuery({ text: "Unsupported language." });
      return;
    }

    if (ctx.from) {
      setUserLanguage(ctx.from.id, code);
      clearUserStep(ctx.from.id);
    }

    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await ctx.reply("🌐", {
      disable_notification: true,
      reply_markup: buildMainReplyKeyboard(code),
    });
    await sendOptionsMenu(ctx, code);
  });

  bot.callbackQuery("action:register", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.answerCallbackQuery();
    await ctx.editMessageReplyMarkup({ reply_markup: undefined }).catch(() => { });
    if (await isUserInVipChannel(ctx)) {
      await ctx.reply(MESSAGES[lang].alreadyInVipChannel, {
        parse_mode: "HTML",
        reply_markup: buildMainReplyKeyboard(lang),
      });
      return;
    }
    const exnessCheckKeyboard = new InlineKeyboard()
      .text(MESSAGES[lang].noExnessButton, "action:has_exness_no")
      .row()
      .text(MESSAGES[lang].yesHasExnessButton, "action:has_exness_yes")
      .row()
      .text(MESSAGES[lang].cancelButton, "action:cancel_register");
    await ctx.reply(MESSAGES[lang].exnessAccountQuestion, {
      parse_mode: "HTML",
      reply_markup: exnessCheckKeyboard,
    });
  });

  bot.callbackQuery("action:has_exness_yes", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await deleteLastWelcomeMessage(ctx);
    await sendChangeIbFlow(ctx, lang);
  });

  bot.callbackQuery("action:has_exness_no", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await deleteLastWelcomeMessage(ctx);

    const vipKeyboard = new InlineKeyboard()
      .text(MESSAGES[lang].cancelButton, "action:cancel_register")
      .text(MESSAGES[lang].continueRegisterButton, "action:continue_register");

    const partnerPhotoFileId = process.env.PARTNER_CODE_GUIDE_FILE_ID?.trim();
    if (partnerPhotoFileId) {
      try {
        await ctx.replyWithPhoto(partnerPhotoFileId, {
          caption: MESSAGES[lang].registeredSuccess,
          parse_mode: "HTML",
          reply_markup: vipKeyboard,
        });
        return;
      } catch (err) {
        console.error("Failed to send PARTNER_CODE_GUIDE_FILE_ID:", err);
        await notifyAdmin(ctx, `PARTNER_CODE_GUIDE_FILE_ID failed: ${err}`);
      }
    }
    await ctx.reply(MESSAGES[lang].registeredSuccess, {
      parse_mode: "HTML",
      reply_markup: vipKeyboard,
    });
  });

  bot.callbackQuery("action:cancel_register", async (ctx) => {
    clearUserStep(ctx.from?.id);
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await deleteLastWelcomeMessage(ctx);
    await sendOptionsMenu(ctx, lang);
  });

  bot.callbackQuery("action:continue_register", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    if (ctx.from) {
      setUserStep(ctx.from.id, "awaiting_exness_register");
    }
    await ctx.answerCallbackQuery();
    await ctx.editMessageReplyMarkup({ reply_markup: undefined }).catch(() => { });
    await ctx.reply(MESSAGES[lang].ibAutoCheckInsight, {
      parse_mode: "HTML",
      reply_markup: {
        force_reply: true,
        input_field_placeholder: MESSAGES[lang].exnessInputPlaceholder,
      },
    });
  });

  bot.callbackQuery("action:change_ib_partner", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await sendChangeIbFlow(ctx, lang);
  });

  bot.callbackQuery("action:continue_ib_change", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });

    if (ctx.from) {
      setUserStep(ctx.from.id, "awaiting_exness_ib_change");
    }
    await ctx.reply(MESSAGES[lang].ibAutoCheckInsight, {
      parse_mode: "HTML",
      reply_markup: {
        force_reply: true,
        input_field_placeholder: MESSAGES[lang].exnessInputPlaceholder,
      },
    });
  });

  bot.callbackQuery("action:change_exness_account", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    if (ctx.from) {
      setUserStep(ctx.from.id, "awaiting_exness_ib_change");
    }
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await ctx.reply(MESSAGES[lang].askExnessId, {
      parse_mode: "HTML",
      reply_markup: {
        force_reply: true,
        input_field_placeholder: MESSAGES[lang].exnessInputPlaceholder,
      },
    });
  });

  bot.callbackQuery("action:confirm_ib_change", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await sendOptionsMenu(ctx, lang);
  });

  bot.callbackQuery(/^r:(.+)$/, async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    const email = ctx.match[1];
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });
    await verifyAndReply(ctx, lang, email);
  });

  bot.callbackQuery("action:retry_verify", async (ctx) => {
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    const email = ctx.from ? lastCheckedEmails.get(ctx.from.id) : undefined;
    await ctx.answerCallbackQuery();
    await ctx.deleteMessage().catch(() => { });

    if (!email) {
      await ctx.reply(MESSAGES[lang].verifyUnavailable, {
        parse_mode: "HTML",
        reply_markup: buildRetryKeyboard(lang),
      });
      return;
    }

    await verifyAndReply(ctx, lang, email);
  });

  bot.command("help", async (ctx) => {
    clearUserStep(ctx.from?.id);
    const lang = getUserLanguage(ctx.from?.id, ctx.from?.language_code);
    await ctx.reply(MESSAGES[lang].help, {
      parse_mode: "HTML",
      reply_markup: buildMainReplyKeyboard(lang),
    });
  });
}
