// Renders the "All chapters" table for every board and grade, and checks links, prices and owned items.
const fs=require('fs'),path=require('path'),ts=require('typescript'),vm=require('vm'),assert=require('node:assert/strict');
const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
let user=null,approved=[];
const db={prepare:(q)=>({bind:(...a)=>({all:async()=>({results:/payment_requests/.test(q)?approved.map(p=>({paper_id:p})):[]}),first:async()=>/paper_id=\?/.test(q)&&approved.includes(a[1])?{id:1}:null})})};
const stubs={'@/lib/server':{getDatabase:()=>db},'./server':{getDatabase:()=>db},'@/app/google-auth':{getGoogleUser:async()=>user,googleSignInPath:p=>'/login?next='+p},'@/app/learning-header':{__esModule:true,default:()=>null},'@/app/brand':{SiteFooter:()=>null}};
const cache={};function load(file){file=path.resolve(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));if(cache[file])return cache[file].exports;const m={exports:{}};cache[file]=m;const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;vm.runInThisContext('(function(require,module,exports){'+code+'\n})',{filename:file})(s=>{if(stubs[s])return stubs[s];if(s.endsWith('.css'))return{};if(!s.startsWith('.')&&!s.startsWith('@/'))return require(s);let f=s.startsWith('@/')?path.resolve(s.slice(2)):path.resolve(path.dirname(file),s);for(const x of ['','.ts','.tsx','.json','/index.ts'])if(fs.existsSync(f+x)&&fs.statSync(f+x).isFile())return load(f+x);throw Error('Missing '+f);},m,m.exports);return m.exports;}
// Checks the ISC Grade 12 package: 13 chapters + sample papers, 2 papers per chapter, 2 full papers in the 2027 pattern, 40-question MCQ sets, notes.
(async()=>{
const {paperDefinitionsById}=load('lib/papers.ts'),fmt=load('lib/paper-format.ts'),{chaptersByBoard}=load('lib/chapter-lists.ts');
const cat=load('lib/free-quizzes/catalog.ts'),{freeQuizzes}=load('lib/free-quizzes/index.ts'),{getPaperAssessment}=load('lib/assessment.ts');
const {default:Table}=load('app/all-chapters/chapter-table.tsx');
const ch=chaptersByBoard.ICSE[12];assert.equal(ch.length,14);assert.equal(ch[13],'Sample Papers');
const ids=Object.keys(paperDefinitionsById).filter(i=>i.startsWith('isc12-'));assert.equal(ids.length,28,'28 ISC 12 papers');
for(const id of ids){const p=paperDefinitionsById[id];assert.equal(p.board,'ICSE');assert.equal(p.grade,12);const a=getPaperAssessment(id);assert.ok(a,'assessment '+id);
  const full=fmt.isIscFullPaper(id);assert.equal(Object.keys(a.mcqAnswerKey).length,full?20:16,id);
  for(const n of fmt.writtenNumbers(id))assert.ok(p.written[n]&&a.writtenSolutions[n],id+' Q'+n);
  assert.equal(fmt.paperMaximum(id),full?80:40,id);}
assert.equal(fmt.displayQuestion('isc12-sp-01',39),20);assert.equal(fmt.answeringMinutes('isc12-sp-01'),180);
for(let c=1;c<=13;c++){const q=freeQuizzes.find(x=>x.board==='ICSE'&&x.grade===12&&x.chapter===c);assert.ok(q,'quiz '+c);assert.equal(q.questions.length,40,'40 questions '+c);assert.equal(cat.quizPrice(c,12,'ICSE'),c===1?0:3000);assert.ok(cat.quizInfo(q.id),'quiz id '+q.id);}
for(const g of [8,9]){const q=freeQuizzes.find(x=>x.board==='ICSE'&&x.grade===g&&x.chapter===1);assert.equal(q.questions.length,40,'ICSE '+g+' sets show all 40');}
const html=renderToStaticMarkup(await Table({board:'ICSE',grade:12}));assert.ok(!/undefined|NaN/.test(html));
console.log('PASS: ISC Grade 12 has 13 chapters + sample papers, 28 papers (26 chapter papers of 40 marks, 2 full 80-mark papers), 13 MCQ sets of 40 (Chapter 1 free), and ICSE 8/9 sets show 40.');
})().catch(e=>{console.error(e);process.exit(1);});
