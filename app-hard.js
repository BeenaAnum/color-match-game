// app-medium.js - Medium Level (6x4 grid)
document.addEventListener("DOMContentLoaded", function () {
  const gameContainer = document.getElementById("game-container");
  const scoreDisplay = document.getElementById("score-display");
  const timerDisplay = document.getElementById("timer");
  const livesDisplay = document.getElementById("lives");
  const resetBtn = document.getElementById("reset-btn");
  const hintBtn = document.getElementById("hint-btn");

  let score = 0;
  let timeLeft = 60;
  let lives = 3;
  let hintsLeft = 3;
  let flippedCards = [];
  let matchedPairs = 0;
  let canFlip = true;
  let timer;

  // Medium level: 8 pairs (16 cards)
  const colors = [
    "#FFD166",
    "#06D6A0",
    "#073B4C",
    "#EF476F",
    "#7209B7",
    "#FB5607",
    "#8338EC",
    "#FF006E",
    "#FFD166",
    "#06D6A0",
    "#073B4C",
    "#EF476F",
    "#7209B7",
    "#FB5607",
    "#8338EC",
    "#FF006E",
  ];

  // Shuffle function
  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Initialize game
  function initGame() {
    clearInterval(timer);
    gameContainer.innerHTML = "";
    gameContainer.className = "medium-grid";
    score = 0;
    timeLeft = 60;
    lives = 3;
    hintsLeft = 3;
    matchedPairs = 0;
    flippedCards = [];
    canFlip = true;

    scoreDisplay.textContent = `Score: ${score}`;
    timerDisplay.textContent = `Time: ${timeLeft}s`;
    livesDisplay.textContent = `Lives: ${lives}`;
    hintBtn.textContent = `Hint (${hintsLeft} left)`;

    const shuffledColors = shuffle([...colors]);

    shuffledColors.forEach((color, index) => {
      const colorBlock = document.createElement("div");
      colorBlock.className = "color-block hidden";
      colorBlock.dataset.color = color;
      colorBlock.dataset.index = index;

      colorBlock.addEventListener("click", () => handleCardClick(colorBlock));
      gameContainer.appendChild(colorBlock);
    });

    startTimer();
  }

  // Start timer
  function startTimer() {
    timer = setInterval(() => {
      timeLeft--;
      timerDisplay.textContent = `Time: ${timeLeft}s`;

      if (timeLeft <= 10) {
        timerDisplay.classList.add("time-warning");
      }

      if (timeLeft <= 0) {
        clearInterval(timer);
        endGame(false);
      }
    }, 1000);
  }

  // Handle card click
  function handleCardClick(card) {
    if (
      !canFlip ||
      card.classList.contains("matched") ||
      card.classList.contains("hidden") === false
    ) {
      return;
    }

    card.classList.remove("hidden");
    card.style.backgroundColor = card.dataset.color;
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      canFlip = false;
      checkForMatch();
    }
  }

  // Check for match
  function checkForMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.color === card2.dataset.color) {
      // Match found
      card1.classList.add("matched", "correct");
      card2.classList.add("matched", "correct");
      matchedPairs++;
      score += 10;
      scoreDisplay.textContent = `Score: ${score}`;

      setTimeout(() => {
        card1.classList.remove("correct");
        card2.classList.remove("correct");
      }, 500);

      flippedCards = [];
      canFlip = true;

      // Check for game completion
      if (matchedPairs === colors.length / 2) {
        clearInterval(timer);
        setTimeout(() => {
          endGame(true);
        }, 500);
      }
    } else {
      // No match
      card1.classList.add("wrong");
      card2.classList.add("wrong");
      score = Math.max(0, score - 2);
      lives--;
      livesDisplay.textContent = `Lives: ${lives}`;
      livesDisplay.classList.add("life-lost");

      setTimeout(() => {
        livesDisplay.classList.remove("life-lost");
      }, 500);

      scoreDisplay.textContent = `Score: ${score}`;

      setTimeout(() => {
        card1.classList.add("hidden");
        card2.classList.add("hidden");
        card1.classList.remove("wrong");
        card2.classList.remove("wrong");
        card1.style.backgroundColor = "";
        card2.style.backgroundColor = "";
        flippedCards = [];
        canFlip = true;

        if (lives <= 0) {
          endGame(false);
        }
      }, 1000);
    }
  }

  // Hint functionality
  hintBtn.addEventListener("click", function () {
    if (hintsLeft > 0 && canFlip) {
      const hiddenCards = Array.from(
        document.querySelectorAll(".color-block.hidden:not(.matched)")
      );
      if (hiddenCards.length >= 2) {
        hintsLeft--;
        hintBtn.textContent = `Hint (${hintsLeft} left)`;

        // Show two matching cards briefly
        let firstCard = hiddenCards[0];
        let secondCard = null;

        // Find a matching pair
        for (let i = 1; i < hiddenCards.length; i++) {
          if (hiddenCards[i].dataset.color === firstCard.dataset.color) {
            secondCard = hiddenCards[i];
            break;
          }
        }

        if (firstCard && secondCard) {
          firstCard.classList.remove("hidden");
          firstCard.style.backgroundColor = firstCard.dataset.color;
          secondCard.classList.remove("hidden");
          secondCard.style.backgroundColor = secondCard.dataset.color;

          setTimeout(() => {
            firstCard.classList.add("hidden");
            firstCard.style.backgroundColor = "";
            secondCard.classList.add("hidden");
            secondCard.style.backgroundColor = "";
          }, 1000);
        }
      }
    }
  });

  // Reset game
  resetBtn.addEventListener("click", initGame);

  // End game
  function endGame(isWin) {
    canFlip = false;
    clearInterval(timer);

    if (isWin) {
      score += timeLeft * 2; // Bonus points for remaining time
      scoreDisplay.textContent = `Score: ${score}`;
      setTimeout(() => {
        alert(
          `Congratulations! You won with ${score} points and ${lives} lives left!`
        );
        initGame();
      }, 500);
    } else {
      setTimeout(() => {
        alert(`Game Over! Your final score: ${score}`);
        initGame();
      }, 500);
    }
  }

  // Start the game
  initGame();
});
