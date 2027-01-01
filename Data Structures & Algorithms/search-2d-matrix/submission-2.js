class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const m = matrix.length;
        if (!m) return false;
        const n = matrix[0].length;
        if (!n) return false;

        let il=0, iu = m;
        while (iu - il > 1) {
            const mid = Math.floor((il+iu)/2);
            if (target >= matrix[mid][0]) il = mid;
            else iu = mid;
        }

        let jl=0, ju = n-1;
        while (jl <= ju) {
            const mid = Math.floor((jl+ju)/2);
            const n = matrix[il][mid];
            if (target === n) return true;
            if (target > n) jl = mid+1;
            else ju = mid - 1;
        }
        return false;
    }
}
