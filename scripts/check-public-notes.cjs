// Anonymous HTTP checks for the public-notes boundary, sitemap and protected products.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);
const { publicNotes, publicNotePath } = require('../lib/public-notes.ts');
const base = process.argv[2] || 'http://localhost:3000';
const production = process.argv.includes('--production');
async function get(path, options = {}) {
  return fetch(new URL(path, base), { redirect: 'manual', ...options });
}
(async () => {
  assert.equal(publicNotes.length, 14);
  assert.equal(new Set(publicNotes.map(publicNotePath)).size, 14);
  for (let grade = 6; grade <= 12; grade++) assert.equal(publicNotes.filter(n => n.grade === grade).length, 2);
  const index = await get('/free-notes');
  assert.equal(index.status, 200);
  const listing = await index.text();
  const sitemapResponse = await get('/sitemap.xml');
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  for (const path of ['/free-notes', ...publicNotes.map(publicNotePath)]) {
    assert.ok(sitemap.includes(`https://ramavanamath.com${path}</loc>`), `Sitemap: ${path}`);
  }
  for (const note of publicNotes) {
    const path = publicNotePath(note);
    assert.ok(listing.includes(path), `Index link: ${path}`);
    const res = await get(path);
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assert.ok(html.includes(note.title), `Chapter title: ${path}`);
    assert.ok(html.includes('ir-lesson') || html.includes('study-concepts-page'), `Full notes: ${path}`);
    assert.ok(!html.includes('Notes are being prepared.'), `Existing notes: ${path}`);
    assert.ok(html.includes(`https://ramavanamath.com${path}`), `Canonical: ${path}`);
    assert.ok(html.includes('Practise this chapter with our 30-question MCQ test'), `Paid practice link: ${path}`);
    assert.ok(html.includes(`/cbse/grade-${note.grade}/ch-${note.chapter}/mcq`), `Correct chapter MCQ: ${path}`);
  }
  for (const path of ['/free-notes/cbse/grade-10/not-a-chapter', '/free-notes/icse/grade-6/fractions', '/free-notes/cbse/grade-5/fractions']) {
    assert.equal((await get(path)).status, 404, path);
  }
  for (const path of ['/cbse/grade-10/ch-9?paper=01']) {
    const res = await get(path);
    assert.ok([302, 303, 307, 308].includes(res.status), `Requires sign-in: ${path} (${res.status})`);
    assert.ok(res.headers.get('location')?.includes('/login'), `Login destination: ${path}`);
  }
  for (const path of ['/notes/polynomials','/notes/g12-integrals','/previous-papers','/cbse/grade-10/complete-package','/cbse/grade-12/board-package']) assert.equal((await get(path)).status,200,path);
  if (production) {
    assert.equal((await get('/dev-login')).status, 404);
    assert.equal((await get('/api/dev/login', { method: 'POST' })).status, 404);
    const mocked = await get('/cbse/grade-10/ch-2/mcq', { headers: { cookie: 'rmc_local_preview=teacher' } });
    assert.equal(mocked.status,200);
    const mockHtml=await mocked.text();
    assert.ok(mockHtml.includes('Sign in with Google to purchase')&&!mockHtml.includes('class="fq-question"'), 'Production ignores mock cookie and exposes only product information');
    assert.ok([401, 403].includes((await get('/api/teacher/analytics')).status));
  }
  console.log(`Public notes checks passed: 14 full notes, index, sitemap, invalid URLs and protected products${production ? ', production mock guards' : ''}.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
