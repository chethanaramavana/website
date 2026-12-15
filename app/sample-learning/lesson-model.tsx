'use client';

import { useId, useState } from 'react';

export default function LessonModel({ slug }: { slug: string }) {
  const id = useId();
  const [batches, setBatches] = useState(1);
  const [width, setWidth] = useState(6);
  const [height, setHeight] = useState(4);
  const [draws, setDraws] = useState({ gold: 0, blue: 0, last: '' });

  if (slug === 'ratios-in-a-recipe') return (
    <figure className="sample-picture sample-model">
      <h2>Make another identical batch</h2>
      <label htmlFor={`${id}-batches`}>Number of batches: <strong>{batches}</strong></label>
      <input id={`${id}-batches`} type="range" min="1" max="6" value={batches} onChange={e => setBatches(Number(e.target.value))} />
      <div className="sample-model-legend" aria-hidden="true"><span>Mango pieces</span><span>Grapes</span></div>
      <svg viewBox="0 35 440 250" role="img" aria-label={`${batches} ${batches === 1 ? 'batch' : 'batches'}, each with 2 mango pieces and 3 grapes`}>
        {Array.from({ length: batches }, (_, row) => <g key={row}>
          {[0, 1].map(col => <rect key={col} x={45 + col * 42} y={45 + row * 37} width="26" height="26" rx="5" fill="#D9A231" stroke="#011E47" />)}
          {[0, 1, 2].map(col => <circle key={col} cx={250 + col * 42} cy={58 + row * 37} r="13" fill="#011E47" />)}
        </g>)}
      </svg>
      <p className="sample-model-result" aria-live="polite">{2 * batches} mango pieces + {3 * batches} grapes = {5 * batches} pieces. Ratio {2 * batches}:{3 * batches} = 2:3.</p>
      <figcaption>Each row is one complete batch. Change the number of rows and watch both quantities grow together.</figcaption>
    </figure>
  );

  if (slug === 'area-and-perimeter') return (
    <figure className="sample-picture sample-model">
      <h2>Build a garden on the grid</h2>
      <label htmlFor={`${id}-width`}>Length: <strong>{width} m</strong></label>
      <input id={`${id}-width`} type="range" min="1" max="8" value={width} onChange={e => setWidth(Number(e.target.value))} />
      <label htmlFor={`${id}-height`}>Width: <strong>{height} m</strong></label>
      <input id={`${id}-height`} type="range" min="1" max="8" value={height} onChange={e => setHeight(Number(e.target.value))} />
      <svg viewBox="0 0 360 330" role="img" aria-label={`${width} columns and ${height} rows of one-square-metre patches. The gold boundary is the perimeter.`}>
        {Array.from({ length: width * height }, (_, i) => <rect key={i} x={30 + i % width * 36} y={30 + Math.floor(i / width) * 36} width="36" height="36" fill="#f4f7fa" stroke="#011E47" strokeWidth="1" />)}
        <rect x="30" y="30" width={width * 36} height={height * 36} fill="none" stroke="#D9A231" strokeWidth="5" />
      </svg>
      <div className="sample-model-result" aria-live="polite"><p>Area: {width} × {height} = <strong>{width * height} m²</strong></p><p>Perimeter: {width} + {height} + {width} + {height} = <strong>{2 * (width + height)} m</strong></p></div>
      <figcaption>Each little square is 1 m × 1 m. Try 6 × 4 and 8 × 3. Both cover 24 squares. Compare the gold boundary lengths.</figcaption>
    </figure>
  );

  if (slug === 'probability-in-a-bag') {
    const total = draws.gold + draws.blue;
    return (
      <figure className="sample-picture sample-model">
        <h2>Draw, replace and mix again</h2>
        <p>3 gold + 2 blue = 5 counters</p>
        <svg viewBox="0 0 400 125" role="img" aria-label="The bag always contains three gold counters and two blue counters.">
          <rect x="16" y="20" width="368" height="95" rx="25" fill="#f4f7fa" stroke="#011E47" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={65 + i * 67} cy="67" r="22" fill={i < 3 ? '#D9A231' : '#426898'} stroke="#011E47" />)}
        </svg>
        <div className="sample-model-actions">
          <button type="button" className="rmc-button" onClick={() => { const gold = Math.random() < 3 / 5; setDraws(d => ({ gold: d.gold + Number(gold), blue: d.blue + Number(!gold), last: gold ? 'Gold' : 'Blue' })); }}>Draw one counter</button>
          <button type="button" className="rmc-button rmc-button-outline" onClick={() => setDraws({ gold: 0, blue: 0, last: '' })}>Start again</button>
        </div>
        <div className="sample-model-result" aria-live="polite" aria-atomic="true"><p>{total ? `Draw ${total}: ${draws.last}. The counter is back in the bag.` : 'Make a prediction, then draw a counter.'}</p><p>Gold: {draws.gold} · Blue: {draws.blue} · Total: {total}</p>{total > 0 && <p>Observed gold: {draws.gold}/{total} ≈ {(100 * draws.gold / total).toFixed(1)}%. Bag probability: 60%.</p>}</div>
        <figcaption>Each draw uses the same bag probabilities. A short run can look very different from 60% gold. Results stay in this page and reset when you reload.</figcaption>
      </figure>
    );
  }
  return null;
}
