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

    // climbStairs(n: number): number {
    //     let ways = 0;

    //     let state = [0];

    //     let cache = {};

    //     for (let i = 0; i < n; i++) {
    //         const newState = [];

    //         state.forEach((step) => {
    //             const nextStepLeft = step + 1;
    //             const nextStepRight = step + 2;

    //             if (cache[nextStepLeft]) {
    //                 ways += cache[nextStepLeft];
    //             } else if ((nextStepLeft === n)) {
    //                 ways += 1;
    //             } else if (nextStepLeft < n) {
    //                 newState.push(nextStepLeft);
    //             }; 

    //             if (cache[nextStepRight]) {
    //                 ways += cache[nextStepRight];
    //             } else if ((nextStepRight === n)) {
    //                 ways += 1;
    //             } else if (nextStepRight < n) {
    //                 newState.push(nextStepRight);
    //             };
    //         })

    //         state = newState;

    //     }

    //     return ways;
    // }
}
