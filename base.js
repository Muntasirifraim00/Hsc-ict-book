/* সাধারণ সাহায্যকারী: সংখ্যা, ছবি, প্রশ্ন তৈরির নিয়ম */
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const o=x=>`<span class="ov">${x}</span>`, sb=(n,b)=>`(${n})<sub>${b}</sub>`;
const B=(n,b)=>n.toString(b).toUpperCase(), pad=(n,l)=>n.toString(2).padStart(l,'0');
const BN={2:'বাইনারি',8:'অক্টাল',10:'দশমিক',16:'হেক্সাডেসিমেল'};
const seeded=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1)), pk=(r,a)=>a[Math.floor(r()*a.length)];
const shuf=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* প্রশ্ন = [প্রশ্ন, [সঠিক, ভুল, ভুল, ভুল], ব্যাখ্যা]; সঠিকটি সব সময় প্রথমে লেখা, দেখানোর সময় এলোমেলো হয় */
const mk=(q,right,wr,ex)=>{const s=[String(right)];for(const w of wr)if(!s.includes(String(w))&&s.length<4)s.push(String(w));return[q,s,ex]};

const FN={AND:(a,b)=>a&b,OR:(a,b)=>a|b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b),XOR:(a,b)=>a^b,XNOR:(a,b)=>1-(a^b),NOT:a=>1-a};
const EQ={AND:'A · B',OR:'A + B',NAND:o('A · B'),NOR:o('A + B'),XOR:'A ⊕ B',XNOR:o('A ⊕ B'),NOT:o('A')};
const OUT={AND:75,OR:80,NOT:78,NAND:89,NOR:94,XOR:80,XNOR:94};
const gate=(t,x,y,lab=1)=>{const a=/AND/.test(t),n=t=='NOT',bub=/^N|XN/.test(t)&&!n;
 const p=n?'M12 12L64 40L12 68Z':a?'M10 10H45A30 30 0 0 1 45 70H10Z':'M6 10H30Q62 12 80 40Q62 68 30 70H6Q22 40 6 10Z';
 return`<g transform="translate(${x} ${y})"><path class="gt" d="${p}"/>${/^X/.test(t)?'<path class="gx" d="M-5 10Q11 40 -5 70"/>':''}${n?'<circle class="gt" cx="71" cy="40" r="7"/>':bub?`<circle class="gt" cx="${a?82:87}" cy="40" r="7"/>`:''}${lab&&!n?`<text x="${a?37:41}" y="46" class="gl2">${t}</text>`:''}</g>`};
