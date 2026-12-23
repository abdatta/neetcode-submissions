class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freq = {};
        for (const n of nums) {
            freq[n] ??= 0;
            freq[n]++;
        }
        const arr = Object.entries(freq).sort((a, b) => b[1] - a[1])
        console.log(arr)
        return arr.slice(0, k).map(a => +a[0]);
    }
}
