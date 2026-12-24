'use client';
import {useState, type ReactNode} from 'react';

/* ICSE Grade 8 simulations. Each one sits inside the notes session that teaches its idea. */
const ink = '#011e47', red = '#c2432b', blue = '#1f6fae', sky = '#8fd0f7', orange = '#ffc46b', green = '#2b8a45', lime = '#8fdc9a', coral = '#ff9b85', yellow = '#ffe27a', grey = '#cbd5e1', purple = '#6a45c4', lilac = '#c3aef5';
function Box({title, children}: {title: string; children: ReactNode}) { return <section className="explore-box" aria-label={title}><h3>{title}</h3>{children}</section>; }
function Slide({label, value, min, max, step = 1, onChange, show}: {label: string; value: number; min: number; max: number; step?: number; onChange: (n: number) => void; show?: string}) {
  return <label className="explore-slider">{label}: <strong>{show ?? value}</strong><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} /></label>;
}
function Pick({labels, value, onChange}: {labels: string[]; value: number; onChange: (n: number) => void}) {
  return <div className="explore-buttons">{labels.map((l, i) => <button type="button" key={l} aria-pressed={value === i} onClick={() => onChange(i)}>{l}</button>)}</div>;
}
function Say({children}: {children: ReactNode}) { return <div className="explore-why" aria-live="polite">{children}</div>; }
const f2 = (n: number) => String(Math.round(n * 100) / 100).replace('-', '−');
const rs = (n: number) => '₹' + n.toLocaleString('en-IN', {minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2, maximumFractionDigits: 2});
function frame(x0: number, x1: number, y0: number, y1: number, w = 600, h = 340, pad = 30) {
  const sx = (x: number) => pad + (x - x0) / (x1 - x0) * (w - 2 * pad), sy = (y: number) => h - pad - (y - y0) / (y1 - y0) * (h - 2 * pad);
  const grid: ReactNode[] = [];
  for (let x = Math.ceil(x0); x <= x1; x++) grid.push(<g key={'gx' + x}><line x1={sx(x)} x2={sx(x)} y1={sy(y0)} y2={sy(y1)} stroke={x === 0 ? ink : '#e5eaf2'} strokeWidth={x === 0 ? 1.6 : 1} />{x !== 0 && x % 2 === 0 && <text x={sx(x)} y={sy(0) + 14} fontSize="11" textAnchor="middle" fill={ink}>{String(x).replace('-', '−')}</text>}</g>);
  for (let y = Math.ceil(y0); y <= y1; y++) grid.push(<g key={'gy' + y}><line y1={sy(y)} y2={sy(y)} x1={sx(x0)} x2={sx(x1)} stroke={y === 0 ? ink : '#e5eaf2'} strokeWidth={y === 0 ? 1.6 : 1} />{y !== 0 && y % 2 === 0 && <text x={sx(0) - 5} y={sy(y) + 4} fontSize="11" textAnchor="end" fill={ink}>{String(y).replace('-', '−')}</text>}</g>);
  return {sx, sy, grid};
}

const SUP: Record<string, string> = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'};
const sup = (k: number) => String(k).split('').map((c) => SUP[c] ?? c).join('');
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const frac = (p: number, q: number) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? String(p).replace('-', '−') : `${p < 0 ? '−' : ''}${Math.abs(p)}/${q}`; };

/* ---------- Chapter 1: Rational numbers ---------- */
export function RationalLine() {
  const [p, setP] = useState(-3), [q, setQ] = useState(4), v = p / q, X = (t: number) => 300 + t * 120;
  return <Box title="Place a rational number on the number line">
    <Slide label="Numerator p" value={p} min={-9} max={9} onChange={setP} show={f2(p)} /><Slide label="Denominator q" value={q} min={1} max={8} onChange={setQ} />
    <svg className="explore-canvas" viewBox="0 0 600 170" role="img" aria-label={`${frac(p, q)} on the number line`}>
      <line x1="20" x2="580" y1="90" y2="90" stroke={ink} strokeWidth="2" />
      {Array.from({length: 5}, (_, i) => i - 2).map((k) => <g key={k}><line x1={X(k)} x2={X(k)} y1="78" y2="102" stroke={ink} strokeWidth="2" /><text x={X(k)} y="128" textAnchor="middle" fontSize="15" fill={ink}>{String(k).replace('-', '−')}</text></g>)}
      {Array.from({length: 4 * q + 1}, (_, i) => -2 + i / q).map((t, i) => <line key={i} x1={X(t)} x2={X(t)} y1="84" y2="96" stroke={grey} />)}
      {Math.abs(v) <= 2.2 ? <g><circle cx={X(v)} cy="90" r="8" fill={yellow} stroke={ink} strokeWidth="2" /><text x={X(v)} y="62" textAnchor="middle" fontSize="16" fontWeight="700" fill={purple}>{frac(p, q)}</text></g> : <text x="300" y="40" textAnchor="middle" fontSize="15" fill={red}>{frac(p, q)} is off this part of the line.</text>}
    </svg>
    <Say><p>Each whole step is cut into {q} equal parts. {frac(p, q)} is {Math.abs(p)} of these parts to the {p < 0 ? 'left' : 'right'} of 0, so it equals {f2(v)}.</p><p>Standard form: {frac(p, q)}. Additive inverse: {frac(-p, q)}.{p !== 0 && ` Reciprocal: ${frac(q, p)}.`}</p></Say>
  </Box>;
}

