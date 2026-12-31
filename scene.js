// 4つの事業の見せ方の案。?f= 2=色 3=はみ出す 4=全画面を行き来 5=黒い映画館 6=まわりに増える 7=画面を半分ずつ 8=全部
const HEAD=[['無難なサイトは、','つくらない。'],['AI で、あらたな','エンタメをつくりだす。'],['いまの広告を、','もっと安く、早く。'],['無難な投稿は、','つくらない。']];
const INK='#111415',W0='#f6f7f7';
const BOLD=[['#ff5c38',INK],['#0b1f4b','#fff'],['#3fc1c9',INK],['#f8cddd',INK]],SOFT=[['#ffd8c8',INK],['#cfdcff',INK],['#c4eeee',INK],['#f3e3f7',INK]],WHITE=Array(4).fill([W0,INK]),BLACK=Array(4).fill(['#0a0c0f','#fff']);
const PAL={2:BOLD,3:WHITE,4:WHITE,5:BLACK,6:WHITE,7:SOFT,8:BOLD};
// 各場面の 窓(r)・題名(t)・説明(d)の置き場所。lite=上のバーを白くする
function layout(f,W,H,sp){
  const G=Math.min(56,Math.max(16,W*.028)),R=14,r=(x,y,width,height,borderRadius=R)=>({x,y,width,height,borderRadius}),t=(x,y,fs)=>({x,y,fs}),d=(x,y,w)=>({x,y,w});
  if(sp){const w=W-2*G,F=[.116,.0915,.106,.116].map(k=>k*W*FK),th=n=>F[n]*2.4;
    const top=n=>({t:t(G,78,F[n]),d:d(G,78+th(n)+12,w)}),low=(n,y)=>({t:t(G,y,F[n]),d:d(G,y+th(n)+14,w)});
    if(f===2)return[{r:r(G,304,w,H-304+20),...top(0)},{r:r(G,78,w,H*.5),...low(1,78+H*.5+26)},{r:r((W-(H-346)*.62)/2,322,(H-346)*.62,H-346),...top(2)},{r:r(G,78,w,w+64),...low(3,78+w+64+24)}];
    if(f===3||f===8){const h=H*.62,b=W-6;return[{r:r(W*.12,308,W,H-288),...top(0)},{r:r(-10,-10,W+20,h+10,0),...low(1,h-F[1]*1.2),lite:1},{r:r(W*.28,154,W*.72-G,H*.65),t:t(G,100,F[2]),d:d(G,154+H*.65+18,w)},{r:r(-32,84,b,b+64),...low(3,84+b+64-F[3]*1.2)}]}
    if(f===5){const h=H*.6,b=w;return[{r:r(G,80,w,h-20),...low(0,80+h)},{r:r(-4,80,W+8,h,0),...low(1,80+h-F[1]*1.2)},{r:r(W*.17,80,W*.66,h-20),...low(2,80+h)},{r:r(G,80,b,b+64),...low(3,80+b+64-F[3]*1.2)}].map(o=>({...o,lite:1}))}
    if(f===7)return[{r:r(0,H*.385,W,H*.615,0),...top(0)},{r:r(0,64,W,H*.52,0),...low(1,64+H*.52+26)},{r:r(W*.3,340,W*.7,H-340,0),...top(2)},{r:r(0,H-W-64,W,W+64,0),...top(3)}];
    const y=214,A=H-y-150,bd=n=>({t:t(G,78,F[n]),d:d(G,H-126,w)}),aw=A*.62;
    return[{r:r(G,y,w,A),...bd(0)},{r:r(G,y+(A-w*.72)/2,w,w*.72),...bd(1)},{r:r((W-aw)/2,y,aw,A),...bd(2)},{r:r(G,y,w,Math.min(A,w+64)),...bd(3)}]}
  const mid=(n,x=G,k=.047)=>{const s=[1,.862,.957,1][n]*k*W*FK;return{t:t(x,H/2-s*2.1,s),d:d(x,H/2-s*2.1+s*2.4+22,W*.29)}},ah=H-124;
  const A={x:W*.45,w:W*.55-G,y:92,h:H-92-32},fit=(q,e=0)=>{let w=A.w,h=w/q+e;if(h>A.h){h=A.h;w=(h-e)*q}return r(A.x+(A.w-w)/2,A.y+(A.h-h)/2,w,h)};
  const base=[fit(1.6,34),fit(16/9),fit(.6),fit(1,64)];
  if(f===2){const s=.05*W,aw=ah*.62,c=W*.6,g=ah-64;return[{r:r(W*.44,92,W*.56-G,H-92-32),...mid(0,G,.05)},{r:r(G,104+s*2.4+34,W-2*G,H,R),t:t(G,98,s),d:d(W*.69,108,W*.31-G)},{r:r(c-aw/2,92,aw,ah),t:t(G,H*.5-s*1.5,Math.min(s,(c-aw/2-2*G)/8.5)),d:d(c+aw/2+G,H*.62,Math.min(W*.24,W-c-aw/2-2*G))},{r:r(G,92,g,ah),...mid(3,G+g+W*.06,Math.min(.055,(W-2*G-g-W*.06)/7.7/W))}]}
  if(f===3||f===8){const b=.076*W,s=.066*W,h=H*.68,gw=W*.55,y2=H*.2,y3=Math.max(196,H*.27);return[{r:r(W*.455,120,W*.72,W*.45+34),t:t(G,112,.054*W),d:d(G,112+.054*W*2.4+22,W*.27)},{r:r(-20,-20,W+40,h+20,0),t:t(G,h-b*1.2,b),d:d(W*.8,h+26,W*.2-G),lite:1},{r:r(W*.44,96,W*.38,H*1.1),t:t(G,y2,s),d:d(G,y2+s*2.4+26,W*.29)},{r:r(-W*.04,96,gw,gw+64),t:t(W*.465,y3,s),d:d(W*.55,y3+s*2.4+26,W*.29)}]}
  if(f===5){const h=H-88-Math.max(96,H*.15),s=.062*W,y=H-G-s*2.4,dd=d(W*.72,H-G-112,W*.28-G),h0=y-84-18,w0=Math.min(W*.8,h0*1.9),w1=Math.min(W*.86,h*2),a=ah*.62,g=ah-64,m=.047*W;return[{r:r((W-w0)/2,84,w0,h0),t:t(G,y,s),d:dd},{r:r((W-w1)/2,84,w1,h),t:t(G,y,s),d:dd},{r:r((W-a)/2,92,a,ah),t:t(G,H/2-m*1.2,m*1.05),d:d((W+a)/2+G*1.4,H/2-30,Math.min(W*.24,(W-a)/2-2.6*G))},{r:r((W-g)/2,92,g,ah),t:t(G,H/2-m*1.2,m*1.15),d:d((W+g)/2+G,H/2-30,(W-g)/2-2*G)}].map(o=>({...o,lite:1}))}
  if(f===7){const s=.05*W*FK,g=H-72-64;return[{r:r(W*.44,72,W*.56,H-72,0),...mid(0)},{r:r(0,H*.45,W,H*.55,0),t:t(G,96,s),d:d(W*.69,106,W*.31-G)},{r:r(0,72,W*.4,H-72,0),...mid(2,W*.45,.058)},{r:r(W-g,72,g,H-72,0),...mid(3,G,Math.min(.05,(W-g-2*G)/7.7/W))}]}
  if(f===6){const c=(o,k,dx=0,dy=0)=>r(o.x+o.width*(1-k)/2+dx,o.y+o.height*(1-k)/2+dy,o.width*k,o.height*k);return[{r:c(base[0],.88,W*.03,-H*.02),...mid(0)},{r:c(base[1],.8,0,-H*.09),...mid(1)},{r:c(base[2],.92,W*.025),...mid(2,G,.044)},{r:c(base[3],.88,-W*.03),...mid(3)}]}
  return base.map((q,n)=>({r:q,...mid(n)}))}
