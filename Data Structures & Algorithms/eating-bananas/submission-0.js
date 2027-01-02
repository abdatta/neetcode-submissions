class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let lb = 1;
        let ub = 1;
        for (const p of piles)
            if (p > ub) ub = p;
        while (lb < ub) {
            const k = (lb + ub) >>> 1;
            let hrs = 0;
            for (const p of piles) {
                hrs += Math.ceil(p / k);
            }
            if (hrs > h) lb = k+1;
            else ub = k;
        }
        return lb;
    }
}
