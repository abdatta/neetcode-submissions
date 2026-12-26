class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let backmax = 0;
        let maxprofits = 0;
        for (let i=prices.length - 2; i>=0; i--) {
            backmax = Math.max(prices[i+1], backmax);
            maxprofits = Math.max(maxprofits, backmax - prices[i])
        }
        return maxprofits;
    }
}
