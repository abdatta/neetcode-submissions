class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const arr = [];
        for (const i of nums) {
            if (arr[i] === true) return true;
            arr[i] = true;
        }
        return false;
    }
}
