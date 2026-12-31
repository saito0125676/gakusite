// 余白にいる、手描きのだれか。線は毎秒7回かき直して、紙の上でゆれているように見せる
const K='#161514',P='#fdfcfa',TAU=6.2832,{sin,cos,abs,min,max,PI,floor,hypot,atan2}=Math;
const hs=(n,s)=>{const v=sin(n*127.1+s*311.7)*43758.5453;return(v-floor(v))*2-1},ns=(x,s)=>{const i=floor(x),f=x-i,u=f*f*(3-2*f);return hs(i,s)*(1-u)+hs(i+1,s)*u};
const mv=(a,b,k)=>a+(b-a)*k;
// なめらかな点の列
const cr=(q,cl)=>{const n=q.length,o=[];if(n<3&&!cl){const[a,b]=q,L=hypot(b[0]-a[0],b[1]-a[1]),m=max(2,L/3|0);for(let i=0;i<=m;i++)o.push([mv(a[0],b[0],i/m),mv(a[1],b[1],i/m)]);return o}
 const g=i=>cl?q[(i+n)%n]:q[max(0,min(n-1,i))];for(let i=0;i<(cl?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),m=max(2,hypot(c[0]-b[0],c[1]-b[1])/3|0);for(let k=0;k<m;k++){const t=k/m,e=t*t,f=e*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*e+(3*b[j]-a[j]-3*c[j]+d[j])*f)))}}o.push(cl?o[0].slice():g(n-1).slice());return o};
const ln=(q,cl)=>{const o=[],n=q.length;for(let i=0;i<(cl?n:n-1);i++){const a=q[i],b=q[(i+1)%n],m=max(2,hypot(b[0]-a[0],b[1]-a[1])/3|0);for(let k=0;k<m;k++)o.push([mv(a[0],b[0],k/m),mv(a[1],b[1],k/m)])}o.push(cl?o[0].slice():q[n-1].slice());return o};
const ell=(x,y,a,b=a,r=0,n=10)=>Array.from({length:n},(_,i)=>{const t=i/n*TAU,u=cos(t)*a,v=sin(t)*b;return[x+u*cos(r)-v*sin(r),y+u*sin(r)+v*cos(r)]});
export const TH={u:0,A:null,four:null};
export const Pen=(x,dark,t,q,look,solid)=>{let id=0,ws=1;const boil=floor(t*7)%3,I=dark?P:K,N=dark?K:P,D=dark&&!solid?'#b9b4ab':K,A=solid?null:TH.A,Q=TH.u===2||TH.u===6||TH.u===8?A:null;
 const wob=(s,o)=>{const a=(o.a??.9)*ws,k=++id;let L=0;return s.map((p,i)=>{if(i)L+=hypot(p[0]-s[i-1][0],p[1]-s[i-1][1])/ws;return[p[0]+(ns(L*.05,k)*a+ns(L*.07,k+50*boil+7)*a*.55),p[1]+(ns(L*.05+40,k)*a+ns(L*.07+30,k+50*boil+7)*a*.55),L]})};
 const pathOf=(s,o)=>o.lin?ln(s,o.cl):cr(s,o.cl);
 const ink=(s,o)=>{const n=s.length,m=max(2,floor(n*min(1,q*1.25)));if(q<=.02)return;const L=s[n-1][2],w=(o.w??3)*ws*.5,l=[],r=[],k=id;for(let i=0;i<m;i++){const a=s[max(0,i-1)],b=s[min(n-1,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1,e=s[i][2],tp=o.cl||o.nt?1:min(1,.45+.55*min(e,L-e)/9),g=w*(1+.34*ns(e*.035,k+3)+.12*ns(e*.3,k+boil))*tp,u=-(b[1]-a[1])/d*g,v=(b[0]-a[0])/d*g;l.push([s[i][0]+u,s[i][1]+v]);r.push([s[i][0]-u,s[i][1]-v])}
  x.fillStyle=o.c||K;x.beginPath();l.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));for(let i=r.length;i--;)x.lineTo(r[i][0],r[i][1]);x.closePath();x.fill();for(const i of[0,m-1]){x.beginPath();x.arc(s[i][0],s[i][1],hypot(l[i][0]-r[i][0],l[i][1]-r[i][1])/2,0,TAU);x.fill()}};
 const p={x,t,I,N,D,K,P,A,Q,C:TH.u&&TH.u!==3&&TH.u!==9?A:null,dark,look,
  line(s,w=3,c=I,o={}){ink(wob(pathOf(s,o),o),{...o,w,c})},
  shape(s,f=P,w=3,c=K,o={}){const g=wob(pathOf(s,{...o,cl:1}),o);if(f&&q>.45){x.fillStyle=f;x.beginPath();g.forEach((e,i)=>i?x.lineTo(e[0],e[1]):x.moveTo(e[0],e[1]));x.fill()}const e=g[g.length-1];e[0]=g[0][0];e[1]=g[0][1];if(w)ink(g,{w,c:q>.45?c:I,cl:1})},
  tube(s,w,c=I,o={}){const g=wob(pathOf(s,o),o),m=max(2,floor(g.length*min(1,q*1.25)));if(q<=.02)return;x.strokeStyle=c;x.lineWidth=w*1;x.lineCap=x.lineJoin='round';x.beginPath();for(let i=0;i<m;i++)i?x.lineTo(g[i][0],g[i][1]):x.moveTo(g[i][0],g[i][1]);x.stroke()},
  // 白い腕や胴(ふちどりつき)
  hose(s,w,o={}){const k=id;this.tube(s,w+4.6*ws,K,o);id=k;this.tube(s,w,o.f||P,o)},
  dot(a,b,r,c=K,r2=r){if(q<.6)return void id++;const g=wob(cr(ell(a,b,r,r2),1),{a:.35});x.fillStyle=c;x.beginPath();g.forEach((e,i)=>i?x.lineTo(e[0],e[1]):x.moveTo(e[0],e[1]));x.fill()},
  at(a,b,s,r,f){x.save();x.translate(a,b);x.rotate(r);x.scale(abs(s),abs(s));const w0=ws;ws=w0/abs(s)*.86;f(p);ws=w0;x.restore()},flip:1};return p};
