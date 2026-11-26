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

The same script is also packaged as a Chrome extension (Manifest V3), so you do not need a userscript manager.

- Source: [`extension/`](extension/). Icon sizes are generated from one logo image.
- Packed file: [`dist/rtl-fix-extension-4.0.crx`](dist/rtl-fix-extension-4.0.crx).

Install, unpacked (works on every system): download or clone this repo, open `chrome://extensions`, turn on **Developer mode**, press **Load unpacked** and pick the `extension` folder.

Install, CRX: Chrome on Windows and macOS blocks `.crx` files that do not come from the Chrome Web Store. Drag the file onto `chrome://extensions` only where your system allows it. Otherwise use the unpacked install.

The extension runs on the same four sites as the script. Do not enable both at once.

## Compatibility

- **ChatGPT**: tested.
- **Gemini**: tested on a real page. Gemini already sets the direction of its own lists, so the script only adjusts paragraphs and headings there.
- **Claude**: not yet tested on a real Claude page. The script uses generic page elements and skips the input box, so it should be safe, but spacing may need small fixes. Please open an issue with a screenshot if something looks wrong.
- Tested with a browser page and a test page, not inside every userscript manager. Sites can change their layout at any time, which may need a script update.

## License

MIT

---

brought to you by [Instinct](https://instinct.com)
