import { CONFIG } from "../config.js";

export type LanguageCode = "en" | "am" | "ru" | "ar";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "🇺🇸 English" },
  { code: "am", label: "🇪🇹 አማርኛ" },
  { code: "ru", label: "🇷🇺 Русский" },
  { code: "ar", label: "🇸🇦 العربية" },
];

interface BotMessages {
  optionsTitle: string;
  registerButton: string;
  changeIbPartnerButton: string;
  languageButton: string;
  helpButton: string;
  exnessAccountQuestion: string;
  yesHasExnessButton: string;
  noExnessButton: string;
  cancelButton: string;
  retryButton: string;
  changeButton: string;
  continueButton: string;
  continueRegisterButton: string;
  joinVipChannelButton: string;
  registeredSuccess: string;
  changeIbInstructions: string;
  ibAutoCheckInsight: string;
  exnessInputPlaceholder: string;
  verifyVerifiedAll: string;
  verifyBalanceNotMet: string;
  verifyNotAffiliated: string;
  verifyUnavailable: string;
  inviteLinkUnavailable: string;
  registrationPaused: string;
  alreadyInVipChannel: string;
  askExnessId: string;
  help: string;
}

export const MESSAGES: Record<LanguageCode, BotMessages> = {
  en: {
    optionsTitle: [
      `<b>Welcome to the ${CONFIG.academyName}! 🚀</b>`,
      "",
      "Ready to build your trading skills? 📈",
      `Join our <b>LIVE trading sessions</b> and learn my exclusive <b>${CONFIG.strategyName}</b> as we analyze and trade the markets together in real time.`,
      "",
      "<b>How to get started</b>",
      `\u2003• <b>New to Exness?</b> Create an account using the button below and fund it with at least ${CONFIG.minDeposit}.`,
      `\u2003• <b>Already have an Exness account?</b> Click the button below, and our team will guide you through switching your IB partner to ${CONFIG.brandName}.`,
      "",
      "🎓 <b>There’s no registration fee!</b> Follow the live sessions, learn the strategy, and take your trading knowledge to the next level.",
    ].join("\n"),
    registerButton: "📝 Register VIP",
    changeIbPartnerButton: "🤝 Change IB Partner",
    languageButton: "🌐 Language",
    helpButton: "❓ Help",
    exnessAccountQuestion: "👇 Please select an option below:",
    yesHasExnessButton: "🤝 Change IB Partner",
    noExnessButton: "🆕 Create Exness Account",
    cancelButton: "❌ Cancel",
    retryButton: "🔄 Retry",
    changeButton: "✏️ Change Email",
    continueButton: "✅ Continue",
    continueRegisterButton: "🔎 Check Registration",
    joinVipChannelButton: "🚀 Join VIP Channel",
    ibAutoCheckInsight: [
      "🔐 <b>One Last Step: Verification</b>",
      "",
      "Before you get access to the channel, we need to confirm that you’ve completed the steps correctly.",
      "",
      "⚙️ <b>This check is automatic, and we will be checking the following:</b>",
      "",
      `\u2003• Your account is linked under the ${CONFIG.brandName} IB`,
      `\u2003• You’ve made the minimum ${CONFIG.minDeposit} deposit`,
      "",
      "📩 <b>Type your Exness email address below to continue.</b>",
    ].join("\n"),
    exnessInputPlaceholder: "you@example.com",
    askExnessId:
      "📩 Please reply with your <b>Exness Email</b> (or tap Cancel):",
    changeIbInstructions: [
      "🔄 <b>How to Change Your Exness IB Partner</b>",
      "",
      `1️⃣ Open Exness Live Chat in your Personal Area (or app).\n2️⃣ Request to change your IB partner.\n3️⃣ Use this partner link:\n${CONFIG.partnerLink}\n4️⃣ Have a minimum deposit of <b>${CONFIG.minDeposit}</b> into your account.`,
    ].join("\n"),
    verifyVerifiedAll: [
      "🔎 <b>Account Verification Status</b>",
      "",
      `🟢 <b>Partner Enrollment:</b> Verified\n🟢 <b>Minimum Balance (${CONFIG.minDeposit}):</b> Confirmed`,
      "",
      "Your account meets all requirements for VIP access.",
    ].join("\n"),
    verifyBalanceNotMet: [
      "🔎 <b>Account Verification Status</b>",
      "",
      `🟢 <b>Partner Enrollment:</b> Verified\n🔴 <b>Minimum Balance (${CONFIG.minDeposit}):</b> Not Met`,
      "",
      `Please ensure your trading account has a balance of at least <b>${CONFIG.minDeposit}</b>, then tap <b>Retry</b>.`,
    ].join("\n"),
    verifyNotAffiliated: [
      "❌ <b>Verification Failed</b>",
      "",
      "🔴 <b>Account is not linked to our IB partner</b>",
      "",
      "⚠️ <b>Why this could happen:</b>",
      `• You forgot to enter our partner code (<code>${CONFIG.partnerCode}</code>) when creating your Exness account.`,
      "• You already had an Exness account and haven't switched your IB partner yet.",
      "• You submitted a partner transfer and it's still processing (⏳ up to <b>3 business days</b>).",
    ].join("\n"),
    verifyUnavailable:
      "⚠️ We couldn't complete the verification right now. Please tap <b>Retry</b> or try again shortly.",
    inviteLinkUnavailable:
      "Your account is verified, but we couldn't generate your VIP invite link right now. Please try again shortly or contact support.",
    registrationPaused:
      "⏸ We are currently not taking in new members. Please try again in the future.",
    alreadyInVipChannel:
      "✅ <b>You are already a member of the VIP channel!</b>\n\nNo new invite link is needed.",
    registeredSuccess: [
      `<b>Please follow the following steps:</b>\n✅ Register with Exness using this link:\n${CONFIG.partnerLink}\n\n🔑 <b>Partner Code:</b> <code>${CONFIG.partnerCode}</code>\n\n✅ Deposit a minimum of <b>${CONFIG.minDeposit}</b> into your trading account.`,
      "",
      "⚠️ <b>Important:</b> Make sure you enter the partner code above <b>when creating your Exness account</b> (see screenshot).\nLeaving it blank will delay your registration to the VIP channel as Exness takes up to <b>3 business days</b> to add you to our IB program.",
    ].join("\n"),
    help: [
      "<b>Available commands:</b>",
      "/start - Welcome message &amp; language selection\n/options - Show main options (Register VIP / Change IB Partner)\n/language - Change language\n/help - Show this help text",
    ].join("\n"),
  },
  am: {
    optionsTitle: [
      `<b>ወደ ${CONFIG.academyName} እንኳን በደህና መጡ! 🚀</b>`,
      "",
      "የንግድ ክህሎትዎን ለማሳደግ ዝግጁ ነዎት? 📈",
      `የ<b>ቀጥታ የንግድ ክፍለ ጊዜያችንን</b> ይቀላቀሉ እና ገበያውን በጋራ እየተነተንን እና እየነገድን ልዩ የሆነውን የ<b>${CONFIG.strategyName}</b> ስትራቴጂዬን በቀጥታ ይማሩ።`,
      "",
      "<b>እንዴት መጀመር እንደሚቻል</b>",
      `\u2003• <b>ለExness አዲስ ነዎት?</b> ከታች ያለውን ቁልፍ በመጠቀም መለያ ይፍጠሩ እና ቢያንስ ${CONFIG.minDeposit} ያስገቡ።`,
      `\u2003• <b>ቀድሞውኑ የExness መለያ አለዎት?</b> ከታች ያለውን ቁልፍ ይጫኑ፤ ቡድናችን የIB አጋርዎን ወደ ${CONFIG.brandName} እንዴት መቀየር እንደሚችሉ ይመራዎታል።`,
      "",
      "🎓 <b>ምንም የምዝገባ ክፍያ የለም!</b> የቀጥታ ክፍለ ጊዜዎችን ይከታተሉ፣ ስትራቴጂውን ይማሩ እና የንግድ እውቀትዎን ወደ ቀጣይ ደረጃ ያሳድጉ።",
    ].join("\n"),
    registerButton: "📝 VIP ይመዝገቡ",
    changeIbPartnerButton: "🤝 የIB አጋር ቀይር",
    languageButton: "🌐 ቋንቋ",
    helpButton: "❓ እገዛ",
    exnessAccountQuestion: "👇 እባክዎ ከታች አንዱን አማራጭ ይምረጡ፡",
    yesHasExnessButton: "🤝 የIB አጋር ቀይር",
    noExnessButton: "🆕 የExness መለያ ፍጠር",
    cancelButton: "❌ ሰርዝ",
    retryButton: "🔄 እንደገና ሞክር",
    changeButton: "✏️ ኢሜይል ቀይር",
    continueButton: "✅ ቀጥል",
    continueRegisterButton: "🔎 ምዝገባውን አረጋግጥ",
    joinVipChannelButton: "🚀 የVIP ቻናልን ይቀላቀሉ",
    ibAutoCheckInsight: [
      "🔐 <b>የመጨረሻ ደረጃ፡ ማረጋገጫ</b>",
      "",
      "ወደ ቻናሉ መዳረሻ ከማግኘትዎ በፊት ደረጃዎቹን በትክክል ማጠናቀቅዎን ማረጋገጥ አለብን።",
      "",
      "⚙️ <b>ይህ ማረጋገጫ ራስ-ሰር ነው፣ እና የሚከተሉትን እናረጋግጣለን፡</b>",
      "",
      `\u2003• መለያዎ ከ${CONFIG.brandName} IB ጋር መገናኘቱን`,
      `\u2003• ቢያንስ ${CONFIG.minDeposit} ተቀማጭ ማድረግዎን`,
      "",
      "📩 <b>ለመቀጠል ከታች የExness ኢሜይል አድራሻዎን ይጻፉ።</b>",
    ].join("\n"),
    exnessInputPlaceholder: "you@example.com",
    askExnessId:
      "📩 እባክዎ የ<b>Exness ኢሜይልዎን</b> ይላኩ (ወይም ሰርዝን ይጫኑ)፡",
    changeIbInstructions: [
      "🔄 <b>የExness IB አጋርዎን እንዴት መቀየር እንደሚችሉ</b>",
      "",
      `1️⃣ በExness Personal Area (ወይም አፕ) ውስጥ Live Chat ይክፈቱ።\n2️⃣ የIB አጋርዎን ለመቀየር ይጠይቁ።\n3️⃣ ይህን የአጋር ሊንክ ይጠቀሙ፡\n${CONFIG.partnerLink}\n4️⃣ በመለያዎ ውስጥ ቢያንስ <b>${CONFIG.minDeposit}</b> ተቀማጭ (Deposit) ይኑርዎት።`,
    ].join("\n"),
    verifyVerifiedAll: [
      "🔎 <b>የመለያ ማረጋገጫ ሁኔታ</b>",
      "",
      `🟢 <b>የአጋር ምዝገባ፡</b> ተረጋግጧል\n🟢 <b>ዝቅተኛ ቀሪ ሂሳብ (${CONFIG.minDeposit})፡</b> ተሟልቷል`,
      "",
      "መለያዎ ለVIP መዳረሻ ሁሉንም መስፈርቶች ያሟላል።",
    ].join("\n"),
    verifyBalanceNotMet: [
      "🔎 <b>የመለያ ማረጋገጫ ሁኔታ</b>",
      "",
      `🟢 <b>የአጋር ምዝገባ፡</b> ተረጋግጧል\n🔴 <b>ዝቅተኛ ቀሪ ሂሳብ (${CONFIG.minDeposit})፡</b> አልተሟላም`,
      "",
      `እባክዎ በንግድ መለያዎ ውስጥ ቢያንስ <b>${CONFIG.minDeposit}</b> መኖሩን ያረጋግጡና <b>እንደገና ሞክር</b>ን ይጫኑ።`,
    ].join("\n"),
    verifyNotAffiliated: [
      "❌ <b>ማረጋገጫው አልተሳካም</b>",
      "",
      "🔴 <b>መለያዎ ከእኛ IB አጋር ጋር አልተገናኘም</b>",
      "",
      "⚠️ <b>ይህ ሊሆን የሚችልበት ምክንያት፡</b>",
      `• የExness መለያዎን ሲፈጥሩ የአጋር ኮዳችንን (<code>${CONFIG.partnerCode}</code>) ማስገባት ረስተዋል።`,
      "• ቀድሞውኑ የExness መለያ ነበረዎት እና የIB አጋርዎን ገና አልቀየሩም።",
      "• የአጋር ዝውውር ጠይቀዋል ነገር ግን ገና በሂደት ላይ ነው (⏳ እስከ <b>3 የስራ ቀናት</b>)።",
    ].join("\n"),
    verifyUnavailable:
      "⚠️ ማረጋገጫውን አሁን ማጠናቀቅ አልተቻለም። እባክዎ <b>እንደገና ሞክር</b>ን ይጫኑ።",
    inviteLinkUnavailable:
      "መለያዎ ተረጋግጧል፣ ነገር ግን የVIP መጋበዣ ሊንክዎን አሁን መፍጠር አልተቻለም። እባክዎ ከጥቂት ጊዜ በኋላ እንደገና ይሞክሩ ወይም ድጋፍ ሰጪን ያግኙ።",
    registrationPaused:
      "⏸ በአሁኑ ጊዜ አዲስ አባላትን እየተቀበልን አይደለም። እባክዎ ወደፊት እንደገና ይሞክሩ።",
    alreadyInVipChannel:
      "✅ <b>እርስዎ ቀድሞውኑ የVIP ቻናሉ አባል ነዎት!</b>\n\nአዲስ የመጋበዣ ሊንክ አያስፈልግም።",
    registeredSuccess: [
      `<b>እባክዎ የሚከተሉትን ደረጃዎች ይከተሉ፡</b>\n✅ በዚህ ሊንክ በExness ይመዝገቡ፡\n${CONFIG.partnerLink}\n\n🔑 <b>የአጋር ኮድ (Partner Code):</b> <code>${CONFIG.partnerCode}</code>\n\n✅ ቢያንስ <b>${CONFIG.minDeposit}</b> ወደ የንግድ መለያዎ ያስገቡ።`,
      "",
      "⚠️ <b>አስፈላጊ፡</b> የExness መለያዎን <b>ሲፈጥሩ</b> ከላይ ያለውን የአጋር ኮድ ማስገባትዎን ያረጋግጡ (ምስሉን ይመልከቱ)።\nካላስገቡ Exness እርስዎን ወደ IB ፕሮግራማችን ለማከል እስከ <b>3 የስራ ቀናት</b> ስለሚወስድ ወደ VIP ቻናል የሚያደርጉትን ምዝገባ ያዘገየዋል።",
    ].join("\n"),
    help: [
      "<b>ያሉት ትዕዛዞች፡</b>",
      "/start - የእንኳን ደህና መጡ መልዕክት እና የቋንቋ ምርጫ\n/options - ዋና አማራጮችን አሳይ (VIP ይመዝገቡ / የIB አጋር ቀይር)\n/language - ቋንቋ ቀይር\n/help - ይህን እገዛ አሳይ",
    ].join("\n"),
  },
  ru: {
    optionsTitle: [
      `<b>Добро пожаловать в ${CONFIG.academyName}! 🚀</b>`,
      "",
      "Готовы развивать свои навыки трейдинга? 📈",
      `Присоединяйтесь к нашим <b>ЖИВЫМ торговым сессиям</b> и изучайте мою эксклюзивную <b>${CONFIG.strategyName}</b>, пока мы вместе анализируем и торгуем на рынке в реальном времени.`,
      "",
      "<b>Как начать</b>",
      `\u2003• <b>Нет аккаунта Exness?</b> Создайте аккаунт по кнопке ниже и пополните его минимум на ${CONFIG.minDeposit}.`,
      `\u2003• <b>Уже есть аккаунт Exness?</b> Нажмите кнопку ниже, и наша команда поможет вам сменить IB-партнёра на ${CONFIG.brandName}.`,
      "",
      "🎓 <b>Регистрация абсолютно бесплатная!</b> Следите за живыми сессиями, изучайте стратегию и выведите свои торговые знания на новый уровень.",
    ].join("\n"),
    registerButton: "📝 Регистрация VIP",
    changeIbPartnerButton: "🤝 Сменить IB-партнёра",
    languageButton: "🌐 Язык",
    helpButton: "❓ Помощь",
    exnessAccountQuestion: "👇 Пожалуйста, выберите вариант ниже:",
    yesHasExnessButton: "🤝 Сменить IB-партнёра",
    noExnessButton: "🆕 Создать аккаунт Exness",
    cancelButton: "❌ Отмена",
    retryButton: "🔄 Повторить",
    changeButton: "✏️ Изменить Email",
    continueButton: "✅ Продолжить",
    continueRegisterButton: "🔎 Проверить регистрацию",
    joinVipChannelButton: "🚀 Вступить в VIP-канал",
    ibAutoCheckInsight: [
      "🔐 <b>Последний шаг: Проверка</b>",
      "",
      "Перед тем как вы получите доступ к каналу, нам нужно подтвердить, что вы правильно выполнили все шаги.",
      "",
      "⚙️ <b>Эта проверка автоматическая, и мы проверим следующее:</b>",
      "",
      `\u2003• Ваш аккаунт привязан к ${CONFIG.brandName} IB`,
      `\u2003• Вы внесли минимальный депозит ${CONFIG.minDeposit}`,
      "",
      "📩 <b>Введите ваш Email от Exness ниже, чтобы продолжить.</b>",
    ].join("\n"),
    exnessInputPlaceholder: "you@example.com",
    askExnessId:
      "📩 Пожалуйста, отправьте ваш <b>Email Exness</b> (или нажмите Отмена):",
    changeIbInstructions: [
      "🔄 <b>Как сменить IB-партнёра в Exness</b>",
      "",
      `1️⃣ Откройте онлайн-чат поддержки (Live Chat) в Личном кабинете Exness (или в приложении).\n2️⃣ Попросите сменить вашего IB-партнёра.\n3️⃣ Укажите эту партнёрскую ссылку:\n${CONFIG.partnerLink}\n4️⃣ Внесите минимальный депозит <b>${CONFIG.minDeposit}</b> на ваш счёт.`,
    ].join("\n"),
    verifyVerifiedAll: [
      "🔎 <b>Статус проверки аккаунта</b>",
      "",
      `🟢 <b>Регистрация у партнёра:</b> Подтверждена\n🟢 <b>Минимальный баланс (${CONFIG.minDeposit}):</b> Выполнен`,
      "",
      "Ваш аккаунт соответствует всем требованиям для доступа к VIP.",
    ].join("\n"),
    verifyBalanceNotMet: [
      "🔎 <b>Статус проверки аккаунта</b>",
      "",
      `🟢 <b>Регистрация у партнёра:</b> Подтверждена\n🔴 <b>Минимальный баланс (${CONFIG.minDeposit}):</b> Не выполнен`,
      "",
      `Пожалуйста, убедитесь, что на вашем торговом счёте есть минимум <b>${CONFIG.minDeposit}</b>, и нажмите <b>Повторить</b>.`,
    ].join("\n"),
    verifyNotAffiliated: [
      "❌ <b>Проверка не пройдена</b>",
      "",
      "🔴 <b>Аккаунт не привязан к нашему IB-партнёру</b>",
      "",
      "⚠️ <b>Возможные причины:</b>",
      `• Вы забыли указать наш партнёрский код (<code>${CONFIG.partnerCode}</code>) при создании аккаунта Exness.`,
      "• У вас уже был аккаунт Exness, и вы ещё не сменили IB-партнёра.",
      "• Запрос на смену партнёра ещё обрабатывается (⏳ до <b>3 рабочих дней</b>).",
    ].join("\n"),
    verifyUnavailable:
      "⚠️ Не удалось завершить проверку прямо сейчас. Нажмите <b>Повторить</b> чуть позже.",
    inviteLinkUnavailable:
      "Ваш аккаунт подтверждён, но сейчас не удалось создать ссылку-приглашение в VIP-канал. Пожалуйста, попробуйте чуть позже или обратитесь в поддержку.",
    registrationPaused:
      "⏸ В настоящее время мы не принимаем новых участников. Пожалуйста, попробуйте позже.",
    alreadyInVipChannel:
      "✅ <b>Вы уже являетесь участником VIP-канала!</b>\n\nНовая ссылка-приглашение не требуется.",
    registeredSuccess: [
      `<b>Пожалуйста, выполните следующие шаги:</b>\n✅ Зарегистрируйтесь в Exness по ссылке:\n${CONFIG.partnerLink}\n\n🔑 <b>Партнёрский код:</b> <code>${CONFIG.partnerCode}</code>\n\n✅ Пополните торговый счёт минимум на <b>${CONFIG.minDeposit}</b>.`,
      "",
      "⚠️ <b>Важно:</b> Обязательно укажите партнёрский код выше <b>при создании аккаунта Exness</b> (см. скриншот).\nЕсли оставить поле пустым, регистрация в VIP-канал задержится, так как добавление в нашу IB-программу через Exness занимает до <b>3 рабочих дней</b>.",
    ].join("\n"),
    help: [
      "<b>Доступные команды:</b>",
      "/start - Приветствие и выбор языка\n/options - Показать основные опции (Регистрация VIP / Сменить IB-партнёра)\n/language - Сменить язык\n/help - Показать эту справку",
    ].join("\n"),
  },
  ar: {
    optionsTitle: [
      `<b>مرحباً بكم في ${CONFIG.academyName}! 🚀</b>`,
      "",
      "هل أنتم مستعدون لتطوير مهاراتكم في التداول؟ 📈",
      `انضموا إلى <b>جلسات التداول المباشرة</b> وتعلّموا <b>${CONFIG.strategyName}</b> الحصرية بينما نحلّل ونتداول الأسواق معاً في الوقت الفعلي.`,
      "",
      "<b>كيف تبدأ</b>",
      `\u2003• <b>جديد في Exness؟</b> أنشئ حساباً باستخدام الزر أدناه وموّله بمبلغ لا يقل عن ${CONFIG.minDeposit}.`,
      `\u2003• <b>لديك حساب Exness بالفعل؟</b> اضغط على الزر أدناه، وسيرشدك فريقنا خلال خطوات تحويل شريك الـ IB الخاص بك إلى ${CONFIG.brandName}.`,
      "",
      "🎓 <b>لا توجد أي رسوم تسجيل!</b> تابع الجلسات المباشرة، وتعلّم الاستراتيجية، وارتقِ بمعرفتك في التداول إلى المستوى التالي.",
    ].join("\n"),
    registerButton: "📝 تسجيل VIP",
    changeIbPartnerButton: "🤝 تغيير شريك IB",
    languageButton: "🌐 اللغة",
    helpButton: "❓ مساعدة",
    exnessAccountQuestion: "👇 يرجى اختيار أحد الخيارات أدناه:",
    yesHasExnessButton: "🤝 تغيير شريك IB",
    noExnessButton: "🆕 إنشاء حساب Exness",
    cancelButton: "❌ إلغاء",
    retryButton: "🔄 إعادة المحاولة",
    changeButton: "✏️ تغيير البريد",
    continueButton: "✅ متابعة",
    continueRegisterButton: "🔎 التحقق من التسجيل",
    joinVipChannelButton: "🚀 الانضمام إلى قناة VIP",
    ibAutoCheckInsight: [
      "🔐 <b>خطوة أخيرة: التحقق</b>",
      "",
      "قبل أن تحصل على صلاحية الدخول إلى القناة، نحتاج إلى التأكد من أنك أكملت الخطوات بشكل صحيح.",
      "",
      "⚙️ <b>هذا الفحص تلقائي، وسنتحقق مما يلي:</b>",
      "",
      `\u2003• ارتباط حسابك بشريك ${CONFIG.brandName} IB`,
      `\u2003• إيداع الحد الأدنى البالغ ${CONFIG.minDeposit}`,
      "",
      "📩 <b>اكتب بريدك الإلكتروني في Exness أدناه للمتابعة.</b>",
    ].join("\n"),
    exnessInputPlaceholder: "you@example.com",
    askExnessId:
      "📩 يرجى إرسال <b>بريد Exness الإلكتروني</b> (أو اضغط إلغاء):",
    changeIbInstructions: [
      "🔄 <b>كيفية تغيير شريك IB في Exness</b>",
      "",
      `1️⃣ افتح الدردشة المباشرة (Live Chat) في حسابك الشخصي على Exness (أو التطبيق).\n2️⃣ اطلب تغيير شريك الـ IB الخاص بك.\n3️⃣ استخدم رابط الشريك هذا:\n${CONFIG.partnerLink}\n4️⃣ تأكد من وجود إيداع بحد أدنى <b>${CONFIG.minDeposit}</b> في حسابك.`,
    ].join("\n"),
    verifyVerifiedAll: [
      "🔎 <b>حالة التحقق من الحساب</b>",
      "",
      `🟢 <b>التسجيل مع الشريك:</b> تم التحقق\n🟢 <b>الحد الأدنى للرصيد (${CONFIG.minDeposit}):</b> مستوفى`,
      "",
      "حسابك يستوفي جميع متطلبات الوصول إلى VIP.",
    ].join("\n"),
    verifyBalanceNotMet: [
      "🔎 <b>حالة التحقق من الحساب</b>",
      "",
      `🟢 <b>التسجيل مع الشريك:</b> تم التحقق\n🔴 <b>الحد الأدنى للرصيد (${CONFIG.minDeposit}):</b> غير مستوفى`,
      "",
      `يرجى التأكد من وجود رصيد لا يقل عن <b>${CONFIG.minDeposit}</b> في حساب التداول الخاص بك، ثم اضغط على <b>إعادة المحاولة</b>.`,
    ].join("\n"),
    verifyNotAffiliated: [
      "❌ <b>فشل التحقق</b>",
      "",
      "🔴 <b>الحساب غير مرتبط بشريك الـ IB الخاص بنا</b>",
      "",
      "⚠️ <b>الأسباب المحتملة:</b>",
      `• نسيت إدخال رمز الشريك الخاص بنا (<code>${CONFIG.partnerCode}</code>) عند إنشاء حساب Exness.`,
      "• كان لديك حساب Exness مسبقاً ولم تقم بتغيير شريك الـ IB بعد.",
      "• طلبت نقل الشريك ولا يزال قيد المعالجة (⏳ حتى <b>3 أيام عمل</b>).",
    ].join("\n"),
    verifyUnavailable:
      "⚠️ تعذر إتمام التحقق في الوقت الحالي. يرجى الضغط على <b>إعادة المحاولة</b> بعد قليل.",
    inviteLinkUnavailable:
      "تم التحقق من حسابك، ولكن تعذر إنشاء رابط الدعوة لقناة VIP حالياً. يرجى المحاولة مرة أخرى بعد قليل أو التواصل مع الدعم.",
    registrationPaused:
      "⏸ نحن لا نستقبل أعضاء جدد حالياً. يرجى المحاولة مرة أخرى في وقت لاحق.",
    alreadyInVipChannel:
      "✅ <b>أنت عضو بالفعل في قناة VIP!</b>\n\nلا حاجة لإنشاء رابط دعوة جديد.",
    registeredSuccess: [
      `<b>يرجى اتباع الخطوات التالية:</b>\n✅ سجّل في Exness عبر هذا الرابط:\n${CONFIG.partnerLink}\n\n🔑 <b>رمز الشريك (Partner Code):</b> <code>${CONFIG.partnerCode}</code>\n\n✅ أودع مبلغاً لا يقل عن <b>${CONFIG.minDeposit}</b> في حساب التداول.`,
      "",
      "⚠️ <b>مهم:</b> تأكد من إدخال رمز الشريك أعلاه <b>عند إنشاء حساب Exness</b> (انظر الصورة).\nتركه فارغاً سيؤخر تسجيلك في قناة VIP لأن إضافة حسابك إلى برنامج IB الخاص بنا عبر Exness يستغرق حتى <b>3 أيام عمل</b>.",
    ].join("\n"),
    help: [
      "<b>الأوامر المتاحة:</b>",
      "/start - رسالة الترحيب واختيار اللغة\n/options - عرض الخيارات الرئيسية (تسجيل VIP / تغيير شريك IB)\n/language - تغيير اللغة\n/help - عرض هذه المساعدة",
    ].join("\n"),
  },
};

const userLanguages = new Map<number, LanguageCode>();

export function getUserLanguage(
  userId?: number,
  telegramLang?: string
): LanguageCode {
  if (userId) {
    const cached = userLanguages.get(userId);
    if (cached) return cached;
  }

  if (telegramLang) {
    const baseCode = telegramLang.split("-")[0].toLowerCase();
    if (isLanguageCode(baseCode)) {
      return baseCode;
    }
  }

  return "en";
}

export function setUserLanguage(userId: number, lang: LanguageCode): void {
  userLanguages.set(userId, lang);
}

export function isLanguageCode(value: string): value is LanguageCode {
  return value in MESSAGES;
}
