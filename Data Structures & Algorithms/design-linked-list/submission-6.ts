class ListNode {
    constructor(public value: number, public previous?: ListNode | undefined, public next?: ListNode | undefined) {
        this.value = value;
        this.previous = previous;
        this.next = next;
    }
}

class MyLinkedList {
    public head: ListNode | undefined;
    public tail: ListNode | undefined;
    public length: number = 0;

    constructor() {}

    /**
     * @param {number} index
     * @return {number}
     */
    get(index: number): number {
        // console.log(`\n\nget(${index})`)
        const node = this.getNode(index)
        if (!node) {
        // console.log('get()', -1)
            return -1
        }
        // console.log('get()', node.value)
        return node.value
    }

    /**
     * @param {number} index
     * @return {number}
     */
    getNode(index: number): ListNode | undefined {
        // console.log('\n\ncurrent list', this.toString())
        console.log('getting index', index);

      let currentNode = this.head;
      if (!currentNode) {
        return;
      }

        for (let i = 0; i < index; i++) {
            // console.log('i', i);
            // console.log('i value', currentNode.value)
            if (!currentNode) {
                continue;
            }

            currentNode = currentNode.next
        }

        if (!currentNode) {
            console.log('!currentNode')
            return
        }

        console.log('returning ', currentNode.value)
        return currentNode
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtHead(val: number): void {
        console.log(`\n\naddAtHead(${val})`)
        const newNode = new ListNode(val, undefined, this.head);

        if (this.head) {
            this.head.previous = newNode;
        } else {
            this.tail = newNode;
        }

        this.head = newNode;
        this.length += 1;

        console.log(this.toString())
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtTail(val: number): void {
        console.log(`\n\naddAtTail(${val})`)
        const newNode = new ListNode(val, this.tail);

        if (this.tail) {
            this.tail.next = newNode;
        } else {
            this.head = newNode;
        }

        this.tail = newNode;
        this.length += 1;
        console.log(this.toString())
    }

    /**
     * @param {number} index
     * @param {number} val
     * @return {void}
     */
    addAtIndex(index: number, val: number): void {
        console.log(`\n\naddAtIndex(${index}, ${val})`)
        if (index === 0) {
            this.addAtHead(val);
            return;
        }

        if (index === this.length) {
            this.addAtTail(val);
            return;
        }

      const nodeAtIndex = this.getNode(index);
      // If index is length, addAtTail.
      if (!nodeAtIndex) {
        console.log('!nodenatIndex')
        return;
      }

      const previous = nodeAtIndex.previous;
      if (!previous) {
        return;
      }

        const newNode = new ListNode(val, previous, nodeAtIndex);

        previous.next = newNode;
        nodeAtIndex.previous = newNode;
        this.length += 1;
        console.log(this.toString())
    }

    /**
     * @param {number} index
     * @return {void}
     */
    deleteAtIndex(index: number): void {
        console.log(`\n\deleteAtIndex(${index})`)
      const nodeAtIndex = this.getNode(index);
      if (!nodeAtIndex) {
        return;
      }

        const previous = nodeAtIndex.previous;
        const next = nodeAtIndex.next;

        if (previous) {
            previous.next = next;
        } else {
            this.head = next;
        }

        if (next) {
            next.previous = previous;
        } else {
            this.tail = previous;
        }

        this.length -= 1;
        console.log(this.toString())
    }

    private toString(): string {
        const values: number[] = []

        let currentNode = this.head

        while (currentNode) {
            values.push(currentNode.value);

            currentNode = currentNode.next;
        }

        return values.map(v => v.toString()).join(', ')
    }
}

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * var obj = new MyLinkedList()
 * var param_1 = obj.get(index)
 * obj.addAtHead(val)
 * obj.addAtTail(val)
 * obj.addAtIndex(index,val)
 * obj.deleteAtIndex(index)
 */
