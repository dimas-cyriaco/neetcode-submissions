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
        if (!root) {
            return false;
        }

        if (!root.left && !root.right) {
            return root.val === targetSum
        }

        if (root.left) {
            const hasPath = this.hasPathSum(root.left, targetSum - root.val);

            if (hasPath) return true;
        }

        if (root.right) {
            const hasPath = this.hasPathSum(root.right, targetSum - root.val);

            if (hasPath) return true;
        }

        targetSum += root.val;

        return false;
    }
}
