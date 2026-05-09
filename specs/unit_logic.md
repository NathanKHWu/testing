Unit test specifications for game logic

Functions to implement and test:
- createBoard(): returns initial empty board state (array of 9 nulls)
- applyMove(board, index, player): returns new board with move applied or throws on invalid move
- checkWinner(board): returns 'X', 'O', or null
- isDraw(board): returns true if board full and no winner
- resetBoard(): returns empty board

Example unit tests (Jest):
- createBoard() -> [null,null,...]
- applyMove at occupied index -> throws or returns error
- checkWinner for each winning line -> correct player
- isDraw for full board without winner -> true
