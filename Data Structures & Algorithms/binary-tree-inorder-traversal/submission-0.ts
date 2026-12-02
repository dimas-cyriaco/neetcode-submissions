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
     * @return {number[]}
     */
    inorderTraversal(root: TreeNode | null): number[] {
        if (!root) {
            return [];
        }

        let elements = [];
        
        elements = [...this.inorderTraversal(root.left)];
        elements.push(root.val);
        elements = [...elements, ...this.inorderTraversal(root.right)];

        return elements;
    }
}
