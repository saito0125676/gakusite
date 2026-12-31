const f=document.getElementById('hearingForm'),m=document.getElementById('form-message'),b=f.querySelector('.fms');
const say=(c,t)=>{m.className=c;m.textContent=t;m.focus({preventScroll:true});m.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})};
f.addEventListener('submit',async e=>{e.preventDefault();if(f.website.value!=='')return;b.disabled=true;b.textContent='送信中...';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;await r.json();f.reset();f.hidden=true;say('ok','送信が完了しました。ご入力ありがとうございました。担当者より折り返しご連絡いたします。')}
catch{say('ng','送信に失敗しました。恐れ入りますが、時間をおいて再度お試しいただくか、直接メールにてご連絡ください。');b.disabled=false;b.textContent='この内容で送信する'}});
