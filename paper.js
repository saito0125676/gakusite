// 紙の質感。?g= 1=つるっとした紙 2=画用紙 3=再生紙 4=段ボール 5=トレーシングペーパー 6=しわの紙 7=布 8=和紙 9=型押しの厚紙 10=版画
export const G=Math.min(10,Math.max(1,+(new URLSearchParams(location.search).get('g')||2)));
// 画用紙の色。?q= [紙, 文字, 鉛筆, クレヨン]
export const Q=Math.min(9,Math.max(1,+(new URLSearchParams(location.search).get('q')||2)));
export const[BASE,INK,PENCIL,RED,ONE]=[null,["#f6f0e2","#2a1a14","#6f675c","#e03a22"],["#fdfcf8","#2a1a14","#7b7772","#e03a22"],["#d93a22","#fff","#ffc3b2","#fff3dc"],["#f6f0e2","#c42d18","#de8370","#e03a22"],["#f6f0e2","#2a1a14","#6f675c","#e03a22",1],["#f6f0e2","#1d2a2b","#6f6d64","#1c98a1"],["#f6f0e2","#2a1a14","#8a8072","#4a2c20"],["#f8d3cd","#3a1614","#8d5f59","#c2222c"],["#f6f0e2","#2a1a14","#6f675c","#0b7a4b"]][Q];
const rnd=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x6d2b79f5|0,((s^s>>>13)>>>0)/4294967296),rgb=h=>[1,3,5].map(n=>parseInt(h.slice(n,n+2),16)),cl=v=>v<0?0:v>1?1:v;
const hs=(x,y,s)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
// 継ぎ目の出ないノイズ
const vn=(x,y,p,s)=>{const X=Math.floor(x),Y=Math.floor(y);let u=x-X,v=y-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const m=n=>((n%p)+p)%p,a=hs(m(X),m(Y),s),b=hs(m(X+1),m(Y),s),c=hs(m(X),m(Y+1),s),d=hs(m(X+1),m(Y+1),s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const N=512,memo={};
const field=(k,f)=>memo[k]??=(()=>{const h=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)h[y*N+x]=f(x,y);return h})();
const H=(k,x,y)=>vn(x*k/N,y*k/N,k,k);
const FLD={2:()=>field(2,(x,y)=>H(92,x,y)*.62+H(170,x,y)*.38),3:()=>field(3,(x,y)=>H(128,x,y)*.5+H(256,x,y)*.5),4:()=>field(4,(x,y)=>H(180,x,y)*.6+H(60,x,y)*.4),7:()=>field(7,(x,y)=>{const c=8,a=Math.floor(x/c),b=Math.floor(y/c),u=(x%c)/c-.5,v=(y%c)/c-.5,w=.85+.3*hs((a+b)&1?b:a,(a+b)&1?1:2,9);return((a+b)&1?Math.cos(v*3.1)*(.62+.38*Math.cos(u*3.1)):Math.cos(u*3.1)*(.62+.38*Math.cos(v*3.1)))*w+H(256,x,y)*.18}),8:()=>field(8,(x,y)=>H(150,x,y)*.5+H(34,x,y)*.5),9:()=>field(9,(x,y)=>H(240,x,y)),10:()=>field(10,(x,y)=>hs(x,y,3)*.55+H(200,x,y)*.45)};
const AMP={2:62,3:30,4:26,7:46,8:20,9:13,10:0};
export const tile=(b=BASE)=>memo['t'+b]??=(()=>{const h=FLD[G](),o=new OffscreenCanvas(N,N),c=o.getContext('2d'),d=c.createImageData(N,N),B=rgb(b),A=AMP[G];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const l=h[y*N+(x+N-1)%N],r=h[y*N+(x+1)%N],u=h[((y+N-1)%N)*N+x],w=h[((y+1)%N)*N+x];let s=((r-l)+(w-u))*A;if(G===7)s+=(h[y*N+x]-.8)*26;if(G===8)s+=(h[y*N+x]-.5)*16;const j=(y*N+x)*4;for(let n=0;n<3;n++)d.data[j+n]=B[n]+s*(n===2?.92:1)-(A?2:0);d.data[j+3]=255}c.putImageData(d,0,0);return o})();
export const lay=(x,w,h,t)=>{x.save();x.scale(.5,.5);x.fillStyle=x.createPattern(t,'repeat');x.fillRect(0,0,w*2,h*2);x.restore()};
// 紙の目に引っかかって、かすれる
export const tooth=(th,soft)=>memo['m'+th]??=(()=>{const h=FLD[G](),o=new OffscreenCanvas(N,N),c=o.getContext('2d'),d=c.createImageData(N,N);for(let j=0;j<N*N;j++)d.data[j*4+3]=255*cl((th-h[j])/soft+.5);c.putImageData(d,0,0);return o})();
const fib=(x,w,h,r,n,len,cols,lw)=>{for(let k=0;k<n;k++){const X=r()*w,Y=r()*h,t=r()*6.283,l=len*(.3+r()),b=(r()-.5)*1.6;x.strokeStyle=cols[r()*cols.length|0];x.lineWidth=lw*(.5+r());x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(t)*l*.5,Y+Math.sin(t)*l*.5,X+Math.cos(t+b)*l,Y+Math.sin(t+b)*l);x.stroke()}};
const crease=(x,w,h,i)=>{const r=rnd(i*317+41),W=Math.ceil(w),Hh=Math.ceil(h),o=new OffscreenCanvas(W,Hh),c=o.getContext('2d'),d=c.createImageData(W,Hh),B=rgb(BASE),S=new Float32Array(W*Hh),wp=new Float32Array(N);for(let k=0;k<N;k++)wp[k]=(vn(k/26,0,1e6,i+1)-.5)*7+(vn(k/7,3,1e6,i+7)-.5)*1.8;
 for(let k=0,n=Math.round(W*Hh/3000);k<n;k++){const a=r()*W,b=r()*Hh,t=r()*6.283,nx=Math.cos(t),ny=Math.sin(t),q=(r()<.5?-1:1)*(.25+r()*.75),f=7+r()*26,len=26+Math.pow(r(),2)*170,R=len+f*3,lit=(nx*.7+ny*.7)*q,off=k*37;for(let y=Math.max(0,b-R|0);y<Math.min(Hh,b+R);y++)for(let X=Math.max(0,a-R|0);X<Math.min(W,a+R);X++){const e=X-a,g=y-b,m=-e*ny+g*nx,am=Math.abs(m);if(am>len)continue;const P=e*nx+g*ny+wp[(m+len+off|0)%N],ap=Math.abs(P);if(ap>f*3)continue;const z=1-am/len;S[y*W+X]+=(P>0?1:-1)*(1-ap/(f*3))*(1-ap/(f*3))*lit*z}}
 for(let k=0;k<W*Hh;k++){const s=Math.max(-1.5,Math.min(1.2,S[k]))*23+(hs(k%W,k/W|0,5)-.5)*5;for(let n=0;n<3;n++)d.data[k*4+n]=B[n]+s*(n===2?.9:1)-4;d.data[k*4+3]=255}c.putImageData(d,0,0);x.drawImage(o,0,0,w,h)};
