'use client';
// Simulations for the extra concepts (and higher-order concepts) of topics 8–21 in the Grades 5–7 course.
import {useState} from 'react';
import {Lab,MathLine,Why,Choices,Slider,Steps,Canvas,Cells,NumberLine,CoordinateGrid,Point,X,Y,gold,ink,cream,blue,fraction,fmt} from './lab-kit';

const bar=(x:number,y:number,w:number,h:number,fill:string,key?:string|number)=><rect key={key} x={x} y={y} width={Math.max(0,w)} height={h} fill={fill} stroke={ink} strokeWidth="1.5" rx="3"/>;
const sup=(n:number)=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('');
const label=(x:number,y:number,t:string,key?:string|number,size=16)=><text key={key} x={x} y={y} textAnchor="middle" fontSize={size} fill={ink}>{t.replace(/-(?=\d)/g,'−')}</text>;

/* ---------- Estimation ---------- */
export function EstimationMore(){
 const [a,setA]=useState(48),[b,setB]=useState(63);
 const lo=Math.floor(a/10)*10*Math.floor(b/10)*10,hi=Math.ceil(a/10)*10*Math.ceil(b/10)*10,ex=a*b,max=Math.max(hi,100);const P=(v:number)=>40+v/max*520;
 return <Lab title="Trap the exact product between two estimates"><Slider label="First number" value={a} min={11} max={99} onChange={setA}/><Slider label="Second number" value={b} min={11} max={99} onChange={setB}/>
  <Canvas label={`Low estimate ${lo}, exact ${ex}, high estimate ${hi}`} height={170}><line x1="40" y1="100" x2="560" y2="100" stroke={ink} strokeWidth="2"/><rect x={P(lo)} y="88" width={P(hi)-P(lo)} height="24" fill={cream} stroke={gold}/>{[[lo,'low',ink],[ex,'exact',gold],[hi,'high',ink]].map(([v,t,c],i)=><g key={i}><circle cx={P(Number(v))} cy="100" r="8" fill={String(c)} stroke={ink}/>{label(P(Number(v)),i===1?70:145,`${t}: ${v}`)}</g>)}</Canvas>
  <MathLine>{`${Math.floor(a/10)*10} × ${Math.floor(b/10)*10} = ${lo} < ${a} × ${b} = ${ex} < ${Math.ceil(a/10)*10} × ${Math.ceil(b/10)*10} = ${hi}`}</MathLine>
  <Why><p>Rounding both numbers down can only make the product smaller, and rounding both up can only make it larger. So the exact answer is always inside the gold band.</p><p>A claimed answer outside the band must be wrong, even before any exact working.</p></Why></Lab>;
}

/* ---------- Fractions ---------- */
export function FractionMore({index}:{index:number}){
 const [n1,setN1]=useState(3),[d1,setD1]=useState(4),[n2,setN2]=useState(5),[d2,setD2]=useState(7),[step,setStep]=useState(0),[part,setPart]=useState(3);
 if(index===2){const a=Math.min(n1,d1),c=Math.min(n2,d2),L=d1*d2,cmp=a*d2-c*d1;
  return <Lab title="Make the pieces the same size, then compare"><Slider label="First numerator" value={a} min={1} max={d1} onChange={setN1}/><Slider label="First denominator" value={d1} min={2} max={9} onChange={setD1}/><Slider label="Second numerator" value={c} min={1} max={d2} onChange={setN2}/><Slider label="Second denominator" value={d2} min={2} max={9} onChange={setD2}/>
   <Canvas label={`${a}/${d1} and ${c}/${d2} as bars`} height={150}>{bar(60,20,480*a/d1,40,cream)}{bar(60,20,480,40,'none')}{Array.from({length:d1-1},(_,i)=><line key={i} x1={60+480*(i+1)/d1} y1="20" x2={60+480*(i+1)/d1} y2="60" stroke={ink}/>)}{bar(60,85,480*c/d2,40,blue)}{bar(60,85,480,40,'none')}{Array.from({length:d2-1},(_,i)=><line key={i} x1={60+480*(i+1)/d2} y1="85" x2={60+480*(i+1)/d2} y2="125" stroke={ink}/>)}{label(30,46,`${a}/${d1}`)}{label(30,111,`${c}/${d2}`)}</Canvas>
   <MathLine>{`${a}/${d1} = ${a*d2}/${L} and ${c}/${d2} = ${c*d1}/${L}`}</MathLine>
   <Why><p>{cmp>0?`${a*d2} > ${c*d1}, so ${a}/${d1} is larger.`:cmp<0?`${a*d2} < ${c*d1}, so ${c}/${d2} is larger.`:'The two fractions are equal.'} In {L}ths both fractions use pieces of the same size, so counting pieces is fair.</p><p>The bars show the same thing: the longer coloured bar is the larger fraction.</p></Why></Lab>;}
 if(index===3){const left=[200,150,100];return <Lab title="Spend a fraction of the rest"><Canvas label="A strip for ₹200" height={150}>{bar(50,40,500,50,'#fff')}{step>=1&&bar(50,40,125,50,gold)}{step>=2&&bar(175,40,125,50,blue)}{Array.from({length:3},(_,i)=><line key={i} x1={175+125*(i+1)} y1="40" x2={175+125*(i+1)} y2="90" stroke={ink} strokeDasharray={step>=2?'0':'4'}/>)}<line x1="175" y1="40" x2="175" y2="90" stroke={ink}/>{label(112,125,step>=1?'book ₹50':'')}{label(237,125,step>=2?'snack ₹50':'')}{label(425,125,`left ₹${left[step]}`)}</Canvas>
  <Steps labels={['Spend 1/4 of ₹200','Spend 1/3 of what is left']} step={step} onChange={setStep}/><MathLine>{step===0?'₹200':step===1?'1/4 × 200 = 50, so 150 is left':'1/3 × 150 = 50, so 100 is left'}</MathLine>
  <Why><p>The second fraction acts on the ₹150 that is left, so the snack costs ₹50, not 1/3 of ₹200. At the end ₹100 is left, which is 1/2 of the money.</p></Why></Lab>;}
 const whole=40,known=24;return <Lab title="Work back from a part to the whole"><Choices labels={['1 part','2 parts','3 parts','4 parts']} value={part-1} onChange={n=>setPart(n+1)}/>
  <Canvas label="A bar of five equal parts" height={150}>{Array.from({length:5},(_,i)=>bar(50+i*100,40,100,50,i<3?cream:'#fff',i))}{Array.from({length:part},(_,i)=>label(100+i*100,72,'8',`l${i}`,20))}{label(200,120,'3/5 of the number = 24')}</Canvas>
  <MathLine>{`${part} part${part>1?'s':''} = ${8*part}; 5 parts = ${whole}`}</MathLine>
  <Why><p>Three of the five equal parts make 24, so one part is 24 ÷ 3 = 8. Then the whole is 5 × 8 = {whole}. Check: 3/5 of {whole} = {known}.</p></Why></Lab>;
}

