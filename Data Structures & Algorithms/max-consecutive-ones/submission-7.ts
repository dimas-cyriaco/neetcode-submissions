class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let previousValue = nums[0];

        let consecutiveCount = previousValue === 1 ? 1 : 0;
        let maxConsecutiveCount = consecutiveCount;

        for (let i = 1; i < nums.length; i++) {
            const currentValue = nums[i];

            if (currentValue === 1) {
                if (previousValue === 1) {
                    consecutiveCount += 1;   
                } else {
                    consecutiveCount = 1;
                }
            }

            if (currentValue !== 1 || i >= nums.length - 1) {
                if (consecutiveCount > maxConsecutiveCount) {
                    maxConsecutiveCount = consecutiveCount;
                }

                consecutiveCount = 0;
            }

            previousValue = currentValue;
        }

        return maxConsecutiveCount;
    }
}
