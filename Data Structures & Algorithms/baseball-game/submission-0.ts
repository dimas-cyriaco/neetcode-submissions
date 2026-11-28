class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        const records: number[] = [];
        let length = 0;

        for (let i = 0; i < operations.length; i++) {
            const currentOperation = operations[i];
            console.log('currentOperation', currentOperation);

            const prev = records[length - 1];
            const beforePrev = records[length - 2];

            switch (currentOperation) {
                case '+':
                    if (prev && beforePrev) {
                        console.log('pushing sum', prev + beforePrev);
                        records[records.length] = prev + beforePrev;
                        length += 1;
                    }

                    break;

                case 'D':
                    console.log('prev', prev);
                    if (prev) {
                        console.log('pushing double', 2 * prev);
                        records[records.length] = 2 * prev;
                        length += 1;
                    }

                    break;

                case 'C':
                    if (prev) {
                        console.log('popping');
                        records.pop();
                        length -= 1;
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

                    console.log('pushing number', int);
                    records[records.length] = int;
                    length += 1;
            }
        }

        const sum = records.reduce((v, acc) => {
            return acc + v;
        }, 0);

        console.log('returning sum', sum);

        return sum
    }
}
