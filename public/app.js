// Game logic (exports compatible with Node and browser)
function createBoard(){
  return Array(9).fill(null);
}

function applyMove(board, index, player){
  if (board[index] !== null) throw new Error('Cell occupied');
  const nb = board.slice();
  nb[index] = player;
  return nb;
}

function checkWinner(board){
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for(const [a,b,c] of lines){
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

function isDraw(board){
  return board.every(cell => cell !== null) && !checkWinner(board);
}

// Expose for Node and browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { createBoard, applyMove, checkWinner, isDraw };
}
if (typeof window !== 'undefined') {
  window.TTT = { createBoard, applyMove, checkWinner, isDraw };
}

// DOM wiring (minimal)
document.addEventListener('DOMContentLoaded', ()=>{
  const boardEl = document.getElementById('board');
  const turnEl = document.getElementById('turn');
  const resultEl = document.getElementById('result');
  const resetBtn = document.getElementById('reset');
  let board = createBoard();
  let turn = 'X';
  let finished = false;

  function render(){
    boardEl.innerHTML = '';
    board.forEach((cell,i)=>{
      const btn = document.createElement('button');
      btn.className = 'cell';
      btn.textContent = cell || '';
      btn.disabled = !!cell || finished;
      btn.setAttribute('aria-label', `cell-${i}`);
      btn.addEventListener('click', ()=>{
        try{
          board = applyMove(board,i,turn);
        }catch(e){ return; }
        const winner = checkWinner(board);
        if (winner){ resultEl.textContent = `${winner} wins!`; finished = true; }
        else if (isDraw(board)){ resultEl.textContent = 'Draw!'; finished = true; }
        else { turn = turn === 'X' ? 'O' : 'X'; }
        turnEl.textContent = turn;
        render();
      });
      boardEl.appendChild(btn);
    });
    if (finished) document.getElementById('status').style.opacity = 0.5;
    else document.getElementById('status').style.opacity = 1;
  }

  resetBtn.addEventListener('click', ()=>{
    board = createBoard(); turn = 'X'; finished = false; resultEl.textContent = '';
    turnEl.textContent = turn; render();
  });

  render();
});
