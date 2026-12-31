// 黒い四角が生まれるまで。draw(秒) のあいだだけ K(黒い四角)と脇役を動かし、最後は必ず K のふだんの姿勢に重なる
const cl=x=>x<0?0:x>1?1:x,e=(t,a,b)=>cl((t-a)/(b-a)),io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,4),inn=x=>x*x*x,back=x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},mix=(a,b,x)=>a+(b-a)*x;
export function opening(n,{T,sc,K,geo,mat,ink,openable,idle,get}){
  const g=new T.Group();sc.add(g);const q=new T.Quaternion(),q2=new T.Quaternion(),eu=new T.Euler(),rot=(x,y,z)=>q.setFromEuler(eu.set(x,y,z)).clone(),v=new T.Vector3(),hw=()=>{const P=get();return[P.hx,P.hy,P.c1]};
  const bl=()=>mat('#07090a',{roughness:.5,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.5});const add=(ge,m)=>{const o=new T.Mesh(ge,m);g.add(o);return o};
  const end=t=>idle(t,1).clone();let cur=null;
  const ext=(r,c)=>c*(Math.abs(Math.cos(r))+Math.abs(Math.sin(r)))+.1*c;
  // 床の影。近いほど濃く小さい
  const shade=()=>{const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(7,9,10,1)');gr.addColorStop(.45,'rgba(7,9,10,.55)');gr.addColorStop(1,'rgba(7,9,10,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);const m=add(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));m.at=(x,y,c,h,a)=>{const k=cl(1-h/(5*c));m.visible=a>0&&k>0;m.material.opacity=.42*k*k*a;m.scale.set(c*mix(4.6,2.7,k),c*mix(.5,.26,k),1);m.position.set(x,y-.14*c,-.2)};return m};
  // 重い落ち方: ドン→はねる→小さくはねる→カタカタ。r の最後は -90度(=まっすぐ)
  const heavy=(t,H,c)=>{const G=2*H/.23;let h=0,r,x=0;if(t<.48){h=H-G*t*t/2;r=mix(2.4,.5,cl(t/.48))}else if(t<.9){const s=t-.48;h=G*s*(.42-s)/2;r=mix(.5,-1.3,s/.42)}else if(t<1.1){const s=t-.9;h=G*s*(.2-s)/2;r=mix(-1.3,-1.74,s/.2)}else{const s=t-1.1,d=-.17*Math.exp(-5*s)*Math.cos(19*s)*(1-e(s,.4,.55));r=-1.571+d;x=Math.sign(d)*.66*c*(Math.cos(d)-1-Math.abs(Math.sin(d)))}return{h:Math.max(0,h),r,x}};
  // 水色が右からはねてきて、黒の右どなり(Hx)に当たるまで
  const come=(t,a,m,b,x0,Hx,fl,c)=>{const xm=mix(x0,Hx,.52);if(t<m){const p=e(t,a,m);return[mix(x0,xm,p),mix(fl+5*c,fl+ext(.785,c),p*p),mix(2.6,.785,p)]}const p=e(t,m,b);return[mix(xm,Hx,p),mix(fl+ext(.785,c),fl+1.1*c+.12*c,p)+4*p*(1-p)*1.5*c,mix(.785,.12,p)]};
  const O={
  // ぶつかって、黒を打ち上げる
  19:{d:3.05,i(){this.b=add(geo,mat('#35bcc5'));this.s=shade();this.s2=shade()},f(t,T0,c){const[X,Y]=hw(),fl=-Math.min(Y*.5,2.7*c),yr=fl+1.1*c,b=this.b,Hx=2.26*c,x0=X+1.8*c,th=1.72,go=th+.07;K.open(0);K.visible=true;K.scale.setScalar(c);b.scale.setScalar(c);
      const q=heavy(t,Y+2.4*c-fl-ext(.5,c),c);let x=q.x,y=fl+ext(q.r,c)+q.h,r=q.r+1.571;if(t>=go){const u=e(t,go,2.95),k=1-Math.pow(1-u,3);y=mix(yr,0,k);x=-1.15*c*Math.sin(Math.PI*Math.pow(k,.8));r=3.1416*(1-Math.pow(1-u,2.5))-3.1416}else if(t>=th){x=-.05*c;r=0}
      const u=e(t,go+.3,3.05);K.position.set(x,y,0);K.quaternion.copy(rot(0,0,r)).slerp(end(T0),u*u*(3-2*u));this.s.at(x,fl,c,y-yr,1-e(t,2.2,2.7));
      b.visible=t>1&&t<2.95;let bx,by,br;if(t<th)[bx,by,br]=come(t,1,1.36,th,x0,Hx,fl,c);else{const s=Math.max(0,t-go),T=[.46,.34,.26,.2];let j=0,z=0;while(j<3&&s>=z+T[j])z+=T[j++];const f=cl((s-z)/T[j]);br=.12-(X/c>6?4.7:3.1)*e(s,0,1.15);bx=mix(Hx,x0+.6*c,e(s,0,1.15));by=fl+ext(br,c)+4*f*(1-f)*[1.7,.9,.45,.2][j]*c}
      b.position.set(bx,by,-.02);b.quaternion.copy(rot(0,0,br));this.s2.at(bx,fl,c,by-fl-ext(br,c),b.visible?1:0)}},
  }[n];O.i?.();
  return{dur:O.d,draw(t,T0,c){O.f(t,T0,c)},done(){sc.remove(g);cur?.remove();K.open(0);ink.color.set('#07090a')}}}
