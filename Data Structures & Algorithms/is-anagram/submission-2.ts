class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length!==t.length) return false 
        const map1 = new Map()
        const map2 = new Map()
        for (let i =0; i<s.length;i++){
            map1.set(s[i],(map1.get(s[i])||0)+1)
            map2.set(t[i],(map2.get(t[i])||0)+1)
        }
   
    for ( const keys of map2.keys())
        if(map1.get(keys)!== map2.get(keys)){
            return false
        }
        return true
    }
}
