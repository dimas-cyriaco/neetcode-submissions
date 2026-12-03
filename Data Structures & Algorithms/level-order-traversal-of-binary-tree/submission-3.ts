 // Definition for a binary tree node.
//   class TreeNode {
//       constructor(public val = 0, public left = null, public right = null) {
//           this.val = val;
//           this.left = left;
//           this.right = right;
//       }
//   }
 

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        if (!root) return [];

        let currentLayerNodes: TreeNode[] = [root];
        let nextLayerNodes: TreeNode[] = []

        let output: number[][] = [];

        while (currentLayerNodes.length > 0) {
            let layerOutput: number[] = [];

            currentLayerNodes.forEach(currentNode => {
                if (!currentNode) {
                    return;
                }
                
                if (currentNode?.left) nextLayerNodes.push(currentNode?.left);

                layerOutput.push(currentNode?.val);

                if (currentNode?.right) nextLayerNodes.push(currentNode?.right);
            })

            currentLayerNodes = [...nextLayerNodes];
            nextLayerNodes = [];

            output.push(layerOutput);
        }

        return output;
    }
}
