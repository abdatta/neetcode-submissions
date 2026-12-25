class Solution {
    getAllPairs(nums, target, startI) {
        let i=startI;
        let j= nums.length - 1;
        const pairs = [];
        while (i < j) {
            const sum = nums[i] + nums[j];
            if (sum === target) pairs.push([nums[i], nums[j]]);
            if (sum > target) do { j--; } while (nums[j] === nums[j+1]);
            else do { i++; } while (nums[i-1] === nums[i]);
        }
        return pairs;
    }
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        const triplets = [];
        for (const i in nums) {
            const n = nums[i];
            if (nums[i-1] === n) continue;
            const pairs = this.getAllPairs(nums, -n, +i+1);
            triplets.push(...pairs.map(p => ([n, ...p])));
        }
        return triplets;
    }
}
