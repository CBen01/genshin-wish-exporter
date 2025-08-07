const fs = require('fs');

// Standard 5★ karakterek
const standardFiveStars = ["Jean", "Diluc", "Mona", "Qiqi", "Tighnari", "Mizuki", "Keqing"];

// Adatok betöltése
const pulls = JSON.parse(fs.readFileSync('./wishes/sample.json', 'utf8'));

// Idő szerint sorba rendezés
const sorted = pulls.sort((a, b) => new Date(a.time) - new Date(b.time));

// Statisztikák objektum
const stats = {
    totalPulls: sorted.length,
    threeStar: 0,
    fourStar: 0,
    fiveStar: 0,
    pullsToFiveStar: [],
    fiveStarsWithPity: [],
    fiftyFifty: {
        won: 0,
        lost: 0,
        guaranteed: 0
    },
    currentPity: 0
};

// Logikai változók
let pity = 0;
let guaranteeNext = false;

for (const pull of sorted) {
    if (pull.rarity === 3) {
        stats.threeStar++;
        pity++;
    } else if (pull.rarity === 4) {
        stats.fourStar++;
        pity++;
    } else if (pull.rarity === 5) {
        stats.fiveStar++;
        pity++; // maga a 5★ pull is beleszámít

        const name = pull.itemName.split(" (")[0];
        let outcome;

        if (guaranteeNext) {
            outcome = "guaranteed";
            stats.fiftyFifty.guaranteed++;
            guaranteeNext = false;
        } else if (standardFiveStars.includes(name)) {
            outcome = "lost";
            stats.fiftyFifty.lost++;
            guaranteeNext = true;
        } else {
            outcome = "won";
            stats.fiftyFifty.won++;
            guaranteeNext = false;
        }

        stats.pullsToFiveStar.push(pity);
        stats.fiveStarsWithPity.push({
            name: pull.itemName,
            pity: pity,
            time: pull.time,
            outcome: outcome
        });

        pity = 0;
    }
}

stats.currentPity = pity;

// Kiírás konzolra
console.log("Statisztikák:");
console.log(JSON.stringify(stats, null, 2));

// Mentés fájlba
fs.writeFileSync('./wishes/pullStats.json', JSON.stringify(stats, null, 2));
