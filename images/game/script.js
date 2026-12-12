
const cardItems = [
    { name: "art", emoji: "🎨" },
    { name: "architecture", emoji: "🏛️" },
    { name: "nature", emoji: "🌿" },
    { name: "mathematics", emoji: "📐" },
    { name: "books", emoji: "📚" },
    { name: "creativity", emoji: "✨" },
    { name: "music", emoji: "🎵" },
    { name: "travel", emoji: "✈️" },
    { name: "flowers", emoji: "🌷" },
    { name: "coffee", emoji: "☕" }
];

const board = document.getElementById("memory-board");
const movesDisplay = document.getElementById("moves");
const matchedDisplay = document.getElementById("matched");
const restartButton = document.getElementById("restart-btn");
const winMessage = document.getElementById("win-message");
const playAgainButton = document.getElementById("play-again");

let firstCard = null;
let secondCard = null;
let moves = 0;
let matchedPairs = 0;
let lockBoard = false;

function createGame() {
    board.innerHTML = "";
    firstCard = null;
    secondCard = null;
    moves = 0;
    matchedPairs = 0;
    lockBoard = false;

    movesDisplay.textContent = moves;
    matchedDisplay.textContent = `0 / ${cardItems.length}`;
    winMessage.classList.add("hidden");

    const cards = [...cardItems, ...cardItems];

    cards.sort(() => Math.random() - 0.5);

    cards.forEach(item => {
        const card = document.createElement("button");

        card.classList.add("memory-card");
        card.type = "button";
        card.setAttribute("aria-label", "Flip card");

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">♡</div>
                <div class="card-back">${item.emoji}</div>
            </div>
        `;

        card.dataset.name = item.name;
        card.addEventListener("click", () => flipCard(card));

        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard) return;
    if (card === firstCard) return;
    if (card.classList.contains("flipped")) return;
    if (card.classList.contains("matched")) return;

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;
    movesDisplay.textContent = moves;

    checkMatch();
}

function checkMatch() {
    const isMatch = firstCard.dataset.name === secondCard.dataset.name;

    if (isMatch) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;
        matchedDisplay.textContent =
            `${matchedPairs} / ${cardItems.length}`;

        resetTurn();

        if (matchedPairs === cardItems.length) {
            setTimeout(() => {
                winMessage.classList.remove("hidden");
            }, 500);
        }
    } else {
        lockBoard = true;

        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetTurn();
        }, 900);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

restartButton.addEventListener("click", createGame);
playAgainButton.addEventListener("click", createGame);

createGame();
