class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const freqM = new Map();
        let i=0, j=0;
        const getMaxF = () => {
            let maxf = 0;
            for (const f of freqM.values()) {
                if (f > maxf) maxf = f;
            }
            // console.log(freqM);
            // console.log("getMaxF(): " + maxf);
            return maxf;
        }
        const incI = () => {
            const c = s.charAt(i);
            const f = freqM.get(c);
            freqM.set(c, f-1);
            i++;
        }
        const incJ = () => {
            const c = s.charAt(j);
            const f = freqM.get(c) ?? 0;
            freqM.set(c, f+1);
            j++;
        }
        let maxl = 0;
        while (j<s.length) {
            incJ();
            const maxf = getMaxF();
            const len = j - i;
            if (len - maxf > k) incI();
            else if (len > maxl) maxl = len;
        }
        return maxl;
    }
}
