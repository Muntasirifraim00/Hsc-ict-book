const $=i=>document.getElementById(i),KEY='ict-lab-v7',DAY=864e5;
const CLOUD=!!(CLOUD_CFG.url&&CLOUD_CFG.key);
const DEMO={s:['ICT-2026-001','demo1234','রাফি আহমেদ'],t:['TEACHER-01','demo1234','ডেমো শিক্ষক']};
const fresh=()=>({user:'',lab:{},pr:{},ex:[],log:[],right:0,wrong:{},open:false,ch:2,code:'',py:'',sql:'',cur:null,pk:null,cq:{},cqr:{},dt:{},pw:{},ft:{cur:null,h:[]},cqw:{},pl:null,dg:null,dgc:null,xl:{},sr:{},srs:null,cqh:{}});
/* AP: এই ফোনের কথা (পরিচয় দেখা হয়েছে কি না, নিজের নাম)। নিজের অগ্রগতি ডেমো থেকে আলাদা জায়গায় থাকে */
let AP={};try{AP=JSON.parse(localStorage.getItem('ict-lab-app'))||{}}catch(e){}if(CLOUD)AP.me=0;
const saveAP=()=>{try{localStorage.setItem('ict-lab-app',JSON.stringify(AP))}catch(e){}},SK=()=>KEY+(AP.me?'-me':'');
let st=fresh(),had=false;const load=()=>{st=fresh();had=false;try{const z=localStorage.getItem(SK());if(z){st=Object.assign(st,JSON.parse(z));had=true}}catch(e){}};if(!CLOUD)load();
const save=()=>{if(CLOUD)return CLD.saved();try{localStorage.setItem(SK(),JSON.stringify(st))}catch(e){}};
const isFin=x=>/^final/.test(x),finId=()=>st.ch==3?'final':'final'+st.ch,chOf=id=>isFin(id)?+id.slice(5)||3:+id[0],setCh=n=>{st.ch=n;LESSONS=ALLS.filter(l=>l.ch==n)};
const by=id=>ALLS.find(l=>l.id==id),best=id=>st.ex.filter(x=>x.l==id).reduce((m,x)=>Math.max(m,x.s),-1);
const passed=id=>best(id)>=(isFin(id)?15:6),isT=()=>st.user=='t',ALL=()=>st.open||isT();
const isOpen=()=>true,finOpen=()=>ALL()||LESSONS.every(l=>passed(l.id));
const points=()=>rawPts()+(CLOUD?CLD.off:0),myN=()=>CLOUD?E(CLD.me?.name||''):AP.me?E(AP.nm||''):DEMO.s[2],myC=()=>E(BR.c||(CLOUD?CLD.me?.center||'':AP.me?'':'ডেমো কোচিং সেন্টার'));
const rawPts=()=>Object.keys(st.lab).length*20+Object.values(st.pr).reduce((a,x)=>a+Object.keys(x).length*2,0)+[...ALLS.map(l=>l.id),'final','final4','final5','final6','final1','final2'].reduce((a,i)=>a+Math.max(0,best(i))*10,0)+st.ex.reduce((a,x)=>a+(/^(mix|rev|model)$/.test(x.l)?x.s*2:0),0);
const gain=f=>{const p=points();st.touched=1;f();const d=points()-p;if(d>0)st.log.push([Date.now(),d]);save();bar()};
const week=()=>st.log.filter(x=>Date.now()-x[0]<7*DAY).reduce((a,x)=>a+x[1],0);
const date=t=>new Date(t).toLocaleString('bn-BD',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});

