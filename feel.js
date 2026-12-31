// スクロールの手ざわり ?r= 0=前のまま 1=なめらか 2=もっとゆったり
// lerp と scrub の二段で受けると、ホイール1回ごとの衝撃が丸くなる(片方だけだとカクッとする)
const v=new URLSearchParams(location.search).get('r');
export const FEEL=[{lerp:.1,scrub:1,D:1.1,E:'power2.inOut',vh:65},{lerp:.1,scrub:.8,D:1.6,E:'sine.inOut',vh:65},{lerp:.075,scrub:1,D:2,E:'sine.inOut',vh:70}][v===null?1:Math.min(2,Math.max(0,+v||0))],NEW=v!=='0';
