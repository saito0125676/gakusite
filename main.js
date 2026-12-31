import{FEEL}from'./feel.js';import{opening}from'./opening.js';
const root=document.documentElement,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const qs=new URLSearchParams(location.search),PV=qs.has('pv');
// ヒーローの案: 1=いまのまま 2=文字をくぐる 3=四分割 4=ひとつだけ違う 5=トンネル 6=のぞく窓
const V=3;
const OPN=5,NEWH=OPN>1,T0=4.1,TS=2.41;let OP=null,opt={v:0},opened=!NEWH;root.classList.toggle('nh',NEWH);
// 色の案: p=4つの面 world=中に入った世界 k=次のページの枠になる四角 g=くぐる四角 m=残りの2つ
const G=['#dfe3e5','#f3f5f5','#e9ecee','#cfd5d8'],SEA={p:['#0d3a63','#11497a','#0f4370','#0b3459'],world:'#8fd3e8',g:'#ffffff',m:['#5cc9dc','#ffffff'],dark:1,q:'#5cc9dc'};
// 映像の案: split=1本を4つに割る delay=同じ映像をずらす clips=4本別々 win=四角の中だけ shoot=これから撮る
const C={
1:{...SEA,v:'still',mov:1},
2:{...SEA,v:'still',mov:1,to:'sea',world:'#1b6ba6'},
3:{...SEA,v:'still',mov:1,to:'white',world:'#f6f7f7'},
4:{...SEA,v:'still',mov:1,to:'page',world:'#f6f7f7'}
}[+(qs.get('c')||3)],WORLD_HEX=C.world;
if(NEWH){C.v='';C.mov=0}if(C.dark)root.classList.add('dark');root.style.setProperty('--world',C.world);if(C.q)root.style.setProperty('--q',C.q);
root.classList.add('v'+V);const NT=!qs.has('t'),SQ=qs.has('sq');if(qs.has('nl'))root.classList.add('nologo');if(NT)root.classList.add('notext');if(C.v)root.classList.add('m-'+C.v);if(C.to)root.classList.add('to-'+C.to);
let paint=null,WIN=null,ONE=null;const tl0={over:false};
if(V>1){const h=$('h1'),ls=$$('.line',h);h.setAttribute('aria-label','ほかにない、ホームページを。');ls[0].textContent='ほかにない、';ls[1].textContent='ホームページを。';
  $('.lead p').innerHTML='現役の大学生4人のチームです。<br>企画からデザイン、公開後の<br class="sp">更新まで引き受けます。';
  const c=n=>{const x=h.cloneNode(true);x.removeAttribute('aria-label');x.setAttribute('aria-hidden','true');x.classList.add(n);return x};
  if(V===2)$('.bg').append(c('back'));if(V===3)$('.bg').innerHTML=''+C.p.map(c=>`<i class="pn" style="background:${c}"></i>`).join('');
  if(V===6){$('.bg').append(c('out'));const l=document.createElement('div');l.className='lens';l.append(c('in'));$('.bg').append(l)}}