/* ---------- Decimals ---------- */
export function DecimalMore({index}:{index:number}){
 const [v,setV]=useState(3276),[k,setK]=useState(1),[m,setM]=useState(5);
 if(index===2){const x=v/1000,lo=Math.floor(x*10)/10,hi=lo+0.1,r=Math.round(x*10)/10;return <Lab title="Zoom in on the number line and round"><Slider label="Number (in thousandths)" value={v} min={3000} max={3999} onChange={setV}/>
  <NumberLine min={lo} max={Math.round(hi*10)/10} denominator={100} points={[{value:lo,label:lo.toFixed(1)},{value:x,label:x.toFixed(3)},{value:Math.round(hi*10)/10,label:hi.toFixed(1)}]}/><MathLine>{`${x.toFixed(3)} ≈ ${r.toFixed(1)} (one decimal place)`}</MathLine>
  <Why><p>{x.toFixed(3)} lies between {lo.toFixed(1)} and {hi.toFixed(1)}. Look at the hundredths digit: {Math.floor(v/10)%10} is {Math.floor(v/10)%10>=5?'5 or more, so we round up':'less than 5, so we round down'} to {r.toFixed(1)}.</p><p>On the zoomed line you can see which end is nearer.</p></Why></Lab>;}
 if(index===3){const fr=[[1,4],[3,5],[3,8],[7,20],[1,2]][k];const dec=fr[0]/fr[1];return <Lab title="Colour the fraction on a hundred square"><Choices labels={['1/4','3/5','3/8','7/20','1/2']} value={k} onChange={setK}/>
  <Cells parts={100} filled={Math.floor(dec*100)} second={dec*100%1>0?1:0} columns={10} label={`${fr[0]}/${fr[1]} of a hundred square`}/><MathLine>{`${fr[0]}/${fr[1]} = ${fr[0]} ÷ ${fr[1]} = ${dec}`}</MathLine>
  <Why><p>{Number.isInteger(dec*100)?`${fr[0]}/${fr[1]} fills exactly ${dec*100} of the 100 cells, so it is ${dec*100} hundredths = ${dec}.`:`${fr[0]}/${fr[1]} fills ${Math.floor(dec*100)} cells and part of one more (blue): ${dec} needs thousandths.`} Dividing the numerator by the denominator always gives the decimal.</p></Why></Lab>;}
 const f=m/10,prod=8*f;return <Lab title="Multiply 8 by different numbers"><Slider label="Multiplier (in tenths)" value={m} min={1} max={20} onChange={setM}/>
  <Canvas label={`8 times ${f} is ${fmt(prod)}`} height={150}>{bar(40,30,8*30,36,cream)}{label(40+120,55,'8')}{bar(40,85,prod*30,36,prod>8?gold:blue)}{label(40+Math.max(15,prod*15),110,fmt(prod))}<line x1={40+240} y1="20" x2={40+240} y2="135" stroke={ink} strokeDasharray="4"/></Canvas>
  <MathLine>{`8 × ${fmt(f)} = ${fmt(prod)}`}</MathLine>
  <Why><p>{f>1?`${fmt(f)} is more than 1, so the product is bigger than 8.`:f<1?`${fmt(f)} is less than 1, so the product is smaller than 8: we take only part of 8.`:'Multiplying by 1 leaves 8 unchanged.'}</p><p>The dashed line marks 8. The bar crosses it only when the multiplier is more than 1.</p></Why></Lab>;
}

/* ---------- Ratio ---------- */
export function RatioMore({index}:{index:number}){
 const [a,setA]=useState(2),[b,setB]=useState(3),[total,setTotal]=useState(600),[pick,setPick]=useState(0),[add,setAdd]=useState(0);
 if(index===2){const part=total/(a+b);return <Lab title="Share an amount in a ratio"><Slider label="Asha’s parts" value={a} min={1} max={6} onChange={setA}/><Slider label="Dev’s parts" value={b} min={1} max={6} onChange={setB}/><Slider label="Amount (₹)" value={total} min={60} max={1200} step={60} onChange={setTotal}/>
  <Canvas label={`₹${total} cut into ${a+b} equal parts`} height={140}>{Array.from({length:a+b},(_,i)=>bar(40+i*520/(a+b),30,520/(a+b),50,i<a?gold:blue,i))}{label(40+260*a/(a+b),110,`Asha ₹${fmt(a*part)}`)}{label(40+260*(2*a+b)/(a+b),110,`Dev ₹${fmt(b*part)}`)}</Canvas>
  <MathLine>{`1 part = ${total} ÷ ${a+b} = ${fmt(part)}`}</MathLine><Why><p>The ratio {a} : {b} has {a+b} equal parts in all. Each part is ₹{fmt(part)}, so Asha gets {a} parts and Dev gets {b} parts. The two shares always add back to ₹{total}.</p></Why></Lab>;}
 if(index===3){const bags=[[2,130],[5,310],[10,640]];return <Lab title="Find the price of 1 kg"><Choices labels={bags.map(([k,p])=>`${k} kg for ₹${p}`)} value={pick} onChange={setPick}/>
  <Canvas label="Price per kg for each bag" height={170}>{bags.map(([k,p],i)=><g key={i}>{bar(60+i*180,150-p/k*2,90,p/k*2,i===pick?gold:cream)}{label(105+i*180,140-p/k*2,`₹${p/k}`)}{label(105+i*180,168,`${k} kg bag`)}</g>)}</Canvas>
  <MathLine>{`${bags[pick][1]} ÷ ${bags[pick][0]} = ₹${bags[pick][1]/bags[pick][0]} per kg`}</MathLine><Why><p>The total prices cannot be compared directly, because the bags hold different amounts. Per kg the prices are ₹65, ₹62 and ₹64, so the 5 kg bag is the best buy.</p></Why></Lab>;}
 const B=10+add,G=15+add;return <Lab title="Add the same number to both parts"><Slider label="Children who join each group" value={add} min={0} max={40} step={5} onChange={setAdd}/>
  <Canvas label={`${B} boys and ${G} girls`} height={140}>{bar(40,30,520*B/(B+G),50,blue)}{bar(40+520*B/(B+G),30,520*G/(B+G),50,cream)}{label(40+260*B/(B+G),110,`boys ${B}`)}{label(40+520*B/(B+G)+260*G/(B+G),110,`girls ${G}`)}<line x1="300" y1="20" x2="300" y2="90" stroke={ink} strokeDasharray="4"/></Canvas>
  <MathLine>{`${B} : ${G} = ${fraction(B,G).replace('/',' : ')}`}</MathLine><Why><p>{add===0?'At the start the ratio is 2 : 3.':`Adding ${add} to both parts gives ${B} : ${G}, which is not 2 : 3.`} As more join, the split moves towards the dashed half-way line: the ratio gets closer to 1 : 1.</p><p>Only multiplying or dividing both parts by the same number keeps a ratio equal.</p></Why></Lab>;
}

