
export interface AVIMConfig {
    method: number;
    onOff: number;
    checkSpell: number;
    oldAccent: number;
    exclude: string[];
}

export class AVIM {
    changed: boolean = false;
    specialChange: boolean = false;
    method: number = 0;
    onOff: number = 1;
    checkSpell: number = 1;
    oldAccent: number = 1;
    exclude: string[] = ["email"];

    // Private variables
    private _range: Range | null = null;
    private _whit: boolean = false;
    private sk: string = '';
    private saveStr: string = '';
    private oc: any = null; // Current object being edited
    private tw5: string = '';

    // Constants
    private $_alphabet = "QWERTYUIOPASDFGHJKLZXCVBNM ";
    private $_skey = [97, 226, 259, 101, 234, 105, 111, 244, 417, 117, 432, 121, 65, 194, 258, 69, 202, 73, 79, 212, 416, 85, 431, 89];
    private skey2 = "a,a,a,e,e,i,o,o,o,u,u,y,A,A,A,E,E,I,O,O,O,U,U,Y".split(',');

    // Tables
    private db1 = [273, 272];
    private ds1 = ['d', 'D'];
    private os1 = "o,O,ơ,Ơ,ó,Ó,ò,Ò,ọ,Ọ,ỏ,Ỏ,õ,Õ,ớ,Ớ,ờ,Ờ,ợ,Ợ,ở,Ở,ỡ,Ỡ".split(",");
    private ob1 = "ô,Ô,ô,Ô,ố,Ố,ồ,Ồ,ộ,Ộ,ổ,Ổ,ỗ,Ỗ,ố,Ố,ồ,Ồ,ộ,Ộ,ổ,Ổ,ỗ,Ỗ".split(",");
    private mocs1 = "o,O,ô,Ô,u,U,ó,Ó,ò,Ò,ọ,Ọ,ỏ,Ỏ,õ,Õ,ú,Ú,ù,Ù,ụ,Ụ,ủ,Ủ,ũ,Ũ,ố,Ố,ồ,Ồ,ộ,Ộ,ổ,Ổ,ỗ,Ỗ".split(",");
    private mocb1 = "ơ,Ơ,ơ,Ơ,ư,Ư,ớ,Ớ,ờ,Ờ,ợ,Ợ,ở,Ở,ỡ,Ỡ,ứ,Ứ,ừ,Ừ,ự,Ự,ử,Ử,ữ,Ữ,ớ,Ớ,ờ,Ờ,ợ,Ợ,ở,Ở,ỡ,Ỡ".split(",");
    private trangs1 = "a,A,â,Â,á,Á,à,À,ạ,Ạ,ả,Ả,ã,Ã,ấ,Ấ,ầ,Ầ,ậ,Ậ,ẩ,Ẩ,ẫ,Ẫ".split(",");
    private trangb1 = "ă,Ă,ă,Ă,ắ,Ắ,ằ,Ằ,ặ,Ặ,ẳ,Ẳ,ẵ,Ẵ,ắ,Ắ,ằ,Ằ,ặ,Ặ,ẳ,Ẳ,ẵ,Ẵ".split(",");
    private as1 = "a,A,ă,Ă,á,Á,à,À,ạ,Ạ,ả,Ả,ã,Ã,ắ,Ắ,ằ,Ằ,ặ,Ặ,ẳ,Ẳ,ẵ,Ẵ,ế,Ế,ề,Ề,ệ,Ệ,ể,Ể,ễ,Ễ".split(",");
    private ab1 = "â,Â,â,Â,ấ,Ấ,ầ,Ầ,ậ,Ậ,ẩ,Ẩ,ẫ,Ẫ,ấ,Ấ,ầ,Ầ,ậ,Ậ,ẩ,Ẩ,ẫ,Ẫ,é,É,è,È,ẹ,Ẹ,ẻ,Ẻ,ẽ,Ẽ".split(",");
    private es1 = "e,E,é,É,è,È,ẹ,Ẹ,ẻ,Ẻ,ẽ,Ẽ".split(",");
    private eb1 = "ê,Ê,ế,Ế,ề,Ề,ệ,Ệ,ể,Ể,ễ,Ễ".split(",");
    private english = "ĐÂĂƠƯÊÔ";
    private lowen = "đâăơưêô";
    private arA = "á,à,ả,ã,ạ,a,Á,À,Ả,Ã,Ạ,A".split(',');
    private mocrA = "ó,ò,ỏ,õ,ọ,o,ú,ù,ủ,ũ,ụ,u,Ó,Ò,Ỏ,Õ,Ọ,O,Ú,Ù,Ủ,Ũ,Ụ,U".split(',');
    private erA = "é,è,ẻ,ẽ,ẹ,e,É,È,Ẻ,Ẽ,Ẹ,E".split(',');
    private orA = "ó,ò,ỏ,õ,ọ,o,Ó,Ò,Ỏ,Õ,Ọ,O".split(',');
    private aA = "ấ,ầ,ẩ,ẫ,ậ,â,Ấ,Ầ,Ẩ,Ẫ,Ậ,Â".split(',');
    private oA = "ố,ồ,ổ,ỗ,ộ,ô,Ố,Ồ,Ổ,Ỗ,Ộ,Ô".split(',');
    private mocA = "ớ,ờ,ở,ỡ,ợ,ơ,ứ,ừ,ử,ữ,ự,ư,Ớ,Ờ,Ở,Ỡ,Ợ,Ơ,Ứ,Ừ,Ử,Ữ,Ự,Ư".split(',');
    private trangA = "ắ,ằ,ẳ,ẵ,ặ,ă,Ắ,Ằ,Ẳ,Ẵ,Ặ,Ă".split(',');
    private eA = "ế,ề,ể,ễ,ệ,ê,Ế,Ề,Ể,Ễ,Ệ,Ê".split(',');

