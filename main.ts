import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D='#DIV/0!',V='#VALUE!',N='#NAME?',A='#N/A',U='#NUM!';
const E=c=>({e:c}),iE=v=>v!==null&&typeof v==='object',fin=x=>isFinite(x)?x:E(U),fl=Math.floor;
const cst=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const dfc=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cfd=z=>{z+=719468;const e=fl(z/146097),o=z-e*146097,t=fl((o-fl(o/1460)+fl(o/36524)-fl(o/146096))/365),y=o-(365*t+fl(t/4)-fl(t/100)),p=fl((5*y+2)/153),d=y-fl((153*p+2)/5)+1,m=p+(p<10?3:-9);return[t+e*400+(m<=2?1:0),m,d]};
function parse(src){
const ts=[],RS=[];let m;TK.lastIndex=0;
while((m=TK.exec(src))&&m[0].trim())ts.push(m);
let i=0;const op=v=>ts[i]&&ts[i][5]===v;
const bin=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const un=()=>{let a;
if(op('-')||op('+'))a=['u',ts[i++][5],un()];
else{const t=ts[i++];
if(t[1])a=['l',+t[1]];
else if(t[2])a=['l',t[2].slice(1,-1).replaceAll('""','"')];
else if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':'),x=co(p);if(q===undefined)a=['c',x[0],x[1]];else{const y=co(q);a=['g',Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])];}RS.push(a);}
else if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const as=[];while(!op(')')){as.push(cmp());if(op(','))i++;else break;}i++;a=['f',w,as];}else a=w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['m',w];}
else{a=cmp();i++;}}
while(op('%')){i++;a=['p',a];}return a};
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return[cmp(),RS];}
function run(text){
const at=new Map(),ord=[];
for(const line of text.split('\n')){if(!line)continue;const tb=line.indexOf('\t'),ct=line.slice(tb+1),pr=ct[0]==='='?parse(ct.slice(1)):null,a=pr?pr[0]:null,cl={c:line.charCodeAt(0)-64,r:+line.slice(1,tb),a,rf:pr?pr[1]:null,s:line.slice(0,tb),v:a?undefined:cst(ct)};at.set(cl.r*32+cl.c,cl);if(a)ord.push(cl);}
for(const f of ord){const out=[];for(const n of f.rf){if(n[0]==='c'){const g=at.get(n[2]*32+n[1]);if(g&&g.a)out.push(g);}
else for(const g of ord)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])out.push(g);}f.d=out;}
const circ=new Set();
for(const f of ord){const seen=new Set(),stk=[...f.d];while(stk.length){const w=stk.pop();if(w===f){circ.add(f);break;}if(seen.has(w))continue;seen.add(w);stk.push(...w.d);}}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>typeof v==='number'?v:v===null?0:iE(v)?v:typeof v==='boolean'?v?1:0:(m=>!m?E(V):m[2]?+m[1]/100:+m[1])(NR.exec(v));
const tT=v=>typeof v==='string'?v:v===null?'':iE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const tB=v=>typeof v==='boolean'?v:iE(v)?v:v===null?false:typeof v==='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:E(V))(v.toUpperCase());
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2,df=o=>typeof o==='number'?0:typeof o==='string'?'':false;
const cV=(a,b)=>{if(a===null)a=b===null?0:df(b);if(b===null)b=df(a);
const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const cVal=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(x.a===null)return x.v;if(circ.has(x))return E('#CIRC!');
if(x.v===undefined)x.v=(v=>v===null?0:v===undefined?E(V):v)(ev(x.a));return x.v;};
const rOf=n=>n[0]==='g'?n:n[0]==='c'?['g',n[1],n[2],n[1],n[2]]:null;
const cell=(q,rw,cl)=>rw<1||cl<1?E(V):rw>q[4]-q[2]+1||cl>q[3]-q[1]+1?E('#REF!'):cVal(q[1]+cl-1,q[2]+rw-1);
const cOf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cVal(c,r));return o};
const agg=(a,g)=>{const o=[];for(const e of a){const q=rOf(e);
if(q){for(const v of cOf(q)){if(iE(v))return v;if(typeof v==='number')o.push(v);}}
else{const v=tN(ev(e));if(iE(v))return v;o.push(v);}}return g(o)};
const sm=xs=>xs.reduce((s,x)=>s+x,0),look=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||iE(x)||rk(x)!==rk(v))continue;const o=cV(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break;}return f};
const wh=v=>iE(v)?v:Math.trunc(v),cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const lk=a=>{const v=ev(a[0]);return[v===null?E(A):v,rOf(a[1])]};
const side=(a,l)=>{if(!cnt(a,1,2))return E(V);const t=tT(ev(a[0]));if(iE(t))return t;const n=a.length===2?wh(tN(ev(a[1]))):1;
return iE(n)?n:n<0?E(V):l?t.slice(0,n):t.slice(-n||t.length)};
const part=(a,k)=>{if(!cnt(a,1,1))return E(V);let v=tN(ev(a[0]));return iE(v)?v:(v=fl(v))<61||v>2958465?E(U):cfd(v-25569)[k]};
const F={
SUM:a=>agg(a,xs=>fin(sm(xs))),
AVERAGE:a=>agg(a,xs=>xs.length?fin(sm(xs)/xs.length):E(D)),
MIN:a=>agg(a,xs=>xs.reduce((m,x)=>x<m?x:m,xs.length?xs[0]:0)),MAX:a=>agg(a,xs=>xs.reduce((m,x)=>x>m?x:m,xs.length?xs[0]:0)),
COUNT:a=>{let n=0;for(const g of a){const q=rOf(g);if(q){for(const v of cOf(q))if(typeof v==='number')n++;continue;}
const v=ev(g);if(typeof v==='number')n++;else if(typeof v==='boolean'||(typeof v==='string'&&!iE(tN(v))))n++;}return n},
IF:a=>{if(!cnt(a,2,3))return E(V);const c=tB(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return E(V);const[v,q]=lk(a);if(iE(v))return v;if(!q)return E(V);
const col=wh(tN(ev(a[2])));if(iE(col))return col;const ap=a.length===4?tB(ev(a[3])):true;if(iE(ap))return ap;
const k=look(v,cOf(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E(A):cell(q,k+1,col)},
INDEX:a=>{if(!cnt(a,2,3))return E(V);const q=rOf(a[0]);if(q===null)return E(V);let rw=wh(tN(ev(a[1]))),cl=1;if(iE(rw))return rw;
if(a.length===3){cl=wh(tN(ev(a[2])));if(iE(cl))return cl;}else if(q[2]===q[4]&&q[3]>q[1])cl=rw,rw=1;
return cell(q,rw,cl)},
MATCH:a=>{if(!cnt(a,2,3))return E(V);const[v,q]=lk(a);if(iE(v))return v;if(!q)return E(V);
let t=a.length===3?wh(tN(ev(a[2]))):1;if(iE(t))return t;t=Math.sign(t);
if(q[2]!==q[4]&&q[1]!==q[3])return E(A);const k=look(v,cOf(q),t);return k<0?E(A):k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rOf(g);for(const v of q?cOf(q):[ev(g)]){const t=tT(v);if(iE(t))return t;s+=t;}}return s},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{if(!cnt(a,1,1))return E(V);const t=tT(ev(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(a.length!==3)return E(V);const p=a.map(g=>wh(tN(ev(g)))),bad=p.find(iE);if(bad)return bad;
if(p[0]<1900||p[0]>9999)return E(U);const ms=p[0]*12+p[1]-1,yy=fl(ms/12),s=dfc(yy,ms-yy*12+1,1)+p[2]+25568;return s<61||s>2958465?E(U):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];case'c':return cVal(n[1],n[2]);case'g':return E(V);case'm':return E(N);
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tN(v);return iE(x)?x:-x||0;}
case'p':{const x=tN(ev(n[1]));return iE(x)?x:x/100;}
case'f':return F[n[1]]?F[n[1]](n[2]):E(N);
case'b':return bn(n[1],ev(n[2]),ev(n[3]));}}
function bn(op,a,b){
if(op==='&'){const s=tT(a);if(iE(s))return s;const t=tT(b);return iE(t)?t:s+t;}
if(!'+-*/^'.includes(op)){if(iE(a))return a;if(iE(b))return b;const o=cV(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=tN(a);if(iE(x))return x;const y=tN(b);if(iE(y))return y;
if(op==='^'){if(x===0&&y===0)return E(U);if(x===0&&y<0)return E(D);const p=x**y;return isNaN(p)?E(U):fin(p);}
return op==='/'?y===0?E(D):fin(x/y):fin(op==='+'?x+y:op==='-'?x-y:x*y);}
const fmt=v=>iE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
return ord.map(cl=>cl.s+'\t'+fmt(cVal(cl.c,cl.r))+'\n').join('');}
for(const id of fs.readdirSync(I)){const p=O+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