// まわりに増えるもの
const PLAY='<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
const EX=[[['ph','<img src="img/migo-sp.jpg" alt="">'],['pcb','<u></u><img src="img/migo.jpg" alt="">']],
  [['th','<img src="img/bridge.jpg" alt="">'+PLAY],['th','<img src="img/tail.jpg" alt="">'+PLAY],['th','<img src="img/s1.jpg" alt="">'+PLAY]],
  [['ad','<img src="img/tail.jpg" alt=""><b>はじめまして、<br>クジラ。</b>'],['ad','<img src="img/city.jpg" alt=""><b>夜景を、<br>ひとりじめ。</b>']],
  [['ph st','<img src="img/tail.jpg" alt=""><s></s>'],['po','<img src="img/bridge.jpg" alt="">']]];
function exRects(f,n,L,W,H,sp){const q=L[n].r,b=(x,y,w,k)=>({x,y,width:w,height:w*k}),P=2.08;
  if(sp){if(f===6)return[[0,b(W*.4,q.y+q.height-W*.3,W*.64,.66)],[b(-W*.2,q.y+q.height+14,W*.44,.5625),b(W*.27,q.y+q.height+14,W*.44,.5625),b(W*.74,q.y+q.height+14,W*.44,.5625)],[b(q.x-W*.5,q.y+50,W*.46,1.6),b(q.x+q.width+W*.04,q.y+50,W*.46,1.6)],[b(W*.7,q.y+q.height-W*.42,W*.26,P),0]][n];
    return[[0,b(-W*.1,H-W*.42,W*.52,.66)],[b(W*.36,76,W*.29,.5625),b(W*.68,76,W*.29,.5625),0],[b(-W*.16,H*.42,W*.4,1.7),0],[b(W*.74,H*.2,W*.3,P),0]][n]}
  if(f===6)return[[b(q.x-W*.045,q.y+q.height*.36,W*.125,P),0],[0,1,2].map(k=>b(q.x-W*.02+k*W*.2,q.y+q.height+22,W*.185,.5625)),[b(q.x-W*.155,q.y+q.height*.2,W*.14,1.65),b(q.x+q.width+W*.02,q.y+q.height*.16,W*.165,1.65)],[b(q.x+q.width-W*.03,q.y+q.height*.3,W*.12,P),b(q.x+q.width+W*.02,q.y-6,W*.12,1)]][n];
  return[[b(W*.345,H*.56,W*.15,P),0],[b(W*.56,H*.16,W*.13,.5625),b(W*.7,H*.16,W*.13,.5625),b(W*.84,H*.16,W*.13,.5625)],[b(W*.87,H*.24,W*.2,1.7),0],[b(W*.84,H*.56,W*.13,P),0]][n]}