const wire=(d,v)=>`<path class="wr${v?' on':''}" d="${d}"/>`;
const bulb=(x,y,v,t='')=>`<g transform="translate(${x} ${y})">${v?'<circle r="40" fill="#ffd23f" opacity=".35"/>':''}<circle r="25" fill="${v?'#ffd23f':'#e3ebfb'}" stroke="#0b1f4d" stroke-width="4"/><text y="8">${t}</text></g>`;
const svg=(w,h,s,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}">${s}</svg>`;
const gateFig=t=>svg(210,84,(t=='NOT'?wire('M20 40H72')+'<text x="10" y="48">A</text>':wire('M24 26H76')+wire('M24 54H76')+'<text x="12" y="33">A</text><text x="12" y="62">B</text>')+wire(`M${58+OUT[t]} 40H184`)+gate(t,58,0)+'<text x="198" y="48">Y</text>',t+' গেটের প্রতীক');
const table=(h,rows,cls='')=>`<div class="scroll"><table class="${cls}"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const tt=t=>t=='NOT'?table(['A','Y'],[[0,1],[1,0]]):table(['A','B','Y'],[0,1,2,3].map(i=>[i>>1,i&1,FN[t](i>>1,i&1)]));
const places=(s,b)=>{const d=[...s],n=d.length;return`<div class="places">${d.map((c,i)=>`<div><small>${b}<sup>${n-1-i}</sup> = ${b**(n-1-i)}</small><b>${c}</b></div>`).join('')}</div>`};
const ladder=(n,b)=>{let r=[];while(n){r.push([b,n,B(n%b,16)]);n=Math.floor(n/b)}return table(['ভাজক','সংখ্যা','ভাগশেষ'],r)+'<p class="cap">ভাগশেষ পড়ো নিচ থেকে উপরে</p>'};
const ex=(h,s)=>`<div class="ex"><b>${h}</b>${s}</div>`;

/* প্রশ্ন জেনারেটর: প্রতিবার নতুন সংখ্যা */
const G={
 next:r=>{const b=pk(r,[2,8,16]),n=pk(r,b==2?[1,3,5,7,11]:b==8?[7,15,23,31,63]:[9,15,25,31,47]);return mk(`${BN[b]} ${sb(B(n,b),b)}-এর ঠিক পরের সংখ্যা কোনটি?`,B(n+1,b),[B(n+2,b),String(Number(B(n,b))+1),B(n,b)+'0',B(n-1,b),B(n+9,b)].filter(x=>x!='NaN'),`শেষ অঙ্ক সর্বোচ্চ হলে সেটি 0 বা পরের অঙ্ক হয় ও দরকারে বাঁয়ে 1 যোগ হয়। উত্তর ${sb(B(n+1,b),b)}, দশমিকে ${n+1}।`)},
 bad:r=>{const b=pk(r,[2,8]),w=b==2?pk(r,['1021','1102','2011']):pk(r,['128','785','489']),g=b==2?['1011','1100','1001','111']:['127','745','460','77'];return mk(`কোনটি ${BN[b]} সংখ্যা হতে পারে না?`,w,shuf(g,r),`${BN[b]} পদ্ধতির সর্বোচ্চ অঙ্ক ${b-1}। ${w}-এ তার চেয়ে বড় অঙ্ক আছে।`)},
 place:r=>{const b=pk(r,[2,8,10,16]),p=ri(r,1,b==16?2:3);return mk(`${BN[b]} পদ্ধতিতে ডান দিক থেকে ${bn(p+1)} নম্বর অঙ্কটির স্থানীয় মান কত?`,b**p,[b**(p+1),b*p,b**(p-1),b+p,b**p+1],`ডান দিক থেকে স্থানীয় মান ${b}<sup>0</sup>, ${b}<sup>1</sup>, … তাই ${bn(p+1)} নম্বরটির মান ${b}<sup>${p}</sup> = ${b**p}।`)},
 to:b=>r=>{const n=b==2?ri(r,9,60):b==8?ri(r,20,400):ri(r,30,500),s=B(n,b),rev=[...s].reverse().join('');return mk(`দশমিক ${sb(n,10)} সংখ্যাটির ${BN[b]} রূপ কোনটি?`,s,[rev[0]=='0'?B(n+3,b):rev,B(n+1,b),B(n-1,b),B(n+b,b),B(n+2,b)],`${n}-কে বারবার ${b} দিয়ে ভাগ করে ভাগশেষ নিচ থেকে উপরে পড়লে ${s}।`)},
 from:b=>r=>{const n=b==2?ri(r,9,63):b==8?ri(r,20,400):ri(r,30,400),s=B(n,b),d=[...s];return mk(`${sb(s,b)} = দশমিকে কত?`,n,[n+1,n-1,n+b,n-2,n+4],`${d.map((c,i)=>`${parseInt(c,16)}×${b**(d.length-1-i)}`).join(' + ')} = ${n}`)},
 group:r=>{const b=pk(r,[8,16]),k=b==8?3:4,n=b==8?ri(r,64,500):ri(r,17,250),s=pad(n,k*Math.ceil(n.toString(2).length/k));return mk(`বাইনারি ${s} সংখ্যাটির ${BN[b]} রূপ কোনটি?`,B(n,b),[B(n+1,b),B(n-1,b),B(n+b,b),B(n+2,b),B(n+3,b)],`ডান দিক থেকে ${bn(k)}টি করে বিট: ${s.match(new RegExp(`.{${k}}`,'g')).join(' ')}। প্রতিটি দলের মান বসালে ${B(n,b)}।`)},
 add:r=>{const a=ri(r,5,30),c=ri(r,5,30);return mk(`বাইনারি যোগ: ${B(a,2)} + ${B(c,2)} = ?`,B(a+c,2),[B(a+c+1,2),B(a+c-1,2),B(a+c+2,2),B(a^c||1,2),B(a+c+4,2)],`দশমিকে ${a} + ${c} = ${a+c}, বাইনারিতে ${B(a+c,2)}। 1 + 1 = 10 হলে হাতে 1 থাকে।`)},
 sub:r=>{const c=ri(r,3,14),a=c+ri(r,3,16);return mk(`বাইনারি বিয়োগ: ${B(a,2)} − ${B(c,2)} = ?`,B(a-c,2),[B(a-c+1,2),B(a-c-1,2),B(a-c+2,2),B(a+c,2),B(a-c+4,2)],`দশমিকে ${a} − ${c} = ${a-c}, বাইনারিতে ${B(a-c,2)}।`)},
 neg:r=>{const n=ri(r,3,100);return mk(`8 বিটে −${n}-এর 2-এর পরিপূরক রূপ কোনটি?`,pad(256-n,8),[pad(255-n,8),pad(128+n,8),pad(n,8),pad(257-n,8)],`+${n} = ${pad(n,8)}, উল্টালে ${pad(255-n,8)}, তার সঙ্গে 1 যোগে ${pad(256-n,8)}।`)},
 negv:r=>{const n=ri(r,2,60);return mk(`2-এর পরিপূরক পদ্ধতিতে ${pad(256-n,8)} কত বোঝায়?`,'−'+n,['+'+n,'−'+(n+1),'−'+(n-1),256-n],`MSB 1, তাই ঋণাত্মক। আবার পরিপূরক করলে ${pad(n,8)} = ${n}, অর্থাৎ −${n}।`)},
 bcd:r=>{const n=ri(r,12,98),s=[...String(n)].map(d=>pad(+d,4)).join(' ');const f=m=>[...String(m)].map(d=>pad(+d,4)).join(' ');return mk(`দশমিক ${n}-এর BCD কোড কোনটি?`,s,[pad(n,8).replace(/(.{4})/,'$1 '),f(n+1),f(Number([...String(n)].reverse().join(''))||10),f(n-1),f(n+10>99?n-10:n+10)],`প্রতিটি অঙ্ক আলাদা করে 4 বিটে: ${[...String(n)].map(d=>d+' = '+pad(+d,4)).join(', ')}।`)},
 asc:r=>{const k=ri(r,1,25),low=r()<.5,b=low?97:65,c=String.fromCharCode(b+k);return mk(`ASCII-তে ${low?'a = 97':'A = 65'} হলে ${c}-এর মান কত?`,b+k,[b+k+1,b+k-1,k+1,b+k+32],`${c} হলো ${low?'a':'A'}-এর পরে ${bn(k)} নম্বর অক্ষর, তাই ${b} + ${k} = ${b+k}।`)},
 rows:r=>{const n=ri(r,2,6);return mk(`${bn(n)}টি চলকের সত্যক সারণিতে কয়টি ইনপুট অবস্থা থাকে?`,2**n,[2*n,2**(n+1),n*n==2**n?n*n+1:n*n,2**n-1],`n টি চলকে 2<sup>n</sup>টি অবস্থা। 2<sup>${n}</sup> = ${2**n}।`)},
 val:r=>{const E=[['A + '+o('B')+' · C',(a,b,c)=>a|(1-b)&c],[o('A + B')+' + C',(a,b,c)=>1-(a|b)|c],['A · B + '+o('C'),(a,b,c)=>a&b|(1-c)],[o('A')+' · (B + C)',(a,b,c)=>(1-a)&(b|c)],[o('A · C')+' · B',(a,b,c)=>1-(a&c)&b]],[t,f]=pk(r,E),L=['1, 0, 1','0, 1, 1','1, 1, 0','0, 0, 1','0, 1, 0','0, 0, 0','1, 1, 1','1, 0, 0'],v=x=>f(...x.split(', ').map(Number)),want=ri(r,0,1),one=L.filter(x=>v(x)==want),two=L.filter(x=>v(x)!=want);if(two.length<3)return G.val(r);return mk(`Y = ${t}। A, B, C-এর কোন মানের জন্য Y = ${want}?`,pk(r,one),shuf(two,r),`মানগুলো বসিয়ে দেখো: আগে পূরক, তারপর গুণ, শেষে যোগ। শুধু সঠিক উত্তরটিতে Y = ${want}।`)},
 col:T=>r=>{const t=pk(r,T),f=x=>[0,1,2,3].map(i=>FN[x](i>>1,i&1)).join(', ');return mk(`${t} গেটে AB = 00, 01, 10, 11 দিলে আউটপুট ক্রমে কী হবে?`,f(t),shuf(['AND','OR','NAND','NOR','XOR','XNOR'].filter(x=>x!=t),r).map(f),`${t}: Y = ${EQ[t]}। চারটি অবস্থায় মান বসালে ${f(t)}।`)},
 who:T=>r=>{const t=pk(r,T);return mk(`AB = 00, 01, 10, 11 দিলে আউটপুট ক্রমে ${[0,1,2,3].map(i=>FN[t](i>>1,i&1)).join(', ')}। গেটটি কী?`,t,shuf(['AND','OR','NAND','NOR','XOR','XNOR'].filter(x=>x!=t),r),`এই ফলগুলো Y = ${EQ[t]} সমীকরণের সঙ্গে মেলে, তাই ${t}।`)},
 enc:r=>{const n=ri(r,1,7);return mk(`8 থেকে 3 লাইন এনকোডারে শুধু ${n} নম্বর লাইনে 1 দিলে আউটপুট কী?`,pad(n,3),shuf([0,1,2,3,4,5,6,7].filter(x=>x!=n),r).map(x=>pad(x,3)),`এনকোডার লাইনের নম্বরটিই বাইনারিতে দেয়: ${n} = ${pad(n,3)}।`)},
 dec:r=>{const n=ri(r,0,7);return mk(`3 থেকে 8 লাইন ডিকোডারে ইনপুট ${pad(n,3)} দিলে কোন আউটপুট 1 হবে?`,'Q'+n,shuf([0,1,2,3,4,5,6,7].filter(x=>x!=n),r).map(x=>'Q'+x),`${pad(n,3)} = ${n}, তাই শুধু Q${n} লাইনে 1 আসে।`)},
 lines:r=>{const n=ri(r,2,5),e=r()<.5;return e?mk(`${2**n}টি ইনপুট লাইনের এনকোডারে কয়টি আউটপুট লাইন লাগে?`,n,[2**n,n+1,n-1,2*n+1],`2<sup>n</sup> ইনপুটে n আউটপুট। 2<sup>${n}</sup> = ${2**n}, তাই ${n}।`):mk(`${bn(n)}টি ইনপুট লাইনের ডিকোডারে সর্বোচ্চ কয়টি আউটপুট লাইন থাকে?`,2**n,[2*n,n,2**n-1,2**(n+1)],`n ইনপুটে 2<sup>n</sup> আউটপুট। 2<sup>${n}</sup> = ${2**n}।`)},
 full:r=>{const x=ri(r,0,1),y=ri(r,0,1),c=ri(r,0,1),s=x+y+c,f=v=>`S = ${v&1}, C<sub>OUT</sub> = ${v>>1}`;return mk(`ফুল অ্যাডারে x = ${x}, y = ${y}, C<sub>IN</sub> = ${c} হলে আউটপুট কী?`,f(s),[0,1,2,3].filter(v=>v!=s).map(f),`${x} + ${y} + ${c} = ${s}, বাইনারিতে ${pad(s,2)}। ডানেরটি S, বাঁয়েরটি ক্যারি।`)},
 mod:r=>{const n=ri(r,2,6);return r()<.5?mk(`${bn(n)}টি ফ্লিপ-ফ্লপের বাইনারি কাউন্টারের মোড নম্বর কত?`,2**n,[2**n-1,2*n,n,2**(n+1)],`মোড নম্বর 2<sup>n</sup>। 2<sup>${n}</sup> = ${2**n}।`):mk(`${bn(n)} বিটের বাইনারি কাউন্টার সর্বোচ্চ কোন সংখ্যা দেখাতে পারে?`,2**n-1,[2**n,2*n,n,2**(n+1)-1],`0 থেকে 2<sup>n</sup> − 1 পর্যন্ত, তাই ${2**n-1}।`)},
 cnt:r=>{const p=ri(r,9,30),v=p%8;return mk(`3 বিটের বাইনারি কাউন্টার 000 থেকে শুরু করে ${p}টি পালস পেল। এখন কী দেখাবে?`,pad(v,3),shuf([0,1,2,3,4,5,6,7].filter(x=>x!=v),r).map(x=>pad(x,3)),`প্রতি 8 পালসে আবার 000। ${p} ÷ 8-এর ভাগশেষ ${v} = ${pad(v,3)}।`)},
 shift:r=>{const v=ri(r,1,15),d=ri(r,0,1),a=v>>1|d<<3;return mk(`4 বিটের ডানে সরা শিফট রেজিস্টারে আছে ${pad(v,4)}। বাঁ দিকের ইনপুটে ${d} রেখে একটি ক্লক পালস দিলে কী থাকবে?`,pad(a,4),[pad(v>>1|(1-d)<<3,4),pad((v<<1|d)&15,4),pad(v,4),pad(a^1,4),pad(a^2,4)],`সব বিট এক ঘর ডানে সরে, ডানের বিট বেরিয়ে যায়, আর বাঁয়ে ${d} ঢোকে: ${pad(a,4)}।`)},
};
const ALLS=[];let LESSONS=ALLS;const lesson=x=>{x.ch=+x.id[0];x.n=+x.id.split('-')[1]-1;ALLS.push(x)};
