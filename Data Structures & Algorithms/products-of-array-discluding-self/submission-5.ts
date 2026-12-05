class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const result = [];
        const result2 = [];
        const arr2 = [];
        let current = 1;
        for (const n of nums) {
            result.push(current);
            current = current * n;
        }

        current = 1;
        for (let i = nums.length - 1; i >= 0; i--) {
            arr2.push(current);
            current = current * nums[i];
        }
        
        let left =0
        let right = result.length -1
        while(left < nums.length){
           result2.push( arr2[right] * result[left])
           left++
           right--
        }
        
        return result2;
    }
}
