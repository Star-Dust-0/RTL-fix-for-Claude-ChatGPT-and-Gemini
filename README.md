# RTL fix for Claude, ChatGPT and Gemini

A small userscript that makes Arabic text read right-to-left in AI chat sites, while code and math stay left-to-right.

## Features

| Feature | What it does |
| --- | --- |
| Per-paragraph direction | Each paragraph, heading, list item, quote and table cell gets its direction from its own text. Any Arabic means RTL, English-only stays LTR. |
| Lists | Bullets and numbers move to the right side for Arabic lists (ChatGPT and Claude). |
| Code and math | Code blocks, inline code and math always stay LTR. |
| Input box and sidebar | Left untouched. |
| Streaming | Follows answers as they are written. |

Supported sites: `chatgpt.com`, `chat.openai.com`, `claude.ai`, `gemini.google.com`.

## Install

1. Install a userscript manager such as [Violentmonkey](https://violentmonkey.github.io/).
2. Open the [raw script link](https://raw.githubusercontent.com/Star-Dust-0/RTL-fix-for-Claude-ChatGPT-and-Gemini/main/rtl-fixer.user.js). The manager shows an install page. Press **Install**.
3. Refresh your ChatGPT, Claude or Gemini tab.

Manual install: in Violentmonkey open the Dashboard, press **+**, paste the contents of `rtl-fixer.user.js` and save.

Updating from an older version of "ChatGPT RTL Fixer": version 4.0 keeps the same name, so it installs as an update. If it appears as a second script, disable the old one.

## Chrome extension

The same script is also packaged as a Chrome extension (Manifest V3), so you do not need a userscript manager. Clicking the toolbar icon opens a small popup with the extension name, the supported sites and an on/off switch that pauses or resumes the RTL fix instantly in open tabs.

- Source: [`extension/`](extension/). Icon sizes are generated from one logo image.
- Unpacked extension (ZIP): [`dist/rtl-fix-extension-v1.0-unpacked.zip`](dist/rtl-fix-extension-v1.0-unpacked.zip).
- Chrome package: [`dist/rtl-fix-extension-v1.0.crx`](dist/rtl-fix-extension-v1.0.crx).

Install the unpacked extension (works on every system): download the [unpacked extension ZIP](dist/rtl-fix-extension-v1.0-unpacked.zip) and extract it. In Chrome, open `chrome://extensions`, turn on **Developer mode**, select **Load unpacked**, then choose the extracted `extension` folder (the folder containing `manifest.json`). Keep that folder in place so Chrome can load the extension.

CRX download: [`rtl-fix-extension-v1.0.crx`](dist/rtl-fix-extension-v1.0.crx). Chrome may block installing a `.crx` file from outside the Chrome Web Store; if it does, use the unpacked install steps above.

The extension runs on the same four sites as the script. Do not enable both at once.

## Compatibility

- ChatGPT
- Claude
- Gemini

## License

MIT

---

brought to you by [Instinct](https://instinct.com)
