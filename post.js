import{ground,crayon}from'./paper.js';
// SNS 運用の9分割に広がる絵。赤い画用紙に、生成りのクレヨン。1マスに1文字、下の段に4人
const rnd=s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x6d2b79f5|0,((s^s>>>13)>>>0)/4294967296);let key='';
// ?z= 9マスに入れる9文字
const Z=[...(new URLSearchParams(location.search).get('z')||'')].slice(0,9),T=Z.length===9?Z:null;
export async function post(cv,r,bar=64){const W=1280,H=720,D=2,s=Math.max(r.width/W,r.height/H),S=r.width/s,X0=(W-S)/2,Y0=bar/s-(r.height/s-H)/2,u=S/3,k=S/500,nk=S.toFixed()+Y0.toFixed();if(nk===key)return;key=nk;
  const F='800 '+u*.8+'px "LINE Seed JP"';await document.fonts.load(F,T?T.join(''):'はじめまして').catch(()=>{});cv.width=W*D;cv.height=H*D;const x=cv.getContext('2d');x.scale(D,D);ground(x,W,H,3,'#f6f0e2');x.globalCompositeOperation='multiply';x.fillStyle='#ea4a30';x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
  const art=z=>c=>{const r=rnd(z),j=a=>(r()-.5)*a,ov=(X,Y,A,B,n)=>{c.beginPath();const o=r()*6;for(let t=0;t<6.283*n+.4;t+=.14)c.lineTo(X+Math.cos(t+o)*(A+j(2.4)+t*.35),Y+Math.sin(t+o)*(B+j(2.4)+t*.3));c.stroke()};
    c.font=F;c.textAlign='center';(T||[...'はじめまして']).forEach((g,n)=>{const m=c.measureText(g);c.fillText(g,X0+u*(n%3+.5)+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,Y0+u*((n/3|0)+.5)+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)});
    if(T)return;c.save();c.translate(X0,Y0+u*2);c.scale(k,k);[65,188,312,435].forEach((X,n)=>{const Y=[66,58,70,62][n];c.lineWidth=6;ov(X,Y,38,40,1.9);
      c.lineWidth=5.5;c.beginPath();for(const e of[-13,13]){if(n===1){c.moveTo(X+e-7,Y-2);c.quadraticCurveTo(X+e,Y-12,X+e+7,Y-2)}else{c.moveTo(X+e+3,Y-6);c.arc(X+e,Y-6,3,0,6.3)}}c.stroke();
      c.beginPath();if(n===2)c.ellipse(X,Y+15,8,10,0,0,6.3);else c.arc(X,Y+5,17,n===3?.1:.35,n===3?2.3:2.8);c.stroke();
      c.lineWidth=6;c.beginPath();c.moveTo(X-54+j(4),240);c.quadraticCurveTo(X-50,Y+54,X+j(3),Y+53);c.quadraticCurveTo(X+50,Y+54,X+54+j(4),240);c.stroke()});c.restore()};
  crayon(x,W,H,D,'#fff3dc',art(7),.36);crayon(x,W,H,D,'#fff3dc',art(7),.44)}