/* ---------- Percentages ---------- */
export function PercentMore({index}:{index:number}){
 const [now,setNow]=useState(100),[pct,setPct]=useState(30),[ch,setCh]=useState(0);
 if(index===2){const ch2=now-80,p=ch2/80*100;return <Lab title="Compare the change with the starting value"><Slider label="New price (₹)" value={now} min={40} max={160} step={4} onChange={setNow}/>
  <Canvas label={`From ₹80 to ₹${now}`} height={150}>{bar(40,30,80*3,40,cream)}{label(160,56,'start ₹80')}{bar(40,85,now*3,40,now>=80?gold:blue)}{label(40+Math.max(60,now*1.5),111,`now ₹${now}`)}<line x1={40+240} y1="20" x2={40+240} y2="135" stroke={ink} strokeDasharray="4"/></Canvas>
  <MathLine>{`${fmt(ch2)} ÷ 80 × 100 = ${fmt(p)}%`}</MathLine><Why><p>{ch2>0?`The price rose by ₹${ch2}, which is ${fmt(p)}% of the starting ₹80.`:ch2<0?`The price fell by ₹${-ch2}, which is ${fmt(-p)}% of the starting ₹80.`:'There is no change.'} We always divide by the starting amount, not the new one.</p></Why></Lab>;}
 if(index===3){const one=45/pct;return <Lab title="Know a percent, find the whole"><Slider label="Percent that equals 45 marbles" value={pct} min={5} max={90} step={5} onChange={setPct}/>
  <Cells parts={100} filled={pct} columns={10} label={`${pct} of 100 cells stand for 45 marbles`}/><MathLine>{`${pct}% = 45, so 1% = ${fmt(one)} and 100% = ${fmt(one*100)}`}</MathLine>
  <Why><p>The {pct} coloured cells stand for 45 marbles, so each cell is {fmt(one)} marbles. All 100 cells make the whole: {fmt(one*100)} marbles.</p></Why></Lab>;}
 const chains=[[20,-20],[-20,20],[10,10],[-10,-10],[50,-50]];const [c1,c2]=chains[ch],a1=100*(1+c1/100),a2=a1*(1+c2/100);
 return <Lab title="One percentage change after another"><Choices labels={chains.map(([x,y])=>`${x>0?'+':''}${x}% then ${y>0?'+':''}${y}%`)} value={ch} onChange={setCh}/>
  <Canvas label={`100 to ${fmt(a1)} to ${fmt(a2)}`} height={190}>{[100,a1,a2].map((v,i)=><g key={i}>{bar(40,20+i*55,v*2.6,40,i===0?cream:i===1?blue:gold)}{label(40+Math.max(40,v*1.3),46+i*55,`₹${fmt(v)}`)}</g>)}<line x1={300} y1="10" x2={300} y2="180" stroke={ink} strokeDasharray="4"/></Canvas>
  <MathLine>{`100 × ${fmt(1+c1/100)} × ${fmt(1+c2/100)} = ${fmt(a2)}`}</MathLine><Why><p>The second change is a percent of ₹{fmt(a1)}, not of ₹100. So {Math.abs(c1)===Math.abs(c2)&&c1!==c2?'equal up and down changes do not cancel':'the changes do not simply add'}: the final value is ₹{fmt(a2)}, a {a2>=100?'rise':'fall'} of {fmt(Math.abs(a2-100))}% overall.</p></Why></Lab>;
}