/* ডেমোর ৯৯ জন: বানানো নাম ও নম্বর, প্রতিবার একই থাকে */
let PEOPLE=CLOUD?[]:(()=>{const r=seeded('class'),F='সাদিয়া,তানভীর,নুসরাত,ইমরান,ফারিয়া,সাকিব,মিম,আরিফ,জান্নাত,রাকিব,সুমাইয়া,নাঈম,তাসনিম,ফাহিম,মাইশা,শাওন,লামিয়া,হাসান,রিমি,তুহিন,অনিক,পূজা,সৌরভ,অর্পিতা,জিসান,নাবিলা,রাশেদ,আয়েশা,মাহিন,ঐশী'.split(','),L='ইসলাম,রহমান,আক্তার,হোসেন,চৌধুরী,দাস,খান,সুলতানা,বড়ুয়া,সরকার,মাহমুদ,কবির'.split(','),u=new Set,a=[];
 while(a.length<99){const n=pk(r,F)+' '+pk(r,L);if(u.has(n))continue;u.add(n);const sk=.45+r()*.5,mk1=(k,fc)=>{const m=Array.from({length:k},(_,i)=>Math.max(6,Math.min(10,Math.round(sk*10+r()*3-1-(i>10?1:0)))));return{k,m,fail:k<15&&r()<fc?ri(r,2,5):0}},k3=Math.min(15,Math.floor(6+r()*15)),k4=k3<9?0:Math.min(15,Math.floor((k3-6)*(1.15+r()*1.3))),k5=k4<9?0:Math.min(15,Math.floor((k4-5)*(.95+r()*1.35))),k1=Math.min(15,Math.floor(8+r()*11)),k2=k1<9?0:Math.min(14,Math.floor((k1-6)*(.75+r()*1.3))),k6=k5<9?0:Math.min(15,Math.floor((k5-5)*(1.0+r()*1.3))),NO={k:0,m:[],fail:0},c={1:mk1(k1,.4),2:k1>8?mk1(k2,.4):NO,3:mk1(k3,.4),4:k3>8?mk1(k4,.4):NO,5:k4>8?mk1(k5,.4):NO,6:k5>8?mk1(k6,.4):NO},ago=Math.floor(r()*r()*14);
  const pts=[1,2,3,4,5,6].reduce((t,h)=>t+c[h].m.reduce((s,x)=>s+x*10+20+2*ri(r,5,10),0)+c[h].fail*10,0)+(k3==15&&r()<.7?ri(r,15,24)*10:0)+(k4==15&&r()<.7?ri(r,15,24)*10:0)+(k5==15&&r()<.7?ri(r,15,24)*10:0)+(k6==15&&r()<.7?ri(r,15,24)*10:0)+(k1==15&&r()<.7?ri(r,15,24)*10:0);a.push({n,id:'ICT-2026-'+String(a.length+2).padStart(3,'0'),c,get k(){return this.c[st.ch].k},get m(){return this.c[st.ch].m},get fail(){return this.c[st.ch].fail},ago,pts,wk:ago<7?Math.round(pts*(.03+r()*.13)):0,right:Math.round(pts/7+r()*60)})}return a})();
const ME=()=>({n:myN(),id:CLOUD?(CLD.me?.login||'').toUpperCase():DEMO.s[0],me:1,k:LESSONS.filter(l=>passed(l.id)).length,m:LESSONS.filter(l=>best(l.id)>=0).map(l=>best(l.id)),ago:0,pts:points(),wk:CLOUD&&CLD.row?CLD.row.wk:week(),right:CLOUD&&CLD.row?CLD.row.right:st.right}),crowd=()=>CLOUD&&isT()?PEOPLE:AP.me&&!isT()?[ME()]:[...PEOPLE,ME()];
const ranked=k=>crowd().sort((a,b)=>b[k]-a[k]||(a.me?1:b.me?-1:0)),rankOf=k=>ranked(k).findIndex(x=>x.me)+1;
const avg=m=>m.length?m.reduce((a,b)=>a+b,0)/m.length:0;

