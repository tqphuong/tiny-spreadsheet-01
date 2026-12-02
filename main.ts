import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let NM=[],NP=n=>NM.push(n)&&n;
function k(s){const o=[];let m;T.lastIndex=0;for(;T.lastIndex<s.length&&(m=T.exec(s));){o.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);}return o;}
function p(s){
 const t=k(s);let i=0;
 const is=v=>t[i]&&t[i][0]==='o'&&t[i][1]===v;
 const bn=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]==='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a;};
 const pr=()=>{const x=t[i++];
  if(x[0]==='l')return x;
  if(x[0]==='r'){const q=x[1].split(':'),a=[q[0].charCodeAt(0)-64,+q[0].slice(1)];if(q.length<2)return NP(['r',a[0],a[1]]);const u=[q[1].charCodeAt(0)-64,+q[1].slice(1)];return NP(['r',Math.min(a[0],u[0]),Math.min(a[1],u[1]),Math.max(a[0],u[0]),Math.max(a[1],u[1])]);}
  if(x[0]==='w'){if(is('(')){i++;const A=[];if(!is(')')){A.push(cm());while(is(',')){i++;A.push(cm());}}i++;return['f',x[1],A];}return x[1]==='TRUE'||x[1]==='FALSE'?['l',x[1]==='TRUE']:['m',x[1]];}
  const y=cm();return i++,y;};
 const un=()=>is('-')||is('+')?['n',t[i++][1],un()]:pr();
 const pc=()=>{let a=un();while(is('%')){i++;a=['p',a];}return a;};
 const pw=bn(pc,'^'),pd=bn(pw,'*/'),sm=bn(pd,'+-'),ct=bn(sm,'&'),cm=bn(ct,'<>=<=');
 return cm();
}
const EP=-2209161600000;
function w(text){
 const at=[],od=[];
 for(const ln of text.split('\n')){
  if(!ln)continue;
  const[rf,s]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),x={c,r,f:rf};
  if(s[0]==='='){NM=[];x.a=p(s.slice(1));x.n=NM;od.push(x);}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  at[r*32+c]=x;
 }
 const F=at.filter(x=>x&&x.a);
 for(const f of F){
  const out=new Set();
  for(const s of f.n){const q=s.length>3?s.slice(1):[s[1],s[2],s[1],s[2]];for(const g of F)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])out.add(g);}
  f.d=[...out];
 }
 const ci=new Set();
 for(const f of F){
  const sn=new Set(),st=[...f.d];
  while(st.length){const v=st.pop();if(v===f){ci.add(f);break;}if(sn.has(v))continue;sn.add(v);st.push(...v.d);}
 }
 const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;if(ci.has(x))throw '#CIRC!';if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
 const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);if(!m)throw '#VALUE!';return m[2]?+m[1]/100:+m[1];};
 const tt=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':Number(v.toPrecision(15))+'';
 const tb=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u==='TRUE'||u==='FALSE')return u==='TRUE';throw '#VALUE!';};
 const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const oo=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':b===null?0:false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
 const rc=n=>n[0]==='r'?[n[1],n[2],n[3]||n[1],n[4]||n[2]]:null;
 const cl=(q,s)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let v;try{v=cv(c,r)}catch(e){if(!s)throw e;v=null}o.push(v)}return o;};
 const nn=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cl(q))if(typeof v=='number')o.push(v);}else o.push(tn(ev(n)));}return o;};
 const lk=(v,l,t)=>{let f=-1;for(let q=0;q<l.length;q++){const x=l[q];if(x===null||rk(x)!==rk(v))continue;const o=oo(x,v);if(t===0){if(o===0)return q;}else if(t===1?o<=0:o>=0)f=q;else break;}return f;};
 const fin=x=>{if(!isFinite(x))throw '#NUM!';return x;};
 const wn=a=>Math.trunc(tn(ev(a)));
 const A=(l,h,f)=>a=>{if(a.length<l||a.length>h)throw '#VALUE!';return f(a);};
 const sm=a=>nn(a).reduce((s,y)=>s+y,0);
 const Fs={
  SUM:a=>fin(sm(a)),
  AVERAGE:a=>{const x=nn(a);if(!x.length)throw '#DIV/0!';return fin(sm(a)/x.length);},
  MIN:a=>{const x=nn(a);return x.length?Math.min(...x):0;},
  MAX:a=>{const x=nn(a);return x.length?Math.max(...x):0;},
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q,1))if(typeof v=='number')n++;continue;}let v=null;try{v=ev(x)}catch{}n+=typeof v=='number'?1:typeof v=='boolean'||(typeof v=='string'&&NT.test(v))?1:0;}return n;},
  IF:A(2,3,a=>tb(ev(a[0]))?ev(a[1]):a.length===3?ev(a[2]):false),
  VLOOKUP:A(3,4,a=>{const v=ev(a[0]);if(v===null)throw '#N/A';const q=rc(a[1]);if(!q)throw '#VALUE!';const c=wn(a[2]);const ap=a.length===4?tb(ev(a[3])):true;if(c<1)throw '#VALUE!';if(c>q[2]-q[0]+1)throw '#REF!';const k=lk(v,cl([q[0],q[1],q[0],q[3]],1),ap?1:0);if(k<0)throw '#N/A';return cv(q[0]+c-1,q[1]+k);}),
  INDEX:A(2,3,a=>{const q=rc(a[0]);if(!q)throw '#VALUE!';let r=wn(a[1]);let c=1;if(a.length===3)c=wn(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)throw '#VALUE!';if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw '#REF!';return cv(q[0]+c-1,q[1]+r-1);}),
  MATCH:A(2,3,a=>{const v=ev(a[0]);if(v===null)throw '#N/A';const q=rc(a[1]);if(!q)throw '#VALUE!';let t=1;if(a.length===3)t=Math.sign(wn(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])throw '#N/A';const k=lk(v,cl(q,1),t);if(k<0)throw '#N/A';return k+1;}),
  CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)])s+=tt(v);}return s;},
  LEFT:A(1,2,a=>sd(a,1)),RIGHT:A(1,2,a=>sd(a,0)),
  LEN:A(1,1,a=>tt(ev(a[0])).length),
  DATE:A(3,3,a=>{const y=wn(a[0]),m=wn(a[1]),d=wn(a[2]);if(y<1900||y>9999)throw '#NUM!';const s=(Date.UTC(y,m-1,d)-EP)/864e5;if(!(s>=61&&s<=2958465))throw '#NUM!';return s;}),
  YEAR:A(1,1,a=>pt(a,0)),MONTH:A(1,1,a=>pt(a,1)),DAY:A(1,1,a=>pt(a,2)),
 };
 function sd(a,l){const t=tt(ev(a[0]));const n=a.length===2?wn(a[1]):1;if(n<0)throw '#VALUE!';return l?t.slice(0,n):n===0?'':t.slice(-n);}
 function pt(a,k){let n=wn(a[0]);if(n<61||n>2958465)throw '#NUM!';const g=new Date(EP+n*864e5);return k?k>1?g.getUTCDate():g.getUTCMonth()+1:g.getUTCFullYear();}
 function ev(n){
  switch(n[0]){
   case'l':return n[1];
   case'r':if(n.length>3)throw '#VALUE!';return cv(n[1],n[2]);
   case'm':throw '#NAME?';
   case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return x===0?0:-x;}
   case'p':return tn(ev(n[1]))/100;
   case'f':{const f=Fs[n[1]];if(f===undefined)throw '#NAME?';return f(n[2]);}
   case'b':return bn(n[1],n[2],n[3]);
  }
 }
 function bn(o,x,y){
  if(o==='&')return tt(ev(x))+tt(ev(y));
  if('<=>'.includes(o[0])){const a=ev(x),b=ev(y),c=oo(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
  const a=tn(ev(x)),b=tn(ev(y));
  if(o==='/'){if(b===0)throw '#DIV/0!';return fin(a/b);}
  if(o==='^'){if(a===0&&b===0)throw '#NUM!';if(a===0&&b<0)throw '#DIV/0!';const q=Math.pow(a,b);if(q!==q)throw '#NUM!';return fin(q);}
  return fin(o==='+'?a+b:o==='-'?a-b:a*b);
 }
 const fm=v=>typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
 return od.map(x=>{try{return x.f+'\t'+fm(cv(x.c,x.r))+'\n'}catch(e){return x.f+'\t'+e+'\n'}}).join('');
}
for(const id of b(I).sort()){const P='/'+id;a(O+P,{recursive:true});d(O+P+'/values.txt',w(c(I+P+'/workbook.txt','utf8')));}
