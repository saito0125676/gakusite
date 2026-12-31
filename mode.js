// 幕の形 ?s= 1=下から 2=横から 3=斜め 4=4枚 5=四角が広がる 6=上下から / 色 ?l= 0=元の白黒青 1〜10
const q=new URLSearchParams(location.search),n=(k,a,b,d)=>{const v=q.get(k);return Math.min(b,Math.max(a,v===null?d:+v||0))};
export const LC=n('l',0,10,1),SH=LC?n('s',1,6,6):1;
export const CURTAIN=['#2438e6','#efe5cf','#e8341f','#f07a12','#ffc928','#f7b9b4','#c3e08c','#0b7a4b','#3fc1c9','#e0e0dc','#fbfbfa'][LC],MODE=LC===10?'dense':'';
const cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)};
// y: 100(まだ)→0(おおい切った)。返り値は [clip-path, ヘッダーの高さまで届いたか]
export function shape(y,W,H,hy){const p=1-y/100;if(p<=0)return['inset(100% 0% 0% 0%)',false];if(p>=1)return['none',true];const pc=v=>v.toFixed(2)+'%';
  if(SH===2)return['inset(0% '+pc(y)+' 0% 0%)',p>.6];
  if(SH===3){const k=W*.34/H*100,a=100+k-(100+k)*p;return['polygon(0% '+pc(a)+',100% '+pc(a-k)+',100% 100%,0% 100%)',a-k/2<=hy]}
  if(SH===4){const h=[0,1,2,3].map(i=>100-100*ez(p*1.54-i*.18)),t=['0% 100%'];h.forEach((v,i)=>t.push(i*25+'% '+pc(v),(i+1)*25+'% '+pc(v)));t.push('100% 100%');return['polygon('+t.join()+')',h[1]<=hy]}
  if(SH===5){const r=Math.hypot(W,H)*.72*p,a=-.24*(1-p),c=Math.cos(a),s=Math.sin(a);return['polygon('+[[-r,-r],[r,-r],[r,r],[-r,r]].map(([u,v])=>(W/2+u*c-v*s).toFixed(1)+'px '+(H/2+u*s+v*c).toFixed(1)+'px').join()+')',H/2-r<=hy/100*H]}
  if(SH===6){const a=p*50.2;return['polygon(0% 0%,100% 0%,100% '+pc(a)+',0% '+pc(a)+',0% '+pc(100-a)+',100% '+pc(100-a)+',100% 100%,0% 100%)',a>=hy]}
  return['inset('+pc(y)+' 0% 0% 0%)',y<=hy]}
