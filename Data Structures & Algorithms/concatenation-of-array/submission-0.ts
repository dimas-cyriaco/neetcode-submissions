class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        const ans: number[] = [...nums];

        // nums.forEach((v, i) => {
        //     console.log('v', v);
        //     console.log('i', i);

        //     ans.push(v);
        // });

        const n = nums.length;

        for (let i = 0; i < n; i++) {
            ans[i + n] = nums[i];
        }

        return ans;
    }
}
