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
        const farr = [];
        for (const [n, f] of Object.entries(freq)) {
            farr[f] ??= [];
            farr[f].push(+n);
        }
        const arr = [];
        for (let i=farr.length-1;i>=0;i--) {
            if (!farr[i]) continue;
            arr.push(...farr[i]);
            if (arr.length >= k) return arr;
        }
        return [];
    }
}
