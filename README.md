# Translate Bot — Slash Command & Message Menu

> A Discord translation bot that needs no API key: /translate converts text to any of 20 languages (the source language is detected automatically), plus a message menu: right-click any message, then Apps, then «ترجمة الرسالة», to translate it into the default language. It uses the free MyMemory service, with a cooldown against spam and a 250-character limit per request.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/translate-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/translate_bot.zip)

**Version:** 1.0.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `discord.js` `Slash Commands` `Context Menu` `Translate` `Languages` `Utility`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal and copy its token (no special intents needed)
3. Invite it to your server with the `bot` and `applications.commands` scopes
4. Copy `.env.example` to `.env` and put the token in `DISCORD_TOKEN`
5. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
6. Start it with the {{Run command}}
7. Optional: change the message-menu language with `DEFAULT_LANG` (default ar), and put your email in `MYMEMORY_EMAIL` to raise the daily translation limit
8. Use `/translate` with a text and a language, or right-click a message, then Apps, then «ترجمة الرسالة»

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal وانسخ التوكن (ما يحتاج Intents خاصة)
3. ادعُ البوت للسيرفر بصلاحيتي `bot` و`applications.commands`
4. انسخ ملف `.env.example` إلى `.env` وضع التوكن في `DISCORD_TOKEN`
5. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
6. شغّل المشروع عن طريق {{أمر التشغيل}}
7. اختياري: غيّر لغة قائمة الرسالة من `DEFAULT_LANG` (الافتراضي ar)، وضع إيميلك في `MYMEMORY_EMAIL` لرفع الحد اليومي للترجمة
8. الأوامر: `/translate` مع النص واللغة، أو كليك يمين على رسالة ← Apps ← «ترجمة الرسالة»

## 📝 بالعربي

**بوت ترجمة**

بوت ديسكورد ترجمة بدون مفتاح API: أمر /translate يترجم النص لأي لغة من 20 لغة (ويكتشف لغة النص تلقائياً)، وكمان قائمة الرسالة: كليك يمين على أي رسالة ثم Apps ثم «ترجمة الرسالة» وتترجمها للغة الافتراضية. يستخدم خدمة MyMemory المجانية، وفيه كولداون يمنع السبام وحد 250 حرف للطلب.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/translate-bot/releases)
