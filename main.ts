import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[EV,DV,RV,NV,AV,UV,CV]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const e=v=>v!==null&&typeof v=='object';
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:EV)(NT.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const T=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:EV)(v.toUpperCase());
const WH=v=>e(v)?v:Math.trunc(v);
const FIN=x=>Number.isFinite(x)?x:UV;
const RK=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ORD=(a,b)=>{if(a==null&&b==null)return 0;a=a==null?[0,'',false][RK(b)]:a;b=b==null?[0,'',false][RK(a)]:b;const x=RK(a),y=RK(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}return a<b?-1:a>b?1:0;};
const ar=(a,l,h)=>a.length<l||a.length>h;
function ps(s){const t=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length){m=TOK.exec(s);if(!m)break;t.push(m);}const o=v=>t[i]&&t[i][5]===v,B=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=['B',t[i++][5],a,n()];return a;},P=()=>{const x=t[i++];if(!x)throw 0;if(x[1])return['L',+x[1]];if(x[2])return['L',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const p=x[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]);if(p.length===1)return['R',p[0][0],p[0][1]];const a=p[0],b=p[1];return['G',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(C());while(o(',')){i++;a.push(C());}}if(!o(')'))throw 0;i++;return['F',w,a];}return w==='TRUE'?['L',true]:w==='FALSE'?['L',false]:['N',w];}if(x[5]==='('){const e=C();if(!o(')'))throw 0;i++;return e;}throw 0;},U=()=>o('-')||o('+')?['U',t[i++][5],U()]:P(),Q=()=>{let a=U();while(o('%')){i++;a=['P',a];}return a;},C=B(B(B(B(B(Q,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);const r=C();if(i<t.length)throw 0;return r;}
function wb(t){const cl=new Map();for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),r=l.slice(0,i),s=l.slice(i+1),x={c:r.charCodeAt(0)-64,r:+r.slice(1)};if(s[0]==='='){x.f=1;x.a=ps(s.slice(1));x.n=r;}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cl.set(x.r*32+x.c,x);}const fs=[...cl.values()].filter(x=>x.f);
const cyc=f=>{const sn=new Set();const rf=g=>{const o=[],w=n=>{if(n[0]==='R'){const x=cl.get(n[2]*32+n[1]);if(x&&x.f)o.push(x);}else if(n[0]==='G'){for(const x of fs)if(x.c>=n[1]&&x.c<=n[3]&&x.r>=n[2]&&x.r<=n[4])o.push(x);}else if(n[0]==='B'){w(n[2]);w(n[3]);}else if(n[0]==='U'||n[0]==='P')w(n[n.length-1]);else if(n[0]==='F')for(const a of n[2])w(a);};w(g.a);return o;};const go=g=>{if(sn.has(g))return false;sn.add(g);return rf(g).some(h=>h===f||go(h));};return go(f);};
for(const f of fs)if(cyc(f))f.k=1;
const val=(c,r)=>{const x=cl.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.k)return CV;if(x.v==null)x.v=ev(x.a)??0;return x.v;};
const rc=n=>n[0]==='G'?n:n[0]==='R'?['G',n[1],n[2],n[1],n[2]]:null;
const cc=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||RK(x)!==RK(v))continue;const o=ORD(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const nm=as=>{const o=[];for(const a of as){const q=rc(a);if(q){for(const v of cc(q)){if(e(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(ev(a));if(e(v))return v;o.push(v);}}return o;};
const sd=(as,l)=>{if(ar(as,1,2))return EV;const t=S(ev(as[0]));if(e(t))return t;const n=as.length===2?WH(N(ev(as[1]))):1;if(e(n))return n;if(n<0)return EV;return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(as,k)=>{if(ar(as,1,1))return EV;let n=N(ev(as[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return UV;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const ex=(as,h)=>{const x=nm(as);if(x.e)return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m;};
const F={
SUM:as=>{const x=nm(as);return x.e?x:FIN(x.reduce((a,b)=>a+b,0));},
AVERAGE:as=>{const x=nm(as);return x.e?x:x.length?FIN(x.reduce((a,b)=>a+b,0)/x.length):DV;},
MIN:as=>ex(as,0),
MAX:as=>ex(as,1),
COUNT:as=>{let n=0;for(const a of as){const q=rc(a);if(q){for(const v of cc(q))if(typeof v=='number')n++;continue;}const v=ev(a);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!e(N(v)))n++;}return n;},
IF:as=>{if(ar(as,2,3))return EV;const c=T(ev(as[0]));if(e(c))return c;return c?ev(as[1]):as.length===3?ev(as[2]):false;},
VLOOKUP:as=>{if(ar(as,3,4))return EV;const v=ev(as[0]);if(e(v))return v;if(v==null)return AV;const q=rc(as[1]);if(!q)return EV;const c=WH(N(ev(as[2])));if(e(c))return c;const ap=as.length===4?T(ev(as[3])):true;if(e(ap))return ap;if(c<1)return EV;if(c>q[3]-q[1]+1)return RV;const k=lk(v,cc(['G',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return AV;return val(q[1]+c-1,q[2]+k);},
INDEX:as=>{if(ar(as,2,3))return EV;const q=rc(as[0]);if(!q)return EV;let r=WH(N(ev(as[1])));if(e(r))return r;let c=1;if(as.length===3){c=WH(N(ev(as[2])));if(e(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return EV;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RV;return val(q[1]+c-1,q[2]+r-1);},
MATCH:as=>{if(ar(as,2,3))return EV;const v=ev(as[0]);if(e(v))return v;if(v==null)return AV;const q=rc(as[1]);if(!q)return EV;let t=1;if(as.length===3){t=WH(N(ev(as[2])));if(e(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return AV;const k=lk(v,cc(q),t);return k<0?AV:k+1;},
CONCAT:as=>{let s='';for(const a of as){const q=rc(a),vs=q?cc(q):[ev(a)];for(const v of vs){const t=S(v);if(e(t))return t;s+=t;}}return s;},
LEFT:as=>sd(as,1),
RIGHT:as=>sd(as,0),
LEN:as=>{if(ar(as,1,1))return EV;const t=S(ev(as[0]));return e(t)?t:t.length;},
DATE:as=>{if(ar(as,3,3))return EV;const p=as.map(a=>WH(N(ev(a))));for(const x of p)if(e(x))return x;if(p[0]<1900||p[0]>9999)return UV;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465||s!==s?UV:s;},
YEAR:as=>pt(as,0),
MONTH:as=>pt(as,1),
DAY:as=>pt(as,2),
};
function bn(op,a,b){if(op==='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t;}if('+-*/^'.includes(op)){const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(op==='/')return y===0?DV:FIN(x/y);if(op==='^'){if(x===0&&y===0)return UV;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return p!==p?UV:FIN(p);}return FIN(op==='+'?x+y:op==='-'?x-y:x*y);}if(e(a))return a;if(e(b))return b;const o=ORD(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const EVL={L:n=>n[1],R:n=>val(n[1],n[2]),G:()=>EV,N:()=>NV,U:n=>{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x;},P:n=>{const x=N(ev(n[1]));return e(x)?x:x/100;},F:n=>{const f=F[n[1]];return f===undefined?NV:f(n[2]);}};
const ev=n=>{const d=EVL[n[0]];return d?d(n):bn(n[1],ev(n[2]),ev(n[3]));};
const FM=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
return fs.map(x=>x.n+'\t'+FM(val(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
