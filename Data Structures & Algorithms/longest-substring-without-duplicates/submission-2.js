class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const map = new Map();
        let i=0, j=0, max=0;
        while (j < s.length) {
            const len = j - i;
            if (len > max) max = len;
            const c = s.charAt(j);
            const k = map.get(c);
            if (k != null && k+1 > i) i = k+1;
            map.set(c, j++);
        }
        const len = j - i;
        if (len > max) max = len;
        return max;
    }
}