const small=matchMedia('(max-width:759px)');
if(C.v){const bg=$('.bg'),pn=$$('.pn'),vid=n=>{const v=document.createElement('video');Object.assign(v,{src:'vid/'+n+'.mp4',muted:true,loop:true,playsInline:true,preload:'auto'});v.setAttribute('aria-hidden','true');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{});return v};
  if(C.v==='clips')pn.forEach((p,j)=>p.append(vid('p'+(j+1))));
  if(C.v==='delay')fetch('vid/sea.mp4').then(r=>r.blob()).then(b=>{const u=URL.createObjectURL(b);pn.forEach((p,j)=>{const v=vid('sea');v.addEventListener('loadedmetadata',()=>v.currentTime=j*.72,{once:true});v.src=u;p.append(v);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)v.play().catch(()=>{})})});
  if(C.v==='win'){WIN=vid('sea');WIN.className='win';bg.append(WIN)}
  if(C.v==='shoot')['描く手元','画面に向かう横顔','4人で話す机','街を歩く後ろ姿'].forEach((x,j)=>pn[j].innerHTML='<span class="shot"><b>'+(j+1)+'人目</b>'+x+'</span>');
  const pic=n=>{const m=new Image();m.src='img/s'+n+'.jpg';m.alt='';return m};
  if(C.v==='four')pn.forEach((p,j)=>p.append(pic(j+1)));
  if(C.mov){const v=ONE=vid('slow'),cv=pn.map(p=>{const c=document.createElement('canvas');p.append(c);return c});v.className='one';v.poster='img/s1.jpg';bg.append(v);const deep=C.to==='sea'?document.createElement('canvas'):null;if(deep){deep.className='deep';deep.width=48;deep.height=27;bg.append(deep)}let last=-1,was=false,size='';
    paint=go=>{if(C.hold&&go!==was){go?v.pause():matchMedia('(prefers-reduced-motion:reduce)').matches||v.play().catch(()=>{})}const key=innerWidth+'x'+innerHeight;if(!go||v.readyState<2||(was&&last===v.currentTime&&size===key)){was=go;return}was=go;last=v.currentTime;size=key;const W=bg.clientWidth,H=bg.clientHeight,k=Math.max(W/v.videoWidth,H/v.videoHeight),d=PV?1:Math.min(devicePixelRatio,1.5),ox=(W-v.videoWidth*k)/2,oy=(H-v.videoHeight*k)/2;
      deep?.getContext('2d').drawImage(v,v.videoWidth*.8,v.videoHeight*.5,v.videoWidth*.2,v.videoHeight*.45,0,0,48,27);if(tl0.over)return;cv.forEach((c,j)=>{const p=pn[j],w=p.offsetWidth,h=p.offsetHeight,cw=Math.round(w*d),ch=Math.round(h*d);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}c.getContext('2d').drawImage(v,(p.offsetLeft-ox)/k,(p.offsetTop-oy)/k,w/k,h/k,0,0,cw,ch)})}}
  else if(C.v==='still'){const m=pic(1),cv=pn.map(p=>{const c=document.createElement('canvas');p.append(c);return c});let done='';ONE=pic(1);ONE.className='one';bg.append(ONE);
    paint=()=>{const W=bg.clientWidth,H=bg.clientHeight,key=W+'x'+H;if(!m.naturalWidth||done===key)return;done=key;const k=Math.max(W/m.naturalWidth,H/m.naturalHeight),d=PV?1:Math.min(devicePixelRatio,2),ox=(W-m.naturalWidth*k)/2,oy=(H-m.naturalHeight*k)/2;
      cv.forEach((c,j)=>{const p=pn[j],w=p.offsetWidth,h=p.offsetHeight;c.width=Math.round(w*d);c.height=Math.round(h*d);c.getContext('2d').drawImage(m,(p.offsetLeft-ox)/k,(p.offsetTop-oy)/k,w/k,h/k,0,0,c.width,c.height)})}}
  if(C.v==='split'){const v=vid('sea'),cv=pn.map(p=>{const c=document.createElement('canvas');p.append(c);return c});let last=-1;
    paint=()=>{if(v.readyState<2||(v.currentTime===last&&cv[0].dataset.w===innerWidth+'x'+innerHeight))return;last=v.currentTime;const W=bg.clientWidth,H=bg.clientHeight,k=Math.max(W/v.videoWidth,H/v.videoHeight),d=PV?1:Math.min(devicePixelRatio,1.5),ox=(W-v.videoWidth*k)/2,oy=(H-v.videoHeight*k)/2;
      cv.forEach((c,j)=>{const p=pn[j],w=p.offsetWidth,h=p.offsetHeight,cw=Math.round(w*d),ch=Math.round(h*d);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}c.getContext('2d').drawImage(v,(p.offsetLeft-ox)/k,(p.offsetTop-oy)/k,w/k,h/k,0,0,cw,ch)});cv[0].dataset.w=innerWidth+'x'+innerHeight}}
}
if(root.classList.contains('js'))run().catch(e=>{console.error(e);root.classList.remove('js')});

async function run(){await (await import('./font.js')).font();
const T=await import('three'),{RoomEnvironment}=await import('./lib/RoomEnvironment.js');
gsap.registerPlugin(ScrollTrigger,CustomEase);CustomEase.create('main','.62,.05,.01,.99');
ScrollTrigger.config({ignoreMobileResize:true});ScrollTrigger.clearScrollMemory('manual');
const lenis=window.__lenis=new Lenis({lerp:FEEL.lerp});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
$$('.nav a[href="#works"]').forEach(a=>a.onclick=e=>{e.preventDefault();lenis.scrollTo('#works',{duration:1.6})});
$$('.line').forEach(l=>{if(!l.closest('h1'))return;l.innerHTML=[...l.textContent].map(c=>`<span class="ch">${c}</span>`).join('')});
const pin=$('.pin'),hd=$('.hd'),BZ=(await import(qs.get('p')==='4'?'./doors.js':'./scene.js')).setup({$,$$,small,lenis,PV});
if(V===2)$$('h1').forEach(h=>{const b=h.classList.contains('back');$$('.line',h).forEach(l=>$$('.ch',l).forEach((c,n)=>{if((n===(small.matches?3:2))!==b)c.style.visibility='hidden'}))});

// ---------- ロゴの2つの四角を、鎖のようにつながった立体にする ----------
const PAPER=new T.Color('#f6f7f7'),AQUA=new T.Color(WORLD_HEX);
const re=new T.WebGLRenderer({canvas:$('.gl'),antialias:true,alpha:true});re.setPixelRatio(PV?1:Math.min(devicePixelRatio,2));
re.toneMapping=T.NoToneMapping;re.shadowMap.enabled=true;re.shadowMap.type=T.VSMShadowMap;
const sc=new T.Scene();const pm=new T.PMREMGenerator(re);sc.environment=pm.fromScene(new RoomEnvironment(),.03).texture;
const cam=new T.PerspectiveCamera(30,1,.02,60);const D=12;cam.position.z=D;
const key=new T.DirectionalLight(0xffffff,1.15);key.position.set(-2.6,4.2,8);key.castShadow=true;key.shadow.mapSize.setScalar(PV?1024:2048);Object.assign(key.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:30});key.shadow.radius=16;key.shadow.blurSamples=20;key.shadow.bias=-.0006;sc.add(key);
const wall=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.2}));wall.position.z=-1.9;wall.receiveShadow=true;sc.add(wall);