    // Dynamic properties
    private DAWEO: string = "";
    private SFJRX: string = "";
    private S: string = "";
    private F: string = "";
    private J: string = "";
    private R: string = "";
    private X: string = "";
    private Z: string = "";
    private D: string = "";
    private FRX: string = "";
    private AEO: string = "";
    private moc: string = "";
    private trang: string = "";
    private them: string = "";
    private A: string = "";
    private E: string = "";
    private O: string = "";
    private D2: string = "";

    private AVIMAutoConfig = [
        true,//telex
        true,//vni
        false,//viqr
        false//viqrStar
    ];

    constructor() {
        // Initial setup if needed
    }

    setConfig(config: AVIMConfig) {
        this.method = config.method;
        this.onOff = config.onOff;
        this.checkSpell = config.checkSpell;
        this.oldAccent = config.oldAccent;
        // this.exclude = config.exclude; // Keep default exclude for now or merge
    }

    private fromCharCode(x: number): string {
        return String.fromCharCode(x);
    }

    private getSF(): string[] {
        var sf: string[] = [], x;
        for (x = 0; x < this.$_skey.length; x++) {
            sf[sf.length] = this.fromCharCode(this.$_skey[x]);
        }
        return sf;
    }

    // Spell check functions
    private nospell(word: string, k: string): boolean {
        return false;
    }

    private ckspell(word: string, k: string): boolean {
        if (this.checkSpell === 0) return false;

        word = this.unV(word);
        var exc = "UOU,IEU".split(','), z, next = true, noE = "UU,UOU,UOI,IEU,AO,IA,AI,AY,AU,AO".split(','), noBE = "YEU";
        var check = true, noM = "UE,UYE,IU,EU,UY".split(','), noMT = "AY,AU".split(','), noT = "UA", t = -1, notV2 = "IAO";
        var uw = this.upperCase(word), tw = uw, update = false, gi = "IO", noAOEW = "OE,OO,AO,EO,IA,AI".split(','), noAOE = "OA", test, a, b;
        var notViet = "AA,AE,EE,OU,YY,YI,IY,EY,EA,EI,II,IO,YO,YA,OOO".split(','), uk = this.upperCase(k), twE, uw2 = this.unV2(uw);
        var vSConsonant = "B,C,D,G,H,K,L,M,N,P,Q,R,S,T,V,X".split(','), vDConsonant = "CH,GI,KH,NGH,GH,NG,NH,PH,QU,TH,TR".split(',');
        var vDConsonantE = "CH,NG,NH".split(','), sConsonant = "C,P,T,CH".split(','), vSConsonantE = "C,M,N,P,T".split(',');
        var noNHE = "O,U,IE,Ô,Ơ,Ư,IÊ,Ă,Â,UYE,UYÊ,UO,ƯƠ,ƯO,UƠ,UA,ƯA,OĂ,OE,OÊ".split(','), oMoc = "UU,UOU".split(',');

        if (this.FRX.indexOf(uk) >= 0) {
            for (a = 0; a < sConsonant.length; a++) {
                if (uw.substr(uw.length - sConsonant[a].length, sConsonant[a].length) == sConsonant[a]) {
                    return true;
                }
            }
        }
        for (a = 0; a < uw.length; a++) {
            if ("FJZW1234567890".indexOf(uw.substr(a, 1)) >= 0) {
                return true;
            }
            for (b = 0; b < notViet.length; b++) {
                if (uw2.substr(a, notViet[b].length) == notViet[b]) {
                    for (z = 0; z < exc.length; z++) {
                        if (uw2.indexOf(exc[z]) >= 0) {
                            next = false;
                        }
                    }
                    if (next && ((gi.indexOf(notViet[b]) < 0) || (a <= 0) || (uw2.substr(a - 1, 1) != 'G'))) {
                        return true;
                    }
                }
            }
        }
        for (b = 0; b < vDConsonant.length; b++) {
            if (tw.indexOf(vDConsonant[b]) === 0) {
                tw = tw.substr(vDConsonant[b].length);
                update = true;
                t = b;
                break;
            }
        }
        if (!update) {
            for (b = 0; b < vSConsonant.length; b++) {
                if (tw.indexOf(vSConsonant[b]) === 0) {
                    tw = tw.substr(1);
                    break;
                }
            }
        }
        update = false;
        twE = tw;
        for (b = 0; b < vDConsonantE.length; b++) {
            if (tw.substr(tw.length - vDConsonantE[b].length) == vDConsonantE[b]) {
                tw = tw.substr(0, tw.length - vDConsonantE[b].length);
                if (b == 2) {
                    for (z = 0; z < noNHE.length; z++) {
                        if (tw == noNHE[z]) {
                            return true;
                        }
                    }
                    if ((uk == this.trang) && ((tw == "OA") || (tw == "A"))) {
                        return true;
                    }
                }
                update = true;
                break;
            }
        }
        if (!update) {
            for (b = 0; b < vSConsonantE.length; b++) {
                if (tw.substr(tw.length - 1) == vSConsonantE[b]) {
                    tw = tw.substr(0, tw.length - 1);
                    break;
                }
            }
        }
        if (tw) {
            for (a = 0; a < vDConsonant.length; a++) {
                for (b = 0; b < tw.length; b++) {
                    if (tw.substr(b, vDConsonant[a].length) == vDConsonant[a]) {
                        return true;
                    }
                }
            }
            for (a = 0; a < vSConsonant.length; a++) {
                if (tw.indexOf(vSConsonant[a]) >= 0) {
                    return true;
                }
            }
        }
        test = tw.substr(0, 1);
        if ((t == 3) && ((test == "A") || (test == "O") || (test == "U") || (test == "Y"))) {
            return true;
        }
        if ((t == 5) && ((test == "E") || (test == "I") || (test == "Y"))) {
            return true;
        }
        uw2 = this.unV2(tw);
        if (uw2 == notV2) {
            return true;
        }
        if (tw != twE) {
            for (z = 0; z < noE.length; z++) {
                if (uw2 == noE[z]) {
                    return true;
                }
            }
        }
        if ((tw != uw) && (uw2 == noBE)) {
            return true;
        }
        if (uk != this.moc) {
            for (z = 0; z < oMoc.length; z++) {
                if (tw == oMoc[z]) return true;
            }
        }
        if ((uw2.indexOf('UYE') > 0) && (uk == 'E')) {
            check = false;
        }
        if ((this.them.indexOf(uk) >= 0) && check) {
            for (a = 0; a < noAOEW.length; a++) {
                if (uw2.indexOf(noAOEW[a]) >= 0) {
                    return true;
                }
            }
            if (uk != this.trang) {
                if (uw2 == noAOE) {
                    return true;
                }
            }
            if ((uk == this.trang) && (this.trang != 'W')) {
                if (uw2 == noT) {
                    return true;
                }
            }
            if (uk == this.moc) {
                for (a = 0; a < noM.length; a++) {
                    if (uw2 == noM[a]) {
                        return true;
                    }
                }
            }
            if ((uk == this.moc) || (uk == this.trang)) {
                for (a = 0; a < noMT.length; a++) {
                    if (uw2 == noMT[a]) {
                        return true;
                    }
                }
            }
        }
        this.tw5 = tw;
        if ((uw2.charCodeAt(0) == 272) || (uw2.charCodeAt(0) == 273)) {
            if (uw2.length > 4) {
                return true;
            }
        } else if (uw2.length > 3) {
            return true;
        }
        return false;
    }

