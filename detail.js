/* বিস্তারিত পড়ো: পরীক্ষায় লেখার মতো পূর্ণ উত্তর। DTL[topic]=[[বড়?,প্রশ্ন,লেখা],…] */
const DTL={};
const dtI=s=>s.replace(/`([^`]+)`/g,(_,x)=>T(x)).replace(/\*\*([^\n]+?)\*\*(?!\*)/g,'<b>$1</b>');
function dtB(src){const L=src.split('\n'),R=[];let i=0;while(i<L.length){const l=L[i];
 if(l.startsWith('```')){const[k,...a]=l.slice(3).split(' '),b=[];i++;while(L[i]!='```')b.push(L[i++]);i++;const s=b.join('\n');R.push(k=='html'?PRE(s):k=='py'?PO(s,a.length?a.join(' ').split('|'):[]):k=='sql'?SC(s):k=='sqlr'?SO(...s.split('\n===\n')):`<pre class="col">${E(s)}</pre>`);continue}
 if(l.startsWith('| ')){const r=[];while(L[i]?.startsWith('| '))r.push(L[i++].slice(2).split(/ \| /).map(x=>dtI(x.trim())));R.push(table(r[0],r.slice(1)));continue}
 if(l.startsWith('- ')){const r=[];while(L[i]?.startsWith('- '))r.push(dtI(L[i++].slice(2)));R.push(ul(r));continue}
 if(l.startsWith('> '))R.push(`<div class="zfm">${dtI(l.slice(2))}</div>`);else if(l.startsWith('!gate '))R.push(`<div class="zgt">${gateFig(l.slice(6))}</div>`);else if(l.trim())R.push(`<p>${dtI(l)}</p>`);i++}return R.join('')}
function dtS(src){const S=[['','']];let f=0;for(const l of src.split('\n')){if(l.startsWith('```'))f=!f;if(!f&&l[0]=='+')S.push([l.slice(1),'']);else S[S.length-1][1]+=l+'\n'}return S.filter(x=>x[0]||x[1].trim())}
const dtK=(id,n)=>((st.dt||{})[id]||[])[n],dtN=id=>((st.dt||{})[id]||[]).filter(Boolean).length,dtC=c=>chL(c).reduce((a,l)=>a+dtN(l.id),0);
const dtCard=(id,n)=>{const[big,q]=DTL[id][n];return`<article class="zda ${dtK(id,n)?'ok':''}" data-dt="${id}|${n}"><h3><button aria-expanded="false" data-dq="1"><i class="${big?'':'s'}">${big?'বড়':'ছোট'}</i><span>${dtI(q)}</span><em>${dtK(id,n)?'✓':'+'}</em></button></h3><div class="zdb" hidden></div></article>`};
const dtBody=(id,n)=>{const[big,,a]=DTL[id][n],S=dtS(a);return`<div class="zdp">${S.map(([h,b],j)=>`<section>${h?`<h4><button data-dr="1">${big&&S.length>1?`<i>${id[0]=='3'||id[0]=='5'||id[0]=='6'?j+1:bn(j+1)}</i>`:''}${dtI(h)}<u>দেখাও</u></button></h4>`:''}<div class="zdx">${dtB(b)}</div></section>`).join('')}</div><div class="row zdf">${big?'<button data-dh="1">ঢেকে মনে করো</button>':''}<button data-dk="1" class="${dtK(id,n)?'on':'go'}">${dtK(id,n)?'পড়া হয়েছে':'পড়েছি'}</button></div>`};
/* একই ক্লিক-হ্যান্ডলার পাঠ ও উত্তর-ভান্ডার দুই জায়গায় */
function dtClick(e){const b=e.target.closest('.zda button');if(!b)return false;const A=b.closest('.zda'),[id,n]=A.dataset.dt.split('|'),d=b.dataset,B=A.querySelector('.zdb');
 if(d.dq){const o=B.hidden;if(o&&!B.innerHTML)B.innerHTML=dtBody(id,+n);B.hidden=!o;b.setAttribute('aria-expanded',o);A.classList.toggle('op',o);A.querySelector('h3 em').textContent=dtK(id,+n)?'✓':o?'−':'+'}
 else if(d.dh){const c=B.classList.toggle('cov');B.querySelectorAll('.sh').forEach(x=>x.classList.remove('sh'));b.textContent=c?'সব দেখাও':'ঢেকে মনে করো';if(c)A.scrollIntoView({behavior:'smooth',block:'start'})}
 else if(d.dr){if(B.classList.contains('cov'))b.closest('section').classList.toggle('sh')}
 else if(d.dk){st.dt=st.dt||{};const a=st.dt[id]=st.dt[id]||[0,0,0];a[n]=a[n]?0:1;st.touched=1;save();A.classList.toggle('ok',!!a[n]);A.querySelector('h3 em').textContent=a[n]?'✓':'−';b.className=a[n]?'on':'go';b.textContent=a[n]?'পড়া হয়েছে':'পড়েছি';document.querySelectorAll('[data-dtn]').forEach(x=>x.textContent=dtNt(x.dataset.dtn))}
 return true}
