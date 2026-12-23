class Solution {
    encode(strs) {
        return strs.map(s => s.length + "#" + s).join("");
    }

    decode(str) {
        const strs = [];
        let i = 0;

        while (i < str.length) {
            const j = str.indexOf("#", i);
            const len = Number(str.slice(i, j));

            i = j + 1;
            strs.push(str.slice(i, i + len));
            i += len;
        }

        return strs;
    }
}