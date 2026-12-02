import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,M=Math,C=s=>s.charCodeAt(0)-64;let NM=[],NP=n=>NM.push(n)&&n;
function k(s){let o=[],m;while(m=T.exec(s))o.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?['r',m[3].replace(/\$/g,'')]:m[4]?['w',m[4].toUpperCase()]:m[5]);return o;}
function p(s){const t=k(s);let i=0;
const is=v=>t[i]==v,bn=(n,o)=>()=>{let a=n();while(o.includes(t[i]))a=['b',t[i++],a,n()];return a;};const pr=()=>{const x=t[i++];
if(x[0]=='l')return x;
if(x[0]=='r'){const a=[C(x[1]),+x[1].slice(1)];if(!is(':'))return NP(['r',...a]);i++;const z=t[i++][1],u=[C(z),+z.slice(1)];return NP(['r',M.min(a[0],u[0]),M.min(a[1],u[1]),M.max(a[0],u[0]),M.max(a[1],u[1])]);}
if(x[0]=='w'){if(is('(')){i++;const A=[];if(!is(')')){A.push(cm());while(is(',')){i++;A.push(cm());}}i++;return['f',x[1],A];}const u=x[1];return u=='TRUE'||u=='FALSE'?['l',u=='TRUE']:['m',u];}
const y=cm();return i++,y;},un=()=>is('-')||is('+')?['n',t[i++],un()]:pr(),cm=bn(bn(bn(bn(bn(()=>{let a=un();while(is('%')){i++;a=['p',a];}return a;},'^'),'*/'),'+-'),'&'),'<>=<=');
return cm();}
const EP=-2209161600000;function w(text){const at=[],od=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const[rf,s]=ln.split('\t'),c=C(rf),r=+rf.slice(1),x={c,r,f:rf};
if(s[0]=='='){NM=[];x.a=p(s.slice(1));x.n=NM;od.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
at[r*32+c]=x;}
const F=at.filter(x=>x?.a);
for(const f of F){const out=new Set();
for(const s of f.n){const q=[s[1],s[2],s[3]??s[1],s[4]??s[2]];for(const g of F)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])out.add(g);}
f.d=[...out];}
const ci=new Set();
for(const f of F){const sn=new Set(),st=[...f.d];
while(st[0]){const v=st.pop();if(v==f){ci.add(f);break;}if(sn.has(v))continue;sn.add(v);st.push(...v.d);}}
const Y=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean',V='#VALUE!',U='#NUM!',N='#N/A',J=s=>{throw s},cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.a)return x.v;return ci.has(x)?J('#CIRC!'):x.v??=ev(x.a)??0;},
NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,tn=v=>{if(Y(v))return v;if(v==null)return 0;if(B(v))return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:J(V);},
tt=v=>S(v)?v:v==null?'':B(v)?(v?'TRUE':'FALSE'):v==0?'0':Number(v.toPrecision(15))+'',tb=v=>{if(B(v))return v;if(v==null)return false;if(Y(v))return v!=0;const u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':J(V);},
rk=v=>Y(v)?0:S(v)?1:2,Z=(v,o)=>v!=null?v:Y(o)?0:S(o)?'':o==null?0:false,
oo=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;},rc=n=>n[0]=='r'?[n[1],n[2],n[3]||n[1],n[4]||n[2]]:null,R=n=>rc(n)??J(V),
cl=(q,s)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let v;try{v=cv(c,r)}catch(e){if(!s)throw e;v=null}o.push(v)}return o;},nn=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cl(q))if(Y(v))o.push(v);}else o.push(tn(ev(n)));}return o;},lk=(v,l,t)=>{let f=-1;for(let q=0;q<l.length;q++){const x=l[q];if(x==null||rk(x)!=rk(v))continue;const o=oo(x,v);if(t==0){if(o==0)return q;}else if(t==1?o<=0:o>=0)f=q;else break;}return f;},
fin=x=>isFinite(x)?x:J(U),wn=a=>M.trunc(tn(ev(a))),A=(l,h,f)=>a=>a[l-1]&&!a[h]?f(a):J(V),sm=a=>nn(a).reduce((s,y)=>s+y,0),mm=(a,f)=>{const x=nn(a);return x.length?f(...x):0;},
Fs={
SUM:a=>fin(sm(a)),AVERAGE:a=>{const x=nn(a);return fin(x.length?sm(a)/x.length:J('#DIV/0!'));},
MIN:a=>mm(a,M.min),MAX:a=>mm(a,M.max),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q,1))if(Y(v))n++;continue;}let v;try{v=ev(x)}catch{}n+=Y(v)||B(v)||(S(v)&&NT.test(v))?1:0;}return n;},
IF:A(2,3,a=>tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false),
VLOOKUP:A(3,4,a=>{const v=ev(a[0]);if(v==null)J(N);const q=R(a[1]);const c=wn(a[2]);const ap=!a[3]||tb(ev(a[3]));if(c<1)J(V);if(c>q[2]-q[0]+1)J('#REF!');const k=lk(v,cl([q[0],q[1],q[0],q[3]],1),ap?1:0);return k<0?J(N):cv(q[0]+c-1,q[1]+k);}),
INDEX:A(2,3,a=>{const q=R(a[0]);let r=wn(a[1]),c=1;if(a[2])c=wn(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}return r<1||c<1?J(V):r>q[3]-q[1]+1||c>q[2]-q[0]+1?J('#REF!'):cv(q[0]+c-1,q[1]+r-1);}),
MATCH:A(2,3,a=>{const v=ev(a[0]);if(v==null)J(N);const q=R(a[1]);let t=1;if(a[2])t=M.sign(wn(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])J(N);const k=lk(v,cl(q,1),t);return k<0?J(N):k+1;}),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)])s+=tt(v);}return s;},LEFT:A(1,2,a=>sd(a,1)),RIGHT:A(1,2,a=>sd(a,0)),LEN:A(1,1,a=>tt(ev(a[0])).length),
DATE:A(3,3,a=>{const y=wn(a[0]),m=wn(a[1]),d=wn(a[2]),s=(Date.UTC(y,m-1,d)-EP)/864e5;return y<1900||y>9999||s<61||s>2958465?J(U):s;}),YEAR:A(1,1,a=>pt(a,0)),MONTH:A(1,1,a=>pt(a,1)),DAY:A(1,1,a=>pt(a,2))};
function sd(a,l){const t=tt(ev(a[0])),n=a[1]?wn(a[1]):1;return n<0?J(V):l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){const n=wn(a[0]),g=new Date(EP+n*864e5);return n<61||n>2958465?J(U):k?k>1?g.getUTCDate():g.getUTCMonth()+1:g.getUTCFullYear();}
function ev(n){switch(n[0]){
case'l':return n[1];case'r':return n[3]?J(V):cv(n[1],n[2]);case'm':J('#NAME?');case'n':return n[1]=='+'?ev(n[2]):-tn(ev(n[2]))||0;
case'p':return tn(ev(n[1]))/100;case'f':{const f=Fs[n[1]];return f?f(n[2]):J('#NAME?');}case'b':return bn(n[1],n[2],n[3]);}}
function bn(o,x,y){
if(o=='&')return tt(ev(x))+tt(ev(y));
if('<=>'.includes(o[0])){const a=ev(x),b=ev(y),c=oo(a,b);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
const a=tn(ev(x)),b=tn(ev(y));if(o=='/')return b==0?J('#DIV/0!'):fin(a/b);
if(o=='^'){const q=M.pow(a,b);return a==0&&b==0||q!=q?J(U):a==0&&b<0?J('#DIV/0!'):fin(q);}
return fin(o=='+'?a+b:o=='-'?a-b:a*b);}
const fm=v=>B(v)?(v?'TRUE':'FALSE'):S(v)?JSON.stringify(v):v+'';
return od.map(x=>{let v;try{v=fm(cv(x.c,x.r))}catch(e){v=e}return x.f+'\t'+v+'\n'}).join('');}for(const id of f.readdirSync(I).sort()){const P='/'+id;f.mkdirSync(O+P,{recursive:true});f.writeFileSync(O+P+'/values.txt',w(f.readFileSync(I+P+'/workbook.txt','utf8')));}