const O=1.1,I=.86,Z=.15,rr=(p,h,r)=>{p.moveTo(-h+r,-h);p.lineTo(h-r,-h);p.quadraticCurveTo(h,-h,h,-h+r);p.lineTo(h,h-r);p.quadraticCurveTo(h,h,h-r,h);p.lineTo(-h+r,h);p.quadraticCurveTo(-h,h,-h,h-r);p.lineTo(-h,-h+r);p.quadraticCurveTo(-h,-h,-h+r,-h);return p};
const shp=rr(new T.Shape(),O,.1);shp.holes.push(rr(new T.Path(),I,.04));
const geo=new T.ExtrudeGeometry(shp,{depth:Z,bevelEnabled:true,bevelThickness:.035,bevelSize:.035,bevelOffset:-.035,bevelSegments:6,curveSegments:16});geo.translate(0,0,-Z/2);
const mat=(c,o)=>new T.MeshPhysicalMaterial({color:c,roughness:.42,metalness:0,clearcoat:.55,clearcoatRoughness:.22,envMapIntensity:.62,...o});
const ink=mat(C.k||'#07090a',{roughness:.5,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.5}),aqua=mat('#35bcc5'),white=mat('#ffffff',{roughness:.4});
const ax=new T.Vector3(.86,-.51,0).normalize(),link=(m1,m2)=>{const g=new T.Group(),a=new T.Mesh(geo,m1),b=new T.Mesh(geo,m2);[a,b].forEach(m=>m.castShadow=true);
  a.position.set(-.61,.335,0);a.rotation.z=.07;b.position.set(.61,-.335,0);b.quaternion.setFromAxisAngle(ax,.36).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-.052));g.add(a,b);return{g,a,b}};
// 角から口を開けられる四角。open(0)=閉じた四角、open(1)=線が全部ほどけて消える
const openable=mat=>{
  const oc=O-.1,ic=I-.04,st=[],fan=(sx,sy,a0,a1)=>{for(let j=0;j<=8;j++){const a=(a0+(a1-a0)*j/8)*Math.PI/180,c=Math.cos(a),n=Math.sin(a);st.push([sx*oc+.1*c,sy*oc+.1*n,sx*ic+.04*c,sy*ic+.04*n])}};
  fan(1,-1,-45,-90);st.push([ic,-O,ic,-I],[-ic,-O,-ic,-I]);fan(-1,-1,-90,-180);st.push([-O,-ic,-I,-ic],[-O,ic,-I,ic]);fan(-1,1,180,135);
  const len=[0];for(let j=1;j<st.length;j++){const a=st[j-1],b=st[j];len[j]=len[j-1]+Math.hypot(a[0]+a[2]-b[0]-b[2],a[1]+a[3]-b[1]-b[3])/2}
  const L=len.at(-1),pr=[],w=O-I,hz=(Z+.07)/2,r=.035;
  for(const [cu,cz,a0] of [[w-r,hz-r,0],[r,hz-r,90],[r,r-hz,180],[w-r,r-hz,270]])for(let j=0;j<=5;j++){const a=(a0+j*18)*Math.PI/180;pr.push([(cu+r*Math.cos(a))/w,cz+r*Math.sin(a),Math.cos(a),Math.sin(a)])}
  const K=pr.length,S=st.length,per=S*K+K,pos=new Float32Array(per*6),nor=new Float32Array(per*6),idx=[];
  for(let h=0;h<2;h++){const o=h*per,t=(a,b,c)=>h?idx.push(a,c,b):idx.push(a,b,c);
    for(let j=0;j<S-1;j++)for(let k=0;k<K;k++){const k2=(k+1)%K,a=o+j*K+k,b=o+j*K+k2,c=a+K,d=b+K;t(a,b,c);t(b,d,c)}
    for(let k=1;k<K-1;k++)t(o+S*K,o+S*K+k+1,o+S*K+k)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setIndex(idx);
  const m=new T.Mesh(g,mat);m.castShadow=true;m.frustumCulled=false;let last=-1,lx=0,ly=0;const base=new Float32Array(pos.length);
  m.stretch=(x,y)=>{if(x===lx&&y===ly)return;lx=x;ly=y;for(let e=0;e<pos.length;e+=3){pos[e]=base[e]+Math.sign(base[e])*x;pos[e+1]=base[e+1]+Math.sign(base[e+1])*y}g.attributes.position.needsUpdate=true};
  m.open=v=>{m.shown=v<.995;if(Math.abs(v-last)<1e-4)return;last=v;const cut=v*L;let q=0;while(q<S-2&&len[q+1]<=cut)q++;
    const f=Math.min(1,(cut-len[q])/(len[q+1]-len[q])),cs=st[q].map((x,n)=>x+(st[q+1][n]-x)*f);
    const tx=st[q+1][0]+st[q+1][2]-st[q][0]-st[q][2],ty=st[q+1][1]+st[q+1][3]-st[q][1]-st[q][3],tl=Math.hypot(tx,ty)||1;
    const put=(h,n,x,y,z,nx,ny,nz)=>{const e=(h*per+n)*3;if(h){[x,y]=[-y,-x];[nx,ny]=[-ny,-nx]}pos[e]=x;pos[e+1]=y;pos[e+2]=z;nor[e]=nx;nor[e+1]=ny;nor[e+2]=nz};
    for(let h=0;h<2;h++){for(let j=0;j<=S;j++){const c=j===S||len[j]<cut?cs:st[j],dx=c[0]-c[2],dy=c[1]-c[3],dl=Math.hypot(dx,dy);
      for(let k=0;k<K;k++){const p=pr[k];j===S?put(h,j*K+k,c[2]+dx*p[0],c[3]+dy*p[0],p[1],-tx/tl,-ty/tl,0):put(h,j*K+k,c[2]+dx*p[0],c[3]+dy*p[0],p[1],dx/dl*p[2],dy/dl*p[2],p[3])}}}
    base.set(pos);lx=ly=0;g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true};
  m.open(0);return m};
const A=link(ink,aqua);sc.add(A.g);A.a.visible=false;const a0={p:A.a.position.clone(),q:A.a.quaternion.clone()};
// K=黒い枠(次のページの縁になる)、paper=枠の中の紙
const K=openable(ink);sc.add(K);
const paper=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:AQUA}));paper.position.z=-.04;paper.visible=false;K.add(paper);const page=$('.say');
const fill=new T.Mesh(new T.PlaneGeometry(I*2+.05,I*2+.05),new T.MeshBasicMaterial({color:AQUA,transparent:true,opacity:0}));A.b.add(fill);

