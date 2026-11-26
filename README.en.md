<p align="center">
  <a href="README.md">العربية</a> · <strong>English</strong>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/extension-icon-dark.png">
    <img src="screenshots/extension-icon-light.png" alt="RTL Fix extension icon" width="96" height="96">
  </picture>
</p>

<h1 align="center" dir="ltr">RTL Fix for Claude, ChatGPT and Gemini</h1>

<p align="center">A lightweight extension that displays Arabic text in the correct direction in AI chats, while keeping code and math left-to-right.</p>

<p align="center">
  <a href="https://www.chromium.org/"><img src="https://img.shields.io/badge/Chromium-supported-4caf50?logo=chromium&logoColor=white" alt="Chromium supported"></a>
  <a href="https://www.google.com/chrome/"><img src="https://img.shields.io/badge/Chrome-supported-4caf50?logo=googlechrome&logoColor=white" alt="Chrome supported"></a>
  <a href="https://www.microsoft.com/edge"><img src="https://img.shields.io/badge/Edge-supported-4caf50?logo=microsoftedge&logoColor=white" alt="Edge supported"></a>
  <a href="https://brave.com/download/"><img src="https://img.shields.io/badge/Brave-supported-4caf50?logo=brave&logoColor=white" alt="Brave supported"></a>
</p>

## Extension preview

<p align="center">
  <img src="screenshots/popup-light.png" alt="RTL Fix extension popup in light mode" width="300">&nbsp;&nbsp;
  <img src="screenshots/popup-dark.png" alt="RTL Fix extension popup in dark mode" width="300">
</p>

## Features

| Feature | What it does |
| --- | --- |
| Per-paragraph direction | Each paragraph, heading, list item, quote and table cell gets its direction from its own text. Any Arabic means RTL, English-only stays LTR. |
| Lists | Bullets and numbers move to the right side for Arabic lists (ChatGPT and Claude). |
| Code and math | Code blocks, inline code and math always stay LTR. |
| Input box and sidebar | Left untouched. |
| Streaming | Follows answers as they are written. |

Supported sites: `chatgpt.com`, `chat.openai.com`, `claude.ai`, `gemini.google.com`, `aistudio.google.com`.

## Install

1. Install a userscript manager such as [Violentmonkey](https://violentmonkey.github.io/).
2. Open the [raw script link](https://raw.githubusercontent.com/Star-Dust-0/RTL-fix-for-Claude-ChatGPT-and-Gemini/main/rtl-fixer.user.js). The manager shows an install page. Press **Install**.
3. Refresh your ChatGPT, Claude, Gemini or AI Studio tab.

Manual install: in Violentmonkey open the Dashboard, press **+**, paste the contents of `rtl-fixer.user.js` and save.

## Chrome extension

The same script is also packaged as a Chrome extension (Manifest V3), so you do not need a userscript manager. Clicking the toolbar icon opens a small popup with the extension name, the supported sites and an on/off switch that pauses or resumes the RTL fix instantly in open tabs.

- Unpacked extension (ZIP): [`dist/rtl-fix-extension-v1.1-unpacked.zip`](dist/rtl-fix-extension-v1.1-unpacked.zip).
- Chrome package: [`dist/rtl-fix-extension-v1.1.crx`](dist/rtl-fix-extension-v1.1.crx).

Install the unpacked extension (works on every system): download the [unpacked extension ZIP](dist/rtl-fix-extension-v1.1-unpacked.zip) and extract it. In Chrome, open `chrome://extensions`, turn on **Developer mode**, select **Load unpacked**, then choose the extracted `extension` folder containing `manifest.json`. Keep that folder in place so Chrome can load the extension.

CRX download: [`rtl-fix-extension-v1.1.crx`](dist/rtl-fix-extension-v1.1.crx). Chrome may block installing a `.crx` file from outside the Chrome Web Store; if it does, use the unpacked install steps above.

The extension runs on the same five sites as the script. Do not enable both at once.

## Compatibility

- ChatGPT
- Claude
- Gemini
- Google AI Studio

## License

MIT
