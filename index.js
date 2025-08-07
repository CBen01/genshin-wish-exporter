const getLogUrl = require("./getLogUrl");
const fetchWishes = require("./fetchWishes");

async function main() {
    try {
        const url = getLogUrl();
        console.log("Log URL megtalálva:", url);

        await fetchWishes(url);
    } catch (err) {
        console.error("Hiba:", err.message);
    }
}

main();