export function ground(x,w,h,i,b=BASE){const r=rnd(i*53+9);x.save();x.clearRect(0,0,w,h);x.fillStyle=b;
 if(G===5){x.globalAlpha=i<0?1:.8;x.fillRect(0,0,w,h);x.globalAlpha=1;fib(x,w,h,r,w*h/900,26,['#ffffff66','#b9bcc01f'],1);x.fillStyle='#ffffffcc';x.fillRect(0,0,w,1.2)}
 else if(G===6)crease(x,w,h,i+1);
 else if(G===1)x.fillRect(0,0,w,h);
 else lay(x,w,h,tile(b));
 if(G===3){fib(x,w,h,r,w*h/210,9,['#6b553a55','#8d7a5c44','#fff8e666','#54483a44'],.9);for(let k=0;k<w*h/900;k++){x.fillStyle=['#5b4a3677','#8a4a3055','#4b5a4a55','#fffaf0aa'][r()*4|0];x.beginPath();x.ellipse(r()*w,r()*h,.5+r()*1.3,.4+r()*.7,r()*3,0,7);x.fill()}}
 if(G===4){const p=8.5;for(let X=0;X<w;X+=p){const g=x.createLinearGradient(X,0,X+p,0);g.addColorStop(0,'#6b451c2e');g.addColorStop(.35,'#fff0d226');g.addColorStop(.7,'#fff0d200');g.addColorStop(1,'#6b451c2e');x.fillStyle=g;x.fillRect(X,0,p+.5,h)}fib(x,w,h,r,w*h/420,8,['#5a381833','#ffe9c644'],.8);if(i>=0){x.fillStyle='#7d5527';x.fillRect(0,0,w,8);x.strokeStyle='#e2bd8b';x.lineWidth=1.7;x.beginPath();for(let X=0;X<=w;X+=1.5)x.lineTo(X,4.2+Math.sin(X*.62)*2.6);x.stroke();x.fillStyle='#e6c394';x.fillRect(0,0,w,1.6);x.fillRect(0,7.2,w,1.6)}}
 if(G===8){fib(x,w,h,r,w*h/900,95,['#ffffffb0','#ffffff80','#b79b6a4d','#cdb68a4d'],1.1);fib(x,w,h,r,w*h/5200,60,['#9a7c4a88'],1)}
 if(G===9&&i>=0){x.fillStyle='#fffdf6';x.fillRect(0,0,w,2);x.fillStyle='#d9cdb4';x.fillRect(0,2,w,3.4);x.fillStyle='#b9ab8f55';x.fillRect(0,5.4,w,1)}
 if(G===10){const h0=FLD[10](),D=2,W=Math.ceil(w*D/2),Hh=Math.ceil(h*D/2),o=new OffscreenCanvas(W,Hh),c=o.getContext('2d'),d=c.createImageData(W,Hh);for(let y=0;y<Hh;y++)for(let X=0;X<W;X++){const j=(y*W+X)*4,t=.30+.32*cl((X/W-.25)*1.1)*(.7+.3*Math.sin(y*.012+i));if(h0[(y%N)*N+(X+i*77)%N]<t-.02){d.data[j]=232;d.data[j+1]=150;d.data[j+2]=120;d.data[j+3]=i<0?0:120}}c.putImageData(d,0,0);x.imageSmoothingEnabled=false;x.drawImage(o,0,0,w,h)}
 x.restore()}
