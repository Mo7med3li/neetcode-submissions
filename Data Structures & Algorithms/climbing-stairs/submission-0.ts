class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        if (n <= 2) return n;
        let one = 1;
        let two = 2;
        for (let i = 1; i < n - 1; i++) {
            const next = one + two;
            one = two;
            two = next;
        }
        return two;
    }
}
