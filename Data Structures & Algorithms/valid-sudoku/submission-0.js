class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rSets = [];
        for(let i=0;i<9;i++) rSets.push(new Set());
        const cSets = [];
        for(let i=0;i<9;i++) cSets.push(new Set());
        const gSets = [];
        for(let i=0;i<9;i++) gSets.push(new Set());

        for (let i=0; i<9; i++) {
            for (let j=0; j<9; j++) {
                const n = board[i][j];
                if (n === ".") continue;
                if (rSets[i].has(n)) return false;
                rSets[i].add(n);
                if (cSets[j].has(n)) return false;
                cSets[j].add(n);
                const g = Math.floor(i/3) * 3 + Math.floor(j/3);
                if (gSets[g].has(n)) return false;
                gSets[g].add(n);
            }
        }
        return true;
    }
}
