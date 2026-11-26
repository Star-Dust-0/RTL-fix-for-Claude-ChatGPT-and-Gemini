// RTL fixer content script for the Chrome extension.
// Same detection logic as rtl-fixer.user.js v4.0, wrapped so the popup
// switch can pause and resume it live through chrome.storage.

(function () {
    'use strict';
    const RTL_REGEX = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
    const LTR_REGEX = /[A-Za-z]/;
    const IS_GEMINI = location.hostname === 'gemini.google.com';
    // ChatGPT and Claude: v3 behavior. Gemini: its own lists are already RTL, so only
    // paragraphs and headings are touched, and only inside <chat-window>.
    const SKIP = 'pre, code, .katex, .MathJax, textarea, [contenteditable="true"], #prompt-textarea, form, nav, header, button' +
        (IS_GEMINI ? ', rich-textarea, code-block, .code-block, .math-block, .math-inline, bard-sidenav' : ', fieldset');
    const BLOCK = IS_GEMINI ? 'p, h1, h2, h3, h4, h5, h6, blockquote, td, th' : 'p, li, h1, h2, h3, h4, h5, h6, blockquote, td, th';
    const LIST = 'ul, ol';
    const STYLE_ID = 'rtl-fixer-style';
    const STORAGE_KEY = 'rtlEnabled';

    const css = `
.rtl-auto { direction: rtl !important; text-align: right !important; unicode-bidi: isolate !important; }
.ltr-auto { direction: ltr !important; text-align: left !important; }
li.rtl-auto { list-style-position: outside !important; }
ul.rtl-list, ol.rtl-list { direction: rtl !important; padding-right: 1.5em !important; padding-left: 0 !important; margin-right: 0 !important; }
ul.rtl-list > li, ol.rtl-list > li { padding-right: 0.25em !important; }
pre, pre *, code, .katex, .katex *, .MathJax, .MathJax * { direction: ltr !important; unicode-bidi: isolate !important; text-align: left !important; }
`;

    let observer = null;
    let active = false;
    let scheduled = false;

    function addStyle() {
        if (document.getElementById(STYLE_ID)) return;
        const el = document.createElement('style');
        el.id = STYLE_ID;
        el.textContent = css;
        (document.head || document.documentElement).appendChild(el);
    }

    function removeStyle() {
        const el = document.getElementById(STYLE_ID);
        if (el) el.remove();
    }

    function detectDir(el) {
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
            acceptNode(n) {
                const p = n.parentElement;
                return p && p.closest('pre, code, .katex, .MathJax') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
            }
        });
        let n, ltr = false;
        while ((n = w.nextNode())) {
            const t = n.nodeValue;
            if (RTL_REGEX.test(t)) return 'rtl';
            if (LTR_REGEX.test(t)) ltr = true;
        }
        return ltr ? 'ltr' : null;
    }

    // Works on every page area except the composer/sidebar/code, so it does not
    // depend on any site's message wrapper attributes.
    function applyDir() {
        const root = (IS_GEMINI && document.querySelector('chat-window')) || document.querySelector('main') || document.body;
        if (!root) return;
        root.querySelectorAll(BLOCK).forEach(el => {
            if (el.closest(SKIP)) return;
            if (!(el.textContent || '').trim()) return;
            const d = detectDir(el);
            if (d === 'rtl') { el.classList.add('rtl-auto'); el.classList.remove('ltr-auto'); }
            else if (d === 'ltr') { el.classList.add('ltr-auto'); el.classList.remove('rtl-auto'); }
        });
        if (!IS_GEMINI) root.querySelectorAll(LIST).forEach(l => {
            if (l.closest(SKIP)) return;
            const rtl = Array.from(l.children).some(c => c.classList && c.classList.contains('rtl-auto'));
            l.classList.toggle('rtl-list', rtl);
        });
    }

    function clearFixes() {
        document.querySelectorAll('.rtl-auto, .ltr-auto').forEach(el => el.classList.remove('rtl-auto', 'ltr-auto'));
        document.querySelectorAll('.rtl-list').forEach(el => el.classList.remove('rtl-list'));
    }

    function schedule() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { scheduled = false; if (active) applyDir(); });
    }

    function start() {
        if (active) return;
        active = true;
        addStyle();
        if (!observer) observer = new MutationObserver(schedule);
        observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
        applyDir();
    }

    function stop() {
        if (!active) return;
        active = false;
        if (observer) observer.disconnect();
        removeStyle();
        clearFixes();
    }

    function applyState(enabled) {
        if (enabled) start(); else stop();
    }

    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get({ [STORAGE_KEY]: true }, r => applyState(r[STORAGE_KEY] !== false));
        chrome.storage.onChanged.addListener((changes, area) => {
            if (area === 'local' && changes[STORAGE_KEY]) applyState(changes[STORAGE_KEY].newValue !== false);
        });
    } else {
        applyState(true);
    }
})();