/* ---------- Chapter 2: Exponents ---------- */
export function PowerLadder() {
  const [b, setB] = useState(2), [n, setN] = useState(3), vals = Array.from({length: 7}, (_, i) => i - 3);
  const show = (k: number) => (k >= 0 ? String(b ** k) : `1/${b ** -k}`);
  return <Box title="Go up and down the power ladder">
    <Slide label="Base a" value={b} min={2} max={5} onChange={setB} /><Slide label="Exponent n" value={n} min={-3} max={3} onChange={setN} show={f2(n)} />
    <svg className="explore-canvas" viewBox="0 0 600 200" role="img" aria-label={`${b} to the power ${n} equals ${show(n)}`}>
      {vals.map((k, i) => <g key={k}><rect x={20 + i * 82} y="60" width="74" height="70" rx="8" fill={k === n ? yellow : k === 0 ? lime : sky} stroke={ink} /><text x={57 + i * 82} y="88" textAnchor="middle" fontSize="15" fill={ink}>{b}{sup(k)}</text><text x={57 + i * 82} y="116" textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>{show(k)}</text>{i < 6 && <text x={98 + i * 82} y="160" textAnchor="middle" fontSize="12" fill={purple}>÷{b}</text>}</g>)}
      <text x="300" y="36" textAnchor="middle" fontSize="15" fill={purple}>Moving left divides by {b} each time</text>
    </svg>
    <Say><p>{b}{sup(n)} = {show(n)}.{n === 0 ? ' Any non-zero base to the power 0 is 1.' : n < 0 ? ` A negative exponent means 1 ÷ ${b}${sup(-n)}.` : ` That is ${n} factors of ${b}.`}</p></Say>
  </Box>;
}

/* ---------- Chapter 3: Squares ---------- */
export function OddSquares() {
  const [n, setN] = useState(4), s = Math.min(40, 260 / n), cols = [sky, lime, orange, coral, lilac, yellow, sky, lime, orange, coral];
  return <Box title="Odd numbers build squares">
    <Slide label="n" value={n} min={1} max={10} onChange={setN} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label={`A ${n} by ${n} square made of ${n} L-shapes`}>
      {Array.from({length: n * n}, (_, i) => { const r = Math.floor(i / n), c = i % n, layer = Math.max(r, c); return <rect key={i} x={30 + c * s} y={20 + r * s} width={s} height={s} fill={cols[layer]} stroke={ink} strokeWidth="0.8" />; })}
      {Array.from({length: n}, (_, k) => <text key={k} x="330" y={40 + k * 24} fontSize="14" fill={ink}>layer {k + 1}: {2 * k + 1} tiles</text>)}
    </svg>
    <Say><p>1 + 3 + 5 + … + {2 * n - 1} = {n}² = {n * n}. Each new L-shaped layer adds the next odd number.</p></Say>
  </Box>;
}

