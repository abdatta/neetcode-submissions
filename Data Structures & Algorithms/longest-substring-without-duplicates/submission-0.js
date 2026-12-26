class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        const set = new Set();
        let i=0, j=0, max = 0;
        while (j<s.length) {
            const c = s.charAt(j);
            if (!set.has(c)) {
                set.add(c);
                j++;
                continue;
            }
            const len = j - i;
            if (len > max) max = len;
            while (s.charAt(i) !== c) {
                set.delete(s.charAt(i));
                i++;
            }
            i++;
            j++;
        }
        const len = j - i;
        if (len > max) max = len;
        return max;
    }
}
