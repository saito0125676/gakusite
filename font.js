// 文字の使い方の案。?n= 1=いまのまま 2=画面いっぱい 3=色 4=縦書き 5=一語だけ巨大 6=意味のとおり 7=一語の中に映像
export const N=Math.min(7,Math.max(1,+(new URLSearchParams(location.search).get('n')||1))),FK=1;
const sp=matchMedia('(max-width:759px)').matches,e=t=>'<em>'+t+'</em>',hop=t=>[...t].map((c,i)=>'<i class="j'+i+'">'+c+'</i>').join('');
const BASE=[['無難なサイトは、','つくらない。'],['AI で、あらたな','エンタメをつくりだす。'],['いまの広告を、','もっと安く、早く。'],['無難な投稿は、','つくらない。']];
const COPY1=[["無難なサイトは、","つくらない。"],["まだないサイトを、","最後まで一緒に。"],["まだないサイトを、","一緒に、最後まで。"],["まだないサイトへ、","最後まで一緒に。"],["まだないを、","最後まで一緒に。"],["まだ見ぬサイトを、","最後まで一緒に。"]][(+new URLSearchParams(location.search).get('t')||2)-1];if(COPY1)BASE[0]=COPY1;
// 見出しに「一緒に」があるときは、説明文で同じ言葉をくり返さない
if(COPY1&&/一緒/.test(COPY1.join('')))document.querySelectorAll('article p').forEach(p=>{p.textContent=p.textContent.replace('最初の相談から公開まで、一緒につくりあげます。','最初の相談から公開まで、話しながら形にしていきます。')});
const WORD=[['無難なサイトは、',e('つくら'),e('ない。')],sp?['AI で、あらたな',e('エンタメ'),'をつくりだす。']:['AI で、あらたな',e('エンタメ')+'をつくりだす。'],['いまの広告を、もっと',e('安く、'),e('早く。')],['無難な投稿は、',e('つくら'),e('ない。')]];
export const LINES={2:sp?[['無難な','サイトは、','つくらない。'],['AI で、','あらたな','エンタメを','つくりだす。'],['いまの','広告を、','もっと安く、','早く。'],['無難な','投稿は、','つくらない。']]:BASE,5:WORD,7:WORD,
  6:[['<i class="dull">無難な</i>サイトは、','つくらない。'],['AI で、あらたな','<i class="hop">'+hop('エンタメ')+'</i>をつくりだす。'],['いまの広告を、','もっと<i class="low">安く</i>、<i class="fast">早く。</i>'],['<i class="dull">無難な</i>投稿は、','つくらない。']]}[N]||BASE;
export const LABEL=BASE.map(h=>h.join(''));
// 題名(t)・説明(d)・窓(r)の置き場所を、案ごとに変える
export function place(L,W,H,sp){
  if(N===1)return L;const G=Math.min(56,Math.max(16,W*.028)),w=W-2*G,o=(n,t,d,r)=>({...L[n],t:{...L[n].t,...t},d:{...L[n].d,...d},r:{...L[n].r,...r}});
  if(N===2){
    if(sp){const s=.157*W,l=1.12*s;return[o(0,{y:76,fs:s},{y:76+3*l+12},{y:H*.47,height:H*.53}),o(1,{y:64+H*.52-2*l,fs:s},{y:64+H*.52+2*l+14}),o(2,{y:76,fs:s},{y:76+4*l+10},{y:H*.57,height:H*.43}),o(3,{y:74,fs:.138*W},{y:74+3*1.12*.138*W+8})]}
    const a=.108*W,b=.09*W,c=.087*W;return[o(0,{x:G,y:H-G*.6-a*2.24,fs:a},{x:G,y:112}),o(1,{x:G,y:H*.45-b*1.13,fs:b},{}),o(2,{x:W*.19,y:H*.24,fs:c},{x:W*.45,y:H*.24+c*2.24+26}),o(3,{x:G,y:H-G*.6-a*2.24,fs:a},{x:G,y:112})]}
  if(N===4){
    if(sp){const s=[.128,.119,.128,.12].map(k=>k*W),x=n=>W-G-s[n]*2.5,dw=n=>x(n)-G-10;return[0,1,2,3].map(n=>o(n,{x:x(n),y:86,fs:s[n]},n===1?{y:64+H*.52+22,w:dw(1)}:{y:90,w:dw(n)}))}
    const f=k=>(H-72-70)/k,s=[f(8.2),f(10.3),f(9.1),f(8.2)],y=104;return[o(0,{x:W*.44-s[0]*2.55-34,y,fs:s[0]},{x:G,y:H-190,w:W*.44-s[0]*2.55-34-2*G}),o(1,{x:G,y,fs:s[1]},{}),o(2,{x:W-G-s[2]*2.5,y,fs:s[2]},{x:W*.45,y:H-210,w:W*.55-G*2-s[2]*2.5-W*.05}),o(3,{x:L[3].r.x-s[3]*2.55-34,y,fs:s[3]},{x:G,y:H-190,w:L[3].r.x-s[3]*2.55-34-2*G})]}
  if(N===5||N===7){
    if(sp){const s=.066*W;return[o(0,{y:78,fs:s,e:4.2},{y:78+.555*W+s*1.2+14},{y:H*.51,height:H*.49}),o(1,{y:64+H*.52+18,fs:s,e:3.5},{y:64+H*.52+18+.231*W+s*2.4+14}),o(2,{y:78,fs:s,e:4.4},{y:78+.581*W+s*1.2+14},{x:W*.12,y:H*.575,width:W*.88,height:H*.425}),o(3,{y:74,fs:s,e:3.1},{y:74+.41*W+s*1.2+10})]}
    const U=Math.min(W,H*1.75),s=.034*U,mx=(H-72-s*1.2-190)/2,z=Math.min((.44*W-2*G)/3,mx)/s,z3=Math.min((L[3].r.x-2*G)/3,mx)/s,h=(q,m)=>s*(q*m+1.2),m0=H/2-(h(z,2)+120)/2+30,m3=H/2-(h(z3,2)+120)/2+30,e1=Math.min(.165*W,H*.45-88-s*1.2-20)/s,e2=Math.min(.16*W,(H-72-s*1.2-190)/2)/s;
    return[o(0,{y:m0,fs:s,e:z},{y:m0+h(z,2)+20}),o(1,{y:86,fs:s,e:e1},{x:W*.74,y:100,w:W*.26-G}),o(2,{x:W*.45,y:96,fs:s,e:e2},{x:W*.45,y:96+h(e2,2)+18,w:W*.4}),o(3,{y:m3,fs:s,e:z3},{y:m3+h(z3,2)+20})]}
  return L}
export async function font(){
  document.documentElement.classList.add('n'+N);const fam=['LINE+Seed+JP:wght@400;700;800'];if(N===6)fam.push('Zen+Kaku+Gothic+New:wght@400','Dela+Gothic+One','Rampart+One','Potta+One','Cherry+Bomb+One');
  await new Promise(ok=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+fam.map(x=>'family='+x).join('&')+'&display=swap';l.onload=l.onerror=ok;document.head.append(l)});
  const T=LABEL.join('')+'実績',f=q=>document.fonts.load(q,T);
  await Promise.all([f("700 40px 'LINE Seed JP'"),f("800 40px 'LINE Seed JP'"),...(N===6?["400 40px 'Zen Kaku Gothic New'","40px 'Dela Gothic One'","40px 'Rampart One'","40px 'Potta One'","40px 'Cherry Bomb One'"].map(f):[])]).catch(()=>{})}
