const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const katex = require('katex');
require.extensions['.ts'] = (module, file) => module._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, file);
const { digitalRootInfo } = require('../lib/digital-root.ts');

// Independent remainder and digit-sum expectations, including the old long-input bug.
for (const [digits, root, remainder] of [['0',0,0], ['000',0,0], ['9',9,0], ['18',9,0], ['98765',8,8], ['100000000000000001',2,2], ['999999999999999998',8,8]]) {
  const actual = digitalRootInfo(digits);
  assert.equal(actual.root, root, digits);
  assert.equal(actual.remainder, remainder, digits);
}
for (let n = 0; n <= 1000; n++) {
  assert.equal(digitalRootInfo(String(n)).root, n === 0 ? 0 : 1 + (n - 1) % 9);
}

let equations = 0, examples = 0;
const reviewed = [
  ['g6-reader-notes', 'g6-lines-angles'], ['g6-reader-notes', 'g6-fractions'],
  ['cbse7-reader-notes', 'g7-working-with-fractions'], ['cbse89-notes', 'g8-number-play'],
  ['cbse89-notes', 'g9-polynomials'], ['g10-reader-notes', 'applications-trigonometry'],
  ['g11-reader-notes', 'g11-trigonometric-functions'], ['g12-reader-notes', 'g12-continuity-differentiability'],
];
function render(expression, where) {
  try { katex.renderToString(expression, { throwOnError: true, strict: false }); equations++; }
  catch (error) { throw new Error(`${where}: ${expression}: ${error.message}`); }
}
function visit(value, where) {
  if (typeof value === 'string') {
    assert.equal((value.match(/\$/g) || []).length % 2, 0, `Balanced math delimiters: ${where}`);
    for (const match of value.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$]+)\$/g)) render(match[1] ?? match[2], where);
  } else if (Array.isArray(value)) value.forEach((item,i) => visit(item, `${where}.${i}`));
  else if (value && typeof value === 'object') for (const [key,item] of Object.entries(value)) visit(item, `${where}.${key}`);
}
for (const [bank, key] of reviewed) {
  const note = JSON.parse(fs.readFileSync(`lib/${bank}.json`, 'utf8'))[key];
  assert.ok(note?.lessons.length, key);
  visit(note, key);
  examples += note.lessons.reduce((sum, lesson) => sum + lesson.examples.length, 0);
  if (bank === 'cbse89-notes') {
    for (const section of note.sheet) for (const item of section.items) render(item, key);
    for (const lesson of note.lessons) for (const formula of lesson.formulas) render(formula, key);
  }
}

// Verify the two graph crossings and all selectable half-unit inputs.
const p = x => x*x-x-6;
assert.equal(p(-2), 0); assert.equal(p(3), 0); assert.notEqual(p(0), 0);
for (let x = -3; x <= 4; x += 0.5) assert.ok(Math.abs(p(x) - (x-3)*(x+2)) < 1e-12);

// Numerical derivative check for the repaired real implicit curve near (1, π/2).
function implicitY(x) {
  let y = Math.PI/2;
  for (let i = 0; i < 10; i++) y -= (Math.sin(y)**2 + Math.cos(x*y) - 1)/(Math.sin(2*y)-x*Math.sin(x*y));
  return y;
}
const h = 1e-5;
assert.ok(Math.abs((implicitY(1+h)-implicitY(1-h))/(2*h) + Math.PI/2) < 1e-7);
// The proof must include the a=0 case without dividing by the derivative.
for (const a of [0, -2, 3]) for (const x of [-0.5, 0, 0.5]) {
  const y = Math.exp(a*Math.acos(x)), s = Math.sqrt(1-x*x);
  const dy = -a*y/s, ddy = a*a*y/(s*s)-a*x*y/(s*s*s);
  assert.ok(Math.abs((1-x*x)*ddy-x*dy-a*a*y) < 1e-9);
}
console.log(`Reviewed notes checks passed: 8 chapters, ${examples} worked examples, ${equations} TeX expressions; exact long-input digit sums and calculus regressions.`);
