class Solution {
    encode(strs) {
        const s = [];
        for (const str of strs) {
            s.push(",");
            for (const c of str) {
                if (c === ",") s.push("|,");
                else if (c === "|") s.push("||");
                else s.push(c);
            }
        }
        const encoded = s.join("");
        return encoded;
    }

    decode(str) {
        const strs = [];
        let escaped = false;
        for (const c of str) {
            let last = strs.at(-1);
            // isCharacter
            // not a "," and "|". not escaped.
            const isSplitter = c === "," && !escaped;
            const isEscaper = c === "|" && !escaped;
            if (isSplitter) {
                strs.push((last = []));
                continue;
            }
            if (isEscaper) {
                escaped = true;
                continue;
            }
            last.push(c);
            escaped = false;
        }
        return strs.map((s) => s.join(""));
    }
}
