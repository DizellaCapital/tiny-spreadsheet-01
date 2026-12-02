import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E={};for(const c of['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'])E[c]={e:c};
const D0=E['#DIV/0!'],V0=E['#VALUE!'],R0=E['#REF!'],N0=E['#NAME?'],A0=E['#N/A'],U0=E['#NUM!'];
const e=v=>v?.e;
const fn=x=>isFinite(x)?x:U0;
const M=-2209161600000;
const TK=/ *(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){
const t=[]
let m
TK.lastIndex=0
while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m)
let i=0
const RL=[]
const o=v=>t[i]&&t[i][5]===v
const b=(n,a)=>()=>{let x=n();while(t[i]&&t[i][5]&&a.includes(t[i][5])){const k=t[i++][5];x=[k,x,n()]}return x}
const q=()=>{const z=t[i++];if(z[1]!==undefined)return['l',+z[1]];if(z[2]!==undefined)return['l',z[2].slice(1,-1)];if(z[3]!==undefined){const A=v=>[v.charCodeAt(0)-64,+v.slice(1)],p=z[3].replaceAll('$','').split(':'),a=A(p[0]);let g=[a[0],a[1]];if(p.length>1){const c=A(p[1]);g=[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}RL.push(g);return['r',...g]}if(z[4]!==undefined){const w=z[4].toUpperCase();if(o('(')){i++;const g=[];for(;;){if(o(')'))break;g.push(C());if(o(','))i++}i++;return['f',w,g]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['m',w]}const y=C();i++;return y}
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:q()
const p=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a}
const C=b(b(b(b(b(p,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>='])
const a=C()
a.refs=RL
return a
}
function W(x){
const A=new Map()
for(const l of x.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),d={c,r:n,f:r};if(s[0]==='=')d.a=P(s.slice(1));else d.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?[\d.]+$/.test(s)?+s:s;A.set(n*32+c,d)}
const G=[...A.values()].filter(d=>d.a)
const Y=new Set(),dp=new Map()
for(const d of G){const o=new Set();for(const z of d.a.refs){if(z.length===2){const y=A.get(z[1]*32+z[0]);if(y&&y.a)o.add(y)}else for(const y of G)if(y.c>=z[0]&&y.c<=z[2]&&y.r>=z[1]&&y.r<=z[3])o.add(y)}dp.set(d,o)}
for(const d of G){const z=new Set([d]),D=v=>{for(const x of dp.get(v)){if(x===d)return 1;if(!z.has(x)){z.add(x);if(D(x))return 1}}return 0};if(D(d))Y.add(d)}
const NRE=/^ *([+-]?\d*\.?\d+([eE][+-]?\d+)?) *(%?) *$/
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[3]==='%'?+m[1]/100:+m[1]:V0)(NRE.exec(v))
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V0)(v.toUpperCase())
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2
const bl=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v
const O=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=K(a),y=K(b);if(x!==y)return x-y;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a-b}
const g=(c,r)=>{const x=A.get(r*32+c);return!x?null:!x.a?x.v:Y.has(x)?E['#CIRC!']:x.v===undefined?(x.v=V(x.a),x.v):x.v}
const R=n=>n[0]==='r'?(n.length===5?n.slice(1):[n[1],n[2],n[1],n[2]]):null
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const tv=n=>{const x=N(V(n));return e(x)?x:Math.trunc(x)}
const U=a=>{const o=[];for(const n of a){const q=R(n);if(q){for(const v of C(q)){if(e(v))return v;typeof v=='number'&&o.push(v)}}else{const v=N(V(n));if(e(v))return v;o.push(v)}}return o}
const Mm=(a,h)=>{const x=U(a);if(e(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m}
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||K(x)!==K(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;continue}if(t===1?o<=0:o>=0)f=k;else break}return f}
const Sd=(a,l)=>{if(a.length<1||a.length>2)return V0;const t=T(V(a[0]));if(e(t))return t;const n=a.length===2?tv(a[1]):1;if(e(n))return n;if(n<0)return V0;return l?t.slice(0,n):n===0?'':t.slice(-n)}
const Pt=(a,k)=>{if(a.length!==1)return V0;let n=N(V(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U0;const d=new Date(M+n*864e5);return+d.toISOString().slice(0,10).split('-')[k]}
const F={SUM:a=>{const x=U(a);if(e(x))return x;let s=0;for(const v of x)s+=v;return fn(s)},AVERAGE:a=>{const x=U(a);if(e(x))return x;let s=0;for(const v of x)s+=v;return x.length?fn(s/x.length):D0},MIN:a=>Mm(a,0),MAX:a=>Mm(a,1),COUNT:a=>{let n=0;for(const q of a){const r=R(q);if(r){for(const v of C(r))typeof v=='number'&&n++}else{const v=V(q);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(N(v))))n++}}return n},IF:a=>{if(a.length<2||a.length>3)return V0;const c=B(V(a[0]));if(e(c))return c;if(c)return V(a[1]);return a.length===3?V(a[2]):false},VLOOKUP:a=>{if(a.length<3||a.length>4)return V0;const v=V(a[0]);if(e(v))return v;if(v===null)return A0;const q=R(a[1]);if(!q)return V0;const c=tv(a[2]);if(e(c))return c;const p=a.length===4?B(V(a[3])):true;if(e(p))return p;if(c<1)return V0;if(c>q[2]-q[0]+1)return R0;const k=L(v,C([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A0;return g(q[0]+c-1,q[1]+k)},INDEX:a=>{if(a.length<2||a.length>3)return V0;const q=R(a[0]);if(!q)return V0;let r=tv(a[1]);if(e(r))return r;let c=1;if(a.length===3){c=tv(a[2]);if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R0;return g(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(a.length<2||a.length>3)return V0;const v=V(a[0]);if(e(v))return v;if(v===null)return A0;const q=R(a[1]);if(!q)return V0;let t=1;if(a.length===3){t=tv(a[2]);if(e(t))return t;t=Math.sign(t)}const k=L(v,C(q),t);return k<0?A0:k+1},CONCAT:a=>{let s='';for(const n of a){const q=R(n);for(const v of q?C(q):[V(n)]){const t=T(v);if(e(t))return t;s+=t}}return s},LEFT:a=>Sd(a,1),RIGHT:a=>Sd(a,0),LEN:a=>{if(a.length!==1)return V0;const t=T(V(a[0]));return e(t)?t:t.length},DATE:a=>{if(a.length!==3)return V0;const p=a.map(tv);const x=p.find(e);if(x)return x;if(p[0]<1900||p[0]>9999)return U0;const s=(Date.UTC(p[0],p[1]-1,p[2])-M)/864e5;return Number.isFinite(s)&&s>=61&&s<=2958465?s:U0},YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)}
function V(n){switch(n[0]){case 'l':return n[1];case 'r':return n.length===3?g(n[1],n[2]):V0;case 'm':return N0;case 'u':{const v=V(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:-x}case 'p':{const x=N(V(n[1]));return e(x)?x:x/100}case 'f':return F[n[1]]?F[n[1]](n[2]):N0;default:return H(n[0],V(n[1]),V(n[2]))}}
function H(o,a,b){if(o==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(e(a))return a;if(e(b))return b;const c=O(a,b);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(o!=='^'){if(o==='/')return y===0?D0:fn(x/y);return fn(o==='+'?x+y:o==='-'?x-y:x*y)}if(x===0)return y===0?U0:y<0?D0:0;const p=x**y;return p!==p?U0:fn(p)}
const Z=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':v
return G.map(x=>x.f+'\t'+Z(g(x.c,x.r))+'\n').join('')
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(''+fs.readFileSync(I+'/'+id+'/workbook.txt')))}
