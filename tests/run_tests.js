const assert = require('assert');
const { createBoard, applyMove, checkWinner, isDraw } = require('../public/app.js');

function run() {
  console.log('Running minimal tests...');
  const b = createBoard();
  if (b.length !== 9) throw new Error('createBoard length');
  const b2 = applyMove(b, 0, 'X');
  if (b2[0] !== 'X') throw new Error('applyMove set');
  let threw = false;
  try { applyMove(b2, 0, 'O'); } catch(e) { threw = true; }
  if (!threw) throw new Error('applyMove allowed occupied cell');
  if (checkWinner(['X','X','X', null,null,null, null,null,null]) !== 'X') throw new Error('checkWinner fail');
  if (!isDraw(['X','O','X','X','O','O','O','X','X'])) throw new Error('isDraw fail');
  console.log('All tests passed');
}
try { run(); process.exit(0); } catch (e) { console.error('Test failure:', e.message); process.exit(1); }
