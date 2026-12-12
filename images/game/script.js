const cardItems = [
    { name: "art", emoji: "🎨" },
    { name: "architecture", emoji: "🏛️" },
    { name: "nature", emoji: "🌿" },
    { name: "mathematics", emoji: "📐" },
    { name: "books", emoji: "📚" },
    { name: "creativity", emoji: "✨" },
    { name: "music", emoji: "🎵" },
    { name: "flowers", emoji: "🌷" }
];

const facts = [
    "I study math at ADA University in Baku, Azerbaijan.",
    "I volunteered at Asan Service from June to August 2026 and I am volunteering at the ADA Volunteers Movement.",
    "I enjoy math, chemistry and physics, especially logical thinking.",
    "I know 3 languages: Azerbaijani, Turkish and English.",
    "I have basic knowledge of Python and good knowledge of Microsoft Excel.",
    "In my free time I enjoy reading fiction books, drawing (especially on walls), listening to music and swimming.",
    "My future goals are to improve in mathematics and study architecture."
];

const board = document.getElementById("memory-board");
const movesDisplay = document.getElementById("moves");
const matchedDisplay = document.getElementById("matched");
const restartButton = document.getElementById("restart-btn");
const winMessage = document.getElementById("win-message");
const playAgainButton = document.getElementById("play-again");
const factsSection = document.getElementById("facts-section");
const factsList = document.getElementById("facts-list");

let firstCard = null;
let secondCard = null;
let moves = 0;
let matchedPairs = 0;
let lockBoard = false;
let resetTimer = null;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createGame() {
    clearTimeout(resetTimer);

    board.innerHTML = "";
    factsList.innerHTML = "";
    factsSection.classList.add("hidden");

    firstCard = null;
    secondCard = null;
    moves = 0;
    matchedPairs = 0;
    lockBoard = false;

    movesDisplay.textContent = moves;
    matchedDisplay.textContent = `0 / ${cardItems.length}`;
    winMessage.classList.add("hidden");

    const cards = shuffle([...cardItems, ...cardItems]);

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

function addFact(text, number) {
    factsSection.classList.remove("hidden");

    const item = document.createElement("div");
    item.classList.add("fact-item");
    item.innerHTML = `<span class="fact-number">${number}</span><p>${text}</p>`;

    factsList.appendChild(item);
}

function checkMatch() {
    const isMatch = firstCard.dataset.name === secondCard.dataset.name;

    if (isMatch) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;
        matchedDisplay.textContent = `${matchedPairs} / ${cardItems.length}`;

        resetTurn();

        if (matchedPairs < cardItems.length) {
            addFact(facts[matchedPairs - 1], matchedPairs);
        } else {
            setTimeout(() => {
                winMessage.classList.remove("hidden");
                winMessage.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 500);
        }
    } else {
        lockBoard = true;

        resetTimer = setTimeout(() => {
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