/* ছোট SQL ইঞ্জিন: ষষ্ঠ অধ্যায়ের কুয়েরিগুলো ব্রাউজারেই চলে। নিয়ম SQLite-এর মতো, ফরেন কি সব সময় চালু */
const Sql=(()=>{
class Re{constructor(v){this.r=v}}
const N=v=>v instanceof Re?v.r:v,isN=v=>typeof v=='number'||v instanceof Re;
const fail=(msg,p)=>{const e=new Error(msg);e.sql=1;e.p=p;throw e};
const show=v=>v===null?'NULL':v instanceof Re?(Number.isInteger(v.r)?v.r+'.0':String(v.r)):String(v);
const KW=new Set('SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP AND OR NOT NULL IS IN BETWEEN LIKE ORDER BY ASC DESC DISTINCT GROUP HAVING LIMIT OFFSET JOIN INNER LEFT OUTER ON AS PRIMARY KEY FOREIGN REFERENCES UNIQUE DEFAULT CHECK AUTOINCREMENT INDEX BEGIN COMMIT ROLLBACK TRANSACTION IF EXISTS ALTER ADD COLUMN UNION ALL CASE WHEN THEN ELSE END'.split(' '));
/* শব্দে ভাঙা */
function lex(s){const t=[];let i=0;while(i<s.length){const c=s[i],p=i;let m;
 if(/\s/.test(c)){i++;continue}
 if(s.startsWith('--',i)){while(i<s.length&&s[i]!='\n')i++;continue}
 if(s.startsWith('/*',i)){const e=s.indexOf('*/',i);i=e<0?s.length:e+2;continue}
 if(/['‘’]/.test(c)){let v='';i++;for(;;){if(i>=s.length)fail('unrecognized token: "'+s.slice(p,p+20).split('\n')[0]+'"',p);if(/['‘’]/.test(s[i])){if(/['‘’]/.test(s[i+1]||'')){v+="'";i+=2;continue}i++;break}v+=s[i++]}t.push({k:'s',v,p});continue}
 if(/["“”`]/.test(c)){let v='';i++;while(i<s.length&&!/["“”`]/.test(s[i]))v+=s[i++];if(i>=s.length)fail('unrecognized token: "'+s.slice(p,p+20).split('\n')[0]+'"',p);i++;t.push({k:'i',v,p,q:1});continue}
 if(m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i))){i+=m[0].length;if(/[A-Za-z_]/.test(s[i]||'')){const w=/^\w+/.exec(s.slice(i))[0];fail(`unrecognized token: "${m[0]+w}"`,p)}t.push({k:'n',v:/\./.test(m[0])?new Re(+m[0]):+m[0],p,t:m[0]});continue}
 if(m=/^[A-Za-z_\u0980-\u09ff][\w\u0980-\u09ff]*/.exec(s.slice(i))){i+=m[0].length;const u=m[0].toUpperCase();t.push(KW.has(u)?{k:'k',v:u,p,t:m[0]}:{k:'i',v:m[0],p});continue}
 if(m=/^(<>|!=|<=|>=|==|\|\||[=<>+\-*\/%(),;.])/.exec(s.slice(i))){i+=m[0].length;t.push({k:'o',v:m[0],p});continue}
 fail(`unrecognized token: "${c}"`,p)}
 t.push({k:'e',v:'',p:s.length});return t}
const lc=x=>x.toLowerCase();
const AGG=new Set(['count','sum','avg','min','max']);
/* বাক্য গঠন পড়া */
function parser(t){let i=0;const pk=()=>t[i],is=(v,j=0)=>{const x=t[i+j];return x&&(x.k=='k'||x.k=='o')&&x.v==v},bad=()=>{const x=t[i];x.k=='e'?fail('incomplete input',x.p):fail(`near "${x.t||x.v}": syntax error`,x.p)},eat=v=>is(v)?(i++,true):false,need=v=>{if(!eat(v))bad()},id=()=>{const x=t[i];if(x.k!='i'&&!(x.k=='k'&&(x.v=='KEY'||x.v=='COLUMN')))bad();i++;return x.t||x.v},list=f=>{const a=[f()];while(eat(','))a.push(f());return a};
 const names=()=>{need('(');const a=list(id);need(')');return a};
 const E1=()=>{let a=E2();while(eat('OR'))a={o:'OR',a,b:E2()};return a},E2=()=>{let a=E3();while(eat('AND'))a={o:'AND',a,b:E3()};return a},E3=()=>eat('NOT')?{o:'NOT',a:E3()}:E4();
 const E4=()=>{let a=E5();for(;;){const n=is('NOT')&&(is('IN',1)||is('BETWEEN',1)||is('LIKE',1));if(n)i++;const w=x=>n?{o:'NOT',a:x}:x;
  if(is('=')||is('==')||is('!=')||is('<>')){const o=t[i++].v;a={o:o=='=='?'=':o=='!='?'<>':o,a,b:E5()}}
  else if(eat('IS')){const no=eat('NOT');const b=E5();a={o:no?'ISNOT':'IS',a,b}}
  else if(eat('IN')){need('(');let l;if(is('SELECT'))l={sel:sel()};else l=is(')')?[]:list(E1);need(')');a=w({o:'IN',a,l})}
  else if(eat('BETWEEN')){const b=E5();need('AND');a=w({o:'BT',a,b,c:E5()})}
  else if(eat('LIKE'))a=w({o:'LIKE',a,b:E5()});else return a}};
 const bin=(ops,nx)=>()=>{let a=nx();while(t[i].k=='o'&&ops.includes(t[i].v)){const o=t[i++].v;a={o,a,b:nx()}}return a};
 const U=()=>{if(eat('-'))return{o:'NEG',a:U()};if(eat('+'))return U();return P()};
 const E8=bin(['||'],U),E7=bin(['*','/','%'],E8),E6=bin(['+','-'],E7),E5=bin(['<','<=','>','>='],E6);
 const P=()=>{const x=t[i];if(x.k=='n'||x.k=='s'){i++;return{o:'V',v:x.v}}if(eat('NULL'))return{o:'V',v:null};
  if(eat('(')){const e=is('SELECT')?{o:'SUB',sel:sel()}:E1();need(')');return e.o=='SUB'?e:{o:'PAR',a:e}}
  if(eat('CASE')){const base=is('WHEN')?null:E1(),w=[];while(eat('WHEN')){const c=E1();need('THEN');w.push([c,E1()])}if(!w.length)bad();const el=eat('ELSE')?E1():null;need('END');return{o:'CASE',base,w,el}}
  if(x.k!='i')bad();i++;if(is('(')&&!x.q){i++;const f=lc(x.v);let a=[],star=0,d=0;if(eat('*'))star=1;else if(!is(')')){d=eat('DISTINCT');a=list(E1)}need(')');return{o:'F',f,a,star,d,p:x.p}}
  if(is('.')){i++;return{o:'C',t:x.v,c:id(),p:x.p}}return{o:'C',c:x.v,q:x.q,p:x.p}};
 const src=()=>{const n=id();let a=n;if(eat('AS'))a=id();else if(t[i].k=='i')a=id();return{n,a,p:t[i-1].p}};
 const sel=()=>{need('SELECT');const s={k:'select',d:0,f:[],w:null};if(eat('DISTINCT'))s.d=1;else eat('ALL');
  s.c=list(()=>{if(eat('*'))return{star:1};if(t[i].k=='i'&&is('.',1)&&is('*',2)){const n=id();i+=2;return{star:1,t:n}}const b=t[i].p,e=E1();const z=t[i-1],end=z.p+(z.k=='s'?JSON.stringify(z.v).length:String(z.t||z.v).length)+(z.q?2:0);let a;if(eat('AS'))a=t[i].k=='s'?t[i++].v:id();else if(t[i].k=='i')a=id();return{e,a,b,end}});
  if(eat('FROM')){s.f.push(src());for(;;){if(eat(','))s.f.push(src());else if(is('JOIN')||is('INNER')||is('LEFT')){const l=eat('LEFT');if(l)eat('OUTER');else eat('INNER');need('JOIN');const x=src();x.left=l;if(eat('ON'))x.on=E1();s.f.push(x)}else break}}
  if(eat('WHERE'))s.w=E1();if(eat('GROUP')){need('BY');s.g=list(E1)}if(eat('HAVING'))s.h=E1();
  if(eat('ORDER')){need('BY');s.o=list(()=>{const e=E1();return{e,d:eat('DESC')?1:(eat('ASC'),0)}})}
  if(eat('LIMIT')){s.l=E1();if(eat('OFFSET'))s.off=E1()}return s};
 const ref=()=>{const n=id(),c=is('(')?names():null;return{t:n,c}};
 const stmt=()=>{const p=t[i].p;
  if(is('SELECT'))return{...sel(),p};
  if(eat('INSERT')){need('INTO');const n=id(),c=is('(')?names():null;if(is('SELECT'))return{k:'insert',n,c,sel:sel(),p};need('VALUES');const r=list(()=>{need('(');const a=list(E1);need(')');return a});return{k:'insert',n,c,r,p}}
  if(eat('UPDATE')){const n=id();need('SET');const s=list(()=>{const c=id();need('=');return[c,E1()]});return{k:'update',n,s,w:eat('WHERE')?E1():null,p}}
  if(eat('DELETE')){need('FROM');const n=id();return{k:'delete',n,w:eat('WHERE')?E1():null,p}}
  if(eat('DROP')){const x=eat('INDEX');if(!x)need('TABLE');let ie=0;if(eat('IF')){need('EXISTS');ie=1}return{k:x?'dropi':'drop',n:id(),ie,p}}
  if(eat('ALTER')){need('TABLE');const n=id();need('ADD');eat('COLUMN');return{k:'alter',n,c:coldef(),p}}
  if(eat('BEGIN')){eat('TRANSACTION');return{k:'begin',p}}if(eat('COMMIT')||eat('END')){eat('TRANSACTION');return{k:'commit',p}}if(eat('ROLLBACK')){eat('TRANSACTION');return{k:'rollback',p}}
  if(eat('CREATE')){const u=eat('UNIQUE');if(eat('INDEX')){let ine=0;if(eat('IF')){need('NOT');need('EXISTS');ine=1}const n=id();need('ON');const tb=id();need('(');const c=list(()=>{const x=id();eat('ASC')||eat('DESC');return x});need(')');return{k:'index',n,tb,c,u,ine,p}}if(u)bad();
   need('TABLE');let ine=0;if(eat('IF')){need('NOT');need('EXISTS');ine=1}const n=id();need('(');const d={k:'create',n,c:[],u:[],fk:[],ck:[],ine,p};
   let cons=0;do{if(is('PRIMARY')){i++;need('KEY');d.pk=names();cons=1}else if(is('UNIQUE')){i++;d.u.push(names());cons=1}else if(is('FOREIGN')){i++;need('KEY');const c=names();need('REFERENCES');const q=ref();d.fk.push({c,t:q.t,c2:q.c});cons=1}else if(is('CHECK')){i++;need('(');d.ck.push({e:E1()});need(')');cons=1}else{if(cons)bad();const c=coldef();d.c.push(c)}}while(eat(','));need(')');return d}
  bad()};
 const coldef=()=>{const c={n:id(),t:''};const ty=[];while(t[i].k=='i')ty.push(t[i++].v);if(eat('(')){const a=list(()=>{if(t[i].k!='n')bad();return t[i++].t});need(')');c.sz=a.join(',')}c.t=ty.join(' ');
  for(;;){if(eat('PRIMARY')){need('KEY');eat('ASC');c.pk=1;if(eat('AUTOINCREMENT'))c.ai=1}else if(eat('NOT')){need('NULL');c.nn=1}else if(eat('NULL'));else if(eat('UNIQUE'))c.u=1;else if(eat('DEFAULT')){if(eat('(')){c.df=E1();need(')')}else c.df=U()}else if(eat('CHECK')){need('(');c.ck=E1();need(')')}else if(eat('REFERENCES'))c.ref=ref();else break}return c};
 return{next(){while(eat(';'));if(t[i].k=='e')return null;const s=stmt();if(t[i].k!='e'&&!is(';'))bad();return s},pos:()=>t[i].p}}
/* মানের ধরন */
const affOf=t=>{t=t.toUpperCase();return/INT/.test(t)?'I':/CHAR|CLOB|TEXT/.test(t)?'T':/REAL|FLOA|DOUB/.test(t)?'R':t?'N':'B'};
const toN=v=>{if(typeof v=='string'&&/^\s*[-+]?(\d+\.?\d*|\.\d+)\s*$/.test(v)){const n=+v;return/\./.test(v)&&!Number.isInteger(n)?new Re(n):/\./.test(v)?new Re(n):n}return v};
const conv=(v,a)=>{if(v===null||a=='B')return v;if(a=='T')return isN(v)?show(v):v;v=toN(v);if(a=='R')return typeof v=='number'?new Re(v):v;return v instanceof Re&&Number.isInteger(v.r)?v.r:v};
const rank=v=>v===null?0:isN(v)?1:2;
const cmp=(a,b)=>{const x=rank(a),y=rank(b);if(x!=y)return x-y;if(!x)return 0;if(x==1)return N(a)-N(b);return a<b?-1:a>b?1:0};
const wrap=(v,re)=>re?new Re(v):v,truth=v=>{if(v===null)return null;v=N(v);if(typeof v=='string')v=parseFloat(v)||0;return v!=0};
const tb=v=>v===null?null:v?1:0;
/* রাশির মান বের করা; env = {src:[{a,t,row}], up, grp} */
function find(env,e){if(e.t){for(const s of env.src)if(lc(s.a)==lc(e.t)){const j=s.t.c.findIndex(c=>lc(c.n)==lc(e.c));if(j<0)fail(`no such column: ${e.t}.${e.c}`,e.p);return[s,j]}fail(`no such column: ${e.t}.${e.c}`,e.p)}
 const h=[];for(const s of env.src){const j=s.t.c.findIndex(c=>lc(c.n)==lc(e.c));if(j>=0)h.push([s,j])}if(h.length>1)fail(`ambiguous column name: ${e.c}`,e.p);if(h.length)return h[0];if(env.al&&lc(e.c)in env.al)return null;if(e.q)return'str';fail(`no such column: ${e.c}`,e.p)}
const aff=(env,e)=>{if(e.o=='PAR')return aff(env,e.a);if(e.o!='C')return'';const f=find(env,e);return Array.isArray(f)?affOf(f[0].t.c[f[1]].t):''};
function pair(env,ea,eb){let a=ev(env,ea),b=ev(env,eb);return adj(a,b,aff(env,ea),aff(env,eb))}
const adj=(a,b,x,y)=>{const n=z=>z&&'IRN'.includes(z);if(n(x)&&!n(y))b=toN(b);else if(n(y)&&!n(x))a=toN(a);else if(x=='T'&&!y&&isN(b))b=show(b);else if(y=='T'&&!x&&isN(a))a=show(a);return[a,b]};
function ev(env,e){switch(e.o){
 case'V':return e.v;case'PAR':return ev(env,e.a);
 case'C':{const f=find(env,e);if(f===null)return ev({...env,al:null},env.al[lc(e.c)]);if(f=='str')return e.c;return f[0].row?f[0].row[f[1]]:null}
 case'AND':{const a=truth(ev(env,e.a)),b=truth(ev(env,e.b));return a===false||b===false?0:a===null||b===null?null:1}
 case'OR':{const a=truth(ev(env,e.a)),b=truth(ev(env,e.b));return a||b?1:a===null||b===null?null:0}
 case'NOT':{const a=truth(ev(env,e.a));return a===null?null:a?0:1}
 case'=':case'<>':case'<':case'>':case'<=':case'>=':{const[a,b]=pair(env,e.a,e.b);if(a===null||b===null)return null;const c=cmp(a,b);return tb({'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[e.o])}
 case'IS':case'ISNOT':{const[a,b]=pair(env,e.a,e.b),q=cmp(a,b)==0;return tb(e.o=='IS'?q:!q)}
 case'IN':{const a=ev(env,e.a),x=aff(env,e.a),l=e.l.sel?query(env.db,e.l.sel,env).rows.map(r=>r[0]):e.l.map(z=>ev(env,z));let nul=a===null&&l.length;for(let b of l){if(b===null){nul=1;continue}if(a===null)break;const[p,q]=adj(a,b,x,'');if(cmp(p,q)==0)return 1}return nul?null:0}
 case'BT':return ev(env,{o:'AND',a:{o:'>=',a:e.a,b:e.b},b:{o:'<=',a:e.a,b:e.c}});
 case'LIKE':{const a=ev(env,e.a),b=ev(env,e.b);if(a===null||b===null)return null;return tb(new RegExp('^'+show(b).replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'[\\s\\S]*').replace(/_/g,'[\\s\\S]')+'$','i').test(show(a)))}
 case'NEG':{const a=toN(ev(env,e.a));if(a===null)return null;return a instanceof Re?new Re(-a.r):isN(a)?-a:0}
 case'||':{const a=ev(env,e.a),b=ev(env,e.b);return a===null||b===null?null:show(a)+show(b)}
 case'+':case'-':case'*':case'/':case'%':{let a=ev(env,e.a),b=ev(env,e.b);if(a===null||b===null)return null;const f=v=>{v=toN(v);return isN(v)?v:parseFloat(v)||0};a=f(a);b=f(b);const re=a instanceof Re||b instanceof Re,x=N(a),y=N(b);if(e.o=='/')return y==0?null:wrap(re?x/y:Math.trunc(x/y),re);if(e.o=='%')return Math.trunc(y)==0?null:wrap(Math.trunc(x)%Math.trunc(y),re);return wrap(e.o=='+'?x+y:e.o=='-'?x-y:x*y,re)}
 case'CASE':{for(const[c,v]of e.w)if(e.base?ev(env,{o:'=',a:e.base,b:c}):truth(ev(env,c)))return ev(env,v);return e.el?ev(env,e.el):null}
 case'SUB':{const r=query(env.db,e.sel,env);return r.rows.length?r.rows[0][0]:null}
 case'F':{if(AGG.has(e.f)&&(e.a.length<2)){if(!env.grp)fail(`misuse of aggregate: ${e.f.toUpperCase()}()`,e.p);if(e.star)return env.grp.length;if(!e.a.length&&e.f=='count')return env.grp.length;if(!e.a.length)fail(`wrong number of arguments to function ${e.f.toUpperCase()}()`,e.p);let v=env.grp.map(rows=>ev({...env,grp:null,src:env.src.map((s,i)=>({...s,row:rows[i]}))},e.a[0])).filter(x=>x!==null);if(e.d)v=v.filter((x,i)=>v.findIndex(y=>cmp(x,y)==0)==i);if(e.f=='count')return v.length;if(!v.length)return null;if(e.f=='min'||e.f=='max')return v.reduce((a,b)=>(e.f=='min'?cmp(b,a)<0:cmp(b,a)>0)?b:a);const z=v.map(x=>{x=toN(x);return isN(x)?x:0}),t=z.reduce((a,b)=>a+N(b),0);return e.f=='avg'?new Re(t/z.length):wrap(t,z.some(x=>x instanceof Re))}
  const a=e.a.map(x=>ev(env,x)),n=a[0]===null;switch(e.f){case'upper':return n?null:show(a[0]).toUpperCase();case'lower':return n?null:show(a[0]).toLowerCase();case'length':return n?null:[...show(a[0])].length;case'abs':return n?null:a[0]instanceof Re?new Re(Math.abs(a[0].r)):Math.abs(a[0]);case'round':{if(n)return null;const k=10**(a[1]?N(a[1]):0);return new Re(Math.round(N(a[0])*k)/k)}case'ifnull':case'coalesce':return a.find(x=>x!==null)??null}fail(`no such function: ${e.f.toUpperCase()}`,e.p)}
 }fail('syntax error',e.p)}
const hasAgg=e=>!!e&&typeof e=='object'&&!(e instanceof Re)&&(e.o=='F'&&AGG.has(e.f)&&e.a.length<2||Object.entries(e).some(([k,v])=>k!='sel'&&(Array.isArray(v)?v.some(x=>Array.isArray(x)?x.some(hasAgg):hasAgg(x)):hasAgg(v))));
const T=(db,n,p)=>db.t[lc(n)]||fail(`no such table: ${n}`,p);
const colIx=(t,c,p,ins)=>{const j=t.c.findIndex(x=>lc(x.n)==lc(c));if(j<0)fail(ins?`table ${t.n} has no column named ${c}`:`no such column: ${c}`,p);return j};
/* SELECT চালানো */
function query(db,s,up){const src=s.f.map(f=>({a:f.a,t:T(db,f.n,f.p),row:null,f})),env={db,src:src.map(x=>({...x}))};
 const cols=[];for(const c of s.c){if(c.star){if(!src.length)fail('no tables specified');let hit=0;src.forEach((x,i)=>{if(c.t&&lc(c.t)!=lc(x.a))return;hit=1;x.t.c.forEach((k,j)=>cols.push({n:k.n,get:v=>v.src[i].row?v.src[i].row[j]:null}))});if(!hit)fail(`no such table: ${c.t}`)}else cols.push({n:c.a||(c.e.o=='C'?(Array.isArray(find(env,c.e))?(f=>f[0].t.c[f[1]].n)(find(env,c.e)):c.e.c):(db.text||'').slice(c.b,c.end).replace(/\s+/g,' ').trim()),e:c.e,al:c.a,get:v=>ev(v,c.e)})}
 const al={};for(const c of cols)if(c.al)al[lc(c.al)]=c.e;env.al=al;
 /* নাম ঠিক আছে কি না, ফাঁকা টেবিলেও ধরা পড়ে */
 const chk=e=>{if(!e||typeof e!='object'||e instanceof Re)return;if(Array.isArray(e))return e.forEach(chk);if(e.o=='C')find(env,e);for(const k in e)if(k!='sel'&&typeof e[k]=='object')chk(e[k])};cols.forEach(c=>chk(c.e));s.f.forEach(f=>chk(f.on));chk(s.w);chk(s.g);chk(s.h);
 if(s.w&&hasAgg(s.w))fail('misuse of aggregate: '+(function g(e){return e.o=='F'?e.f.toUpperCase()+'()':Object.values(e).filter(x=>x&&typeof x=='object'&&hasAgg(x)).map(g)[0]})(s.w));
 let rows=[[]];src.forEach((x,i)=>{const o=[];for(const r of rows){let hit=0;for(const q of x.t.r){const v=[...r,q];if(x.f.on&&!truth(ev({...env,src:env.src.slice(0,i+1).map((z,j)=>({...z,row:v[j]}))},x.f.on)))continue;hit=1;o.push(v)}if(!hit&&x.f.left)o.push([...r,null])}rows=o});
 const E=(v,grp)=>({...env,grp,src:env.src.map((z,j)=>({...z,row:v?v[j]:null}))});
 if(s.w)rows=rows.filter(v=>truth(ev(E(v),s.w)));
 let envs;const ag=s.g||cols.some(c=>hasAgg(c.e))||hasAgg(s.h)||(s.o||[]).some(x=>hasAgg(x.e));
 if(ag){if(s.g){const G=[];for(const v of rows){const k=s.g.map(e=>e.o=='V'&&typeof e.v=='number'?cols[e.v-1].get(E(v)):ev(E(v),e));const g=G.find(x=>x.k.every((z,i)=>cmp(z,k[i])==0));g?g.v.push(v):G.push({k,v:[v]})}G.sort((a,b)=>{for(let i=0;i<a.k.length;i++){const c=cmp(a.k[i],b.k[i]);if(c)return c}return 0});envs=G.map(g=>{const m=lone(g.v);return E(m,g.v)})}else envs=[E(rows.length?lone(rows):null,rows)];if(s.h)envs=envs.filter(v=>truth(ev(v,s.h)))}else envs=rows.map(v=>E(v));
 function lone(v){const m=cols.filter(c=>c.e&&c.e.o=='F'&&(c.e.f=='max'||c.e.f=='min')&&c.e.a.length==1);if(m.length!=1)return v[0];const f=m[0].e;return v.reduce((a,b)=>{const x=ev(E(a),f.a[0]),y=ev(E(b),f.a[0]);return y!==null&&(x===null||(f.f=='max'?cmp(y,x)>0:cmp(y,x)<0))?b:a})}
 let out=envs.map(v=>({v,r:cols.map(c=>c.get(v))}));
 if(s.d){const k=[];out=out.filter(x=>k.some(y=>y.r.every((z,i)=>cmp(z,x.r[i])==0))?false:(k.push(x),true))}
 if(s.o){s.o.forEach(x=>{if(x.e.o=='V'&&typeof x.e.v=='number'){if(x.e.v<1||x.e.v>cols.length)fail(`1st ORDER BY term out of range - should be between 1 and ${cols.length}`)}else if(!(x.e.o=='C'&&!x.e.t&&lc(x.e.c)in al))chk(x.e)});const key=x=>s.o.map(z=>z.e.o=='V'&&typeof z.e.v=='number'?x.r[z.e.v-1]:z.e.o=='C'&&!z.e.t&&lc(z.e.c)in al?x.r[cols.findIndex(c=>c.al&&lc(c.al)==lc(z.e.c))]:ev(x.v,z.e));out=out.map(x=>({...x,k:key(x)}));out.sort((a,b)=>{for(let i=0;i<s.o.length;i++){const c=cmp(a.k[i],b.k[i]);if(c)return s.o[i].d?-c:c}return 0})}
 if(s.l){const o=s.off?N(ev(env,s.off)):0,l=N(ev(env,s.l));out=l<0?out.slice(o):out.slice(o,o+l)}
 return{cols:cols.map(c=>c.n),rows:out.map(x=>x.r)}}
/* নিয়ম যাচাই */
const same=(a,b)=>a.every((x,i)=>cmp(x,b[i])==0);
function guard(db,t,row,skip){t.c.forEach((c,j)=>{if((c.nn||t.pk.includes(j))&&row[j]===null)fail(`NOT NULL constraint failed: ${t.n}.${c.n}`)});
 for(const e of t.ck)if(truth(ev({db,src:[{a:t.n,t,row}]},e))===false)fail(`CHECK constraint failed: ${e.txt||t.n}`);
 for(const u of[...(t.pk.length?[t.pk]:[]),...t.u,...Object.values(db.i).filter(x=>x.u&&x.t==lc(t.n)).map(x=>x.c)]){const k=u.map(j=>row[j]);if(k.includes(null))continue;if(t.r.some(q=>q!==skip&&same(u.map(j=>q[j]),k)))fail(`UNIQUE constraint failed: ${u.map(j=>t.n+'.'+t.c[j].n).join(', ')}`)}}
const pcols=(db,f)=>{const p=db.t[lc(f.t)]||fail(`no such table: main.${f.t}`);return[p,f.c2?f.c2.map(c=>colIx(p,c)):p.pk]};
function fkOut(db,t){for(const f of t.fk)for(const r of t.r){const k=f.c.map(j=>r[j]);if(k.includes(null))continue;const[p,pc]=pcols(db,f);if(!p.r.some(q=>same(pc.map(j=>q[j]),k)))fail('FOREIGN KEY constraint failed')}}
const fkAll=(db,t)=>{fkOut(db,t);for(const o of Object.values(db.t))if(o!=t&&o.fk.some(f=>lc(f.t)==lc(t.n)))fkOut(db,o)};
const clone=db=>{const t={};for(const k in db.t)t[k]={...db.t[k],c:[...db.t[k].c],r:[...db.t[k].r]};return{t,i:{...db.i}}};
const put=(db,s)=>{db.t=s.t;db.i=s.i};
const order=t=>{if(t.rid!=null)t.r.sort((a,b)=>a[t.rid]-b[t.rid])};
function exec(db,s){switch(s.k){
 case'select':return{kind:'select',...query(db,s)};
 case'create':{if(db.t[lc(s.n)]){if(s.ine)return{kind:'create',n:s.n};fail(`table ${s.n} already exists`,s.p)}const t={n:s.n,c:[],r:[],pk:[],u:[],fk:[],ck:[]};for(const c of s.c){if(t.c.some(x=>lc(x.n)==lc(c.n)))fail(`duplicate column name: ${c.n}`,s.p);t.c.push(c)}
  const pks=s.c.filter(c=>c.pk).length+(s.pk?1:0);if(pks>1)fail(`table "${s.n}" has more than one primary key`,s.p);if(s.c.some(c=>c.ai&&c.t.toUpperCase()!='INTEGER'))fail('AUTOINCREMENT is only allowed on an INTEGER PRIMARY KEY',s.p);
  const ix=c=>{const j=t.c.findIndex(x=>lc(x.n)==lc(c));if(j<0)fail(`unknown column "${c}" in foreign key definition`,s.p);return j};
  t.pk=s.pk?s.pk.map(c=>{const j=t.c.findIndex(x=>lc(x.n)==lc(c));if(j<0)fail(`table ${s.n} has no column named ${c}`,s.p);return j}):s.c.flatMap((c,j)=>c.pk?[j]:[]);if(t.pk.length==1&&t.c[t.pk[0]].t.toUpperCase()=='INTEGER')t.rid=t.pk[0];
  s.c.forEach((c,j)=>{if(c.u)t.u.push([j]);if(c.ck)t.ck.push(c.ck);if(c.ref)t.fk.push({c:[j],t:c.ref.t,c2:c.ref.c})});s.u.forEach(u=>t.u.push(u.map(ix)));s.fk.forEach(f=>t.fk.push({c:f.c.map(ix),t:f.t,c2:f.c2}));s.ck.forEach(c=>t.ck.push(c.e));db.t[lc(s.n)]=t;return{kind:'create',n:s.n,cols:t.c.length}}
 case'drop':{const t=db.t[lc(s.n)];if(!t){if(s.ie)return{kind:'drop',n:s.n};fail(`no such table: ${s.n}`,s.p)}for(const o of Object.values(db.t))if(o!=t&&t.r.length&&o.fk.some(f=>lc(f.t)==lc(t.n)&&o.r.some(r=>r[f.c[0]]!==null)))fail('FOREIGN KEY constraint failed',s.p);delete db.t[lc(s.n)];for(const k in db.i)if(db.i[k].t==lc(s.n))delete db.i[k];return{kind:'drop',n:t.n,nr:t.r.length}}
 case'alter':{const t=T(db,s.n,s.p);if(t.c.some(x=>lc(x.n)==lc(s.c.n)))fail(`duplicate column name: ${s.c.n}`,s.p);t.c.push(s.c);const v=s.c.df?conv(ev({db,src:[]},s.c.df),affOf(s.c.t)):null;t.r=t.r.map(r=>[...r,v]);return{kind:'alter',n:t.n}}
 case'index':{if(db.i[lc(s.n)]){if(s.ine)return{kind:'index',n:s.n};fail(`index ${s.n} already exists`,s.p)}const t=db.t[lc(s.tb)]||fail(`no such table: main.${s.tb}`,s.p),c=s.c.map(x=>colIx(t,x,s.p));if(s.u)t.r.forEach((r,i)=>{const k=c.map(j=>r[j]);if(!k.includes(null)&&t.r.slice(0,i).some(q=>same(c.map(j=>q[j]),k)))fail(`UNIQUE constraint failed: ${c.map(j=>t.n+'.'+t.c[j].n).join(', ')}`)});db.i[lc(s.n)]={n:s.n,t:lc(s.tb),c,u:s.u};return{kind:'index',n:s.n,t:t.n}}
 case'dropi':if(!db.i[lc(s.n)])fail(`no such index: ${s.n}`,s.p);delete db.i[lc(s.n)];return{kind:'dropi',n:s.n};
 case'insert':{const t=T(db,s.n,s.p),ci=s.c?s.c.map(c=>colIx(t,c,s.p,1)):t.c.map((_,j)=>j);const vals=s.sel?query(db,s.sel).rows:s.r.map(r=>{if(r.length!=ci.length)fail(s.c?`${r.length} values for ${ci.length} columns`:`table ${t.n} has ${t.c.length} columns but ${r.length} values were supplied`,s.p);return r.map(e=>ev({db,src:[]},e))});const add=[];
  for(const v of vals){const row=t.c.map((c,j)=>{const q=ci.indexOf(j);return conv(q>=0?v[q]:c.df?ev({db,src:[]},c.df):null,affOf(c.t))});if(t.rid!=null){if(row[t.rid]===null)row[t.rid]=t.r.reduce((a,r)=>Math.max(a,r[t.rid]),0)+1;else if(typeof row[t.rid]!='number')fail('datatype mismatch',s.p)}guard(db,t,row);t.r.push(row);add.push(row)}fkAll(db,t);order(t);return{kind:'insert',n:t.n,ch:add.length,hit:add}}
 case'update':{const t=T(db,s.n,s.p),set=s.s.map(([c,e])=>[colIx(t,c,s.p),e]),env=r=>({db,src:[{a:t.n,t,row:r}]});if(!t.r.length)set.forEach(([,e])=>ev(env(null),e));const hit=[];const pick=t.r.map(r=>{if(s.w&&!truth(ev(env(r),s.w)))return null;const q=[...r];for(const[j,e]of set)q[j]=conv(ev(env(r),e),affOf(t.c[j].t));return q});pick.forEach((q,i)=>{if(!q)return;const old=t.r[i];guard(db,t,q,old);t.r[i]=q;hit.push(q)});fkAll(db,t);order(t);return{kind:'update',n:t.n,ch:hit.length,hit}}
 case'delete':{const t=T(db,s.n,s.p),b=t.r.length;if(s.w&&!b)ev({db,src:[{a:t.n,t,row:null}]},s.w);t.r=t.r.filter(r=>s.w&&!truth(ev({db,src:[{a:t.n,t,row:r}]},s.w)));fkAll(db,t);return{kind:'delete',n:t.n,ch:b-t.r.length}}
 case'begin':if(db.snap)fail('cannot start a transaction within a transaction',s.p);db.snap=clone(db);return{kind:'begin'};
 case'commit':if(!db.snap)fail('cannot commit - no transaction is active',s.p);db.snap=null;return{kind:'commit'};
 case'rollback':if(!db.snap)fail('cannot rollback - no transaction is active',s.p);put(db,db.snap);db.snap=null;return{kind:'rollback'}}}
function run(db,text){const res=[];let line=1;const at=p=>text.slice(0,p).split('\n').length;
 let clean=text.replace(/^([ \t]*)(sqlite>|\$)/gm,(m,a,b)=>a+' '.repeat(b.length)).replace(/^[ \t]*\.(\w+)[^\n]*/gm,(m,c)=>{res.push({kind:'dot',n:c});return' '.repeat(m.length)});
 try{db.text=clean;const ps=parser(lex(clean));for(;;){const s=ps.next();if(!s)break;line=at(s.p);const b=clone(db);try{res.push({...exec(db,s),line})}catch(e){if(!['select','rollback','commit','begin'].includes(s.k))put(db,b);throw e}}}
 catch(e){if(!e.sql)throw e;return{res,err:{msg:e.message,line:e.p!=null?at(e.p):line}}}return{res}}
const open=seed=>{const db={t:{},i:{},snap:null};if(seed){const r=run(db,seed);if(r.err)throw new Error(r.err.msg+' in seed line '+r.err.line)}return db};
/* ভুলের কথা বাংলায় */
const c=x=>`<code>${x.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</code>`;
const WHY=[[/^near "(.*)": syntax error/,m=>`${c(m[1])}-এর কাছে লেখার নিয়ম ভুল। এর ঠিক আগে কমা, বন্ধনী, সেমিকোলন বা কোনো শব্দ বাদ পড়েছে কি না দেখো।`],[/^incomplete input/,()=>'কুয়েরি মাঝপথে শেষ হয়ে গেছে। বন্ধনী বা বাকি অংশ লেখো।'],[/^unrecognized token: "(['"‘’“”])/,()=>'কোটেশন চিহ্ন শুরু হয়েছে, শেষ হয়নি। লেখার শেষে \' দাও।'],[/^unrecognized token: "(.*)"/,m=>`${c(m[1])} SQL বোঝে না। নাম সংখ্যা দিয়ে শুরু করা যায় না, আর বাড়তি চিহ্ন দেওয়া যায় না।`],[/^no such table: (?:main\.)?(.*)/,m=>`${c(m[1])} নামে কোনো টেবিল নেই। বানান মেলাও, অথবা আগে টেবিলটি বানাও।`],[/^no such column: (.*)/,m=>`${c(m[1])} নামে কোনো কলাম নেই। এটি লেখা (টেক্সট) হলে দুই পাশে ' ' দাও, কলাম হলে বানান মেলাও।`],[/^ambiguous column name: (.*)/,m=>`${c(m[1])} কলামটি দুই টেবিলেই আছে। আগে টেবিলের নাম দাও, যেমন ${c('result.'+m[1])}।`],[/^table (.*) already exists/,m=>`${c(m[1])} টেবিল আগেই আছে। আবার বানাতে হলে আগে DROP TABLE।`],[/^NOT NULL constraint failed: (.*)/,m=>`${c(m[1])} ফাঁকা (NULL) রাখা যাবে না।`],[/^UNIQUE constraint failed: (.*)/,m=>`${c(m[1])}-এ একই মান আগেই আছে। এখানে প্রতিটি মান আলাদা হতে হবে।`],[/^FOREIGN KEY constraint failed/,()=>'ফরেন কি বাধা দিয়েছে। প্যারেন্ট টেবিলে নেই এমন মান চাইল্ড টেবিলে থাকতে পারে না।'],[/^CHECK constraint failed/,()=>'টেবিলে দেওয়া শর্ত (CHECK) ভাঙছে, তাই মানটি নেওয়া হয়নি।'],[/^(\d+) values for (\d+) columns/,m=>`কলাম ${m[2]}টি, কিন্তু মান দিয়েছ ${m[1]}টি। সংখ্যা মেলাও।`],[/^table (.*) has (\d+) columns but (\d+) values/,m=>`${c(m[1])} টেবিলে কলাম ${m[2]}টি, মান দিয়েছ ${m[3]}টি।`],[/^table (.*) has no column named (.*)/,m=>`${c(m[1])} টেবিলে ${c(m[2])} নামে কলাম নেই।`],[/^duplicate column name: (.*)/,m=>`${c(m[1])} কলামের নাম দুবার লেখা।`],[/more than one primary key/,()=>'এক টেবিলে প্রাইমারি কি একটাই। একাধিক কলাম মিলিয়ে চাইলে শেষে PRIMARY KEY (ক, খ) লেখো।'],[/^datatype mismatch/,()=>'এই প্রাইমারি কি কলামে শুধু পূর্ণসংখ্যা বসবে।'],[/^misuse of aggregate/,()=>'COUNT, SUM, AVG এর মতো ফাংশন WHERE-এর ভেতরে চলে না।'],[/^no such function: (.*)/,m=>`${c(m[1])} ফাংশনটি এই ইঞ্জিনে নেই।`],[/^cannot (commit|rollback)/,()=>'আগে BEGIN দিয়ে ট্রানজ্যাকশন শুরু করো।'],[/^cannot start a transaction/,()=>'একটি ট্রানজ্যাকশন আগেই চালু। আগে COMMIT বা ROLLBACK দাও।']];
const why=e=>{for(const[r,f]of WHY){const m=r.exec(e.msg);if(m)return f(m)}return c(e.msg)};
return{open,run,why,show,Re,clone:db=>({...clone(db),snap:null}),cmp}})();
