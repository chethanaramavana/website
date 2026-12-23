const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript');
function compile(file){return ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;}
const publicPaths=['/cbse/grade-10','/cbse/grade-10/all-chapters','/cbse/grade-10/mcq','/cbse/grade-10/ch-1','/icse/grade-6','/previous-papers','/notes/polynomials','/notes/g12-integrals','/cbse/grade-12/integrals','/cbse/grade-11/practice/ch-9','/cbse/grade-10/complete-package','/cbse/grade-12/board-package','/icse/grade-10/complete-package','/jee/package','/maths-basics/foundations','/maths-basics/grade-10','/cbse/grade-11/straight-lines-worksheet','/cbse/grade-11/ch-2/free-paper'];
let authCalls=0;
const middleware={};
vm.runInNewContext(compile('middleware.ts'),{exports:middleware,URL,require:name=>name==='next/server'?{NextResponse:{next:()=>({kind:'next'}),redirect:()=>({kind:'redirect'})}}:{getGoogleUserFromCookieHeader:async()=>{authCalls++;return null;},safeReturnTo:s=>s}});
const request=path=>{const u=new URL(path,'https://ramavanamath.com');return{nextUrl:u,url:u.href,headers:new Headers()};};

async function unit(){
  for(const path of [...publicPaths,'/cbse/grade-10/ch-2/mcq','/cbse/grade-8/ch-5/worksheet','/maths-basics/foundations/numbers','/maths-basics/foundations/addition-subtraction'])assert.equal((await middleware.middleware(request(path))).kind,'next',path);
  assert.equal(authCalls,0,'Public browsing never requires authentication');
  for(const path of ['/cbse/grade-10/ch-9?paper=01','/cbse/grade-12/integrals/papers/integrals-pdf-board-01'])assert.equal((await middleware.middleware(request(path))).kind,'redirect',path);
  let fetched=0;
  const effects=[],types={};vm.runInNewContext(compile('lib/basics-types.ts'),{exports:types});
  const hook={};
  vm.runInNewContext(compile('app/maths-basics/use-progress.ts'),{exports:hook,URL,window:{location:{href:'https://ramavanamath.com/maths-basics/foundations/numbers'}},require:name=>name==='react'?{useRef:v=>({current:v}),useState:v=>[typeof v==='function'?v():v,()=>{}],useEffect:fn=>effects.push(fn)}:types,fetch:()=>{fetched++;throw Error('Anonymous practice must not call an account API');}});
  const practice=hook.useBasicsProgress('numbers','','foundations',10);effects.forEach(fn=>fn());
  practice.update(s=>({...s,submitted:true}));assert.equal(await practice.flush(),true);assert.equal(fetched,0);
  const catalog={},access={},owned=new Set();vm.runInNewContext(compile('lib/basics-catalog.ts'),{exports:catalog});
  const db={prepare:()=>({bind:(_user,id)=>({first:async()=>owned.has(id)?{id:'purchase'}:null})})};
  vm.runInNewContext(compile('lib/basics-access.ts'),{exports:access,require:name=>name==='./basics-catalog'?catalog:name==='./grade10-package-access'?{hasGrade10Package:async()=>false}:{getDatabase:()=>db,isAdmin:()=>false}});
  const student={userId:'test:unpaid',email:'unpaid@example.invalid',displayName:'Test'};
  assert.equal(await access.canOpenBasics(student,'numbers'),true);
  assert.equal(await access.canOpenBasics(student,'addition-subtraction'),false);
  assert.equal(await access.canBuyBasics(student,'maths-basics-5-8'),true);
  assert.equal(await access.canBuyBasics(student,'maths-basics-9-10'),false);
  assert.equal(await access.canBuyBasics(student,'unknown'),false);
  owned.add('maths-basics-5-8');
  assert.equal(await access.canOpenBasics(student,'addition-subtraction'),true);
  assert.equal(await access.canBuyBasics(student,'maths-basics-9-10'),true);
  assert.equal(await access.canOpenBasics(student,'identities','grade-9'),false);
  owned.add('maths-basics-9-10');
  assert.equal(await access.canOpenBasics(student,'identities','grade-9'),true);
}

async function http(base){
  const get=async path=>{try{return await fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(20000)});}catch(e){throw Error(`${path}: ${e.message}`);}};
  for(const path of publicPaths)assert.equal((await get(path)).status,200,path);
  const grade=await(await get('/cbse/grade-10')).text();assert.ok((grade.match(/href="\/notes\//g)||[]).length>=10,'All chapter notes visible to visitors');
  for(const path of ['/cbse/grade-10/ch-2/mcq','/icse/grade-6/ch-1/mcq']){const r=await get(path);assert.equal(r.status,200,path);const html=await r.text();assert.ok(html.includes('Sign in with Google to purchase'));assert.ok(!html.includes('class="fq-question"'),'Paid questions withheld');}
  const basics=await get('/maths-basics/foundations/numbers');assert.equal(basics.status,200);assert.ok(!(await basics.text()).includes('Sign in to continue'));
  const course=await get('/maths-basics/foundations/addition-subtraction');assert.equal(course.status,200);const intro=await course.text();assert.ok(intro.includes('Sign in to buy'));assert.ok(!intro.includes('Your turn'),'Paid Basics exercises withheld');
  const sheet=await(await get('/cbse/grade-6/ch-9/worksheet')).text();assert.ok(sheet.includes('Unlock the full worksheet'));assert.ok(sheet.includes('q1'));assert.ok(!/id="q(?:4|5|30)"/.test(sheet),'Paid worksheet exposes preview only');
  const freeSheet=await(await get('/cbse/grade-8/ch-5/worksheet')).text();assert.ok(freeSheet.includes('id="q4"')&&!freeSheet.includes('Unlock the full worksheet'),'Existing free worksheet stays fully public');
  for(const path of ['/cbse/grade-10/ch-9?paper=01','/cbse/grade-12/integrals/papers/integrals-pdf-board-01','/student','/teacher']){const r=await get(path);assert.ok([302,303,307,308].includes(r.status),path);assert.ok(r.headers.get('location')?.includes('/login')||r.headers.get('location')?.includes('/api/auth'),path);}
  for(const path of ['/api/free-quiz','/api/razorpay/order','/api/submissions/start','/api/basics/progress']){
    const send=()=>fetch(new URL(path,base),{method:'POST',headers:{origin:new URL(base).origin,'content-type':'application/json',connection:'close'},body:'{}',signal:AbortSignal.timeout(20000)});
    let r=await send();let body=await r.text();
    // Wrangler can restart on the first cold module load; POST is not retried
    // automatically. Only this explicit local restart is safe to retry here.
    if(new URL(base).hostname==='127.0.0.1'&&r.status===503&&body.includes('worker restarted')){r=await send();body=await r.text();}
    assert.ok([401,403].includes(r.status),`${path}: ${r.status} ${body.slice(0,150)}`);
  }
  // Production dev-login and forged-cookie checks live in
  // check-public-notes.cjs --production; keep that suite part of release checks.
}
(async()=>{await unit();if(process.argv[2])await http(process.argv[2]);console.log('PASS: public folders, notes, previews and anonymous Basics; paid content and account APIs remain protected');})().catch(e=>{console.error(e);process.exitCode=1});
