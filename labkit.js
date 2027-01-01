/* সব ল্যাবের একই কাঠামো: মাথা, এখনকার কাজ, দেখিয়ে দেওয়া, আঙুলের ইশারা, উদ্‌যাপন।
   ল্যাব নিজে বারবার নতুন করে আঁকে, তাই বাড়তি সবকিছু ল্যাবের বাইরে মোড়কে থাকে। */
const LKT=(()=>{
const HAND='<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M17 27V8a5 5 0 0 1 10 0v15l11 3q6 2 5 9l-2 10q-2 8-10 8H21q-6 0-9-6L4 34q-2-5 3-6 3 0 5 3l5 6z" fill="#fff" stroke="#0b1f4d" stroke-width="3.500" stroke-linejoin="round"/></svg>'.replace('.500"','.5"');
const vis=e=>e&&e.offsetParent!==null&&e.getBoundingClientRect().height>6,HLP=/সাহায্য|আবার শুরু|মোছো|মুছে/,ctl='button:not([disabled]),input,textarea,select,[data-k]:not([disabled])';
const cs=e=>[...e.querySelectorAll(ctl)].filter(x=>x.getBoundingClientRect().height>6),lab=b=>b.textContent.trim().replace(/\s+/g,' ');
/* ল্যাবের একটি অংশ দেখে বলা, এটা দিয়ে কী করতে হয় */
function tell(c){const n=c.classList,B=cs(c);
 if(n.contains('lgl'))return'এখন এই কাজটা করবে। শেষ হলে পরেরটা নিজে আসবে।';
 if(n.contains('say'))return'বুদ্ধি আর ভুলের কারণ এখানে লেখা থাকে। আটকালে এটা পড়ো।';
 if(n.contains('mcard')||n.contains('mdk'))return'কার্ডটা পড়ো। তারপর আঙুল দিয়ে টেনে ঠিক ঘরে ফেলো।';
 if(n.contains('q'))return'কী চাওয়া হচ্ছে, এখানে লেখা আছে।';
 if(n.contains('cap')||n.contains('mct')||!c.getBoundingClientRect().height)return'';
 if(c.matches('iframe'))return'এর ভেতরেই কাজ। সুইচে চাপ দাও, উপর-নিচ করে সব দেখো।';
 if(c.querySelector('textarea')&&(n.contains('cp')||c.querySelector('.cp,.src')))return'এটা কোড লেখার ঘর। ভেতরে চাপ দিয়ে লেখো বা বদলাও।'+(c.querySelector('button')?' নিচের ছোট বোতাম চাপলে কোড নিজে বসে যায়।':'');
 if(!B.length)return n.contains('hs')||n.contains('dbv')||c.querySelector('.out,iframe')||c.matches('pv-box')?'ফল এখানে দেখা যাবে।':n.contains('code')||c.matches('pre')?'এই কোডটা পড়ো।':n.contains('dials')?'মাপগুলো এখানে। তুমি কিছু বদলালে এগুলোও বদলাবে।':'এখানে চোখ রাখো। তুমি যা করবে, তার ফল এখানে দেখা যাবে।';
 const go=B.find(x=>x.matches('.go')),o=B.filter(x=>x!=go&&!HLP.test(lab(x)));
 if(!go&&!o.length)return'আটকে গেলে এখান থেকে সাহায্য নাও।';
 if(c.querySelector('.rk'))return'সুইচে চাপ দাও। 0 মানে বন্ধ, 1 মানে চালু।'+(go?` শেষে "${lab(go)}" চাপো।`:'');
 if(o.some(x=>x.matches('input[type=range]')))return'দাগটা টেনে মান বদলাও।';
 if(o.some(x=>x.matches('input,textarea')))return'এখানে লেখো।'+(go?` তারপর "${lab(go)}" চাপো।`:'');
 if(go)return o.length?`বোতাম চেপে দেখো কী বদলায়। তৈরি হলে "${lab(go)}" চাপো।`:`এবার "${lab(go)}" চাপো।`;
 if(c.matches('svg')||c.querySelector('svg [data-k]'))return'ছবির ভেতরে চাপ দাও, কী বদলায় দেখো।';
 return o.length>1?'এখান থেকে একটা বেছে চাপ দাও।':'এখানে চাপ দাও।'}
const parts=el=>{const R=[];let res=0,act=0;for(const c of el.children){if(!vis(c)&&c.tagName!='svg'&&c.tagName!='IFRAME')continue;const t=tell(c);if(!t)continue;const a=cs(c).length;if(a&&!c.matches('.lgl')){if(++act>4)continue}else if(!c.matches('.lgl,.say,.q,.mcard,.mdk')&&++res>1)continue;R.push([c,t])}return R};
const first=el=>[...el.children].find(c=>{if(c.matches('.lgl,.say,.q'))return 0;if(c.matches('.mdk'))return 0;const B=cs(c);return B.length&&!B.every(x=>HLP.test(lab(x)))});

/* দেখিয়ে দাও: এক এক করে আলো ফেলা */
let T=null;
const stop=()=>{if(!T)return;T.o.remove();document.body.classList.remove('touring');removeEventListener('resize',T.p);removeEventListener('scroll',T.p);document.removeEventListener('keydown',T.k);const b=T.b;T=null;b&&b.isConnected&&b.focus({preventScroll:true})};
function tour(el,b){stop();let P=parts(el),i=0;if(!P.length)return;const o=document.createElement('div');o.className='lbt';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','ল্যাব চেনো');
 o.innerHTML=`<div class="lbr"></div><div class="lbh">${HAND}</div><div class="lbb"><div aria-live="polite"><small></small><p></p></div><div class="lbn"><button data-x="0">বন্ধ</button><button data-x="1" class="go">পরেরটা</button></div></div>`;document.body.append(o);document.body.classList.add('touring');
 const[r,h,u]=o.children;
 const pos=()=>{const e=P[i][0];if(!e.isConnected)return stop();const q=e.getBoundingClientRect(),H=innerHeight,top=Math.max(4,q.top-8),bot=Math.min(H-4,q.bottom+8);r.style.cssText=`left:${Math.max(3,q.left-8)}px;top:${top}px;width:${Math.min(innerWidth-6,q.width+16)}px;height:${Math.max(30,bot-top)}px`;
  const bh=u.offsetHeight,below=bot+bh+30<H,y=below?bot+22:top-bh-22>4?top-bh-22:H-bh-12;u.style.top=y+'px';u.style.left=Math.max(12,Math.min(innerWidth-u.offsetWidth-12,q.left+q.width/2-u.offsetWidth/2))+'px';
  const a=cs(e)[0]&&!e.matches('.lgl,.say');h.hidden=!a;if(a){const z=(e.querySelector('.src')||cs(e).find(x=>x.matches('.go'))||cs(e)[0]).getBoundingClientRect();h.style.left=Math.min(innerWidth-54,z.left+z.width/2-8)+'px';h.style.top=Math.min(H-64,z.top+z.height*.55)+'px'}};
 const show=()=>{const[e,t]=P[i];u.querySelector('small').textContent=`${bn(i+1)}/${bn(P.length)}`;u.querySelector('p').textContent=t;u.querySelector('.go').textContent=i<P.length-1?'পরেরটা':'বুঝেছি, শুরু করি';const q=e.getBoundingClientRect(),H=innerHeight;scrollBy({top:q.height>H*.5?q.top-150:q.top+q.height/2-H*.4,behavior:'instant'});pos()};
 o.onclick=e=>{const x=e.target.closest('[data-x]');if(!x){if(e.target==o)stop();return}if(x.dataset.x=='0'||i==P.length-1){const last=x.dataset.x=='1';stop();if(last){el.closest('.lkw')?.scrollIntoView({block:'start',behavior:'smooth'})}}else{i++;show()}};
 T={o,p:pos,b,k:e=>{if(e.key=='Escape')stop();else if(e.key=='Tab'){const f=[...u.querySelectorAll('button')];e.preventDefault();f[(f.indexOf(document.activeElement)+1)%2].focus()}}};
 addEventListener('resize',pos);addEventListener('scroll',pos,{passive:true});document.addEventListener('keydown',T.k);show();u.querySelector('.go').focus({preventScroll:true})}

/* চোখের আড়ালের বার্তা নিচে ভেসে ওঠে */
let tt=0;const toast=t=>{let e=$('lbto');if(!e){e=document.createElement('div');e.id='lbto';e.setAttribute('aria-hidden','true');document.body.append(e)}e.innerHTML=FACE+'<span></span>';e.lastChild.innerHTML=t;e.className='';void e.offsetWidth;e.className='on';clearTimeout(tt);tt=setTimeout(()=>e.className='',4200)};
const party=(w,t,big)=>{const d=document.createElement('div');d.className='lbp '+(big?'big':'');d.setAttribute('aria-hidden','true');d.innerHTML=`<b><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>${t}</b>${Array.from({length:big?34:18},(_,i)=>`<i style="--x:${(Math.random()*2-1).toFixed(2)};--y:${(-.3-Math.random()).toFixed(2)};--r:${ri(Math.random,-400,400)}deg;--c:${['#ffd23f','#ff8a1f','#4da3ff','#3ec6b8','#7fdca0'][i%5]}"></i>`).join('')}`.replace(/\.500/g,'.5');w.append(d);setTimeout(()=>d.remove(),big?2400:1600)};

function wrap(el,l,i,nm){const w=document.createElement('div'),key=l.id+':'+i;w.className='lkw c'+l.ch;el.before(w);const H=el.previousElementSibling;
 const hd=document.createElement('div');hd.className='lkh cv';const dl=w.previousElementSibling;if(dl?.matches('.dlh'))hd.append(dl);hd.insertAdjacentHTML('beforeend',`<button class="lkg">${HAND}<span>দেখিয়ে দাও</span></button>`);w.append(hd,el);
 const hand=document.createElement('div');hand.className='lkp';hand.hidden=true;hand.setAttribute('aria-hidden','true');hand.innerHTML=HAND+'<b></b>';w.append(hand);
 let touched=!!(st.lbs||{})[key],ok=el.querySelectorAll('.goals .ok').length,msg=el.querySelector('.say')?.textContent||'',seen=0;
 const place=()=>{const c=!touched&&seen&&first(el);hand.hidden=!c;if(!c)return;const B=cs(c).filter(x=>!HLP.test(lab(x))),W=w.getBoundingClientRect(),go=B.find(x=>x.matches('.go'))&&B.length==1,a=c.getBoundingClientRect(),z=B[0].getBoundingClientRect(),many=B.length>1&&!c.querySelector('.cp,.src,textarea,.rk')&&!c.matches('.cp');
  const sr=c.querySelector('.src')?.getBoundingClientRect(),x=(sr?sr.left+sr.width*.5:c.matches('.cp')||c.querySelector('.src')?a.left+a.width*.5:many?a.left+Math.min(a.width,z.width*2)*.5:z.left+z.width*.6)-W.left,y=(sr?sr.top+sr.height*.35:c.matches('.cp')?a.top+a.height*.25:z.top+z.height*.6)-W.top;hand.style.left=Math.min(W.width-60,x)+'px';hand.style.top=y+'px';hand.classList.toggle('sw',!!many);hand.classList.toggle('lf',x>W.width*.55);hand.lastChild.textContent=c.matches('.cp')?'এখানে লেখো':c.querySelector('.rk')?'সুইচে চাপ দাও':many?'বেছে চাপ দাও':'এখানে চাপ দাও'};
 const off=()=>{if(touched)return;touched=true;(st.lbs=st.lbs||{})[key]=1;save();hand.hidden=true};
 el.addEventListener('pointerdown',e=>{if(e.target.closest(ctl))off()},true);el.addEventListener('keydown',off,true);
 hd.querySelector('.lkg').onclick=e=>{e.stopPropagation();tour(el,e.currentTarget)};
 new MutationObserver(()=>{const n=el.querySelectorAll('.goals .ok').length,all=el.querySelectorAll('.goals li').length,s=el.querySelector('.say'),m=s?.textContent||'';
  if(n>ok&&seen){const fin=n>=all;party(w,fin?'ল্যাব শেষ!':`কাজ ${bn(n)} শেষ!`,fin);const t=w.getBoundingClientRect().top;if(t<40&&!T)setTimeout(()=>{if(el.isConnected&&w.offsetParent)scrollTo({top:w.getBoundingClientRect().top+scrollY-(innerWidth<860?136:136),behavior:'smooth'})},fin?1500:900)}
  else if(m!=msg&&m&&seen){const q=s.getBoundingClientRect();if(q.top>innerHeight-110||q.bottom<130)toast(s.querySelector('span').innerHTML);s.classList.add('nw')}
  ok=n;msg=m;if(!touched)place()}).observe(el,{childList:true,subtree:true});
 if('IntersectionObserver'in window)new IntersectionObserver(E=>{if(E[0].isIntersecting){seen=1;place()}},{threshold:.2}).observe(el);else seen=1;
 if(!touched)addEventListener('resize',function f(){if(!el.isConnected||touched)return removeEventListener('resize',f);place()})}
addEventListener('hashchange',()=>{stop();const e=$('lbto');if(e)e.className=''});
return{on:l=>document.querySelectorAll('#lab .bench').forEach((e,i)=>wrap(e,l,i)),stop}})();