// 下書きとペンを、質感に合わせた線で重ねる
export function draw(x,w,h,D,sk){const L=(ink,pen,f,after)=>{const o=new OffscreenCanvas(w*D,h*D),c=o.getContext('2d');c.scale(D,D);f?.(c);sk(c,ink,pen);if(after){c.setLineDash([]);after(c)}return o},put=(o,a=0,b=0)=>x.drawImage(o,a,b,w,h),no='#0000';
 const er=(th,s)=>c=>{c.globalCompositeOperation='destination-out';lay(c,w,h,tooth(th,s))};
 if(G===2){put(L(PENCIL,no,null,er(.35,.14)));put(L(PENCIL,no,null,er(.42,.18)),.6,.5);put(L(no,RED,null,er(.4,.16)));put(L(no,RED,null,er(.46,.16)),.8,1)}
 else if(G===7){const d=c=>c.setLineDash([6.5,3]);put(L('#5a3d1e55','#6a120855',d),.8,1.4);put(L(PENCIL,RED,d));x.globalAlpha=.45;put(L('#e9d3b0','#ff9a86',c=>c.setLineDash([2.5,7])),-.4,-.5);x.globalAlpha=1}
 else if(G===8){x.globalAlpha=.35;put(L(PENCIL,RED,c=>{c.shadowBlur=5;c.shadowColor=PENCIL}));x.globalAlpha=.9;put(L(PENCIL,RED));x.globalAlpha=1}
 else if(G===9){put(L('#fffffa',no),1.1,1.2);put(L('#a2947aee',no),-.5,-.6);put(L('#e3d8c2',no),.2,.2);put(L(no,'#fffffa'),1,1.1);put(L(no,'#8f1a0c'),-.6,-.7);put(L(no,RED))}
 else if(G===10){put(L(PENCIL,no,null,er(.36,.1)));put(L(no,'#f3a08a'),2.4,2);put(L(no,RED,null,er(.34,.1)))}
 else put(L(PENCIL,RED))}

// 1色のクレヨンで描く(画用紙の目でかすれる)
export function crayon(x,w,h,D,col,sk,th=.42){const o=new OffscreenCanvas(w*D,h*D),c=o.getContext('2d');c.scale(D,D);c.strokeStyle=c.fillStyle=col;c.lineCap=c.lineJoin='round';sk(c);c.globalCompositeOperation='destination-out';lay(c,w,h,tooth(th,.16));x.drawImage(o,0,0,w,h)}
