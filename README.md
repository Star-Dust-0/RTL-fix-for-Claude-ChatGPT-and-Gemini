<p align="center">
  <strong>العربية</strong> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/extension-icon-dark.png">
    <img src="screenshots/extension-icon-light.png" alt="أيقونة إضافة إصلاح اتجاه النص" width="96" height="96">
  </picture>
</p>

<h1 align="center">إصلاح اتجاه النص العربي</h1>

<p align="center">إضافة خفيفة تعرض النص العربي من اليمين إلى اليسار في ChatGPT وClaude وGemini، مع إبقاء النص الإنجليزي والرموز البرمجية والمعادلات من اليسار إلى اليمين. يمكنك إيقاف الإصلاح أو تشغيله فورًا من نافذة الإضافة.</p>

## معاينة الإضافة

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/popup-ar-dark.png">
  <img src="screenshots/popup-ar-light.png" alt="نافذة إضافة إصلاح اتجاه النص في الوضع الفاتح" width="300">
</picture>

تتبع نافذة الإضافة مظهر النظام، الفاتح أو الداكن. [صورة الوضع الفاتح](screenshots/popup-ar-light.png) · [صورة الوضع الداكن](screenshots/popup-ar-dark.png).

## المميزات

| الميزة | الوصف |
| --- | --- |
| اتجاه الفقرات | يحدد اتجاه كل فقرة وعنوان وعنصر قائمة واقتباس وخلية جدول بحسب نصها. النص العربي من اليمين إلى اليسار، والنص الإنجليزي من اليسار إلى اليمين. |
| القوائم | ينقل التعداد النقطي والرقمي إلى جهة اليمين في القوائم العربية على ChatGPT وClaude. |
| الشيفرة والمعادلات | تبقي كتل الشيفرة والشيفرة داخل السطر والمعادلات من اليسار إلى اليمين. |
| مربع الكتابة والشريط الجانبي | لا تغيّر اتجاههما. |
| النص أثناء الكتابة | تتابع الإجابات أثناء ظهورها. |

المواقع المدعومة: ChatGPT وClaude وGemini.

## التثبيت

### باستخدام Violentmonkey

1. ثبّت مدير سكربتات مثل [Violentmonkey](https://violentmonkey.github.io/).
2. افتح [رابط السكربت](https://raw.githubusercontent.com/Star-Dust-0/RTL-fix-for-Claude-ChatGPT-and-Gemini/main/rtl-fixer.user.js)، ثم اضغط **Install** في صفحة التثبيت.
3. حدّث صفحة ChatGPT أو Claude أو Gemini.

للتثبيت اليدوي، افتح لوحة Violentmonkey، واضغط **+**، ثم الصق محتوى `rtl-fixer.user.js` واحفظه.

### إضافة Chrome

- [تنزيل الإضافة بصيغة ZIP للتثبيت غير المعبأ](dist/rtl-fix-extension-v1.0-unpacked.zip)
- [تنزيل حزمة CRX](dist/rtl-fix-extension-v1.0.crx)

لتثبيت نسخة ZIP، فك ضغط الملف. في Chrome افتح `chrome://extensions`، فعّل **Developer mode**، واضغط **Load unpacked**، ثم اختر مجلد `extension` المستخرج الذي يحتوي على `manifest.json`. اترك المجلد في مكانه كي يتمكن Chrome من تحميل الإضافة.

قد يمنع Chrome تثبيت ملفات CRX من خارج متجر Chrome الإلكتروني. إذا حدث ذلك، استخدم خطوات تثبيت ZIP أعلاه.

تعمل الإضافة على المواقع الأربعة نفسها التي يدعمها السكربت. لا تشغّل السكربت والإضافة معًا.

## الترخيص

MIT

---

بإهداء من [Instinct](https://instinct.com)
