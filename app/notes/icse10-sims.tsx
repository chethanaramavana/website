'use client';
import {useState, type ReactNode} from 'react';

/* ICSE Grade 10 simulations. Each one sits inside the notes session that teaches its idea. */
const ink = '#011e47', red = '#c2432b', blue = '#1f6fae', sky = '#8fd0f7', orange = '#ffc46b', green = '#2b8a45', coral = '#ff9b85', grey = '#cbd5e1', purple = '#6a45c4';
function Box({title, children}: {title: string; children: ReactNode}) { return <section className="explore-box" aria-label={title}><h3>{title}</h3>{children}</section>; }
function Slide({label, value, min, max, step = 1, onChange, show}: {label: string; value: number; min: number; max: number; step?: number; onChange: (n: number) => void; show?: string}) {
  return <label className="explore-slider">{label}: <strong>{show ?? value}</strong><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} /></label>;
}
function Pick({labels, value, onChange}: {labels: string[]; value: number; onChange: (n: number) => void}) {
  return <div className="explore-buttons">{labels.map((l, i) => <button type="button" key={l} aria-pressed={value === i} onClick={() => onChange(i)}>{l}</button>)}</div>;
}
function Say({children}: {children: ReactNode}) { return <div className="explore-why" aria-live="polite">{children}</div>; }
const f2 = (n: number) => String(Math.round(n * 100) / 100).replace('-', '−');
const rs = (n: number) => '₹' + Math.round(n * 100 / 100).toLocaleString('en-IN');
const deg = Math.PI / 180;

/** A coordinate frame: maps maths coordinates to the 600 × h picture and draws a light grid with axes. */
function frame(x0: number, x1: number, y0: number, y1: number, w = 600, h = 340, pad = 30) {
  const sx = (x: number) => pad + (x - x0) / (x1 - x0) * (w - 2 * pad), sy = (y: number) => h - pad - (y - y0) / (y1 - y0) * (h - 2 * pad);
  const grid: ReactNode[] = [];
  for (let x = Math.ceil(x0); x <= x1; x++) grid.push(<line key={'gx' + x} x1={sx(x)} x2={sx(x)} y1={sy(y0)} y2={sy(y1)} stroke={x === 0 ? ink : '#e5eaf2'} strokeWidth={x === 0 ? 1.6 : 1} />);
  for (let y = Math.ceil(y0); y <= y1; y++) grid.push(<line key={'gy' + y} y1={sy(y)} y2={sy(y)} x1={sx(x0)} x2={sx(x1)} stroke={y === 0 ? ink : '#e5eaf2'} strokeWidth={y === 0 ? 1.6 : 1} />);
  return {sx, sy, grid, w, h};
}

/* ---------- Chapter 1: GST chain ---------- */
export function GstChain() {
  const [p1, setP1] = useState(20000), [p2, setP2] = useState(25000), [p3, setP3] = useState(30000), [r, setR] = useState(12), [inter, setInter] = useState(0);
  const sp = [p1, Math.max(p1, p2), Math.max(p1, p2, p3)], added = sp.map((v, i) => v - (i ? sp[i - 1] : 0)), tax = added.map((v) => v * r / 100);
  const names = ['Manufacturer', 'Wholesaler', 'Retailer'], max = sp[2] * (1 + r / 100);
  return <Box title="Follow the GST along the chain">
    <Slide label="Manufacturer sells for" value={p1} min={5000} max={40000} step={500} onChange={setP1} show={rs(p1)} />
    <Slide label="Wholesaler sells for" value={p2} min={5000} max={50000} step={500} onChange={setP2} show={rs(sp[1])} />
    <Slide label="Retailer sells for" value={p3} min={5000} max={60000} step={500} onChange={setP3} show={rs(sp[2])} />
    <Slide label="GST rate" value={r} min={5} max={28} onChange={setR} show={r + '%'} />
    <Pick labels={['All in one state', 'First sale to another state']} value={inter} onChange={setInter} />
    <svg className="explore-canvas" viewBox="0 0 600 230" role="img" aria-label="Tax paid at each stage">
      {names.map((n, i) => { const x = 40 + i * 190, hh = 150 * sp[i] / max, th = 150 * tax[i] / max; return <g key={n}>
        <rect x={x} y={190 - hh} width="120" height={hh} fill={sky} stroke={blue} /><rect x={x} y={190 - hh - th} width="120" height={th} fill={orange} stroke="#b86e00" />
        <text x={x + 60} y="210" textAnchor="middle" fontSize="13" fill={ink}>{n}</text>
        <text x={x + 60} y={184 - hh - th} textAnchor="middle" fontSize="13" fill={ink}>pays {rs(tax[i])}</text>
      </g>; })}
    </svg>
    <Say>
      <p>Each seller pays GST only on the value he adds: {added.map((a, i) => `${names[i]} ${rs(a)} × ${r}% = ${rs(tax[i])}`).join('; ')}.</p>
      <p>Total GST to the government = {rs(tax[0] + tax[1] + tax[2])} = {r}% of the final price {rs(sp[2])}. The consumer pays {rs(sp[2] * (1 + r / 100))}.</p>
      <p>{inter ? `The first sale crosses a state border, so the manufacturer pays IGST ${rs(tax[0])}. The wholesaler uses it as input tax credit.` : `In one state, each tax splits into CGST and SGST: the retailer pays CGST ${rs(tax[2] / 2)} and SGST ${rs(tax[2] / 2)}.`}</p>
    </Say>
  </Box>;
}

/* ---------- Chapter 2: Recurring deposit ---------- */
export function RecurringDeposit() {
  const [P, setP] = useState(1000), [n, setN] = useState(12), [r, setR] = useState(8);
  const I = P * n * (n + 1) / 24 * r / 100, bw = 520 / n;
  return <Box title="Why the RD formula has n(n + 1)/2">
    <Slide label="Monthly instalment" value={P} min={100} max={5000} step={100} onChange={setP} show={rs(P)} />
    <Slide label="Number of months n" value={n} min={3} max={36} onChange={setN} />
    <Slide label="Rate per year" value={r} min={4} max={12} step={0.5} onChange={setR} show={r + '%'} />
    <svg className="explore-canvas" viewBox="0 0 600 220" role="img" aria-label="Months of interest earned by each instalment">
      {Array.from({length: n}, (_, i) => { const hh = 160 * (n - i) / n; return <g key={i}><rect x={40 + i * bw} y={190 - hh} width={bw - 2} height={hh} fill={i === 0 ? orange : sky} stroke={blue} strokeWidth="0.8" />
        {n <= 18 && <text x={40 + i * bw + bw / 2} y={184 - hh} textAnchor="middle" fontSize="11" fill={ink}>{n - i}</text>}</g>; })}
      <text x="40" y="212" fontSize="13" fill={ink}>Instalment 1 → instalment {n}: months each one earns interest</text>
    </svg>
    <Say>
      <p>Months of interest: {n} + {n - 1} + … + 1 = {n}×{n + 1}÷2 = {n * (n + 1) / 2}. So the bank gives interest on {rs(P)} for {n * (n + 1) / 2} months.</p>
      <p>I = {rs(P)} × {f2(n * (n + 1) / 24)} × {r}% = <strong>{rs(I)}</strong>. Total deposit = {rs(P * n)}. Maturity value = <strong>{rs(P * n + I)}</strong>.</p>
    </Say>
  </Box>;
}