    private getEditorObject(ele: any) {
        var value, start, end;
        value = (ele.data) ? ele.data : ((ele.value) ? ele.value : ele.innerText);
        if (!ele.data) {
            if (!ele.setSelectionRange) {
                return false;
            }
            start = ele.selectionStart;
            end = ele.selectionEnd;
        } else {
            start = ele.pos;
            end = ele.pos;
        }
        return {
            "v": value, // value
            "s": start, // start selection
            "e": end // end selection
        };
    }

    private mozGetText(editor: any): any {
        if (!editor) {
            return false;
        }
        var v, pos, word = "", g = 1;
        v = editor.v;
        if (v.length <= 0) {
            return false;
        }
        pos = editor.s;
        if (pos != editor.e) {
            return ["", pos];
        }
        while (1) {
            if (pos - g < 0) {
                break;
            } else if (this.notWord(v.substr(pos - g, 1))) {
                if (v.substr(pos - g, 1) == "\\") {
                    word = v.substr(pos - g, 1) + word;
                }
                break;
            } else {
                word = v.substr(pos - g, 1) + word;
            }
            g++;
        }
        return [word, pos];
    }

    private start(obj: any, key: any) {
        var word: any = "", dockspell = this.checkSpell, uni: any, uni2: any = false, uni3: any = false, uni4: any = false;
        this.oc = obj;
        var telex = "D,A,E,O,W,W".split(','), vni = "9,6,6,6,7,8".split(','), viqr = "D,^,^,^,+,(".split(','), viqr2 = "D,^,^,^,*,(".split(','), a, noNormC;
        if (this.method === 0) { // AUTO Method
            var arr = [], check = this.AVIMAutoConfig;
            var value1 = [telex, vni, viqr, viqr2], uniA = [uni, uni2, uni3, uni4], D2A = ["DAWEO", "6789", "D^+(", "D^*("];
            for (a = 0; a < check.length; a++) {
                if (check[a]) {
                    arr[arr.length] = value1[a];
                } else {
                    D2A[a] = "";
                }
            }
            for (a = 0; a < arr.length; a++) {
                uniA[a] = arr[a];
            }
            uni = uniA[0];
            uni2 = uniA[1];
            uni3 = uniA[2];
            uni4 = uniA[3];
            this.D2 = D2A.join();
            if (!uni) {
                return;
            }
        } else if (this.method == 1) { // TELEX Method
            uni = telex;
            this.D2 = "DAWEO";
        }
        else if (this.method == 2) { // VNI Method
            uni = vni;
            this.D2 = "6789";
        }
        else if (this.method == 3) { // VIQR Method
            uni = viqr;
            this.D2 = "D^+(";
        }
        else if (this.method == 4) { // VIQR2 Method
            uni = viqr2;
            this.D2 = "D^*(";
        }

        var keyChar = this.fromCharCode(key.which);
        word = this.mozGetText(this.getEditorObject(obj));
        if (!word || obj.sel) {
            return;
        }
        if (this.D2.indexOf(this.upperCase(keyChar)) >= 0) {
            noNormC = true;
        } else {
            noNormC = false;
        }
        this.main(word[0], keyChar, word[1], uni, noNormC);
        if (!dockspell) {
            word = this.mozGetText(this.getEditorObject(obj));
        }
        if (word && uni2 && !this.changed) {
            this.main(word[0], keyChar, word[1], uni2, noNormC);
        }
        if (!dockspell) {
            word = this.mozGetText(this.getEditorObject(obj));
        }
        if (word && uni3 && !this.changed) {
            this.main(word[0], keyChar, word[1], uni3, noNormC);
        }
        if (!dockspell) {
            word = this.mozGetText(this.getEditorObject(obj));
        }
        if (word && uni4 && !this.changed) {
            this.main(word[0], keyChar, word[1], uni4, noNormC);
        }

        if (this.D2.indexOf(this.upperCase(keyChar)) >= 0) {
            word = this.mozGetText(this.getEditorObject(obj));
            if (!word) {
                return;
            }
            this.normC(word[0], keyChar, word[1]);
        }
    }

