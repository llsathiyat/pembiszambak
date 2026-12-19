"use strict";
const WIDTH=1080,HEIGHT=1920,FPS=30,INTRO=4,LOOP=11,BG=[4,2,3],SEED=11,TAU=Math.PI*2,HALF=HEIGHT/WIDTH/2,VW=1;
const STEM_TIMES=[0,1.4],LEAF_TIMES=[.9,1.9],FIBER_TIMES=[[0,1.2],[.9,1.6]],BUD_TIMES=[1.3,2.8],SMOKE_TIMES=[.3,1.2,1],SPARKLE_TIMES=[3,3.7],FILL_HEAD=1.4;
const LILIES=[[.53,.59,0,[.03,.62,.78],.52,8,[1.6,3.5],0,[.03,.74,.67]],[.29,1.13,.06,[-.5,.42,.75],.49,22,[1,3],1,[-.4,.55,.73]]];
const PETAL_WIDTH=.31,SEPAL_WIDTH=.23,PETAL_STEPS=[132,40],OPEN=[[24,44,64,84,106,132],[28,50,70,92,116,142]],CLOSED=[24,14,4,-4,-10,-15],CUP=.17,RUFFLE=.05;
const FREACH=.7,FSPREAD=.24,PREACH=.84,ALEN=.13,ARAD=.016,ABLEND=.9,ALIFT=.6;
const BUD_BASE=[.69,1.31,.03],BUD_AXIS=[.36,.9,.25],BUD_LEN=.56,BUD_RAD=.098,BUD_TWIST=50;
const STEMS=[[[[.54,.66],[.56,.98],[.6,1.38],[.61,1.84]],.01],[[[.33,1.17],[.44,1.36],[.56,1.58],[.59,1.84]],.009],[[[.69,1.31],[.68,1.47],[.65,1.64],[.62,1.84]],.008]],STEM_DEPTH=-.04;
const LEAVES=[[[[.55,.84],[.68,.76],[.82,.71],[.95,.62]],.034,60,-.02],[[[.58,1.34],[.72,1.24],[.85,1.16],[.97,1.03]],.03,-50,.02],[[[.56,1.5],[.43,1.43],[.3,1.37],[.17,1.24]],.03,40,.03],[[[.6,1.64],[.68,1.5],[.78,1.42],[.9,1.36]],.024,-30,.04]],LEAF_FOLD=.25;
const FIBERS=120,FROOT=[.6,1.84],FTARG=[[.53,.64],[.33,1.17],[.69,1.31],[.93,.63],[.96,1.04],[.12,1.3],[.1,.92],[.88,.9],[.42,.82],[.82,1.38],[.58,.75],[.45,1.05],[.25,1.42],[.75,1.02]],FWIDTH=.0045;
const SWAY=5,ROLL=1.2,NOD=2,BREATH=.04,GLOWB=.08,CAUSTIC=1.3,CSHARP=10,SPARKLES=300,GLITTER=140,GSPREAD=.22,SARM=.7,DETAIL_CELL=3.5e-5;
const SMOKE_LIGHT=430,SLINES=[4,12],SSHARP=10,SVEIL=.45,SEDGE=.9,SWISP=.8,SHAZE=.03,SCOVER=[.18,.58],SREACH=.13,SAURA=1.8,STOP=.4;
const CHAR=8,MINCHAR=7,LINEH=.95,CELLFILL=.45,SMOOTH=.6,BRIGHT=1.1,EXPO=1,WHITEPT=[520,1800],NEON=.45,GLOWR=[2,7,22],GLOWG=[.4,.36,.24];
const PINK=[242,98,162],DEEP=[208,46,124],RIM=[255,228,242],MIDRIB=[255,196,218],THROAT=[255,232,224],PLIGHT=.53,RLIGHT=1,MLIGHT=.5,TLIGHT=.3,VEINS=7,VLIGHT=.45;
const BPINK=[238,120,164],BDEEP=[214,74,136],BLIGHT=.65,SEAM=1.4,STEMC=[186,228,160],STEML=.45,LEAFC=[160,214,146],LEAFR=[236,255,224],LEAFL=.6;
const FCOL=[[214,240,180],[255,238,204],[255,214,168],[255,192,212]],FCH=[.35,.3,.2,.15],FLIGHT=1.1,FILC=[255,230,222],PISC=[252,238,220],FILL=2.4,STIGC=[246,214,206];
const ANTC=[[[104,20,50],[178,52,88]],[[150,78,34],[232,150,72]]],SCOP=[218,110,132],SROSE=[240,136,182],SCREST=[255,214,232],SPARKC=[255,250,255],NEONC=[255,105,170],KGLOW=[.22,.65,.5,.55,.45,.2,2.2,.5];
const USER="ibrzhryct.dev",HUDS=25,HUDM=56,HUDC="rgb(190,190,190)",HUDD="rgb(130,130,130)",FONT="Consolas,JetBrains Mono,Courier New,DejaVu Sans Mono,Menlo,monospace";
const SMOKE_M=0,PETAL_M=1,GREEN_M=2,FIL_M=3,ANT_M=4,STIG_M=5,SPARK_M=6,PIS_M=7,RAMPS=[" .,:;~",".,:;+*#",".,:;+*",".:+*",".:;+*",".:+*",".+*","=+*"],LUMA=[.3,.59,.11];
const LD=(()=>{const v=[-.3,.6,.74],n=Math.hypot(...v);return v.map(x=>x/n)})();
// ---- math ----
const clamp=(x,a,b)=>x<a?a:x>b?b:x,sst=(lo,hi,x)=>{x=clamp((x-lo)/(hi-lo),0,1);return x*x*(3-2*x)},mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const mk=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const uni=(r,a,b)=>a+(b-a)*r(),nrm=(r,m,s)=>m+s*Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(TAU*r());
const nv=v=>{const n=Math.hypot(v[0],v[1],v[2])||1e-9;return[v[0]/n,v[1]/n,v[2]/n]},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const mm=(A,B)=>{const o=Array(9);for(let r=0;r<3;r++)for(let c=0;c<3;c++)o[r*3+c]=A[r*3]*B[c]+A[r*3+1]*B[3+c]+A[r*3+2]*B[6+c];return o},tr=A=>[A[0],A[3],A[6],A[1],A[4],A[7],A[2],A[5],A[8]];
const rot=(ax,a)=>{const[x,y,z]=nv(ax),c=Math.cos(a),s=Math.sin(a),k=1-c;return[c+x*x*k,x*y*k-z*s,x*z*k+y*s,y*x*k+z*s,c+y*y*k,y*z*k-x*s,z*x*k-y*s,z*y*k+x*s,c+z*z*k]};
const world=(x,y,z=0)=>[x-.5,HALF-y,z],frameOf=(axis,spin)=>{axis=nv(axis);const side=nv(cr(axis,[0,0,1])),front=cr(side,axis),c=Math.cos(spin),s=Math.sin(spin);return[...[0,1,2].map(i=>c*side[i]+s*front[i]),...axis,...[0,1,2].map(i=>c*front[i]-s*side[i])]};
const vnoise=(x,y,sd)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=sst(0,1,x-xi),fy=sst(0,1,y-yi),c=(i,j)=>{const h=Math.sin((xi+i)*127.1+(yi+j)*311.7+sd*74.7)*43758.5453;return h-Math.floor(h)};
const t=c(0,0)+(c(1,0)-c(0,0))*fx,b=c(0,1)+(c(1,1)-c(0,1))*fx;return t+(b-t)*fy};
const fbm=(x,y,o,sd)=>{let tot=0,a=.5,n=0;for(let k=0;k<o;k++){tot+=a*vnoise(x,y,sd+k);n+=a;x=x*2.03+1.7;y=y*2.03+9.2;a*=.5}return tot/n};
const bez=(p,n)=>Array.from({length:n},(_,i)=>{const t=i/(n-1),a=(1-t)**3,b=3*(1-t)**2*t,c=3*(1-t)*t*t,d=t**3;return[0,1,2].map(k=>a*p[0][k]+b*p[1][k]+c*p[2][k]+d*p[3][k])});
const grad=(a)=>a.map((_,i)=>{const p=a[Math.max(0,i-1)],q=a[Math.min(a.length-1,i+1)],d=(Math.min(a.length-1,i+1)-Math.max(0,i-1))||1;return[(q[0]-p[0])/d,(q[1]-p[1])/d,(q[2]-p[2])/d]});
function sheet(g){const n=g.length,m=g[0].length,du=grad(g.map(r=>r[0]));const out=new Float32Array(n*m);const cols=Array.from({length:m},(_,j)=>grad(g.map(r=>r[j])));const rows=g.map(r=>grad(r));
for(let i=0;i<n;i++)for(let j=0;j<m;j++)out[i*m+j]=Math.hypot(...cr(cols[j][i],rows[i][j]));return out}
function tube(path,rad,around){const n=path.length,tg=grad(path).map(nv),pos=[],nr=[],area=[];for(let i=0;i<n;i++){const t=tg[i],ref=Math.abs(t[2])>.9?[1,0,0]:[0,0,1],side=nv(cr(t,ref)),up=cr(t,side),r=typeof rad=="number"?rad:rad[i],seg=Math.hypot(...grad(path)[Math.min(i,n-1)]||[0,0,0]);
for(let a=0;a<around;a++){const an=TAU*a/around,c=Math.cos(an),s=Math.sin(an),rg=[0,1,2].map(k=>c*side[k]+s*up[k]);pos.push([0,1,2].map(k=>path[i][k]+r*rg[k]));nr.push(rg);area.push(seg*r*TAU/around)}}return{pos,nr,area}}
function boxBlur(a,rows,cols,ch,r,axis){const o=new Float32Array(a.length),w=1/(2*r+1),st=cols*ch;
if(axis){for(let y=0;y<rows;y++){const b=y*st;for(let c=0;c<ch;c++){let s=0;for(let i=0;i<=r&&i<cols;i++)s+=a[b+i*ch+c];for(let i=0;i<cols;i++){o[b+i*ch+c]=s*w;if(i+r+1<cols)s+=a[b+(i+r+1)*ch+c];if(i-r>=0)s-=a[b+(i-r)*ch+c]}}}}
else{const s=new Float32Array(st);for(let i=0;i<=r&&i<rows;i++){const b=i*st;for(let x=0;x<st;x++)s[x]+=a[b+x]}
for(let i=0;i<rows;i++){const b=i*st;for(let x=0;x<st;x++)o[b+x]=s[x]*w;if(i+r+1<rows){const q=(i+r+1)*st;for(let x=0;x<st;x++)s[x]+=a[q+x]}if(i-r>=0){const q=(i-r)*st;for(let x=0;x<st;x++)s[x]-=a[q+x]}}}return o}
const softGlow=(a,rows,cols,ch,r)=>{for(const ax of[0,1,0,1])a=boxBlur(a,rows,cols,ch,r,ax);return a};
function petalColor(s,v){const a=Math.abs(v),deep=Math.exp(-(((a-.45)/.26)**2))*sst(.12,.45,s)*sst(1,.65,s),mid=Math.exp(-((v/.07)**2))*sst(.95,.3,s),thr=sst(.3,.04,s),rim=Math.max(sst(.93,1,a),sst(.96,1,s));
const vein=(.5+.5*Math.cos(Math.PI*VEINS*v+2.5*s*Math.sign(v)))**12*sst(.08,.3,s)*sst(.98,.7,s);let c=mixc(PINK,DEEP,.75*deep);c=mixc(c,MIDRIB,Math.max(.6*mid,.7*vein));c=mixc(c,THROAT,thr);c=mixc(c,RIM,rim);
const l=PLIGHT*(.75+.5*sst(.2,.9,a))+RLIGHT*rim+MLIGHT*mid+TLIGHT*thr+VLIGHT*vein;return[c[0]*l,c[1]*l,c[2]*l]}
// ---- lily ----
class Lily{constructor(spec,rng,detail,cellArea){const[x,y,z,axis,size,spin,times,anther,sa]=spec;this.steps=PETAL_STEPS.map(n=>Math.max(16,Math.round(n*detail)));this.center=world(x,y,z);this.size=size;this.times=times;this.frame=frameOf(axis,spin*Math.PI/180);this.ac=ANTC[anther];
this.offset=uni(rng,0,TAU);this.nodAxis=[Math.cos(this.offset),0,Math.sin(this.offset)];const[S0,S1]=this.steps,n=6*S0*S1;this.N=n;
this.key=new Int32Array(n);this.lift=new Float32Array(n);this.across=new Float32Array(n);this.cph=new Float32Array(n);this.sph=new Float32Array(n);this.s=new Float32Array(n);this.shim=new Float32Array(n);this.col=new Float32Array(n*3);
const kn=[0,.2,.4,.6,.8,1],ip=(p,s)=>{const f=s*5,i=Math.min(4,Math.floor(f));return p[i]+(p[i+1]-p[i])*(f-i)};this.closedT=[],this.openT=[[],[]];for(let q=0;q<=240;q++){const s=q/240;this.closedT.push(ip(CLOSED,s));this.openT[0].push(ip(OPEN[0],s));this.openT[1].push(ip(OPEN[1],s))}
for(let k=0;k<6;k++){const kind=k%2,width=kind?SEPAL_WIDTH:PETAL_WIDTH,ph0=uni(rng,0,TAU),phi=TAU*k/6+uni(rng,-.06,.06);
for(let i=0;i<S0;i++)for(let j=0;j<S1;j++){const s=i/(S0-1),v=-1+2*j/(S1-1),idx=(k*S0+i)*S1+j,wave=17*s+ph0+1.2*Math.sign(v),shape=Math.max(Math.sin(Math.PI*(.07+.93*s)**.95),0)**.8;
let l=(CUP*v*v-.055*Math.exp(-((v/.16)**2)))*shape*width/.29;l+=RUFFLE*Math.sin(wave)*Math.abs(v)**2.5*shape;this.key[idx]=kind*241+Math.round(s*240);this.lift[idx]=l;this.across[idx]=v*shape*width;this.cph[idx]=Math.cos(phi);this.sph[idx]=Math.sin(phi);this.s[idx]=s;
this.shim[idx]=fbm(s*5+3.1*k,v*2.2+7*k,3,50+k);const c=petalColor(s,v);this.col.set(c,idx*3)}}
const L1=new Float32Array(n*3);this.local(1,L1);this.area=new Float32Array(n);for(let k=0;k<6;k++){const g=[];for(let i=0;i<S0;i++){const r=[];for(let j=0;j<S1;j++){const o=((k*S0+i)*S1+j)*3;r.push([L1[o],L1[o+1],L1[o+2]])}g.push(r)}this.area.set(sheet(g),k*S0*S1)}
this.paint=new Float32Array(n*3);for(let i=0;i<n;i++)for(let c=0;c<3;c++)this.paint[i*3+c]=this.col[i*3+c]*this.area[i]/cellArea;this.L1=L1;this.wpos=new Float32Array(n*3);this.stamens(rng,nv(this.rowMat(sa)),cellArea)}
rowMat(v){const f=this.frame;return[f[0]*v[0]+f[1]*v[1]+f[2]*v[2],f[3]*v[0]+f[4]*v[1]+f[5]*v[2],f[6]*v[0]+f[7]*v[1]+f[8]*v[2]]}
stamens(rng,up,cellArea){const side=nv(cr(up,[0,0,1])),ahead=cr(up,side),lp=[],lc=[],ap=[],an=[],ak=[];
for(let k=0;k<7;k++){const pis=k==6,ang=TAU*(k+.5)/6+uni(rng,-.15,.15),out=[0,1,2].map(i=>Math.cos(ang)*side[i]+Math.sin(ang)*ahead[i]),reach=pis?PREACH:FREACH*uni(rng,.92,1.05),spr=pis?.1:FSPREAD*uni(rng,.85,1.1);
const P=[up.map(v=>v*.05),up.map((v,i)=>v*reach*.4+out[i]*.17*spr),up.map((v,i)=>v*reach*.8+out[i]*.38*spr),up.map((v,i)=>v*reach+out[i]*spr)],path=bez(P,48),rad=path.map((_,i)=>pis?.016+.006*i/47:.012-.004*i/47),T=tube(path,rad,10),colr=pis?PISC:FILC;
T.pos.forEach((p,i)=>{lp.push(p);const f=FILL*T.area[i]*this.size**2/cellArea;lc.push([colr[0]*f,colr[1]*f,colr[2]*f])});
for(let i=4;i<48;i++){ap.push(path[i]);an.push([0,0,0]);ak.push(pis?PIS_M:FIL_M)}
if(pis){for(let i=0;i<700;i++){const b=nv([nrm(rng,0,1),nrm(rng,0,1),nrm(rng,0,1)]),lo=1+.22*Math.cos(3*Math.atan2(b[2],b[0]));ap.push([path[47][0]+b[0]*.04*lo,path[47][1]+b[1]*.026*lo,path[47][2]+b[2]*.04*lo]);an.push(b);ak.push(STIG_M)}}
else{const tg=nv([0,1,2].map(i=>path[47][i]-path[42][i])),bar=Array.from({length:18},(_,i)=>{const a=-1+2*i/17;return[0,1,2].map(c=>path[47][c]+.5*ALEN*a*tg[c]+.015*a*a*out[c])}),
rr=bar.map((_,i)=>{const a=-1+2*i/17;return ARAD*Math.sqrt(clamp(1.15-a*a,0,1))}),B=tube(bar,rr,12);B.pos.forEach((p,i)=>{ap.push(p);an.push(B.nr[i]);ak.push(ANT_M)})}}
this.lp=Float32Array.from(lp.flat());this.lc=Float32Array.from(lc.flat());this.ap=Float32Array.from(ap.flat());this.an=Float32Array.from(an.flat());this.ak=Uint8Array.from(ak)}
local(b,out){const th=[0,1].map(k=>this.openT[k].map((o,s)=>(this.closedT[s]+(o-this.closedT[s])*b)*Math.PI/180)),sn=new Float32Array(482),cs=new Float32Array(482),r=new Float32Array(482),h=new Float32Array(482);
for(let k=0;k<2;k++){let ar=0,ah=0;for(let s=0;s<=240;s++){const t=th[k][s];sn[k*241+s]=Math.sin(t);cs[k*241+s]=Math.cos(t);ar+=Math.sin(t)/240;ah+=Math.cos(t)/240;r[k*241+s]=.05+ar;h[k*241+s]=ah}}
const ac=.55+.45*b,sz=this.size;for(let i=0;i<this.N;i++){const q=this.key[i],rad=r[q]-this.lift[i]*cs[q],ht=h[q]+this.lift[i]*sn[q],a=this.across[i]*ac;out[i*3]=(rad*this.cph[i]-a*this.sph[i])*sz;out[i*3+1]=ht*sz;out[i*3+2]=(rad*this.sph[i]+a*this.cph[i])*sz}}
state(sec,ph){const[t0,t1]=this.times,span=t1-t0;return[(sec-t0)/span*1.25,sst(t0+.25*span,t1,sec)*(1-.5*BREATH*(1-Math.cos(ph+this.offset))),1+GLOWB*Math.sin(ph+this.offset)]}
placement(ph,turn,piv){const nod=rot(this.nodAxis,NOD*Math.PI/180*Math.sin(ph+2*this.offset)),M=mm(mm(this.frame,tr(nod)),tr(turn)),c=this.center,d=[c[0]-piv[0],c[1]-piv[1],c[2]-piv[2]];
return[M,[0,1,2].map(i=>turn[i*3]*d[0]+turn[i*3+1]*d[1]+turn[i*3+2]*d[2]+piv[i])]}}
class Bud{constructor(rng,detail,cellArea){this.base=world(...BUD_BASE);const fr=frameOf(BUD_AXIS,0);this.offset=uni(rng,0,TAU);this.nodAxis=[Math.cos(this.offset),0,Math.sin(this.offset)];
const S=Math.round(130*detail),A=Math.round(110*detail),g=[],pos=[],col=[];for(let i=0;i<S;i++){const s=i/(S-1),row=[];for(let j=0;j<A;j++){const a=TAU*j/A,tw=a+BUD_TWIST*Math.PI/180*s,lo=1+.08*Math.cos(3*tw),r=BUD_RAD*Math.max(Math.max(Math.sin(Math.PI*s**1.6),0)**.7*lo,.14*(1-s)),
x=r*Math.cos(a),y=s*BUD_LEN,z=r*Math.sin(a),p=[x*fr[0]+y*fr[3]+z*fr[6],x*fr[1]+y*fr[4]+z*fr[7],x*fr[2]+y*fr[5]+z*fr[8]];row.push(p);pos.push(...p);
const seam=Math.exp(-(1+Math.cos(3*tw))/.05);let c=mixc(BDEEP,BPINK,sst(.25,.85,s));c=mixc(c,RIM,Math.max(seam,sst(.88,1,s)));c=mixc(c,STEMC,sst(.14,.03,s));const l=BLIGHT*(1+SEAM*seam+.8*sst(.86,1,s));col.push(c[0]*l,c[1]*l,c[2]*l)}g.push(row)}
this.pos=Float32Array.from(pos);this.sv=Float32Array.from(g.flatMap((_,i)=>Array(A).fill(i/(S-1))));const area=sheet(g);this.paint=Float32Array.from(col.map((v,i)=>v*area[Math.floor(i/3)]/cellArea));this.area=area;this.wp=new Float32Array(pos.length)}}
class Green{constructor(rng,d,cellArea){const P=[],C=[],A=[],U=[],ST=[],LN=[],add=(pos,col,area,u,s,l)=>{for(let i=0;i<pos.length;i++){P.push(pos[i][0],pos[i][1],pos[i][2]);const k=area[i]/cellArea,c=Array.isArray(col[0])?col[i]:col;C.push(c[0]*k,c[1]*k,c[2]*k);U.push(u[i]);ST.push(s);LN.push(l)}};
for(const[pts,rad]of STEMS){const ar=Math.max(10,Math.round(22*d)),path=bez(pts.map(p=>world(p[0],p[1],STEM_DEPTH)),Math.round(220*d)),T=tube(path,rad,ar),u=T.pos.map((_,i)=>1-Math.floor(i/ar)/(path.length-1));add(T.pos,STEMC.map(v=>v*STEML),T.area,u,STEM_TIMES[0],STEM_TIMES[1]-STEM_TIMES[0])}
for(const[pts,width,twist,depth]of LEAVES){const n=Math.round(140*d),m=Math.max(8,Math.round(16*d)),path=bez(pts.map(p=>world(p[0],p[1],depth)),n),tg=grad(path).map(nv),g=[],pos=[],col=[],u=[];
for(let i=0;i<n;i++){const s=i/(n-1),s0=nv(cr(tg[i],[0,0,1])),n0=cr(tg[i],s0),t=twist*Math.PI/180*s,side=s0.map((v,k)=>Math.cos(t)*v+Math.sin(t)*n0[k]),nm=n0.map((v,k)=>Math.cos(t)*v-Math.sin(t)*s0[k]),half=width*Math.max(Math.sin(Math.PI*s**.8),0)**.7,row=[];
for(let j=0;j<m;j++){const v=-1+2*j/(m-1),a=v*half,p=[0,1,2].map(k=>path[i][k]+a*side[k]+LEAF_FOLD*Math.abs(a)*nm[k]);row.push(p);pos.push(p);const rim=sst(.7,1,Math.abs(v)),mid=Math.exp(-((v/.12)**2)),c=mixc(LEAFC,LEAFR,rim),l=LEAFL*(1+1.6*rim+.6*mid);col.push([c[0]*l,c[1]*l,c[2]*l]);u.push(s)}g.push(row)}
add(pos,col,sheet(g),u,LEAF_TIMES[0],LEAF_TIMES[1]-LEAF_TIMES[0])}
for(let f=0;f<FIBERS;f++){const n=Math.round(260*d),tg0=FTARG[f%FTARG.length],tg=[tg0[0]+nrm(rng,0,.035),tg0[1]+nrm(rng,0,.035)],root=[FROOT[0]+nrm(rng,0,.018),FROOT[1]],lift=[nrm(rng,0,.05),-uni(rng,.25,.5)],bend=[nrm(rng,0,.1),uni(rng,.08,.3)],dep=uni(rng,-.06,.06);
let path=bez([world(root[0],root[1],dep),world(root[0]+lift[0],root[1]+lift[1],dep),world(tg[0]+bend[0],tg[1]+bend[1],dep),world(tg[0],tg[1],dep)],n);const t=grad(path).map(nv),amp=uni(rng,.008,.035),fq=uni(rng,1,2.6),ph=uni(rng,0,TAU);
path=path.map((p,i)=>{const u=i/(n-1),w=amp*Math.sin(TAU*fq*u+ph)*Math.sin(Math.PI*u);return[p[0]-t[i][1]*w,p[1]+t[i][0]*w,p[2]]});const sg=grad(path).map(v=>Math.hypot(...v)),st=FLIGHT*uni(rng,.15,1)**1.6;
let r=rng(),ci=0,acc=FCH[0];while(r>acc&&ci<3)acc+=FCH[++ci];const c=FCOL[ci],s0=uni(rng,...FIBER_TIMES[0]),ln=uni(rng,...FIBER_TIMES[1]);
add(path,path.map((_,i)=>{const u=i/(n-1),k=st*sst(1,.75,u)*sst(0,.1,u);return[c[0]*k,c[1]*k,c[2]*k]}),sg.map(v=>v*FWIDTH),path.map((_,i)=>i/(n-1)),s0,ln)}
this.pos=Float32Array.from(P);this.paint=Float32Array.from(C);this.u=Float32Array.from(U);this.st=Float32Array.from(ST);this.len=Float32Array.from(LN);this.n=U.length;this.wp=new Float32Array(P.length)}}
class Smoke{constructor(x,y,aura){const n=x.length;this.n=n;const F=()=>new Float32Array(n);this.n0=F();this.n1=F();this.q1=F();this.q2=F();this.r0=F();this.r1=F();this.strength=F();this.delay=F();this.col=new Float32Array(n*3);this.crest=new Float32Array(n*3);
const cop=SCOP.map(v=>v/255),rose=SROSE.map(v=>v/255),cre=SCREST.map(v=>v/255);
for(let i=0;i<n;i++){const X=x[i],Y=y[i],w1=fbm(X*1.6,Y*1.6,4,21),w2=fbm(X*1.6+5.2,Y*1.6+1.3,4,23);this.n0[i]=fbm(X*1.8+1.4*w1,Y*.7+1.2*w2,5,25);this.n1[i]=fbm(X*2.4+1.6*w2,Y*.55-.8*w1,4,29);
this.q1[i]=fbm(X*2,Y*2,3,31)-.5;this.q2[i]=fbm(X*2+3.3,Y*2,3,37)-.5;this.r0[i]=fbm(X*3+2*w2,Y*2.4,3,45);this.r1[i]=fbm(X*3.6,Y*3+2*w1,3,47);
const dens=sst(SCOVER[0],SCOVER[1],fbm(X*1.1+.6*w1,Y*.8,4,41)),env=SAURA*aura[i]**.8*sst(1.95,1.4,Y)+STOP*sst(.5,0,Y);this.strength[i]=SMOKE_LIGHT*dens*env;
const c=mixc(cop,rose,sst(.35,.65,fbm(X*2+9,Y*2,3,43)));this.col.set(c,i*3);this.crest.set([0,1,2].map(k=>cre[k]-c[k]),i*3);this.delay[i]=SMOKE_TIMES[1]*clamp((HALF*2-Y)/(HALF*2),0,1)}}
light(sec,ph,out){const c=Math.cos(ph),s=Math.sin(ph),early=sec<SMOKE_TIMES[0]+SMOKE_TIMES[1]+SMOKE_TIMES[2];
for(let i=0;i<this.n;i++){const a=TAU*SLINES[0]*this.n0[i]+1.2*(this.q1[i]*c+this.q2[i]*s)-ph,b=TAU*SLINES[1]*this.n1[i]+.8*(this.q2[i]*c-this.q1[i]*s)-2*ph,
ga=sst(.25,.95,.5+.5*Math.cos(TAU*2*this.r0[i]+ph)),gb=sst(.25,.95,.5+.5*Math.cos(TAU*2*this.r1[i]-ph)),wave=.5+.5*Math.cos(a),veil=(.5+.5*ga)*sst(.5,.95,wave),edge=(.3+.7*ga)*Math.exp(-(((wave-.55)/.07)**2)),
tb=.5+.5*Math.cos(b),t2=tb*tb,t4=t2*t2,wisp=(.2+.8*veil)*gb*t4*t4*t2;let st=this.strength[i]*(SVEIL*veil+SEDGE*edge+SWISP*wisp+SHAZE);const w=edge+wisp;if(early)st*=sst(0,SMOKE_TIMES[2],sec-SMOKE_TIMES[0]-this.delay[i]);
const k=Math.min(.8*w,.6);for(let q=0;q<3;q++)out[q][i]=(this.col[i*3+q]+this.crest[i*3+q]*k)*st}}}
// ---- scene ----
class Scene{constructor(W,H,cw,ch,P){this.cols=Math.ceil(W/cw);this.rows=Math.ceil(H/ch);this.count=this.cols*this.rows;this.u0=cw/P;this.u1=ch/P;this.ox=W/P/2;this.yTop=H/P-HALF;this.cellArea=this.u0*this.u1*VW*VW;const rng=mk(SEED),detail=clamp(Math.sqrt(DETAIL_CELL/this.cellArea),.45,1.5);
this.lilies=LILIES.map(s=>new Lily(s,rng,detail,this.cellArea));this.bud=new Bud(rng,detail,this.cellArea);this.green=new Green(rng,detail,this.cellArea);this.pivot=world(...FROOT);
const N=this.count,x=new Float32Array(N),y=new Float32Array(N);for(let r=0;r<this.rows;r++)for(let c=0;c<this.cols;c++){x[r*this.cols+c]=(c+.5)*this.u0-this.ox+.5;y[r*this.cols+c]=(r+.5)*this.u1+HALF-this.yTop}
this.smoke=new Smoke(x,y,this.aura());this.lr=new Float32Array(N);this.lg=new Float32Array(N);this.lb=new Float32Array(N);this.gp=[0,1,2,3].map(()=>new Float32Array(N));this.sm=[new Float32Array(N),new Float32Array(N),new Float32Array(N)];
const nl=this.lilies.length,picks=Array.from({length:SPARKLES},()=>this.lilies.map(l=>Math.floor(rng()*l.N)));this.sparkles=this.lilies.map((_,i)=>{const ch=[];for(let k=0;k<SPARKLES;k++)if(rng()<.5+.5*(i==0))ch.push(k);return[ch,picks.map(p=>p[i])]});
this.sRate=Array.from({length:SPARKLES},()=>1+Math.floor(rng()*3));this.sOff=Array.from({length:SPARKLES},()=>uni(rng,0,TAU));this.sStart=Array.from({length:SPARKLES},()=>uni(rng,...SPARKLE_TIMES));
const dust=mk(SEED+7),home=[...this.lilies.map(l=>l.center),this.bud.base];this.gPos=Array.from({length:GLITTER},()=>{const h=home[Math.floor(dust()*home.length)];return[h[0]+nrm(dust,0,GSPREAD),h[1]+nrm(dust,0,GSPREAD)*1.2,h[2]+nrm(dust,0,GSPREAD)*.3]});
this.gRate=Array.from({length:GLITTER},()=>1+Math.floor(dust()*3));this.gOff=Array.from({length:GLITTER},()=>uni(dust,0,TAU));this.gStart=Array.from({length:GLITTER},()=>uni(dust,...SPARKLE_TIMES))}
cell(x,y){const c=Math.floor((this.ox+x/VW)/this.u0),r=Math.floor((this.yTop-y/VW)/this.u1);return(c<0||c>=this.cols||r<0||r>=this.rows)?-1:r*this.cols+c}
aura(){const N=this.count,light=new Float32Array(N);for(const l of this.lilies){const p=new Float32Array(l.N*3);l.local(1,p);const f=l.frame;for(let i=0;i<l.N;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],c=this.cell(x*f[0]+y*f[3]+z*f[6]+l.center[0],x*f[1]+y*f[4]+z*f[7]+l.center[1]);if(c>=0)light[c]+=l.area[i]}}
const b=this.bud;for(let i=0;i<b.area.length;i++){const c=this.cell(b.pos[i*3]+b.base[0],b.pos[i*3+1]+b.base[1]);if(c>=0)light[c]+=b.area[i]}
const a=softGlow(light,this.rows,this.cols,1,Math.max(2,Math.round(SREACH/this.u0))),srt=Float32Array.from(a).sort(),p=srt[Math.min(srt.length-1,Math.floor(.995*(srt.length-1)))]||1;return a.map(v=>Math.sqrt(clamp(v/p,0,1)))}
splat(x,y,r,g,b,grp){const c=this.cell(x,y);if(c<0)return;this.lr[c]+=r;this.lg[c]+=g;this.lb[c]+=b;this.gp[grp][c]+=r*LUMA[0]+g*LUMA[1]+b*LUMA[2]}
render(sec){const ph=TAU*(sec-INTRO)/LOOP,turn=mm(rot([0,0,1],ROLL*Math.PI/180*Math.sin(ph+.9)),rot([0,1,0],SWAY*Math.PI/180*Math.sin(ph))),N=this.count,cols=this.cols;
this.smoke.light(sec,ph,this.sm);this.lr.set(this.sm[0]);this.lg.set(this.sm[1]);this.lb.set(this.sm[2]);this.gp.forEach(a=>a.fill(0));for(let i=0;i<N;i++)this.gp[0][i]=this.sm[0][i]*LUMA[0]+this.sm[1][i]*LUMA[1]+this.sm[2][i]*LUMA[2];
// greenery
const g=this.green,pv=this.pivot,intro=sec<INTRO;for(let i=0;i<g.n;i++){const x=g.pos[i*3]-pv[0],y=g.pos[i*3+1]-pv[1],z=g.pos[i*3+2]-pv[2];let k=1;
if(intro){const f=(sec-g.st[i])/g.len[i]*1.15;k=sst(g.u[i],g.u[i]+.08,f)+2*FILL_HEAD*Math.exp(-(((f-g.u[i]-.05)/.04)**2))}
this.splat(turn[0]*x+turn[1]*y+turn[2]*z+pv[0],turn[3]*x+turn[4]*y+turn[5]*z+pv[1],g.paint[i*3]*k,g.paint[i*3+1]*k,g.paint[i*3+2]*k,GREEN_M)}
// bud
{const[t0,t1]=BUD_TIMES,fill=(sec-t0)/(t1-t0)*1.2;if(fill>0){const b=this.bud,nod=rot(b.nodAxis,NOD*Math.PI/180*Math.sin(ph+b.offset)),M=mm(tr(nod),tr(turn)),d=[b.base[0]-pv[0],b.base[1]-pv[1],b.base[2]-pv[2]],o=[0,1,2].map(i=>turn[i*3]*d[0]+turn[i*3+1]*d[1]+turn[i*3+2]*d[2]+pv[i]),li=1+GLOWB*Math.sin(ph+b.offset);
for(let i=0;i<b.area.length;i++){const x=b.pos[i*3],y=b.pos[i*3+1],z=b.pos[i*3+2];let k=li;if(fill<1.5)k*=sst(b.sv[i],b.sv[i]+.12,fill)+FILL_HEAD*Math.exp(-(((fill-b.sv[i]-.06)/.06)**2));
this.splat(x*M[0]+y*M[3]+z*M[6]+o[0],x*M[1]+y*M[4]+z*M[7]+o[1],b.paint[i*3]*k,b.paint[i*3+1]*k,b.paint[i*3+2]*k,PETAL_M)}}}
// lilies
const opaque=[],sparks=[];let bsum=0,gsum=0;this.lilies.forEach((l,li)=>{const[fill,bloom,glow]=l.state(sec,ph);bsum+=bloom;gsum+=glow*Math.min(1,Math.max(fill,0));if(fill<=0){sparks.push(null);return}
const[M,o]=l.placement(ph,turn,pv);l.local(bloom,l.wpos);const P=l.wpos,base=glow*0;
for(let i=0;i<l.N;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2],wx=x*M[0]+y*M[3]+z*M[6]+o[0],wy=x*M[1]+y*M[4]+z*M[7]+o[1],wz=x*M[2]+y*M[5]+z*M[8]+o[2];P[i*3]=wx;P[i*3+1]=wy;P[i*3+2]=wz;
let k=glow*(.3+.7*bloom*bloom)*(1+CAUSTIC*(.5+.5*Math.cos(TAU*4*l.shim[i]-ph))**CSHARP);if(fill<1.6)k*=sst(l.s[i],l.s[i]+.15,fill)+FILL_HEAD*Math.exp(-(((fill-l.s[i]-.08)/.07)**2));
this.splat(wx,wy,l.paint[i*3]*k,l.paint[i*3+1]*k,l.paint[i*3+2]*k,PETAL_M)}
const sc=.35+.65*bloom,scale=sc*l.size/l.size*1,fk=Math.min(1,Math.max(fill-.2,0))*glow;for(let i=0;i<l.lp.length/3;i++){const x=l.lp[i*3]*sc*l.size/l.size*(1),y=l.lp[i*3+1]*sc,z=l.lp[i*3+2]*sc;
this.splat(x*M[0]+y*M[3]+z*M[6]+o[0],x*M[1]+y*M[4]+z*M[7]+o[1],l.lc[i*3]*fk,l.lc[i*3+1]*fk,l.lc[i*3+2]*fk,FIL_M)}
if(bloom>.55)opaque.push(this.anthers(l,sc,M,o,sst(.55,.9,bloom)));sparks.push([P,li])});
// flush
const rows=this.rows,gridA=new Float32Array(N*3);for(let i=0;i<N;i++){gridA[i*3]=this.lr[i];gridA[i*3+1]=this.lg[i];gridA[i*3+2]=this.lb[i];this.gp[0][i]+=0}
let soft=boxBlur(boxBlur(gridA,rows,cols,3,1,1),rows,cols,3,1,0);const col=new Float32Array(N*3),kind=new Uint8Array(N);
for(let i=0;i<N;i++){let r=gridA[i*3]+SMOOTH*(soft[i*3]-gridA[i*3]),gg=gridA[i*3+1]+SMOOTH*(soft[i*3+1]-gridA[i*3+1]),b=gridA[i*3+2]+SMOOTH*(soft[i*3+2]-gridA[i*3+2]);
const lu=r*LUMA[0]+gg*LUMA[1]+b*LUMA[2],sh=255*(1-Math.exp(-lu*(EXPO/255))),f=sh/Math.max(lu,1e-3),w=.85*sst(WHITEPT[0],WHITEPT[1],lu);
col[i*3]=clamp(r*f+(sh-r*f)*w,0,255);col[i*3+1]=clamp(gg*f+(sh-gg*f)*w,0,255);col[i*3+2]=clamp(b*f+(sh-b*f)*w,0,255);
let best=0;for(let q=1;q<4;q++)if(this.gp[q][i]>this.gp[best][i])best=q;kind[i]=best}
const L=(i)=>col[i*3]*LUMA[0]+col[i*3+1]*LUMA[1]+col[i*3+2]*LUMA[2];
for(const op of opaque)for(const[cell,sh,part,alpha]of op){const under=L(cell),sl=sh[0]*LUMA[0]+sh[1]*LUMA[1]+sh[2]*LUMA[2],lift=clamp(ALIFT*under/Math.max(sl,1),1,2.2),m=part==ANT_M?lift:1;
for(let q=0;q<3;q++)col[cell*3+q]+=alpha*(Math.min(sh[q]*m,255)-col[cell*3+q]);if(alpha>.35)kind[cell]=part}
sparks.forEach(s=>{if(!s)return;const[P,li]=s,[ch,idx]=this.sparkles[li];for(const c of ch){const p=idx[c]*3,tw=sst(.6,1,.5+.5*Math.sin(this.sRate[c]*ph+this.sOff[c]))*sst(this.sStart[c],this.sStart[c]+.3,sec);this.star(col,kind,P[p],P[p+1],tw)}});
this.gPos.forEach((p,i)=>{const tw=sst(.55,1,.5+.5*Math.sin(this.gRate[i]*ph+this.gOff[i]))*sst(this.gStart[i],this.gStart[i]+.3,sec);this.star(col,kind,p[0]+.012*Math.sin(ph+this.gOff[i]),p[1]+.012*Math.cos(ph+2*this.gOff[i]),tw)});
const emit=new Float32Array(N*3);for(let i=0;i<N;i++){const lu=L(i)/255,k=KGLOW[kind[i]];for(let q=0;q<3;q++)emit[i*3+q]=(col[i*3+q]+(NEONC[q]*lu-col[i*3+q])*NEON)*k}
return{col,kind,emit,bloom:bsum/2,glow:gsum/2}}
anthers(l,sc,M,o,fade){const n=l.ak.length,best=new Map(),cnt=new Map(),[dark,bright]=l.ac;
for(let i=0;i<n;i++){const x=l.ap[i*3]*sc,y=l.ap[i*3+1]*sc,z=l.ap[i*3+2]*sc,wx=x*M[0]+y*M[3]+z*M[6]+o[0],wy=x*M[1]+y*M[4]+z*M[7]+o[1],wz=x*M[2]+y*M[5]+z*M[8]+o[2],c=this.cell(wx,wy);if(c<0)continue;cnt.set(c,(cnt.get(c)||0)+1);const b=best.get(c);if(!b||wz>=b[0])best.set(c,[wz,i])}
const cs=[...cnt.values()].sort((a,b)=>a-b),p70=cs[Math.floor(.7*(cs.length-1))]||1,out=[];
for(const[c,[,i]]of best){const nx=l.an[i*3],ny=l.an[i*3+1],nz=l.an[i*3+2],a0=nx*M[0]+ny*M[3]+nz*M[6],a1=nx*M[1]+ny*M[4]+nz*M[7],a2=nx*M[2]+ny*M[5]+nz*M[8],sh=.25+.75*clamp(a0*LD[0]+a1*LD[1]+a2*LD[2],0,1),part=l.ak[i];
const color=part==STIG_M?STIGC.map(v=>v*(.55+.45*sh)):part==FIL_M?FILC:part==PIS_M?PISC:mixc(dark,bright,sh),cover=clamp(cnt.get(c)/Math.max(1,p70),.3,1);out.push([c,color,part,fade*((part==ANT_M||part==STIG_M)?ABLEND*cover:1)])}return out}
star(col,kind,x,y,tw){if(tw<=.05)return;const c=this.cell(x,y);if(c<0)return;const cx=c%this.cols,cy=Math.floor(c/this.cols),arms=[[0,0,1]];for(const r of[1,2])for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])arms.push([dx*r,dy*r,SARM**r]);
for(const[dx,dy,w]of arms){const X=cx+dx,Y=cy+dy;if(X<0||X>=this.cols||Y<0||Y>=this.rows)continue;const t=Y*this.cols+X,s=[SPARKC[0]*w*tw,SPARKC[1]*w*tw,SPARKC[2]*w*tw];if(s[0]*LUMA[0]+s[1]*LUMA[1]+s[2]*LUMA[2]>col[t*3]*LUMA[0]+col[t*3+1]*LUMA[1]+col[t*3+2]*LUMA[2]){for(let q=0;q<3;q++)col[t*3+q]=Math.max(col[t*3+q],s[q]);kind[t]=SPARK_M}}}}
// ---- painter ----
const cv=document.getElementById("screen"),ctx=cv.getContext("2d"),gcv=document.createElement("canvas"),mcv=document.createElement("canvas");let painter,t0=performance.now()/1000,paused=false,pausedAt=0,secOffset=0;
class Painter{constructor(w,h){const P=Math.min(w,h*WIDTH/HEIGHT);this.P=P;this.k=P/WIDTH;this.w=w;this.h=h;cv.width=w;cv.height=h;const mc=document.createElement("canvas").getContext("2d");let size=Math.max(MINCHAR,Math.round(CHAR*this.k));
for(;;){mc.font=`bold ${size}px ${FONT}`;this.cw=Math.max(1,Math.round(mc.measureText("0").width));this.ch=Math.max(1,Math.round(size*LINEH));if(Math.ceil(w/this.cw)*Math.ceil(h/this.ch)<=60000)break;size++}
this.size=size;this.scene=new Scene(w,h,this.cw,this.ch,P);const S=this.scene;this.gw=S.cols*this.cw;this.gh=S.rows*this.ch;
mcv.width=this.gw;mcv.height=this.gh;gcv.width=S.cols;gcv.height=S.rows;this.mctx=mcv.getContext("2d");this.gctx=gcv.getContext("2d");this.img=this.mctx.createImageData(this.gw,this.gh);this.u32=new Uint32Array(this.img.data.buffer);this.gimg=this.gctx.createImageData(S.cols,S.rows);
const chars=[...new Set(" "+RAMPS.join(""))].sort();this.chars=chars;const gc=document.createElement("canvas");gc.width=this.cw;gc.height=this.ch;const g=gc.getContext("2d",{willReadFrequently:true});
this.atlas=chars.map(c=>{g.clearRect(0,0,this.cw,this.ch);g.fillStyle="#fff";g.font=`bold ${size}px ${FONT}`;g.textBaseline="middle";g.fillText(c,0,this.ch/2);const d=g.getImageData(0,0,this.cw,this.ch).data,m=new Float32Array(this.cw*this.ch);
if(c!=" ")for(let i=0;i<m.length;i++)m[i]=CELLFILL+(1-CELLFILL)*d[i*4+3]/255;return m});this.ramp=RAMPS.map(r=>[...r].map(c=>chars.indexOf(c)));this.blank=chars.indexOf(" ")}
draw(sec){const S=this.scene,{col,kind,emit,bloom,glow}=S.render(sec),cols=S.cols,rows=S.rows,N=S.count,cw=this.cw,ch=this.ch,u=this.u32;u.fill(0xFF000000);let letters=0;
for(let i=0;i<N;i++){const r=clamp(col[i*3]*BRIGHT,0,255),g=clamp(col[i*3+1]*BRIGHT,0,255),b=clamp(col[i*3+2]*BRIGHT,0,255),lu=r*LUMA[0]+g*LUMA[1]+b*LUMA[2];if(lu<7)continue;
const rp=this.ramp[kind[i]],idx=rp[Math.floor(clamp(lu/255,0,.999)*rp.length)];if(idx==this.blank)continue;letters++;const m=this.atlas[idx],cx=(i%cols)*cw,cy=Math.floor(i/cols)*ch;
for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const mv=m[y*cw+x];u[(cy+y)*this.gw+cx+x]=0xFF000000|((b*mv)<<16)|((g*mv)<<8)|(r*mv)}}
this.mctx.putImageData(this.img,0,0);
const gl=this.glow(emit,rows,cols),gd=this.gimg.data;for(let i=0;i<N;i++){gd[i*4]=gl[i*3];gd[i*4+1]=gl[i*3+1];gd[i*4+2]=gl[i*3+2];gd[i*4+3]=255}this.gctx.putImageData(this.gimg,0,0);
ctx.globalCompositeOperation="source-over";ctx.fillStyle=`rgb(${BG})`;ctx.fillRect(0,0,this.w,this.h);ctx.imageSmoothingEnabled=true;ctx.drawImage(gcv,0,0,this.gw,this.gh);ctx.globalCompositeOperation="lighten";ctx.imageSmoothingEnabled=false;ctx.drawImage(mcv,0,0);ctx.globalCompositeOperation="source-over";this.hud(bloom,Math.min(glow,1),letters)}
glow(emit,rows,cols){const r2=rows>>1<<1,c2=cols>>1<<1,hr=r2/2,hc=c2/2,half=new Float32Array(hr*hc*3);for(let y=0;y<hr;y++)for(let x=0;x<hc;x++)for(let q=0;q<3;q++){let s=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)s+=emit[((2*y+a)*cols+2*x+b)*3+q];half[(y*hc+x)*3+q]=s/4}
const w1=softGlow(half,hr,hc,3,Math.max(1,GLOWR[1]>>1)),w2=softGlow(half,hr,hc,3,Math.max(1,GLOWR[2]>>1)),l0=softGlow(Float32Array.from(emit),rows,cols,3,GLOWR[0]),out=new Float32Array(rows*cols*3);
for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)for(let q=0;q<3;q++){let v=BG[q]+GLOWG[0]*l0[(y*cols+x)*3+q];if(y<r2&&x<c2){const h=((y>>1)*hc+(x>>1))*3+q;v+=GLOWG[1]*w1[h]+GLOWG[2]*w2[h]}out[(y*cols+x)*3+q]=clamp(v,0,255)}return out}
hud(bloom,glow,letters){const ox=Math.max(0,(this.w-this.P)/2),s=Math.max(11,Math.round(HUDS*this.k)),m=Math.round(HUDM*this.k),line=Math.round(s*1.25*1.15),lines=[[USER,HUDC],[`bloom ${String(Math.round(bloom*100)).padStart(3)}%   glow ${String(Math.round(glow*100)).padStart(3)}%`,HUDD],[`letters ${letters.toLocaleString("en-US")}`,HUDD]],top=this.h-m-line*lines.length,sh=Math.max(1,Math.round(2*this.k));
ctx.font=`${s}px ${FONT}`;ctx.textBaseline="top";lines.forEach(([t,c],i)=>{ctx.fillStyle=`rgb(${BG})`;ctx.fillText(t,ox+m+sh,top+i*line+sh);ctx.fillStyle=c;ctx.fillText(t,ox+m,top+i*line)})}}
function fit(){return[Math.max(160,innerWidth|0),Math.max(160,innerHeight|0)]}
function setup(){const[w,h]=fit();painter=new Painter(w,h)}
let acc=0,last=performance.now()/1000,seconds=0;
function loop(){requestAnimationFrame(loop);const now=performance.now()/1000;acc+=now-last;last=now;if(acc<1/FPS-.002)return;const d=Math.min(acc,.1);acc=0;if(!paused)seconds+=d;painter.draw(seconds)}
addEventListener("resize",()=>{clearTimeout(window._rz);window._rz=setTimeout(setup,150)});
addEventListener("keydown",e=>{if(e.code=="Space"){e.preventDefault();paused=!paused}else if(e.key=="r"||e.key=="R")seconds=0});
setup();loop();
