const elements = ["10", "00", "5", "1", "0", "-1"];
const specialWheelElements = ["10X", "2X", "5X", "RE_SPIN", "SCATTER_G", "SCATTER_R"];
const luckyWheelElements = [2000, 200, 50, 1000, 150, 300, 100, 500];
const max_cap = { mult: 1055, reel: ["10", "5", "5"] };

const elementsFrequency = {
    0.08: "-1",
    0.15: "0",
    0.25: "00",
    0.44: "1",
    0.62: "5",
    0.85: "10",
};

const specialWheel = {
    0.75: "-1",
    0.85: "RE_SPIN",
    0.90: "2X",
    0.935: "5X",
    0.955: "10X",
    0.985: "SCATTER_G",
    0.995: "SCATTER_R"
};

const generateReels = (): string[] => {
    let reel = Array.from({ length: 3 }, () => {
        let freq = Math.random();
        for (const [key, value] of Object.entries(elementsFrequency)) {
            if (freq < Number(key)) return value;
        }
        return elementsFrequency["0.62"];
    });
    const value = Number(reel.filter(e => e !== "-1").join(""));
    let max = Math.min(value, max_cap.mult);
    if (max == max_cap.mult) reel = max_cap.reel;
    return reel;
}

const getSpecialWheelResult = () => {
    const freq = Math.random();
    for (const [key, value] of Object.entries(specialWheel)) {
        if (freq < Number(key)) return value;
    }
    return specialWheel["0.85"];
}

const getLuckyWeelResult = () => {
    return luckyWheelElements[Math.floor(Math.random() * luckyWheelElements.length)];
}

const rounds = 100000;
const bet = 10;
let totalPayout = 0;
const totalBetAmount = bet * rounds;

function spin() {
    let reels = [
        generateReels(),
        generateReels(),
        generateReels()
    ];
    let resultReels = reels[1];
    let special = getSpecialWheelResult();
    let payout = Number(resultReels.filter(e => e !== "-1").join(""));
    switch (special) {
        case "-1":
            break;
        case "RE_SPIN":
            payout += spin();
            break;
        case "2X":
            payout = payout * 2;
            break;
        case "5X":
            payout = payout * 5;
            break;
        case "10X":
            payout = payout * 10;
            break;
        case "SCATTER_G":
        case "SCATTER_R":
            payout += getLuckyWeelResult();
            break;
    }

    return payout;
}

for (let i = 0; i < rounds; i++) {
    totalPayout += spin();
}

console.log("rtp", totalPayout / totalBetAmount);

