class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        nums.sort((a, b) => a - b);
        const result: number[][] = [];

        for (let i = 0; i < nums.length - 2; i++) {
            // the smallest number is positive, so no triplet can sum to 0
            if (nums[i] > 0) break;

            // skip duplicate fixed numbers
            if (i > 0 && nums[i] === nums[i - 1]) continue;

            let left = i + 1;
            let right = nums.length - 1;

            while (left < right) {
                const sum = nums[i] + nums[left] + nums[right];

                if (sum > 0) {
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    result.push([nums[i], nums[left], nums[right]]);
                    left++;
                    

                    // skip duplicate values for left
                    while (left < right && nums[left] === nums[left - 1]) {
                        left++;
                    }
                }
            }
        }

        return result;
    }
}
