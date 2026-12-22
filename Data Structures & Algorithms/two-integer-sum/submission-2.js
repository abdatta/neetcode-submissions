class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const s = new Map();
        for (let i in nums) {
            i = +i;
            const n = nums[i];
            if (s.has(target - n)) return [s.get(target - n), i];
            s.set(n, i);
        }
        return [];
    }
}
