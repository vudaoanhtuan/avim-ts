
interface AVIMPrefs {
    method: number;
    onOff: number;
    ckSpell: number;
    oldAccent: number;
}

const defaultPrefs: AVIMPrefs = {
    method: 0,
    onOff: 1,
    ckSpell: 1,
    oldAccent: 1
};

function updateIcon(prefs: AVIMPrefs) {
    let txt = "";
    let color = "";

    if (prefs.onOff === 1) {
        txt = "on";
        color = "#00FF00";
    } else {
        txt = "off";
        color = "#FF0000";
    }

    chrome.action.setBadgeText({ text: txt });
    chrome.action.setBadgeBackgroundColor({ color: color });
}

chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.get(['method', 'onOff', 'ckSpell', 'oldAccent'], (result) => {
        const prefs: AVIMPrefs = {
            method: (result.method !== undefined) ? Number(result.method) : defaultPrefs.method,
            onOff: (result.onOff !== undefined) ? Number(result.onOff) : defaultPrefs.onOff,
            ckSpell: (result.ckSpell !== undefined) ? Number(result.ckSpell) : defaultPrefs.ckSpell,
            oldAccent: (result.oldAccent !== undefined) ? Number(result.oldAccent) : defaultPrefs.oldAccent
        };

        // Save defaults if missing
        chrome.storage.local.set(prefs);
        updateIcon(prefs);
    });
});

chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local') {
        chrome.storage.local.get(['method', 'onOff', 'ckSpell', 'oldAccent'], (result) => {
            const prefs: AVIMPrefs = {
                method: (result.method !== undefined) ? Number(result.method) : defaultPrefs.method,
                onOff: (result.onOff !== undefined) ? Number(result.onOff) : defaultPrefs.onOff,
                ckSpell: (result.ckSpell !== undefined) ? Number(result.ckSpell) : defaultPrefs.ckSpell,
                oldAccent: (result.oldAccent !== undefined) ? Number(result.oldAccent) : defaultPrefs.oldAccent
            };
            updateIcon(prefs);
        });
    }
});

// Handle messages if needed (e.g. from popup or content script)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.get_prefs) {
        chrome.storage.local.get(['method', 'onOff', 'ckSpell', 'oldAccent'], (result) => {
            sendResponse(result);
        });
        return true; // Indicates async response
    }

    if (request.turn_avim) {
        chrome.storage.local.get(['onOff'], (result) => {
            const currentOnOff = (result.onOff !== undefined) ? Number(result.onOff) : 1;
            const newOnOff = currentOnOff === 1 ? 0 : 1;
            chrome.storage.local.set({ onOff: newOnOff }, () => {
                sendResponse({ onOff: newOnOff });
            });
        });
        return true;
    }
});
