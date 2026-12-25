class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let i = 0;
        let j = heights.length - 1;
        let maxp = 0;
        while (i < j) {
            const p = (j-i)*Math.min(heights[i], heights[j]);
            if (p > maxp) maxp = p;
            if (heights[i] > heights[j]) j--;
            else i++;
        }
        return maxp;
    }
}