/* ---------- Chapter 3: Shares ---------- */
export function SharesReturn() {
  const [nv, setNv] = useState(100), [mv, setMv] = useState(120), [d, setD] = useState(12), [inv, setInv] = useState(24000);
  const shares = Math.floor(inv / mv), income = shares * nv * d / 100, ret = d * nv / mv;
  return <Box title="Dividend is on NV, you pay MV">
    <Slide label="Nominal value (NV)" value={nv} min={10} max={100} step={10} onChange={setNv} show={rs(nv)} />
    <Slide label="Market value (MV)" value={mv} min={5} max={200} step={5} onChange={setMv} show={rs(mv)} />
    <Slide label="Dividend rate" value={d} min={2} max={25} onChange={setD} show={d + '%'} />
    <Slide label="Money invested" value={inv} min={1000} max={60000} step={1000} onChange={setInv} show={rs(inv)} />
    <svg className="explore-canvas" viewBox="0 0 600 120" role="img" aria-label="Rate of return compared with dividend rate">
      <rect x="40" y="25" width={Math.min(520, d * 20)} height="28" fill={sky} stroke={blue} /><text x="46" y="44" fontSize="13" fill={ink}>dividend rate {d}%</text>
      <rect x="40" y="70" width={Math.min(520, ret * 20)} height="28" fill={ret > d ? '#8fdc9a' : ret < d ? coral : orange} stroke={ink} /><text x="46" y="89" fontSize="13" fill={ink}>rate of return {f2(ret)}%</text>
    </svg>
    <Say>
      <p>Shares bought = {rs(inv)} ÷ {rs(mv)} = {shares}. Income = {shares} × {d}% × {rs(nv)} = <strong>{rs(income)}</strong>.</p>
      <p>Rate of return = {d} × {nv} ÷ {mv} = <strong>{f2(ret)}%</strong>. {mv > nv ? `The share is at a premium of ${rs(mv - nv)}, so the return is less than ${d}%.` : mv < nv ? `The share is at a discount of ${rs(nv - mv)}, so the return is more than ${d}%.` : 'The share is at par, so the return equals the dividend rate.'}</p>
    </Say>
  </Box>;
}

/* ---------- Chapter 4: Linear inequations ---------- */
export function InequationLine() {
  const [a, setA] = useState(-2), [b, setB] = useState(3), [c, setC] = useState(9), [sg, setSg] = useState(0), [set, setSet] = useState(0);
  const A = a === 0 ? 1 : a, signs = ['<', '≤', '>', '≥'], k = (c - b) / A, flip = A < 0;
  const fs = flip ? [2, 3, 0, 1][sg] : sg, inc = fs % 2 === 1, right = fs >= 2;
  const ok = (x: number) => right ? (inc ? x >= k - 1e-9 : x > k + 1e-9) : (inc ? x <= k + 1e-9 : x < k - 1e-9);
  const {sx, w} = {sx: (x: number) => 300 + x * 26, w: 600};
  const ints = Array.from({length: 21}, (_, i) => i - 10), sets = ['R', 'Z', 'W', 'N'], allowed = (x: number) => set === 1 || (set === 2 && x >= 0) || (set === 3 && x >= 1);
  return <Box title="Solve and graph ax + b ? c">
    <Slide label="a" value={a} min={-5} max={5} onChange={setA} /><Slide label="b" value={b} min={-10} max={10} onChange={setB} /><Slide label="c" value={c} min={-10} max={10} onChange={setC} />
    <Pick labels={signs} value={sg} onChange={setSg} /><Pick labels={sets.map((s) => 'x ∈ ' + s)} value={set} onChange={setSet} />
    <svg className="explore-canvas" viewBox={`0 0 ${w} 110`} role="img" aria-label="Solution on a number line">
      <line x1="20" x2="580" y1="60" y2="60" stroke={ink} strokeWidth="2" />
      {ints.map((x) => <g key={x}><line x1={sx(x)} x2={sx(x)} y1="54" y2="66" stroke={ink} /><text x={sx(x)} y="88" textAnchor="middle" fontSize="11" fill={ink}>{String(x).replace('-', '−')}</text>
        {set > 0 && allowed(x) && ok(x) && <circle cx={sx(x)} cy="60" r="7" fill={green} />}</g>)}
      {set === 0 && Math.abs(k) <= 11 && <><line x1={sx(k)} x2={right ? 580 : 20} y1="60" y2="60" stroke={green} strokeWidth="7" /><circle cx={sx(k)} cy="60" r="8" fill={inc ? green : '#fff'} stroke={green} strokeWidth="3" /></>}
    </svg>
    <Say>
      <p>{A}x {b < 0 ? '−' : '+'} {Math.abs(b)} {signs[sg]} {c} → {A}x {signs[sg]} {c - b} → x {signs[fs]} {f2(k)}.</p>
      <p>{flip ? 'a is negative: dividing by it reverses the sign. Watch the shading jump to the other side.' : 'a is positive: the sign stays the same.'} {set === 0 ? (inc ? 'Filled dot: the end value is included.' : 'Open dot: the end value is not included.') : `Only the ${sets[set]} values that work are marked.`}</p>
    </Say>
  </Box>;
}

/* ---------- Chapters 5 and 6: Quadratic graph ---------- */
export function QuadraticRoots() {
  const [a, setA] = useState(1), [b, setB] = useState(-5), [c, setC] = useState(6);
  const A = a === 0 ? 1 : a, D = b * b - 4 * A * c, {sx, sy, grid} = frame(-8, 8, -10, 10);
  const pts = Array.from({length: 161}, (_, i) => -8 + i / 10).map((x) => [x, A * x * x + b * x + c]).filter(([, y]) => y > -11 && y < 11);
  const roots = D >= 0 ? [(-b - Math.sqrt(D)) / (2 * A), (-b + Math.sqrt(D)) / (2 * A)] : [];
  return <Box title="Roots, graph and discriminant">
    <Slide label="a" value={a} min={-3} max={3} onChange={setA} /><Slide label="b" value={b} min={-8} max={8} onChange={setB} /><Slide label="c" value={c} min={-9} max={9} onChange={setC} />
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label="Graph of the quadratic">{grid}
      <polyline points={pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} fill="none" stroke={blue} strokeWidth="3" />
      {roots.map((r, i) => Math.abs(r) <= 8 && <circle key={i} cx={sx(r)} cy={sy(0)} r="7" fill={orange} stroke={ink} />)}
    </svg>
    <Say>
      <p>{A}x² {b < 0 ? '−' : '+'} {Math.abs(b)}x {c < 0 ? '−' : '+'} {Math.abs(c)} = 0. D = b² − 4ac = {b * b} − {4 * A * c} = <strong>{D}</strong>.</p>
      <p>{D > 0 ? `D > 0: the curve cuts the x-axis twice. Roots x = ${f2(roots[0])} and x = ${f2(roots[1])}.${Number.isInteger(Math.sqrt(D)) ? ' D is a perfect square, so the roots are rational.' : ' D is not a perfect square, so the roots are irrational.'}` : D === 0 ? `D = 0: the curve just touches the x-axis. Equal roots x = ${f2(-b / (2 * A))}.` : 'D < 0: the curve never meets the x-axis. No real roots.'}</p>
    </Say>
  </Box>;
}

