class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const n = nums.length;
        const prefs = Array(n).fill(1);
        const suffs = Array(n).fill(1);
        let p = 1, s = 1;
        for (let i=1; i<n; i++) {
            prefs[i] = p = p * nums[i-1];
        }
        for (let i = n-2; i>=0; i--) {
            suffs[i] = s = s * nums[i+1];
        }
        return Array(n).fill(0).map((_, i) => prefs[i] * suffs[i]);
    }
}
