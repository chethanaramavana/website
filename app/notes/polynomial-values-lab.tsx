'use client';

import { useState } from 'react';
import { Lab, Slider, Why, Canvas, ink, gold, fmt } from '@/app/maths-basics/labs/lab-kit';

const p = (x: number) => x * x - x - 6;
const X = (x: number) => 60 + (x + 3) * 70;
const Y = (y: number) => 180 - y * 20;

export default function PolynomialValuesLab() {
  const [x, setX] = useState(1);
  const value = p(x);
  return <Lab title="When does a polynomial give zero?">
    <p>Try inputs in p(x) = x² − x − 6. The dot shows the input x and its output p(x). A zero is an input where the dot reaches the horizontal axis.</p>
    <Slider label="Input x" value={x} min={-3} max={4} step={0.5} onChange={setX} />
    <Canvas height={360} label={`p(x) = x squared minus x minus 6. Input ${x}, output ${value}. ${value === 0 ? 'This input is a zero.' : 'This input is not a zero.'}`}>
      {Array.from({length: 8}, (_,i) => i - 3).map(t => <g key={t}><path d={`M${X(t)} 35V325`} stroke="#dce2e9" /><text x={X(t)} y="200" textAnchor="middle" fontSize="14" fill={ink}>{fmt(t)}</text></g>)}
      {[-6,-4,-2,0,2,4,6].map(t => <g key={t}><path d={`M50 ${Y(t)}H560`} stroke="#dce2e9" /><text x={X(0)-9} y={Y(t)+5} textAnchor="end" fontSize="14" fill={ink}>{fmt(t)}</text></g>)}
      <path d={`M50 ${Y(0)}H570 M${X(0)} 330V25`} stroke={ink} strokeWidth="2" />
      <text x="575" y="175" fill={ink}>x</text><text x={X(0)+10} y="28" fill={ink}>p(x)</text>
      <path d={Array.from({length:141}, (_,i) => { const t = -3 + i/20; return `${i ? 'L' : 'M'}${X(t)} ${Y(p(t))}`; }).join(' ')} fill="none" stroke={ink} strokeWidth="3" />
      <path d={`M${X(x)} ${Y(0)}V${Y(value)}`} stroke={gold} strokeWidth="2" strokeDasharray="5 4" />
      <circle cx={X(x)} cy={Y(value)} r="7" fill={gold} stroke={ink} />
    </Canvas>
    <div className="lab-math">p({fmt(x)}) = ({fmt(x)})² − ({fmt(x)}) − 6 = {fmt(value)}</div>
    <div className="lesson-controls"><button type="button" onClick={() => setX(-2)}>Try x = −2</button><button type="button" onClick={() => setX(3)}>Try x = 3</button></div>
    <Why><p>{value === 0 ? `Yes! ${fmt(x)} is a zero: p(${fmt(x)}) = 0.` : `The output is ${fmt(value)}, so ${fmt(x)} is not a zero.`}</p><p>The graph crosses the x-axis at −2 and 3. Both are zeros, because substituting either input gives output 0. The input need not itself be 0.</p><p>The horizontal scale shows one input unit per grid column; the vertical scale labels output units separately.</p></Why>
  </Lab>;
}