/* ---------- Chapter 7: Ratio and proportion ---------- */
export function RatioKinds() {
  const [a, setA] = useState(4), [b, setB] = useState(9);
  const g = (x: number, y: number): number => (y ? g(y, x % y) : x), r = (x: number, y: number) => { const k = g(x, y); return `${x / k} : ${y / k}`; };
  const mean = Math.sqrt(a * b), side = 30;
  return <Box title="Duplicate, sub-duplicate and mean proportional">
    <Slide label="a" value={a} min={1} max={16} onChange={setA} /><Slide label="b" value={b} min={1} max={16} onChange={setB} />
    <svg className="explore-canvas" viewBox="0 0 600 200" role="img" aria-label="Rectangle a by b and the square with the same area">
      <rect x="30" y={180 - b * 10} width={a * 10} height={b * 10} fill={sky} stroke={blue} /><text x={30 + a * 5} y="196" textAnchor="middle" fontSize="13" fill={ink}>{a} × {b}</text>
      <rect x="330" y={180 - mean * 10} width={mean * 10} height={mean * 10} fill={orange} stroke="#b86e00" /><text x={330 + mean * 5} y="196" textAnchor="middle" fontSize="13" fill={ink}>side √{a * b} = {f2(mean)}</text>
      <text x="300" y={side} textAnchor="middle" fontSize="14" fill={ink}>Same area {a * b}</text>
    </svg>
    <Say>
      <p>a : b = {r(a, b)}. Duplicate ratio a² : b² = {r(a * a, b * b)}. Triplicate a³ : b³ = {r(a ** 3, b ** 3)}. Reciprocal ratio = {r(b, a)}.</p>
      <p>Mean proportional = √(ab) = {f2(mean)}: the square has the same area as the rectangle, so a : √(ab) = √(ab) : b. Third proportional to a and b = b²/a = {f2(b * b / a)}.</p>
    </Say>
  </Box>;
}

/* ---------- Chapter 8: Remainder theorem ---------- */
const polys: {name: string; f: (x: number) => number}[] = [
  {name: 'x³ − 6x² + 11x − 6', f: (x) => x ** 3 - 6 * x * x + 11 * x - 6},
  {name: '2x³ + x² − 13x + 6', f: (x) => 2 * x ** 3 + x * x - 13 * x + 6},
  {name: 'x³ + 3x² − 4', f: (x) => x ** 3 + 3 * x * x - 4},
];
export function RemainderPlot() {
  const [p, setP] = useState(0), [a, setA] = useState(2);
  const f = polys[p].f, v = f(a), {sx, sy, grid} = frame(-4, 4, -20, 20);
  const pts = Array.from({length: 81}, (_, i) => -4 + i / 10).map((x) => [x, f(x)]).filter(([, y]) => Math.abs(y) < 21);
  return <Box title="Divide by (x − a): the remainder is f(a)">
    <Pick labels={polys.map((q) => q.name)} value={p} onChange={setP} />
    <Slide label="a" value={a} min={-4} max={4} step={0.5} onChange={setA} />
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label="Graph of f with the point at x = a">{grid}
      <polyline points={pts.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} fill="none" stroke={blue} strokeWidth="3" />
      <line x1={sx(a)} x2={sx(a)} y1={sy(0)} y2={sy(Math.max(-20, Math.min(20, v)))} stroke={orange} strokeWidth="3" strokeDasharray="6 4" />
      <circle cx={sx(a)} cy={sy(Math.max(-20, Math.min(20, v)))} r="7" fill={v === 0 ? green : orange} stroke={ink} />
    </svg>
    <Say><p>f({f2(a)}) = <strong>{f2(v)}</strong>. So the remainder on dividing by (x {a < 0 ? '+' : '−'} {Math.abs(a)}) is {f2(v)}.</p>
      <p>{v === 0 ? `f(${f2(a)}) = 0, so (x ${a < 0 ? '+' : '−'} ${Math.abs(a)}) is a factor: the curve crosses the x-axis here.` : 'Move a until the dot sits on the x-axis: there the remainder is 0 and you have found a factor.'}</p></Say>
  </Box>;
}

/* ---------- Chapter 9: Matrix multiplication ---------- */
export function MatrixMultiply() {
  const [A, setA] = useState([2, 3, -1, 4]), [B, setB] = useState([1, -2, 0, 3]), [cell, setCell] = useState(1);
  const i = cell >> 1, j = cell & 1, C = [0, 1, 2, 3].map((k) => A[(k >> 1) * 2] * B[k & 1] + A[(k >> 1) * 2 + 1] * B[2 + (k & 1)]);
  const step = (m: number[], set: (v: number[]) => void, k: number, d: number) => set(m.map((x, q) => q === k ? Math.max(-9, Math.min(9, x + d)) : x));
  const grid = (m: number[], set: ((v: number[]) => void) | null, hl: (k: number) => boolean, label: string) => <div style={{display: 'inline-block', margin: '0 10px', textAlign: 'center'}}><div style={{fontWeight: 700}}>{label}</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 64px)', gap: 4, borderLeft: `3px solid ${ink}`, borderRight: `3px solid ${ink}`, padding: '4px 6px'}}>
      {m.map((x, k) => <div key={k} style={{background: hl(k) ? orange : '#f1f5f9', borderRadius: 8, padding: 4, fontWeight: 700}}>{set && <button type="button" onClick={() => step(m, set, k, -1)} aria-label="decrease">−</button>} {String(x).replace('-', '−')} {set && <button type="button" onClick={() => step(m, set, k, 1)} aria-label="increase">+</button>}</div>)}
    </div></div>;
  return <Box title="Row × column">
    <p>Click a cell of AB to see which row and column make it.</p>
    <div style={{overflowX: 'auto', whiteSpace: 'nowrap'}}>{grid(A, setA, (k) => (k >> 1) === i, 'A')}×{grid(B, setB, (k) => (k & 1) === j, 'B')}=
      <div style={{display: 'inline-block', margin: '0 10px', textAlign: 'center'}}><div style={{fontWeight: 700}}>AB</div><div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 56px)', gap: 4}}>{C.map((x, k) => <button type="button" key={k} onClick={() => setCell(k)} style={{background: k === cell ? orange : '#f1f5f9', border: 0, borderRadius: 8, padding: 8, fontWeight: 800}}>{String(x).replace('-', '−')}</button>)}</div></div></div>
    <Say><p>Row {i + 1} of A × column {j + 1} of B: ({A[i * 2]})({B[j]}) + ({A[i * 2 + 1]})({B[2 + j]}) = <strong>{C[cell]}</strong>.</p>
      <p>Now BA: {[0, 1, 2, 3].map((k) => B[(k >> 1) * 2] * A[k & 1] + B[(k >> 1) * 2 + 1] * A[2 + (k & 1)]).join(', ')}. {[0, 1, 2, 3].every((k) => B[(k >> 1) * 2] * A[k & 1] + B[(k >> 1) * 2 + 1] * A[2 + (k & 1)] === C[k]) ? 'Here AB = BA, which is unusual.' : 'AB ≠ BA: the order matters.'}</p></Say>
  </Box>;
}

/* ---------- Chapters 10 and 11: AP and GP ---------- */
export function ProgressionBars({geometric = false}: {geometric?: boolean}) {
  const [a, setA] = useState(geometric ? 2 : 3), [d, setD] = useState(geometric ? 2 : 4), [n, setN] = useState(8);
  const t = Array.from({length: n}, (_, k) => geometric ? a * d ** k : a + k * d), S = t.reduce((s, x) => s + x, 0), M = Math.max(...t.map(Math.abs), 1), bw = 520 / n;
  return <Box title={geometric ? 'Watch a GP grow' : 'Terms and sum of an AP'}>
    <Slide label="First term a" value={a} min={geometric ? 1 : -10} max={10} onChange={setA} />
    <Slide label={geometric ? 'Common ratio r' : 'Common difference d'} value={d} min={geometric ? -3 : -6} max={geometric ? 3 : 6} step={geometric ? 0.5 : 1} onChange={setD} />
    <Slide label="Number of terms n" value={n} min={2} max={geometric ? 10 : 20} onChange={setN} />
    <svg className="explore-canvas" viewBox="0 0 600 240" role="img" aria-label="Bar chart of the terms">
      <line x1="30" x2="580" y1="120" y2="120" stroke={ink} />
      {t.map((x, k) => { const hh = 100 * Math.abs(x) / M; return <g key={k}><rect x={40 + k * bw} y={x >= 0 ? 120 - hh : 120} width={bw - 3} height={hh} fill={k === n - 1 ? orange : sky} stroke={blue} strokeWidth="0.8" />{n <= 12 && <text x={40 + k * bw + bw / 2} y={x >= 0 ? 114 - hh : 136 + hh} textAnchor="middle" fontSize="11" fill={ink}>{f2(x)}</text>}</g>; })}
    </svg>
    <Say>{geometric ? <>
      <p>tₙ = a·rⁿ⁻¹ = {a} × {f2(d)}^{n - 1} = <strong>{f2(t[n - 1])}</strong>. Each bar is {f2(d)} times the one before.</p>
      <p>Sₙ = {d === 1 ? `n·a = ${f2(S)}` : `a(rⁿ − 1)/(r − 1) = ${f2(S)}`}. {Math.abs(d) < 1 ? 'With |r| < 1 the bars shrink.' : d < 0 ? 'A negative r makes the signs alternate.' : ''}</p></> : <>
      <p>tₙ = a + (n − 1)d = {a} + {n - 1}×{d} = <strong>{t[n - 1]}</strong>.</p>
      <p>Pair the first and last terms: {t[0]} + {t[n - 1]} = {t[0] + t[n - 1]}, and every pair gives the same total. So Sₙ = n/2 × (a + l) = {n}/2 × {t[0] + t[n - 1]} = <strong>{f2(S)}</strong>.</p></>}</Say>
  </Box>;
}
export const GpBars = () => <ProgressionBars geometric />;

