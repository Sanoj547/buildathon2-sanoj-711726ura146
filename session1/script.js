const crystals = ["💎", "🔷", "🔶", "🟣", "🟢", "🔴"];
const totalTiles = 16; // 4x4 grid-க்காக 16 tiles

let score = 0;
let selectedTile = null;
let selectedIndex = null;

const gridBoard = document.getElementById("grid-board");
const scoreEl = document.getElementById("score");
const spinBtn = document.getElementById("spin-btn");
const wheelResult = document.getElementById("wheel-result");

function createBoard() {
    if (!gridBoard) return;
    gridBoard.innerHTML = "";
    selectedTile = null;
    selectedIndex = null;

    // Pairs உருவாக்கி shuffle செய்கிறோம்
    const pairs = [];
    for (let i = 0; i < totalTiles / 2; i++) {
        const symbol = crystals[i % crystals.length];
        pairs.push(symbol, symbol);
    }
    pairs.sort(() => Math.random() - 0.5);

    pairs.forEach((symbol, index) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "crystal-tile";
        tile.dataset.symbol = symbol;
        tile.dataset.index = index;
        tile.textContent = symbol;

        tile.addEventListener("click", () => handleTileClick(tile));
        gridBoard.appendChild(tile);
    });
}

function handleTileClick(tile) {
    if (tile.classList.contains("matched") || tile === selectedTile) return;

    tile.classList.add("selected");

    if (!selectedTile) {
        selectedTile = tile;
        return;
    }

    const isMatch = selectedTile.dataset.symbol === tile.dataset.symbol;

    if (isMatch) {
        selectedTile.classList.remove("selected");
        tile.classList.remove("selected");
        selectedTile.classList.add("matched");
        tile.classList.add("matched");
        selectedTile.disabled = true;
        tile.disabled = true;

        score += 10;
        if (scoreEl) scoreEl.textContent = score;
        selectedTile = null;

        // எல்லா tiles-ம் match ஆகிவிட்டால் புதிய board உருவாக்கும்
        const remaining = document.querySelectorAll(".crystal-tile:not(.matched)");
        if (remaining.length === 0) {
            setTimeout(() => {
                if (wheelResult) {
                    wheelResult.textContent = "அருமை! அனைத்து crystals-ம் match ஆகிவிட்டன. புதிய board தயார்!";
                }
                createBoard();
            }, 500);
        }
    } else {
        const prevTile = selectedTile;
        selectedTile = null;
        setTimeout(() => {
            prevTile.classList.remove("selected");
            tile.classList.remove("selected");
        }, 400);
    }
}

if (spinBtn && wheelResult) {
    const prizes = ["டைமண்ட் 100", "எனர்ஜி 50", "பர் பல்ஸ்", "+25 போனஸ் புள்ளிகள்"];

    spinBtn.addEventListener("click", () => {
        const randomIndex = Math.floor(Math.random() * prizes.length);
        const wonPrize = prizes[randomIndex];
        wheelResult.textContent = "உங்களுக்குக் கிடைத்தது: " + wonPrize;

        if (wonPrize === "+25 போனஸ் புள்ளிகள்") {
            score += 25;
            if (scoreEl) scoreEl.textContent = score;
        }
    });
}

createBoard();