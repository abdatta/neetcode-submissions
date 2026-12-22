class Solution {
    getFreq(s) {
        const freq = Array(26).fill(0);
        for (const l of s) {
            const i = l.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0);
            freq[i]++;
        }
        return freq;
    }
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const freqS = this.getFreq(s);
        const freqT = this.getFreq(t);
        return freqS.every((l, i) => l === freqT[i]);
    }
}
