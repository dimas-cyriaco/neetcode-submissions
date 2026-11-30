class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums: number[]): void {
        const counters = [0, 0, 0];

        nums.forEach(v => {
            counters[v] += 1;
        });

        let currentIndex = 0;

        counters.forEach((counter, color) => {
            for (let i = 0; i < counter; i++) {
                nums[currentIndex] = color;
                currentIndex++;
            }
        });
    }
}
