'use client';
import {useState, type ReactNode} from 'react';

/* ICSE Grade 9 simulations. Each one sits inside the notes session that teaches its idea. */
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

/* ---------- Chapters 2–3: Compound interest ---------- */
export function CompoundGrowth() {
  const [P, setP] = useState(10000), [r, setR] = useState(10), [n, setN] = useState(5), [k, setK] = useState(0);
  const per = [1, 2, 4][k], rate = r / per / 100, years = Array.from({length: n}, (_, i) => i + 1);
  const ci = years.map((t) => P * (1 + rate) ** (per * t)), si = years.map((t) => P * (1 + r * t / 100)), top = ci[n - 1], h = 200;
  return <Box title="Simple interest against compound interest">
    <Slide label="Principal P (₹)" value={P} min={1000} max={50000} step={1000} onChange={setP} show={rs(P)} /><Slide label="Rate r % per annum" value={r} min={2} max={20} onChange={setR} /><Slide label="Years n" value={n} min={1} max={10} onChange={setN} />
    <Pick labels={['yearly', 'half-yearly', 'quarterly']} value={k} onChange={setK} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label={`After ${n} years: compound amount ${rs(top)}, simple amount ${rs(si[n - 1])}`}>
      <line x1="40" y1="260" x2="580" y2="260" stroke={ink} />
      {years.map((t, i) => { const w = 500 / n, x = 50 + i * w, hc = (ci[i] - P) / (top - P) * h, hs = (si[i] - P) / (top - P) * h; return <g key={t}>
        <rect x={x} y={260 - hs} width={w * 0.38} height={hs} fill={orange} stroke={ink} /><rect x={x + w * 0.42} y={260 - hc} width={w * 0.38} height={hc} fill={sky} stroke={blue} />
        <text x={x + w * 0.4} y="278" fontSize="12" textAnchor="middle" fill={ink}>{t}</text></g>; })}
      <text x="50" y="22" fontSize="13" fontWeight="700" fill={ink}>Interest earned so far</text><rect x="50" y="32" width="14" height="14" fill={orange} stroke={ink} /><text x="70" y="44" fontSize="13" fill={ink}>simple interest</text>
      <rect x="190" y="32" width="14" height="14" fill={sky} stroke={blue} /><text x="210" y="44" fontSize="13" fill={ink}>compound interest</text>
      <text x="300" y="296" fontSize="12" textAnchor="middle" fill={ink}>years</text>
    </svg>
    <Say><p>A = P(1 + r ÷ {100 * per})<sup>{per * n}</sup> = {rs(top)}. CI = {rs(top - P)}. SI = {rs(si[n - 1] - P)}.</p><p>Extra earned by compounding: {rs(top - si[n - 1])}. The blue bars grow faster, because each year’s interest also earns interest.</p></Say>
  </Box>;
}

/* ---------- Chapter 4: Expansions ---------- */
export function ExpandSquare() {
  const [a, setA] = useState(5), [b, setB] = useState(2), [mode, setMode] = useState(0), u = 26, x0 = 60, y0 = 20;
  const A = a * u, B = b * u;
  return <Box title="See an identity as areas">
    <Pick labels={['(a + b)²', '(a − b)²', '(a + b)(a − b)']} value={mode} onChange={setMode} />
    <Slide label="a" value={a} min={3} max={8} onChange={setA} /><Slide label="b" value={b} min={1} max={Math.min(3, a - 1)} onChange={setB} />
    <svg className="explore-canvas" viewBox="0 0 600 320" role="img" aria-label="Area model of an algebraic identity">
      {mode === 0 && <g><rect x={x0} y={y0} width={A} height={A} fill={sky} stroke={blue} /><rect x={x0 + A} y={y0} width={B} height={A} fill={lime} stroke={green} /><rect x={x0} y={y0 + A} width={A} height={B} fill={lime} stroke={green} /><rect x={x0 + A} y={y0 + A} width={B} height={B} fill={coral} stroke={red} />
        <text x={x0 + A / 2} y={y0 + A / 2} textAnchor="middle" fontSize="18" fill={ink}>a² = {a * a}</text><text x={x0 + A + B / 2} y={y0 + A / 2} textAnchor="middle" fontSize="12" fill={ink}>{a * b}</text><text x={x0 + A / 2} y={y0 + A + B / 2 + 4} textAnchor="middle" fontSize="12" fill={ink}>{a * b}</text><text x={x0 + A + B / 2} y={y0 + A + B / 2 + 4} textAnchor="middle" fontSize="11" fill={ink}>{b * b}</text></g>}
      {mode === 1 && <g><rect x={x0} y={y0} width={A} height={A} fill="#eef1f5" stroke={grey} /><rect x={x0} y={y0} width={A - B} height={A - B} fill={sky} stroke={blue} /><rect x={x0 + A - B} y={y0} width={B} height={A} fill={lime} opacity="0.7" stroke={green} /><rect x={x0} y={y0 + A - B} width={A} height={B} fill={lime} opacity="0.7" stroke={green} /><rect x={x0 + A - B} y={y0 + A - B} width={B} height={B} fill={coral} stroke={red} />
        <text x={x0 + (A - B) / 2} y={y0 + (A - B) / 2} textAnchor="middle" fontSize="16" fill={ink}>(a − b)² = {(a - b) ** 2}</text></g>}
      {mode === 2 && <g><rect x={x0} y={y0} width={A} height={A - B} fill={sky} stroke={blue} /><rect x={x0 + A} y={y0} width={B} height={A - B} fill={lime} stroke={green} /><rect x={x0} y={y0 + A - B + 30} width={A} height={B} fill={coral} opacity="0.35" stroke={red} strokeDasharray="5 4" />
        <text x={x0 + (A + B) / 2} y={y0 + (A - B) / 2} textAnchor="middle" fontSize="16" fill={ink}>(a + b)(a − b) = {(a + b) * (a - b)}</text></g>}
      <text x="430" y="80" fontSize="20" fontWeight="700" fill={purple}>{['(a + b)² =', '(a − b)² =', '(a + b)(a − b) ='][mode]}</text>
      <text x="430" y="115" fontSize="20" fontWeight="700" fill={purple}>{['a² + 2ab + b²', 'a² − 2ab + b²', 'a² − b²'][mode]}</text>
      <text x="430" y="160" fontSize="16" fill={ink}>{mode === 0 ? `${a * a} + ${2 * a * b} + ${b * b} = ${(a + b) ** 2}` : mode === 1 ? `${a * a} − ${2 * a * b} + ${b * b} = ${(a - b) ** 2}` : `${a * a} − ${b * b} = ${a * a - b * b}`}</text>
    </svg>
    <Say><p>{['The big square has side a + b. It splits into a², two strips ab and the corner b².', 'Take two strips ab from a². The corner b² was taken twice, so add it back once.', 'Cut the strip b × (a − b) from the bottom and stand it at the side: an (a + b) by (a − b) rectangle.'][mode]}</p></Say>
  </Box>;
}