/* ---------- Chapter 12: Reflection ---------- */
export function ReflectPoint() {
  const [x, setX] = useState(3), [y, setY] = useState(2), [m, setM] = useState(0), [k, setK] = useState(1);
  const img = [[x, -y], [-x, y], [-x, -y], [2 * k - x, y], [x, 2 * k - y]][m], names = ['x-axis', 'y-axis', 'origin', `x = ${k}`, `y = ${k}`];
  const {sx, sy, grid} = frame(-7, 7, -7, 7, 600, 420);
  const inv = img[0] === x && img[1] === y;
  return <Box title="Reflect a point">
    <Slide label="x" value={x} min={-6} max={6} onChange={setX} /><Slide label="y" value={y} min={-6} max={6} onChange={setY} />
    <Pick labels={names.map((n) => 'Mirror: ' + n)} value={m} onChange={setM} />
    {m >= 3 && <Slide label="k" value={k} min={-3} max={3} onChange={setK} />}
    <svg className="explore-canvas" viewBox="0 0 600 420" role="img" aria-label="Point and its image">{grid}
      {m === 3 && <line x1={sx(k)} x2={sx(k)} y1={sy(-7)} y2={sy(7)} stroke={red} strokeWidth="3" strokeDasharray="8 5" />}
      {m === 4 && <line y1={sy(k)} y2={sy(k)} x1={sx(-7)} x2={sx(7)} stroke={red} strokeWidth="3" strokeDasharray="8 5" />}
      {m === 0 && <line y1={sy(0)} y2={sy(0)} x1={sx(-7)} x2={sx(7)} stroke={red} strokeWidth="4" />}
      {m === 1 && <line x1={sx(0)} x2={sx(0)} y1={sy(-7)} y2={sy(7)} stroke={red} strokeWidth="4" />}
      {Math.abs(img[0]) <= 7 && Math.abs(img[1]) <= 7 && <><line x1={sx(x)} y1={sy(y)} x2={sx(img[0])} y2={sy(img[1])} stroke={grey} strokeWidth="2" strokeDasharray="5 4" />
        <circle cx={sx(img[0])} cy={sy(img[1])} r="8" fill={orange} stroke={ink} /><text x={sx(img[0]) + 10} y={sy(img[1]) - 10} fontSize="14" fill={ink}>P′({img[0]}, {img[1]})</text></>}
      <circle cx={sx(x)} cy={sy(y)} r="8" fill={blue} /><text x={sx(x) + 10} y={sy(y) - 10} fontSize="14" fill={ink}>P({x}, {y})</text>
    </svg>
    <Say><p>Rule for the {names[m]}: {['(x, y) → (x, −y)', '(x, y) → (−x, y)', '(x, y) → (−x, −y)', `(x, y) → (2×${k} − x, y)`, `(x, y) → (x, 2×${k} − y)`][m]}. Image: ({img[0]}, {img[1]}).</p>
      <p>{inv ? 'P does not move: it is an invariant point, because it lies on the mirror.' : 'The mirror is the perpendicular bisector of PP′: it cuts PP′ at its mid-point at a right angle.'}</p></Say>
  </Box>;
}

/* ---------- Chapter 13: Section formula ---------- */
export function SectionPoint() {
  const [m1, setM1] = useState(2), [m2, setM2] = useState(3), A = [-4, 6], B = [6, -4];
  const P = [(m1 * B[0] + m2 * A[0]) / (m1 + m2), (m1 * B[1] + m2 * A[1]) / (m1 + m2)], {sx, sy, grid} = frame(-6, 8, -6, 8, 600, 400);
  return <Box title="Divide AB in the ratio m₁ : m₂">
    <Slide label="m₁" value={m1} min={1} max={9} onChange={setM1} /><Slide label="m₂" value={m2} min={1} max={9} onChange={setM2} />
    <svg className="explore-canvas" viewBox="0 0 600 400" role="img" aria-label="Point dividing a segment">{grid}
      <line x1={sx(A[0])} y1={sy(A[1])} x2={sx(B[0])} y2={sy(B[1])} stroke={blue} strokeWidth="3" />
      {Array.from({length: m1 + m2 + 1}, (_, q) => <circle key={q} cx={sx(A[0] + (B[0] - A[0]) * q / (m1 + m2))} cy={sy(A[1] + (B[1] - A[1]) * q / (m1 + m2))} r="3" fill={ink} />)}
      <circle cx={sx(P[0])} cy={sy(P[1])} r="8" fill={orange} stroke={ink} />
      <text x={sx(A[0]) - 8} y={sy(A[1]) - 10} fontSize="14" fill={ink}>A(−4, 6)</text><text x={sx(B[0]) + 8} y={sy(B[1]) + 4} fontSize="14" fill={ink}>B(6, −4)</text><text x={sx(P[0]) + 12} y={sy(P[1]) - 8} fontSize="14" fill={ink}>P({f2(P[0])}, {f2(P[1])})</text>
    </svg>
    <Say><p>AB is cut into {m1 + m2} equal parts; P is {m1} parts from A and {m2} parts from B.</p>
      <p>x = (m₁x₂ + m₂x₁)/(m₁ + m₂) = ({m1}×6 + {m2}×(−4))/{m1 + m2} = {f2(P[0])}; y = ({m1}×(−4) + {m2}×6)/{m1 + m2} = {f2(P[1])}. {m1 === m2 ? 'Equal parts: P is the mid-point.' : ''}</p></Say>
  </Box>;
}

