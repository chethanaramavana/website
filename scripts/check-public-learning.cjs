// Anonymous HTTP checks: discovery pages, indexable puzzle solutions, substantive
// lesson text and the boundary between public browsing and paid product access.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
require.extensions['.ts']=(module,file)=>module._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {chaptersByBoard}=require('../lib/chapter-lists.ts');
const {publicNotes,publicNotePath}=require('../lib/public-notes.ts');
const {sampleLessons}=require('../lib/sample-lessons.ts');
const base=process.argv[2]||'http://127.0.0.1:3000';
async function response(path){return fetch(base+path,{redirect:'manual'});}
async function html(path){const res=await response(path);assert.equal(res.status,200,path);return res.text();}
const visible=source=>source.replace(/<(script|style|svg|math)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&[^;]+;/g,' ').replace(/\s+/g,' ').trim();
(async()=>{
  const sitemap=await html('/sitemap.xml');
  for(const path of ['/maths-basics','/cbse','/icse']){await html(path);assert.ok(sitemap.includes(`https://ramavanamath.com${path}</loc>`),path);}
  let classes=0;
  for(const board of ['CBSE','ICSE'])for(const [grade,chapters]of Object.entries(chaptersByBoard[board])){
    if(!chapters.length)continue;
    const path=`/${board.toLowerCase()}/grade-${grade}`;const page=await html(path);
    assert.ok(sitemap.includes(`https://ramavanamath.com${path}</loc>`));
    for(const title of chapters)assert.ok(visible(page).includes(title),`${path}: ${title}`);
    for(const note of publicNotes.filter(n=>board==='CBSE'&&n.grade===Number(grade)))assert.ok(page.includes(publicNotePath(note)),`${path}: free notes`);
    classes++;
  }
  for(const path of ['/cbse/grade-10/ch-1/mcq','/cbse/grade-12/ch-1/mcq']){
    const page=await html(path);assert.ok(page.includes('No sign-in'));assert.ok(page.includes('Submit and see results'));assert.ok(!page.includes('Sign in with Google to start'));
  }
  for(const path of ['/cbse/grade-10/ch-9?paper=01','/cbse/grade-10/ch-15?paper=1']){
    const res=await response(path);assert.ok([302,303,307,308].includes(res.status),`Protected: ${path}`);assert.ok(res.headers.get('location')?.includes('/login'));
  }
  for(const path of ['/cbse/grade-10/mcq','/cbse/grade-10/ch-2/mcq','/icse/grade-6/ch-1/mcq','/cbse/grade-10/complete-package','/cbse/grade-8/ch-5/worksheet','/cbse/grade-12/integrals','/cbse/grade-11/practice/ch-9','/jee/package','/previous-papers','/notes/polynomials','/notes/g12-integrals','/cbse/grade-11/straight-lines-worksheet','/cbse/grade-11/ch-2/free-paper']) await html(path);
  for(const path of ['/cbse/grade-10/ch-2/mcq','/icse/grade-6/ch-1/mcq']){
    const page=await html(path);assert.ok(page.includes('Sign in with Google to purchase'));assert.ok(!page.includes('Submit and see results'));assert.ok(!page.includes('class="fq-question"'),'Paid questions must not be public');
  }
  const hub=await html('/puzzles-and-facts');assert.ok(!hub.includes('Loading problems'));
  const links=[...new Set([...hub.matchAll(/href="(\/puzzles-and-facts\/\d+)"/g)].map(m=>m[1]))];
  assert.ok(links.length>=3,'Current and earlier problem pages');
  for(const path of links){const page=await html(path);assert.ok(page.includes('Full solution'));assert.ok(!page.includes('solution has not been released'));assert.ok(sitemap.includes(`https://ramavanamath.com${path}</loc>`));}
  assert.equal((await response('/puzzles-and-facts/99999')).status,404);
  const wordCounts=[];
  for(const path of [...sampleLessons.map(l=>`/sample-learning/${l.slug}`),'/maths-around-us/1','/maths-around-us/2','/maths-around-us/3']){
    const page=await html(path),main=page.split('<main')[1]?.split('</main>')[0]||'';
    const text=visible(main),words=text.split(/\s+/).filter(Boolean).length;
    assert.ok(words>=600,`${path}: ${words} words`);assert.ok(text.includes('Common mistakes'),path);
    assert.ok((text.match(/Worked example/gi)||[]).length>=2,path);wordCounts.push({path,words});
  }
  for(const note of publicNotes){const page=await html(publicNotePath(note));const tips=page.split('id="exam-tips-title"')[1]?.split('</section>')[0];assert.ok(tips,publicNotePath(note));assert.equal((tips.match(/<li\b/g)||[]).length,3,publicNotePath(note));}
  console.log(JSON.stringify({publicClasses:classes,puzzlePages:links.length,wordCounts,examTipChapters:publicNotes.length,paidAccess:'protected'},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