/* ---------- Chapter 5: Factorisation ---------- */
export function TileFactor() {
  const [p, setP] = useState(3), [q, setQ] = useState(4), X = 110, U = 26, x0 = 70, y0 = 30;
  return <Box title="Factorise with algebra tiles">
    <Slide label="p" value={p} min={1} max={6} onChange={setP} /><Slide label="q" value={q} min={1} max={6} onChange={setQ} />
    <svg className="explore-canvas" viewBox="0 0 600 320" role="img" aria-label={`x² + ${p + q}x + ${p * q} = (x + ${p})(x + ${q})`}>
      <rect x={x0} y={y0} width={X} height={X} fill={sky} stroke={blue} /><text x={x0 + X / 2} y={y0 + X / 2 + 6} textAnchor="middle" fontSize="20" fill={ink}>x²</text>
      {Array.from({length: p}, (_, i) => <rect key={'c' + i} x={x0 + X + i * U} y={y0} width={U} height={X} fill={lime} stroke={green} />)}
      {Array.from({length: q}, (_, j) => <rect key={'r' + j} x={x0} y={y0 + X + j * U} width={X} height={U} fill={lime} stroke={green} />)}
      {Array.from({length: p * q}, (_, k) => <rect key={'u' + k} x={x0 + X + (k % p) * U} y={y0 + X + Math.floor(k / p) * U} width={U} height={U} fill={yellow} stroke={orange} />)}
      <text x={x0 + X / 2} y={y0 - 8} textAnchor="middle" fontSize="14" fill={ink}>x</text><text x={x0 + X + p * U / 2} y={y0 - 8} textAnchor="middle" fontSize="14" fill={ink}>{p}</text>
      <text x={x0 - 10} y={y0 + X / 2} textAnchor="end" fontSize="14" fill={ink}>x</text><text x={x0 - 10} y={y0 + X + q * U / 2} textAnchor="end" fontSize="14" fill={ink}>{q}</text>
      <text x="420" y="120" fontSize="20" fontWeight="700" fill={purple}>x² + {p + q}x + {p * q}</text><text x="420" y="155" fontSize="20" fontWeight="700" fill={purple}>= (x + {p})(x + {q})</text>
    </svg>
    <Say><p>{p + q} green strips and {p * q} yellow squares fit around x² only as a {p} by {q} block. So the two numbers have sum {p + q} and product {p * q}.</p></Say>
  </Box>;
}

