'use client';

import { useState } from 'react';
import { Lab, Choices, Slider, CoordinateGrid, Point, X, Y, Why, ink, gold, blue, fmt } from '@/app/maths-basics/labs/lab-kit';

const lines = [
  { a: [-4, -2], c: [4, 2], b: [0, 0], ends: [-6, -3, 6, 3] },
  { a: [-4, 1], c: [4, 1], b: [0, 1], ends: [-6, 1, 6, 1] },
  { a: [2, -4], c: [2, 4], b: [2, 0], ends: [2, -6, 2, 6] },
] as const;

export default function CollinearityLab() {
  const [mode, setMode] = useState(0);
  const [bx, setBx] = useState(0);
  const [by, setBy] = useState(0);
  const { a: [ax, ay], c: [cx, cy], b, ends } = lines[mode];
  const coincident = (bx === ax && by === ay) || (bx === cx && by === cy);
  // Integer cross product: exact even for vertical lines, with no rounding test.
  const onLine = (bx - ax) * (cy - ay) === (by - ay) * (cx - ax);
  const ab = Math.hypot(bx - ax, by - ay), bc = Math.hypot(cx - bx, cy - by), ac = Math.hypot(cx - ax, cy - ay);
  const between = (bx - ax) * (bx - cx) + (by - ay) * (by - cy) <= 0;
  const label = (name: string, x: number, y: number) => <text x={X(x) + 10} y={Y(y) - 12} fontSize="16" fill={ink}>{name}({x}, {y})</text>;
  const reset = () => { setBx(b[0]); setBy(b[1]); };

  return <Lab title="Can three points lie on one straight line?">
    <p>Keep A and C fixed. Move B: do you still see one straight line through all three points? Points on the same straight line are called collinear.</p>
    <Choices labels={['Sloping line', 'Horizontal line', 'Vertical line']} value={mode} onChange={n => { setMode(n); setBx(lines[n].b[0]); setBy(lines[n].b[1]); }} />
    <Slider label="B: x coordinate" value={bx} min={-5} max={5} onChange={setBx} />
    <Slider label="B: y coordinate" value={by} min={-5} max={5} onChange={setBy} />
    <CoordinateGrid label={`A(${ax}, ${ay}), B(${bx}, ${by}), C(${cx}, ${cy}). ${coincident ? 'B overlaps an endpoint.' : onLine ? 'The three points are collinear.' : 'The three points are not collinear.'}`}>
      <path d={`M${X(ends[0])} ${Y(ends[1])}L${X(ends[2])} ${Y(ends[3])}`} stroke={blue} strokeWidth="4" strokeDasharray="6 5" />
      <path d={`M${X(ax)} ${Y(ay)}L${X(bx)} ${Y(by)}L${X(cx)} ${Y(cy)}`} stroke={gold} strokeWidth="3" fill="none" />
      <Point x={ax} y={ay} color={ink} /><Point x={cx} y={cy} color={ink} /><Point x={bx} y={by} color={gold} />
      {label('A', ax, ay)}{label('C', cx, cy)}{!coincident && label('B', bx, by)}
    </CoordinateGrid>
    <div className="lesson-controls"><button type="button" onClick={reset}>Put B back on the line</button></div>
    <Why>
      <p><strong>{coincident ? 'B overlaps A or C. Move it to a different position to compare three distinct points.' : onLine ? 'Yes! A, B and C are collinear.' : 'A, B and C are not collinear.'}</strong></p>
      <p>{coincident ? 'Two labels at one position do not give three distinct points.' : onLine ? between ? 'B lies between A and C. The route A to B to C is straight, so AB + BC = AC.' : 'B is beyond an endpoint on the same line. The two shorter segments together equal the longest segment.' : 'The route A to B to C bends at B. It is longer than the direct route A to C: AB + BC > AC.'}</p>
      <p>Distances in grid units (rounded to three decimal places): AB ≈ {fmt(ab)}, BC ≈ {fmt(bc)}, AC ≈ {fmt(ac)}.</p>
      <p>Try a vertical line too. Collinearity means sharing one straight line, whatever its direction.</p>
    </Why>
  </Lab>;
}
