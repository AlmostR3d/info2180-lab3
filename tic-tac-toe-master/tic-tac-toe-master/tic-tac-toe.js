/*The first task is to create a new JavaScript file called tic-tac-toe.js (the <script> tag to reference
this file is already included in the index.html file from your starter code) and in that file write the
necessary JavaScript event-handling code so that when the page loads, each square in the 3x3
grid game board is styled appropriately by adding the right class. Write your JavaScript code
unobtrusively, without modifying either the index.html or tic-tac-toe.css files.
Hint: It might be helpful to set each div inside the game board to have the provided CSS class
square, using the JavaScript classList property or setAttribute() method or className property
that you learnt in your lecture.
Hint 2: You may also want to ensure you use the onload or DOMContentLoaded event
handler.*/

window.onload = function () {
  const boardgame = document.getElementById("board");
  const boardelements = boardgame.getElementsByTagName("div");
  const statusDiv = document.getElementById("status");
  const newGameButton = document.querySelector(".btn");

  let X = true;
  let boardState = Array(9).fill("");
  let end = false; // Track if game has ended

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  // Function to check for a winner
  function checkWinner() {
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (
        boardState[a] &&
        boardState[a] === boardState[b] &&
        boardState[a] === boardState[c]
      ) {
        return boardState[a]; // "X" or "O"
      }
    }
    return null;
  }

  // Assign classes and event listeners to each square
  for (let i = 0; i < boardelements.length; i++) {
    const square = boardelements[i];
    square.classList.add("square");

    // Click event listener
    square.addEventListener("click", function () {
      if (square.textContent !== "" || end) return;

      const currentPlayer = X ? "X" : "O";
      square.textContent = currentPlayer;
      square.classList.add(currentPlayer);
      boardState[i] = currentPlayer;

      const winner = checkWinner();
      if (winner) {
        statusDiv.textContent = `Congratulations! ${winner} is the Winner!`;
        statusDiv.classList.add("you-won");
        end = true;
        return;
      }

      X = !X;
    });

    // Hover effects
    square.addEventListener("mouseenter", function () {
      if (!end && square.textContent === "") {
        square.classList.add("hover");
      }
    });
    square.addEventListener("mouseleave", function () {
      square.classList.remove("hover");
    });
  }

  // New Game button resets the board
  newGameButton.addEventListener("click", function () {
    boardState = Array(9).fill("");
    end = false;
    X = true;

    // Clear board
    for (let square of boardelements) {
      square.textContent = "";
      square.classList.remove("X", "O", "hover");
    }

    // Reset status text
    statusDiv.textContent =
      "Move your mouse over a square and click to play an X or an O.";
    statusDiv.classList.remove("you-won");
  });
};



