/* কোড ল্যাবের সহায়: লাইন নম্বর, কোথায় লিখবে, কোন লাইনে ভুল, এক এক লাইনে কী হলো */
const CA=(()=>{
const N=s=>s.replace(/\s+/g,'');
/* রঙিন কোডকে লাইনে ভাঙা; একাধিক লাইনের রঙও ঠিক থাকে */
const LN=(h,hot,bad)=>h.replace(/<(i|b)( class="\w+")?>([^<]*\n[^<]*)<\/\1>/g,(_,t,c,x)=>x.split('\n').map(l=>`<${t}${c||''}>${l}</${t}>`).join('\n')).split('\n').map((l,i)=>`<span class="ln ${hot&&hot.has(i)?'hot':''} ${bad==i+1?'bad':''}">${l||'\u200b'}</span>`).join('');
/* কোন লাইনে কাজ: শুরুর কোডের যে লাইন নমুনা উত্তরে নেই */
const hot=(code,sol)=>{const L=(code||'').split('\n'),S=new Set((sol||'').split('\n').map(N)),R=new Set();L.forEach((l,i)=>{if(!S.has(N(l)))R.add(i)});if(!R.size)R.add(L.length-1);return R};
const tip='আলো জ্বলা লাইনে কাজ করতে হবে। ';
/* আগের ধাপ আর এই ধাপ মিলিয়ে কী হলো */
const what=(L,t,i)=>{if(!i)return'প্রথম লাইন থেকে শুরু।';const p=t[i-1],s=t[i],l=(L[p.l-1]||'').trim(),q=x=>`<code class="ml">${E(x.length>30?x.slice(0,30)+'…':x)}</code>`,ch=Object.keys(s.v).filter(k=>p.v[k]!==s.v[k]),c=ch.map(k=>k in p.v?`${q(k)} ছিল ${q(p.v[k])}, হলো ${q(s.v[k])}`:`${q(k)} নামে নতুন ঘর, ভেতরে ${q(s.v[k])}`).join('; '),n=`লাইন ${bn(p.l)}: `;
 if(/^(if|elif|while)\b/.test(l)){const yes=s.l==p.l+1;return n+(yes?'শর্ত <b>মিলেছে</b>, তাই ভেতরের লাইনে গেল।':'শর্ত <b>মেলেনি</b>, তাই ভেতরের লাইন বাদ।')}
 if(/^for\b/.test(l))return n+(s.l==p.l+1?`লুপ আরেক পাক ঘুরল। ${c}।`:'লুপ শেষ, নিচে নেমে এল।');
 if(/^break\b/.test(l))return n+'break পেয়ে লুপ থেকে বেরিয়ে গেল।';if(/^continue\b/.test(l))return n+'continue পেয়ে বাকি অংশ বাদ, পরের পাকে গেল।';if(/^return\b/.test(l))return n+'ফাংশন ফল ফেরত দিল।';if(/^def\b/.test(l))return n+'ফাংশনটা মনে রাখল, এখনো চালায়নি।';
 if(s.o>p.o)return n+'পর্দায় লেখা দেখাল।'+(c?' '+c+'।':'');return n+(c?c+'।':'কাজ শেষ।')};
/* WHERE মেলা সারি */
const match=(db,sql)=>{const q=sql.replace(/--[^\n]*/g,'').trim().split(';').map(x=>x.trim()).filter(Boolean).pop()||'',m=q.match(/^select\b[\s\S]*?\bfrom\s+(\w+)\s+where\s+([\s\S]+?)(?=\s+(?:order|group|limit)\s|$)/i);if(!m||/\bjoin\b/i.test(q))return[];const t=Object.values(db.t).find(x=>x.n.toLowerCase()==m[1].toLowerCase());if(!t)return[];try{const c=t.c.map(x=>x.n).join(', '),r=Sql.run(db,`SELECT ${c} FROM ${t.n} WHERE ${m[2]};`);if(r.err)return[];const K=x=>JSON.stringify(x),S=new Set(r.res[0].rows.map(K));return t.r.filter(x=>S.has(K(x)))}catch(e){return[]}};
return{LN,hot,tip,what,match}})();
