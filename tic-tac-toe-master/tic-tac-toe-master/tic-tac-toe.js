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

window.onload = function() {
    const squares = document.querySelectorAll('.game-board div');
    squares.forEach(square => {
        square.classList.add('square');
    }
    );
    let currentPlayer = 'X';

    squares.forEach(square => {
        square.addEventListener('click', function() {
            if (square.textContent === '') {
                square.textContent = currentPlayer;
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            }
        });
    });
    const resetButton = document.getElementById('reset-button');
    resetButton.addEventListener('click', function() {
        squares.forEach(square => {
            square.textContent = '';
        });
        currentPlayer = 'X';
    });
}