/* ---------- Chapter 14: Lines ---------- */
export function SlopeLines() {
  const [m, setM] = useState(1), [c, setC] = useState(1), [px, setPx] = useState(2), [py, setPy] = useState(-3);
  const {sx, sy, grid} = frame(-8, 8, -8, 8, 600, 400), line = (s: number, x0: number, y0: number) => [[-8, y0 + s * (-8 - x0)], [8, y0 + s * (8 - x0)]];
  const L = line(m, 0, c), P = line(m, px, py), Q = m === 0 ? null : line(-1 / m, px, py);
  const seg = (l: number[][], col: string, dash?: boolean) => <line x1={sx(l[0][0])} y1={sy(l[0][1])} x2={sx(l[1][0])} y2={sy(l[1][1])} stroke={col} strokeWidth="3" strokeDasharray={dash ? '7 5' : undefined} />;
  return <Box title="Slope, parallel and perpendicular lines">
    <Slide label="Slope m" value={m} min={-3} max={3} step={0.5} onChange={setM} /><Slide label="y-intercept c" value={c} min={-6} max={6} onChange={setC} />
    <Slide label="Point x₁" value={px} min={-6} max={6} onChange={setPx} /><Slide label="Point y₁" value={py} min={-6} max={6} onChange={setPy} />
    <svg className="explore-canvas" viewBox="0 0 600 400" role="img" aria-label="A line with parallel and perpendicular lines through a point">
      <defs><clipPath id="icse10-clip"><rect x="30" y="30" width="540" height="340" /></clipPath></defs>{grid}
      <g clipPath="url(#icse10-clip)">{seg(L, blue)}{seg(P, green, true)}{Q && seg(Q, red, true)}{m === 0 && <line x1={sx(px)} x2={sx(px)} y1={sy(-8)} y2={sy(8)} stroke={red} strokeWidth="3" strokeDasharray="7 5" />}</g>
      <circle cx={sx(px)} cy={sy(py)} r="7" fill={orange} stroke={ink} />
    </svg>
    <Say><p>Blue: y = {f2(m)}x {c < 0 ? '−' : '+'} {Math.abs(c)}; inclination θ with tan θ = {f2(m)}, θ = {f2((Math.atan(m) / deg + 180) % 180)}°.</p>
      <p>Green (parallel, same slope {f2(m)}): y − ({py}) = {f2(m)}(x − ({px})). Red (perpendicular): {m === 0 ? `x = ${px}` : `slope ${f2(-1 / m)}, because ${f2(m)} × ${f2(-1 / m)} = −1`}.</p></Say>
  </Box>;
}

/* ---------- Chapter 15: Similarity ---------- */
export function SimilarScale() {
  const [k, setK] = useState(1.5), [t, setT] = useState(0.4), A = [80, 40], B = [20, 180], C = [200, 180];
  const big = (p: number[]) => [300 + (p[0] - 20) * k * 0.55, 190 - (190 - p[1]) * k * 0.55];
  const D = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], E = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t];
  const tri = (ps: number[][], fill: string) => <polygon points={ps.map((p) => p.join(',')).join(' ')} fill={fill} stroke={ink} strokeWidth="2" />;
  return <Box title="Scale factor, areas and DE ∥ BC">
    <Slide label="Scale factor k" value={k} min={0.5} max={2} step={0.1} onChange={setK} />
    <Slide label="AD : AB" value={t} min={0.1} max={0.9} step={0.05} onChange={setT} show={f2(t)} />
    <svg className="explore-canvas" viewBox="0 0 600 220" role="img" aria-label="Similar triangles">
      {tri([A, B, C], sky)}{tri([A, D, E], orange)}<line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke={red} strokeWidth="3" />
      <text x={A[0]} y={A[1] - 8} textAnchor="middle" fontSize="13">A</text><text x={D[0] - 12} y={D[1]} fontSize="13">D</text><text x={E[0] + 6} y={E[1]} fontSize="13">E</text><text x={B[0] - 4} y={B[1] + 16} fontSize="13">B</text><text x={C[0]} y={C[1] + 16} fontSize="13">C</text>
      {tri([A, B, C].map(big), '#c3aef5')}<text x="440" y="212" textAnchor="middle" fontSize="13" fill={purple}>sides × {f2(k)}</text>
    </svg>
    <Say><p>Purple triangle: every side is {f2(k)} times; the angles do not change. Area becomes {f2(k)}² = <strong>{f2(k * k)}</strong> times. A model would change volume by {f2(k)}³ = {f2(k ** 3)}.</p>
      <p>DE ∥ BC: △ADE ∼ △ABC with ratio {f2(t)}. DE = {f2(t)} × BC, and area of △ADE = {f2(t)}² = {f2(t * t)} of △ABC. AD : DB = AE : EC = {f2(t)} : {f2(1 - t)}.</p></Say>
  </Box>;
}

/* ---------- Chapter 16: Loci ---------- */
export function LocusMove() {
  const [mode, setMode] = useState(0), [s, setS] = useState(0.4);
  const A = [180, 200], B = [420, 200], M = [300, 200], P = mode === 0 ? [300, 200 - 180 * (s - 0.5) * 2 + 0.001] : [140 + 400 * s * Math.cos(25 * deg), 260 - 400 * s * Math.sin(25 * deg)];
  const V = [140, 260], d = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]) / 40;
  const u = [Math.cos(50 * deg), -Math.sin(50 * deg)], proj = (P[0] - V[0]) * u[0] + (P[1] - V[1]) * u[1], foot = [V[0] + proj * u[0], V[1] + proj * u[1]];
  return <Box title="Move P along the locus">
    <Pick labels={['Equidistant from A and B', 'Equidistant from two lines']} value={mode} onChange={setMode} />
    <Slide label="Position of P" value={s} min={0} max={1} step={0.02} onChange={setS} show={f2(s)} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label="Locus picture">
      {mode === 0 ? <>
        <line x1="300" x2="300" y1="10" y2="290" stroke={red} strokeWidth="3" strokeDasharray="8 5" />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={ink} strokeWidth="2" /><circle cx={M[0]} cy={M[1]} r="4" fill={ink} />
        <line x1={P[0]} y1={P[1]} x2={A[0]} y2={A[1]} stroke={blue} strokeWidth="3" /><line x1={P[0]} y1={P[1]} x2={B[0]} y2={B[1]} stroke={green} strokeWidth="3" />
        <text x={A[0] - 14} y={A[1] + 5} fontSize="15">A</text><text x={B[0] + 6} y={B[1] + 5} fontSize="15">B</text></> : <>
        <line x1={V[0]} y1={V[1]} x2="580" y2={V[1]} stroke={ink} strokeWidth="2" /><line x1={V[0]} y1={V[1]} x2={V[0] + 480 * Math.cos(50 * deg)} y2={V[1] - 480 * Math.sin(50 * deg)} stroke={ink} strokeWidth="2" />
        <line x1={V[0]} y1={V[1]} x2={V[0] + 520 * Math.cos(25 * deg)} y2={V[1] - 520 * Math.sin(25 * deg)} stroke={red} strokeWidth="3" strokeDasharray="8 5" />
        <line x1={P[0]} y1={P[1]} x2={P[0]} y2={V[1]} stroke={blue} strokeWidth="3" />
        <line x1={P[0]} y1={P[1]} x2={foot[0]} y2={foot[1]} stroke={green} strokeWidth="3" /></>}
      <circle cx={P[0]} cy={P[1]} r="8" fill={orange} stroke={ink} /><text x={P[0] + 10} y={P[1] - 8} fontSize="15">P</text>
    </svg>
    <Say>{mode === 0 ? <p>PA = {f2(d(P, A))} units and PB = {f2(d(P, B))} units: always equal. The red line, the perpendicular bisector of AB, is the locus.</p>
      : <p>The blue and green perpendiculars from P to the two arms are always equal ({f2(Math.hypot(P[0] - V[0], P[1] - V[1]) * Math.sin(25 * deg) / 40)} units). The red angle bisector is the locus.</p>}</Say>
  </Box>;
}

