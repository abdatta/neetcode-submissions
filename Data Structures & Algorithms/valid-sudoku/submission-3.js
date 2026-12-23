class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rSets = new Int32Array(9);
        const cSets = new Int32Array(9);
        const gSets = new Int32Array(9);

        for (let i=0; i<9; i++) {
            for (let j=0; j<9; j++) {
                const n = board[i][j];
                if (n === ".") continue;
                const bit = 1 << (n-1);
                const g = Math.floor(i/3) * 3 + Math.floor(j/3);
                if (rSets[i] & bit || cSets[j] & bit || gSets[g] & bit) return false;
                rSets[i] |= bit;
                cSets[j] |= bit;
                gSets[g] |= bit;
            }
        }
        return true;
    }
}
