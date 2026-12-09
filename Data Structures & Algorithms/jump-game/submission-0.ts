class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        let farthest = 0;

        for (let i = 0; i < nums.length; i++) {
            if (farthest < i) return false;
            farthest = Math.max(farthest, i + nums[i]);
        }

        return true;
    }
}