const IC={home:'M4 11 12 4l8 7v9H4zM10 20v-6h4v6',me:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',intro:'M4 11 12 4l8 7v9H4zM10 20v-6h4v6',chapters:'M4 5h7v15H4zM13 5h7v15h-7z',exams:'M6 3h9l4 4v14H6zM9 12l2.500 2.500L15.500 10M9 18h7',results:'M5 20V11M12 20V4M19 20v-6',mistakes:'M6 3h12v18H6zM9 9l6 6M15 9l-6 6',paper:'M6 3h9l4 4v14H6zM9 9h5M9 13h7M9 17h7',rank:'M7 4h10v6a5 5 0 0 1-10 0zM12 15v5M8 20h8',teacher:'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20a6 6 0 0 1 12 0M16 11a3 3 0 1 0 0-6M17 14a6 6 0 0 1 5 6'};
function bar(){const h=location.hash.slice(1);document.body.classList.toggle('anon',!st.user);if(!st.user){$('nav').innerHTML='';$('top').innerHTML=`<b><a href="#intro">${bLogo()}${E(BR.n)}</a></b>${h=='login'||want?'':'<a class="btn lg1" href="#login">লগইন</a>'}`;return}
 $('top').innerHTML=`<b><a href="#${isT()?'teacher':'home'}">${bLogo()}${E(BR.n)}</a></b><span><a href="#me" ${isT()?'':'title="আমার পাতা"'}>${isT()?'শিক্ষক':bn(points())+' পয়েন্ট'}</a>${CLOUD&&!isT()?`<small id="syn">${CLD.stat}</small>`:''}</span><button id="out">বের হও</button>`;
 $('nav').innerHTML=(isT()?[['teacher','ক্লাস'],['paper','প্রশ্নপত্র'],['chapters','বই'],['rank','লিডারবোর্ড'],['me','আমি']]:[['home','হোম'],['chapters','বই'],['exams','পরীক্ষা'],AP.me?['results','ফলাফল']:['rank','লিডারবোর্ড'],['me','আমি']]).map(([k,t])=>`<a href="#${k}" class="${h==k||k=='home'&&(!h||/^plan/.test(h))||k=='teacher'&&!h||k=='me'&&(h=='intro'||!AP.me&&/^(results|r-)/.test(h))||k=='paper'&&/^paper/.test(h)||k=='teacher'&&/^(brand|add)/.test(h)||k=='chapters'&&/^([lc]-|ch3|code|py|sql)/.test(h)||k=='exams'&&/^(pick|chx|cq|mistakes|sr|x-|diag|dt|prac|full|viva|old)/.test(h)||k=='results'&&/^r-/.test(h)||k=='teacher'&&/^s-/.test(h)?'cur':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>${t}</a>`).join('')}
document.addEventListener('click',e=>{const oB=e.target.id=='out'?e.target:e.target.closest?.('[data-out]');if(oB&&CLOUD){oB.disabled=true;oB.textContent='জমা হচ্ছে…';want='';CLD.signOut().then(()=>{EX=null;setCh(1);if(location.hash=='#login')route();else go('login')})}else if(e.target.id=='out'||e.target.closest?.('[data-out]')){st.user='';want='';EX=null;save();go('login')}});
const go=h=>{if(location.hash=='#'+h)route();else location.hash=h};
const page=h=>{$('app').innerHTML=h;scrollTo(0,0)};

/* প্রশ্নকার্ড: একটি করে প্রশ্ন, সঙ্গে সঙ্গে ব্যাখ্যা */
const wkey=q=>q[0]+'|'+q[1][0];
const noteWrong=(l,q)=>{st.wrong[wkey(q)]=[l,q];SR.no(l,q)};
function quiz(el,items,on){let i=0,order=null,pick=null;const res=[];const draw=()=>{const n=items.length;if(i>=n){el.innerHTML=`<div class="dots">${res.map(r=>`<i class="${r?'d':'c'}"></i>`).join('')}</div>`+on.end(res);return}
 const q=items[i];order=order||shuf(q[1]);const ok=pick===q[1][0];
 el.innerHTML=`<div class="dots">${items.map((_,j)=>`<i class="${j<i?(res[j]?'d':'c'):''}"></i>`).join('')}</div><p class="cap">প্রশ্ন ${bn(i+1)} / ${bn(n)}</p><p class="q">${q[0]}</p><div class="opts">${order.map((x,j)=>`<button data-o="${j}" class="${pick!=null?(x===q[1][0]?'r':x===pick?'x':''):''}" ${pick!=null?'disabled':''}>${x}</button>`).join('')}</div>${pick!=null?`<div aria-live="polite"><p class="${ok?'good':'bad'}">${ok?'ঠিক!':'হয়নি। সবুজটি সঠিক।'}</p><p>${q[2]}</p><div class="row"><button class="go" id="nq">${i+1<n?'পরের প্রশ্ন':'শেষ'}</button></div></div>`:''}`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.o!=null&&pick==null){pick=order[+b.dataset.o];res[i]=pick===items[i][1][0];on.ans(i,res[i],items[i]);draw();$('nq').focus({preventScroll:true})}else if(b.id=='nq'){i++;order=pick=null;draw()}else if(b.id=='again'){i=0;res.length=0;order=pick=null;draw()}};draw()}
