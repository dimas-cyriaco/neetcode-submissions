class Graph {
    constructor(
        private readonly adjList: Record<number, number[]> = {}
    ) {}

    /**
     * @param {number} src
     * @param {number} dst
     * @return {void}
     */
    addEdge(src: number, dst: number): void {
        if (!this.adjList[src]) {
            this.adjList[src] = [];
        }

        if (!this.adjList[dst]) {
            this.adjList[dst] = [];
        }

        this.adjList[src].push(dst);
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {boolean}
     */
    removeEdge(src: number, dst: number): boolean {
        if (this.adjList[src] && this.adjList[src].includes(dst)) {
            this.adjList[src] = this.adjList[src].filter(n => n !== dst);
            return true;
        }

        return false;
    }

    /**
     * @param {number} src
     * @param {number} dst
     * @return {boolean}
     */
    hasPath(src: number, dst: number): boolean {
        const visited = new Set<number>();
        let queue = [];

        visited.add(src);
        queue.push(src);
        // let lenght = 0;

        while (queue.length > 0) {
            const current = queue.pop()

            if (current === dst) {
                return true;
            }

            this.adjList[current].forEach(neighbor => {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor)
                    queue.push(neighbor)
                }
            })
        }

        return false;
    }
}