/* ---------- Powers and roots ---------- */
export function PowerMore({index}:{index:number}){
 const [m,setM]=useState(3),[n,setN]=useState(4),[num,setNum]=useState(50),[p,setP]=useState(5);
 if(index===2)return <Lab title="Count the factors to find the law"><Slider label="Exponent m" value={m} min={1} max={6} onChange={setM}/><Slider label="Exponent n" value={n} min={1} max={6} onChange={setN}/>
  <Canvas label={`${m} twos times ${n} twos`} height={120}>{Array.from({length:m+n},(_,i)=><g key={i}><circle cx={50+i*42} cy="55" r="17" fill={i<m?cream:blue} stroke={ink}/>{label(50+i*42,61,'2',`t${i}`)}</g>)}{label(300,105,`${m} factors + ${n} factors = ${m+n} factors`)}</Canvas>
  <MathLine>{`2${sup(m)} × 2${sup(n)} = 2${sup(m+n)} = ${2**(m+n)}`}</MathLine><Why><p>Each exponent counts factors of 2. Putting the two groups together gives {m} + {n} = {m+n} factors, so the exponents add. Dividing would cancel factors, so the exponents subtract.</p></Why></Lab>;
 if(index===3){const r=Math.floor(Math.sqrt(num));return <Lab title="Build the largest square from the tiles"><Slider label="Number of tiles" value={num} min={2} max={120} onChange={setNum}/>
  <Canvas label={`A ${r} by ${r} square uses ${r*r} tiles`} height={260}>{Array.from({length:r*r},(_,i)=><rect key={i} x={40+(i%r)*Math.min(20,220/r)} y={20+Math.floor(i/r)*Math.min(20,220/r)} width={Math.min(20,220/r)-2} height={Math.min(20,220/r)-2} fill={cream} stroke={ink} strokeWidth="0.6"/>)}{label(420,110,`${r}² = ${r*r} ≤ ${num} < ${(r+1)**2} = ${r+1}²`)}{label(420,145,`left over: ${num-r*r}`)}</Canvas>
  <MathLine>{`${r} ≤ √${num} < ${r+1}`}</MathLine><Why><p>{num===r*r?`${num} is a perfect square, so √${num} = ${r} exactly.`:`${num} lies between ${r*r} and ${(r+1)**2}, so √${num} is between ${r} and ${r+1}, nearer to ${num-r*r<(r+1)**2-num?r:r+1}.`}</p></Why></Lab>;}
 const last=[2,4,8,6][(p-1)%4];return <Lab title="Watch the last digit of the powers of 2"><Slider label="Exponent" value={p} min={1} max={24} onChange={setP}/>
  <div className="lab-calendar">{Array.from({length:12},(_,i)=><span key={i} className={i+1===((p-1)%12)+1?'lab-highlight':''}>2{sup(i+1)} ends in {String(2**(i+1)).slice(-1)}</span>)}</div>
  <Canvas label="The cycle 2, 4, 8, 6" height={120}>{[2,4,8,6].map((d,i)=><g key={i}><circle cx={150+i*100} cy="55" r="26" fill={d===last?gold:'#fff'} stroke={ink}/>{label(150+i*100,62,String(d),`c${i}`,22)}</g>)}</Canvas>
  <MathLine>{`${p} = 4 × ${Math.floor((p-1)/4)} + ${(p-1)%4+1}, so 2${sup(p)} ends in ${last}`}</MathLine><Why><p>The last digit depends only on the last digit of the number before it, so the pattern 2, 4, 8, 6 repeats every 4 powers. To find the last digit of 2{sup(p)}, find where {p} falls in the cycle.</p></Why></Lab>;
}

/* ---------- Algebra ---------- */
export function AlgebraMore({index}:{index:number}){
 const [x,setX]=useState(4),[n,setN]=useState(3);
 if(index===2){const xv=x-5;return <Lab title="Put a number in place of x"><Slider label="Value of x" value={x} min={0} max={10} onChange={setX}/>
  <Canvas label={`x = ${xv}`} height={150}>{[['3x + 2',3*xv+2],['x²',xv*xv],['5 − 2x',5-2*xv]].map(([e,v],i)=><g key={i}>{bar(40+i*185,40,165,60,i===0?cream:i===1?blue:'#fff')}{label(122+i*185,66,String(e))}{label(122+i*185,92,`= ${fmt(Number(v))}`)}</g>)}</Canvas>
  <MathLine>{`x = ${fmt(xv)}: 3(${fmt(xv)}) + 2 = ${fmt(3*xv+2)}, (${fmt(xv)})^2 = ${fmt(xv*xv)}`}</MathLine><Why><p>The same expression gives a different value for each x. With a negative x, the brackets matter: ({fmt(xv)})² = {fmt(xv*xv)} is never negative.</p></Why></Lab>;}
 if(index===3)return <Lab title="Build the matchstick pattern"><Slider label="Number of squares" value={n} min={1} max={10} onChange={setN}/>
  <Canvas label={`${n} squares use ${3*n+1} matchsticks`} height={150}>{Array.from({length:n},(_,i)=><g key={i}><path d={`M${40+i*50} 30h50 M${40+i*50} 80h50 M${90+i*50} 30v50`} stroke={gold} strokeWidth="5"/></g>)}<path d="M40 30v50" stroke={ink} strokeWidth="5"/>{label(300,125,`${n} squares: 1 + 3 × ${n} = ${3*n+1} sticks`)}</Canvas>
  <MathLine>{`sticks = 3n + 1 = 3(${n}) + 1 = ${3*n+1}`}</MathLine><Why><p>The first dark stick starts the row. Each square then adds 3 gold sticks: top, bottom and right side. So n squares need 3n + 1 sticks.</p></Why></Lab>;
 const A=2*x+5,B=3*x+1;return <Lab title="Which expression is bigger?"><Slider label="Value of x" value={x} min={0} max={10} onChange={setX}/>
  <Canvas label={`2x + 5 = ${A} and 3x + 1 = ${B}`} height={220}><line x1="40" y1="190" x2="560" y2="190" stroke={ink}/>{Array.from({length:11},(_,i)=><g key={i}><circle cx={40+i*52} cy={190-(2*i+5)*5} r="4" fill={gold}/><circle cx={40+i*52} cy={190-(3*i+1)*5} r="4" fill={ink}/>{label(40+i*52,210,String(i),`x${i}`,13)}</g>)}<line x1={40+x*52} y1="20" x2={40+x*52} y2="190" stroke={ink} strokeDasharray="4"/>{label(130,40,'gold: 2x + 5')}{label(130,62,'dark: 3x + 1')}</Canvas>
  <MathLine>{`x = ${x}: 2x + 5 = ${A}, 3x + 1 = ${B}`}</MathLine><Why><p>{A>B?'2x + 5 is bigger here.':A<B?'3x + 1 is bigger here.':'They are equal here: x = 4.'} 3x + 1 grows faster (by 3 each step), so it catches up and passes 2x + 5 after x = 4.</p></Why></Lab>;
}

