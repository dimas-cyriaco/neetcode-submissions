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

//  // Definition for a binary tree node.
// class TreeNode {
//   public val: number;
//   public left: TreeNode | undefined;
//   public right: TreeNode | undefined;

//       constructor(val: number = 0, left?: TreeNode, right?: TreeNode) {
//           this.val = val;
//           this.left = left;
//           this.right = right;
//       }
//   }

class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} key
     * @return {TreeNode}
     */
    deleteNode(root: TreeNode | null, key: number): TreeNode | null {
        if (!root) {
            return null;
        }

        if (key < root.val) {
            root.left = this.deleteNode(root.left, key);
        } else if (key > root.val) {
            root.right = this.deleteNode(root.right, key);
        } else {
            if (!root.left) {
                return root.right;
            } else if (!root.right) {
                return root.left;
            } else {
                const minNode = this.findMinValueNode(root.right);
                if (!minNode) {
                    return root;
                }

                root.val = minNode.val

                root.right = this.deleteNode(root.right, minNode.val);
            }
        }

        return root;
    }

    private findMinValueNode(root: TreeNode | null): TreeNode | null {
        let current = root;

        while (current && current.left) {
            current = current.left;
        }

        return current;
    }
}
