// 「エンタメ」の枠。?e= 1=なし 2=つくるの次 3=いちばん上 4=私たちの次 5=「たのしむ」 6=チケット
export const E=Math.min(6,Math.max(1,+(new URLSearchParams(location.search).get('e')||2)));
// 新しい HP ができたら、ここを書き替える
export const ENT='entame.html',NAME=E===5?'たのしむ':'エンタメ';
const nav=document.querySelector('.nav'),as=[...nav.children];as.forEach((a,i)=>a.dataset.k=i);
if(E>1){document.documentElement.classList.add('e'+E,'en');const a=document.createElement('a');a.href=ENT;a.target='_blank';a.rel='noopener';a.dataset.k=6;a.textContent=NAME;a.className='xnav';nav.insertBefore(a,[as[2],as[0],null,as[3],null][E-2])}
