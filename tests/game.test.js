import { createBoard, applyMove, checkWinner, isDraw } from '../public/app.js';

describe('Game logic', ()=>{
  test('createBoard returns 9 nulls', ()=>{
    expect(createBoard()).toHaveLength(9);
  });

  test('applyMove places a mark and disallows occupied moves', ()=>{
    const b = createBoard();
    const b2 = applyMove(b,0,'X');
    expect(b2[0]).toBe('X');
    expect(()=>applyMove(b2,0,'O')).toThrow();
  });

  test('detects winner', ()=>{
    let b = [ 'X','X','X', null,null,null, null,null,null ];
    expect(checkWinner(b)).toBe('X');
  });

  test('detects draw', ()=>{
    let b = ['X','O','X','X','O','O','O','X','X'];
    expect(isDraw(b)).toBe(true);
  });
});
