class Solution {
    getSign(str) {
        const f = Array(26).fill(0);
        for (const s of str) {
            const i = s.charCodeAt(0) - 'a'.charCodeAt(0);
            if (i < 0 || i >= 26) throw new Error("Char out of bounds!");
            f[i]++;
        }
        return f.join();
    }
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const subs = {};
        for (const str of strs) {
            const sign = this.getSign(str);
            (subs[sign] ??= []).push(str);
        }
        return Object.values(subs);
    }
}
