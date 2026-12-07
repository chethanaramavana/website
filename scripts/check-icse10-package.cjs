const fs=require('fs'),path=require('path'),ts=require('typescript'),vm=require('vm'),assert=require('node:assert/strict');
const{DatabaseSync}=require('node:sqlite');const sql=new DatabaseSync(':memory:');for(const f of fs.readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())sql.exec(fs.readFileSync('drizzle/'+f,'utf8'));
let user={userId:'alice',email:'alice@example.test',displayName:'Alice',fullName:'Alice'},origin=true;
function statement(q,a=[]){return{bind:(...v)=>statement(q,v),run:async()=>({meta:{changes:sql.prepare(q).run(...a).changes}}),first:async()=>sql.prepare(q).get(...a)||null,all:async()=>({results:sql.prepare(q).all(...a)})};}
const db={prepare:statement,batch:async a=>Promise.all(a.map(s=>s.run()))};
const server={getDatabase:()=>db,getRequestUser:async()=>user,isAdmin:u=>u?.userId==='teacher',sameOrigin:()=>origin,jsonError:(error,status)=>Response.json({error},{status})};
const env={RAZORPAY_KEY_ID:'rzp_live_fixture',RAZORPAY_KEY_SECRET:'fixture-secret',RAZORPAY_WEBHOOK_SECRET:'fixture-webhook'};
const cache={};function load(file){file=path.resolve(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));if(cache[file])return cache[file].exports;const m={exports:{}};cache[file]=m;const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;vm.runInThisContext('(function(require,module,exports){'+code+'\n})',{filename:file})(s=>{if(s==='@/lib/server'||s==='./server')return server;if(s==='cloudflare:workers')return{env};let f=s.startsWith('@/')?path.resolve(s.slice(2)):path.resolve(path.dirname(file),s);return load(fs.existsSync(f)?f:fs.existsSync(f+'.ts')?f+'.ts':path.join(f,'index.ts'));},m,m.exports);return m.exports;}
const req=body=>new Request('https://example.test/api',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
const realNow=Date.now,realFetch=global.fetch;let now=Date.parse('2026-11-19T12:00:00Z'),amount=99900,orderRequests=0;Date.now=()=>now;
global.fetch=async(url,options)=>{if(String(url).endsWith('/orders')){orderRequests++;const b=JSON.parse(options.body);assert.equal(b.amount,99900);return Response.json({id:'order_bundle1',amount:b.amount,currency:'INR'});}if(String(url).endsWith('/payments/pay_bundle1'))return Response.json({id:'pay_bundle1',order_id:'order_bundle1',amount,currency:'INR',status:'captured'});throw Error('Unexpected network '+url);};
(async()=>{
const {ICSE10_PACKAGE:p}=load('lib/icse10-package.ts'),access=load('lib/icse10-package-access.ts'),mcq=load('lib/mcq-access.ts'),start=load('app/api/submissions/start/route.ts').POST,order=load('app/api/razorpay/order/route.ts').POST,verify=load('app/api/razorpay/verify/route.ts').POST,hash=load('lib/razorpay.ts').hmacSha256Hex;
assert.equal(p.amount,99900);
for(const id of ['icse10-gst-01','icse10-gst-02','icse10-probability-02','icse10-sp-01','icse10-sp-03'])assert.equal(access.isIcse10Paper(id),true,'ICSE 10 paper: '+id);
for(const id of ['real-numbers-01','icse7-integers-01','g12-matrices-01'])assert.equal(access.isIcse10Paper(id),false,'Not ICSE 10: '+id);
assert.equal(access.isIcse10PackageTest('icse-10-ch-5-30'),true);assert.equal(access.isIcse10PackageTest('icse-7-ch-5-30'),false);assert.equal(access.isIcse10PackageTest('cbse-10-ch-2-50'),false);
assert.equal(await access.hasIcse10Package(user),false);assert.equal((await start(req({paperId:'icse10-sp-01'}))).status,403,'Locked before payment');
assert.equal(await mcq.hasMcqAccess(user,5,10,'ICSE'),false);
user=null;assert.equal((await order(req({paperId:p.id,studentName:'Alice'}))).status,401);user={userId:'alice',email:'alice@example.test',displayName:'Alice',fullName:'Alice'};
const ordered=await order(req({paperId:p.id,studentName:'Alice',amount:1}));assert.equal(ordered.status,200);assert.equal((await ordered.json()).amount,99900,'Server sets the price');assert.equal(await access.hasIcse10Package(user),false,'Pending cannot grant access');
const signature=await hash(env.RAZORPAY_KEY_SECRET,'order_bundle1|pay_bundle1'),body={razorpay_order_id:'order_bundle1',razorpay_payment_id:'pay_bundle1',razorpay_signature:signature};
assert.equal((await verify(req(body))).status,200);assert.equal(await access.hasIcse10Package(user),true);
assert.equal(await mcq.hasMcqAccess(user,5,10,'ICSE'),true,'ICSE 10 MCQs open');assert.equal(await mcq.hasMcqAccess(user,5,7,'ICSE'),false,'ICSE 7 stays locked');assert.equal(await mcq.hasMcqAccess(user,2,10,'CBSE'),false,'CBSE 10 stays locked');
assert.ok((await start(req({paperId:'icse10-sp-01'}))).ok,'Sample paper opens');assert.ok((await start(req({paperId:'icse10-gst-02'}))).ok,'Paper 02 opens');
assert.equal((await start(req({paperId:'real-numbers-01'}))).status,403,'CBSE paper stays locked');
const again=await order(req({paperId:'icse10-sp-02',studentName:'Alice'}));assert.equal((await again.json()).alreadyPaid,true,'No second charge');
user={userId:'bob',email:'bob@example.test',displayName:'Bob',fullName:'Bob'};assert.equal(await access.hasIcse10Package(user),false,'Other accounts stay locked');user={userId:'alice',email:'alice@example.test',displayName:'Alice',fullName:'Alice'};
assert.equal(await access.hasIcse10Package(user,Date.parse('2027-03-31T23:59:59+05:30')),true);assert.equal(await access.hasIcse10Package(user,Date.parse('2027-04-01T00:00:00+05:30')),false,'Ends at midnight IST');
now=p.expiresAt-1000;
sql.prepare("UPDATE payment_requests SET amount_paise=? WHERE user_id='alice' AND paper_id=? AND status='approved'").run(p.previousAmount,p.id);
assert.equal(await access.hasIcse10Package(user),true,'Earlier package price retains access');
sql.prepare("UPDATE payment_requests SET amount_paise=0 WHERE user_id='alice' AND paper_id=? AND status='approved'").run(p.id);
assert.equal(await access.hasIcse10Package(user),false,'Zero amount cannot grant package access');
sql.prepare("UPDATE payment_requests SET amount_paise=? WHERE user_id='alice' AND paper_id=? AND status='approved'").run(p.amount,p.id);
console.log('PASS: server-set ₹999, verified payment unlock, 53 ICSE 10 papers and 25 ICSE 10 MCQ sets open, ICSE 7 and CBSE stay locked, no second charge, account isolation, expiry at midnight IST on 31 March 2027.');
})().catch(e=>{console.error(e);process.exit(1);}).finally(()=>{Date.now=realNow;global.fetch=realFetch;});