/* ---------- Chapter 17: Circle angles ---------- */
export function CircleAngles() {
  const [c, setC] = useState(100), [arc, setArc] = useState(110), O = [300, 170], R = 130;
  const pt = (a: number) => [O[0] + R * Math.cos(a * deg), O[1] - R * Math.sin(a * deg)];
  const a1 = 270 - arc / 2, a2 = 270 + arc / 2, A = pt(a1), B = pt(a2), Cp = pt(c);
  const ang = (v: number[], p: number[], q: number[]) => { const u = [p[0] - v[0], p[1] - v[1]], w = [q[0] - v[0], q[1] - v[1]]; return Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) / deg; };
  const onMinor = c > a1 && c < a2, acb = ang(Cp, A, B);
  return <Box title="Angle at the centre and angles in the same segment">
    <Slide label="Arc AB at the centre" value={arc} min={40} max={170} step={5} onChange={setArc} show={arc + '°'} />
    <Slide label="Move C round the circle" value={c} min={0} max={359} onChange={setC} show={c + '°'} />
    <svg className="explore-canvas" viewBox="0 0 600 330" role="img" aria-label="Circle with angles">
      <circle cx={O[0]} cy={O[1]} r={R} fill="#fbfcfe" stroke={ink} strokeWidth="2" />
      <polyline points={`${A.join(',')} ${O.join(',')} ${B.join(',')}`} fill="none" stroke={red} strokeWidth="3" />
      <polyline points={`${A.join(',')} ${Cp.join(',')} ${B.join(',')}`} fill="none" stroke={blue} strokeWidth="3" />
      {[[A, 'A'], [B, 'B'], [Cp, 'C'], [O, 'O']].map(([p, n]) => <g key={n as string}><circle cx={(p as number[])[0]} cy={(p as number[])[1]} r="5" fill={ink} /><text x={(p as number[])[0] + ((p as number[])[0] >= O[0] ? 10 : -20)} y={(p as number[])[1] + ((p as number[])[1] >= O[1] ? 18 : -8)} fontSize="15" fill={ink}>{n as string}</text></g>)}
    </svg>
    <Say><p>∠AOB = {arc}° (red). ∠ACB = <strong>{f2(acb)}°</strong> (blue).</p>
      <p>{onMinor ? `C is on the minor arc, so ∠ACB = 180° − ${arc / 2}° = ${180 - arc / 2}°. A, C and a point on the major arc make a cyclic quadrilateral: opposite angles add up to 180°.` : `C is on the major arc: ∠ACB = ½∠AOB = ${arc / 2}° wherever C is. That is why angles in the same segment are equal.`} {arc === 180 ? 'AB is a diameter: the angle in a semicircle is 90°.' : ''}</p></Say>
  </Box>;
}

/* ---------- Chapter 18: Tangents and chords ---------- */
export function TangentLength() {
  const [mode, setMode] = useState(0), [d, setD] = useState(13), [rot, setRot] = useState(30), r = 5;
  const O = [200, 170], sc = 12, t = Math.sqrt(Math.max(d * d - r * r, 0)), half = Math.asin(r / d) / deg;
  const P = [O[0] + d * sc, O[1]], tp = (s: number) => [O[0] + r * sc * Math.cos(s * (90 - half) * deg), O[1] - s * r * sc * Math.sin((90 - half) * deg)];
  const Q = [O[0] + 2 * sc, O[1] - 1 * sc], dir = [Math.cos(rot * deg), Math.sin(rot * deg)], b = 2 * (dir[0] * (Q[0] - O[0]) / sc + dir[1] * (O[1] - Q[1]) / sc), cc = ((Q[0] - O[0]) / sc) ** 2 + ((O[1] - Q[1]) / sc) ** 2 - r * r;
  const t1 = (-b - Math.sqrt(b * b - 4 * cc)) / 2, t2 = (-b + Math.sqrt(b * b - 4 * cc)) / 2, E1 = [Q[0] + t1 * sc * dir[0], Q[1] - t1 * sc * dir[1]], E2 = [Q[0] + t2 * sc * dir[0], Q[1] - t2 * sc * dir[1]];
  return <Box title={mode === 0 ? 'Tangents from an external point' : 'Intersecting chords: PA × PB stays the same'}>
    <Pick labels={['Tangents', 'Chords through a point']} value={mode} onChange={setMode} />
    {mode === 0 ? <Slide label="OP (radius 5)" value={d} min={6} max={30} step={0.5} onChange={setD} /> : <Slide label="Turn the chord" value={rot} min={0} max={179} onChange={setRot} show={rot + '°'} />}
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label="Circle with tangents or chords">
      <circle cx={O[0]} cy={O[1]} r={r * sc} fill="#fbfcfe" stroke={ink} strokeWidth="2" /><circle cx={O[0]} cy={O[1]} r="4" fill={ink} /><text x={O[0] - 18} y={O[1] + 4} fontSize="14">O</text>
      {mode === 0 ? <>{P[0] < 600 && <>{[1, -1].map((s) => { const T = tp(s); return <g key={s}><line x1={P[0]} y1={P[1]} x2={T[0]} y2={T[1]} stroke={blue} strokeWidth="3" /><line x1={O[0]} y1={O[1]} x2={T[0]} y2={T[1]} stroke={red} strokeWidth="2" /><circle cx={T[0]} cy={T[1]} r="5" fill={orange} /></g>; })}
        <line x1={O[0]} y1={O[1]} x2={P[0]} y2={P[1]} stroke={grey} strokeDasharray="5 4" /><circle cx={P[0]} cy={P[1]} r="6" fill={ink} /><text x={P[0] + 8} y={P[1] + 5} fontSize="14">P</text></>}</> : <>
        <line x1={E1[0]} y1={E1[1]} x2={E2[0]} y2={E2[1]} stroke={blue} strokeWidth="3" /><circle cx={Q[0]} cy={Q[1]} r="6" fill={orange} stroke={ink} /><text x={Q[0] + 8} y={Q[1] - 8} fontSize="14">P</text>
        <circle cx={E1[0]} cy={E1[1]} r="5" fill={ink} /><circle cx={E2[0]} cy={E2[1]} r="5" fill={ink} /><text x={E1[0] - 16} y={E1[1]} fontSize="14">A</text><text x={E2[0] + 6} y={E2[1]} fontSize="14">B</text></>}
    </svg>
    <Say>{mode === 0 ? <><p>OT ⊥ PT, so PT² = OP² − r² = {d * d} − 25 = {f2(d * d - 25)}; PT = <strong>{f2(t)}</strong>. Both tangents have this length.</p><p>∠APB = {f2(2 * half)}° and ∠AOB = {f2(180 - 2 * half)}°: they add up to 180°.</p></>
      : <p>PA = {f2(-t1)}, PB = {f2(t2)}, PA × PB = <strong>{f2(-t1 * t2)}</strong>. Turn the chord: the product never changes (it equals r² − OP² = 25 − 5 = 20).</p>}</Say>
  </Box>;
}