const bend=(a,b,k)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1];return[a,[mx-dy*k,my+dx*k],b]};
// ---- 顔
const blink=t=>(t%3.7)<.16||(t%9.1>4&&t%9.1<4.13);
const eyes=(p,x,y,g,r,c,big)=>{const[u,v]=p.look,b=blink(p.t);for(const s of[-1,1]){if(b){p.line([[x+s*g-r*1.3,y],[x+s*g+r*1.3,y]],2.2,big||c);continue}if(big){p.dot(x+s*g,y,r*2.3,big);p.dot(x+s*g+u*r*1,y+v*r*1,r*1.15,c)}else p.dot(x+s*g+u*r*.9,y+v*r*.8,r,c,r*1.25)}};
const mouth=(p,x,y,w,m,c)=>{if(m==='o')p.shape(ell(x,y+1,w*.42,w*.5),c,1,c);else if(m==='open')p.shape([[x-w,y-1],[x,y],[x+w,y-1],[x+w*.55,y+w*.95],[x-w*.55,y+w*.95]],c,1,c);else if(m==='flat')p.line([[x-w*.8,y+1],[x+w*.8,y]],2.6,c);else p.line([[x-w,y-1],[x,y+w*.62],[x+w,y-1]],2.6,c)};
// ---- 道具
const win=(p,x,y,w,h)=>{p.shape([[x-w/2,y-h],[x+w/2,y-h],[x+w/2,y],[x-w/2,y]],P,3,K,{lin:1});p.line([[x-w/2+2,y-h+8],[x+w/2-2,y-h+8]],2,K);for(let i=0;i<3;i++)p.dot(x-w/2+6+i*5,y-h+4.2,1.3);p.shape([[x-w/2+6,y-h+13],[x-4,y-h+13],[x-4,y-6],[x-w/2+6,y-6]],p.Q||K,1,p.Q||K,{lin:1});p.line([[x+3,y-h+16],[x+w/2-6,y-h+16]],2.6,K);p.line([[x+3,y-h+22],[x+w/2-11,y-h+22]],2.6,K)};
const pencil=(p,x,y,r,l=34)=>p.at(x,y,1,r,()=>{p.shape([[-l*.35,-4],[l*.65,-4],[l*.65,4],[-l*.35,4]],p.Q||P,2.6,K,{lin:1});p.shape([[l*.65,-4],[l*.65+10,0],[l*.65,4]],P,2.4,K,{lin:1});p.dot(l*.65+8.5,0,2,p.dark?P:K);p.shape([[-l*.35-6,-4],[-l*.35,-4],[-l*.35,4],[-l*.35-6,4]],K,1,K,{lin:1})});
const plant=(p,x,g)=>{p.line([[x,0],[x+1,-12*g],[x-1,-25*g]],3);for(const[s,h]of[[1,-12],[-1,-18],[1,-25]])p.shape([[x,h*g],[x+s*8,h*g-8],[x+s*15,h*g-7],[x+s*8,h*g]],p.Q||p.I,p.Q?2.2:1,p.Q?K:p.I)};
const can=(p,x,y,r)=>p.at(x,y,1,r,()=>{p.line([[12,-4],[22,-13],[25,-15]],4);p.line([[-9,-8],[-17,-2],[-9,6]],2.8);p.shape([[-10,-9],[10,-9],[12,10],[-12,10]],p.Q||P,3,K,{lin:1});p.shape([[22,-19],[29,-13],[26,-10],[20,-16]],P,2,K,{lin:1})});
const mega=(p,x,y,t)=>{p.at(x,y,1,-.12,()=>{p.shape([[-4,-5],[20,-15],[20,15],[-4,5]],p.Q||P,3,K,{lin:1});p.shape(ell(20,0,4.5,15.5),P,3,K);p.line([[2,6],[4,15],[9,14],[8,7]],2.6)});const k=floor(t*3.5)%3;for(let i=0;i<3;i++)if(i<=k)p.line([[x+31+i*8,y-13-i*5],[x+36+i*9,y-3],[x+31+i*8,y+8+i*5]],3)};
const letter=(p,x,y,r=0)=>p.at(x,y,1,r,()=>{p.shape([[-16,-11],[16,-11],[16,11],[-16,11]],P,3,K,{lin:1});p.line([[-15,-10],[0,3],[15,-10]],2.6,K,{lin:1})});
const sheet=(p,x,y,r=0)=>p.at(x,y,1,r,()=>{p.shape([[-15,-21],[15,-21],[15,21],[-15,21]],P,3,K,{lin:1});p.line([[-6,-15],[0,-8],[6,-15]],2.6,K,{lin:1});p.line([[0,-8],[0,1]],2.6,K);p.line([[-5,-6],[5,-6]],2.2,K);p.line([[-5,-2.5],[5,-2.5]],2.2,K);p.line([[-9,7],[9,7]],2.2,K);p.line([[-9,13],[1,13]],2.2,K);p.shape(ell(9,14,4),p.Q||null,2,K)});
const easel=(p,x,t)=>{p.line([[x-10,-44],[x-17,0]],3);p.line([[x+10,-44],[x+17,0]],3);p.shape([[x-20,-82],[x+20,-82],[x+20,-34],[x-20,-34]],P,3,K,{lin:1});const n=1+floor(t*1.3)%4;if(n>0)p.shape(ell(x-5,-64,8),p.Q||K,1,p.Q||K);if(n>1)p.line([[x+7,-70],[x+15,-70]],2.6,K);if(n>2)p.line([[x-14,-49],[x+14,-49]],2.6,K);if(n>3)p.line([[x-14,-42],[x+5,-42]],2.6,K)};
const laptop=(p,x,y)=>{p.shape([[x-19,y-26],[x+19,y-26],[x+17,y],[x-17,y]],P,3,K,{lin:1});p.line([[x-6,y-17],[x-11,y-13],[x-6,y-9]],2.4,K,{lin:1});p.line([[x+6,y-17],[x+11,y-13],[x+6,y-9]],2.4,K,{lin:1});p.line([[x+2*p.flip,y-19],[x-2*p.flip,y-7]],2.4,K);p.shape([[x-24,y],[x+24,y],[x+26,y+4],[x-26,y+4]],P,2.6,K,{lin:1})};
const glass=(p,x,y)=>{p.line([[x-7,y+9],[x-15,y+22]],5);p.x.save();p.x.globalAlpha=.55;p.dot(x,y,14,P);p.x.restore();p.shape(ell(x,y,14),null,4,p.I);p.line([[x-6,y-5],[x-1,y-8]],2.4,p.dark?K:K)};
const flag=(p,x,y,t)=>{p.line([[x,y+16],[x,y-38]],3.4);const w=i=>sin(t*5+i)*2.4;p.shape([[x+1,y-38],[x+14,y-38+w(1)],[x+30,y-36+w(2)],[x+30,y-18+w(2)],[x+14,y-19+w(1)],[x+1,y-19]],p.Q||P,3,K);p.line(p.flip>0?[[x+9,y-29+w(1)],[x+14,y-24+w(1)],[x+22,y-33+w(2)]]:[[x+22,y-29+w(1)],[x+17,y-24+w(1)],[x+9,y-33+w(2)]],2.8,K,{lin:1});for(let i=0;i<9;i++){const f=((t*.35+i*.37)%1),a=i*2.4;if(i!==3&&i!==4)p.line([[x-14+i*7+sin(a+t*2)*4,y-52+f*62],[x-11+i*7+sin(a+t*2)*4,y-48+f*62]],3)}};
const cup=(p,x,y,t)=>{p.line([[x+9,y-7],[x+16,y-3],[x+8,y+4]],2.8);p.shape([[x-9,y-10],[x+9,y-10],[x+7,y+8],[x-7,y+8]],p.Q||P,3,K,{lin:1});for(const s of[-3,4])p.line([[x+s,y-15],[x+s+sin(t*2+s)*3,y-21],[x+s,y-27]],2.4)};
const ques=(p,x,y)=>p.at(x,y,1,sin(p.t*1.6)*.12,()=>{p.x.scale(p.flip,1);p.line([[-9,-15],[-3,-25],[8,-22],[8,-12],[0,-4],[0,3]],5);p.dot(0,12,3.2,p.I)});
// ---- しぐさ。手の行き先と道具。0題名 1-4サービス 5-11流れ 12質問 13相談
const act=(b,t)=>{const s=sin(t*3),z=sin(t*7);switch(b){
case 0:return{L:[-37,-34],R:[45,-88+z*6],m:'smile'};
case 1:return{L:[-25,-112+s],R:[25,-112+s],m:'flat',walk:1,front:p=>win(p,0,-112+s,66,42)};
case 2:{const u=(t*.45)%1;const e=(k)=>[34+k*36,-26+sin(k*13)*9];return{L:[-36,-36],R:[47+u*36,-47+sin(u*13)*9],m:'smile',front:p=>{if(u>.05)p.line(Array.from({length:12},(_,i)=>e(i/11*u)),4);pencil(p,34+u*36+9,-26+sin(u*13)*9-14,2.13,30)}}}
case 3:return{L:[-34,-38],R:[40,-62],m:'smile',front:p=>{can(p,50,-58,.42+s*.06);plant(p,78,1+.05*s);for(let i=0;i<4;i++){const f=(t*1.4+i*.25)%1;p.line([[75+i%2*5,-54+f*24],[75+i%2*5,-50+f*24]],2.4)}}};
case 4:return{L:[-39,-62],R:[34,-54],m:'open',front:p=>mega(p,33,-60,t)};
case 5:return{L:[-37,-34],R:[42,-84+s*3],m:'open',front:p=>letter(p,47,-92+s*3,.16+s*.05)};
case 6:return{L:[-36,-40],R:[42,-54],m:'smile',front:p=>sheet(p,52,-62,.08+s*.04)};
case 7:return{L:[-35,-34],R:[38+s*3,-58+cos(t*3)*5],m:'smile',back:p=>easel(p,64,t),front:p=>pencil(p,41+s*3,-60+cos(t*3)*5,-.25,20)};
case 8:return{L:[25+z*1.5,-24],R:[45-z*1.5,-24],m:'flat',back:p=>{p.line([[28,0],[30,-20]],3);p.line([[78,0],[76,-20]],3);p.line([[20,-20],[86,-20]],4)},front:p=>laptop(p,56,-24)};
case 9:return{L:[-35,-34],R:[36+s*7,-52],m:'o',front:p=>glass(p,51+s*7,-73)};
case 10:return{L:[-42,-84+z*5],R:[43,-70],m:'open',hop:abs(sin(t*4))*9,front:p=>flag(p,45,-70,t)};
case 11:return{L:[-33,-32],R:[36,-46+s],m:'smile',front:p=>cup(p,43,-49+s,t)};
case 12:return{L:[-34,-34],R:[21,-42],m:'o',lean:.06,front:p=>ques(p,46,-94)};
default:return{L:[-46,-88+z*6],R:[46,-88-z*6],m:'open',hop:abs(sin(t*3.5))*7}}};
const legs=(p,a,h,y,w=3.4,c=p.I,ft=6)=>{for(const s of[-1,1]){const k=a.walk?sin(p.t*6+(s>0?PI:0)):0,fx=s*(h+3)+k*8,fy=-max(0,cos(p.t*6+(s>0?PI:0)))*(a.walk?5:0);p.line([[s*h,y],[s*(h+1)+k*5,y/2+fy],[fx,fy-1]],w,c);p.line([[fx-1,fy-1],[fx+ft,fy]],w*1.25,c)}};
const rig=(p,b,o)=>{const a=act(b,p.t);p.x.save();p.x.translate(0,-(a.hop||0));if(a.lean)p.x.rotate(-a.lean);if(!a.hop)p.x.translate(0,0);a.back?.(p);legs(p,a,o.h??9,o.hy??-26,o.lw,p.I,o.ft);if(!o.armsTop)arms();o.body(p,a);if(o.armsTop)arms();a.front?.(p);p.x.restore();
 function arms(){p.line(bend([-o.sx,o.sy],a.L,.18),o.aw??3.6);p.line(bend([o.sx,o.sy],a.R,-.18),o.aw??3.6);p.dot(a.L[0],a.L[1],o.hd??3.6,p.I);p.dot(a.R[0],a.R[1],o.hd??3.6,p.I)}};
