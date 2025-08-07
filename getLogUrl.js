const fs = require("fs");
const path = require("path");
const os = require("os");

function getLogUrl() {
    const base = path.join(os.homedir(), "AppData", "LocalLow", "miHoYo", "Genshin Impact");
    const logFile = path.join(base, "output_log.txt");

    if (!fs.existsSync(logFile)) {
        throw new Error("A log fájl nem található! Elindítottad a kívánság képernyőt a játékban?");
    }

    const content = fs.readFileSync(logFile, "utf8");

    // Frissített keresés – bármilyen gacha URL-re, ami tartalmaz authkey-t
    const match = content.match(/https:\/\/[^\s"]+authkey=[^\s"]+/);

    if (match) {
        return match[0].replace(/,$/, "");
    } else {
        throw new Error("Nem található a kívánság log URL! Lépj be a kívánság képernyőre, majd próbáld újra.");
    }
}

module.exports = getLogUrl;
