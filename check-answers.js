const fs = require("fs");

const data = JSON.parse(fs.readFileSync("answers.json", "utf8"));
const woodWords = ["water", "air", "fire", "ice", "cloud", "wind", "shadow", "steam"];
const metalWords = ["water", "air", "cloud", "wind", "banana", "bread", "milk"];

function stripLeadingArticle(word) {
    return word.trim().replace(/^(a|an|the|el|la|los|las|un|una)\s+/i, "");
}

for (const lang of Object.keys(data)) {
    const letters = data[lang] || {};
    for (const letter of Object.keys(letters)) {
        const topics = letters[letter] || {};
        for (const topic of Object.keys(topics)) {
            const list = topics[topic];
            if (!Array.isArray(list) || list.length === 0) {
                console.log(`[EMPTY] ${lang} | ${letter} | ${topic}`);
                continue;
            }

            const seen = new Set();
            for (const rawItem of list) {
                const clean = stripLeadingArticle(String(rawItem));
                const firstChar = clean.charAt(0).toUpperCase();
                const lower = clean.toLowerCase();

                if (firstChar !== letter.toUpperCase()) {
                    console.log(`[LETTER MISMATCH] ${lang} | expected ${letter} | got "${rawItem}" (${topic})`);
                }
                if (seen.has(lower)) {
                    console.log(`[DUPLICATE] ${lang} | ${letter} | "${rawItem}" (${topic})`);
                }
                seen.add(lower);

                if (/wood|madera/i.test(topic) && woodWords.some(w => lower.includes(w))) {
                    console.log(`[WOOD CHECK] ${lang} | ${letter} | "${rawItem}" (${topic})`);
                }
                if (/metal/i.test(topic) && metalWords.some(w => lower.includes(w))) {
                    console.log(`[METAL CHECK] ${lang} | ${letter} | "${rawItem}" (${topic})`);
                }
            }
        }
    }
}
