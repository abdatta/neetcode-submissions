class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const n = nums.length;
        const output = Array(n); output[0] = 1;
        let p = 1, s = 1;
        for (let i=1; i<n; i++) {
            output[i] = p = p * nums[i-1];
        }
        for (let i = n-2; i>=0; i--) {
            s = s * nums[i+1];
            output[i] *= s;
        }
        return output;
    }
}
