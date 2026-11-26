import { getSnakeLength } from "./snake.js";

const STORAGE_KEY = "snakeHighScore";
const scoreText = document.querySelector("#score-text");
const highScoreText = document.querySelector("#high-score-text");

let score = 0;
let highScore = readSavedScore();
highScoreText.innerHTML = highScore;
scoreText.innerHTML = score;

export function update() {
  score = getSnakeLength() - 1;
  if (score > highScore) updateHighScore();

  scoreText.innerHTML = score;
  highScoreText.innerHTML = highScore;
}

export function getScore() {
  return score;
}

function updateHighScore() {
  // Re-read first, in case another tab has saved a higher score
  highScore = Math.max(highScore, readSavedScore());
  if (score > highScore) {
    highScore = score;
    saveNewHighScore(score);
  }
}

// localStorage can throw if the browser blocks it or it's full,
// so failures are ignored to keep the game running
function readSavedScore() {
  try {
    const saved = Number(globalThis.localStorage.getItem(STORAGE_KEY));
    return Number.isInteger(saved) && saved > 0 ? saved : 0;
  } catch {
    return 0;
  }
}

function saveNewHighScore(value) {
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // The high score just won't survive a reload
  }
}