const practice=l=>{const seen=new Set;return l.p.map((q,i)=>{if(typeof q!='function'){seen.add(q[0]);return q}for(let n=0;;n++){const z=q(seeded(l.id+':'+i+':'+n));if(!seen.has(z[0])||n>40){seen.add(z[0]);return z}}})};
const draw=(l,n,R=Math.random)=>{const seen=new Set,out=[],add=q=>{if(!seen.has(q[0])){seen.add(q[0]);out.push(q);return 1}};const stat=shuf(l.g.length?l.e:[...l.e,...l.p.filter(q=>typeof q!='function')],R),ng=l.g.length?Math.min(l.mix,n):0;for(const q of stat)if(out.length<n-ng)add(q);let t=0;while(out.length<n&&t++<400)add(pk(R,l.g)(R));for(const q of stat)if(out.length<n)add(q);return shuf(out,R)};
const finalQs=(R=Math.random)=>{const o=[...LESSONS,...shuf(LESSONS,R).slice(0,10)],seen=new Set,qs=[];for(const x of o)for(let t=0;t<30;t++){const q=draw(x,x.g.length?x.mix+2:3,R)[0];if(!seen.has(q[0])){seen.add(q[0]);qs.push([x.id,q]);break}}return qs};

const nextL=()=>LESSONS.find(l=>!passed(l.id));

/* পরীক্ষা: বাকিটা exam.js-এ */
let EX=null,TK=0;
let LAST=null,want='';
/* ডেমো ডেটা: রাফির বানানো অগ্রগতি। lv ০ = নতুন, ১ = দ্বিতীয় ছাড়া সব শেষ, দ্বিতীয় চলছে, ২ = সব শেষ */
const day0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return+d};
function seedDemo(lv){const s=fresh(),now=Date.now(),r=seeded('rafi'+lv),keep=st.code,kp=st.py,kq=st.sql;s.user=st.user;s.seen=st.seen;s.lv=lv;s.at=day0(now);s.code=keep||'';s.py=kp||'';s.sql=kq||'';
 const SC={3:[8,9,10,7,8,9,9,7,10,8,9,8,9,8,10],4:[9,8,10,8,9,7,8,9,10,8,9,7,9,8,10],5:[10,8,9,9,8,7,9,8,10,9,8,9,8,10,9],6:[9,10,8,9,10,8,9,9,8,10,9,9,8,10,9],1:[9,10,9,8,10,8,9,9,8,10,9,8,9,10,9],2:[9,10,8,9,10,9,8,10,9,8,9,10,8,9,10]},FL={3:{4:5,7:4},4:{3:5,11:4},5:{5:4,10:5},6:{3:5,10:4},1:{2:5,9:4},2:{3:5,12:4}},ses=[];
 for(const[ch,n]of lv==2?[[3,15],[4,15],[5,15],[6,15],[1,15],[2,15]]:lv?[[3,15],[4,15],[5,15],[6,15],[1,15],[2,7]]:[]){setCh(ch);LESSONS.slice(0,n).forEach((l,i)=>{if(FL[ch][i])ses.push([l.id,FL[ch][i]]);ses.push([l.id,SC[ch][i]])});if(n==15){if(ch==3)ses.push([finId(),13]);ses.push([finId(),{3:21,4:22,5:23,6:22,1:24,2:23}[ch]])}else ses.push([LESSONS[n].id,5])}
 const top={};ses.forEach(([id,sc],j)=>{setCh(chOf(id));const l=by(id),b=ses.length-1-j,d=day0(now)-(b<5?b:6+Math.round((b-5)*.36))*DAY,t=Math.min(now-25*6e4,d+(18+ri(r,0,3))*36e5+ri(r,0,59)*6e4);
   if(l&&!s.lab[id]){s.lab[id]=1;const k=ri(r,8,10);s.pr[id]={};for(let i=0;i<k;i++)s.pr[id][i]=1;s.right+=k;s.log.push([t-3e6,20+2*k])}
   const qs=l?draw(l,10,r).map(q=>[id,q]):finalQs(r),w=shuf(qs,r).slice(0,qs.length-sc).map(([L,q])=>[L,q,q[1][ri(r,1,3)]]);s.ex.push({l:id,t,s:sc,n:qs.length,w});s.right+=sc;
   const g=Math.max(0,sc-(top[id]||0));top[id]=Math.max(top[id]||0,sc);if(g)s.log.push([t,g*10]);if(b<9)w.slice(0,3).forEach(x=>s.wrong[wkey(x[1])]=[x[0],x[1]])});
 if(lv){const q=seeded('cx'+lv),nw=(id,sc,ago,qs,mn)=>{const t=Math.min(now-4e6,day0(now)-ago*DAY+20*36e5+ri(q,0,50)*6e4),ts={},w=shuf(qs,q).slice(0,qs.length-sc).map(([L,z])=>[L,z,q()<.2?null:z[1][ri(q,1,3)]]);qs.forEach(([L])=>(ts[L]=ts[L]||[0,0])[1]++);Object.keys(ts).forEach(L=>ts[L][0]=ts[L][1]-w.filter(x=>x[0]==L).length);s.ex.push({l:id,t,s:sc,n:qs.length,w,ts,d:mn*6e4+ri(q,5,55)*1e3});s.right+=sc;s.log.push([t,sc*2])},P=(c,a,k)=>{setCh(c);return LESSONS.slice(...a).flatMap(l=>draw(l,k,q).map(z=>[l.id,z]))};
  nw('model',19,6,[1,2,3,4,5,6].flatMap((c,i)=>P(c,[0,i==2?5:4],1)),21);nw('mix',12,3,P(5,[5,10],3),11);nw('rev',8,1,P(3,[6,11],2),7);s.cq={'3-0':[1,2,2,3],'4-0':[1,1,3,3],'1-2':[1,2,2,2],'2-3':[1,1,2,3],'5-4':[1,2,3,2]},s.pw={'h-0':[1,1,1,1],'h-1':[1,1,1,1],'h-4':[1,1,0,0],'p-0':[1,1,1,1],'p-1':[1,1,1,1],'p-2':[1,1,1,0],'s-0':[1,1,1,1],'g-0':[1,1,0,0]},s.dt=Object.fromEntries(['3-1','3-2','3-3','3-4','3-5','4-1','4-2','4-3','5-1','5-2','1-1','1-2'].map((x,i)=>[x,[1,i%3?1:0,i%4?0:1]]));
  s.ex.forEach(x=>{if(!x.d)x.d=(x.n>10?ri(q,16,23):ri(q,4,8))*6e4+ri(q,5,55)*1e3});s.ex.sort((a,b)=>a.t-b.t);const mx=s.ex.findLastIndex(x=>x.l=='model');if(mx>=0)s.ft={cur:null,h:[{t:s.ex[mx].t,s:s.ex[mx].s,xi:mx,cq:JSON.parse(JSON.stringify(s.cq)),set:['1-2','2-3','3-0','3-5','4-0','4-6','5-4','6-1'],d:171*6e4,tm:1,p:null}]}}
 /* রিভিশনের সিঁড়ি: আগের ভুলগুলো নানা ধাপে */s.ex.forEach((x,i)=>x.w.slice(3,6).forEach(([L,q],j)=>{const k=wkey(q),z=i*3+j,b=[1,0,2,4,1,3,4,2][z%8];if(!s.wrong[k])s.sr[k]=b>3?{L,b,t:x.t,n:1}:{L,q,b,d:day0(day0(now)+(z%5==0?0:1+z*3%[1,3,7,16][b])*DAY+36e5),t:x.t,n:1+z%3%2}}));
 const e=new Date(day0(now));if(lv!=0){e.setDate(e.getDate()+(lv==1?74:32));s.pl={end:+e,off:[5],ch:2,p:1,day:null,tick:{}}} st=s;setCh(2);save()}
