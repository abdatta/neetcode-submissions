class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let i=0;
        let j = height.length-1;
        let maxh=0, water=0;
        while (i<j) {
            const h = Math.min(height[i], height[j]);
            maxh = Math.max(maxh, h)
            water += (maxh - h)
            if (height[i] > height[j]) j--;
            else i++;
        }
        return water;
    }
}
