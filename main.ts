import fs from'node:fs';
const IN=process.env.MAKEFUN_INPUT_DIR??'/input',OU=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D='#DIV/0!',V='#VALUE!',N='#NAME?',A='#N/A',U='#NUM!';
const E=c=>({e:c}),iE=v=>v!==null&&'object'===typeof v,fin=x=>isFinite(x)?x:E(U),fl=Math.floor;
const cst=s=>s[0]==="'"?s.slice(1):'TRUE'===s?true:'FALSE'===s?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const dfc=(y,m,d)=>{y-=2>=m?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(2<m?-3:9))+2)/5)+d-1-719468};
const cfd=z=>{z+=719468;const e=fl(z/146097),o=z-e*146097,t=fl((o-fl(o/1460)+fl(o/36524)-fl(o/146096))/365),y=o-(365*t+fl(t/4)-fl(t/100)),p=fl((5*y+2)/153),d=y-fl((153*p+2)/5)+1,m=p+(10>p?3:-9);return[t+e*400+(2>=m?1:0),m,d]};
function parse(src){
const ts=[],RS=[];let m;TK.lastIndex=0;
while((m=TK.exec(src))&&m[0].trim())ts.push(m);
let i=0;const op=v=>ts[i]&&v===ts[i][5];
const bin=(nX,oS)=>()=>{let a=nX();while(ts[i]&&oS.includes(ts[i][5]))a=['b',ts[i++][5],a,nX()];return a};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const un=()=>{let a;
if(op('+')||op('-'))a=['u',ts[i++][5],un()];
else{const t=ts[i++];
if(t[1])a=['l',+t[1]];
else if(t[2])a=['l',t[2].slice(1,-1).replaceAll('""','"')];
else if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':'),x=co(p);if(undefined===q)a=['c',x[0],x[1]];else{const y=co(q);a=['g',Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])];}RS.push(a);}
else if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const as=[];while(!op(')')){as.push(cmp());if(op(','))i++;else break;}i++;a=['f',w,as];}else a='TRUE'===w?['l',true]:'FALSE'===w?['l',false]:['m',w];}
else{a=cmp();i++;}}
while(op('%')){a=['p',a];i++;}return a};
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return[cmp(),RS];}
function run(text){
const at=new Map(),ord=[];
for(const line of text.split('\n')){if(!line)continue;const tb=line.indexOf('\t'),ct=line.slice(tb+1),pr='='===ct[0]?parse(ct.slice(1)):null,a=pr?pr[0]:null,cl={c:line.charCodeAt(0)-64,r:+line.slice(1,tb),a,rf:pr?pr[1]:null,s:line.slice(0,tb),v:a?undefined:cst(ct)};at.set(cl.r*32+cl.c,cl);if(a)ord.push(cl);}
for(const f of ord){const out=[];for(const n of f.rf){if(n[0]==='c'){const g=at.get(n[2]*32+n[1]);if(g&&g.a)out.push(g);}
else for(const g of ord)if(n[1]<=g.c&&n[3]>=g.c&&n[2]<=g.r&&n[4]>=g.r)out.push(g);}f.d=out;}
const circ=new Set();
for(const f of ord){const seen=new Set(),stk=[...f.d];while(stk.length){const w=stk.pop();if(f===w){circ.add(f);break;}if(seen.has(w))continue;seen.add(w);stk.push(...w.d);}}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>'number'===typeof v?v:null===v?0:iE(v)?v:typeof v==='boolean'?v?1:0:(m=>!m?E(V):m[2]?+m[1]/100:+m[1])(NR.exec(v));
const tT=v=>'string'===typeof v?v:null===v?'':iE(v)?v:'boolean'===typeof v?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const tB=v=>'boolean'===typeof v?v:iE(v)?v:null===v?false:'number'===typeof v?0!==v:(u=>u==='TRUE'?true:u==='FALSE'?false:E(V))(v.toUpperCase());
const rk=v=>'number'===typeof v?0:'string'===typeof v?1:2,df=o=>'number'===typeof o?0:'string'===typeof o?'':false;
const cV=(a,b)=>{if(null===a)a=null===b?0:df(b);if(null===b)b=df(a);
const ra=rk(a),rb=rk(b);if(rb!==ra)return rb>ra?-1:1;
if(1===ra)a=a.toLowerCase(),b=b.toLowerCase();return a>b?1:a<b?-1:0;};
const cVal=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(null===x.a)return x.v;if(circ.has(x))return E('#CIRC!');
if(undefined===x.v)x.v=(v=>null===v?0:undefined===v?E(V):v)(ev(x.a));return x.v;};
const rOf=n=>'g'===n[0]?n:'c'===n[0]?['g',n[1],n[2],n[1],n[2]]:null;
const cell=(q,rw,cl)=>1>rw||1>cl?E(V):q[4]-q[2]+1<rw||q[3]-q[1]+1<cl?E('#REF!'):cVal(q[1]+cl-1,q[2]+rw-1);
const cOf=q=>{const o=[];for(let r=q[2];q[4]>=r;r++)for(let c=q[1];q[3]>=c;c++)o.push(cVal(c,r));return o};
const agg=(a,g)=>{const o=[];for(const e of a){const q=rOf(e);
if(q){for(const v of cOf(q)){if(iE(v))return v;if('number'===typeof v)o.push(v);}}
else{const v=tN(ev(e));if(iE(v))return v;o.push(v);}}return g(o)};
const sm=xs=>xs.reduce((s,x)=>s+x,0),look=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(null===x||iE(x)||rk(v)!==rk(x))continue;const o=cV(x,v);
if(0===t){if(0===o)return k}else if(1===t?o<=0:o>=0)f=k;else break;}return f};
const wh=v=>iE(v)?v:Math.trunc(v),cnt=(a,l,h)=>l<=a.length&&a.length<=h;
const lk=a=>{const v=ev(a[0]);return[null===v?E(A):v,rOf(a[1])]};
const side=(a,l)=>{if(!cnt(a,1,2))return E(V);const t=tT(ev(a[0]));if(iE(t))return t;const n=2===a.length?wh(tN(ev(a[1]))):1;
return iE(n)?n:0>n?E(V):l?t.slice(0,n):t.slice(-n||t.length)};
const part=(a,k)=>{if(!cnt(a,1,1))return E(V);let v=tN(ev(a[0]));return iE(v)?v:61>(v=fl(v))||2958465<v?E(U):cfd(v-25569)[k]};
const F={
SUM:a=>agg(a,xs=>fin(sm(xs))),
AVERAGE:a=>agg(a,xs=>xs.length?fin(sm(xs)/xs.length):E(D)),
MIN:a=>agg(a,xs=>xs.reduce((m,x)=>m>x?x:m,xs.length?xs[0]:0)),MAX:a=>agg(a,xs=>xs.reduce((m,x)=>m<x?x:m,xs.length?xs[0]:0)),
COUNT:a=>{let n=0;for(const g of a){const q=rOf(g);if(q){for(const v of cOf(q))if('number'===typeof v)n++;continue;}
const v=ev(g);if('number'===typeof v)n++;else if('boolean'===typeof v||('string'===typeof v&&!iE(tN(v))))n++;}return n},
IF:a=>{if(!cnt(a,2,3))return E(V);const c=tB(ev(a[0]));if(iE(c))return c;return c?ev(a[1]):3===a.length?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return E(V);const[v,q]=lk(a);if(iE(v))return v;if(!q)return E(V);
const col=wh(tN(ev(a[2])));if(iE(col))return col;const ap=4===a.length?tB(ev(a[3])):true;if(iE(ap))return ap;
const k=look(v,cOf(['g',q[1],q[2],q[1],q[4]]),ap?1:0);return 0>k?E(A):cell(q,k+1,col)},
INDEX:a=>{if(!cnt(a,2,3))return E(V);const q=rOf(a[0]);if(null===q)return E(V);let rw=wh(tN(ev(a[1]))),cl=1;if(iE(rw))return rw;
if(3===a.length){cl=wh(tN(ev(a[2])));if(iE(cl))return cl;}else if(q[4]===q[2]&&q[1]<q[3])cl=rw,rw=1;
return cell(q,rw,cl)},
MATCH:a=>{if(!cnt(a,2,3))return E(V);const[v,q]=lk(a);if(iE(v))return v;if(!q)return E(V);
let t=3===a.length?wh(tN(ev(a[2]))):1;if(iE(t))return t;t=Math.sign(t);
if(q[4]!==q[2]&&q[3]!==q[1])return E(A);const k=look(v,cOf(q),t);return 0>k?E(A):k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rOf(g);for(const v of q?cOf(q):[ev(g)]){const t=tT(v);if(iE(t))return t;s+=t;}}return s},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{if(!cnt(a,1,1))return E(V);const t=tT(ev(a[0]));return iE(t)?t:t.length},
DATE:a=>{if(3!==a.length)return E(V);const p=a.map(g=>wh(tN(ev(g)))),bad=p.find(iE);if(bad)return bad;
if(1900>p[0]||9999<p[0])return E(U);const ms=p[0]*12+p[1]-1,yy=fl(ms/12),s=dfc(yy,ms-yy*12+1,1)+p[2]+25568;return 61>s||2958465<s?E(U):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){switch(n[0]){
case'c':return cVal(n[1],n[2]);case'l':return n[1];case'g':return E(V);case'm':return E(N);
case'u':{const v=ev(n[2]);if('+'===n[1])return v;const x=tN(v);return iE(x)?x:-x||0;}
case'p':{const x=tN(ev(n[1]));return iE(x)?x:x/100;}
case'f':return F[n[1]]?F[n[1]](n[2]):E(N);
case'b':return bn(n[1],ev(n[2]),ev(n[3]));}}
function bn(op,a,b){
if('&'===op){const s=tT(a);if(iE(s))return s;const t=tT(b);return iE(t)?t:s+t;}
if(!'+-*/^'.includes(op)){if(iE(a))return a;if(iE(b))return b;const o=cV(a,b);
return{'=':0===o,'<>':0!==o,'<':0>o,'>':0<o,'<=':0>=o,'>=':0<=o}[op];}
const x=tN(a);if(iE(x))return x;const y=tN(b);if(iE(y))return y;
if(op==='^'){if(x===0&&y===0)return E(U);if(x===0&&y<0)return E(D);const p=x**y;return p!==p?E(U):fin(p);}
return op==='/'?0===y?E(D):fin(x/y):fin('+'===op?x+y:'-'===op?x-y:x*y);}
const fmt=v=>iE(v)?v.e:'boolean'===typeof v?v?'TRUE':'FALSE':'string'===typeof v?JSON.stringify(v):null===v?'0':''+v;
return ord.map(cL=>cL.s+'\t'+fmt(cVal(cL.c,cL.r))+'\n').join('');}
for(const id of fs.readdirSync(IN)){const p=OU+'/'+id;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',run(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')));}
