class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        let cache: Record<number, number> = {};
        return this.climbStep(0, n, cache);
    }

    private climbStep(currentStep: number, target: number, cache: Record<number, number>): number {
        if (currentStep === target) return 1;
        if (currentStep > target) return 0;

        const cached = cache[currentStep];

        if (cached) return cached;

        const result = this.climbStep(currentStep + 1, target, cache) + this.climbStep(currentStep + 2, target, cache);
        cache[currentStep] = result;

        return result;
    }
}