    private findC(word: string, k: string, sf: any[]): any {
        if (((this.method == 3) || (this.method == 4)) && (word.substr(word.length - 1, 1) == "\\")) {
            return [1, k.charCodeAt(0)];
        }
        var str = "", res: any, cc = "", pc = "", tE = "", vowA: any[] = [], s = "ÂĂÊÔƠƯêâăơôư", c = 0, dn = false, uw = this.upperCase(word), tv, g;
        var DAWEOFA = this.upperCase(this.aA.join() + this.eA.join() + this.mocA.join() + this.trangA.join() + this.oA.join() + this.english), h, uc;
        for (g = 0; g < sf.length; g++) {
            if (this.notNumber(sf[g])) {
                str += sf[g];
            } else {
                str += this.fromCharCode(sf[g]);
            }
        }
        var uk = this.upperCase(k), uni_array = this.repSign(k), w2 = this.upperCase(this.unV2(this.unV(word))), dont = "ƯA,ƯU".split(',');
        if (this.DAWEO.indexOf(uk) >= 0) {
            if (uk == this.moc) {
                if ((w2.indexOf("UU") >= 0) && (this.tw5 != dont[1])) {
                    if (w2.indexOf("UU") == (word.length - 2)) {
                        res = 2;
                    } else {
                        return false;
                    }
                } else if (w2.indexOf("UOU") >= 0) {
                    if (w2.indexOf("UOU") == (word.length - 3)) {
                        res = 2;
                    } else {
                        return false;
                    }
                }
            }
            if (!res) {
                for (g = 1; g <= word.length; g++) {
                    cc = word.substr(word.length - g, 1);
                    pc = this.upperCase(word.substr(word.length - g - 1, 1));
                    uc = this.upperCase(cc);
                    for (h = 0; h < dont.length; h++) {
                        if ((this.tw5 == dont[h]) && (this.tw5 == this.unV(pc + uc))) {
                            dn = true;
                        }
                    }
                    if (dn) {
                        dn = false;
                        continue;
                    }
                    if (str.indexOf(uc) >= 0) {
                        if (((uk == this.moc) && (this.unV(uc) == "U") && (this.upperCase(this.unV(word.substr(word.length - g + 1, 1))) == "A")) || ((uk == this.trang) && (this.unV(uc) == 'A') && (this.unV(pc) == 'U'))) {
                            if (this.unV(uc) == "U") {
                                tv = 1;
                            } else {
                                tv = 2;
                            }
                            var ccc = this.upperCase(word.substr(word.length - g - tv, 1));
                            if (ccc != "Q") {
                                res = g + tv - 1;
                            } else if (uk == this.trang) {
                                res = g;
                            } else if (this.moc != this.trang) {
                                return false;
                            }
                        } else {
                            res = g;
                        }
                        if (!this._whit || (uw.indexOf("Ư") < 0) || (uw.indexOf("W") < 0)) {
                            break;
                        }
                    } else if (DAWEOFA.indexOf(uc) >= 0) {
                        if (uk == this.D) {
                            if (cc == "đ") {
                                res = [g, 'd'];
                            } else if (cc == "Đ") {
                                res = [g, 'D'];
                            }
                        } else {
                            res = this.DAWEOF(cc, uk, g);
                        }
                        if (res) break;
                    }
                }
            }
        }

        var tEC: any;
        if ((uk != this.Z) && (this.DAWEO.indexOf(uk) < 0)) {
            tEC = this.retKC(uk);
            for (g = 0; g < tEC.length; g++) {
                tE += this.fromCharCode(tEC[g]);
            }
        }
        for (g = 1; g <= word.length; g++) {
            if (this.DAWEO.indexOf(uk) < 0) {
                cc = this.upperCase(word.substr(word.length - g, 1));
                pc = this.upperCase(word.substr(word.length - g - 1, 1));
                if (str.indexOf(cc) >= 0) {
                    if (cc == 'U') {
                        if (pc != 'Q') {
                            c++;
                            vowA[vowA.length] = g;
                        }
                    } else if (cc == 'I') {
                        if ((pc != 'G') || (c <= 0)) {
                            c++;
                            vowA[vowA.length] = g;
                        }
                    } else {
                        c++;
                        vowA[vowA.length] = g;
                    }
                } else if (uk != this.Z) {
                    for (h = 0; h < uni_array.length; h++) if (uni_array[h] == word.charCodeAt(word.length - g)) {
                        if (this.ckspell(word, k)) {
                            return false;
                        }
                        return [g, tEC[h % 24]];
                    }
                    for (h = 0; h < tEC.length; h++) {
                        if (tEC[h] == word.charCodeAt(word.length - g)) {
                            return [g, this.fromCharCode(this.$_skey[h])];
                        }
                    }
                }
            }
        }
        if ((uk != this.Z) && (typeof (res) != 'object')) {
            if (this.ckspell(word, k)) {
                return false;
            }
        }
        if (this.DAWEO.indexOf(uk) < 0) {
            for (g = 1; g <= word.length; g++) {
                if ((uk != this.Z) && (s.indexOf(word.substr(word.length - g, 1)) >= 0)) {
                    return g;
                } else if (tE.indexOf(word.substr(word.length - g, 1)) >= 0) {
                    for (h = 0; h < tEC.length; h++) {
                        if (word.substr(word.length - g, 1).charCodeAt(0) == tEC[h]) {
                            return [g, this.fromCharCode(this.$_skey[h])];
                        }
                    }
                }
            }
        }
        if (res) {
            return res;
        }
        if ((c == 1) || (uk == this.Z)) {
            return vowA[0];
        } else if (c == 2) {
            var v = 2;
            if (word.substr(word.length - 1) == " ") {
                v = 3;
            }
            var ttt = this.upperCase(word.substr(word.length - v, 2));
            if ((this.oldAccent === 0) && ((ttt == "UY") || (ttt == "OA") || (ttt == "OE"))) {
                return vowA[0];
            }
            var c2 = 0, fdconsonant, sc = "BCD" + this.fromCharCode(272) + "GHKLMNPQRSTVX", dc = "CH,GI,KH,NGH,GH,NG,NH,PH,QU,TH,TR".split(',');
            for (h = 1; h <= word.length; h++) {
                fdconsonant = false;
                for (g = 0; g < dc.length; g++) {
                    if (this.upperCase(word.substr(word.length - h - dc[g].length + 1, dc[g].length)).indexOf(dc[g]) >= 0) {
                        c2++;
                        fdconsonant = true;
                        if (dc[g] != 'NGH') {
                            h++;
                        } else {
                            h += 2;
                        }
                    }
                }
                if (!fdconsonant) {
                    if (sc.indexOf(this.upperCase(word.substr(word.length - h, 1))) >= 0) {
                        c2++;
                    } else {
                        break;
                    }
                }
            }
            if ((c2 == 1) || (c2 == 2)) {
                return vowA[0];
            } else {
                return vowA[1];
            }
        } else if (c == 3) {
            return vowA[1];
        } else return false;
    }