import{SCENES,U,planes}from'./color.js';
import{shape}from'./mode.js';import{FEEL,NEW}from'./feel.js';import{P as CP,PALETTE,CDARK,comp}from'./comp.js';
import{X as TX,paint,grainURL}from'./tex.js';
import{motion}from'./motion.js';import{post}from'./post.js';
import{FK,N,LINES,LABEL,place}from'./font.js';
const STILL=new URLSearchParams(location.search).has('still');
export function setup({$,$$,small,lenis,PV}){
  const CUR=U===4||U===7||CP===2;const f=+(new URLSearchParams(location.search).get('f')||7),root=document.documentElement,box=$('.biz'),hd=$('.hd'),pal=PALETTE||(f===7?SCENES:PAL[f]),hasX=f===6||f===8;root.classList.add('sx','f'+f);
  const txt=$$('.tx article').map(a=>[$('h3',a).textContent,$('p',a).textContent]);
  const heads=c=>'<div class="hs '+c+'"'+(c==='wh'?' aria-hidden="true"':'')+'>'+LINES.map((h,n)=>'<div class="h"'+(c==='wh'?'':' role="heading" aria-level="2" aria-label="'+LABEL[n]+'"')+'>'+h.map(l=>'<span><b>'+l+'</b></span>').join('')+'</div>').join('')+'</div>';
  const uis=$$('.wnd .ui').map(e=>e.outerHTML).join(''),film=(n,p)=>'<div class="fc"><video class="fv" muted loop playsinline preload="'+(STILL?'none':'auto')+'" poster="img/'+p+'.jpg" src="vid/'+n+'.mp4"></video></div>';
  box.innerHTML='<div class="washes" aria-hidden="true">'+pal.map((p,n)=>(CUR&&n?'<b class="cur"></b>':'')+'<i style="background:'+p[0]+'"></i>').join('')+'</div>'+(f===5?'<canvas class="glow" width="32" height="18" aria-hidden="true"></canvas>':'')+heads('ik')+
    '<div class="pl" aria-hidden="true"></div><div class="fw" aria-hidden="true"><div class="fs">'+film('yt','yt')+(CUR?'<u class="cf"></u>':'')+film('ad','ad')+(CUR?'<u class="cf"></u>':'')+'<div class="fc"><canvas class="fv"></canvas></div>'+'</div><div class="shd"></div>'+uis+'<div class="inv">'+heads('wh')+'</div></div>'+
    (hasX?'<div class="exs" aria-hidden="true">'+EX.map(g=>'<div>'+g.map(e=>'<div class="ex '+e[0]+'">'+e[1]+'</div>').join('')+'</div>').join('')+'</div>':'')+
    '<div class="ds">'+txt.map(t=>'<article><h3>'+t[0]+'</h3><div>'+t[1]+'</div></article>').join('')+'</div>';
  $('.u3 strong',box).innerHTML='この夏、<br>島へ。';
  const wash=$$('.washes i',box),fw=$('.fw',box),inv=$('.inv',box),vs=$$('.fv',box),fcs=$$('.fc',box),ui=$$('.fw>.ui',box),shd=$('.shd',box),ds=$$('.ds article',box),ik=$$('.ik .h',box),wh=$$('.wh .h',box),xs=$$('.exs>div',box).map(g=>$$('.ex',g)),glow=$('.glow',box),mg=$('.u1 img',box),pl=$('.pl',box),cur=$$('.cur',box),cf=$$('.cf',box);let PL=null;
  vs.forEach(v=>{if(v.play)v.muted=true});const ln=n=>[...$$('b',ik[n])],lw=n=>[...$$('b',wh[n])];
  const MO=motion({wash,cur,fw,box,pal,ik});let L=[],flips=[],cuts=[],tl0=null,k=0;
  let fk='';const cover=()=>{const w=+gsap.getProperty(fw,'width'),h=+gsap.getProperty(fw,'height'),key=w+'x'+h;if(key===fk)return;fk=key;const s=Math.max(w/1280,h/720);const m=`translate(${(w-1280*s)/2}px,${(h-720*s)*(.5-.32*Math.max(0,Math.min(1,(w/h-1.8)/1.4)))}px) scale(${s})`;fst.style.transform=m};const fst=$('.fs',box);
  const put=(e,q)=>{gsap.set(e,{left:q.x,top:q.y,fontSize:q.fs});e.style.setProperty('--e',q.e||1)};
  return{
    tick(){if(!tl0)return;cover();const now=tl0.time();let n=0;flips.forEach((x,j)=>{if(now>=x)n=j+1});const pn=$('.pin'),pw=pn.clientWidth,ph=pn.clientHeight,hy=hd.offsetHeight/2/ph*100,on=new Map();if(cur.length)for(const e of[...wash.slice(1),...cur]){const v=e.style.getPropertyValue('--y'),[k,o]=shape(v===''?100:+v,pw,ph,hy);on.set(e,o);if(e._k!==k){e._k=k;e.style.clipPath=k}}if(NEW&&cur.length){const all=wash.flatMap((e,j)=>j?[cur[j-1],e]:[e]);let hid=false;for(let j=all.length-1;j>=0;j--){const e=all[j],k=j?e._k:'none',v=hid||k==='inset(100% 0% 0% 0%)'?'hidden':'';if(e._v!==v){e._v=v;e.style.visibility=v}if(k==='none')hid=true}}let onB=null;if(cur.length)for(let j=wash.length-1;j>=0&&onB===null;j--){if(!j||on.get(wash[j]))onB=pal[j][1]==='#fff';else if(on.get(cur[j-1]))onB=CDARK}hd.classList.toggle('lite',onB!==null?onB:!!(L[n]?.lite||pal[n][1]==='#fff'||(f===4&&+gsap.getProperty(shd,'opacity')>.5)));if(MO&&$('.say').style.visibility==='visible'&&$('.stage').getBoundingClientRect().bottom>0)MO.draw(now,n);hd.classList.toggle('aq',pal[n][0]==='#3fc1c9');
      const seen=$('.say').style.visibility==='visible'&&$('.stage').getBoundingClientRect().bottom>0;
      // 見えている間だけ流す。切り替わりの間は前の動画も止めず、次が画面をおおい終わったら止める
      vs.forEach((v,j)=>{if(!v.play)return;const on=seen&&!STILL&&!!cuts[j]&&(j===0||now>=cuts[j][0])&&!(cuts[j+1]&&now>cuts[j+1][1]+.05);if(on)v.paused&&v.play().catch(()=>{});else if(!v.paused){v.pause();if(j===1)v.currentTime=0}});
      if(glow&&seen&&!(k=(k+1)%3)){let a=-1;cuts.forEach((c,j)=>{if(now>(c[0]+c[1])/2)a=j});const s=a<0?mg:vs[a],x=glow.getContext('2d');if(a<0?s.complete:s.readyState>1){x.globalAlpha=.25;x.drawImage(s,0,0,32,18)}}},
    add(tl){tl0=tl;flips=[];cuts=[];const pin=$('.pin'),W=pin.clientWidth,H=pin.clientHeight,sp=small.matches,E=FEEL.E,full={x:0,y:0,width:W,height:H,borderRadius:0},no=q=>({x:-q.x,y:-q.y});L=comp(place(layout(f,W,H,sp),W,H,sp),W,H,sp);
      if(TX>1){const ac=getComputedStyle(root).getPropertyValue('--acc').trim();wash.forEach((e,n)=>paint(e,W,H,pal[n][0],n));cur.forEach(e=>paint(e,W,H,ac,4));cf.forEach(e=>paint(e,1280,720,ac,4));if(!root.style.getPropertyValue('--gr'))root.style.setProperty('--gr','url('+grainURL()+')');const wk=$('.paperbg')||$('.works');paint(wk,wk.offsetWidth,wk.offsetHeight,'#fbfbfa',2)}
      post(vs[2],L[3].r);mg.src=sp&&CP<2?'img/migo-sp.jpg':'img/migo.jpg';
      gsap.set(inv,{width:W,height:H,...no(L[0].r)});gsap.set(fw,L[0].r);gsap.set(shd,{opacity:0});if(glow)gsap.set(glow,L[0].r);
      L.forEach((o,n)=>{put(ik[n],o.t);put(wh[n],o.t);gsap.set(ik[n],{color:N===3?['#e5341d','#2a3be0','#006f78','#c2187a'][n]:pal[n][1]});gsap.set([...ln(n),...lw(n)],{yPercent:n?115:0});gsap.set(ds[n],{left:o.d.x,top:o.d.y,width:o.d.w,color:pal[n][1],opacity:n?0:1,y:n?26:0});gsap.set(ui[n],{opacity:n?0:1});n&&gsap.set(wash[n],{'--y':100})});
      PL=planes(L,W,H,sp);pl.style.display=PL?'block':'none';if(PL)gsap.set(pl,PL[0]);if(cur.length){gsap.set(cur,{'--y':100});gsap.set(cf,{yPercent:101,opacity:1})}gsap.set(fcs,{yPercent:101});gsap.set(vs,{yPercent:-101});gsap.set(ui[0],{clipPath:'inset(0% 0% 0% 0%)'});
      const X=xs.map((g,n)=>{const q=exRects(f,n,L,W,H,sp);return g.map((e,j)=>{gsap.set(e,{display:q[j]?'block':'none'});if(!q[j])return null;const{x,y,width,height}=q[j];gsap.set(e,{left:x,top:y,width,height,y:n?H*.4:40,opacity:n?0:1});return e}).filter(Boolean)});
      if(X[0]?.length)tl.to(X[0],{y:0,duration:.7,ease:'power2.out'},'-=.6');
      const big=f===4,D=big?1.75:FEEL.D,wipe=CUR||pal.some(p=>p[0]!==pal[0][0]);
      for(let n=1;n<4;n++){tl.addLabel('s'+(n-1),n===1?'-=.3':'-=.35');const t=tl.duration(),q=L[n],m=big?.45:.5;cuts[n-1]=[n===1?t:t+D*.06,t+D*.66];
        tl.to([...ln(n-1)],{yPercent:-115,duration:D*(big?.26:.42),ease:E,stagger:.05},t).to([...lw(n-1)],{yPercent:-115,duration:D*(big?.26:.42),ease:E,stagger:.05},t)
          .to(ds[n-1],{opacity:0,y:-24,duration:.3,ease:'power1.in'},t);
        if(X[n-1]?.length)tl.to(X[n-1],{y:-H*.4,opacity:0,duration:D*.5,ease:'power2.in',stagger:.05},t);
        if(wipe)tl.to(wash[n],{'--y':0,duration:CUR?D*.6:D*.8,ease:E},t+D*(CUR?.32:.08));if(CUR){tl.to(cur[n-1],{'--y':0,duration:D*.6,ease:E},t);if(n>1)tl.to(cf[n-2],{yPercent:0,duration:D*.5,ease:E},t).to(cf[n-2],{opacity:0,duration:.02},t+D*.8)}if(PL)tl.to(pl,{...PL[n],duration:D,ease:E},t);
        if(big){tl.to(fw,{...full,duration:D*.42,ease:E},t).to(inv,{x:0,y:0,duration:D*.42,ease:E},t).to(shd,{opacity:1,duration:D*.2},t+D*.24)
            .to(fw,{...q.r,duration:D*.42,ease:E},t+D*.62).to(inv,{...no(q.r),duration:D*.42,ease:E},t+D*.62).to(shd,{opacity:0,duration:D*.25},t+D*.72)}
        else tl.to(fw,{...q.r,duration:D,ease:E},t).to(inv,{...no(q.r),duration:D,ease:E},t).to(shd,{opacity:f===3||f===5||f===8?1:0,duration:.3},t+D*.6);
        if(glow)tl.to(glow,{...q.r,duration:D,ease:E},t);
        tl.to(ui[n-1],n===1?{clipPath:'inset(0% 0% 100% 0%)',duration:D*(big?.4:.6),ease:E}:{opacity:0,duration:D*.2},t).to([fcs[n-1],vs[n-1]],{yPercent:0,duration:n===1?.01:D*(CUR?.52:.6),ease:E},n===1?t:t+D*(CUR?.24:.06)).to(ui[n],{opacity:1,duration:.25},t+D*(big?.95:.75))
          .to([...ln(n)],{yPercent:0,duration:D*(big?.26:.42),ease:'power2.out',stagger:.05},t+D*(big?.38:m)).to([...lw(n)],{yPercent:0,duration:D*(big?.26:.42),ease:'power2.out',stagger:.05},t+D*(big?.38:m))
          .to(ds[n],{opacity:1,y:0,duration:.35,ease:'power2.out'},t+D*(big?.98:.78));
        if(X[n]?.length)tl.to(X[n],{y:0,opacity:1,duration:D*.6,ease:'power3.out',stagger:.09},t+D*.55);
        flips.push(t+D*(L[n].lite&&!wipe?.7:.76));
        const e=t+D*1.08;tl.to({},{duration:.8},e);if(X[n]?.length)tl.to(X[n],{y:j=>-(18+j*16),duration:.8},e+.15)}
      tl.addLabel('s3','-=.4');MO?.size(W,H,tl.labels);
      const st=$('.stage'),h=(100+FEEL.vh*(tl.duration()-(root.classList.contains('nh')?4.1:0)))+'vh';if(st.style.height!==h){st.style.height=h;ScrollTrigger.refresh()}}
  }}
