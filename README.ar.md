<p align="center">
  <strong>العربية</strong> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/extension-icon-dark.png">
    <img src="screenshots/extension-icon-light.png" alt="RTL Fix extension icon" width="96" height="96">
  </picture>
</p>

<h1 align="center" dir="ltr">RTL Fix for Claude, ChatGPT and Gemini</h1>

<p align="center" dir="rtl">إضافة خفيفة تضبط اتجاه النص العربي في المحادثات، مع إبقاء الشيفرة والمعادلات من اليسار إلى اليمين.</p>

<p align="center">
  <a href="https://www.chromium.org/"><img src="https://img.shields.io/badge/Chromium-supported-4caf50?logo=chromium&logoColor=white" alt="Chromium supported"></a>
  <a href="https://www.google.com/chrome/"><img src="https://img.shields.io/badge/Chrome-supported-4caf50?logo=googlechrome&logoColor=white" alt="Chrome supported"></a>
  <a href="https://www.microsoft.com/edge"><img src="https://img.shields.io/badge/Edge-supported-4caf50?logo=microsoftedge&logoColor=white" alt="Edge supported"></a>
  <a href="https://brave.com/download/"><img src="https://img.shields.io/badge/Brave-supported-4caf50?logo=brave&logoColor=white" alt="Brave supported"></a>
</p>

## معاينة الإضافة

<p align="center">
  <img src="screenshots/popup-ar-light.png" alt="نافذة الإضافة باللغة العربية في الوضع الفاتح" width="300">&nbsp;&nbsp;
  <img src="screenshots/popup-ar-dark.png" alt="نافذة الإضافة باللغة العربية في الوضع الداكن" width="300">
</p>

## المميزات

<table dir="rtl" align="right">
  <thead>
    <tr><th align="right">الميزة</th><th align="right">الوصف</th></tr>
  </thead>
  <tbody>
    <tr><td align="right">اتجاه الفقرات</td><td align="right">يحدد اتجاه كل فقرة وعنوان وعنصر قائمة واقتباس وخلية جدول بحسب نصها. النص العربي من اليمين إلى اليسار، والنص الإنجليزي من اليسار إلى اليمين.</td></tr>
    <tr><td align="right">القوائم</td><td align="right">ينقل التعداد النقطي والرقمي إلى جهة اليمين في القوائم العربية على <bdi dir="ltr">ChatGPT</bdi> و<bdi dir="ltr">Claude</bdi>.</td></tr>
    <tr><td align="right">الشيفرة والمعادلات</td><td align="right">تبقي كتل الشيفرة والشيفرة داخل السطر والمعادلات من اليسار إلى اليمين.</td></tr>
    <tr><td align="right">مربع الكتابة والشريط الجانبي</td><td align="right">لا تغيّر اتجاههما.</td></tr>
    <tr><td align="right">النص أثناء الكتابة</td><td align="right">تتابع الإجابات أثناء ظهورها.</td></tr>
  </tbody>
</table>

<p dir="rtl">المواقع المدعومة: <bdi dir="ltr">ChatGPT</bdi> و<bdi dir="ltr">Claude</bdi> و<bdi dir="ltr">Gemini</bdi> و<bdi dir="ltr">AI Studio</bdi>.</p>

## التثبيت

### باستخدام Violentmonkey

<ol dir="rtl">
  <li>ثبّت مدير سكربتات مثل <bdi dir="ltr"><a href="https://violentmonkey.github.io/">Violentmonkey</a></bdi>.</li>
  <li>افتح <a href="https://raw.githubusercontent.com/Star-Dust-0/RTL-fix-for-Claude-ChatGPT-and-Gemini/main/rtl-fixer.user.js">Script link</a>، ثم اضغط <bdi dir="ltr"><strong>Install</strong></bdi> في صفحة التثبيت.</li>
  <li>حدّث صفحة <bdi dir="ltr">ChatGPT</bdi> أو <bdi dir="ltr">Claude</bdi> أو <bdi dir="ltr">Gemini</bdi> أو <bdi dir="ltr">AI Studio</bdi>.</li>
</ol>

<p dir="rtl">للتثبيت اليدوي، افتح لوحة <bdi dir="ltr">Violentmonkey</bdi>، واضغط <bdi dir="ltr"><strong>+</strong></bdi>، ثم الصق محتوى <code dir="ltr">rtl-fixer.user.js</code> واحفظه.</p>

### إضافة Chrome

- [تنزيل الإضافة بصيغة ZIP لتثبيت Unpacked](dist/rtl-fix-extension-v1.1-unpacked.zip)
- [تنزيل حزمة <bdi dir="ltr">CRX</bdi>](dist/rtl-fix-extension-v1.1.crx)

<p dir="rtl">لتثبيت نسخة ZIP، فك ضغط الملف. في <bdi dir="ltr">Chrome</bdi> افتح <code dir="ltr">chrome://extensions</code>، فعّل <bdi dir="ltr"><strong>Developer mode</strong></bdi>، واضغط <bdi dir="ltr"><strong>Load unpacked</strong></bdi>، ثم اختر مجلد <code dir="ltr">extension</code> المستخرج الذي يحتوي على <code dir="ltr">manifest.json</code>. اترك المجلد في مكانه كي يتمكن <bdi dir="ltr">Chrome</bdi> من تحميل الإضافة.</p>

<p dir="rtl">قد يمنع <bdi dir="ltr">Chrome</bdi> تثبيت ملفات <bdi dir="ltr">CRX</bdi> من خارج متجر <bdi dir="ltr">Chrome</bdi> الإلكتروني. إذا حدث ذلك، استخدم خطوات تثبيت ZIP أعلاه.</p>

<p dir="rtl">تعمل الإضافة على المواقع الخمسة نفسها التي يدعمها السكربت. لا تشغّل السكربت والإضافة معًا.</p>

## الترخيص

<p dir="ltr">MIT</p>
