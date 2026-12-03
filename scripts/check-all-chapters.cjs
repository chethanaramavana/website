// Renders the "All chapters" table for every board and grade, and checks links, prices and owned items.
const fs=require('fs'),path=require('path'),ts=require('typescript'),vm=require('vm'),assert=require('node:assert/strict');
const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
let user=null,approved=[];
const db={prepare:(q)=>({bind:(...a)=>({all:async()=>({results:/payment_requests/.test(q)?approved.map(p=>({paper_id:p})):[]}),first:async()=>/paper_id=\?/.test(q)&&approved.includes(a[1])?{id:1}:null})})};
const stubs={'@/lib/server':{getDatabase:()=>db},'./server':{getDatabase:()=>db},'@/app/google-auth':{getGoogleUser:async()=>user,googleSignInPath:p=>'/login?next='+p},'@/app/learning-header':{__esModule:true,default:()=>null},'@/app/brand':{SiteFooter:()=>null}};
const cache={};function load(file){file=path.resolve(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));if(cache[file])return cache[file].exports;const m={exports:{}};cache[file]=m;const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;vm.runInThisContext('(function(require,module,exports){'+code+'\n})',{filename:file})(s=>{if(stubs[s])return stubs[s];if(s.endsWith('.css'))return{};if(!s.startsWith('.')&&!s.startsWith('@/'))return require(s);let f=s.startsWith('@/')?path.resolve(s.slice(2)):path.resolve(path.dirname(file),s);for(const x of ['','.ts','.tsx','.json','/index.ts'])if(fs.existsSync(f+x)&&fs.statSync(f+x).isFile())return load(f+x);throw Error('Missing '+f);},m,m.exports);return m.exports;}
(async()=>{
const {default:Table,gradeFromSlug}=load('app/all-chapters/chapter-table.tsx'),{chaptersByBoard}=load('lib/chapter-lists.ts');
let total=0;
for(const board of ['CBSE','ICSE'])for(const g of Object.keys(chaptersByBoard[board]).map(Number)){
  assert.equal(gradeFromSlug(board,'grade-'+g),g);
  const html=renderToStaticMarkup(await Table({board,grade:g}));
  const rows=(html.match(/<tr>/g)||[]).length-1;assert.equal(rows,chaptersByBoard[board][g].length,board+g+' rows');
  assert.ok(!/undefined|NaN/.test(html),board+g+' bad value');total+=rows;
  console.log(board,'Grade',g,rows,'chapters,',(html.match(/class="ct-link"/g)||[]).length,'links,',(html.match(/class="ct-price"/g)||[]).length,'priced items');
}
assert.equal(gradeFromSlug('ICSE','grade-99'),null);
user={userId:'u1',email:'s@example.test'};approved=['icse-grade10-complete-2026-27'];
const html=renderToStaticMarkup(await Table({board:'ICSE',grade:10}));
assert.equal((html.match(/class="ct-price"/g)||[]).length,0,'Package owner sees no locked items');
assert.ok((html.match(/class="ct-owned"/g)||[]).length>=79,'53 papers and 25 MCQ sets shown as bought');
approved=['icse-10-ch-1-30'];const one=renderToStaticMarkup(await Table({board:'ICSE',grade:10}));assert.equal((one.match(/class="ct-owned"/g)||[]).length,2,'Single purchase shows as bought (plus the key in the intro)');
fs.writeFileSync('work/all-chapters-preview.html','<html><head><meta charset=utf-8><style>'+fs.readFileSync('app/all-chapters/chapter-table.css','utf8')+'</style></head><body style="font-family:sans-serif">'+one+'</body></html>');
console.log('PASS:',total,'chapter rows across all grades; package and single purchases show as bought.');
})().catch(e=>{console.error(e);process.exit(1);});
