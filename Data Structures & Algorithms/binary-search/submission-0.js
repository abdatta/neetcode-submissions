class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let i = 0,
            j = nums.length;
        while (i <= j) {
            let mid = Math.floor((i + j) / 2);
            const n = nums[mid];
            if (n === target) return mid;
            if (target > n) i = mid + 1;
            else j = mid - 1;
        }
        return -1;
    }
}
