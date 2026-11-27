const symbols = ["🐶", "🐱", "🦊", "🐸", "🐼", "🦁", "🐵", "🐙"];
const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const message = document.getElementById("message");

let firstCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startGame() {
  board.innerHTML = "";
  message.textContent = "";
  firstCard = null;
  lockBoard = false;
  moves = 0;
  matches = 0;
  movesText.textContent = moves;

  shuffle([...symbols, ...symbols]).forEach((symbol) => {
    const card = document.createElement("button");
    card.className = "card";
    card.dataset.symbol = symbol;
    card.innerHTML = '<span class="face">' + symbol + "</span>";
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard) return;
  if (card === firstCard) return;
  if (card.classList.contains("matched")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  moves++;
  movesText.textContent = moves;

  if (firstCard.dataset.symbol === card.dataset.symbol) {
    firstCard.classList.add("matched");
    card.classList.add("matched");
    matches++;
    firstCard = null;
    if (matches === symbols.length) {
      message.textContent = "You won in " + moves + " moves!";
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      card.classList.remove("flipped");
      firstCard = null;
      lockBoard = false;
    }, 800);
  }
}

document.getElementById("restart").addEventListener("click", startGame);

startGame();