/* ---------- Chapters 6 and 27: Simultaneous equations ---------- */
export function SimultaneousLines() {
  const [a1, setA1] = useState(1), [b1, setB1] = useState(1), [c1, setC1] = useState(7), [a2, setA2] = useState(1), [b2, setB2] = useState(-1), [c2, setC2] = useState(1);
  const {sx, sy, grid} = frame(-8, 8, -8, 8, 600, 380), D = a1 * b2 - a2 * b1;
  const seg = (a: number, b: number, c: number, col: string) => b !== 0 ? <line x1={sx(-8)} y1={sy((c - a * -8) / b)} x2={sx(8)} y2={sy((c - a * 8) / b)} stroke={col} strokeWidth="3" /> : <line x1={sx(c / a)} x2={sx(c / a)} y1={sy(-8)} y2={sy(8)} stroke={col} strokeWidth="3" />;
  const X = D ? (c1 * b2 - c2 * b1) / D : NaN, Y = D ? (a1 * c2 - a2 * c1) / D : NaN, sign = (n: number) => (n < 0 ? '− ' : '+ ') + Math.abs(n);
  return <Box title="Where do the two lines meet?">
    <div className="explore-grid"><Slide label="a₁" value={a1} min={-4} max={4} onChange={setA1} /><Slide label="b₁" value={b1} min={-4} max={4} onChange={setB1} /><Slide label="c₁" value={c1} min={-8} max={8} onChange={setC1} />
      <Slide label="a₂" value={a2} min={-4} max={4} onChange={setA2} /><Slide label="b₂" value={b2} min={-4} max={4} onChange={setB2} /><Slide label="c₂" value={c2} min={-8} max={8} onChange={setC2} /></div>
    <svg className="explore-canvas" viewBox="0 0 600 380" role="img" aria-label="Two lines and their point of intersection">
      <defs><clipPath id="icse9-simul"><rect x="30" y="30" width="540" height="320" /></clipPath></defs>{grid}
      <g clipPath="url(#icse9-simul)">{a1 || b1 ? seg(a1, b1, c1, blue) : null}{a2 || b2 ? seg(a2, b2, c2, red) : null}{D !== 0 && <circle cx={sx(X)} cy={sy(Y)} r="7" fill={orange} stroke={ink} />}</g>
    </svg>
    <Say><p><span style={{color: blue}}>{a1}x {sign(b1)}y = {c1}</span> and <span style={{color: red}}>{a2}x {sign(b2)}y = {c2}</span>.</p>
      <p>{D !== 0 ? `The lines meet at (${f2(X)}, ${f2(Y)}): this is the one solution.` : 'a₁b₂ − a₂b₁ = 0: the lines are parallel (no solution) or the same line (infinitely many solutions).'}</p></Say>
  </Box>;
}

/* ---------- Chapter 7: Indices ---------- */
export function IndexLadder() {
  const [base, setBase] = useState(2), [n, setN] = useState(3);
  const powers = Array.from({length: 9}, (_, i) => i - 4), val = (k: number) => base ** k;
  return <Box title="Powers going down: zero and negative indices">
    <Slide label="Base a" value={base} min={2} max={5} onChange={setBase} /><Slide label="Index n" value={n} min={-4} max={4} onChange={setN} />
    <svg className="explore-canvas" viewBox="0 0 600 220" role="img" aria-label={`${base} to the power ${n} = ${val(n)}`}>
      {powers.map((k, i) => <g key={k}><rect x={20 + i * 63} y="40" width="58" height="90" rx="10" fill={k === n ? yellow : k < 0 ? lilac : k === 0 ? lime : sky} stroke={k === n ? orange : ink} strokeWidth={k === n ? 3 : 1} />
        <text x={49 + i * 63} y="72" textAnchor="middle" fontSize="15" fill={ink}>{base}<tspan dy="-7" fontSize="11">{String(k).replace('-', '−')}</tspan></text>
        <text x={49 + i * 63} y="108" textAnchor="middle" fontSize="14" fontWeight="700" fill={ink}>{k >= 0 ? val(k) : `1/${base ** -k}`}</text>
        {i < 8 && <text x={81 + i * 63} y="160" textAnchor="middle" fontSize="12" fill={purple}>× {base}</text>}</g>)}
      <text x="300" y="200" textAnchor="middle" fontSize="16" fill={ink}>Moving left divides by {base}: so a⁰ = 1 and a⁻ⁿ = 1 ÷ aⁿ.</text>
    </svg>
    <Say><p>{base}<sup>{n}</sup> = {n >= 0 ? val(n) : `1 ÷ ${base}${'⁰¹²³⁴'[-n]} = 1/${base ** -n}`}. {n === 0 ? 'Any non-zero number to the power 0 is 1.' : n < 0 ? 'A negative index means the reciprocal.' : `That is ${base} multiplied ${n} time${n > 1 ? 's' : ''}.`}</p></Say>
  </Box>;
}

/* ---------- Chapter 11: Inequalities ---------- */
export function SidesAngles() {
  const [ax, setAx] = useState(220), [ay, setAy] = useState(80), B = [80, 280], C = [520, 280], A = [ax, ay];
  const d = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const a = d(B, C), b = d(A, C), c = d(A, B), ang = (x: number, y: number, z: number) => Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180 / Math.PI;
  const angA = ang(a, b, c), angB = ang(b, a, c), angC = 180 - angA - angB;
  const rows = [['BC', a, 'A', angA], ['CA', b, 'B', angB], ['AB', c, 'C', angC]] as [string, number, string, number][];
  const big = rows.reduce((m, r) => r[1] > m[1] ? r : m);
  return <Box title="The longest side faces the largest angle">
    <Slide label="Move A left–right" value={ax} min={100} max={500} step={5} onChange={setAx} /><Slide label="Move A up–down" value={ay} min={40} max={250} step={5} onChange={setAy} />
    <svg className="explore-canvas" viewBox="0 0 600 310" role="img" aria-label="A triangle with its side lengths and angles">
      <polygon points={`${A} ${B} ${C}`} fill={sky} stroke={blue} strokeWidth="2" />
      {rows.map(([s, , v]) => { const P = v === 'A' ? A : v === 'B' ? B : C; return <text key={v} x={P[0]} y={P[1] + (v === 'A' ? -12 : 22)} textAnchor="middle" fontSize="16" fontWeight="700" fill={v === big[2] ? red : ink}>{v} {f2(v === 'A' ? angA : v === 'B' ? angB : angC)}°</text>; })}
      <text x={(B[0] + C[0]) / 2} y="300" textAnchor="middle" fontSize="13" fill={big[0] === 'BC' ? red : ink}>BC = {f2(a / 40)}</text>
      <text x={(A[0] + C[0]) / 2 + 14} y={(A[1] + C[1]) / 2} fontSize="13" fill={big[0] === 'CA' ? red : ink}>CA = {f2(b / 40)}</text>
      <text x={(A[0] + B[0]) / 2 - 14} y={(A[1] + B[1]) / 2} textAnchor="end" fontSize="13" fill={big[0] === 'AB' ? red : ink}>AB = {f2(c / 40)}</text>
    </svg>
    <Say><p>Longest side: <strong>{big[0]}</strong>. Largest angle: <strong>∠{big[2]}</strong>, which is opposite it. Move A and watch the red pair stay opposite each other.</p></Say>
  </Box>;
}

