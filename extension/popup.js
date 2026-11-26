(function () {
    'use strict';
    const STORAGE_KEY = 'rtlEnabled';
    const toggle = document.getElementById('toggle');
    const label = document.getElementById('stateLabel');
    const hint = document.getElementById('stateHint');
    const versionTag = document.getElementById('versionTag');
    const strings = {
        en: {
            name: 'RTL fix for Claude, ChatGPT and Gemini',
            description: 'Makes Arabic text read right-to-left in AI chats, while code and math stay left-to-right.',
            supportedSites: 'Supported sites', on: 'On', off: 'Off', toggleLabel: 'Toggle RTL fixing',
            enabledHint: 'Arabic text shows right-to-left',
            disabledHint: 'RTL fixing is paused',
            foot: 'The switch applies instantly to open tabs.'
        },
        ar: {
            name: '\u2066RTL Fix for Claude, ChatGPT and Gemini\u2069',
            description: 'يعرض النص العربي من اليمين إلى اليسار في محادثات الذكاء الاصطناعي، مع إبقاء النص الإنجليزي والرموز البرمجية والمعادلات من اليسار إلى اليمين.',
            supportedSites: 'المواقع المدعومة', on: 'مفعّل', off: 'متوقف', toggleLabel: 'تشغيل إصلاح اتجاه النص أو إيقافه',
            enabledHint: 'يُعرض النص العربي من اليمين إلى اليسار',
            disabledHint: 'إصلاح اتجاه النص متوقف مؤقتًا',
            foot: 'يسري التغيير فورًا على علامات التبويب المفتوحة.'
        }
    };
    const language = (typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getUILanguage)
        ? chrome.i18n.getUILanguage().toLowerCase().split('-')[0]
        : (navigator.language || 'en').toLowerCase().split('-')[0];
    const locale = language === 'ar' ? 'ar' : 'en';
    const text = strings[locale];
    document.documentElement.lang = locale;
    document.body.dir = locale === 'ar' ? 'rtl' : 'ltr';
    toggle.parentElement.setAttribute('aria-label', text.toggleLabel);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (text[key]) el.textContent = text[key];
    });

    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getManifest) {
        versionTag.textContent = 'V' + chrome.runtime.getManifest().version;
    }

    function render(on) {
        toggle.checked = on;
        label.textContent = on ? text.on : text.off;
        hint.textContent = on ? text.enabledHint : text.disabledHint;
    }

    function readState(done) {
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            chrome.storage.local.get({ [STORAGE_KEY]: true }, r => done(r[STORAGE_KEY] !== false));
        } else {
            done(true);
        }
    }

    readState(render);

    toggle.addEventListener('change', () => {
        const on = toggle.checked;
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
            chrome.storage.local.set({ [STORAGE_KEY]: on });
        }
        render(on);
    });
})();
