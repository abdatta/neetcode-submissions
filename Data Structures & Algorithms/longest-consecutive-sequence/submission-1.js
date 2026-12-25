class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const startM = new Map();
        const endM = new Map();
        for (const num of nums) {
            if (startM.has(num) || endM.has(num)) continue;
            const canJoinFromBack = endM.has(num - 1);
            const canJoinFromFront = startM.has(num + 1);
            if (!canJoinFromBack && !canJoinFromFront) {
                startM.set(num, 1);
                endM.set(num, 1);
            } else if (canJoinFromBack && !canJoinFromFront) {
                const len = endM.get(num - 1);
                endM.delete(num - 1);
                endM.set(num, len + 1);
                startM.set(num - len, len + 1);
            } else if (!canJoinFromBack && canJoinFromFront) {
                const len = startM.get(num + 1);
                startM.delete(num + 1);
                startM.set(num, len + 1);
                endM.set(num + len, len + 1);
            } else {
                // join two sequences
                const lenS = startM.get(num + 1);
                const lenE = endM.get(num - 1);
                startM.delete(num + 1);
                endM.delete(num - 1);
                startM.set(num - lenE, lenS + lenE + 1);
                endM.set(num + lenS, lenS + lenE + 1);
            }
        }
        const max = Math.max(0, ...startM.values());
        return max;
    }
}