/* ---------- Chapter 19: Construction steps ---------- */
export function TangentConstruction() {
  const [s, setS] = useState(0), O = [180, 170], R = 70, P = [460, 170], M = [(O[0] + P[0]) / 2, O[1]], h = Math.asin(R / (P[0] - O[0])) / deg;
  const T1 = [O[0] + R * Math.cos((90 - h) * deg), O[1] - R * Math.sin((90 - h) * deg)], T2 = [T1[0], 2 * O[1] - T1[1]];
  const steps = ['Draw the circle with centre O and mark the point P outside it.', 'Join OP.', 'Bisect OP: draw arcs from O and P; the line through their crossings meets OP at M.', 'With centre M and radius MO, draw a circle. It cuts the first circle at A and B.', 'Join PA and PB. These are the tangents: ∠OAP = 90° because it is an angle in a semicircle.'];
  return <Box title="Construct the tangents step by step">
    <div className="explore-buttons"><button type="button" onClick={() => setS(Math.max(0, s - 1))}>◀ Back</button><button type="button" onClick={() => setS(Math.min(4, s + 1))}>Next step ▶</button></div>
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label="Construction of tangents">
      <circle cx={O[0]} cy={O[1]} r={R} fill="none" stroke={ink} strokeWidth="2" /><circle cx={O[0]} cy={O[1]} r="4" fill={ink} /><circle cx={P[0]} cy={P[1]} r="5" fill={ink} />
      <text x={O[0] - 18} y={O[1] + 5} fontSize="14">O</text><text x={P[0] + 8} y={P[1] + 5} fontSize="14">P</text>
      {s >= 1 && <line x1={O[0]} y1={O[1]} x2={P[0]} y2={P[1]} stroke={ink} strokeWidth="2" />}
      {s >= 2 && <><path d={`M${M[0] - 30} ${O[1] - 110}Q${M[0]} ${O[1] - 125} ${M[0] + 30} ${O[1] - 110}M${M[0] - 30} ${O[1] + 110}Q${M[0]} ${O[1] + 125} ${M[0] + 30} ${O[1] + 110}`} stroke={grey} fill="none" strokeWidth="2" /><line x1={M[0]} x2={M[0]} y1={O[1] - 120} y2={O[1] + 120} stroke={grey} strokeDasharray="5 4" /><circle cx={M[0]} cy={M[1]} r="4" fill={red} /><text x={M[0] + 6} y={M[1] + 18} fontSize="14">M</text></>}
      {s >= 3 && <><circle cx={M[0]} cy={M[1]} r={M[0] - O[0]} fill="none" stroke={red} strokeWidth="2" strokeDasharray="6 4" /><circle cx={T1[0]} cy={T1[1]} r="5" fill={orange} /><circle cx={T2[0]} cy={T2[1]} r="5" fill={orange} /><text x={T1[0] - 6} y={T1[1] - 10} fontSize="14">A</text><text x={T2[0] - 6} y={T2[1] + 20} fontSize="14">B</text></>}
      {s >= 4 && <><line x1={P[0]} y1={P[1]} x2={T1[0]} y2={T1[1]} stroke={blue} strokeWidth="3" /><line x1={P[0]} y1={P[1]} x2={T2[0]} y2={T2[1]} stroke={blue} strokeWidth="3" /><line x1={O[0]} y1={O[1]} x2={T1[0]} y2={T1[1]} stroke={green} strokeWidth="2" /></>}
    </svg>
    <Say><p><strong>Step {s + 1} of 5.</strong> {steps[s]}</p></Say>
  </Box>;
}

/* ---------- Chapter 20: Solids ---------- */
export function SolidsCompare() {
  const [r, setR] = useState(3), [h, setH] = useState(6);
  const cyl = Math.PI * r * r * h, cone = cyl / 3, sph = 4 / 3 * Math.PI * r ** 3, l = Math.hypot(r, h), M = Math.max(cyl, sph);
  const bar = (v: number, y: number, name: string, col: string) => <g><rect x="150" y={y} width={420 * v / M} height="26" fill={col} stroke={ink} /><text x="140" y={y + 18} textAnchor="end" fontSize="13">{name}</text><text x={156 + 420 * v / M} y={y + 18} fontSize="12">{f2(v)}</text></g>;
  return <Box title="Cylinder, cone and sphere with the same radius">
    <Slide label="Radius r" value={r} min={1} max={10} onChange={setR} /><Slide label="Height h (cylinder and cone)" value={h} min={1} max={20} onChange={setH} />
    <svg className="explore-canvas" viewBox="0 0 600 140" role="img" aria-label="Volumes compared">{bar(cyl, 10, 'Cylinder πr²h', sky)}{bar(cone, 50, 'Cone ⅓πr²h', orange)}{bar(sph, 90, 'Sphere ⁴⁄₃πr³', '#8fdc9a')}</svg>
    <Say><p>A cone holds exactly one-third of the cylinder with the same base and height: {f2(cone)} × 3 = {f2(cyl)}.</p>
      <p>Cone slant height l = √(r² + h²) = {f2(l)}; curved surfaces: cylinder 2πrh = {f2(2 * Math.PI * r * h)}, cone πrl = {f2(Math.PI * r * l)}, sphere 4πr² = {f2(4 * Math.PI * r * r)}.</p>
      <p>{h === 2 * r ? 'Now h = 2r: cone : sphere : cylinder = 1 : 2 : 3.' : 'Try h = 2r: the volumes of cone, sphere and cylinder come out in the ratio 1 : 2 : 3.'}</p></Say>
  </Box>;
}

/* ---------- Chapter 21: Trigonometric ratios ---------- */
export function TrigTriangle() {
  const [t, setT] = useState(30), O = [120, 290], R = 230, P = [O[0] + R * Math.cos(t * deg), O[1] - R * Math.sin(t * deg)];
  const s = Math.sin(t * deg), c = Math.cos(t * deg);
  return <Box title="sin, cos and tan on a unit hypotenuse">
    <Slide label="Angle θ" value={t} min={1} max={89} onChange={setT} show={t + '°'} />
    <svg className="explore-canvas" viewBox="0 0 600 320" role="img" aria-label="Right triangle with hypotenuse 1">
      <path d={`M${O[0] + R} ${O[1]}A${R} ${R} 0 0 0 ${O[0]} ${O[1] - R}`} fill="none" stroke={grey} strokeDasharray="5 4" />
      <polygon points={`${O.join(',')} ${P[0]},${O[1]} ${P.join(',')}`} fill="#eef6fd" stroke={ink} strokeWidth="2" />
      <line x1={P[0]} y1={P[1]} x2={P[0]} y2={O[1]} stroke={red} strokeWidth="4" /><line x1={O[0]} y1={O[1]} x2={P[0]} y2={O[1]} stroke={blue} strokeWidth="4" />
      <text x={P[0] + 8} y={(P[1] + O[1]) / 2} fontSize="14" fill={red}>sin θ = {f2(s)}</text><text x={(O[0] + P[0]) / 2} y={O[1] + 22} textAnchor="middle" fontSize="14" fill={blue}>cos θ = {f2(c)}</text>
      <text x={(O[0] + P[0]) / 2 - 30} y={(O[1] + P[1]) / 2 - 10} fontSize="14">1</text><text x={O[0] + 34} y={O[1] - 8} fontSize="14">θ</text>
    </svg>
    <Say><p>Hypotenuse 1: the opposite side is sin θ = {f2(s)} and the adjacent side is cos θ = {f2(c)}; tan θ = sin θ ÷ cos θ = {f2(s / c)}.</p>
      <p>Pythagoras: sin²θ + cos²θ = {f2(s * s)} + {f2(c * c)} = <strong>1</strong>. Divide by cos²θ: 1 + tan²θ = sec²θ = {f2(1 / (c * c))}. Divide by sin²θ: 1 + cot²θ = cosec²θ = {f2(1 / (s * s))}.</p>
      <p>The other acute angle is {90 - t}°: sin {90 - t}° = cos {t}° = {f2(c)}.</p></Say>
  </Box>;
}

