const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const assert = require('node:assert/strict');
function load(file, dependencies) {
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
  vm.runInNewContext(code, {exports, Request, Response, URL, Date, console, require: name => { assert.ok(name in dependencies, name); return dependencies[name]; }});
  return exports;
}
const g12 = {g12PracticeChapter:n=>n>=1&&n<=13?{number:n,title:'Chapter'}:null,g12PracticeChapters:[],g12PracticeReady:new Set()};
const catalog = load('lib/free-quizzes/catalog.ts', {'../g12-practice-catalog':g12});
let paid=false, bundle=false, paidAmount;
const access=load('lib/mcq-access.ts', {
  '@/lib/free-quizzes/catalog':catalog,
  '@/lib/server':{isAdmin:u=>u.teacher,getDatabase:()=>({prepare:sql=>{assert(sql.includes('amount_paise > 0'));return{bind:()=>({first:async()=>paid&&(paidAmount===undefined||paidAmount>0)?{id:'paid'}:null})};}})},
  './grade10-package-access':{hasGrade10Package:async()=>bundle},
  './grade12-package-access':{hasGrade12Package:async()=>false},
  './icse10-package-access':{hasIcse10Package:async()=>false}
});
(async()=>{
  for(let n=1;n<=14;n++) {
    assert.equal(catalog.quizPrice(n),n===1?0:2000);
    assert.equal(catalog.quizPriceById(catalog.quizId(n)),n===1?0:2000);
    assert.equal(await access.hasMcqAccess({},n),n===1);
  }
  assert.equal(await access.hasMcqAccess({teacher:true},2),true);
  paid=true;assert.equal(await access.hasMcqAccess({},2),true);
  paid=false;bundle=true;assert.equal(await access.hasMcqAccess({},2),true);
  bundle=false;
  for (const quiz of catalog.quizListings) {
    const free = catalog.isFreeSampleQuiz(quiz.chapter,quiz.grade,quiz.board);
    assert.equal(catalog.quizPrice(quiz.chapter,quiz.grade,quiz.board),free?0:quiz.board==='CBSE'&&quiz.grade===10?2000:3000);
    assert.equal(catalog.quizPriceById(quiz.id),catalog.quizPrice(quiz.chapter,quiz.grade,quiz.board));
    assert.equal(await access.hasMcqAccess({},quiz.chapter,quiz.grade,quiz.board),free,`Unpaid student: ${quiz.id}`);
    assert.equal(await access.hasMcqAccess({teacher:true},quiz.chapter,quiz.grade,quiz.board),true);
    paid=true;paidAmount=0;assert.equal(await access.hasMcqAccess({},quiz.chapter,quiz.grade,quiz.board),free,'Zero-value records cannot unlock MCQs');
    paidAmount=catalog.quizPrice(quiz.chapter,quiz.grade,quiz.board);assert.equal(await access.hasMcqAccess({},quiz.chapter,quiz.grade,quiz.board),true);paid=false;paidAmount=undefined;
  }
  assert.equal(catalog.quizPrice(2,11),3000);
  assert.equal(catalog.quizPrice(7,12),3000);
  assert.equal(catalog.quizPrice(2,12),3000);
  assert.equal(catalog.quizPrice(2,7,'ICSE'),3000);
  const quizzes=catalog.quizListings.map(q=>({...q,questions:[{answer:0,options:['A','B','C','D']}]}));
  const server={getRequestUser:async()=>({userId:'unpaid',email:'unpaid@example.test'}),sameOrigin:()=>true,jsonError:(error,status)=>Response.json({error},{status}),getDatabase:()=>{throw Error('Unpaid requests must not reach stored answers');}};
  const deps={'@/lib/server':server,'@/lib/mcq-access':access,'@/lib/free-quizzes':{freeQuizzes:quizzes}};
  const submit=load('app/api/free-quiz/route.ts',deps).POST;
  const draft=load('app/api/mcq-draft/route.ts',{...deps,'@/lib/mcq-draft':{}});
  const post=body=>new Request('https://example.test/api',{method:'POST',body:JSON.stringify(body)});
  assert.equal(catalog.freeSampleQuizzes.length,2);
  assert.equal(catalog.quizPrice(1,12,'CBSE'),0);
  assert.equal(await access.hasMcqAccess({},1,12,'CBSE'),true);
  for(const q of quizzes.filter(q=>!catalog.isFreeSampleQuiz(q.chapter,q.grade,q.board))){
    const id='11111111-1111-4111-8111-111111111111';
    assert.equal((await submit(post({id,quizId:q.id,answers:{0:0}}))).status,402,q.id);
    assert.equal((await draft.GET(new Request(`https://example.test/api?quiz=${q.id}`))).status,403,q.id);
    assert.equal((await draft.POST(post({quizId:q.id,revision:0,state:{attemptId:id,answers:{0:0}}}))).status,403,q.id);
  }
  console.log('PASS: two free sample quizzes allowed; other chapter MCQs paid; unpaid students denied; teacher, approved purchase and package access preserved; price-by-ID matches checkout pricing.');
})().catch(e=>{console.error(e);process.exitCode=1});
