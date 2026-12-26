<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/extension-icon-dark.png">
  <img src="screenshots/extension-icon-light.png" alt="RTL Fix icon" width="96" height="96">
</picture>

# RTL Fix for Claude, ChatGPT and Gemini

**Right-to-left Arabic text in the chat, with code and equations left alone.**

![Platform](https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave%20%7C%20Chromium-blue)
![Version](https://img.shields.io/badge/version-1.1-orange)
![License](https://img.shields.io/badge/license-MIT-green)

[Features](#features) · [Screenshots](#screenshots) · [Install](#install) · [العربية](README.ar.md)

</div>

A light extension and userscript that fix the text direction of Arabic answers in Claude, ChatGPT, Gemini and Google AI Studio. Arabic reads right to left, while code blocks, equations and English stay left to right, so nothing in a mixed answer ends up mirrored or out of order.

## Features

| Feature | What it does |
| --- | --- |
| **Per-paragraph direction** | Each paragraph is judged on its own, so an Arabic answer with English terms inside still reads correctly. |
| **Code stays left to right** | Code blocks, inline code and equations are left untouched. |
| **Live pages** | Works on answers that arrive while you watch, and after you switch conversations. |
| **Light and dark** | The popup follows the chat's own theme. |
| **Two ways to run it** | Install the extension, or use the single userscript file in any userscript manager. |
| **Arabic and English UI** | The popup speaks both. |

## Screenshots

<div align="center">

| Popup, light | Popup, dark |
| --- | --- |
| <img src="screenshots/popup-ar-light.png" width="300"> | <img src="screenshots/popup-ar-dark.png" width="300"> |

</div>

## Install

**As an extension:** open `chrome://extensions`, turn on Developer mode, choose **Load unpacked**, and pick the `extension` folder.

**As a userscript:** install `rtl-fixer.user.js` in any userscript manager.

## Requirements

- Chrome, Edge, Brave or another Chromium browser.
- Nothing else: no account, no network calls.

## Project structure

```
RTL-fix-for-Claude-ChatGPT-and-Gemini/
├── extension/                the unpacked extension (manifest, popup, content script)
├── dist/                     the packaged build
├── rtl-fixer.user.js         the userscript version
├── screenshots/              the screenshots above and the icon
└── LICENSE
```

## Branches and releases

`main` is the only branch, and every change lands on it. The extension is loaded from the `extension` folder and the userscript is installed from its own file; there is no packaged store release.

## License

MIT. See [LICENSE](LICENSE).

<div align="center">

**brought to you by [Instinct](https://instinct.com)**

</div>