// 案ごとの脇役
const X=new T.Group();sc.add(X);let grid=null,rings=[],mates=[];const LENS=$('.lens');
if(V===3)mates=C.m.map(c=>mat(new T.Color(c).multiplyScalar(c==='#ffffff'?1:.85))).map(c=>{const m=new T.Mesh(geo,c);m.castShadow=true;X.add(m);return m});
if(V===4){grid=new T.InstancedMesh(geo,mat('#c9ced1',{roughness:.6,clearcoat:.2}),260);grid.castShadow=true;grid.frustumCulled=false;X.add(grid)}
if(V===5)for(let j=0;j<11;j++){const c=new T.Color('#a9b0b4').lerp(new T.Color('#e4e8ea'),Math.pow(1-j/10,1.6)).multiplyScalar(.62),r=openable(mat(c,{envMapIntensity:.35,clearcoat:.3}));r.castShadow=false;rings.push(r);X.add(r)}
if(!SQ){aqua.visible=false;A.b.castShadow=false;mates.forEach(o=>{o.material.visible=false;o.castShadow=false});if(C.v==='win')ink.transparent=true}
const o3=new T.Object3D();
// s がスクロールで動く値、i が登場、m がマウス
const s={k:0,go:0,fill:0,o:0,x:0,y:0,p:0},i={v:0},m={x:0,y:0,tx:0,ty:0};let W=1,H=1,P;
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){m.tx=e.clientX/innerWidth-.5;m.ty=e.clientY/innerHeight-.5}},{passive:true});
const size=()=>{W=pin.clientWidth;H=pin.clientHeight;re.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
  const u=2*D*Math.tan(Math.PI/12)/H,sp=small.matches,top=sp?$('.lead').offsetTop+$('.lead').offsetHeight:72;
  const cx=sp?.5:.735,cy=sp?(top+H)/2/H:.47,k=(sp?Math.min(W*.8/3.5,(H-top)*.76/2.9):Math.min(W*.4/3.4,H*.62/2.9))*u;
  P={x:(cx-.5)*W*u,y:(.5-cy)*H*u,k,c1:(sp?W*.86/3.5:Math.min(W*.42/3.4,H*.72/2.9))*u*.5};
  const F=sp?10:16;const E=sp?5:8;Object.assign(P,{T:-E,c2:F*u/.24,hx:(W/2+F+E)*u,hy:(H/2+F+E)*u,pw:W+2*E});
  const at=(x,y)=>[(x-.5)*W*u,(.5-y)*H*u];P.u=u;P.w=W;P.h=H;
  if(V===2){[P.x,P.y]=at(sp?.5:.56,sp?.47:.5);P.k=(sp?W*1.02/3.5:Math.min(W*.62/3.5,H*.98/2.9))*u}
  if(V===3){const c=sp?(NT?[[.25,.27],[.75,.27],[.25,.75],[.75,.75]]:[[.25,.215],[.75,.215],[.25,.85],[.75,.85]]):[.125,.375,.625,.875].map(x=>[x,NT?.52:.36]),w=c.map(([x,y])=>at(x,y));P.k=(sp?Math.min(W*(NT?.34:.3),H*.17):Math.min(W*(NT?.17:.15),H*(NT?.42:.34)))/2.2*u;[P.x,P.y]=w[2];P.m=[w[1],w[3]];a0.p.set((w[0][0]-w[2][0])/P.k,(w[0][1]-w[2][1])/P.k,0)}
  if(V===4){const n=sp?W/3.6:H/5.2,cs=n*u;[P.x,P.y]=at(sp?.5:.7,sp?.735:.5);P.k=n*1.85/3.5*u;P.cs=cs;P.cells=[];const nx=Math.ceil(W/n)+2,ny=Math.ceil(H/n)+2;
    for(let a=-nx;a<=nx;a++)for(let b=-ny;b<=ny;b++){const x=(a+.5)*cs,y=(b+.5)*cs,sx=(P.x+x)/u+W/2,sy=H/2-(P.y+y)/u;if((Math.abs(a+.5)<1&&Math.abs(b+.5)<1)||sx<-n||sx>W+n||sy<-n||sy>H+n)continue;if(sp?sy<H*.5:sx<W*.47)continue;P.cells.push([x,y,a,b])}
    grid.count=Math.min(260,P.cells.length)}
  if(V===5){[P.x,P.y]=at(.5,sp?.4:.45);P.k=(sp?W*.4/3.5:H*.3/2.9)*u}
  if(V===7){[P.x,P.y]=at(.5,sp?.49:.5);P.k=(sp?W*.78/3.5:Math.min(W*.3/3.5,H*.44/2.9))*u}
  if(V===8){[P.x,P.y]=at(sp?.3:.45,sp?.36:.44);P.k=(sp?W*1.0/3.5:Math.min(W*.5/3.5,H*.74/2.9))*u}
  if(V===6){P.k=(sp?W*.98/3.5:Math.min(W*.4/3.5,H*.74/2.9))*u;P.lx=(sp?.13:.24)*W*u;[P.x,P.y]=at(sp?.34:.3,sp?.27:.43)}
  page.style.setProperty('--t',-E+'px');page.style.width=P.pw+'px';page.style.height=H+2*E+'px'};
