class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let clean = "";
        let reverse = "";
        for (const char of s) {
            if (/[a-z0-9]/i.test(char)) {
                clean += char.toLowerCase();
            }
        }
     
        for (let i = clean.length - 1; i >= 0; i--) {
            reverse += clean[i];
        }
       
        return clean === reverse;
    }
}
