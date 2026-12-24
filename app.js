const app=document.getElementById('app');
const synth=window.speechSynthesis;
const num=n=>n.toLocaleString('ar-SA-u-nu-arab');
const other={mohsin:'saleh',saleh:'mohsin'};
const route=()=>{const [id,p]=location.hash.slice(1).split('/');return STORIES[id]?{id,p:Math.min(Math.max(parseInt(p)||1,1),STORIES[id].pages.length)}:null};
const go=(id,p)=>location.hash=`${id}/${p}`;

function home(){
  document.title='حكايات صالح ومحسن';
  const d=(id,...c)=>`<a class="door" href="#${id}/1" data-id="${id}"><b>${STORIES[id].title}</b><span class="frame"><span class="inside">${svg(ART[id][0](),'','90 0 180 300')}</span><span class="leaf">${doorLeaf(...c)}</span></span></a>`;
  app.innerHTML=`<div class="home house"><h1>حكايات صالح ومحسن</h1><p>اختر بابًا وادخل الحكاية</p><div class="roof"></div><div class="wall">${d('mohsin',C.teal,C.sun,C.berry)}${d('saleh',C.berry,C.white,C.ink)}</div><div class="ground"></div></div>`;
  app.querySelectorAll('.door').forEach(a=>a.onclick=e=>{
    if(e.metaKey||e.ctrlKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    e.preventDefault();a.classList.add('open');setTimeout(()=>go(a.dataset.id,1),720);
  });
}
function page({id,p}){
  const s=STORIES[id],pg=s.pages[p-1],last=p===s.pages.length;
  document.title=s.title;
  app.innerHTML=`<article class="book"><div class="bar"><a class="btn plain" href="#">الأبواب</a><h2>${s.title}</h2><button class="btn plain" id="say" hidden>اقرأ لي</button></div>
  <div class="spread"><div class="pic">${svg(ART[id][p-1](),'رسم الصفحة '+num(p))}</div>
  <div class="words" aria-live="polite">${pg.t.split('\n').map(x=>`<p>${x}</p>`).join('')}${pg.q?`<p class="quote">${pg.q} <small>${pg.src}</small></p>`:''}${pg.ask?`<p class="ask">${pg.ask}</p>`:''}</div></div>
  <div class="nav"><button class="btn" id="prev" ${p===1?'hidden':''}>السابق</button><span class="count">${num(p)} من ${num(s.pages.length)}</span>${last?`<a class="btn next" href="#${other[id]}/1">الحكاية الأخرى</a>`:'<button class="btn next" id="next">التالي</button>'}</div></article>`;
  prev.onclick=()=>go(id,p-1);
  if(!last)next.onclick=()=>go(id,p+1);
  voice();
}
const arVoice=()=>synth&&synth.getVoices().find(v=>v.lang.startsWith('ar'));
function voice(){
  const b=document.getElementById('say'),r=route(),v=arVoice();
  if(!b||!r||!v)return;
  b.hidden=false;
  b.onclick=()=>{
    if(synth.speaking){synth.cancel();return}
    const pg=STORIES[r.id].pages[r.p-1],u=new SpeechSynthesisUtterance([pg.t,pg.q,pg.ask].filter(Boolean).join('\n'));
    u.voice=v;u.lang=v.lang;u.rate=.85;
    u.onstart=()=>b.textContent='توقّف';u.onend=u.onerror=()=>b.textContent='اقرأ لي';
    synth.speak(u);
  };
}
if(synth)synth.onvoiceschanged=voice;
function turn(d){const r=route();if(!r)return;const n=r.p+d;if(n>=1&&n<=STORIES[r.id].pages.length)go(r.id,n)}
function render(){if(synth)synth.cancel();const r=route();r?page(r):home();scrollTo(0,0)}
addEventListener('hashchange',render);
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')turn(1);if(e.key==='ArrowRight')turn(-1)});
// السحب باتجاه الكتاب العربي: إلى اليمين للصفحة التالية
let x0,y0;
addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))turn(dx>0?1:-1)});
render();
