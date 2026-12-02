import fs from 'node:fs';
const E=v=>v?.e!==undefined;
const X=c=>({e:c});
const V0=X('#VALUE!'),D0=X('#DIV/0!'),N0=X('#NUM!'),NA=X('#N/A'),R0=X('#REF!'),C0=X('#CIRC!'),NM=X('#NAME?');
const G=x=>isFinite(x)?x:N0;
const WN=a=>(v=>E(v)?v:Math.trunc(v))(N(W(a)));
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number'||typeof v=='boolean')return+v;if(v===null)return 0;if(E(v))return v;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V0;};
const T=v=>{if(typeof v=='string')return v;if(v===null)return '';if(E(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':''+(+v.toPrecision(15));};
const B=v=>{if(typeof v=='boolean')return v;if(E(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V0;};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=t=>t===0?0:t===1?'':false;
const O=(a,b)=>{if(a===null)a=Z(K(b));if(b===null)b=Z(K(a));const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;const p=x===1?a.toLowerCase():+a,q=x===1?b.toLowerCase():+b;return p<q?-1:p>q?1:0;};
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let s,j,ct;
const nx=()=>{TR.lastIndex=j;const m=TR.exec(s);if(!m){ct=0;return ct;}j=TR.lastIndex;return ct=m[1]!==undefined?['n',+m[1]]:m[2]!==undefined?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!==undefined?['r',m[3].replaceAll('$','')]:m[4]!==undefined?['w',m[4].toUpperCase()]:['o',m[5]];};
const io=v=>ct&&ct[0]==='o'&&ct[1]===v;
const cl=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const pr=()=>{const t=ct;nx();if(!t)throw 0;if(t[0]==='n'||t[0]==='s')return t[1];if(t[0]==='r'){const q=t[1].split(':');const a=cl(q[0]);if(q.length===1)return['r',a[0],a[1]];const b=cl(q[1]);return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}if(t[0]==='w'){if(io('(')){nx();const g=[];while(!io(')')){g.push(ex(0));if(!io(','))break;nx();}nx();return['F',t[1],...g];}return{'TRUE':true,'FALSE':false}[t[1]]??NM;}if(t[1]==='('){const e=ex(0);if(!io(')'))throw 0;nx();return e;}throw 0;};
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const ex=l=>{let a;if(l===5){if(io('-')){nx();a=['u','-',ex(5)];}else if(io('+')){nx();a=ex(5);}else a=pr();while(io('%')){nx();a=['u','%',a];}}else{a=ex(l+1);while(ct&&ct[0]==='o'&&LV[l].includes(ct[1])){const o=ct[1];nx();a=['b',o,a,ex(l+1)];}}return a;};
const parse=x=>{s=x;j=0;nx();const t=ex(0);if(ct)throw 0;return t;};

let M,C;
const V=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x[2])return x[4];if(C.has(x))return C0;if(x[4]!==undefined)return x[4];const v=W(x[3]);return x[4]=v===null?0:v;};
const R=n=>n[0]==='R'?n:n[0]==='r'?['R',n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const AG=(a,f)=>{const o=[];for(const x of a){const q=R(x);for(const v of q?A(q):[W(x)]){const n=q?v:N(v);if(E(n))return n;if(typeof n=='number')o.push(n);}}return f(o);};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||K(x)!==K(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const SI=(a,l)=>{const t=T(W(a[0]));if(E(t))return t;const n=a.length===2?WN(a[1]):1;if(E(n))return n;if(n<0)return V0;return l?t.slice(0,n):t.slice(-n||Infinity);};
const PT=(a,k)=>{let n=N(W(a[0]));if(E(n))return n;if(n<61||n>2958465)return N0;n|=0;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const CV=(q,row,col)=>{if(row<1||col<1)return V0;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R0;return V(q[1]+col-1,q[2]+row-1);};
const CC=(v,r)=>typeof v=='number'||(!r&&(typeof v=='boolean'||(typeof v=='string'&&!E(N(v)))));
const F={
SUM:a=>AG(a,x=>G(x.reduce((p,c)=>p+c,0))),
AVERAGE:a=>AG(a,x=>x.length?G(x.reduce((p,c)=>p+c,0)/x.length):D0),
MIN:a=>AG(a,x=>x.length?Math.min(...x):0),
MAX:a=>AG(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);for(const v of q?A(q):[W(x)])if(CC(v,!!q))n++;}return n;},
IF:a=>{const c=B(W(a[0]));if(E(c))return c;return c?W(a[1]):a.length===3?W(a[2]):false;},
VLOOKUP:a=>{const v=W(a[0]);if(E(v))return v;if(v===null)return NA;const q=R(a[1]);if(!q)return V0;const col=WN(a[2]);if(E(col))return col;const ap=a.length===4?B(W(a[3])):true;if(E(ap))return ap;if(col<1||col>q[3]-q[1]+1)return col<1?V0:R0;const k=LK(v,A(['R',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return NA;return CV(q,k+1,col);},
INDEX:a=>{const q=R(a[0]);if(!q)return V0;let row=WN(a[1]);if(E(row))return row;let col=1;if(a.length===3){col=WN(a[2]);if(E(col))return col;}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}return CV(q,row,col);},
MATCH:a=>{const v=W(a[0]);if(E(v))return v;if(v===null)return NA;const q=R(a[1]);if(!q)return V0;let t=1;if(a.length===3){t=WN(a[2]);if(E(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=LK(v,A(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let x='';for(const y of a){const q=R(y);for(const v of q?A(q):[W(y)]){const t=T(v);if(E(t))return t;x+=t;}}return x;},
LEFT:a=>SI(a,1),
RIGHT:a=>SI(a,0),
LEN:a=>{const t=T(W(a[0]));return E(t)?t:t.length;},
DATE:a=>{const p=a.map(WN),e=p.find(E);if(e)return e;if(p[0]<1900||p[0]>9999)return N0;const mo=p[0]*12+(p[1]-1),yy=mo/12|0;const s=Date.UTC(yy,mo-yy*12,1)/864e5+(p[2]-1)+25569;if(!(s>=61&&s<=2958465))return N0;return s;},
YEAR:a=>PT(a,0),
MONTH:a=>PT(a,1),
DAY:a=>PT(a,2),
};
const W=n=>{if(!Array.isArray(n))return n;switch(n[0]){case 'r':return V(n[1],n[2]);case 'R':return V0;case 'u':{const x=N(W(n[2]));if(E(x))return x;return n[1]==='%'?x/100:-x;}case 'F':{const f=F[n[1]];return f?f(n.slice(2)):NM;}case 'b':return BI(n[1],W(n[2]),W(n[3]));}};
const BI=(o,a,b)=>{if(o==='&'){const x=T(a);if(E(x))return x;const y=T(b);return E(y)?y:x+y;}if(LV[0].includes(o)){if(E(a))return a;if(E(b))return b;const q=O(a,b);return{'=':q===0,'<>':q!==0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o];}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;const r={'+':G(x+y),'-':G(x-y),'*':G(x*y),'/':y===0?D0:G(x/y)}[o];if(r!==undefined)return r;if(x===0)return y===0?N0:y<0?D0:0;const p=Math.pow(x,y);return Number.isNaN(p)?N0:G(p);};

const CO=x=>x[0]==="'"?x.slice(1):x==='TRUE'?true:x==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
const FM=v=>E(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+v;
const ID=process.env.MAKEFUN_INPUT_DIR??'/input';
const OD=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(ID)){
const lines=fs.readFileSync(ID+'/'+id+'/workbook.txt','utf8').split('\n');
M=new Map();C=new Set();
const order=[];
for(const line of lines){
if(!line)continue;
const[ref,ct]=line.split('\t');
const c=ref.charCodeAt(0)-64,r=+ref.slice(1);
const f=ct[0]==='=';
let ast=null;
if(f){try{ast=parse(ct.slice(1));}catch{ast=V0;}}
const cell=[c,r,f,ast,f?undefined:CO(ct),ref];
M.set(r*32+c,cell);
if(f)order.push(cell);
}
const nm=n=>{const o=[];const w=x=>{if(!Array.isArray(x))return;if(x[0]==='r')o.push(x[2]*32+x[1]);else if(x[0]==='R'){for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++)o.push(r*32+c);}else for(let i=2;i<x.length;i++)w(x[i]);};w(n);return o;};
for(const cell of order){
const ck=cell[1]*32+cell[0],seen=new Set([ck]),st=nm(cell[3]);
while(st.length){
const k=st.pop();
if(k===ck){C.add(cell);break;}
if(seen.has(k))continue;
seen.add(k);
const g=M.get(k);
if(g&&g[2])st.push(...nm(g[3]));
}
}
const out=order.map(cell=>cell[5]+'\t'+FM(V(cell[0],cell[1])));
fs.mkdirSync(OD+'/'+id,{recursive:true});
fs.writeFileSync(OD+'/'+id+'/values.txt',out.join('\n')+(out.length?'\n':''));
}
