
import { AVIM, AVIMConfig } from '../core/AVIM';

const avim = new AVIM();
const inputTypes = ["textarea", "text", "search", "tel"];

function updateConfig(data: any) {
    const config: AVIMConfig = {
        method: data.method !== undefined ? data.method : 0,
        onOff: data.onOff !== undefined ? data.onOff : 1,
        checkSpell: data.ckSpell !== undefined ? data.ckSpell : 1,
        oldAccent: data.oldAccent !== undefined ? data.oldAccent : 1,
        exclude: ["email"] // Default exclude
    };
    avim.setConfig(config);
}

// Initialize
chrome.storage.local.get(['method', 'onOff', 'ckSpell', 'oldAccent'], (result) => {
    updateConfig(result);
});

// Listen for changes
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local') {
        chrome.storage.local.get(['method', 'onOff', 'ckSpell', 'oldAccent'], (result) => {
            updateConfig(result);
        });
    }
});

// Event Handlers
function keyPressHandler(e: KeyboardEvent) {
    const el = e.target as HTMLElement;
    if (!el) return;

    // Check if element is editable
    const isContentEditable = el.isContentEditable;
    const isInput = el.tagName === 'INPUT' || el.tagName === 'TEXTAREA';

    if (!isContentEditable && !isInput) return;

    if (isInput) {
        const inputEl = el as HTMLInputElement;
        if (inputTypes.indexOf(inputEl.type) < 0 && inputEl.type !== 'textarea') {
            // Not a supported input type
            return;
        }
    }

    if (isContentEditable) {
        avim.ifMoz(e);
    } else {
        avim.keyPressHandler(e);
    }
}

function keyDownHandler(e: KeyboardEvent) {
    // Handle Ctrl-Ctrl toggle if implemented in AVIM or here
    // For now, simple pass-through or ignore
}

// Ctrl-Ctrl toggle logic
let isPressCtrl = false;
function keyUpHandler(evt: KeyboardEvent) {
    const code = evt.which || evt.keyCode;
    // Press Ctrl twice to off/on AVIM
    if (code === 17) { // Ctrl key
        if (isPressCtrl) {
            isPressCtrl = false;
            chrome.runtime.sendMessage({ 'turn_avim': 'onOff' }, (response) => {
                // Config will be updated via storage listener
            });
        } else {
            isPressCtrl = true;
            // Must press twice in 300ms
            setTimeout(function () {
                isPressCtrl = false;
            }, 300);
        }
    } else {
        isPressCtrl = false;
    }
}

// Attach listeners
document.addEventListener('keypress', keyPressHandler, true);
document.addEventListener('keydown', keyDownHandler, true);
document.addEventListener('keyup', keyUpHandler, true);

// Handle iframes (basic support)
// In Manifest V3, content scripts can be injected into all frames with "all_frames": true
// So we don't need complex iframe recursion logic here, the script will run in each frame.