/* ---------- Chapter 12: Mid-point theorem ---------- */
export function MidpointTheorem() {
  const [ax, setAx] = useState(260), [ay, setAy] = useState(50), [cx, setCx] = useState(540), A = [ax, ay], B = [80, 290], C = [cx, 290];
  const D = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
  const len = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]) / 40;
  return <Box title="Join the mid-points">
    <Slide label="Move A left–right" value={ax} min={100} max={520} step={5} onChange={setAx} /><Slide label="Move A up–down" value={ay} min={30} max={220} step={5} onChange={setAy} /><Slide label="Move C" value={cx} min={300} max={560} step={5} onChange={setCx} />
    <svg className="explore-canvas" viewBox="0 0 600 320" role="img" aria-label="Triangle with the segment joining two mid-points">
      <polygon points={`${A} ${B} ${C}`} fill={lime} stroke={green} strokeWidth="2" />
      <line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} stroke={red} strokeWidth="4" />
      {[D, E].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="6" fill={orange} stroke={ink} />)}
      <text x={A[0]} y={A[1] - 10} textAnchor="middle" fontSize="16" fontWeight="700" fill={ink}>A</text><text x={B[0] - 12} y={B[1] + 6} fontSize="16" fontWeight="700" fill={ink}>B</text><text x={C[0] + 6} y={C[1] + 6} fontSize="16" fontWeight="700" fill={ink}>C</text>
      <text x={D[0] - 12} y={D[1]} textAnchor="end" fontSize="15" fill={ink}>D</text><text x={E[0] + 12} y={E[1]} fontSize="15" fill={ink}>E</text>
    </svg>
    <Say><p>DE = {f2(len(D, E))} and BC = {f2(len(B, C))}: DE is exactly half of BC. DE stays parallel to BC however you move A or C.</p></Say>
  </Box>;
}

