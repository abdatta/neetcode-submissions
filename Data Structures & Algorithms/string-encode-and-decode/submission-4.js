class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let s = ""
        for (const str of strs) {
            s += "," + str.replaceAll(",", "|,");
        }
        return s;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const strs = [];
        let prevS = ""
        for (const s of str) {
            let last = strs.at(-1)
            if (s === ",") {
                if (prevS === "|")
                    last[last.length-1] = ","
                else strs.push(last = [])
            }
            else last.push(s);
            prevS=s;
        }
        return strs.map(s => s.join(""));
    }
}
