class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let i = 0;
        let j = s.length - 1;
        const isChar = (a) => {
            const c = a.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0);
            return c >= 0 && c < 26;
        }
        const isNum = (a) => {
            const c = a.toLowerCase().charCodeAt(0) - '0'.charCodeAt(0);
            return c >= 0 && c < 10;
        }
        const isAlphaNum = (a) => isChar(a) || isNum(a);
        while (i < j) {
            const ci = s.charAt(i).toLowerCase();
            const cj = s.charAt(j).toLowerCase();
            if (!isAlphaNum(ci)) {
                i++;
                continue;
            }
            if (!isAlphaNum(cj)) {
                j--;
                continue;
            }
            if (ci !== cj)
                return false;
            i++; j--;
        }
        return true;
    }
}