// ---- 人
const person=(p,b,o)=>{const a=o.act||act(b,p.t),hr=o.hr??12,ht=o.ht??0,sy=-52-ht,hy=sy-hr-5;p.x.save();p.x.translate(0,-(a.hop||0));a.back?.(p);const w=o.lw??9;
 for(const s of[-1,1]){const k=a.walk?sin(p.t*6+(s>0?PI:0)):0,fy=-max(0,cos(p.t*6+(s>0?PI:0)))*(a.walk?5:0),q=[[s*4,-28-ht*.45],[s*6+k*4,-14-ht*.2+fy],[s*7+k*8,-3+fy]];o.pants===0?p.hose(q,w-2):o.cp&&p.C?p.hose(q,w-2.6,{f:p.C}):p.tube(q,w,p.D);p.line([[s*7+k*8-2,-2+fy],[s*7+k*8+5*(s||1),-1.5+fy]],5,p.I)}
 const sl=(e,s)=>{const q=bend([s*8,sy+4],e,-s*.2);o.top===1?p.C?p.hose(q,w-3.4,{f:p.C}):p.tube(q,w-1.5,p.D):p.hose(q,w-3.4);p.shape(ell(e[0],e[1],3.4),P,2.2,K)};if(!o.over){sl(a.L,-1);sl(a.R,1)}
 p.shape([[-9,sy],[0,sy-2],[9,sy],[12,(sy-26-ht*.4)/2],[11,-25-ht*.45],[0,-23-ht*.45],[-11,-25-ht*.45],[-12,(sy-26-ht*.4)/2]],o.top===1?p.C||p.D:P,2.8,o.top===1&&!p.C?p.D:K);
 if(o.top===2)for(let i=0;i<4;i++)p.line([[-10,sy+6+i*(6+ht*.12)],[0,sy+7+i*(6+ht*.12)],[10,sy+6+i*(6+ht*.12)]],p.C?3.6:2.8,p.C||K);if(o.top===3){p.line([[-6,sy],[-6,sy+12]],2.8,K);p.line([[6,sy],[6,sy+12]],2.8,K);p.shape([[-8,sy+11],[8,sy+11],[10,-25-ht*.45],[-10,-25-ht*.45]],p.C||K,p.C?2.4:1,K)}
 if(o.over){sl(a.L,-1);sl(a.R,1)}
 p.line([[0,sy+1],[0,sy-5]],5,K);const H=o.hair;if(H===1)p.shape([[-hr-3,hy-4],[-hr+2,hy-hr-3],[hr-2,hy-hr-3],[hr+3,hy-4],[hr+4,hy+hr],[hr-3,hy+hr+1],[-hr+3,hy+hr+1],[-hr-4,hy+hr]],p.D,2,p.D);if(H===2)p.shape(ell(1,hy-hr-4,6),p.D,2,p.D);
 p.shape(ell(0,hy,hr,hr*1.04),P,2.8,K);
 if(H===0)p.shape([[-hr-.5,hy-1],[-hr+1,hy-hr*.8],[0,hy-hr-4],[hr,hy-hr*.8],[hr+.5,hy],[hr*.45,hy-hr*.5],[0,hy-hr*.28],[-hr*.5,hy-hr*.55]],p.D,1.6,p.D);
 if(H===1)p.shape([[-hr,hy-1],[-hr*.7,hy-hr],[0,hy-hr-2],[hr*.7,hy-hr],[hr,hy-1],[hr*.5,hy-hr*.42],[-hr*.5,hy-hr*.42]],p.D,1.6,p.D);
 if(H===2)p.shape([[-hr,hy-2],[-hr*.6,hy-hr],[hr*.6,hy-hr],[hr,hy-2],[2,hy-hr*.55]],p.D,1.6,p.D);
 if(H===3)for(let i=0;i<9;i++){const g=PI+i/8*PI;p.shape(ell(cos(g)*hr*.95,hy-1+sin(g)*hr*.95,hr*.36),p.D,1,p.D)}
 eyes(p,1,hy+hr*.16,hr*.4,hr*.115,K);mouth(p,1,hy+hr*.52,hr*.26,a.m,K);if(o.gl){for(const s of[-1,1])p.shape(ell(1+s*hr*.42,hy+hr*.14,hr*.32),null,1.7,K);}a.front?.(p);p.x.restore()};
