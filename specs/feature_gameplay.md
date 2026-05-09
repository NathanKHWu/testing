Feature: Gameplay

Scenario: Game start
  Given an empty 3x3 board
  When the game starts
  Then it should be X's turn

Scenario: Players alternate turns
  Given X has played one move
  When O plays a move
  Then it should be X's turn

Scenario: Prevent move on occupied cell
  Given a cell is occupied
  When a player attempts to play that cell
  Then the move is rejected and turn does not change

Scenario: Win detection
  Given a player has three of their marks in a row (horizontal, vertical or diagonal)
  When that move is played
  Then the game declares that player the winner and prevents further moves

Scenario: Draw detection
  Given all cells are filled and no winner
  Then the game declares a draw

Scenario: Reset
  Given a finished game
  When the player clicks Reset
  Then the board clears and X starts next game
