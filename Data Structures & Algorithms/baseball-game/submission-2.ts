class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        const records: number[] = [];

        operations.forEach((currentOperation, i) => {
            const prev = records[records.length - 1];
            const beforePrev = records[records.length - 2];

            switch (currentOperation) {
                case '+':
                    if (prev && beforePrev) {
                        records.push(prev + beforePrev);
                    }

                    break;

                case 'D':
                    if (prev) {
                        records.push(2 * prev);
                    }

                    break;

                case 'C':
                    if (prev) {
                        records.pop();
                    }

                    break;

                default:
                    let int: number;
                    try {
                        int = parseInt(currentOperation)
                    } catch(e) {
                        console.error(e);

                        break;
                    }

                    records.push(int);
            }
        }) 

        const sum = records.reduce((v, acc) => {
            return acc + v;
        }, 0);

        return sum
    }
}
