// app.js - Easy Level (4x4 grid)
document.addEventListener("DOMContentLoaded", function () {
  const gameContainer = document.getElementById("game-container");
  const scoreDisplay = document.getElementById("score-display");
  let score = 0;
  let flippedCards = [];
  let matchedPairs = 0;
  let canFlip = true;

  // Easy level: 6 pairs (12 cards)
  const colors = [
    "#FFD166",
    "#06D6A0",
    "#EF476F",
    "#7209B7",
    "#FF006E",
    "#073B4C",
    "#FFD166",
    "#06D6A0",
    "#EF476F",
    "#7209B7",
    "#FF006E",
    "#073B4C",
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
    gameContainer.innerHTML = "";
    gameContainer.className = "easy-grid";
    score = 0;
    matchedPairs = 0;
    flippedCards = [];
    scoreDisplay.textContent = `Score: ${score}`;

    const shuffledColors = shuffle([...colors]);

    shuffledColors.forEach((color, index) => {
      const colorBlock = document.createElement("div");
      colorBlock.className = "color-block hidden";
      colorBlock.dataset.color = color;
      colorBlock.dataset.index = index;

      colorBlock.addEventListener("click", () => handleCardClick(colorBlock));
      gameContainer.appendChild(colorBlock);
    });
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

    // Flip card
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
        setTimeout(() => {
          alert(`Congratulations! You won with ${score} points!`);
          initGame();
        }, 500);
      }
    } else {
      // No match
      card1.classList.add("wrong");
      card2.classList.add("wrong");
      score = Math.max(0, score - 2);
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
      }, 1000);
    }
  }

  // Start the game
  initGame();
});
// app.js - Easy Level (4x4 grid)
document.addEventListener("DOMContentLoaded", function () {
  const gameContainer = document.getElementById("game-container");
  const scoreDisplay = document.getElementById("score-display");
  const hintBtn = document.getElementById("hint-btn");

  let score = 0;
  let flippedCards = [];
  let matchedPairs = 0;
  let canFlip = true;
  let hintsLeft = 3; // hints per game

  // Easy level: 6 pairs (12 cards)
  const colors = [
    "#FFD166",
    "#06D6A0",
    "#EF476F",
    "#7209B7",
    "#FF006E",
    "#073B4C",
    "#FFD166",
    "#06D6A0",
    "#EF476F",
    "#7209B7",
    "#FF006E",
    "#073B4C",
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
    gameContainer.innerHTML = "";
    gameContainer.className = "easy-grid";
    score = 0;
    matchedPairs = 0;
    flippedCards = [];
    canFlip = true;

    // reset hints each game
    hintsLeft = 3;
    if (hintBtn) {
      hintBtn.disabled = false;
      hintBtn.textContent = `Hint (${hintsLeft} left)`;
    }

    scoreDisplay.textContent = `Score: ${score}`;
    const shuffledColors = shuffle([...colors]);

    shuffledColors.forEach((color, index) => {
      const colorBlock = document.createElement("div");
      colorBlock.className = "color-block hidden";
      colorBlock.dataset.color = color;
      colorBlock.dataset.index = index;

      colorBlock.addEventListener("click", () => handleCardClick(colorBlock));
      gameContainer.appendChild(colorBlock);
    });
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

    // Flip card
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
        setTimeout(() => {
          alert(`Congratulations! You won with ${score} points!`);
          initGame();
        }, 500);
      }
    } else {
      // No match
      card1.classList.add("wrong");
      card2.classList.add("wrong");
      score = Math.max(0, score - 2);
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
      }, 1000);
    }
  }

  // Hint button logic (temporary reveal)
  if (hintBtn) {
    // Ensure initial text matches current hintsLeft
    hintBtn.textContent = `Hint (${hintsLeft} left)`;

    hintBtn.addEventListener("click", () => {
      if (hintsLeft <= 0) {
        alert("No hints left!");
        return;
      }
      if (!canFlip) {
        // Prevent hint while a flip/match is being processed
        return;
      }

      // find hidden, unmatched cards
      const hiddenCards = Array.from(
        document.querySelectorAll(".color-block.hidden:not(.matched)")
      );

      if (hiddenCards.length < 2) {
        alert("Not enough hidden cards to give a hint.");
        return;
      }

      // find a matching pair among hidden cards
      let pair = null;
      for (let i = 0; i < hiddenCards.length; i++) {
        for (let j = i + 1; j < hiddenCards.length; j++) {
          if (hiddenCards[i].dataset.color === hiddenCards[j].dataset.color) {
            pair = [hiddenCards[i], hiddenCards[j]];
            break;
          }
        }
        if (pair) break;
      }

      if (!pair) {
        alert("No matching pair found for a hint.");
        return;
      }

      const [cardA, cardB] = pair;

      // Show them briefly
      canFlip = false;
      hintBtn.disabled = true; // prevent repeated hint clicks while showing
      [cardA, cardB].forEach((c) => {
        c.classList.remove("hidden");
        c.style.backgroundColor = c.dataset.color;
        c.classList.add("hinted");
      });

      hintsLeft--;
      hintBtn.textContent = `Hint (${hintsLeft} left)`;

      setTimeout(() => {
        // Hide again (unless they got matched in the meantime)
        [cardA, cardB].forEach((c) => {
          if (!c.classList.contains("matched")) {
            c.classList.add("hidden");
            c.style.backgroundColor = "";
            c.classList.remove("hinted");
          }
        });
        canFlip = true;
        hintBtn.disabled = hintsLeft <= 0;
        if (hintsLeft <= 0) hintBtn.textContent = "No hints";
      }, 1000); // show for 1 second
    });
  }

  // Start the game
  initGame();
});