    private replaceChar(o: any, pos: number, c: any) {
        var bb = false;
        var replaceBy: any, wfix, r;
        if (!this.notNumber(c)) {
            replaceBy = this.fromCharCode(c);
            wfix = this.upperCase(this.unV(this.fromCharCode(c)));
            this.changed = true;
        } else {
            replaceBy = c;
            if ((this.upperCase(c) == "O") && this._whit) {
                bb = true;
            }
        }
        if (!o.data) {
            var savePos = o.selectionStart, sst = o.scrollTop;
            r = "";
            if ((this.upperCase(o.value.substr(pos - 1, 1)) == 'U') && (pos < savePos - 1) && (this.upperCase(o.value.substr(pos - 2, 1)) != 'Q')) {
                if ((wfix == "Ơ") || bb) {
                    if (o.value.substr(pos - 1, 1) == 'u') {
                        r = this.fromCharCode(432);
                    } else {
                        r = this.fromCharCode(431);
                    }
                }
                if (bb) {
                    this.changed = true;
                    if (c == "o") {
                        replaceBy = "ơ";
                    } else {
                        replaceBy = "Ơ";
                    }
                }
            }
            o.value = o.value.substr(0, pos) + replaceBy + o.value.substr(pos + 1);
            if (r) o.value = o.value.substr(0, pos - 1) + r + o.value.substr(pos);
            o.setSelectionRange(savePos, savePos);
            o.scrollTop = sst;
        } else {
            r = "";
            if ((this.upperCase(o.data.substr(pos - 1, 1)) == 'U') && (pos < o.pos - 1)) {
                if ((wfix == "Ơ") || bb) {
                    if (o.data.substr(pos - 1, 1) == 'u') {
                        r = this.fromCharCode(432);
                    } else {
                        r = this.fromCharCode(431);
                    }
                }
                if (bb) {
                    this.changed = true;
                    if (c == "o") {
                        replaceBy = "ơ";
                    } else {
                        replaceBy = "Ơ";
                    }
                }
            }
            o.deleteData(pos, 1);
            o.insertData(pos, replaceBy);
            if (r) {
                o.deleteData(pos - 1, 1);
                o.insertData(pos - 1, r);
            }
        }
        if (this._whit) {
            this._whit = false;
        }
    }

