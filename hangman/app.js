const setupPanel = document.getElementById("setupPanel");
const gamePanel = document.getElementById("gamePanel");
const setupForm = document.getElementById("setupForm");
const wordInput = document.getElementById("wordInput");
const hintInput = document.getElementById("hintInput");
const hintHeading = document.getElementById("hintHeading");
const statusText = document.getElementById("statusText");
const restartButton = document.getElementById("restartButton");
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const wordDisplay = document.getElementById("wordDisplay");
const wrongCount = document.getElementById("wrongCount");
const guessedLetters = document.getElementById("guessedLetters");
const messageBox = document.getElementById("messageBox");
const parts = Array.from(document.querySelectorAll("[data-part]"));

const MAX_WRONG = 6;

let secretWord = "";
let guessed = new Set();
let wrongGuesses = 0;
let gameOver = false;

function normalizeWord(value) {
  return value
    .toUpperCase()
    .replace(/[^A-Z\s'-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function updateBoard() {
  wordDisplay.innerHTML = "";

  for (const character of secretWord) {
    const slot = document.createElement("div");
    if (character === " ") {
      slot.className = "space-slot";
    } else {
      slot.className = "letter-slot";
      slot.textContent = guessed.has(character) || gameOver ? character : "";
    }
    wordDisplay.appendChild(slot);
  }

  wrongCount.textContent = `${wrongGuesses} / ${MAX_WRONG}`;
  guessedLetters.textContent = guessed.size ? Array.from(guessed).sort().join("  ") : "None yet";

  parts.forEach((part, index) => {
    part.classList.toggle("visible", index < wrongGuesses);
  });
}

function finishGame(won) {
  gameOver = true;
  guessInput.disabled = true;
  guessButton.disabled = true;
  messageBox.className = `message ${won ? "win" : "lose"}`;
  messageBox.textContent = won
    ? `You solved it: ${secretWord}.`
    : `Game over. The word was ${secretWord}.`;
  statusText.textContent = won ? "You beat the hangman." : "The hangman is complete.";
  updateBoard();
}

function handleGuess() {
  if (gameOver) {
    return;
  }

  const rawGuess = guessInput.value.toUpperCase().trim();
  guessInput.value = "";

  if (!rawGuess || rawGuess.length !== 1 || !/[A-Z]/.test(rawGuess)) {
    messageBox.className = "message";
    messageBox.textContent = "Enter one letter from A to Z.";
    return;
  }

  if (guessed.has(rawGuess)) {
    messageBox.className = "message";
    messageBox.textContent = `You already tried ${rawGuess}.`;
    return;
  }

  guessed.add(rawGuess);

  if (secretWord.includes(rawGuess)) {
    messageBox.className = "message";
    messageBox.textContent = `Good guess: ${rawGuess} is in the word.`;
  } else {
    wrongGuesses += 1;
    messageBox.className = "message";
    messageBox.textContent = `No ${rawGuess}. ${MAX_WRONG - wrongGuesses} guesses left.`;
  }

  updateBoard();

  const solved = Array.from(secretWord).every((character) => character === " " || guessed.has(character));
  if (solved) {
    finishGame(true);
    return;
  }

  if (wrongGuesses >= MAX_WRONG) {
    finishGame(false);
  }
}

setupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const normalizedWord = normalizeWord(wordInput.value);
  if (!normalizedWord) {
    wordInput.focus();
    return;
  }

  secretWord = normalizedWord;
  guessed = new Set();
  wrongGuesses = 0;
  gameOver = false;

  setupPanel.classList.add("hidden");
  gamePanel.classList.remove("hidden");
  guessInput.disabled = false;
  guessButton.disabled = false;
  guessInput.value = "";
  hintHeading.textContent = hintInput.value.trim() ? `Hint: ${hintInput.value.trim()}` : "Guess the word";
  statusText.textContent = "You have 6 wrong guesses.";
  messageBox.className = "message";
  messageBox.textContent = "Enter a letter to begin.";

  updateBoard();
  guessInput.focus();
});

guessButton.addEventListener("click", handleGuess);

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleGuess();
  }
});

restartButton.addEventListener("click", () => {
  secretWord = "";
  guessed = new Set();
  wrongGuesses = 0;
  gameOver = false;
  setupForm.reset();
  gamePanel.classList.add("hidden");
  setupPanel.classList.remove("hidden");
  wordInput.focus();
});

updateBoard();