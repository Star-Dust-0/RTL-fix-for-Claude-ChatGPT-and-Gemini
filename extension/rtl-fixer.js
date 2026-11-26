// ==UserScript==
// @name         ChatGPT RTL Fixer
// @namespace    http://tampermonkey.net/
// @version      4.0
// @description  Force RTL on Arabic text in ChatGPT, Claude and Gemini while keeping code and math LTR
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @match        https://claude.ai/*
// @match        https://gemini.google.com/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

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

    const css = `
.rtl-auto { direction: rtl !important; text-align: right !important; unicode-bidi: isolate !important; }
.ltr-auto { direction: ltr !important; text-align: left !important; }
li.rtl-auto { list-style-position: outside !important; }
ul.rtl-list, ol.rtl-list { direction: rtl !important; padding-right: 1.5em !important; padding-left: 0 !important; margin-right: 0 !important; }
ul.rtl-list > li, ol.rtl-list > li { padding-right: 0.25em !important; }
pre, pre *, code, .katex, .katex *, .MathJax, .MathJax * { direction: ltr !important; unicode-bidi: isolate !important; text-align: left !important; }
`;
    function addStyle() {
        if (typeof GM_addStyle === 'function') { GM_addStyle(css); return; }
        const el = document.createElement('style');
        el.textContent = css;
        (document.head || document.documentElement).appendChild(el);
    }
    addStyle();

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

    let scheduled = false;
    function schedule() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { scheduled = false; applyDir(); });
    }
    function start() {
        new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
        applyDir();
    }
    if (document.body) start();
    else document.addEventListener('DOMContentLoaded', start);
})();
