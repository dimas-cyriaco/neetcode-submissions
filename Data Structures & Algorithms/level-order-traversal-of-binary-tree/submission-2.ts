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
        let currentLevel = 0;

        if (!root) return [];

        let currentLayerNodes: TreeNode[] = [root];
        let nextLayerNodes: TreeNode[] = []

        let output: number[][] = [];

        while (currentLayerNodes.length > 0) {
            // console.log('currentLevel', currentLevel);

            // console.log('currentLayerNodes', currentLayerNodes)

            let layerOutput: number[] = [];

            currentLayerNodes.forEach(currentNode => {
                if (!currentNode) {
                    return;
                }
                // console.log('checking node', currentNode.val)
                // console.log('adding node to next layer', currentNode.left?.val)
                
                if (currentNode?.left) nextLayerNodes.push(currentNode?.left);

                layerOutput.push(currentNode?.val);
                // console.log('adding node to next layer', currentNode.right?.val)

                if (currentNode?.right) nextLayerNodes.push(currentNode?.right);
            })

            // console.log('nextLayerNodes', nextLayerNodes)

            currentLevel += 1;

            currentLayerNodes = [...nextLayerNodes];
            nextLayerNodes = [];

            // if (currentLevel >= 2) {
            //     throw new Error("xablau")
            // }

            // console.log('layerOutput', layerOutput)

            output.push(layerOutput);
        }

        return output;
    }
}