/* ---------- Chapter 4: Cubes ---------- */
export function CubeStack() {
  const [n, setN] = useState(3), u = Math.min(36, 150 / n), d = u * 0.5, x0 = 90, y0 = 250, cells: ReactNode[] = [];
  for (let z = 0; z < n; z++) for (let y = n - 1; y >= 0; y--) for (let x = 0; x < n; x++) {
    const X = x0 + x * u + y * d, Y = y0 - z * u - y * d;
    cells.push(<g key={`${x}${y}${z}`}><polygon points={`${X},${Y} ${X + u},${Y} ${X + u},${Y - u} ${X},${Y - u}`} fill={sky} stroke={ink} strokeWidth="0.7" /><polygon points={`${X},${Y - u} ${X + d},${Y - u - d} ${X + u + d},${Y - u - d} ${X + u},${Y - u}`} fill={lime} stroke={ink} strokeWidth="0.7" /><polygon points={`${X + u},${Y} ${X + u + d},${Y - d} ${X + u + d},${Y - u - d} ${X + u},${Y - u}`} fill={coral} stroke={ink} strokeWidth="0.7" /></g>);
  }
  return <Box title="Build a cube from unit cubes">
    <Slide label="Side n" value={n} min={1} max={6} onChange={setN} />
    <svg className="explore-canvas" viewBox="0 0 600 280" role="img" aria-label={`${n} cubed is ${n ** 3}`}>{cells}
      <text x="400" y="100" fontSize="18" fill={purple}>{n} × {n} × {n} = {n ** 3}</text><text x="400" y="135" fontSize="15" fill={ink}>∛{n ** 3} = {n}</text><text x="400" y="170" fontSize="14" fill={ink}>{n} layers of {n * n}</text>
    </svg>
    <Say><p>A cube of side {n} holds {n ** 3} unit cubes, so {n}³ = {n ** 3} and the cube root of {n ** 3} is {n}.</p></Say>
  </Box>;
}

/* ---------- Chapter 5: Playing with numbers ---------- */
export function ReverseDigits() {
  const [a, setA] = useState(7), [b, setB] = useState(2), ab = 10 * a + b, ba = 10 * b + a;
  return <Box title="Reverse the digits">
    <Slide label="Tens digit a" value={a} min={1} max={9} onChange={setA} /><Slide label="Ones digit b" value={b} min={1} max={9} onChange={setB} />
    <svg className="explore-canvas" viewBox="0 0 600 200" role="img" aria-label={`${ab} and ${ba}`}>
      <rect x="60" y="30" width="70" height="70" fill={yellow} stroke={ink} /><rect x="130" y="30" width="70" height="70" fill={sky} stroke={ink} /><text x="95" y="75" textAnchor="middle" fontSize="28" fill={ink}>{a}</text><text x="165" y="75" textAnchor="middle" fontSize="28" fill={ink}>{b}</text>
      <rect x="400" y="30" width="70" height="70" fill={sky} stroke={ink} /><rect x="470" y="30" width="70" height="70" fill={yellow} stroke={ink} /><text x="435" y="75" textAnchor="middle" fontSize="28" fill={ink}>{b}</text><text x="505" y="75" textAnchor="middle" fontSize="28" fill={ink}>{a}</text>
      <text x="300" y="70" textAnchor="middle" fontSize="22" fill={purple}>⇄</text>
      <text x="300" y="140" textAnchor="middle" fontSize="16" fill={ink}>{ab} + {ba} = {ab + ba} = 11 × {a + b}</text><text x="300" y="172" textAnchor="middle" fontSize="16" fill={ink}>{Math.max(ab, ba)} − {Math.min(ab, ba)} = {Math.abs(ab - ba)} = 9 × {Math.abs(a - b)}</text>
    </svg>
    <Say><p>(10a + b) + (10b + a) = 11(a + b), so the sum is always a multiple of 11. The difference is 9(a − b), always a multiple of 9.</p></Say>
  </Box>;
}

