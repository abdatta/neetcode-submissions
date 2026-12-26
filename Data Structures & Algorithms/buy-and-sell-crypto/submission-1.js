class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const backmax = Array(prices.length).fill(0);
        for (let i=prices.length - 2; i>=0; i--) {
            backmax[i] = Math.max(prices[i+1], backmax[i+1]);
        }
        let maxprofits = 0;
        for (let i=0; i<prices.length; i++) {
            maxprofits = Math.max(maxprofits, backmax[i] - prices[i])
        }
        return maxprofits;
    }
}