/* ---------- Equations ---------- */
export function EquationMore({index}:{index:number}){
 const [step,setStep]=useState(0),[n,setN]=useState(20);
 if(index===2){const L=['5x + 3','3x + 3','3x','x'][step],R=['2x + 15','15','12','4'][step];return <Lab title="Remove the same thing from both pans"><Canvas label={`${L} = ${R}`} height={200}><path d="M300 170V70 M120 70H480" stroke={ink} strokeWidth="4"/>{bar(70,40,140,30,cream)}{bar(390,40,140,30,blue)}{label(140,60,L)}{label(460,60,R)}<path d="M260 170h80" stroke={ink} strokeWidth="6"/></Canvas>
  <Steps labels={['Take 2x from both sides','Take 3 from both sides','Divide both sides by 3']} step={step} onChange={setStep}/><MathLine>{`${L} = ${R}`}</MathLine>
  <Why><p>Each step does the same thing to both pans, so the balance stays level. At the end x = 4. Check: 5(4) + 3 = 23 and 2(4) + 15 = 23.</p></Why></Lab>;}
 if(index===3)return <Lab title="Three equal groups make 21"><Steps labels={['Split 21 into 3 equal groups','Take away the 2 helpers in each group']} step={step} onChange={setStep}/>
  <Canvas label="3 groups of x + 2" height={150}>{Array.from({length:3},(_,i)=><g key={i}>{bar(40+i*180,30,step>=2?100:160,50,cream)}{step<2&&bar(140+i*180,30,60,50,blue)}{label(90+i*180,60,step===0?'x + 2':step===1?'x + 2 = 7':'x = 5')}</g>)}{label(300,120,step===0?'3(x + 2) = 21':step===1?'x + 2 = 21 ÷ 3 = 7':'x = 7 − 2 = 5')}</Canvas>
  <MathLine>{step===0?'3(x + 2) = 21':step===1?'x + 2 = 7':'x = 5'}</MathLine><Why><p>The bracket says there are 3 equal groups. Sharing 21 equally gives 7 in each group, and taking away the 2 helpers leaves x = 5.</p></Why></Lab>;
 const s=3*n+3;return <Lab title="Three consecutive numbers"><Slider label="Smallest number n" value={n} min={1} max={40} onChange={setN}/>
  <Canvas label={`${n} + ${n+1} + ${n+2} = ${s}`} height={150}>{[n,n+1,n+2].map((v,i)=><g key={i}>{bar(60+i*170,30,150,50,s===72?gold:cream)}{label(135+i*170,62,String(v),`v${i}`,22)}</g>)}{label(300,120,`sum = 3n + 3 = ${s}`)}</Canvas>
  <MathLine>{`n + (n + 1) + (n + 2) = 3n + 3 = ${s}`}</MathLine><Why><p>{s===72?'The sum is 72: these are the house numbers 23, 24 and 25.':`The sum is ${s}. Move n until the sum is 72.`} Solving 3n + 3 = 72 finds it directly: n = 23.</p></Why></Lab>;
}

/* ---------- Angles ---------- */
export function AngleMore({index}:{index:number}){
 const [x,setX]=useState(40),[t,setT]=useState(70),[min,setMin]=useState(210);
 if(index===2){const a=2*x+30,ok=a+x===180;const r=(deg:number)=>[300+150*Math.cos(Math.PI-deg*Math.PI/180),170-150*Math.sin(Math.PI-deg*Math.PI/180)];const [px,py]=r(Math.min(180,a));
  return <Lab title="Make the two angles fit a straight line"><Slider label="x (degrees)" value={x} min={10} max={70} onChange={setX}/>
   <Canvas label={`Angles ${a} and ${x}`} height={200}><line x1="100" y1="170" x2="500" y2="170" stroke={ink} strokeWidth="3"/><line x1="300" y1="170" x2={px} y2={py} stroke={gold} strokeWidth="4"/>{label(220,150,`${a}°`)}{label(390,150,`${x}°`)}{label(300,195,ok?'They fit: 180°':`total ${a+x}°`)}</Canvas>
   <MathLine>{`(2x + 30) + x = ${a+x}`}</MathLine><Why><p>{ok?'When x = 50, the angles are 130° and 50°, which add to 180°.':`The total must be 180°. Now it is ${a+x}°.`} Solving 3x + 30 = 180 gives x = 50 without trying values.</p></Why></Lab>;}
 if(index===3){const rad=t*Math.PI/180,dx=Math.cos(rad)*170,dy=Math.sin(rad)*170;return <Lab title="Turn the transversal across two parallel lines"><Slider label="Angle with the rails" value={t} min={30} max={150} onChange={setT}/>
  <Canvas label={`Transversal at ${t} degrees`} height={240}><line x1="60" y1="80" x2="540" y2="80" stroke={ink} strokeWidth="3"/><line x1="60" y1="170" x2="540" y2="170" stroke={ink} strokeWidth="3"/><line x1={300-dx} y1={125+dy} x2={300+dx} y2={125-dy} stroke={gold} strokeWidth="3"/>{label(300+45/Math.tan(rad)+40,72,`${t}°`)}{label(300-45/Math.tan(rad)+40,162,`${t}°`)}{label(300-45/Math.tan(rad)-40,162,`${180-t}°`)}</Canvas>
  <MathLine>{`corresponding ${t}° = ${t}°; co-interior ${t}° + ${180-t}° = 180°`}</MathLine><Why><p>The rails are parallel, so the transversal crosses both at the same angle: corresponding and alternate angles stay equal however you turn it. The two angles between the rails on one side always add to 180°.</p></Why></Lab>;}
 const mh=(min%60)*6,hh=(Math.floor(min/60)%12)*30+(min%60)*0.5;let ang=Math.abs(mh-hh);if(ang>180)ang=360-ang;const hand=(deg:number,len:number,c:string)=><line x1="300" y1="130" x2={300+len*Math.sin(deg*Math.PI/180)} y2={130-len*Math.cos(deg*Math.PI/180)} stroke={c} strokeWidth="6" strokeLinecap="round"/>;
 return <Lab title="Set the clock and measure the angle between the hands"><Slider label="Minutes after 12:00" value={min} min={0} max={719} step={5} onChange={setMin}/>
  <Canvas label={`Time ${Math.floor(min/60)||12}:${String(min%60).padStart(2,'0')}, angle ${ang}`} height={270}><circle cx="300" cy="130" r="110" fill="#fff" stroke={ink} strokeWidth="3"/>{Array.from({length:12},(_,i)=>label(300+92*Math.sin(i*Math.PI/6),136-92*Math.cos(i*Math.PI/6),String(i||12),i,15))}{hand(hh,60,ink)}{hand(mh,90,gold)}{label(300,262,`${Math.floor(min/60)||12}:${String(min%60).padStart(2,'0')}`)}</Canvas>
  <MathLine>{`minute hand ${fmt(mh)}°, hour hand ${fmt(hh)}°, angle ${fmt(ang)}°`}</MathLine><Why><p>The minute hand turns 6° every minute and the hour hand turns 0.5° every minute. Subtract their positions to get the angle between them{ang===75?': 75°, so the tea is ready at 3:30.':'.'}</p></Why></Lab>;
}

