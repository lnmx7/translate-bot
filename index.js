"use strict";
/* بوت ترجمة — discord.js v14
   /translate نص + اللغة  ·  وكليك يمين على أي رسالة ← Apps ← «ترجمة الرسالة».
   يستخدم خدمة MyMemory المجانية (بدون مفتاح). حد النص 250 حرف لكل طلب. */
const fs = require("fs"), path = require("path");
try { for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) { const m = l.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, ""); } } catch {}
const { Client, GatewayIntentBits, Events, SlashCommandBuilder, ContextMenuCommandBuilder, ApplicationCommandType, EmbedBuilder, MessageFlags } = require("discord.js");

const TOKEN = process.env.DISCORD_TOKEN;
if (!TOKEN) { console.error("ضع DISCORD_TOKEN في ملف .env (انسخ .env.example إلى .env)"); process.exit(1); }
const EMAIL = process.env.MYMEMORY_EMAIL || ""; /* اختياري: يرفع الحد اليومي من 5 آلاف إلى 50 ألف حرف */
const DEFAULT_LANG = process.env.DEFAULT_LANG || "ar"; /* لغة قائمة الرسالة */
const MAX = 250;

const LANGS = { ar: "العربية", en: "English", fr: "Français", es: "Español", de: "Deutsch", tr: "Türkçe", ru: "Русский", it: "Italiano", pt: "Português", ja: "日本語", ko: "한국어", "zh-CN": "中文", hi: "हिन्दी", fa: "فارسی", ur: "اردو", id: "Indonesia", nl: "Nederlands", el: "Ελληνικά", he: "עברית", sv: "Svenska" };

async function translate(text, to) {
  const u = new URL("https://api.mymemory.translated.net/get");
  u.searchParams.set("q", text); u.searchParams.set("langpair", `Autodetect|${to}`);
  if (EMAIL) u.searchParams.set("de", EMAIL);
  const r = await fetch(u, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error("خدمة الترجمة ما ردّت (" + r.status + ")");
  const j = await r.json();
  const st = Number(j.responseStatus);
  if (st !== 200) throw new Error(String(j.responseDetails || j.responseData?.translatedText || "فشلت الترجمة").slice(0, 200));
  const out = String(j.responseData?.translatedText || "").trim();
  if (!out) throw new Error("ما رجعت ترجمة");
  return out;
}

const cmds = [
  new SlashCommandBuilder().setName("translate").setDescription("ترجم نص لأي لغة (يكتشف لغة النص تلقائياً)")
    .addStringOption(o => o.setName("text").setDescription("النص").setMaxLength(MAX).setRequired(true))
    .addStringOption(o => o.setName("to").setDescription("الترجمة إلى (الافتراضي: " + DEFAULT_LANG + ")").addChoices(...Object.entries(LANGS).map(([v, n]) => ({ name: n, value: v })))),
  new ContextMenuCommandBuilder().setName("ترجمة الرسالة").setType(ApplicationCommandType.Message),
];

const cool = new Map();
const wait = id => { const n = Date.now(), t = cool.get(id) || 0; if (n - t < 3000) return Math.ceil((3000 - (n - t)) / 1000); cool.set(id, n); if (cool.size > 500) for (const [k, v] of cool) if (n - v > 3000) cool.delete(k); return 0; };

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const eph = content => ({ content, flags: MessageFlags.Ephemeral });
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

async function run(i, text, to) {
  const w = wait(i.user.id); if (w) return i.reply(eph(`⏳ انتظر ${w} ثانية`));
  text = text.trim();
  if (!text) return i.reply(eph("❌ الرسالة ما فيها نص"));
  if (text.length > MAX) return i.reply(eph(`❌ النص طويل، الحد ${MAX} حرف`));
  await i.deferReply();
  try {
    const out = await translate(text, to);
    await i.editReply({ embeds: [new EmbedBuilder().setColor(0x3b82f6).setTitle("🌐 " + (LANGS[to] || to)).addFields({ name: "النص الأصلي", value: clip(text, 1000) }, { name: "الترجمة", value: clip(out, 1000) }).setFooter({ text: "MyMemory" })] });
  } catch (e) { await i.editReply("❌ " + (e.name === "TimeoutError" ? "انتهت مهلة الخدمة، جرّب مرة ثانية" : e.message)); }
}

client.on(Events.InteractionCreate, async i => {
  try {
    if (i.isChatInputCommand() && i.commandName === "translate") return await run(i, i.options.getString("text"), i.options.getString("to") || DEFAULT_LANG);
    if (i.isMessageContextMenuCommand() && i.commandName === "ترجمة الرسالة") return await run(i, i.targetMessage.content || "", DEFAULT_LANG);
  } catch (e) {
    console.error(e);
    const m = eph("❌ صار خطأ، جرّب مرة ثانية");
    (i.deferred || i.replied ? i.followUp(m) : i.reply(m)).catch(() => {});
  }
});

client.once(Events.ClientReady, async c => {
  await c.application.commands.set(cmds.map(x => x.toJSON()));
  console.log(`✅ ${c.user.tag} شغّال`);
});
process.on("unhandledRejection", e => console.error("unhandled:", e && e.message));
client.login(TOKEN);