const e0=new T.Euler(),q0=new T.Quaternion(),q1=new T.Quaternion(),v0=new T.Vector3(),v1=new T.Vector3();
const lerp=T.MathUtils.lerp,ss=T.MathUtils.smoothstep;
const p0=new T.Vector3(),p1=new T.Vector3(),q2=new T.Quaternion(),q3=new T.Quaternion(),e1=new T.Euler();if(PV)document.head.insertAdjacentHTML('beforeend','<style>html{scrollbar-width:none}</style>');
const BASE=new T.Color(C.g||C.world).multiplyScalar(.8);const ID=new T.Quaternion(),idle=(t,x)=>{e1.set(.1+Math.sin(t*.6)*.1,-.35+x*.35+Math.sin(t*.5)*.2,.12);return q3.setFromEuler(e1)};
const px=(x,y)=>{p1.set(x,y,.11).applyMatrix4(K.matrixWorld).project(cam);return[(p1.x+1)*W/2,(1-p1.y)*H/2]};
const extras=(t,g,k)=>{X.position.copy(A.g.position);
  if(V===3)mates.forEach((o,j)=>{o.position.set(P.m[j][0],P.m[j][1]+(j?-1:1)*0+(1-2*j)*H*P.u*1.1*s.p*(1),0).sub(X.position);o.scale.setScalar(P.k*(.35+.65*i.v));o.rotation.set(-.2+Math.sin(t*.5+j*2)*.25,(j?-.5:.6)+Math.sin(t*.55+j)*.5,.1-j*.2)});
  if(V===4){const r=k/P.k;for(let n=0;n<grid.count;n++){const c=P.cells[n],w=Math.sin(t*.9-(c[2]*.55+c[3]*.7));o3.position.set(c[0]*r,c[1]*r,0);o3.rotation.set(w*.1,w*.16,0);o3.scale.setScalar(P.cs*.74/2.2*r);o3.updateMatrix();grid.setMatrixAt(n,o3.matrix)}grid.instanceMatrix.needsUpdate=true}
  if(V===5)rings.forEach((o,j)=>{const z=.9+j*.86,h=(D-z)*Math.tan(Math.PI/12),c=(D-z)*.062,f=.4+j*.066,as=Math.max(.72,Math.min(W/H,1.6));o.stretch(Math.max(0,h*f*as/c-1.1),Math.max(0,h*f/c-1.1));o.scale.setScalar(c);const l=1-j/12;o.position.set((P.x+m.x*.6)*0+m.x*l*.8,-m.y*l*.6,z);o.rotation.z=(10-j)*(.085+.03*Math.sin(t*.35))+Math.sin(t*.3)*.05+g*(10-j)*.12})};