/* ---------- Chapter 22: Heights and distances ---------- */
export function HeightsSim() {
  const [h, setH] = useState(40), [d1, setD1] = useState(40), [walk, setWalk] = useState(30);
  const g = 290, sc = 2.4, T = [520, g], top = [520, g - h * sc], A = [520 - (d1 + walk) * sc, g], B = [520 - d1 * sc, g];
  const e1 = Math.atan(h / (d1 + walk)) / deg, e2 = Math.atan(h / d1) / deg;
  return <Box title="Walk towards a tower">
    <Slide label="Height of tower" value={h} min={10} max={100} onChange={setH} show={h + ' m'} /><Slide label="Nearer distance BT" value={d1} min={5} max={80} onChange={setD1} show={d1 + ' m'} /><Slide label="Distance walked AB" value={walk} min={5} max={80} onChange={setWalk} show={walk + ' m'} />
    <svg className="explore-canvas" viewBox="0 0 600 310" role="img" aria-label="Tower and two observers">
      <line x1="10" x2="590" y1={g} y2={g} stroke={ink} strokeWidth="2" /><rect x={T[0]} y={top[1]} width="16" height={h * sc} fill={sky} stroke={blue} />
      {A[0] > 10 && <><line x1={A[0]} y1={g} x2={top[0]} y2={top[1]} stroke={orange} strokeWidth="3" /><circle cx={A[0]} cy={g} r="5" fill={ink} /><text x={A[0]} y={g + 18} textAnchor="middle" fontSize="13">A {f2(e1)}°</text></>}
      <line x1={B[0]} y1={g} x2={top[0]} y2={top[1]} stroke={green} strokeWidth="3" /><circle cx={B[0]} cy={g} r="5" fill={ink} /><text x={B[0]} y={g + 18} textAnchor="middle" fontSize="13">B {f2(e2)}°</text>
      <text x={T[0] + 22} y={(g + top[1]) / 2} fontSize="13">h = {h} m</text>
    </svg>
    <Say><p>tan(elevation) = height ÷ horizontal distance. From B: tan {f2(e2)}° = {h}/{d1} = {f2(h / d1)}. From A: tan {f2(e1)}° = {h}/{d1 + walk} = {f2(h / (d1 + walk))}.</p>
      <p>Walking nearer makes the angle of elevation bigger. The angle of depression from the top to B equals the angle of elevation of the top from B ({f2(e2)}°): they are alternate angles.</p>
      <p>Try h ≈ 17.3, BT = 10, AB = 20: the angles become 30° and 60°, the most common board question.</p></Say>
  </Box>;
}

/* ---------- Chapters 23 and 24: Histogram, ogive, mean, median, mode ---------- */
export function HistogramOgive() {
  const [f, setF] = useState([4, 9, 15, 11, 6, 3]), [show, setShow] = useState(0), w = 10, lo = 0;
  const n = f.reduce((a, b) => a + b, 0), cf = f.reduce<number[]>((acc, x) => [...acc, (acc.length ? acc[acc.length - 1] : 0) + x], []), mean = f.reduce((s, x, i) => s + x * (lo + w * i + w / 2), 0) / Math.max(n, 1);
  const mi = cf.findIndex((c) => c >= n / 2), median = lo + w * mi + ((n / 2 - (cf[mi - 1] ?? 0)) / Math.max(f[mi], 1)) * w;
  const mo = f.indexOf(Math.max(...f)), f0 = f[mo - 1] ?? 0, f2v = f[mo + 1] ?? 0, mode = lo + w * mo + (f[mo] - f0) / Math.max(2 * f[mo] - f0 - f2v, 1) * w;
  const X = (x: number) => 50 + x * 8.5, Yh = (y: number) => 280 - y * 12, Yo = (y: number) => 280 - y * 240 / Math.max(n, 1);
  return <Box title="Change the frequencies">
    {f.map((x, i) => <Slide key={i} label={`${lo + w * i}–${lo + w * (i + 1)}`} value={x} min={0} max={20} onChange={(v) => setF(f.map((y, j) => j === i ? v : y))} />)}
    <Pick labels={['Histogram and mode', 'Ogive and median']} value={show} onChange={setShow} />
    <svg className="explore-canvas" viewBox="0 0 600 310" role="img" aria-label="Histogram or ogive">
      <line x1="50" x2="570" y1="280" y2="280" stroke={ink} /><line x1="50" x2="50" y1="20" y2="280" stroke={ink} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <text key={k} x={X(lo + w * k)} y="298" textAnchor="middle" fontSize="12">{lo + w * k}</text>)}
      {show === 0 ? <>{f.map((x, i) => <rect key={i} x={X(lo + w * i)} y={Yh(x)} width={w * 8.5} height={x * 12} fill={i === mo ? orange : sky} stroke={blue} />)}
        <line x1={X(lo + w * mo)} y1={Yh(f[mo])} x2={X(lo + w * mo + w)} y2={Yh(f2v)} stroke={red} strokeWidth="2" /><line x1={X(lo + w * mo + w)} y1={Yh(f[mo])} x2={X(lo + w * mo)} y2={Yh(f0)} stroke={red} strokeWidth="2" />
        <line x1={X(mode)} x2={X(mode)} y1="280" y2={Yh(f[mo])} stroke={red} strokeDasharray="5 4" /></> : <>
        <polyline points={[[lo, 0], ...cf.map((c, i) => [lo + w * (i + 1), c])].map(([x, y]) => `${X(x)},${Yo(y)}`).join(' ')} fill="none" stroke={blue} strokeWidth="3" />
        {cf.map((c, i) => <circle key={i} cx={X(lo + w * (i + 1))} cy={Yo(c)} r="4" fill={ink} />)}
        <line x1="50" x2={X(median)} y1={Yo(n / 2)} y2={Yo(n / 2)} stroke={orange} strokeWidth="2" strokeDasharray="5 4" /><line x1={X(median)} x2={X(median)} y1={Yo(n / 2)} y2="280" stroke={orange} strokeWidth="2" strokeDasharray="5 4" /></>}
    </svg>
    <Say><p>n = {n}. Mean = Σfx ÷ Σf = {f2(mean)} (class marks 5, 15, 25, …).</p>
      <p>{show === 0 ? `Mode: in the tallest bar (${lo + w * mo}–${lo + w * mo + w}), join the corners crosswise; the crossing is above x ≈ ${f2(mode)}.` : `Median: go across from c.f. = n/2 = ${f2(n / 2)} to the ogive, then down: median ≈ ${f2(median)}.`}</p></Say>
  </Box>;
}

/* ---------- Chapter 25: Probability with two dice ---------- */
export function DiceGrid() {
  const [ev, setEv] = useState(0), [k, setK] = useState(7), [rolls, setRolls] = useState<number>(0), [hits, setHits] = useState(0);
  const tests = [(a: number, b: number) => a + b === k, (a: number, b: number) => a === b, (a: number, b: number) => (a * b) % 2 === 1, (a: number, b: number) => a > b];
  const names = [`Sum = ${k}`, 'Doublet', 'Product odd', 'First > second'], fav = [1, 2, 3, 4, 5, 6].flatMap((a) => [1, 2, 3, 4, 5, 6].filter((b) => tests[ev](a, b))).length;
  const roll = (times: number) => { let h = 0; for (let i = 0; i < times; i++) if (tests[ev](1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6))) h++; setRolls(rolls + times); setHits(hits + h); };
  return <Box title="All 36 outcomes of two dice">
    <Pick labels={names} value={ev} onChange={(v) => { setEv(v); setRolls(0); setHits(0); }} />
    {ev === 0 && <Slide label="Sum" value={k} min={2} max={12} onChange={(v) => { setK(v); setRolls(0); setHits(0); }} />}
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label="Grid of two-dice outcomes">
      {[1, 2, 3, 4, 5, 6].map((a) => [1, 2, 3, 4, 5, 6].map((b) => <g key={a + '-' + b}><rect x={90 + (b - 1) * 70} y={20 + (a - 1) * 44} width="64" height="38" rx="6" fill={tests[ev](a, b) ? orange : '#f1f5f9'} stroke={grey} /><text x={122 + (b - 1) * 70} y={44 + (a - 1) * 44} textAnchor="middle" fontSize="13">({a}, {b})</text></g>))}
    </svg>
    <div className="explore-buttons"><button type="button" onClick={() => roll(1)}>Roll once</button><button type="button" onClick={() => roll(100)}>Roll 100 times</button></div>
    <Say><p>{names[ev]}: {fav} favourable outcomes out of 36, so P = {fav}/36 = {f2(fav / 36)}.</p>
      {rolls > 0 && <p>Your rolls: {hits} of {rolls} = {f2(hits / rolls)}. With many rolls this gets close to {f2(fav / 36)}.</p>}</Say>
  </Box>;
}