const dtNt=k=>k.includes('-')?`${bn(dtN(k))}/৩ পড়া হয়েছে`:`${bn(dtC(+k))}/৪৫টি পড়েছ`;
const dtSec=l=>`<div class="zds"><div class="zdh"><div class="za">${xart('cq')}</div><div><h2>বিস্তারিত পড়ো</h2><p>পরীক্ষার খাতায় যেভাবে লিখবে, ঠিক সেভাবে সাজানো পূর্ণ উত্তর। একটি বড়, দুটি ছোট।</p><b data-dtn="${l.id}">${dtNt(l.id)}</b></div></div>${DTL[l.id].map((_,n)=>dtCard(l.id,n)).join('')}</div>`;
/* উত্তর ভান্ডার: এক জায়গায় ২৭০টি উত্তর, খোঁজা যায় */
let dtF='',dtQ='';
function dtList(){const c=st.ch,D=CH.reduce((a,x)=>a+dtC(x),0),cl=s=>s.replace(/<[^>]*>/g,'').toLowerCase();
 const rows=()=>{const q=cl(dtQ.trim()),P=q?ALLS:chL(c);let k=0;const h=P.map(l=>{const n=DTL[l.id].map((x,i)=>i).filter(i=>{const x=DTL[l.id][i];return(!dtF||(dtF=='b'?x[0]:dtF=='s'?!x[0]:!dtK(l.id,i)))&&(!q||cl(l.t+' '+x[1]+' '+x[2]).includes(q))});if(!n.length||q&&k>40)return'';k+=n.length;return`<div class="zdg"><a class="zdt" href="#l-${l.id}">${pic(l)}<span><small>${l.no}</small><b>${l.t}</b></span></a><div>${n.map(i=>dtCard(l.id,i)).join('')}</div></div>`}).join('');return h?(q?`<p class="cap">${k>40?'প্রথম ':''}${bn(k)}টি উত্তর পাওয়া গেছে, পুরো বই থেকে</p>`:'')+h:'<div class="pn"><p>কিছু পাওয়া যায়নি। অন্য শব্দ দিয়ে খোঁজো বা "সব" বাছো।</p></div>'};
 page(`<section class="cv c2 zhd"><div>${back('exams','পরীক্ষা')}<h1>উত্তর ভান্ডার</h1><p>৯০টি টপিকের ২৭০টি পূর্ণ উত্তর। পড়ো, ঢেকে মনে করো, তারপর খাতায় লেখো।</p><div class="zcs"><span class="cp1"><i style="width:${D/2.7}%"></i></span><b>${bn(D)}/২৭০টি পড়েছ</b></div></div><div class="zha">${xart('cq')}</div></section>
 <section class="chs zcb"><label class="zsr"><span>পুরো বইয়ে খোঁজো</span><input id="dts" type="search" placeholder="যেমন: ফাইবার, NAND, ট্রানজ্যাকশন" autocomplete="off"></label><div class="ztabs">${CH.map(n=>`<button data-ch="${n}" class="c${n} ${c==n?'on':''}" aria-pressed="${c==n}"><b>${bn(n)}</b><span>${CX[n].s}</span>${dtC(n)?`<u>${bn(dtC(n))}</u>`:''}</button>`).join('')}</div>
 <div class="chips">${[['','সব'],['b','বড় উত্তর'],['s','ছোট উত্তর'],['n','বাকি']].map(([k,t])=>`<button data-df="${k}" class="${dtF==k?'on':''}" aria-pressed="${dtF==k}">${t}</button>`).join('')}</div><div id="dtl">${rows()}</div></section>`);
 $('dts').value=dtQ;$('dts').oninput=e=>{dtQ=e.target.value;$('dtl').innerHTML=rows()};
 $('app').onclick=e=>{if(dtClick(e))return;const b=e.target.closest('button');if(!b)return;const y=scrollY;if(b.dataset.df!=null){dtF=b.dataset.df;dtList();scrollTo(0,y)}else if(b.dataset.ch){dtQ=''}}}
const dtAll=()=>CH.reduce((a,x)=>a+dtC(x),0);