const lensClip=()=>{const c=[[-I,I],[I,I],[I,-I],[-I,-I]].map(([x,y])=>{p1.set(x,y,0).applyMatrix4(A.b.matrixWorld).project(cam);return`${(p1.x+1)*W/2}px ${(1-p1.y)*H/2}px`});LENS.style.clipPath=`polygon(${c.join()})`};
// 4つの四角の内側だけに映像を映す
const winClip=()=>{WIN.style.clipPath='path("'+[A.b,K,...mates].map(o=>[[-I,I],[I,I],[I,-I],[-I,-I]].map(([x,y],n)=>{p1.set(x,y,0).applyMatrix4(o.matrixWorld).project(cam);return(n?'L':'M')+((p1.x+1)*W/2).toFixed(1)+' '+((1-p1.y)*H/2).toFixed(1)}).join('')+'Z').join('')+'")'};
let still='';const draw=t=>{{const go=!!tl&&tl.progress()>.0005;paint?.(go)}if(ONE){const go=!!tl&&tl.progress()>.0005;ONE.style.visibility=go?'hidden':'visible';ONE.parentNode.classList.toggle('cut',go);tl0.over=s.p>=1;if(BZ){if(tl0.over)ONE.paused||ONE.pause();else ONE.paused&&ONE.play().catch(()=>{})}}if(C.to==='page'){page.style.visibility='visible';page.style.opacity=1;page.style.transform=`translate(${P.T}px,${P.T}px)`;return}m.x+=(m.tx-m.x)*.06;m.y+=(m.ty-m.y)*.06;const g=s.go,n=i.v;
  // 最初はゆっくり揺れ、スクロールで水色の四角が正面を向いて近づいてくる
  e0.set(-.2+Math.sin(t*.55)*.07+m.y*.35,.5+Math.sin(t*.42)*.13+m.x*.6-(1-n)*3.4,Math.sin(t*.35)*.03);if(V===3){e0.set(0,-(1-n)*2,0);e1.set(-.25+Math.sin(t*.7)*.18,t*.35%6.283,.1);A.b.position.set(0,0,0);const w=ss(g,0,.12);e1.y=.3+Math.sin(t*.6)*.45;A.b.quaternion.setFromEuler(e1);e1.set(.2+Math.sin(t*.5)*.2,-.3+Math.sin(t*.47)*.45,-.08);a0.q.setFromEuler(e1)}
  if(V===4)e0.set(-.12+Math.sin(t*.55)*.12+m.y*.3,.35+Math.sin(t*.42)*.4+m.x*.6-(1-n)*3.4,Math.sin(t*.35)*.06);
  if(V===6)e0.set(-.06+Math.sin(t*.5)*.05,.16+Math.sin(t*.37)*.1-(1-n)*2,Math.sin(t*.3)*.03);
  q0.setFromEuler(e0);
  q1.copy(A.b.quaternion).invert();q0.slerp(q1,ss(g,0,.62));A.g.quaternion.copy(q0);
  // 近づくほど陰影を抜き、ロゴと同じ平らな水色に重ねる
  const f=ss(g,.12,.6);aqua.color.copy(BASE).multiplyScalar(1-f);aqua.emissive.copy(AQUA).multiplyScalar(f);aqua.envMapIntensity=.62*(1-f);aqua.clearcoat=.55*(1-f);aqua.specularIntensity=1-f;
  const k=lerp(P.k,1,g)*(.35+.65*n);A.g.scale.setScalar(k);
  v0.set(P.x,P.y+Math.sin(t*.7)*.05*(1-g),0);if(V===6){v0.x+=Math.sin(t*.45)*P.lx+m.x*2;v0.y+=Math.sin(t*.63)*.06*H*P.u}v1.copy(A.b.position).multiplyScalar(k).applyQuaternion(q0).negate();A.g.position.copy(v0).lerp(v1,ss(g,0,.6));
  cam.position.z=lerp(D,.75,g);fill.material.opacity=s.fill;const full=g>.985;A.g.visible=!full&&(SQ||C.v==='win');wall.material.opacity=.2*(full?.8:1-ss(g,.1,.5));sc.background=full&&C.to!=='sea'?AQUA:null;X.visible=!full;if(!full)extras(t,g,k);
  if(full)cam.position.z=D;K.open(s.o);const x=s.x,y=s.y;
  if(!full){ // 画面上の位置と大きさで決めてから、水色の面のすこし手前に置く
    const cz=cam.position.z;p0.copy(a0.p).multiplyScalar(k).applyQuaternion(q0).add(A.g.position);const r=D/Math.max(.2,cz-p0.z);
    q2.copy(q0).multiply(a0.q).slerp(idle(t,x),x);const d=lerp(cz-a0.p.z,cz-(.6*cz/D+.08),ss(x,0,.3))/D;
    K.stretch(0,0);K.position.set(p0.x*r*(1-x)*d,p0.y*r*(1-x)*d,cz-d*D);K.scale.setScalar(lerp(k*r,P.c1,ss(x,0,.55))*d*(SQ||C.v==='win'?1:Math.max(.0001,s.k)));K.quaternion.copy(q2);paper.visible=false;page.style.visibility='hidden';wall.material.opacity=(V===5||V===6?0:V===4?.26:.2)*(1-ss(g,.1,.5));
  }else{ // 枠が画面の端まで広がり、中がそのままページになる
    const c=lerp(P.c1,P.c2,y),ex=Math.max(0,lerp(1.1*P.c1,P.hx,y)/c-1.1),ey=Math.max(0,lerp(1.1*P.c1,P.hy,y)/c-1.1),done=y>.999,ix=I+ex,iy=I+ey;
    K.stretch(ex,ey);K.position.set(0,0,0);K.scale.setScalar(c);K.quaternion.copy(idle(t,1)).slerp(ID,ss(y,0,.7));if(OP){OP.draw(opt.v,t,P.c1);paper.visible=false}
    paper.visible=y>0&&!done;paper.scale.set(ix*2+.06,iy*2+.06,1);paper.material.color.copy(AQUA).lerp(PAPER,ss(y,0,.12));if(done)sc.background=PAPER;
    // 文字のページを、枠の内側にぴったり重ねる
    K.updateMatrixWorld();cam.updateMatrixWorld();const c0=px(-ix,iy),c3=px(ix,iy),c4=px(-ix,-iy),w1=Math.hypot(c3[0]-c0[0],c3[1]-c0[1]),h1=Math.hypot(c4[0]-c0[0],c4[1]-c0[1]),z=w1/P.pw,a=(c3[0]-c0[0])/P.pw,b=(c3[1]-c0[1])/P.pw;
    page.style.visibility=y>.01?'visible':'hidden';page.style.setProperty('--ch',done?'100%':h1/z+'px');page.style.opacity=ss(y,.03,.16);
    page.style.transform=done?`translate(${P.T}px,${P.T}px)`:`matrix(${a},${b},${-b},${a},${c0[0]},${c0[1]})`;page.style.clipPath=done?'none':`polygon(0 0,100% 0,100% ${h1/z}px,0 ${h1/z}px)`;
    wall.material.opacity=0;
  }
  const n1=full?ss(y,0,.6):0;ink.envMapIntensity=lerp(.5,.06,n1);ink.clearcoat=.35*(1-n1);ink.specularIntensity=lerp(1,.15,n1);
  if(!SQ&&C.v==='win')ink.opacity=full?1:s.k;K.castShadow=!full&&SQ;K.visible=SQ||(full&&s.y<.999)||!full&&(s.k>.001||C.v==='win');
  wall.position.z=-1.5*Math.max(k,.3);const key=full&&s.y>.999?W+'x'+H:'';if(!key||key!==still)re.render(sc,cam);still=key;if(LENS&&!full)lensClip();if(WIN&&!full)winClip()};
