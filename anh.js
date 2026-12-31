/* আঁকার বাড়তি সাহায্য: ছবি, বাক্স, চলন্ত প্যাকেট */
Object.assign(AK,(()=>{const{C,tx,rr,ln,dt,pt,al,se,mx,chip}=AK,G=()=>AK.G();
const D=(s,x,y,z=26,c=C.ink,a='center')=>tx(s,x,y,z,c,a,800,"'Baloo Da 2'"),vc=v=>+v?C.one:C.zero;
const mono=(s,x,y,z=16,c=C.ink,a='left')=>tx(s,x,y,z,c,a,700,'ui-monospace,Menlo,Consolas,monospace');
const bx=(s,x,y,w,h,f=C.pan,c=C.ink,z=16,b='#ffffff',r=10)=>{rr(x-w/2,y-h/2,w,h,r,f,b,2);if(s!=='')tx(s,x,y,z,c)};
/* পথ ধরে চলা গোল্লা, ভেতরে লেখা */
const go=(P,k,s='',c=C.one,r=11)=>{if(k<=0||k>=1)return;const q=pt(P,k).at(-1);dt(...q,r,c,1.8);if(s!=='')D(s,...q,r*1.4,'#0b1f4d')};
const pc=(x,y,s=1,c='#dfe9ff',sc='#1463ff')=>{rr(x-22*s,y-18*s,44*s,30*s,4*s,c);rr(x-18*s,y-14*s,36*s,22*s,2*s,sc);rr(x-5*s,y+12*s,10*s,5*s,0,c);rr(x-13*s,y+16*s,26*s,4*s,2*s,c)};
const ph=(x,y,s=1,sc='#1463ff')=>{rr(x-10*s,y-18*s,20*s,36*s,4*s,'#fff');rr(x-7*s,y-13*s,14*s,25*s,1,sc)};
const sv=(x,y,s=1,t=0)=>{rr(x-15*s,y-24*s,30*s,48*s,4*s,'#dfe9ff');for(let i=0;i<3;i++){rr(x-11*s,y+(-19+i*14)*s,22*s,10*s,2,'#2a4a96');dt(x+6*s,y+(-14+i*14)*s,2.4*s,Math.sin(t*6+i*2)>0?C.gr:'#6d8ad0')}};
const tw=(x,y,s=1,on=0,t=0)=>{ln([[x-13*s,y+26*s],[x,y-20*s],[x+13*s,y+26*s]],'#dfe9ff',3);ln([[x-8*s,y+8*s],[x+8*s,y+8*s]],'#dfe9ff',2.5);dt(x,y-22*s,4*s,on?C.one:'#8fa8dd',on?3:0);if(on){const g=G();for(let i=0;i<2;i++){const k=(t*.8+i/2)%1;al(1-k,()=>{g.strokeStyle=C.one;g.lineWidth=2.5;g.beginPath();g.arc(x,y-22*s,(8+k*24)*s,0,7);g.stroke()})}}};
const car=(x,y,c=C.or)=>{const g=G();g.fillStyle=c;g.beginPath();g.moveTo(x-24,y);g.lineTo(x-20,y-10);g.lineTo(x-12,y-11);g.lineTo(x-6,y-21);g.lineTo(x+10,y-21);g.lineTo(x+17,y-10);g.lineTo(x+24,y-8);g.lineTo(x+24,y);g.fill();rr(x-3,y-18,10,7,1,'#bcd4ff');dt(x-13,y+1,5.5,'#111d40');dt(x+13,y+1,5.5,'#111d40')};
const man=(x,y,c='#7fb2ff',s=1)=>{dt(x,y-13*s,7*s,'#ffd9b0');const g=G();g.fillStyle=c;g.beginPath();g.arc(x,y+9*s,12*s,Math.PI,0);g.fill()};
const cat=(x,y,s=1,c='#ff9a3d')=>{const g=G();g.fillStyle=c;g.beginPath();g.moveTo(x-20*s,y-22*s);g.lineTo(x-6*s,y-14*s);g.lineTo(x+6*s,y-14*s);g.lineTo(x+20*s,y-22*s);g.lineTo(x+20*s,y+2*s);g.arc(x,y+2*s,20*s,0,Math.PI);g.fill();dt(x-8*s,y,3*s,'#0b1f4d');dt(x+8*s,y,3*s,'#0b1f4d');g.beginPath();g.moveTo(x-3*s,y+7*s);g.lineTo(x+3*s,y+7*s);g.lineTo(x,y+11*s);g.fill();for(const d of[-1,1])for(const j of[0,5])ln([[x+d*9*s,y+(9+j/2)*s],[x+d*24*s,y+(6+j)*s]],'#0b1f4d',1.3*s)};
const cir=(x,y,r,c,w=2.5,a=0,b=7)=>{const g=G();g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()};
const pop=(p,a,b=.08)=>{const k=se(p,a,a+b);return k<1?k*(1+.25*Math.sin(k*Math.PI)):1};
/* আসা: p-তে a সময়ে ফুটে ওঠা */
const on=(p,a,f,b=.08)=>al(se(p,a,a+b),f);
const tag=(s,y=248,f=C.gr,c='#0b1f4d',z=16)=>chip(s,180,y,f,c,z);
/* গেট: ভেতরে নাম, NAND/NOR/NOT হলে মাথায় গোল্লা। ডান মাথা x+r(k) */
const gate=(k,x,y,f='#7fb2ff',s=1,lit)=>{const g=G(),w=23*s,h=17*s,n=k=='NOT'||k[0]=='N'&&k!='NOT';g.beginPath();if(k=='NOT'){g.moveTo(x-w,y-h);g.lineTo(x+w*.7,y);g.lineTo(x-w,y+h);g.closePath()}else if(/AND/.test(k)){g.moveTo(x-w,y-h);g.lineTo(x+4*s,y-h);g.arc(x+4*s,y,h,-Math.PI/2,Math.PI/2);g.lineTo(x-w,y+h);g.closePath()}else{g.moveTo(x-w,y-h);g.quadraticCurveTo(x+10*s,y-h-1,x+w,y);g.quadraticCurveTo(x+10*s,y+h+1,x-w,y+h);g.quadraticCurveTo(x-13*s,y,x-w,y-h)}g.fillStyle=f;g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();if(/^X/.test(k)){g.beginPath();g.moveTo(x-w-5*s,y-h);g.quadraticCurveTo(x-18*s,y,x-w-5*s,y+h);g.stroke()}if(n){dt(x+(k=='NOT'?w*.7+5*s:w+5*s-(/AND/.test(k)?2*s:0)),y,5*s,f);cir(x+(k=='NOT'?w*.7+5*s:w+5*s-(/AND/.test(k)?2*s:0)),y,5*s,'#fff',2)}tx(k,x-(k=='NOT'?w*.32:1),y,(k.length>3||k=='NOT'?11.5:13)*s,'#0b1f4d')};
const lamp=(x,y,v,s=1)=>{dt(x,y,13*s,v?C.one:'#31477f',v?2.4:0);cir(x,y,13*s,'#fff',2);rr(x-6*s,y+13*s,12*s,7*s,2,'#c5d3f2')};
return{gate,lamp,D,vc,mono,bx,go,pc,ph,sv,tw,car,man,cat,cir,pop,on,tag}})());
