const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let playing = false;
let vsAI = false;

const winCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

document.getElementById("pvp").onclick = () => {
  vsAI = false;
  startGame();
};

document.getElementById("ai").onclick = () => {
  vsAI = true;
  startGame();
};

function startGame() {
  board.fill("");
  playing = true;
  currentPlayer = "X";
  statusText.innerText = vsAI ? "Player vs AI — Your turn (X)" : "Player X's turn";
  cells.forEach(cell => {
    cell.innerText = "";
    cell.onclick = handleCellClick;
  });
}

function handleCellClick() {
  const index = this.dataset.index;

  if (board[index] !== "" || !playing) return;

  board[index] = currentPlayer;
  this.innerText = currentPlayer;

  if (checkWin()) {
    statusText.innerText = `${currentPlayer} wins!`;
    playing = false;
    return;
  }

  if (board.every(c => c !== "")) {
    statusText.innerText = "It's a Draw!";
    playing = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (vsAI && currentPlayer === "O") {
    statusText.innerText = "AI's Turn...";
    setTimeout(aiMove, 500);
  } else {
    statusText.innerText = `${currentPlayer}'s Turn`;
  }
}

function aiMove() {
  let emptyCells = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  board[randomIndex] = "O";
  cells[randomIndex].innerText = "O";

  if (checkWin()) {
    statusText.innerText = "AI Wins!";
    playing = false;
    return;
  }

  if (emptyCells.length === 1) {
    statusText.innerText = "It's a Draw!";
    playing = false;
    return;
  }

  currentPlayer = "X";
  statusText.innerText = "Your turn (X)";
}

function checkWin() {
  return winCombos.some(combo => {
    return combo.every(i => board[i] === currentPlayer);
  });
}

resetBtn.onclick = startGame;