const works=$('.works');gsap.ticker.add(()=>{const wt=works.getBoundingClientRect().top,p=wt<=(small.matches?64:72);hd.classList.toggle('away',!p&&wt<H-24);if(p!==hd.classList.contains('past'))hd.classList.toggle('past',p)});
let seen=true;new IntersectionObserver(a=>seen=a[0].isIntersecting).observe($('.stage'));gsap.ticker.add(t=>{if(seen&&P)draw(t);BZ?.tick()});window.__tl=()=>tl;

// ---------- スクロール ----------
let tl,DR=null;const build=()=>{tl?.scrollTrigger?.kill();DR?.scrollTrigger?.kill();DR?.kill();tl?.kill();gsap.set('.hd,.ch,.lead,.pn',{clearProps:'transform,opacity,visibility,clipPath'});Object.assign(s,{k:0,go:0,fill:0,o:0,x:0,y:0,p:0});size();
  const l1=[],l2=[];$$('h1').forEach(h=>$$('.line',h).forEach((l,j)=>$$('.ch',l).forEach((c,n)=>((j?l2:l1)[n]??=[]).push(c))));
  tl=gsap.timeline({...(NEWH?{paused:true}:{scrollTrigger:{trigger:'.stage',start:'top top',end:'bottom bottom',scrub:FEEL.scrub}}),defaults:{ease:'none'},onUpdate:()=>{if(C.to==='page'){hd.classList.toggle('paged',tl.time()>1);return}hd.classList.toggle('on-aqua',!C.to&&s.fill>.9&&s.y<.5);hd.classList.toggle('paged',C.to==='sea'?s.y>.4:s.fill>.5);}});
  l1.forEach((c,n)=>tl.to(c,{[V===8?'xPercent':'yPercent']:V===8?135:-125,duration:.9,ease:'power2.in'},n*.055));l2.forEach((c,n)=>tl.to(c,{[V===8?'xPercent':'yPercent']:V===8?135:-125,duration:.9,ease:'power2.in'},.18+n*.055));
  if(!SQ)tl.to(s,{k:1,duration:1,ease:'power3.out'},1.05);
  if(V===3)tl.to(s,{p:1,duration:1.2,ease:'power2.in'},.1).to('.pn',{yPercent:j=>(j%2?-101:101)*(small.matches?2:1),duration:C.crack?.95:1.2,ease:'power2.in',stagger:C.crack?.1:0},C.crack?.3:.1);
  if(C.crack)tl.fromTo('.pn',{clipPath:'inset(0px 0px 0px 0px)'},{clipPath:small.matches?'inset(3px 3px 3px 3px)':'inset(0px 5px 0px 5px)',duration:.3,ease:'power2.out'},0);
  tl.to(hd,{autoAlpha:0,duration:.2},.1);if(C.to==='page'){tl.to(hd,{autoAlpha:1,duration:.25},1.3);tl.to({},{duration:.45});tl.progress(tl.scrollTrigger.progress);return}
  tl
    .to('.lead',{y:small.matches?0:-90,autoAlpha:0,duration:small.matches?.3:.8,ease:'power1.in'},0)
    .to(s,{go:1,duration:2.3,ease:'power2.inOut'},.1).to(s,{fill:1,duration:.75,ease:'power1.inOut'},1.05)
    .to(s,{o:V===3?0:.44,duration:.45,ease:'power2.out'},0).to(s,{x:1,duration:.95,ease:'power2.inOut'},.3).to(s,{o:0,duration:.5,ease:'power2.inOut'},.95)
    .to(s,{y:1,duration:1.5,ease:'power1.inOut'},2.35)
    .to(hd,{autoAlpha:1,duration:.25},3.8).to({},{duration:.55});BZ?.add(tl);
  if(NEWH){const e=tl.duration();window.__next=(tl.labels.s1-.05-T0)/(e-T0);DR=gsap.fromTo(tl,{time:T0},{time:e,duration:1,ease:'none',immediateRender:false,scrollTrigger:{trigger:'.stage',start:'top top',end:'bottom bottom',scrub:FEEL.scrub}});if(opened){DR.progress(DR.scrollTrigger.progress);tl.time(T0+(e-T0)*DR.scrollTrigger.progress)}else tl.time(TS);return}
  tl.progress(tl.scrollTrigger.progress)};

