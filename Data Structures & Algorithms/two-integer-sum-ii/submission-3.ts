class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        const map = new Map()

        for(let i =0 ; i < numbers.length ; i ++){
            const diff = target - numbers[i]
            if(map.has(diff)){
                return [map.get(diff) +1, i+1]
            }
            map.set(numbers[i],i)
        }
        return []
    }
}