/* ---------- Shapes ---------- */
export function ShapeMore({index}:{index:number}){
 const [c,setC]=useState(8),[n,setN]=useState(5),[top,setTop]=useState(40);
 if(index===2){const a=3,b=4,ok=a+b>c&&a+c>b&&b+c>a;return <Lab title="Can the three sticks meet?"><Slider label="Third stick (cm)" value={c} min={1} max={9} onChange={setC}/>
  <Canvas label={`Sticks 3, 4 and ${c} cm`} height={200}><line x1="100" y1="170" x2={100+c*45} y2="170" stroke={ink} strokeWidth="5"/><line x1="100" y1="170" x2={100+(ok?(9+c*c-16)/(2*c)*45:-3*45*0.2)} y2={ok?170-Math.sqrt(Math.max(0,9-((9+c*c-16)/(2*c))**2))*45:120} stroke={gold} strokeWidth="5"/><line x1={100+c*45} y1="170" x2={ok?100+(9+c*c-16)/(2*c)*45:100+c*45+30} y2={ok?170-Math.sqrt(Math.max(0,9-((9+c*c-16)/(2*c))**2))*45:110} stroke={blue} strokeWidth="5"/>{label(300,30,ok?'A triangle is possible':'The two short sticks cannot meet')}</Canvas>
  <MathLine>{`3 + 4 = 7 ${7>c?'>':'≤'} ${c}`}</MathLine><Why><p>{ok?`3 + 4 = 7 is more than ${c}, so the sticks can close up into a triangle.`:`The sum of two sides must be more than the third. Here it fails, so no triangle is possible.`}</p></Why></Lab>;}
 if(index===3){const pts=Array.from({length:n},(_,i)=>[300+120*Math.cos(2*Math.PI*i/n-Math.PI/2),140+120*Math.sin(2*Math.PI*i/n-Math.PI/2)]);return <Lab title="Cut the polygon into triangles from one corner"><Slider label="Number of sides" value={n} min={3} max={10} onChange={setN}/>
  <Canvas label={`${n} sides give ${n-2} triangles`} height={280}><polygon points={pts.map(p=>p.join(',')).join(' ')} fill={cream} stroke={ink} strokeWidth="2"/>{pts.slice(2,n-1).map((p,i)=><line key={i} x1={pts[0][0]} y1={pts[0][1]} x2={p[0]} y2={p[1]} stroke={gold} strokeWidth="2"/>)}</Canvas>
  <MathLine>{`(${n} − 2) × 180° = ${(n-2)*180}°; regular: ${fmt((n-2)*180/n)}° each`}</MathLine><Why><p>The diagonals from one corner cut the polygon into {n-2} triangles, and each triangle has 180°. So the angles of a polygon with {n} sides add to {(n-2)*180}°.</p></Why></Lab>;}
 const base=(180-top)/2;return <Lab title="Open the top angle of an isosceles triangle"><Slider label="Top angle (degrees)" value={top} min={10} max={170} step={10} onChange={setTop}/>
  <Canvas label={`Top ${top}, base angles ${base} each`} height={230}>{(()=>{const h=140,w=h*Math.tan(top*Math.PI/360);const wl=Math.min(w,250),hl=wl===w?h:250/Math.tan(top*Math.PI/360);return <><polygon points={`300,${200-hl} ${300-wl},200 ${300+wl},200`} fill={cream} stroke={ink} strokeWidth="2"/>{label(300,192-hl,`${top}°`)}{label(300-wl-30,205,`${fmt(base)}°`)}{label(300+wl+30,205,`${fmt(base)}°`)}</>;})()}</Canvas>
  <MathLine>{`(180 − ${top}) ÷ 2 = ${fmt(base)}°`}</MathLine><Why><p>The two equal sides face the two base angles, so those angles are equal. They share what is left after the top angle: {180-top}° split into two.</p></Why></Lab>;
}

/* ---------- Symmetry ---------- */
export function SymmetryMore({index}:{index:number}){
 const [n,setN]=useState(6),[turn,setTurn]=useState(0),[px,setPx]=useState(3),[py,setPy]=useState(2),[mirror,setMirror]=useState(0);
 if(index===2){const pts=Array.from({length:n},(_,i)=>[300+110*Math.cos(2*Math.PI*i/n-Math.PI/2),140+110*Math.sin(2*Math.PI*i/n-Math.PI/2)]);return <Lab title="Draw every mirror line of a regular polygon"><Slider label="Number of sides" value={n} min={3} max={10} onChange={setN}/>
  <Canvas label={`${n} lines of symmetry`} height={280}><polygon points={pts.map(p=>p.join(',')).join(' ')} fill={cream} stroke={ink} strokeWidth="2"/>{Array.from({length:n},(_,i)=>{const a=Math.PI*i/n-Math.PI/2;return <line key={i} x1={300-135*Math.cos(a)} y1={140-135*Math.sin(a)} x2={300+135*Math.cos(a)} y2={140+135*Math.sin(a)} stroke={gold} strokeDasharray="5" strokeWidth="2"/>;})}</Canvas>
  <MathLine>{`regular ${n}-gon: ${n} lines of symmetry`}</MathLine><Why><p>{n%2?'With an odd number of sides, each line runs from a corner to the middle of the opposite side.':'With an even number of sides, half the lines join opposite corners and half join the middles of opposite sides.'} Either way there are exactly {n} lines.</p></Why></Lab>;}
 if(index===3){const a=turn*15;return <Lab title="Turn the windmill until it matches"><Slider label="Turn (degrees)" value={a} min={0} max={360} step={15} onChange={v=>setTurn(v/15)}/>
  <Canvas label={`Turned ${a} degrees`} height={260}><g transform={`rotate(${a} 300 130)`}>{Array.from({length:4},(_,i)=><polygon key={i} transform={`rotate(${i*90} 300 130)`} points="300,130 300,20 350,70" fill={i===0?gold:cream} stroke={ink} strokeWidth="2"/>)}</g><circle cx="300" cy="130" r="8" fill={ink}/>{label(300,250,a%90===0&&a>0?'It looks the same!':'Keep turning')}</Canvas>
  <MathLine>{`360° ÷ 4 = 90°: order 4`}</MathLine><Why><p>The windmill has 4 identical blades, so it looks the same after every 90° turn: at 90°, 180°, 270° and 360°. That is 4 matches in one full turn, so its order of rotational symmetry is 4. The gold blade shows how far it has really turned.</p></Why></Lab>;}
 const ix=mirror===1?-px:px,iy=mirror===0?-py:py;return <Lab title="Reflect a point in an axis"><Choices labels={['Mirror: x-axis','Mirror: y-axis']} value={mirror} onChange={setMirror}/><Slider label="x" value={px} min={-5} max={5} onChange={setPx}/><Slider label="y" value={py} min={-5} max={5} onChange={setPy}/>
  <CoordinateGrid label={`(${px}, ${py}) reflects to (${ix}, ${iy})`}><line x1={X(px)} y1={Y(py)} x2={X(ix)} y2={Y(iy)} stroke={ink} strokeDasharray="4"/><Point x={px} y={py}/><Point x={ix} y={iy} color={blue}/></CoordinateGrid>
  <MathLine>{`(${px}, ${py}) → (${ix}, ${iy})`}</MathLine><Why><p>The mirror line is halfway between the point and its image, and the dashed line meets the mirror at a right angle. {mirror===0?'In the x-axis the y-coordinate changes sign.':'In the y-axis the x-coordinate changes sign.'}</p></Why></Lab>;
}