// ---- だれか
const by=(c,...v)=>c===0?v[0]:v[1];
export default{
1:{box:b=>[b===0||b===1||b===13?200:234,122],draw(p,b){if(b===10)p.x.translate(-18,0);const t=p.t,V=[{hair:0,top:1,pants:0,gl:1},{hair:1,top:2},{hair:2,top:3,pants:0,ht:-5},{hair:3,top:0,ht:7,cp:1}],X=[-72,-25,24,72],s=.92;
  if(TH.S){const wd=b===0||b===1||b===13?92:104,q=[];for(let i=0;i<=15;i++){const k=i/15*2-1,h=Math.sqrt(max(0,1-k*k*.9));q.push([k*wd+(i%2?-7:7),i%2?-9-8*(1-h):-30-h*66+hs(i,4)*5])}p.tube(q,16.5,TH.S,{a:1.6})}
  const go=(i,A,x=X[i])=>{const c0=p.C;if(TH.four&&c0)p.C=TH.four[i];p.at(x,0,s,0,()=>person(p,b,{...V[i],act:A}));p.C=c0};const w=i=>sin(t*3+i*1.3);
  if(b===1){win(p,0,-86+w(0),176,30);[0,1,2,3].forEach(i=>{const g=(-86+w(0))/s;go(i,{L:[-13,g],R:[13,g],m:i%2?'flat':'smile',walk:1})});return}
  if(b===0||b===13||b===10){[0,1,2,3].forEach(i=>{const h=max(0,sin(t*3.4-i*.9))*(b?13:8);go(i,b===10&&i===3?{...act(10,t),hop:h}:{L:[-24,b?-78+w(i)*4:i===0?-76+sin(t*7)*5:-46],R:[24,b?-78-w(i)*4:i===3?-76+sin(t*7)*5:-46],m:i%2?'open':'smile',hop:h})});return}
  const A=act(b,t),q=b===12;go(0,{L:[-22,-30],R:[18,-34+w(1)*2],m:q?'o':'smile'},-90);go(2,{L:[-20,-30],R:[21,-31+w(2)*2],m:q?'flat':'open'},-55);go(3,q?{L:[-20,-31],R:[5,-51],m:'flat'}:{L:[-19,-34],R:[17,b===4||b===5||b===9?-76+w(3)*4:-34],m:'open'},-19);go(1,A,19)}},
2:{box:b=>[b===0||b===13?130:172,b===0||b===13?122:150],draw(p,b){const S=hs(3,1);rig(p,b,{sx:24,sy:-52,hy:-28,h:9,body(p,a){p.shape(ell(0,-55,29,28),p.I,1,p.I,{a:2.5});for(let k=0;k<3;k++)p.line(Array.from({length:30},(_,i)=>{const g=i*.83+k*2,r=24+9*hs(i,k+2+S);return[cos(g)*r*1.06,-55+sin(g)*r]}),2.1,p.I,{a:1.6});for(let i=0;i<6;i++){const g=-2.5+i*.36;p.line([[cos(g)*28,-55+sin(g)*28],[cos(g+.12)*36,-55+sin(g+.12)*37],[cos(g+.4)*39,-55+sin(g+.4)*36]],2.2)}eyes(p,2,-60,10,3.6,p.dark?P:K,p.N);mouth(p,2,-45,6,a.m,p.N)}})}},
3:{box:b=>[b===0||b===13?130:172,b===0||b===13?122:150],draw(p,b){rig(p,b,{sx:29,sy:-52,hy:-30,h:10,body(p,a){p.shape([[-34,-56],[-27,-80],[0,-87],[28,-80],[35,-56],[27,-34],[2,-28],[-8,-28],[-24,-14],[-20,-32],[-30,-40]],P,3.6,K);if(b===5||b===13||b===0){const n=floor(p.t*2.2)%4;for(let i=0;i<3;i++)if(i<n)p.dot(-10+i*11,-43,2.3)}else mouth(p,1,-46,7,a.m,K);eyes(p,1,-61,12,3,K);p.line([[-23,-66],[-18,-74]],2,K)}})}},
4:{box:[248,134],draw(p,b){const t=p.t,y=k=>sin(t*2+k)*2.4,F=[
  [[-84,-34],[-44,-40+y(0)],[-4,-33+y(1)],[36,-40+y(2)],[66,-40]],
  [[-84,-32],[-34,-34],[14,-32],[36,-62+y(1)],[8,-94+y(2)],[-22,-66+y(1)],[2,-34],[44,-32],[66,-40]],
  [[-56,-30],[-74,-70+y(0)],[-40,-106+y(1)],[14,-104+y(2)],[42,-66],[50,-38]],
  [[-50,-26],[30,-26],[58,-40],[30,-56+y(1)],[-46,-54],[-76,-70],[-46,-88+y(2)],[26,-86],[54,-88]],
  [[-60,-30],[-30,-34],[-10,-66+y(0)],[16,-34],[36,-66+y(1)],[56,-40]]];
  const f=F[[0,1,2,4,2,3,4,1,0,2,4,3,1,3][b]],n=f.length,e=f[n-1],lie=0,air=f===F[3],hop=b===10||b===13?abs(sin(t*5))*7:0;p.x.translate(b===3||b===6||b===10?-30:b===2||b===9||b===4?-22:b===0||b===12?-6:-9,-hop);
  const lg=(x,y0,k)=>{const s=b===1||b===4||b===8||b===0?sin(t*6+k)*5:0;p.hose([[x,y0],[x+s*.5,y0/2],[x+s,-3]],6)};const r=f[0];
  p.line([[r[0]-6,r[1]-4],[r[0]-17,r[1]-16],[r[0]-15+sin(t*9)*8,r[1]-30]],5);lg(r[0]+6,r[1],0);if(!air)lg(e[0]-6,e[1],2);
  const nk=[e[0]+12,e[1]-24];p.hose([...f,nk],23);lg(r[0]+17,r[1]+6,3);if(!air)lg(e[0]+5,e[1]+6,5);else{p.hose([[e[0]-2,e[1]+6],[e[0]+2,e[1]+22]],6);p.hose([[e[0]+8,e[1]+4],[e[0]+12,e[1]+20]],6)}
  const g=cr(f),sp=(k,a,c)=>{const q=g[floor(g.length*k)];p.shape(ell(q[0],q[1]-1,a,c,.2),K,1,K)};sp(.24,8,6);sp(.55,10,7);
  const hx=nk[0]+3,hy=nk[1]-3;p.shape([[hx-13,hy-6],[hx-3,hy-15],[hx+9,hy-9],[hx+25,hy-3],[hx+27,hy+6],[hx+12,hy+11],[hx-5,hy+12],[hx-14,hy+5]],P,3.2,K);p.shape([[hx-9,hy-11],[hx-2,hy-8],[hx-5,hy+12],[hx-13,hy+19],[hx-19,hy+9]],K,1,K);p.dot(hx+26,hy-1,4);if(blink(t))p.line([[hx+4,hy-3],[hx+9,hy-3]],2.2,K);else p.dot(hx+6+p.look[0],hy-3+p.look[1],2,K,2.7);p.line([[hx+23,hy+5],[hx+16,hy+8],[hx+10,hy+4]],2.4,K);
  const mx=hx+20,my=hy+8;[()=>{},()=>win(p,mx,my+28,40,26),()=>pencil(p,mx,my+2,1.2,28),()=>{can(p,mx+2,my+16,.3);},()=>mega(p,mx+2,my-8,t),()=>letter(p,mx+1,my+10,.1),()=>sheet(p,mx,my+20,.05),()=>pencil(p,mx,my+1,.5,26),()=>laptop(p,mx+4,-4),()=>glass(p,mx+8,my+16),()=>flag(p,mx,my-4,t),()=>cup(p,mx+2,my+10,t),()=>ques(p,hx+20,hy-28),()=>{for(let i=0;i<3;i++)p.line([[hx+32+i*3,hy-13+i*10],[hx+41+i*3,hy-17+i*12]],3)}][b]()}},
5:{box:[172,168],draw(p,b){const a=act(b,p.t),t=p.t,g=b===2||b===3||b===7||b===8,u=g?0:-34,R=[a.R[0],a.R[1]+u],L=[a.L[0],a.L[1]+(b===8?0:-34)];const mv2=f=>{p.x.save();p.x.translate(0,u);f?.(p);p.x.restore()};p.x.translate(0,-(a.hop||0));mv2(a.back);const sw=sin(t*1.8)*1.5,st=a.walk;
 for(const s of[-1,1]){const k=st?sin(t*6+(s>0?PI:0)):0,fy=-max(0,cos(t*6+(s>0?PI:0)))*(st?6:0),f=[s*15+k*10,-5+fy];p.tube([[s*5,-72],[s*(st?9:14)+k*7,-40+fy],f],15,p.D);p.hose([[f[0],f[1]-2],[f[0],f[1]]],5);p.shape([[f[0]-6,f[1]-1],[f[0]+2,f[1]-5],[f[0]+15,f[1]+1],[f[0]+15,f[1]+5],[f[0]-6,f[1]+5]],P,2.8,K)}
 const arm=(s,e)=>{const S=[s*13+sw,-112],q=bend(S,e,-s*.24),m=q[1],l=hypot(e[0]-m[0],e[1]-m[1])||1,h=[e[0]+(e[0]-m[0])/l*4,e[1]+(e[1]-m[1])/l*4];p.shape(ell(h[0],h[1],5.2),P,2.6,K);p.hose([S,m,[e[0]-(e[0]-m[0])/l*5,e[1]-(e[1]-m[1])/l*5]],10.5)};
 arm(-1,L);p.line([[sw,-118],[sw*1.3+1,-128]],8,K);p.line([[sw,-118],[sw*1.3+1,-129]],4,P,{nt:1});
 p.shape([[-9+sw,-120],[9+sw,-120],[18+sw,-110],[17,-88],[15,-66],[0,-63],[-15,-66],[-17,-88],[-18+sw,-110]],P,3.2,K);for(let i=0;i<4;i++)p.line([[-16+sw*.6,-105+i*10],[0,-103+i*10],[16+sw*.6,-105+i*10]],4.4,K);arm(1,R);
 p.at(sw*1.4+2,-136,1,sw*.03,()=>{p.shape(ell(0,0,9.5,10.5),P,2.8,K);p.shape([[-11,3],[-12,-8],[-4,-15],[8,-14],[11,-7],[3,-7],[-5,-4],[-7,3]],p.D,2,p.D);p.shape(ell(-9,-13,5.5),p.D,1.5,p.D);eyes(p,3,0,3.6,1.25,K);p.line([[4,0],[6.5,3.4],[4,4]],1.6,K);mouth(p,3,6,2.8,'smile',K)});mv2(a.front)}},
6:{box:[186,132],edge:1,draw(p,b){const a=act(b,p.t),t=p.t,br=sin(t*1.7)*2;p.flip=-1;p.x.translate(24,0);p.shape([[-30,-4],[-40,-38],[-30,-82-br],[2,-104-br*1.5],[34,-97-br],[66,-108-br],[130,-90],[150,-30],[146,-3],[70,-2],[10,-3]],p.I,1,p.I,{a:1.6});
  p.x.save();p.x.scale(-1,1);p.x.translate(18,-(a.hop||0)*.6);a.back?.(p);p.tube(bend([14,-52],a.R,-.2),12,p.I);if(b===1||b===8)p.tube(bend([14,-52],a.L,.2),12,p.I);a.front?.(p);p.x.restore();
  eyes(p,-2,-74-br,14,2.6,p.dark?P:K,p.N);mouth(p,-2,-62-br,5,a.m,p.N);}},
7:{box:b=>[b===0||b===13?130:172,b===0||b===13?122:150],draw(p,b){rig(p,b,{sx:20,sy:-50,hy:-28,h:9,body(p,a){p.at(-2,-22,1,.02+sin(p.t*2)*.04,()=>{p.shape([[-28,-84],[-29,6],[-11,-9],[-1,10],[15,3],[6,-16],[33,-19]],p.I,4,p.I,{lin:1});eyes(p,-10,-37,8,2.7,p.dark?P:K,p.N);mouth(p,-10,-23,5,a.m,p.N)})}})}},
8:{box:b=>[b===0||b===13?130:172,b===0||b===13?122:140],draw(p,b){const a=act(b,p.t),t=p.t;p.x.translate(0,-(a.hop||0));a.back?.(p);p.tube([[-16,-8],[-40,-6],[-52,-24],[-44,-42+sin(t*2)*5],[-54+sin(t*2)*6,-58]],8,p.I);
  p.shape([[-26,0],[-27,-24],[-17,-50],[0,-56],[17,-50],[27,-24],[26,0],[0,2]],p.I,2,p.I);p.tube(bend([-14,-42],b===12||a.L[1]>-50?[-13,-6]:[a.L[0]*.8,a.L[1]],.12),10,p.I);p.tube(bend([14,-42],a.R,-.12),10,p.I);
  p.shape([[-26,-94],[-13,-88],[0,-90],[13,-88],[26,-94],[29,-68],[20,-52],[0,-47],[-20,-52],[-29,-68]],p.I,3,p.I);const c=p.N;if(blink(t)||b===11)for(const s of[-1,1])p.line([[s*12-6,-69],[s*12,-66],[s*12+6,-69]],2.6,c);else for(const s of[-1,1]){p.shape([[s*12-7,-69],[s*12,-75],[s*12+7,-69],[s*12,-64]],c,1,c);p.dot(s*12+p.look[0]*2,-69.5,1.9,p.I,4)}
  p.line([[-6,-58],[-2,-55.5],[0,-59],[2,-55.5],[6,-58]],2.4,c);p.dot(0,-61,1.8,c);for(const s of[-1,1])for(const k of[0,1])p.line([[s*25,-62+k*5],[s*41,-65+k*9]],2);a.front?.(p)}},
9:{box:b=>[b===0||b===13?130:172,b===0||b===13?122:146],draw(p,b){const a=act(b,p.t),t=p.t,w=a.walk;p.x.translate(0,-(a.hop||0));a.back?.(p);for(const s of[-1,1]){const k=w?sin(t*6+(s>0?PI:0))*8:0,x=s*8+k;p.line([[s*7,-24],[x,-12],[x,-2]],3);for(const e of[-6,1,7])p.line([[x,-2],[x+e,1]],2.8)}
  p.shape([[-30,-44],[-24,-78],[0,-96],[24,-78],[31,-44],[20,-24],[0,-20],[-20,-24]],P,3.4,K);p.shape([[-25,-74],[-13,-91],[0,-97],[13,-91],[25,-74],[13,-79],[0,-72],[-13,-79]],p.dark?'#6d6963':K,1,K);p.line([[0,-96],[4,-106],[11,-108]],3);p.line([[-2,-96],[-4,-104]],3);
  for(const[x,y]of[[-9,-38],[0,-33],[9,-38],[-4,-44],[5,-45]])p.line([[x-2,y-1],[x,y+2],[x+3,y-1]],2.2,K);eyes(p,0,-66,12,2.6,K);p.shape([[-6,-63],[0,-66],[6,-63],[0,a.m==='open'?-52:-55]],K,1,K,{lin:1});if(a.m==='open')p.line([[-3,-61],[3,-61]],2,P);
  const wg=(s,e)=>{const x0=s*24,y0=-58,dx=e[0]-x0,dy=e[1]-y0,l=hypot(dx,dy)||1,u=-dy/l*8,v=dx/l*8;p.shape([[x0,y0-4],[x0+dx*.5+u,y0+dy*.5+v],[e[0],e[1]],[x0+dx*.5-u,y0+dy*.5-v],[x0-s*3,y0+10]],p.dark?'#6d6963':K,2,K)};wg(-1,a.L);wg(1,a.R);a.front?.(p)}}
};
// ---- 余白をさがして置く
const mixc=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
export const place=async({F,n,u,A,four,dk,solid,W,H,sp,$,$$,RM})=>{const AA=A;Object.assign(TH,{u,A:null,four,S:F.scr?F.S:null});const C=(await import('./char.js')).default[n];if(!C)return{draw(){}};document.body.classList.add('k-ch');const top=$('.k-top'),faq=$('.k-faq'),cta=$('.k-cta'),caps=$$('.k-cap'),L=[];
 const add=(e,b,dark,rect)=>{const c=document.createElement('canvas');c.className='k-art';c.setAttribute('aria-hidden','true');e.append(c);L.push({c,e,b,dark,rect,x:c.getContext('2d'),q:RM?1:0,on:0,k:-1})};
 const G=()=>W()*.03,bot=e=>e.offsetTop+e.offsetHeight;
 const mk=(e,h,b,dark)=>{const i=document.createElement('i'),c=document.createElement('canvas');i.style.cssText='display:inline-block;width:0;height:0';c.setAttribute('aria-hidden','true');h.classList.add('k-mkd');h.append(i,c);L.push({c,e,el:h,i,b,dark,mk:1,x:c.getContext('2d'),q:RM?1:0})},gd=(e,b,f)=>{const c=document.createElement('canvas');c.className='k-gd';c.setAttribute('aria-hidden','true');e.append(c);L.push({c,e,b,f,gd:1,x:c.getContext('2d'),q:RM?1:0})};
 if(u===4){mk(top,$('.k-big'),0,0);caps.forEach((e,i)=>mk(e,$('h3',e),i+1,(i<4?i:i-4)%2));mk(faq,$('h2',faq),12,0);mk(cta,$('h2',cta),13,1)}
 if(F.gd){document.body.classList.add('k-grd');gd(top,0,()=>{const z=$('.k-lead');return z.offsetTop+z.lastElementChild.offsetTop});caps.forEach((e,i)=>gd(e,i+1,()=>$$('p',e).find(x=>!x.classList.contains('k-en')).offsetTop));gd(cta,13,()=>$('h2',cta).nextElementSibling.offsetTop)}
 add(top,0,0,()=>{const l=$('.k-lead'),a=$('.k-big'),z=l.lastElementChild,o=l.offsetTop;return sp()?[10,o+bot(a),W()-10,o+z.offsetTop-6]:[W()*.5,o+a.offsetTop+a.offsetHeight*.52,W()-G(),H()-H()*.05]});
 caps.forEach((e,i)=>{const h=$('.k-en',e)||$('h3',e),h3=$('h3',e),z=$$('p',e).find(x=>!x.classList.contains('k-en'));add(e,i+1,(i<4?i:i-4)%2,()=>sp()?[10,bot(h)+4,W()-10,z.offsetTop-6]:[W()*.61,bot(h3)+8,W()-G(),H()*.955])});
 add(faq,12,0,()=>{const h=$('h2',faq);return sp()?[W()*.3,H()*.11,W()-10,h.offsetTop-4]:[W()*.6,H()*.12,W()-G(),$('dl',faq).offsetTop]});
 add(cta,13,1,()=>{const w=cta.offsetWidth,h=$('h2',cta),en=$('.k-en',cta);return sp()?[8,14,w-8,en.offsetTop-8]:[w*.63,H()*.05,w-24,h.nextElementSibling.offsetTop-6]});
 let lk=[0,0];addEventListener('pointermove',e=>{lk=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1]},{passive:true});
 let key='',last=0;const lay=()=>{for(const o of L){const r0=min(2,devicePixelRatio||1);if(o.mk){const f=parseFloat(getComputedStyle(o.el).fontSize),w=o.i.offsetLeft+f*.3,h=f*(F.mark?.9:.55);Object.assign(o,{w,h,r:r0,f});o.c.style.cssText=`position:absolute;z-index:-1;pointer-events:none;left:${-f*.12}px;top:${o.i.offsetTop-f*(F.mark?(sp()?.6:.74):sp()||!(o.el.classList.contains('k-big')||o.el.nextElementSibling?.classList.contains('k-en'))?-.03:.17)}px;width:${w}px;height:${h}px`;o.c.width=w*r0;o.c.height=h*r0;continue}if(o.gd){const y=o.f()-(o.b===13?22:sp()?30:46),w=o.e.offsetWidth,h=o.e.offsetHeight-y;Object.assign(o,{w,h,r:r0,done:0});o.c.style.cssText=`left:0;top:${y}px;width:${w}px;height:${h}px`;o.c.width=w*r0;o.c.height=h*r0;continue}let[a,b,c,d]=o.rect();if(C.edge){c=o.e===cta?o.e.offsetWidth:W();if(!sp()&&(o.b<12))d=H()}const w=max(10,c-a),h=max(10,d-b),r=min(2,devicePixelRatio||1);Object.assign(o,{w,h,r});o.c.style.cssText=`left:${a}px;top:${b}px;width:${w}px;height:${h}px`;o.c.width=w*r;o.c.height=h*r}};
 return{draw(t){const k=W()+'x'+(sp()?W():H())+document.fonts.status;if(k!==key){key=k;lay();last=0}if(!RM&&t-last<1/14&&last)return;const dt=last?min(.2,t-last):0;last=t||1;
  for(const o of L){const A=o.gd?F.S:o.mk?F.line:F.cloth;TH.A=A;const r=o.c.getBoundingClientRect(),v=o.e.style.visibility!=='hidden'&&r.bottom>0&&r.top<H()&&r.right>0&&r.left<W()&&getComputedStyle(o.e).visibility!=='hidden';if(!v){if(!RM)o.q=0;continue}const front=!o.e.classList.contains('k-cap')||(o.e.style.transform||'none')==='none'||o.q>0;if(front&&r.top<H()*(o.gd?.97:.8))o.q=min(1,o.q+dt/.75);
   if(o.mk){const{x,w,f}=o,s=f/40*o.r,l=w*o.r/s;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,o.c.width,o.c.height);x.setTransform(s,0,0,s,0,0);const p=Pen(x,o.dark&&dk,RM?1:t,o.q,lk,solid&&o.dark);if(F.mark){p.line([[13,18],[l*.4,16.5],[l-11,18.5]],21,F.S,{nt:1});continue}p.line([[3,8],[l*.35,6.5],[l*.7,8],[l-4,6]],5.4,A,{nt:1});p.line([[l-5,7],[l*.6,11],[l*.22,11.5]],4.4,A,{nt:1});continue}
   if(o.gd){if(o.done===o.q&&o.q===1)continue;o.done=o.q;const{x,w,h,r}=o;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);const e=1-(1-o.q)**3,g=x.createLinearGradient(0,0,w*.5,h);g.addColorStop(0,mixc(A,'#ffffff',.16));g.addColorStop(.5,A);g.addColorStop(1,mixc(A,'#000000',.03));x.fillStyle=g;x.beginPath();x.moveTo(0,h+2);for(let i=0;i<=60;i++){const X=i/60*w;x.lineTo(X,9+ns(X*.012,o.b+1)*7+ns(X*.09,o.b+9)*1.7+(1-e)*h*(1+.3*Math.sin(i*.12)))}x.lineTo(w,h+2);x.fill();x.globalCompositeOperation='source-atop';for(let i=0;i<w*h/420;i++){x.fillStyle=i%2?'#ffffff14':'#00000010';x.fillRect((hs(i,3)+1)/2*w,(hs(i,8)+1)/2*h,1.6,1.6)}x.globalCompositeOperation='source-over';continue}
   const{x,w,h}=o,[bw,bh0]=C.box.call?C.box(o.b):C.box,bh=o.b===1&&!C.edge&&n!==1&&n!==4?max(bh0,n===5?192:160):o.b===1&&C.edge?152:bh0,s=min(w/bw,h/bh,sp()?2.3:3.4)*o.r;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,o.c.width,o.c.height);const cx=C.edge?o.c.width-bw*s*.5:(sp()?.5*o.c.width:o.c.width-bw*s*.5),sh=o.b===4||o.b===8||o.b===7||o.b===3||o.b===6?-(C.edge?0:n===1||n===4||n===5?6:14):0;x.setTransform(s,0,0,s,cx+sh*s,o.c.height-(C.edge?(sp()||o.b>11?(o.b===13&&!sp()?14*o.r:0):-4*s):5*s));C.draw(Pen(x,o.dark&&dk,RM?1:t,o.q,lk,solid&&o.dark),o.b)}}}};