    private tr(k: string, word: string, by: any[], sf: any[], i: number) {
        var r, pos = this.findC(word, k, sf), g;
        if (pos) {
            if (pos[1]) {
                return this.replaceChar(this.oc, i - pos[0], pos[1]);
            } else {
                var c, pC = word.substr(word.length - pos, 1), cmp;
                r = sf;
                for (g = 0; g < r.length; g++) {
                    if (this.notNumber(r[g]) || (r[g] == "e")) {
                        cmp = pC;
                    } else {
                        cmp = pC.charCodeAt(0);
                    }
                    if (cmp == r[g]) {
                        if (!this.notNumber(by[g])) {
                            c = by[g];
                        } else {
                            c = by[g].charCodeAt(0);
                        }

                        return this.replaceChar(this.oc, i - pos, c);
                    }
                }
            }
        }
        return false;
    }

    private main(word: string, k: string, i: number, a: any[], noNormC: boolean) {
        var uk = this.upperCase(k), bya = [this.db1, this.ab1, this.eb1, this.ob1, this.mocb1, this.trangb1], got = false, t = "d,D,a,A,a,A,o,O,u,U,e,E,o,O".split(",");
        var sfa = [this.ds1, this.as1, this.es1, this.os1, this.mocs1, this.trangs1], by: any[] = [], sf: any[] = [], h, g;
        if ((this.method == 2) || ((this.method === 0) && (a[0] == "9"))) {
            this.DAWEO = "6789";
            this.SFJRX = "12534";
            this.S = "1";
            this.F = "2";
            this.J = "5";
            this.R = "3";
            this.X = "4";
            this.Z = "0";
            this.D = "9";
            this.FRX = "234";
            this.AEO = "6";
            this.moc = "7";
            this.trang = "8";
            this.them = "678";
            this.A = "^";
            this.E = "^";
            this.O = "^";
        } else if ((this.method == 3) || ((this.method === 0) && (a[4] == "+"))) {
            this.DAWEO = "^+(D";
            this.SFJRX = "'`.?~";
            this.S = "'";
            this.F = "`";
            this.J = ".";
            this.R = "?";
            this.X = "~";
            this.Z = "-";
            this.D = "D";
            this.FRX = "`?~";
            this.AEO = "^";
            this.moc = "+";
            this.trang = "(";
            this.them = "^+(";
            this.A = "^";
            this.E = "^";
            this.O = "^";
        } else if ((this.method == 4) || ((this.method === 0) && (a[4] == "*"))) {
            this.DAWEO = "^*(D";
            this.SFJRX = "'`.?~";
            this.S = "'";
            this.F = "`";
            this.J = ".";
            this.R = "?";
            this.X = "~";
            this.Z = "-";
            this.D = "D";
            this.FRX = "`?~";
            this.AEO = "^";
            this.moc = "*";
            this.trang = "(";
            this.them = "^*(";
            this.A = "^";
            this.E = "^";
            this.O = "^";
        } else if ((this.method == 1) || ((this.method === 0) && (a[0] == "D"))) {
            this.SFJRX = "SFJRX";
            this.DAWEO = "DAWEO";
            this.D = 'D';
            this.S = 'S';
            this.F = 'F';
            this.J = 'J';
            this.R = 'R';
            this.X = 'X';
            this.Z = 'Z';
            this.FRX = "FRX";
            this.them = "AOEW";
            this.trang = "W";
            this.moc = "W";
            this.A = "A";
            this.E = "E";
            this.O = "O";
        }
        if (this.SFJRX.indexOf(uk) >= 0) {
            var ret = this.sr(word, k, i);
            got = true;
            if (ret) {
                return ret;
            }
        } else if (uk == this.Z) {
            sf = this.repSign(null);
            for (h = 0; h < this.english.length; h++) {
                sf[sf.length] = this.lowen.charCodeAt(h);
                sf[sf.length] = this.english.charCodeAt(h);
            }
            for (h = 0; h < 5; h++) {
                for (g = 0; g < this.$_skey.length; g++) {
                    by[by.length] = this.$_skey[g];
                }
            }
            for (h = 0; h < t.length; h++) {
                by[by.length] = t[h];
            }
            got = true;
        } else {
            for (h = 0; h < a.length; h++) {
                if (a[h] == uk) {
                    got = true;
                    by = by.concat(bya[h]);
                    sf = sf.concat(sfa[h]);
                }
            }
        }
        if (uk == this.moc) {
            this._whit = true;
        }
        if (!got) {
            if (noNormC) {
                return;
            } else {
                return this.normC(word, k, i);
            }
        }
        return this.DAWEOZ(k, word, by, sf, i, uk);
    }

