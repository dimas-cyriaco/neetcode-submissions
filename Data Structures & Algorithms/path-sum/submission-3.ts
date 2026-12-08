/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} targetSum
     * @return {boolean}
     */
    hasPathSum(root: TreeNode | null, targetSum: number): boolean {
        console.log('root.val', root?.val);
        console.log('targetSum', targetSum)
        if (!root) {
            return false;
        }

        if (!root.left && !root.right) {
            console.log('is leaf', root.val === targetSum)
            return root.val === targetSum
        }

        if (root.left) {
            const hasPath = this.hasPathSum(root.left, targetSum - root.val);

            if (hasPath) {
                return true;
            }
        }

        if (root.right) {
            const hasPath = this.hasPathSum(root.right, targetSum - root.val);
            if (hasPath) return true;
        }

        targetSum += root.val;

        console.log('not found, backtracking', targetSum);
        return false;
    }
}