/* ডেমো আর নিজের অ্যাকাউন্টের মধ্যে যাওয়া-আসা */
const useMe=(m,clean)=>{if(CLOUD)return;save();AP.me=m?1:0;saveAP();EX=null;if(clean){st=fresh();setCh(1);save();return}load();if(!had){if(AP.me)setCh(1);else seedDemo(1)}else setCh(st.ch||1)};
if(CLOUD);else if(!had&&AP.me)setCh(1);else if(!had)seedDemo(1);else{setCh(st.ch||2);if(!st.touched&&st.at&&day0(Date.now())>st.at){const d=day0(Date.now())-st.at;st.at+=d;st.ex.forEach(x=>x.t+=d);st.log.forEach(x=>x[0]+=d);if(st.pl)st.pl.end=day0(st.pl.end+d+36e5);if(st.dg)st.dg.t+=d;Object.values(st.sr||{}).forEach(x=>{x.t+=d;if(x.d)x.d=day0(x.d+d+36e5)});if(st.srs)st.srs.t+=d;(st.ft?.h||[]).forEach(x=>x.t+=d);save()}}
const perDay=n=>{const t=day0(Date.now()),a=Array(n).fill(0);st.log.forEach(([x,p])=>{const i=Math.round((t-day0(x))/DAY);if(i>=0&&i<n)a[n-1-i]+=p});return a};
const streak=()=>{const a=perDay(60).reverse();let i=a[0]?0:1,n=0;while(a[i++])n++;return n};
