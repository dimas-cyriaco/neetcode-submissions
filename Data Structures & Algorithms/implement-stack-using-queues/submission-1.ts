class MyStack {
    public mainQueue: number[] = [];
    public auxQueue: number[] = [];

    constructor() {}

    /**
     * @param {number} x
     * @return {void}
     */
    push(x: number): void {
        console.log(`push(${x})`);
        this.mainQueue.push(x);
        console.log(this.mainQueue);
    }

    /**
     * @return {number}
     */
    pop(): number {
        console.log(`pop()`);
        console.log('this.mainQueue', this.mainQueue);
        const len = this.mainQueue.length;
        console.log('len', len);

        for (let i = 0; i < len - 1; i++) {
            console.log('i', i);
            const unshifted = this.mainQueue.shift()
            console.log('unshifted', unshifted);
            this.auxQueue.push(unshifted);
        }

        console.log(this.mainQueue);

        const top = this.mainQueue.pop();

        this.mainQueue = this.auxQueue;
        this.auxQueue = [];



        return top;
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.mainQueue[this.mainQueue.length - 1];
    }

    /**
     * @return {boolean}
     */
    empty(): boolean {
        return this.mainQueue.length === 0;
    }
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
