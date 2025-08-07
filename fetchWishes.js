const fs = require("fs");
const puppeteer = require("puppeteer");

async function fetchWishes(url) {
    const browser = await puppeteer.launch({ headless: "new" });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2" });

    const allWishes = [];

    let pageNumber = 1;

    while (true) {
        console.log(`📄 Oldal ${pageNumber} feldolgozása...`);
        await page.waitForSelector(".log-item-row", { timeout: 10000 });

        const wishes = await page.$$eval(".log-item-row", rows => {
            return rows.map(row => {
                const getText = selector => row.querySelector(selector)?.innerText.trim() || "";
                const itemName = getText(".cell.name");

                let rarity = 3;
                if (itemName.includes("(5-Star)")) rarity = 5;
                else if (itemName.includes("(4-Star)")) rarity = 4;

                return {
                    itemType: getText(".cell.type"),
                    itemName,
                    wishType: getText(".cell.wish"),
                    time: getText(".cell.time"),
                    rarity
                };
            });
        });

        allWishes.push(...wishes);

        // Ellenőrzés: van-e "Tovább" gomb (nincs rajta wrapper-icon_disable-r)
        const nextButton = await page.$(".wrapper-icon_r:not(.wrapper-icon_disable-r)");
        if (!nextButton) {
            console.log("✅ Vége – nincs több oldal.");
            break;
        }

        await nextButton.click();
        await new Promise(resolve => setTimeout(resolve, 1000));

        pageNumber++;
    }


    fs.mkdirSync("wishes", { recursive: true });
    fs.writeFileSync("wishes/sample.json", JSON.stringify(allWishes, null, 2), "utf8");
    console.log(`✅ Összesen ${allWishes.length} kívánság mentve a wishes/sample.json fájlba.`);

    await browser.close();
}

module.exports = fetchWishes;
