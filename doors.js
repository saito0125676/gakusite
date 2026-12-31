// 4枚の戸: 4つの事業がいつも見えていて、1枚ずつ開く
import'./comp.js';
const C=[['#0d3b43','#fff'],['#1a6b75','#fff'],['#3fc1c9','#121312'],['#c9edee','#121312']],STILL=new URLSearchParams(location.search).has('still');
const HEAD=[['無難なサイトは、','つくらない。'],['AI で、あらたな','エンタメをつくりだす。'],['いまの広告を、','もっと安く、早く。'],['無難な投稿は、','つくらない。']],V=[null,['city','city'],['bridge','bridge'],['slow','s1']];
export function setup({$,$$,small}){
  const box=$('.biz'),txt=$$('.tx article').map(a=>[$('h3',a).textContent,$('p',a).textContent]);document.documentElement.classList.add('sx');
  box.innerHTML=C.map((c,n)=>'<section class="pa" style="background:'+c[0]+';color:'+c[1]+'"><div class="in"><h2 aria-label="'+HEAD[n].join('')+'">'+HEAD[n].map(l=>'<span><b>'+l+'</b></span>').join('')+'</h2><p>'+txt[n][1]+'</p><div class="md">'+(V[n]?'<video muted loop playsinline preload="'+(STILL?'none':'auto')+'" poster="img/'+V[n][1]+'.jpg" src="vid/'+V[n][0]+'.mp4"></video>':'<img src="img/migo.jpg" alt="">')+'</div></div><h3 class="lb">'+txt[n][0]+'</h3></section>').join('');
  const pa=$$('.pa',box),inn=$$('.in',box),lb=$$('.lb',box),vs=$$('video',box),h=$$('.in h2',box),p=$$('.in p',box),md=$$('.md',box);let tl0,cut=[];vs.forEach(v=>v.muted=true);
  return{tick(){if(!tl0)return;const now=tl0.time();let a=0;cut.forEach((c,j)=>{if(now>=c)a=j+1});const seen=$('.say').style.visibility==='visible'&&$('.stage').getBoundingClientRect().bottom>0;vs.forEach((v,j)=>{const on=seen&&j+1===a&&!STILL;on?v.paused&&v.play().catch(()=>{}):v.paused||v.pause()})},
    add(tl){tl0=tl;cut=[];const pin=$('.pin'),W=pin.clientWidth,H=pin.clientHeight,sp=small.matches,G=Math.min(56,Math.max(16,W*.028)),top=sp?64:72,th=sp?50:Math.max(84,W*.068),aw=sp?W:W-3*th,ah=sp?H-top-3*th:H-top,E='power3.inOut';
      const rect=(n,a)=>{const s=n*th+(n>a?(sp?ah:aw)-th:0),z=n===a?(sp?ah:aw):th;return sp?{left:0,top:top+s,width:W,height:z+.5}:{left:s,top,width:z+.5,height:ah}};
      const fs=sp?[.112,.0915,.104,.112].map(k=>k*W):[.054,.054,.054,.054].map(k=>k*W),hy=sp?22:40,room=ah-hy-fs[0]*2.4-(sp?142:36);
      const m=[1.6,16/9,.64,1].map((k,n)=>{let hh=sp?room:n===2?ah:n===3?Math.min(ah*.86,aw-G-fs[3]*8.2):room,w=hh*k;if(!sp&&n===2)return[Math.min(w,aw-2*G-fs[2]*8.7),hh];const mx=sp?(n===3?W*.78:W):aw*.66;if(w>mx){w=mx;hh=w/k}return[w,hh]});
      pa.forEach((e,n)=>{gsap.set(e,rect(n,0));gsap.set(inn[n],{width:aw,height:ah,opacity:n?0:1});gsap.set(h[n],{left:G,top:hy,fontSize:fs[n]});gsap.set(md[n],{width:m[n][0],height:m[n][1]});gsap.set(p[n],sp?{left:G,top:hy+fs[n]*2.4+10,width:W-2*G}:{left:G,bottom:G*.9,width:Math.max(aw*.24,Math.min(aw*.34,aw-m[n][0]-2*G))});gsap.set($$('b',h[n]),{yPercent:n?115:0});gsap.set(lb[n],{opacity:n?1:0,...(sp?{left:G,top:0,height:th}:{left:0,top:40,width:th})})});
      const D=1.2;for(let n=1;n<4;n++){tl.addLabel('s'+(n-1),n===1?'-=.3':'-=.35');const t=tl.duration();cut.push(t+D*.35);
        tl.to($$('b',h[n-1]),{yPercent:-115,duration:D*.35,ease:'power2.in',stagger:.04},t).to(inn[n-1],{opacity:0,duration:D*.25},t+D*.6).to(lb[n],{opacity:0,duration:D*.15},t).set(inn[n],{opacity:1},t+D*.12).to(lb[n-1],{opacity:1,duration:D*.2},t+D*.82);
        pa.forEach((e,j)=>tl.to(e,{...rect(j,n),duration:D,ease:E},t));
        tl.fromTo(md[n],{xPercent:sp?0:22,yPercent:sp?18:0},{xPercent:0,yPercent:0,duration:D*1.05,ease:E,immediateRender:false},t).to($$('b',h[n]),{yPercent:0,duration:D*.42,ease:'power3.out',stagger:.06},t+D*.6);
        tl.to({},{duration:.8},t+D*1.08)}
      tl.addLabel('s3','-=.4');const st=$('.stage'),hh=(100+65*tl.duration())+'vh';if(st.style.height!==hh){st.style.height=hh;ScrollTrigger.refresh()}}}}