/* ---------- Area and perimeter ---------- */
export function AreaMore({index}:{index:number}){
 const [r,setR]=useState(7),[w,setW]=useState(1),[l,setL]=useState(4);
 if(index===2){const C=2*22/7*r,A=22/7*r*r;return <Lab title="Grow the circle"><Slider label="Radius (cm)" value={r} min={1} max={14} onChange={setR}/>
  <Canvas label={`Circle of radius ${r}`} height={260}><circle cx="160" cy="130" r={r*8} fill={cream} stroke={gold} strokeWidth="3"/><line x1="160" y1="130" x2={160+r*8} y2="130" stroke={ink} strokeWidth="2"/>{label(160+r*4,122,`${r}`)}{bar(330,60,Math.min(250,C*1.8),24,gold)}{label(450,50,`C = ${fmt(C)} cm`)}{label(450,140,`A = ${fmt(A)} cm²`)}</Canvas>
  <MathLine>{`C = 2 × 22/7 × ${r} = ${fmt(C)}, A = 22/7 × ${r}^2 = ${fmt(A)}`}</MathLine><Why><p>The circumference grows in step with the radius: double r and C doubles. The area grows with r²: double r and the area becomes 4 times as big.</p></Why></Lab>;}
 if(index===3){const outer=(20+2*w)*(12+2*w),path=outer-240,s=12;return <Lab title="Widen the path round the garden"><Slider label="Path width (m)" value={w} min={1} max={4} onChange={setW}/>
  <Canvas label={`Path ${w} m wide`} height={300}>{bar(300-(10+w)*s,150-(6+w)*s,(20+2*w)*s,(12+2*w)*s,blue)}{bar(300-10*s,150-6*s,20*s,12*s,'#cfe8c4')}{label(300,155,'garden 20 m × 12 m')}{label(300,150-(6+w)*s-8,`${20+2*w} m × ${12+2*w} m`)}</Canvas>
  <MathLine>{`${20+2*w} × ${12+2*w} − 20 × 12 = ${outer} − 240 = ${path} m²`}</MathLine><Why><p>The path adds {w} m on every side, so the outer rectangle is {2*w} m longer and {2*w} m wider. Taking away the garden leaves the path: {path} m².</p></Why></Lab>;}
 const b=12-l,area=l*b;return <Lab title="Use 24 m of fence for the biggest pen"><Slider label="Length (m)" value={l} min={1} max={11} onChange={setL}/>
  <Canvas label={`${l} by ${b}`} height={260}>{bar(40,30,l*20,b*20,cream)}{label(40+l*10,30+b*10,`${area} m²`)}{Array.from({length:11},(_,i)=><g key={i}>{bar(320+i*24,230-(i+1)*(11-i)*1.5,18,(i+1)*(11-i)*1.5,i+1===l?gold:blue)}</g>)}{label(450,252,'area for lengths 1 to 11')}</Canvas>
  <MathLine>{`${l} + ${b} = 12; area = ${l} × ${b} = ${area} m²`}</MathLine><Why><p>The perimeter stays 24 m, so length + breadth is always 12 m. The area is largest, 36 m², when the pen is a 6 m by 6 m square. Long, thin pens waste fence.</p></Why></Lab>;
}

