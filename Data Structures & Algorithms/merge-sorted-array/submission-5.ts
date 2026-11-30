class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1: number[], m: number, nums2: number[], n: number): void {
        console.log(nums1);
        console.log(nums2);
        let p1 = m - 1;
        let p2 = n - 1;

        let k = m + n - 1;

        while (k >= 0) {
            console.log('p1', nums1[p1]);
            console.log('p2', nums2[p2]);

            if (p1 >= 0 && nums1[p1] > nums2[p2]) {
                console.log('p1 > p2')
                nums1[k] = nums1[p1];
                p1--;
            } else if (p2 >= 0) {
                console.log('p1 <= p2')
                nums1[k] = nums2[p2];
                p2--;
            }

            k--;
            
            console.log(nums1);
            console.log(nums2);
        }
    }
}