    private DAWEOZ(k: string, word: string, by: any[], sf: any[], i: number, uk: string) {
        if ((this.DAWEO.indexOf(uk) >= 0) || (this.Z.indexOf(uk) >= 0)) {
            return this.tr(k, word, by, sf, i);
        }
    }

    private normC(word: string, k: string, i: any) {
        var uk = this.upperCase(k), u = this.repSign(null), fS, c, j, h;
        if (k.charCodeAt(0) == 32) {
            return;
        }
        for (j = 1; j <= word.length; j++) {
            for (h = 0; h < u.length; h++) {
                if (u[h] == word.charCodeAt(word.length - j)) {
                    if (h <= 23) {
                        fS = this.S;
                    } else if (h <= 47) {
                        fS = this.F;
                    } else if (h <= 71) {
                        fS = this.J;
                    } else if (h <= 95) {
                        fS = this.R;
                    } else {
                        fS = this.X;
                    }
                    c = this.$_skey[h % 24];
                    if ((this.$_alphabet.indexOf(uk) < 0) && (this.D2.indexOf(uk) < 0)) {
                        return word;
                    }
                    word = this.unV(word);

                    if (!this.changed) {
                        word += k;
                    }

                    var sp = this.oc.selectionStart, pos = sp;
                    if (!this.changed) {
                        var sst = this.oc.scrollTop;
                        pos += k.length;
                        if (!this.oc.data) {
                            this.oc.value = this.oc.value.substr(0, sp) + k + this.oc.value.substr(this.oc.selectionEnd);
                            this.changed = true;
                            this.oc.scrollTop = sst;
                        } else {
                            this.oc.insertData(this.oc.pos, k);
                            this.oc.pos++;
                            if (this._range) {
                                this._range.setEnd(this.oc, this.oc.pos);
                            }
                            this.specialChange = true;
                        }
                    }
                    if (!this.oc.data) {
                        this.oc.setSelectionRange(pos, pos);
                    }
                    if (!this.ckspell(word, fS)) {
                        this.replaceChar(this.oc, i - j, c);
                        var a = [this.D];
                        if (!this.oc.data) {
                            this.main(word, fS, pos, a, false);
                        } else {
                            var ww = this.mozGetText(this.getEditorObject(this.oc));
                            this.main(ww[0], fS, ww[1], a, false);
                        }
                    }
                }
            }
        }
    }

    private DAWEOF(cc: string, k: string, g: number) {
        var ret: any = [g], kA = [this.A, this.moc, this.trang, this.E, this.O], z, a;
        var ccA = [this.aA, this.mocA, this.trangA, this.eA, this.oA], ccrA = [this.arA, this.mocrA, this.arA, this.erA, this.orA];
        for (a = 0; a < kA.length; a++) {
            if (k == kA[a]) {
                for (z = 0; z < ccA[a].length; z++) {
                    if (cc == ccA[a][z]) {
                        ret[1] = ccrA[a][z];
                    }
                }
            }
        }
        if (ret[1]) {
            return ret;
        } else {
            return false;
        }
    }

    private retKC(k: string): any {
        if (k == this.S) {
            return [225, 7845, 7855, 233, 7871, 237, 243, 7889, 7899, 250, 7913, 253, 193, 7844, 7854, 201, 7870, 205, 211, 7888, 7898, 218, 7912, 221];
        }
        if (k == this.F) {
            return [224, 7847, 7857, 232, 7873, 236, 242, 7891, 7901, 249, 7915, 7923, 192, 7846, 7856, 200, 7872, 204, 210, 7890, 7900, 217, 7914, 7922];
        }
        if (k == this.J) {
            return [7841, 7853, 7863, 7865, 7879, 7883, 7885, 7897, 7907, 7909, 7921, 7925, 7840, 7852, 7862, 7864, 7878, 7882, 7884, 7896, 7906, 7908, 7920, 7924];
        }
        if (k == this.R) {
            return [7843, 7849, 7859, 7867, 7875, 7881, 7887, 7893, 7903, 7911, 7917, 7927, 7842, 7848, 7858, 7866, 7874, 7880, 7886, 7892, 7902, 7910, 7916, 7926];
        }
        if (k == this.X) {
            return [227, 7851, 7861, 7869, 7877, 297, 245, 7895, 7905, 361, 7919, 7929, 195, 7850, 7860, 7868, 7876, 296, 213, 7894, 7904, 360, 7918, 7928];
        }
        return [];
    }

    private unV(word: string) {
        var u = this.repSign(null), b, a;
        for (a = 1; a <= word.length; a++) {
            for (b = 0; b < u.length; b++) {
                if (u[b] == word.charCodeAt(word.length - a)) {
                    word = word.substr(0, word.length - a) + this.fromCharCode(this.$_skey[b % 24]) + word.substr(word.length - a + 1);
                }
            }
        }
        return word;
    }

    private unV2(word: string) {
        var a, b;
        for (a = 1; a <= word.length; a++) {
            for (b = 0; b < this.$_skey.length; b++) {
                if (this.$_skey[b] == word.charCodeAt(word.length - a)) {
                    word = word.substr(0, word.length - a) + this.skey2[b] + word.substr(word.length - a + 1);
                }
            }
        }
        return word;
    }