/* ---------- Solids ---------- */
export function SolidMore({index}:{index:number}){
 const [l,setL]=useState(5),[b,setB]=useState(4),[h,setH]=useState(3),[k,setK]=useState(2),[fill,setFill]=useState(20);
 const box=(L:number,B:number,H:number,s:number,x0=150,y0=230)=>{const dx=B*s*0.5,dy=B*s*0.4;return <g><polygon points={`${x0},${y0} ${x0+L*s},${y0} ${x0+L*s},${y0-H*s} ${x0},${y0-H*s}`} fill={cream} stroke={ink}/><polygon points={`${x0},${y0-H*s} ${x0+L*s},${y0-H*s} ${x0+L*s+dx},${y0-H*s-dy} ${x0+dx},${y0-H*s-dy}`} fill={blue} stroke={ink}/><polygon points={`${x0+L*s},${y0} ${x0+L*s+dx},${y0-dy} ${x0+L*s+dx},${y0-H*s-dy} ${x0+L*s},${y0-H*s}`} fill="#e8d9a8" stroke={ink}/></g>;};
 if(index===2){const S=2*(l*b+b*h+h*l);return <Lab title="Add up the six faces"><Slider label="Length" value={l} min={1} max={8} onChange={setL}/><Slider label="Breadth" value={b} min={1} max={8} onChange={setB}/><Slider label="Height" value={h} min={1} max={8} onChange={setH}/>
  <Canvas label={`Cuboid ${l} by ${b} by ${h}`} height={260}>{box(l,b,h,22,80)}{label(470,90,`front/back ${l*h} each`)}{label(470,120,`top/bottom ${l*b} each`)}{label(470,150,`sides ${b*h} each`)}</Canvas>
  <MathLine>{`2(${l*b} + ${b*h} + ${h*l}) = ${S} cm²`}</MathLine><Why><p>A cuboid has three pairs of equal faces. Add one face from each pair and double the total: {S} cm².</p></Why></Lab>;}
 if(index===3){const vol=50*30*fill;return <Lab title="Fill the fish tank"><Slider label="Water height (cm)" value={fill} min={0} max={40} step={5} onChange={setFill}/>
  <Canvas label={`Water ${fill} cm deep`} height={260}><rect x="150" y="40" width="300" height="200" fill="#fff" stroke={ink} strokeWidth="3"/><rect x="150" y={240-fill*5} width="300" height={fill*5} fill={blue}/>{label(300,30,'50 cm × 30 cm, 40 cm high')}{label(520,140,`${vol/1000} L`)}</Canvas>
  <MathLine>{`50 × 30 × ${fill} = ${vol} cm³ = ${vol/1000} litres`}</MathLine><Why><p>Each centimetre of water is a layer of 50 × 30 = 1500 unit cubes, which is 1.5 litres. Full to 40 cm, the tank holds 60 000 cm³ = 60 litres.</p></Why></Lab>;}
 return <Lab title="Scale up a cube"><Slider label="Scale factor k" value={k} min={1} max={4} onChange={setK}/>
  <Canvas label={`Cube of edge ${k}`} height={260}>{box(1,1,1,40,80,220)}{box(k,k,k,40/1.3,250,230)}</Canvas>
  <MathLine>{`edge × ${k}: surface area × ${k*k}, volume × ${k**3}`}</MathLine><Why><p>A cube of edge {k} is made of {k**3} unit cubes, but its outside is only {6*k*k} unit squares. Lengths grow by {k}, areas by {k}² = {k*k} and volumes by {k}³ = {k**3}.</p></Why></Lab>;
}

/* ---------- Data and chance ---------- */
export function DataMore({index}:{index:number}){
 const [c,setC]=useState(12),[big,setBig]=useState(6),[tosses,setTosses]=useState(0),[heads,setHeads]=useState(0);
 if(index===2){const vals=[c,9,6,30-c-15>0?30-c-15:0],names=['cricket','football','hockey','tennis'],tot=vals.reduce((s,v)=>s+v,0);let start=-Math.PI/2;const cols=[gold,blue,cream,'#c9d6c0'];
  return <Lab title="Turn counts into pie-chart angles"><Slider label="Children who chose cricket" value={c} min={3} max={15} onChange={setC}/>
   <Canvas label={`Pie chart for ${tot} children`} height={270}>{vals.map((v,i)=>{const a=v/tot*2*Math.PI,x1=180+110*Math.cos(start),y1=135+110*Math.sin(start);start+=a;const x2=180+110*Math.cos(start),y2=135+110*Math.sin(start);return v>0?<path key={i} d={`M180 135L${x1} ${y1}A110 110 0 ${a>Math.PI?1:0} 1 ${x2} ${y2}Z`} fill={cols[i]} stroke={ink}/>:null;})}{vals.map((v,i)=>label(450,70+i*40,`${names[i]}: ${v} → ${fmt(v/tot*360)}°`,`t${i}`))}</Canvas>
   <MathLine>{`cricket: ${c}/${tot} × 360 = ${fmt(c/tot*360)}°`}</MathLine><Why><p>Each sector is the same fraction of 360° as its count is of the total {tot}. The angles always add to 360°.</p></Why></Lab>;}
 if(index===3){const data=[3,4,5,6,big],mean=data.reduce((s,v)=>s+v,0)/5,median=[...data].sort((a,b)=>a-b)[2];return <Lab title="Pull one value away from the rest"><Slider label="Last value" value={big} min={1} max={40} onChange={setBig}/>
  <Canvas label={`Data 3, 4, 5, 6, ${big}`} height={180}><line x1="40" y1="120" x2="560" y2="120" stroke={ink}/>{data.map((v,i)=><circle key={i} cx={40+v*13} cy={110-(data.slice(0,i).filter(w=>w===v).length)*16} r="7" fill={cream} stroke={ink}/>)}<path d={`M${40+mean*13} 130v25`} stroke={gold} strokeWidth="4"/><path d={`M${40+median*13} 130v25`} stroke={blue} strokeWidth="4"/>{label(40+mean*13,172,`mean ${fmt(mean)}`)}{label(40+median*13,60,`median ${median}`)}</Canvas>
  <MathLine>{`mean = ${data.reduce((s,v)=>s+v,0)} ÷ 5 = ${fmt(mean)}; median = ${median}; range = ${Math.max(...data)-Math.min(...data)}`}</MathLine><Why><p>Moving one value far away drags the mean (gold) with it, but the median (blue) stays near the middle of the data. With an outlier, the median often describes the data better.</p></Why></Lab>;}
 const toss=(k:number)=>{let h=0;for(let i=0;i<k;i++)if(Math.random()<0.5)h++;setTosses(t=>t+k);setHeads(x=>x+h);};const fr=tosses?heads/tosses:0;
 return <Lab title="Toss a fair coin many times"><div className="lesson-controls"><button type="button" onClick={()=>toss(10)}>Toss 10</button><button type="button" onClick={()=>toss(100)}>Toss 100</button><button type="button" onClick={()=>toss(1000)}>Toss 1000</button><button type="button" className="lesson-add" onClick={()=>{setTosses(0);setHeads(0);}}>Start again</button></div>
  <Canvas label={`${heads} heads in ${tosses} tosses`} height={150}>{bar(40,40,520,40,'#fff')}{bar(40,40,520*fr,40,gold)}<line x1="300" y1="30" x2="300" y2="90" stroke={ink} strokeDasharray="4"/>{label(300,120,tosses?`${heads} heads in ${tosses} tosses = ${fmt(fr)}`:'Press a button to toss')}</Canvas>
  <MathLine>{`P(head) = 1/2 = 0.5`}</MathLine><Why><p>After a few tosses the fraction of heads can be far from 0.5. After hundreds of tosses it settles close to the dashed half-way line. Theory predicts the long run, not one short run.</p></Why></Lab>;
}
