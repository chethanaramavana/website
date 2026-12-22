const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
function load(file) {
  const source = fs.readFileSync(file, 'utf8').replaceAll('import.meta.env.DEV', 'false');
  const exports = {};
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, { exports });
  return exports;
}
const p = load('lib/advertising-policy.ts');
const prefs = load('lib/privacy-preferences.ts');
const granted = { cmpReady: true, storageConsent: true, googleVendorConsent: true, withdrawn: false, globalPrivacyControl: false };
assert.equal(p.advertisingPolicy.approvedByAdSense, false);
assert.equal(p.advertisingPolicy.certifiedCmpConfigured, false);
assert.equal(p.advertisingPolicy.personalizedAds, false);
assert.equal(p.advertisingPolicy.autoAds, false);
assert.equal(p.childAdAttributes['data-tag-for-age-treatment'], '1');
for (const path of ['/maths-around-us/1', '/sample-learning/equivalent-fractions']) {
  assert.equal(p.isAdvertisingArticle(path), true);
  for (const consent of [granted, { ...granted, storageConsent: false }, { ...granted, withdrawn: true }, { ...granted, cmpReady: false }, { ...granted, globalPrivacyControl: true }]) assert.equal(p.canRequestAdvertising(path, consent), false);
}
for (const path of ['/', '/login', '/teacher', '/student', '/free-notes/cbse/grade-10/polynomials', '/cbse/grade-10/ch-1/mcq', '/cbse/grade-10/ch-2/mcq', '/sample-learning/equivalent-fractions/checkout', '/maths-around-us/1?paper=01']) {
  assert.equal(p.isAdvertisingArticle(path), false, path);
  assert.equal(p.canRequestAdvertising(path, granted), false, path);
}
for (const value of [null, '', 'invalid', '{}', '{"version":2,"analytics":true}', '{"version":1,"analytics":"true"}']) assert.equal(prefs.readPrivacyPreferences(value).analytics, false);
assert.equal(prefs.readPrivacyPreferences('{"version":1,"analytics":true}').analytics, true);
const csp = p.advertisingHoldCsp;
for (const domain of ['pagead2.googlesyndication.com', 'googleads.g.doubleclick.net', 'tpc.googlesyndication.com', 'fundingchoicesmessages.google.com']) assert.ok(!csp.includes(domain));
assert.ok(csp.includes('https://checkout.razorpay.com'));
assert.ok(!csp.includes('unsafe-eval'));

// Exercise the actual analytics effect with browser substitutes: no requests or
// identifier writes before permission; withdrawal and privacy signals win.
function analyticsEffect({ saved = null, dnt = false, gpc = false, unavailable = false } = {}) {
  const handlers = {}, calls = [], writes = [];
  const storage = new Map();
  const navigator = { doNotTrack: dnt ? '1' : '0', globalPrivacyControl: gpc, userAgent: 'Mobile' };
  const localStorage = { getItem() { if (unavailable) throw Error('blocked'); return saved; } };
  const sessionStorage = { getItem: k => storage.get(k) ?? null, setItem: (k,v) => { writes.push(k); storage.set(k,v); }, removeItem: k => storage.delete(k) };
  let cleanup;
  const requireStub = name => {
    if (name === 'react') return { useEffect: fn => { cleanup = fn(); }, useRef: value => ({ current: value }) };
    if (name === 'next/navigation') return { usePathname: () => '/sample-learning/percentages' };
    if (name === '@/lib/privacy-preferences') return prefs;
    if (name === '@/lib/analytics') return { analyticsDay: () => '2026-12-22', analyticsPath: value => value };
    throw Error(name);
  };
  const events = { addEventListener: (name, fn) => { handlers[name] = fn; }, removeEventListener: name => { delete handlers[name]; } };
  const exports = {};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync('app/website-analytics.tsx', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, {
    exports, require: requireStub, navigator, localStorage, sessionStorage,
    document: { ...events, visibilityState: 'visible', referrer: '' }, window: events,
    crypto: require('node:crypto').webcrypto, location: { search: '' }, URLSearchParams, URL, AbortController,
    fetch: (url, options) => { calls.push({ url, options }); return Promise.resolve(); },
  });
  exports.default();
  return { calls, writes, storage, setSaved: value => { saved = value; }, notify: () => handlers[prefs.privacyPreferenceEvent]?.(), visible: () => handlers.visibilitychange?.(), cleanup: () => cleanup?.() };
}
const effect = analyticsEffect();
assert.equal(effect.calls.length, 0); assert.equal(effect.writes.length, 0);
effect.setSaved('{"version":1,"analytics":true}'); effect.notify();
assert.equal(effect.calls.length, 1);
assert.equal(effect.calls[0].options.headers['x-rmc-analytics-consent'], '1');
assert.ok(effect.storage.has('rmc_analytics'));
effect.setSaved('{"version":1,"analytics":false}'); effect.notify(); effect.visible();
assert.equal(effect.calls.length, 1); assert.equal(effect.storage.has('rmc_analytics'), false);
effect.cleanup();
for (const options of [{ dnt:true }, { gpc:true }, { unavailable:true }]) {
  const blocked = analyticsEffect({ saved:'{"version":1,"analytics":true}', ...options });
  blocked.notify(); blocked.visible();
  assert.equal(blocked.calls.length, 0); assert.equal(blocked.writes.length, 0); blocked.cleanup();
}

async function live(base) {
  for (const path of ['/', '/privacy-policy', '/maths-around-us/1', '/sample-learning/equivalent-fractions', '/free-notes', '/cbse/grade-10/ch-1/mcq']) {
    const response = await fetch(new URL(path, base));
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /Content-Security-Policy/i, path);
    assert.match(html, /script-src[^>]+checkout\.razorpay\.com/, path);
    assert.ok(!/<script[^>]+src=["'][^"']*(?:googlesyndication|doubleclick|fundingchoices)/i.test(html), path);
    assert.ok(!/<ins[^>]+class=["']adsbygoogle/i.test(html), path);
    if (path === '/privacy-policy') {
      assert.match(html, /Reject optional statistics/);
      assert.match(html, /Advertising is currently off/);
      assert.match(html, /22 December 2026/);
    }
  }
  const noConsent = await fetch(new URL('/api/analytics', base), { method: 'POST', headers: { origin: new URL(base).origin, 'content-type': 'application/json' }, body: '{}' });
  assert.equal(noConsent.status, 204, 'No consent: no collection, even for old clients');
}
(async () => { if (process.argv[2]) await live(process.argv[2]); console.log('PASS: advertising holds, child treatment, exclusions, default-deny preferences' + (process.argv[2] ? ', public HTML and analytics endpoint' : '')); })().catch(e => { console.error(e); process.exitCode = 1; });
