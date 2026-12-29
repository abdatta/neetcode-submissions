class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const tfmap = new Map();
        for (const c of t) {
            const f = tfmap.get(c) ?? 0;
            tfmap.set(c, f + 1);
        }
        const sfmap = new Map();
        let i = 0,
            j = 0;
        const moveI = () => {
            const c = s.charAt(i);
            const f = sfmap.get(c);
            if (!f) throw new Error("exception 0 on moving I");
            sfmap.set(c, f - 1);
            i++;
        };
        const moveJ = () => {
            const c = s.charAt(j);
            const f = sfmap.get(c) ?? 0;
            sfmap.set(c, f + 1);
            j++;
        };
        const distance = () => {
            let d = 0;
            for (const [c, f] of tfmap.entries()) {
                const sf = sfmap.get(c) ?? 0;
                if (f > sf) d += f - sf;
            }
            return d;
        };
        let exists = false,
            mins = [0, s.length];
        for (moveJ(); j <= s.length; moveJ()) {
            while (distance() === 0) {
                exists = true;
                const len = j - i;
                const minl = mins[1] - mins[0];
                if (len < minl) mins = [i, j];
                moveI();
            }
        }
        if (exists) return s.slice(mins[0], mins[1]);
        else return "";
    }
}