    private repSign(k: string | null): any {
        var t: any[] = [], u: any[] = [], a, b;
        for (a = 0; a < 5; a++) {
            if ((k === null) || (this.SFJRX.substr(a, 1) != this.upperCase(k))) {
                t = this.retKC(this.SFJRX.substr(a, 1));
                for (b = 0; b < t.length; b++) u[u.length] = t[b];
            }
        }
        return u;
    }

    private sr(word: string, k: string, i: number) {
        var sf = this.getSF(), pos = this.findC(word, k, sf);
        if (pos) {
            if (pos[1]) {
                this.replaceChar(this.oc, i - pos[0], pos[1]);
            } else {
                var c = this.retUni(word, k, pos);
                this.replaceChar(this.oc, i - pos, c);
            }
        }
        return false;
    }

    private retUni(word: string, k: string, pos: number) {
        var u = this.retKC(this.upperCase(k)), uC, lC, c = word.charCodeAt(word.length - pos), a, t = this.fromCharCode(c);
        for (a = 0; a < this.$_skey.length; a++) {
            if (this.$_skey[a] == c) {
                if (a < 12) {
                    lC = a;
                    uC = a + 12;
                } else {
                    lC = a - 12;
                    uC = a;
                }
                if (t != this.upperCase(t)) {
                    return u[lC];
                }
                return u[uC];
            }
        }
    }

    private checkCode(code: number) {
        if (((this.onOff === 0) || ((code < 45) && (code != 42) && (code != 32) && (code != 39) && (code != 40) && (code != 43)) || (code == 145) || (code == 255))) {
            return true;
        }
        return false;
    }

    private notWord(word: string) {
        var str = " \r\n#,\\;.:-_()<>+-*/=?!\"$%{}[]\'~|^@&\t" + this.fromCharCode(160);
        return (str.indexOf(word) >= 0);
    }

    private notNumber(word: any) {
        if (isNaN(word) || (word == 'e')) {
            return true;
        } else {
            return false;
        }
    }

    private upperCase(word: string) {
        word = word.toUpperCase();
        var str = "êôơâăưếốớấắứềồờầằừễỗỡẫẵữệộợậặự", rep = "ÊÔƠÂĂƯẾỐỚẤẮỨỀỒỜẦẰỪỄỖỠẪẴỮỆỘỢẶỰ", io;
        for (var i = 0; i < word.length; i++) {
            io = str.indexOf(word.substr(i, 1));
            if (io >= 0) {
                word = word.substr(0, i) + rep.substr(io, 1) + word.substr(i + 1);
            }
        }
        return word;
    }

    // Public API
    public keyPressHandler(e: KeyboardEvent) {
        var el: any = e.target, code = e.which;
        if (e.ctrlKey) {
            return;
        }
        if (e.altKey && (code != 92) && (code != 126)) {
            return;
        }
        // Basic check for input types - can be extended
        // if(inputTypes.indexOf(el.type) < 0) ... 

        if (this.checkCode(code)) {
            return;
        }
        this.sk = this.fromCharCode(code);

        // Check exclude list
        for (let i = 0; i < this.exclude.length; i++) {
            if ((this.exclude[i].length > 0) && (el.name == this.exclude[i] || el.id == this.exclude[i])) {
                return;
            }
        }
        if (el.readOnly) return;

        this.start(el, e);
        if (this.changed) {
            this.changed = false;
            e.preventDefault();
            return false;
        }
        return;
    }

    public ifMoz(e: any) {
        // Init code for editable iframes and divs
        var code = e.which;
        // In the original code, it tries to access AVIMObj from the iframe's window or parent
        // Here we assume 'this' is the AVIM instance we want to use.

        if (e.ctrlKey || (e.altKey && (code != 92) && (code != 126))) return;

        // get current caret and its node
        // Note: This part relies heavily on DOM APIs that might differ in iframes
        // For now, we'll assume we are running in the context where we can access the selection
        var cwi = e.target.ownerDocument.defaultView || window;
        var sel = cwi.getSelection();
        var range = sel ? sel.getRangeAt(0) : document.createRange();
        this._range = range;
        var node: any = range.endContainer, newPos;

        this.sk = this.fromCharCode(code);
        this.saveStr = "";
        if (this.checkCode(code) || !range.startOffset || (typeof (node.data) == 'undefined')) return;
        node.sel = false;

        if (node.data) {
            this.saveStr = node.data.substr(range.endOffset);
            if (range.startOffset != range.endOffset) {
                node.sel = true;
            }
            node.deleteData(range.startOffset, node.data.length);
        }

        if (!node.data) {
            range.setStart(node, 0);
            range.setEnd(node, range.endOffset);
            sel.removeAllRanges();
            sel.addRange(range);
            return;
        }

        node.value = node.data;
        node.pos = node.data.length;
        node.which = code;
        this.start(node, e);
        node.insertData(node.data.length, this.saveStr);
        newPos = node.data.length - this.saveStr.length;

        // Set caret back to node
        range.setStart(node, newPos);
        range.setEnd(node, newPos);
        sel.removeAllRanges();
        sel.addRange(range);

        if (this.specialChange) {
            this.specialChange = false;
            this.changed = false;
            node.deleteData(node.pos - 1, 1);
        }
        if (this.changed) {
            this.changed = false;
            e.preventDefault();
        }
    }
}
