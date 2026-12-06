class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        let result = [];

        let sorted = nums.sort((a, b) => a - b);
        for (let i = 0; i < nums.length; i++) {
            let left = i + 1;
            let right = nums.length - 1;
            while (left < right) {
                const sum = nums[left] + nums[right] + sorted[i];
                if (sum === 0) {
                    if (nums[i] !== nums[i - 1]) {
                        result.push([nums[left], nums[right], sorted[i]]);
                    }
                    left++;
                    right--;
                    while (nums[left] === nums[left - 1]) {
                        left++;
                    }
                } else if (sum > 0) {
                    right--;
                } else {
                    left++;
                }
            }
        }

        return result;
    }
}