/* ---------- Chapter 6: Sets ---------- */
export function VennCount() {
  const [na, setNa] = useState(35), [nb, setNb] = useState(25), [nab, setNab] = useState(10), [nu, setNu] = useState(60);
  const both = Math.min(nab, na, nb), un = na + nb - both, neither = nu - un, ok = neither >= 0;
  return <Box title="Count with a Venn diagram">
    <div className="explore-grid"><Slide label="n(U)" value={nu} min={10} max={100} onChange={setNu} /><Slide label="n(A)" value={na} min={0} max={60} onChange={setNa} /><Slide label="n(B)" value={nb} min={0} max={60} onChange={setNb} /><Slide label="n(A ∩ B)" value={both} min={0} max={Math.min(na, nb)} onChange={setNab} /></div>
    <svg className="explore-canvas" viewBox="0 0 600 260" role="img" aria-label={`Union ${un}, neither ${neither}`}>
      <rect x="40" y="15" width="520" height="230" fill="none" stroke={ink} strokeWidth="2" /><text x="55" y="38" fontSize="15" fill={ink}>U</text>
      <circle cx="250" cy="130" r="95" fill={sky} stroke={blue} strokeWidth="2" opacity="0.8" /><circle cx="370" cy="130" r="95" fill={lime} stroke={green} strokeWidth="2" opacity="0.8" />
      <text x="200" y="135" textAnchor="middle" fontSize="20" fill={ink}>{na - both}</text><text x="310" y="135" textAnchor="middle" fontSize="20" fontWeight="700" fill={purple}>{both}</text><text x="420" y="135" textAnchor="middle" fontSize="20" fill={ink}>{nb - both}</text>
      <text x="170" y="50" textAnchor="end" fontSize="16" fill={ink}>A</text><text x="450" y="50" fontSize="16" fill={ink}>B</text><text x="540" y="232" textAnchor="end" fontSize="15" fill={ok ? ink : red}>neither: {neither}</text>
    </svg>
    <Say><p>n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = {na} + {nb} − {both} = {un}.</p><p>{ok ? `Neither = ${nu} − ${un} = ${neither}.` : 'The union is larger than U: make U bigger or the sets smaller.'}</p></Say>
  </Box>;
}

/* ---------- Chapter 7: Percent ---------- */
export function PercentGrid() {
  const [p, setP] = useState(35), [base, setBase] = useState(800);
  return <Box title="Percent on a hundred-square">
    <Slide label="Percent" value={p} min={0} max={100} onChange={setP} show={`${p}%`} /><Slide label="Whole quantity" value={base} min={100} max={2000} step={50} onChange={setBase} />
    <svg className="explore-canvas" viewBox="0 0 600 260" role="img" aria-label={`${p} percent of ${base} is ${f2(p * base / 100)}`}>
      {Array.from({length: 100}, (_, i) => <rect key={i} x={30 + (i % 10) * 22} y={20 + Math.floor(i / 10) * 22} width="20" height="20" fill={i < p ? orange : '#eef3f8'} stroke={grey} />)}
      <text x="300" y="70" fontSize="18" fill={purple}>{p} of 100 squares</text><text x="300" y="105" fontSize="16" fill={ink}>{p}% = {frac(p, 100)} = {f2(p / 100)}</text>
      <text x="300" y="150" fontSize="16" fill={ink}>{p}% of {base} = {f2(p * base / 100)}</text><text x="300" y="185" fontSize="14" fill={ink}>increase by {p}%: {f2(base * (1 + p / 100))}</text><text x="300" y="212" fontSize="14" fill={ink}>decrease by {p}%: {f2(base * (1 - p / 100))}</text>
    </svg>
    <Say><p>{p}% of {base} = {p}/100 × {base} = {f2(p * base / 100)}. A rise multiplies by {f2(1 + p / 100)} and a fall multiplies by {f2(1 - p / 100)}.</p></Say>
  </Box>;
}

/* ---------- Chapter 8: Profit, loss and discount ---------- */
export function PriceChain() {
  const [cp, setCp] = useState(500), [up, setUp] = useState(50), [d, setD] = useState(20), mp = cp * (1 + up / 100), sp = mp * (1 - d / 100), pr = sp - cp, pct = pr / cp * 100;
  const W = (v: number) => v / Math.max(mp, cp) * 420;
  return <Box title="Cost price, marked price and selling price">
    <Slide label="Cost price (₹)" value={cp} min={100} max={2000} step={50} onChange={setCp} show={rs(cp)} /><Slide label="Mark-up above cost" value={up} min={0} max={100} step={5} onChange={setUp} show={`${up}%`} /><Slide label="Discount on marked price" value={d} min={0} max={60} step={5} onChange={setD} show={`${d}%`} />
    <svg className="explore-canvas" viewBox="0 0 600 220" role="img" aria-label={`Selling price ${rs(sp)}, ${pr >= 0 ? 'profit' : 'loss'} ${f2(Math.abs(pct))} percent`}>
      {[['CP', cp, sky], ['MP', mp, yellow], ['SP', sp, pr >= 0 ? lime : coral]].map(([l, v, c], i) => <g key={l as string}><text x="20" y={50 + i * 60} fontSize="16" fill={ink}>{l}</text><rect x="70" y={28 + i * 60} width={W(v as number)} height="36" fill={c as string} stroke={ink} /><text x={80 + W(v as number)} y={52 + i * 60} fontSize="15" fill={ink}>{rs(v as number)}</text></g>)}
    </svg>
    <Say><p>MP = {rs(cp)} × {f2(1 + up / 100)} = {rs(mp)}. SP = MP × {f2(1 - d / 100)} = {rs(sp)}.</p><p>{pr >= 0 ? 'Profit' : 'Loss'} = {rs(Math.abs(pr))}, which is {f2(Math.abs(pct))}% of the cost price.</p></Say>
  </Box>;
}

