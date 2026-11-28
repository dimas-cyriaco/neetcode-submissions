
// Definition for singly-linked list.
// class ListNode {
//     constructor(public val: number = 0, public next: ListNode | null = null) {
//         this.val = val;
//         this.next = next;
//     }
// }

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        if (!head) {
            return head;
        }

        let newHead = new ListNode(head.val);

        let current = head.next;

        while (current) {
            const newNode = new ListNode(current.val, newHead);
            newHead = newNode;

            current = current.next;
        }

        return newHead;
    }
}
