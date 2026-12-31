// 構成と色をセットにした案。?p= 1=いまのまま 2=白と黒・四隅 3=1色だけ 4=4枚の戸
import{CO,X}from'./tex.js';import{LC,CURTAIN}from'./mode.js';
export const P=Math.min(4,Math.max(1,+(new URLSearchParams(location.search).get('p')||2)));
const r=document.documentElement;r.classList.add('p'+P);const I='#121312',Q='#fbfbfa',B='#2338d8';
// 場面の色 ?w= [場面1・3, 文字, 場面2・4, 文字, 切り替わりの幕]
const WW=LC?[Q,I,Q,I]:[Q,I,I,'#fff'];WW[4]=CURTAIN;
export const CDARK=parseInt(CURTAIN.slice(1,3),16)*.3+parseInt(CURTAIN.slice(3,5),16)*.59+parseInt(CURTAIN.slice(5),16)*.11<150;
export const PALETTE={2:CO?[['#f0b63c',I],['#125a5e','#fff'],['#f07a52',I],['#22306e','#fff']]:[[WW[0],WW[1]],[WW[2],WW[3]],[WW[0],WW[1]],[WW[2],WW[3]]],3:Array(4).fill([Q,B])}[P];
if(P>1){r.style.setProperty('--paper',P===4?'#f6f7f7':Q);r.style.setProperty('--bink',P===3?B:WW[1]);r.style.setProperty('--acc',P===2?(CO?Q:WW[4]):B)}
export function comp(L,W,H,sp){if(P<2)return L;const G=Math.min(56,Math.max(16,W*.028)),R=W-G,q=(x,y,w,h)=>({x:Math.round(x),y:Math.round(y),width:Math.round(w),height:Math.round(h),borderRadius:0}),o=(r,t,d)=>({r,t,d});
  if(P===2){
    if(sp){const w=W-G,f=.112*W,h=f*2.4,y=84,dy=H-138,sq=Math.min(W*.8,dy-14-24-h-32-y-64);return[o(q(G,y+h+44,w,w/1.6+34),{x:G,y,fs:f},{x:G,y:dy,w:W-2*G}),o(q(0,y,w,w*.75),{x:G,y:y+w*.75+32,fs:.0915*W},{x:G,y:dy,w:W-2*G}),o(q(W*.4,y+h+30,W*.6-G,Math.min(W*.95,dy-y-h-60)),{x:G,y,fs:.103*W},{x:G,y:dy-14,w:W-2*G}),o(q(W-sq,y,sq,sq+64),{x:G,y:y+sq+64+32,fs:f},{x:G,y:dy-14,w:W-2*G})]}
    const T=112,b=H-G,f=.056*W,X=W*.5,a=Math.min(W*.36,(b-T-184)*1.6),h1=Math.min(H*.56,W*.6*9/16),f1=.06*W,h2=b-T,s=Math.min(H*.6,W*.36,b-T-64);
    return[o(q(G,T,a,a/1.6+34),{x:X,y:T-f*.14,fs:f},{x:G,y:b-104,w:W*.36}),o(q(R-h1*16/9,T,h1*16/9,h1),{x:G,y:b-f1*2.32,fs:f1},{x:W*.72,y:b-96,w:W*.28-G}),o(q(R-h2*.7,T,h2*.7,h2),{x:G,y:T-f*.14,fs:.05*W},{x:G,y:b-104,w:W*.4}),o(q(G,b-s-64,s,s+64),{x:X,y:T-f*.14,fs:f},{x:X,y:b-104,w:W*.4})]}
  if(P===3){
    if(sp){const w=W-2*G,f=[.112,.0915,.106,.112].map(k=>k*W),ty=n=>H-30-f[n]*2.4,d=n=>({x:G,y:ty(n)-(n===2||n===3?134:108),w}),t=n=>({x:G,y:ty(n),fs:f[n]});return[o(q(G,84,w,w/1.6),t(0),d(0)),o(q(G,84,w,w*.8),t(1),d(1)),o(q(G+w/2,84,w/2,Math.min(w*.86,d(2).y-84-28)),t(2),d(2)),o(q(G,84,w*.75,w*.75),t(3),d(3))]}
    const c=(W-2*G)/4,f=.074*W,ty=H-G*.7-f*2.34,h=ty-104-30,t={x:G,y:ty,fs:f},fit=(n,k)=>{const w=Math.min(n*c,h*k);return[w,w/k]},[w0,h0]=fit(2,1.6),[w1,h1]=fit(3,16/9),g=12;
    return[o(q(G+2*c+g,104,w0-g,(w0-g)/1.6),t,{x:G,y:100,w:c*1.5}),o(q(G+c+g,104,w1,h1),t,{x:G,y:100,w:c*.86}),o(q(G+3*c+g,104,c-g,H-104-G),{...t,fs:f*.97},{x:G,y:100,w:c*1.7}),o(q(R-h,104,h,h),t,{x:G,y:100,w:c*1.7})]}
  return L}