/* ---------- Chapter 10: Variation ---------- */
export function VariationGraph() {
  const [kind, setKind] = useState(0), [k, setK] = useState(12), {sx, sy, grid} = frame(0, 12, 0, 24, 600, 300);
  const f = (x: number) => (kind === 0 ? k * x / 6 : k / x), xs = Array.from({length: 111}, (_, i) => 0.6 + i * 0.1).filter((x) => x <= 12);
  const pts = xs.map((x) => [x, f(x)]).filter(([, y]) => y <= 24), table = [1, 2, 3, 4, 6];
  return <Box title="Direct and inverse variation">
    <Pick labels={['direct: y = kx', 'inverse: xy = k']} value={kind} onChange={setKind} /><Slide label="Constant k" value={k} min={6} max={24} step={6} onChange={setK} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label={kind === 0 ? 'A straight line through the origin' : 'A curve that falls as x grows'}>{grid}
      <polyline points={(kind === 0 ? [[0, 0], ...pts] : pts).map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')} fill="none" stroke={purple} strokeWidth="3" />
      {table.map((x) => f(x) <= 24 && <circle key={x} cx={sx(x)} cy={sy(f(x))} r="5" fill={yellow} stroke={ink} />)}
    </svg>
    <Say><p>{table.map((x) => `x = ${x}: y = ${f2(f(x))}`).join(';  ')}.</p><p>{kind === 0 ? `y ÷ x stays ${f2(k / 6)}: double x and y doubles.` : `x × y stays ${k}: double x and y halves.`}</p></Say>
  </Box>;
}

/* ---------- Chapter 11: Area model ---------- */
export function AreaMultiply() {
  const [a, setA] = useState(2), [b, setB] = useState(3), [c, setC] = useState(1), [d, setD] = useState(1), xv = 3, u = 30;
  const w1 = a * xv * u, w2 = b * u, h1 = c * xv * u, h2 = d * u, x0 = 60, y0 = 40, sc = Math.min(1, 380 / (w1 + w2), 230 / (h1 + h2));
  const R = (x: number, y: number, w: number, h: number, col: string, lab: string) => <g><rect x={x0 + x * sc} y={y0 + y * sc} width={w * sc} height={h * sc} fill={col} stroke={ink} /><text x={x0 + (x + w / 2) * sc} y={y0 + (y + h / 2) * sc + 5} textAnchor="middle" fontSize="14" fill={ink}>{lab}</text></g>;
  const sq = a * c, lin = a * d + b * c, con = b * d;
  return <Box title="Multiply two binomials with an area model">
    <div className="explore-grid"><Slide label="a in (ax + b)" value={a} min={1} max={4} onChange={setA} /><Slide label="b" value={b} min={1} max={6} onChange={setB} /><Slide label="c in (cx + d)" value={c} min={1} max={4} onChange={setC} /><Slide label="d" value={d} min={1} max={6} onChange={setD} /></div>
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label={`(${a}x + ${b})(${c}x + ${d})`}>
      {R(0, 0, w1, h1, sky, `${sq}x²`)}{R(w1, 0, w2, h1, lime, `${b * c}x`)}{R(0, h1, w1, h2, yellow, `${a * d}x`)}{R(w1, h1, w2, h2, coral, `${con}`)}
      <text x="470" y="110" fontSize="16" fill={purple}>({a}x + {b})({c}x + {d})</text><text x="470" y="140" fontSize="16" fill={purple}>= {sq}x² + {lin}x + {con}</text>
    </svg>
    <Say><p>Four rectangles: {sq}x², {b * c}x, {a * d}x and {con}. The two x-terms add to {lin}x.</p></Say>
  </Box>;
}

/* ---------- Chapter 14: Linear equations ---------- */
export function BalanceEquation() {
  const [a, setA] = useState(3), [b, setB] = useState(5), [x, setX] = useState(5), [step, setStep] = useState(0), c = a * x + b;
  const left = step === 0 ? `${a}x + ${b}` : step === 1 ? `${a}x` : 'x', right = step === 0 ? `${c}` : step === 1 ? `${c - b}` : `${x}`;
  const note = step === 0 ? `Start: ${a}x + ${b} = ${c}.` : step === 1 ? `Take ${b} from both pans: ${a}x = ${c - b}.` : `Divide both pans by ${a}: x = ${x}.`;
  return <Box title="Solve an equation on a balance">
    <Slide label="a in ax + b" value={a} min={1} max={6} onChange={(v) => { setA(v); setStep(0); }} /><Slide label="b" value={b} min={0} max={12} onChange={(v) => { setB(v); setStep(0); }} /><Slide label="hidden x" value={x} min={1} max={9} onChange={(v) => { setX(v); setStep(0); }} />
    <Pick labels={['start', 'subtract b', 'divide by a']} value={step} onChange={setStep} />
    <svg className="explore-canvas" viewBox="0 0 600 230" role="img" aria-label={note}>
      <line x1="100" y1="150" x2="500" y2="150" stroke={ink} strokeWidth="5" /><polygon points="300,150 280,200 320,200" fill={yellow} stroke={ink} /><line x1="300" y1="150" x2="300" y2="70" stroke={grey} />
      <rect x="120" y="80" width="150" height="62" rx="8" fill={sky} stroke={ink} /><text x="195" y="118" textAnchor="middle" fontSize="22" fill={ink}>{left}</text>
      <rect x="330" y="80" width="150" height="62" rx="8" fill={lime} stroke={ink} /><text x="405" y="118" textAnchor="middle" fontSize="22" fill={ink}>{right}</text>
      <text x="300" y="40" textAnchor="middle" fontSize="16" fill={purple}>{note}</text>
    </svg>
    <Say><p>{note} The pans stay level because the same thing is done to both sides. Check: {a} × {x} + {b} = {c}.</p></Say>
  </Box>;
}

/* ---------- Chapters 17–18: Quadrilaterals ---------- */
export function QuadFamily() {
  const [w, setW] = useState(240), [h, setH] = useState(140), [sk, setSk] = useState(60), x0 = 90, y0 = 230;
  const A = [x0, y0], B = [x0 + w, y0], C = [x0 + w + sk, y0 - h], D = [x0 + sk, y0 - h], side2 = Math.hypot(sk, h);
  const d1 = Math.hypot(C[0] - A[0], C[1] - A[1]), d2 = Math.hypot(D[0] - B[0], D[1] - B[1]), dot = (C[0] - A[0]) * (D[0] - B[0]) + (C[1] - A[1]) * (D[1] - B[1]);
  const eqS = Math.abs(w - side2) < 4, right = Math.abs(sk) < 2, perp = Math.abs(dot) < 400;
  const name = eqS && right ? 'square' : right ? 'rectangle' : eqS ? 'rhombus' : 'parallelogram', angA = Math.atan2(h, sk) * 180 / Math.PI;
  return <Box title="Push a parallelogram into special shapes">
    <Slide label="Base" value={w} min={100} max={300} step={5} onChange={setW} /><Slide label="Height" value={h} min={60} max={190} step={5} onChange={setH} /><Slide label="Slant" value={sk} min={-120} max={120} step={5} onChange={setSk} />
    <svg className="explore-canvas" viewBox="0 0 600 260" role="img" aria-label={`This parallelogram is a ${name}`}>
      <polygon points={[A, B, C, D].map((p) => p.join(',')).join(' ')} fill={sky} stroke={blue} strokeWidth="2.5" />
      <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={purple} strokeWidth="2" /><line x1={B[0]} y1={B[1]} x2={D[0]} y2={D[1]} stroke={orange} strokeWidth="2" />
      <text x="470" y="60" fontSize="18" fontWeight="700" fill={ink}>{name}</text>
      <text x="470" y="92" fontSize="13" fill={ink}>∠A = {f2(angA)}°</text><text x="470" y="114" fontSize="13" fill={ink}>sides {f2(w / 30)} and {f2(side2 / 30)}</text>
      <text x="470" y="136" fontSize="13" fill={ink}>diagonals {f2(d1 / 30)}, {f2(d2 / 30)}</text><text x="470" y="158" fontSize="13" fill={perp ? green : ink}>{perp ? 'diagonals ⟂' : 'diagonals not ⟂'}</text>
    </svg>
    <Say><p>Set the slant to 0 for right angles (rectangle). Make the slanted side equal to the base for a rhombus. Do both for a square.</p><p>Opposite angles stay equal: ∠A = ∠C = {f2(angA)}°, ∠B = ∠D = {f2(180 - angA)}°.</p></Say>
  </Box>;
}

/* ---------- Chapter 19: Euler's formula ---------- */
export function EulerSolids() {
  const [kind, setKind] = useState(0), [n, setN] = useState(4);
  const prism = kind === 0, F = prism ? n + 2 : n + 1, V = prism ? 2 * n : n + 1, E = prism ? 3 * n : 2 * n;
  const cx = 180, pts = Array.from({length: n}, (_, i) => [cx + 90 * Math.cos(2 * Math.PI * i / n + 0.3), 0.35 * 90 * Math.sin(2 * Math.PI * i / n + 0.3)]);
  const base = pts.map(([x, y]) => [x, 210 + y]), top = pts.map(([x, y]) => [x, 80 + y]);
  return <Box title="Prisms, pyramids and Euler's formula">
    <Pick labels={['prism', 'pyramid']} value={kind} onChange={setKind} /><Slide label="Sides of the base" value={n} min={3} max={8} onChange={setN} />
    <svg className="explore-canvas" viewBox="0 0 600 280" role="img" aria-label={`${F} faces, ${V} vertices, ${E} edges`}>
      <polygon points={base.map((p) => p.join(',')).join(' ')} fill={sky} stroke={blue} strokeWidth="2" opacity="0.7" />
      {prism ? <><polygon points={top.map((p) => p.join(',')).join(' ')} fill={lime} stroke={green} strokeWidth="2" opacity="0.8" />{base.map((p, i) => <line key={i} x1={p[0]} y1={p[1]} x2={top[i][0]} y2={top[i][1]} stroke={ink} strokeWidth="1.5" />)}</> : base.map((p, i) => <line key={i} x1={p[0]} y1={p[1]} x2={cx} y2={40} stroke={ink} strokeWidth="1.5" />)}
      <text x="360" y="80" fontSize="17" fill={ink}>Faces F = {F}</text><text x="360" y="110" fontSize="17" fill={ink}>Vertices V = {V}</text><text x="360" y="140" fontSize="17" fill={ink}>Edges E = {E}</text>
      <text x="360" y="185" fontSize="18" fontWeight="700" fill={purple}>F + V − E = {F + V - E}</text>
    </svg>
    <Say><p>{prism ? `A prism on a base with ${n} sides has 2 bases and ${n} side faces, ${2 * n} vertices and ${3 * n} edges.` : `A pyramid on a base with ${n} sides has 1 base and ${n} triangles, ${n + 1} vertices and ${2 * n} edges.`} {F} + {V} − {E} = 2 every time.</p></Say>
  </Box>;
}

/* ---------- Chapter 20: Trapezium ---------- */
export function TrapeziumDouble() {
  const [a, setA] = useState(10), [b, setB] = useState(6), [h, setH] = useState(5), [two, setTwo] = useState(0), u = 18, x0 = 40, y0 = 240, off = (a - b) / 2 * u;
  const T = [[x0, y0], [x0 + a * u, y0], [x0 + a * u - off, y0 - h * u], [x0 + off, y0 - h * u]];
  const T2 = [[x0 + a * u, y0], [x0 + (a + b) * u, y0], [x0 + (a + b) * u + off, y0 - h * u], [x0 + a * u - off, y0 - h * u]];
  return <Box title="Two trapeziums make a parallelogram">
    <Slide label="Parallel side a" value={a} min={4} max={14} onChange={setA} /><Slide label="Parallel side b" value={b} min={2} max={12} onChange={setB} /><Slide label="Height h" value={h} min={2} max={10} onChange={setH} />
    <Pick labels={['one trapezium', 'add a turned copy']} value={two} onChange={setTwo} />
    <svg className="explore-canvas" viewBox="0 0 600 260" role="img" aria-label={`Area ${f2((a + b) * h / 2)}`}>
      <polygon points={T.map((p) => p.join(',')).join(' ')} fill={sky} stroke={blue} strokeWidth="2" />
      {two === 1 && <polygon points={T2.map((p) => p.join(',')).join(' ')} fill={lime} stroke={green} strokeWidth="2" />}
      <line x1={x0 + off} y1={y0} x2={x0 + off} y2={y0 - h * u} stroke={red} strokeDasharray="5 4" strokeWidth="2" />
    </svg>
    <Say><p>{two === 1 ? `Together they make a parallelogram with base a + b = ${a + b} and height ${h}: area ${(a + b) * h}.` : 'Add a turned copy to see why the formula works.'} One trapezium = ½ × ({a} + {b}) × {h} = {f2((a + b) * h / 2)} square units.</p></Say>
  </Box>;
}

/* ---------- Chapter 21: Cylinder ---------- */
export function CylinderNet() {
  const [r, setR] = useState(7), [h, setH] = useState(10), k = 6, C = 2 * 22 / 7 * r, W = Math.min(C * k, 360), sc = W / (C * k);
  return <Box title="Unroll a cylinder">
    <Slide label="Radius r (cm)" value={r} min={1} max={14} onChange={setR} /><Slide label="Height h (cm)" value={h} min={2} max={20} onChange={setH} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label={`Curved surface ${f2(C * h)} square centimetres`}>
      <rect x="200" y={150 - h * k * sc / 2} width={W} height={h * k * sc} fill={sky} stroke={blue} strokeWidth="2" />
      <circle cx={200 + W / 2} cy={150 - h * k * sc / 2 - r * k * sc} r={r * k * sc} fill={lime} stroke={green} /><circle cx={200 + W / 2} cy={150 + h * k * sc / 2 + r * k * sc} r={r * k * sc} fill={lime} stroke={green} />
      <text x={200 + W / 2} y="155" textAnchor="middle" fontSize="15" fill={ink}>2πr = {f2(C)} by h = {h}</text>
      <text x="20" y="60" fontSize="14" fill={ink}>CSA = 2πrh = {f2(C * h)}</text><text x="20" y="85" fontSize="14" fill={ink}>TSA = 2πr(r + h) = {f2(C * (r + h))}</text><text x="20" y="110" fontSize="14" fill={purple}>V = πr²h = {f2(22 / 7 * r * r * h)}</text>
    </svg>
    <Say><p>The curved surface unrolls into a rectangle {f2(C)} cm long and {h} cm wide. Volume = base area {f2(22 / 7 * r * r)} × height {h} = {f2(22 / 7 * r * r * h)} cm³.</p></Say>
  </Box>;
}

/* ---------- Chapter 22: Pie chart ---------- */
export function PieBuilder() {
  const [v, setV] = useState([12, 8, 6, 4]), names = ['food', 'rent', 'travel', 'saving'], cols = [sky, lime, yellow, coral], tot = v.reduce((s, x) => s + x, 0) || 1;
  let a = -Math.PI / 2;
  const arcs = v.map((x, i) => { const da = 2 * Math.PI * x / tot, a0 = a; a += da; const p0 = [170 + 110 * Math.cos(a0), 140 + 110 * Math.sin(a0)], p1 = [170 + 110 * Math.cos(a), 140 + 110 * Math.sin(a)]; return x === 0 ? null : <path key={i} d={x === tot ? `M60 140a110 110 0 1 0 220 0a110 110 0 1 0 -220 0` : `M170 140L${p0}A110 110 0 ${da > Math.PI ? 1 : 0} 1 ${p1}Z`} fill={cols[i]} stroke={ink} />; });
  return <Box title="Build a pie chart">
    <div className="explore-grid">{names.map((n, i) => <Slide key={n} label={`${n} (₹ thousand)`} value={v[i]} min={0} max={20} onChange={(x) => setV(v.map((y, j) => (j === i ? x : y)))} />)}</div>
    <svg className="explore-canvas" viewBox="0 0 600 290" role="img" aria-label="Pie chart of a budget">{arcs}
      {names.map((n, i) => <text key={n} x="330" y={70 + i * 32} fontSize="15" fill={ink}><tspan fill={cols[i] === yellow ? '#b38600' : cols[i]} fontWeight="700">■ </tspan>{n}: {v[i]}/{tot} × 360° = {f2(v[i] / tot * 360)}°</text>)}
    </svg>
    <Say><p>Each sector angle is its share of the total times 360°. The angles add to {f2(v.reduce((s, x) => s + x / tot * 360, 0))}°.</p></Say>
  </Box>;
}
