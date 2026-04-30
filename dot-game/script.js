const DOT_COUNT = 5;
const BOX_COUNT = DOT_COUNT - 1;

const board = document.getElementById('board');
const currentPlayerLabel = document.getElementById('currentPlayerLabel');
const player1Score = document.getElementById('player1Score');
const player2Score = document.getElementById('player2Score');
const message = document.getElementById('message');
const winner = document.getElementById('winner');
const restartButton = document.getElementById('restartButton');

let currentPlayer;
let gameOver;
let scores;
let hEdges;
let vEdges;
let boxes;

function createEmptyGrid(rows, cols, fillValue = false) {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => fillValue));
}

function initializeGame() {
  currentPlayer = 1;
  gameOver = false;
  scores = { 1: 0, 2: 0 };
  hEdges = createEmptyGrid(DOT_COUNT, BOX_COUNT, null);
  vEdges = createEmptyGrid(BOX_COUNT, DOT_COUNT, null);
  boxes = createEmptyGrid(BOX_COUNT, BOX_COUNT, null);

  board.innerHTML = '';
  buildBoard();
  updateUI();
  message.textContent = 'Player 1 starts.';
  winner.textContent = '';
}

function buildBoard() {
  for (let row = 0; row < DOT_COUNT * 2 - 1; row += 1) {
    for (let col = 0; col < DOT_COUNT * 2 - 1; col += 1) {
      const isDotRow = row % 2 === 0;
      const isDotCol = col % 2 === 0;

      if (isDotRow && isDotCol) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dot.setAttribute('aria-hidden', 'true');
        board.appendChild(dot);
        continue;
      }

      if (isDotRow && !isDotCol) {
        const edge = document.createElement('button');
        edge.className = 'edge horizontal';
        edge.type = 'button';
        edge.setAttribute('aria-label', `Draw horizontal line at row ${row / 2 + 1}, column ${(col + 1) / 2}`);
        edge.dataset.orientation = 'horizontal';
        edge.dataset.row = String(row / 2);
        edge.dataset.col = String((col - 1) / 2);
        edge.addEventListener('click', handleEdgeClick);
        board.appendChild(edge);
        continue;
      }

      if (!isDotRow && isDotCol) {
        const edge = document.createElement('button');
        edge.className = 'edge vertical';
        edge.type = 'button';
        edge.setAttribute('aria-label', `Draw vertical line at row ${(row + 1) / 2}, column ${col / 2 + 1}`);
        edge.dataset.orientation = 'vertical';
        edge.dataset.row = String((row - 1) / 2);
        edge.dataset.col = String(col / 2);
        edge.addEventListener('click', handleEdgeClick);
        board.appendChild(edge);
        continue;
      }

      const box = document.createElement('div');
      box.className = 'box pending';
      box.dataset.row = String((row - 1) / 2);
      box.dataset.col = String((col - 1) / 2);
      board.appendChild(box);
    }
  }
}

function handleEdgeClick(event) {
  if (gameOver) {
    return;
  }

  const edge = event.currentTarget;
  if (edge.classList.contains('drawn')) {
    return;
  }

  const orientation = edge.dataset.orientation;
  const row = Number(edge.dataset.row);
  const col = Number(edge.dataset.col);
  const playerClass = currentPlayer === 1 ? 'player-one' : 'player-two';

  if (orientation === 'horizontal') {
    hEdges[row][col] = true;
  } else {
    vEdges[row][col] = true;
  }

  edge.classList.add('drawn', playerClass);
  edge.disabled = true;

  const completedBoxes = orientation === 'horizontal'
    ? claimHorizontalBox(row, col)
    : claimVerticalBox(row, col);

  if (completedBoxes > 0) {
    scores[currentPlayer] += completedBoxes;
    message.textContent = `Player ${currentPlayer} completed ${completedBoxes} box${completedBoxes > 1 ? 'es' : ''} and keeps the turn.`;
  } else {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    message.textContent = `Player ${currentPlayer} to play.`;
  }

  updateUI();
  checkForGameEnd();
}

function claimHorizontalBox(row, col) {
  let completed = 0;

  if (row > 0 && boxes[row - 1][col] === null && isBoxComplete(row - 1, col)) {
    claimBox(row - 1, col);
    completed += 1;
  }

  if (row < BOX_COUNT && boxes[row][col] === null && isBoxComplete(row, col)) {
    claimBox(row, col);
    completed += 1;
  }

  return completed;
}

function claimVerticalBox(row, col) {
  let completed = 0;

  if (col > 0 && boxes[row][col - 1] === null && isBoxComplete(row, col - 1)) {
    claimBox(row, col - 1);
    completed += 1;
  }

  if (col < BOX_COUNT && boxes[row][col] === null && isBoxComplete(row, col)) {
    claimBox(row, col);
    completed += 1;
  }

  return completed;
}

function isBoxComplete(row, col) {
  return hEdges[row][col] && hEdges[row + 1][col] && vEdges[row][col] && vEdges[row][col + 1];
}

function claimBox(row, col) {
  boxes[row][col] = currentPlayer;
  const box = board.querySelector(`.box[data-row="${row}"][data-col="${col}"]`);
  if (!box) {
    return;
  }

  box.classList.remove('pending');
  box.classList.add(currentPlayer === 1 ? 'player-one' : 'player-two');
  box.textContent = `P${currentPlayer}`;
}

function updateUI() {
  player1Score.textContent = String(scores[1]);
  player2Score.textContent = String(scores[2]);
  currentPlayerLabel.textContent = `Player ${currentPlayer}`;
  currentPlayerLabel.style.color = currentPlayer === 1 ? '#2563eb' : '#dc2626';
}

function checkForGameEnd() {
  const totalBoxes = BOX_COUNT * BOX_COUNT;
  const claimedBoxes = scores[1] + scores[2];

  if (claimedBoxes < totalBoxes) {
    return;
  }

  gameOver = true;

  if (scores[1] === scores[2]) {
    winner.textContent = "It's a tie!";
    message.textContent = 'Game over.';
    return;
  }

  const winningPlayer = scores[1] > scores[2] ? 1 : 2;
  winner.textContent = `Player ${winningPlayer} wins!`;
  message.textContent = 'Game over.';
}

restartButton.addEventListener('click', initializeGame);

initializeGame();