/* ---------- Chapter 13: Pythagoras ---------- */
export function PythagorasSquares() {
  const [a, setA] = useState(3), [b, setB] = useState(4), u = 22, O = [230, 220];
  const P = [O[0] + b * u, O[1]], Q = [O[0], O[1] - a * u], c2 = a * a + b * b;
  const sq = (p: number[], q: number[]) => { const nx = q[1] - p[1], ny = p[0] - q[0]; return `${p} ${q} ${q[0] + nx},${q[1] + ny} ${p[0] + nx},${p[1] + ny}`; };
  return <Box title="Squares on the sides of a right triangle">
    <Slide label="Leg a" value={a} min={1} max={6} onChange={setA} /><Slide label="Leg b" value={b} min={1} max={7} onChange={setB} />
    <svg className="explore-canvas" viewBox="0 0 600 400" role="img" aria-label={`${a} squared plus ${b} squared equals ${c2}`}>
      <polygon points={sq(P, O)} fill={sky} stroke={blue} /><polygon points={sq(O, Q)} fill={lime} stroke={green} /><polygon points={sq(Q, P)} fill={coral} stroke={red} opacity="0.85" />
      <polygon points={`${O} ${P} ${Q}`} fill={yellow} stroke={ink} strokeWidth="2" />
      <text x={O[0] + b * u / 2} y={O[1] + b * u / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill={ink}>{b * b}</text>
      <text x={O[0] - a * u / 2} y={O[1] - a * u / 2 + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill={ink}>{a * a}</text>
      <text x="400" y="70" fontSize="20" fontWeight="700" fill={purple}>{a}² + {b}² = {c2}</text>
      <text x="400" y="105" fontSize="18" fill={ink}>hypotenuse = √{c2}{Number.isInteger(Math.sqrt(c2)) ? ` = ${Math.sqrt(c2)}` : ` ≈ ${f2(Math.sqrt(c2))}`}</text>
    </svg>
    <Say><p>The red square on the hypotenuse has area {c2}, the same as {a * a} + {b * b}. {Number.isInteger(Math.sqrt(c2)) ? `${a}, ${b}, ${Math.sqrt(c2)} is a Pythagorean triplet.` : 'Try a = 3, b = 4 or a = 5, b = … to find whole-number triplets.'}</p></Say>
  </Box>;
}

/* ---------- Chapter 14: Rectilinear figures ---------- */
export function PolygonAngles() {
  const [n, setN] = useState(6), cx = 200, cy = 170, r = 130;
  const pts = Array.from({length: n}, (_, k) => [cx + r * Math.cos(Math.PI / 2 + 2 * Math.PI * k / n), cy - r * Math.sin(Math.PI / 2 + 2 * Math.PI * k / n)]);
  return <Box title="Cut a polygon into triangles">
    <Slide label="Number of sides n" value={n} min={3} max={12} onChange={setN} />
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label={`A ${n}-sided polygon cut into ${n - 2} triangles`}>
      {pts.slice(1, -1).map((p, k) => <polygon key={k} points={`${pts[0]} ${p} ${pts[k + 2]}`} fill={[sky, lime, coral, yellow, lilac, orange][k % 6]} stroke={ink} strokeWidth="1.5" />)}
      <text x="370" y="110" fontSize="20" fontWeight="700" fill={purple}>{n} sides → {n - 2} triangles</text>
      <text x="370" y="145" fontSize="18" fill={ink}>sum = ({n} − 2) × 180° = {(n - 2) * 180}°</text>
      <text x="370" y="180" fontSize="18" fill={ink}>regular: each angle = {f2((n - 2) * 180 / n)}°</text>
      <text x="370" y="215" fontSize="18" fill={ink}>each exterior angle = {f2(360 / n)}°</text>
    </svg>
    <Say><p>Diagonals from one vertex make {n - 2} triangles. Each triangle adds 180°, so the interior angles add up to {(n - 2) * 180}°.</p></Say>
  </Box>;
}

/* ---------- Chapter 16: Area theorems ---------- */
export function ShearArea() {
  const [t, setT] = useState(80), [h, setH] = useState(150), base = 220, y0 = 280, x0 = 80;
  const P = [[x0, y0], [x0 + base, y0], [x0 + base + t, y0 - h], [x0 + t, y0 - h]], T = [[x0, y0], [x0 + base, y0], [x0 + t + base / 2, y0 - h]];
  return <Box title="Slide the top: the area does not change">
    <Slide label="Slide the top edge" value={t} min={-60} max={260} step={5} onChange={setT} /><Slide label="Height between the parallels" value={h} min={60} max={220} step={5} onChange={setH} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label="A parallelogram and a triangle on the same base between the same parallels">
      <line x1="10" x2="590" y1={y0 - h} y2={y0 - h} stroke={grey} strokeDasharray="6 5" /><line x1="10" x2="590" y1={y0} y2={y0} stroke={ink} />
      <polygon points={P.map((p) => p.join(',')).join(' ')} fill={sky} stroke={blue} strokeWidth="2" opacity="0.85" />
      <polygon points={T.map((p) => p.join(',')).join(' ')} fill={yellow} stroke={orange} strokeWidth="2" opacity="0.9" />
      <line x1={x0 + base + t} x2={x0 + base + t} y1={y0 - h} y2={y0} stroke={red} strokeDasharray="5 4" />
    </svg>
    <Say><p>Base = {base / 20} units, height = {f2(h / 20)} units. Parallelogram = {f2(base / 20 * h / 20)} square units, triangle = {f2(base / 20 * h / 40)} square units, whatever the slide.</p><p>Same base and same parallels: the parallelogram keeps its area, and the triangle is always half of it.</p></Say>
  </Box>;
}

/* ---------- Chapter 17: Circle ---------- */
export function ChordDistance() {
  const [r, setR] = useState(10), [d, setD] = useState(6), k = 13, O = [300, 170];
  const dd = Math.min(d, r - 0.5), half = Math.sqrt(r * r - dd * dd);
  return <Box title="Chord, distance and radius">
    <Slide label="Radius r" value={r} min={5} max={12} onChange={setR} /><Slide label="Distance d from the centre" value={dd} min={0} max={r - 0.5} step={0.5} onChange={setD} />
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label={`Chord of half-length ${f2(half)} at distance ${dd} in a circle of radius ${r}`}>
      <circle cx={O[0]} cy={O[1]} r={r * k} fill="#e3f2fd" stroke={blue} strokeWidth="2" />
      <line x1={O[0] - half * k} x2={O[0] + half * k} y1={O[1] + dd * k} y2={O[1] + dd * k} stroke={green} strokeWidth="4" />
      <line x1={O[0]} y1={O[1]} x2={O[0]} y2={O[1] + dd * k} stroke={red} strokeWidth="3" strokeDasharray="6 4" />
      <line x1={O[0]} y1={O[1]} x2={O[0] + half * k} y2={O[1] + dd * k} stroke={purple} strokeWidth="2.5" />
      <circle cx={O[0]} cy={O[1]} r="5" fill={ink} />
      <text x={O[0] + 8} y={O[1] + dd * k / 2} fontSize="14" fill={red}>d = {dd}</text><text x={O[0] + half * k / 2} y={O[1] + dd * k / 2 - 8} fontSize="14" fill={purple}>r = {r}</text>
    </svg>
    <Say><p>Half-chord = √(r² − d²) = √({r * r} − {f2(dd * dd)}) = {f2(half)}. Chord = {f2(2 * half)}.</p><p>Move the chord towards the centre (smaller d): it gets longer. At d = 0 it is a diameter, {2 * r}.</p></Say>
  </Box>;
}

/* ---------- Chapter 18: Statistics ---------- */
export function HistogramBuilder() {
  const [f, setF] = useState([1, 4, 7, 6, 2]), [poly, setPoly] = useState(1), top = Math.max(...f, 1), w = 90;
  const set = (i: number, v: number) => setF(f.map((x, k) => (k === i ? v : x)));
  const pts = [[45, 260], ...f.map((v, i) => [90 + i * w, 260 - v / top * 200]), [90 + 5 * w, 260]];
  return <Box title="Build a histogram and a frequency polygon">
    <div className="explore-grid">{['0–10', '10–20', '20–30', '30–40', '40–50'].map((c, i) => <Slide key={c} label={c} value={f[i]} min={0} max={10} onChange={(v) => set(i, v)} />)}</div>
    <Pick labels={['histogram only', 'with frequency polygon']} value={poly} onChange={setPoly} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label="Histogram of five classes">
      <line x1="40" x2="580" y1="260" y2="260" stroke={ink} />
      {f.map((v, i) => <g key={i}><rect x={45 + i * w} y={260 - v / top * 200} width={w} height={v / top * 200} fill={[sky, lime, orange, coral, lilac][i]} stroke={ink} /><text x={90 + i * w} y={252 - v / top * 200} textAnchor="middle" fontSize="13" fill={ink}>{v}</text><text x={45 + i * w} y="280" textAnchor="middle" fontSize="12" fill={ink}>{i * 10}</text></g>)}
      <text x={45 + 5 * w} y="280" textAnchor="middle" fontSize="12" fill={ink}>50</text>
      {poly === 1 && <g><polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={red} strokeWidth="3" />{pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="5" fill={yellow} stroke={ink} />)}</g>}
    </svg>
    <Say><p>Total frequency N = {f.reduce((a, b) => a + b, 0)}. The tallest bar is the class {['0–10', '10–20', '20–30', '30–40', '40–50'][f.indexOf(Math.max(...f))]}.</p><p>The polygon joins the class marks 5, 15, 25, 35, 45 at the tops of the bars and closes at 0 on both ends.</p></Say>
  </Box>;
}

/* ---------- Chapter 20: Area and perimeter ---------- */
export function HeronTriangle() {
  const [a, setA] = useState(13), [b, setB] = useState(14), [c, setC] = useState(15), s = (a + b + c) / 2, prod = s * (s - a) * (s - b) * (s - c), ok = prod > 0, A = ok ? Math.sqrt(prod) : 0;
  const k = 220 / Math.max(a, b, c), B = [80, 270], C = [80 + b * k, 270], x = (c * c - a * a + b * b) / (2 * b), y = ok ? Math.sqrt(Math.max(c * c - x * x, 0)) : 0, P = [80 + x * k, 270 - y * k];
  return <Box title="Heron’s formula">
    <Slide label="a" value={a} min={3} max={20} onChange={setA} /><Slide label="b (base)" value={b} min={3} max={20} onChange={setB} /><Slide label="c" value={c} min={3} max={20} onChange={setC} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label={`Triangle with sides ${a}, ${b}, ${c}`}>
      {ok ? <polygon points={`${B} ${C} ${P}`} fill={sky} stroke={blue} strokeWidth="2" /> : <text x="300" y="150" textAnchor="middle" fontSize="18" fill={red}>These sides do not make a triangle.</text>}
      {ok && <g><text x={(B[0] + C[0]) / 2} y="292" textAnchor="middle" fontSize="14" fill={ink}>b = {b}</text><text x={(C[0] + P[0]) / 2 + 10} y={(C[1] + P[1]) / 2} fontSize="14" fill={ink}>a = {a}</text><text x={(B[0] + P[0]) / 2 - 10} y={(B[1] + P[1]) / 2} textAnchor="end" fontSize="14" fill={ink}>c = {c}</text></g>}
      <text x="400" y="80" fontSize="16" fill={purple}>s = {f2(s)}</text><text x="400" y="110" fontSize="16" fill={purple}>A = √(s(s − a)(s − b)(s − c))</text><text x="400" y="140" fontSize="18" fontWeight="700" fill={ink}>A = {ok ? f2(A) : '—'}</text>
    </svg>
    <Say><p>{ok ? `s(s − a)(s − b)(s − c) = ${f2(s)} × ${f2(s - a)} × ${f2(s - b)} × ${f2(s - c)} = ${f2(prod)}, so the area is ${f2(A)} square units.` : 'The sum of two sides must be greater than the third side.'}</p></Say>
  </Box>;
}

export function CircleUnroll() {
  const [r, setR] = useState(7), [n, setN] = useState(8), k = 9, cx = 110, cy = 150, C = 2 * Math.PI * r, w = Math.PI * r * k / n * 2;
  return <Box title="Unroll a circle: circumference and area">
    <Slide label="Radius r" value={r} min={3} max={10} onChange={setR} /><Slide label="Number of sectors" value={n} min={4} max={24} step={2} onChange={setN} />
    <svg className="explore-canvas" viewBox="0 0 600 300" role="img" aria-label="Sectors of a circle rearranged into a near rectangle">
      {Array.from({length: n}, (_, i) => { const a1 = 2 * Math.PI * i / n, a2 = 2 * Math.PI * (i + 1) / n; return <path key={i} d={`M${cx} ${cy}L${cx + r * k * Math.cos(a1)} ${cy - r * k * Math.sin(a1)}A${r * k} ${r * k} 0 0 0 ${cx + r * k * Math.cos(a2)} ${cy - r * k * Math.sin(a2)}Z`} fill={i % 2 ? yellow : orange} stroke={ink} strokeWidth="1" />; })}
      {Array.from({length: n}, (_, i) => { const up = i % 2 === 0, x = 230 + i * w / 2, y1 = 200, y2 = 200 - r * k; return <polygon key={'s' + i} points={up ? `${x},${y1} ${x + w},${y1} ${x + w / 2},${y2}` : `${x},${y2} ${x + w},${y2} ${x + w / 2},${y1}`} fill={up ? orange : yellow} stroke={ink} strokeWidth="1" />; })}
      <text x={230 + Math.PI * r * k / 2} y="225" textAnchor="middle" fontSize="13" fill={ink}>about πr = {f2(Math.PI * r)}</text>
    </svg>
    <Say><p>Circumference = 2πr = {f2(C)}. Area = πr² = {f2(Math.PI * r * r)}.</p><p>The more sectors you use, the closer the shape gets to a rectangle of length πr and height r.</p></Say>
  </Box>;
}

/* ---------- Chapter 21: Solids ---------- */
export function CuboidNet() {
  const [l, setL] = useState(5), [b, setB] = useState(3), [h, setH] = useState(2), u = 22, x0 = 40, y0 = 30;
  const face = (x: number, y: number, w: number, hh: number, col: string, lab: string) => <g><rect x={x} y={y} width={w * u} height={hh * u} fill={col} stroke={ink} /><text x={x + w * u / 2} y={y + hh * u / 2 + 4} textAnchor="middle" fontSize="11" fill={ink}>{lab}</text></g>;
  const X1 = x0 + h * u, Y1 = y0 + h * u;
  return <Box title="Open a cuboid into its net">
    <Slide label="Length l" value={l} min={2} max={8} onChange={setL} /><Slide label="Breadth b" value={b} min={1} max={5} onChange={setB} /><Slide label="Height h" value={h} min={1} max={4} onChange={setH} />
    <svg className="explore-canvas" viewBox="0 0 600 360" role="img" aria-label={`Net of a ${l} by ${b} by ${h} cuboid`}>
      {face(X1, y0, l, h, lime, 'l × h')}{face(X1, Y1, l, b, sky, 'l × b')}{face(X1, Y1 + b * u, l, h, lime, 'l × h')}{face(X1, Y1 + b * u + h * u, l, b, sky, 'l × b')}
      {face(x0, Y1, h, b, coral, 'b × h')}{face(X1 + l * u, Y1, h, b, coral, 'b × h')}
      <text x="440" y="90" fontSize="16" fill={purple}>TSA = 2(lb + bh + hl)</text><text x="440" y="118" fontSize="16" fill={ink}>= 2({l * b} + {b * h} + {h * l}) = {2 * (l * b + b * h + h * l)}</text><text x="440" y="160" fontSize="16" fill={purple}>V = lbh = {l * b * h}</text>
    </svg>
    <Say><p>Six faces in three matching pairs: two l × b (blue), two l × h (green) and two b × h (red). Their total is the surface area {2 * (l * b + b * h + h * l)}.</p></Say>
  </Box>;
}

/* ---------- Chapter 23: Standard angles ---------- */
export function StandardAngles() {
  const angles = [0, 30, 45, 60, 90], [k, setK] = useState(2), d = angles[k], t = d * Math.PI / 180, R = 220, O = [80, 290];
  const sinT = ['0', '1/2', '1/√2', '√3/2', '1'][k], cosT = ['1', '√3/2', '1/√2', '1/2', '0'][k], tanT = ['0', '1/√3', '1', '√3', 'not defined'][k];
  const P = [O[0] + R * Math.cos(t), O[1] - R * Math.sin(t)];
  return <Box title="Standard angles on a circle of radius 1">
    <Pick labels={angles.map((a) => `${a}°`)} value={k} onChange={setK} />
    <svg className="explore-canvas" viewBox="0 0 600 310" role="img" aria-label={`At ${d} degrees: sin ${sinT}, cos ${cosT}`}>
      <line x1={O[0]} y1={O[1]} x2={O[0] + R + 20} y2={O[1]} stroke={ink} /><line x1={O[0]} y1={O[1]} x2={O[0]} y2={O[1] - R - 15} stroke={ink} />
      <path d={`M${O[0] + R} ${O[1]}A${R} ${R} 0 0 0 ${O[0]} ${O[1] - R}`} fill="none" stroke={grey} strokeWidth="2" />
      <line x1={O[0]} y1={O[1]} x2={P[0]} y2={P[1]} stroke={purple} strokeWidth="3" />
      <line x1={P[0]} y1={P[1]} x2={P[0]} y2={O[1]} stroke={red} strokeWidth="4" /><line x1={O[0]} y1={O[1]} x2={P[0]} y2={O[1]} stroke={green} strokeWidth="4" />
      <circle cx={P[0]} cy={P[1]} r="6" fill={yellow} stroke={ink} />
      <text x="360" y="80" fontSize="18" fill={red}>sin {d}° = {sinT}</text><text x="360" y="115" fontSize="18" fill={green}>cos {d}° = {cosT}</text><text x="360" y="150" fontSize="18" fill={purple}>tan {d}° = {tanT}</text>
      <text x="360" y="195" fontSize="14" fill={ink}>height {f2(Math.sin(t))}, base {f2(Math.cos(t))}</text>
    </svg>
    <Say><p>The red height is sin θ and the green base is cos θ, because the radius (hypotenuse) is 1.</p><p>{k === 4 ? 'At 90° the base is 0, so tan 90° = height ÷ 0 is not defined.' : `tan ${d}° = height ÷ base = ${tanT}.`}</p></Say>
  </Box>;
}

/* ---------- Chapter 26: Plotting points ---------- */
export function PointPlotter() {
  const [x, setX] = useState(3), [y, setY] = useState(2), {sx, sy, grid} = frame(-6, 6, -5, 5);
  const q = x === 0 && y === 0 ? 'the origin' : x === 0 ? 'the y-axis' : y === 0 ? 'the x-axis' : x > 0 ? (y > 0 ? 'quadrant I' : 'quadrant IV') : (y > 0 ? 'quadrant II' : 'quadrant III');
  return <Box title="Plot a point and find its quadrant">
    <Slide label="x (abscissa)" value={x} min={-6} max={6} onChange={setX} show={f2(x)} /><Slide label="y (ordinate)" value={y} min={-5} max={5} onChange={setY} show={f2(y)} />
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label={`Point (${x}, ${y}) in ${q}`}>
      {grid}
      <text x={sx(3)} y={sy(4)} fontSize="15" fill="#7c8aa0" textAnchor="middle">I (+, +)</text><text x={sx(-3)} y={sy(4)} fontSize="15" fill="#7c8aa0" textAnchor="middle">II (−, +)</text>
      <text x={sx(-3)} y={sy(-4)} fontSize="15" fill="#7c8aa0" textAnchor="middle">III (−, −)</text><text x={sx(3)} y={sy(-4)} fontSize="15" fill="#7c8aa0" textAnchor="middle">IV (+, −)</text>
      <line x1={sx(x)} y1={sy(y)} x2={sx(x)} y2={sy(0)} stroke={red} strokeDasharray="5 4" strokeWidth="2" /><line x1={sx(x)} y1={sy(y)} x2={sx(0)} y2={sy(y)} stroke={green} strokeDasharray="5 4" strokeWidth="2" />
      <circle cx={sx(x)} cy={sy(y)} r="7" fill={yellow} stroke={ink} strokeWidth="2" />
      <text x={sx(x) + 10} y={sy(y) - 10} fontSize="15" fontWeight="700" fill={purple}>({f2(x)}, {f2(y)})</text>
    </svg>
    <Say><p>The point ({f2(x)}, {f2(y)}) is in {q}.</p><p>Distance from the x-axis = |y| = {Math.abs(y)}. Distance from the y-axis = |x| = {Math.abs(x)}.</p></Say>
  </Box>;
}

/* ---------- Chapter 28: Distance formula ---------- */
export function DistanceTriangle() {
  const [a, setA] = useState([1, 2]), [b, setB] = useState([4, 6]), {sx, sy, grid} = frame(-6, 6, -5, 7);
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.sqrt(dx * dx + dy * dy), sq = dx * dx + dy * dy, exact = Number.isInteger(d) ? String(d) : `√${sq} ≈ ${f2(d)}`;
  return <Box title="Distance between two points">
    <div className="explore-grid"><Slide label="x₁" value={a[0]} min={-6} max={6} onChange={(v) => setA([v, a[1]])} show={f2(a[0])} /><Slide label="y₁" value={a[1]} min={-5} max={7} onChange={(v) => setA([a[0], v])} show={f2(a[1])} />
      <Slide label="x₂" value={b[0]} min={-6} max={6} onChange={(v) => setB([v, b[1]])} show={f2(b[0])} /><Slide label="y₂" value={b[1]} min={-5} max={7} onChange={(v) => setB([b[0], v])} show={f2(b[1])} /></div>
    <svg className="explore-canvas" viewBox="0 0 600 340" role="img" aria-label={`Distance ${exact}`}>
      {grid}
      <line x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(a[1])} stroke={red} strokeWidth="3" /><line x1={sx(b[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} stroke={orange} strokeWidth="3" />
      <line x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} stroke={purple} strokeWidth="3" />
      <circle cx={sx(a[0])} cy={sy(a[1])} r="6" fill={yellow} stroke={ink} /><circle cx={sx(b[0])} cy={sy(b[1])} r="6" fill={yellow} stroke={ink} />
      <text x={sx(a[0]) - 8} y={sy(a[1]) + 18} fontSize="14" textAnchor="end" fill={ink}>A</text><text x={sx(b[0]) + 8} y={sy(b[1]) - 8} fontSize="14" fill={ink}>B</text>
      <text x={(sx(a[0]) + sx(b[0])) / 2} y={sy(a[1]) + (dy >= 0 ? 18 : -8)} fontSize="13" textAnchor="middle" fill={red}>{f2(Math.abs(dx))}</text>
      <text x={sx(b[0]) + (dx >= 0 ? 8 : -8)} y={(sy(a[1]) + sy(b[1])) / 2} fontSize="13" textAnchor={dx >= 0 ? 'start' : 'end'} fill="#b26a00">{f2(Math.abs(dy))}</text>
    </svg>
    <Say><p>AB = √(({f2(b[0])} − {f2(a[0])})² + ({f2(b[1])} − {f2(a[1])})²) = √({dx * dx} + {dy * dy}) = {exact}.</p><p>The red run and the orange rise are the legs of a right triangle. AB is its hypotenuse.</p></Say>
  </Box>;
}
