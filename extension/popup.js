(function () {
    'use strict';
    const STORAGE_KEY = 'rtlEnabled';
    const toggle = document.getElementById('toggle');
    const label = document.getElementById('stateLabel');
    const hint = document.getElementById('stateHint');
    const versionTag = document.getElementById('versionTag');

    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.getManifest) {
        versionTag.textContent = 'v' + chrome.runtime.getManifest().version;
    }

    function render(on) {
        toggle.checked = on;
        label.textContent = on ? 'On' : 'Off';
        hint.textContent = on ? 'Arabic text shows right-to-left' : 'RTL fixing is paused';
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
