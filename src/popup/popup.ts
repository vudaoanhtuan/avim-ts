
function $g(id: string) {
    return document.getElementById(id);
}

function setAVIMConfig(key: string, value: number) {
    const update: any = {};
    update[key] = value;

    // Special handling for method change forcing onOff = 1
    if (key === 'method') {
        update['onOff'] = 1;
    }

    chrome.storage.local.set(update, () => {
        window.location.reload();
    });
}

function getI18n(message: string) {
    return chrome.i18n.getMessage(message);
}

function loadText() {
    const keys = ["Sel", "Auto", "Telex", "Vni", "Viqr", "ViqrStar", "Off", "Tips", "TipsCtrl", "Demo", "DemoCopy"];
    for (const k of keys) {
        const el = $g("txt" + k);
        if (el) {
            el.innerHTML = getI18n("extPopup" + k);
        }
    }
}

function init() {
    loadText();

    const offEle = $g("off") as HTMLInputElement;
    const autoEle = $g("auto") as HTMLInputElement;
    const telexEle = $g("telex") as HTMLInputElement;
    const vniEle = $g("vni") as HTMLInputElement;
    const viqrEle = $g("viqr") as HTMLInputElement;
    const viqrStarEle = $g("viqrStar") as HTMLInputElement;

    chrome.storage.local.get(['method', 'onOff'], (response) => {
        if (response.onOff === 0) {
            offEle.checked = true;
        } else {
            if (response.method === 0) autoEle.checked = true;
            if (response.method === 1) telexEle.checked = true;
            if (response.method === 2) vniEle.checked = true;
            if (response.method === 3) viqrEle.checked = true;
            if (response.method === 4) viqrStarEle.checked = true;
        }
    });

    offEle.addEventListener("click", function () { setAVIMConfig('onOff', 0); });
    autoEle.addEventListener("click", function () { setAVIMConfig('method', 0); });
    telexEle.addEventListener("click", function () { setAVIMConfig('method', 1); });
    vniEle.addEventListener("click", function () { setAVIMConfig('method', 2); });
    viqrEle.addEventListener("click", function () { setAVIMConfig('method', 3); });
    viqrStarEle.addEventListener("click", function () { setAVIMConfig('method', 4); });

    const demoCopyBtn = $g("demoCopy");
    if (demoCopyBtn) {
        demoCopyBtn.addEventListener("click", () => {
            const inputDemo = $g("inputDemo") as HTMLTextAreaElement;
            inputDemo.focus();
            inputDemo.select();
            document.execCommand('copy');
        });
    }
}

document.addEventListener('DOMContentLoaded', init);
