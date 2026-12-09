class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let best = 0;
        let min = prices[0];

        for (let i = 0; i < prices.length; i++) {
            let profit = prices[i] - min;
            best = Math.max(profit, best);
            min = Math.min(prices[i], min);
        }
        return best;
    }
}