// オープニング。触ったら早送り。ほかのページから戻ったときと、途中の場所へ来たときは出さない
function open(){const skip=matchMedia('(prefers-reduced-motion:reduce)').matches||location.hash==='#works'||['hp'].includes(qs.get('at'))||(document.referrer.startsWith(location.origin)&&!/_phone|_tan/.test(document.referrer));
  const fin=()=>{opened=true;OP?.done();OP=null;tl.time(T0);root.classList.add('opd');root.classList.contains('mo')||lenis.start()};if(skip){fin();return}
  lenis.stop();OP=opening(19,{T,sc,K,geo,mat,ink,openable,idle,get:()=>P});const g=gsap.timeline({onComplete:()=>{opened=true;root.classList.add('opd');root.classList.contains('mo')||lenis.start()}});
  g.to(opt,{v:OP.dur,duration:OP.dur,ease:'none'},.15).add(()=>{OP?.done();OP=null}).to({p:0},{p:1,duration:1.45,ease:'power2.inOut',onUpdate(){const p=this.targets()[0].p;tl.time(TS+(T0-TS)*p)}});window.__op=g;if(qs.has('hold'))g.pause();
  const fast=()=>g.timeScale(3.5);['wheel','touchmove','keydown','pointerdown'].forEach(n=>addEventListener(n,fast,{once:true,passive:true}))}
await document.fonts.ready;lenis.scrollTo(0,{immediate:true,force:true});scrollTo(0,0);build();if(PV||NEWH){i.v=1}else lenis.stop();if(NEWH){root.classList.add('blt');open()}
if(!PV&&!NEWH)gsap.timeline({defaults:{ease:'main'},onComplete:()=>root.classList.contains('mo')||lenis.start()})
  .to(i,{v:1,duration:2,ease:'expo.out'},.05)
  .fromTo('h1 .ch',{[V===8?'xPercent':'yPercent']:V===8?-135:115},{[V===8?'xPercent':'yPercent']:0,duration:1.05,stagger:j=>(j%14)*.035},.2)
  .fromTo('.lead>*',{y:28,autoAlpha:0},{y:0,autoAlpha:1,duration:.9,stagger:.1,ease:'power3.out'},.7)
  .fromTo('.hd>*',{y:-20,autoAlpha:0},{y:0,autoAlpha:1,duration:.8,stagger:.07,ease:'power3.out'},.7);
$$('.im').forEach(e=>gsap.from(e,{clipPath:'inset(100% 0% 0% 0%)',duration:1.3,ease:'main',scrollTrigger:{trigger:e.parentNode,start:'top 82%'}}));

let w=0,h=0,to;new ResizeObserver(()=>{const x=pin.clientWidth,y=pin.clientHeight;if(!w){w=x;h=y;return}if(x===w&&Math.abs(y-h)<120)return;w=x;h=y;clearTimeout(to);to=setTimeout(()=>{build();ScrollTrigger.refresh()},150)}).observe(pin);
window.__go=p=>{const r=(DR||tl).scrollTrigger;lenis.scrollTo(r.start+(r.end-r.start)*p,{immediate:true,force:true})};window.__ready=1;window.__from=(tl.labels.s0-.1)/tl.duration();
window.__seek=p=>{lenis.stop();const r=(DR||tl).scrollTrigger;scrollTo(0,r.start+(r.end-r.start)*p);ScrollTrigger.update();r.getTween()?.progress(1);DR?tl.time(T0+(tl.duration()-T0)*p):tl.progress(p)};
}

// ほかのページから「実績」へ来たとき。高さが決まるまで何度か合わせ、触ったらやめる
if(location.hash==='#works'){let off=false;['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>off=true,{once:true,passive:true}));const go=()=>{if(off)return;const w=document.querySelector('#works'),y=w.getBoundingClientRect().top+scrollY;window.__lenis?(window.__lenis.resize(),window.__lenis.scrollTo(y,{immediate:true,force:true})):scrollTo(0,y)};const t=setInterval(()=>{if(!window.__ready)return;clearInterval(t);[0,150,400,800,1300].forEach(d=>setTimeout(go,d))},60)}
