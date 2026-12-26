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
            if (h>maxh) {
                water += (h-maxh) * (j-i-1);
                maxh = h;
            }
            if (height[i] > height[j]) {
                j--;
                if (i<j) water -= Math.min(maxh, height[j])
            }
            else {
                i++;
                if (i<j) water -= Math.min(maxh, height[i])
            }
        }
        return water;
    }
}
