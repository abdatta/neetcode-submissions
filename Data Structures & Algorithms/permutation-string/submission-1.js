class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        const s1l = s1.length;
        const s1freq = Array(26).fill(0);
        const c2i = (c) => c.charCodeAt(0) - 'a'.charCodeAt(0);
        for (const c of s1) s1freq[c2i(c)]++;
        const sfreq = Array(26).fill(0)
        const eq = () => s1freq.every((s, i) => s === sfreq[i]);
        for (let j=0; j < s2.length; j++) {
            const c = s2.charAt(j);
            const i = j - s1l;
            sfreq[c2i(c)]++;
            if (i>=0) {
                sfreq[c2i(s2.charAt(i))]--;
            }
            if (eq()) return true;
        }
        return false;
    }
}
