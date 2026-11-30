/**
 * Pair class to store key-value pairs
 */
// class Pair {
//     /**
//      * @param {number} key The key to be stored in the pair
//      * @param {string} value The value to be stored in the pair
//      */
//     constructor(key, value) {
//         this.key = key;
//         this.value = value;
//     }
// }
class Solution {
    /**
     * @param {Pair[]} pairs
     * @returns {Pair[][]}
     */
    insertionSort(pairs: Pair[]): Pair[][] {
        const history = [];

        for (let i = 0; i <= pairs.length - 1; i++) {
            const currentKey = pairs[i].key;
            const previousKey = pairs[i - 1]?.key;

            if (!previousKey) {
                history.push([...pairs]);
                continue;
            }

            if (currentKey < previousKey) { // [1, 2, 3] i = 2
                const temp = pairs[i];
                pairs[i] = pairs[i - 1];
                pairs[i - 1] = temp;


                for (let j = i - 1; j > 0; j--) {
                    if (pairs[j].key < pairs[j - 1].key) {
                        const temp = pairs[j];
                        pairs[j] = pairs[j - 1];
                        pairs[j - 1] = temp;
                    }
                }
            }

            history.push([...pairs]);
        }

        return history;
    }
}
