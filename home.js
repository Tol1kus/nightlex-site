// Лендінг NightLex (23.12.2026, автор: «треба модернізувати лендінг» → «Роби»): перший екран — сцена в кав'ярні, у якій можна грати.
// Без бібліотек, без cookies і localStorage. Мова — html[data-lang] (окремі сторінки /, /en/, /da/ робить tools/landing_build.mjs).
(function(){'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],LG=document.documentElement.dataset.lang||'uk',red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const L=(uk,en,da)=>LG==='uk'?uk:LG==='da'?(da==null?en:da):en;
const APP='https://app.nightlex.com/',CHECK=APP+'check.html?lang=da';
const esc=t=>{const d=document.createElement('span');d.textContent=t;return d.innerHTML};

/* ---------- посилання: мітка з відео (?src=tt / ig …) і мова йдуть далі в гру; кнопки мов зберігають мітку ---------- */
const Qp=new URLSearchParams(location.search),SRC=(Qp.get('src')||Qp.get('utm_source')||Qp.get('from')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,20);
function links(){$$('a[href^="'+APP+'"]').forEach(a=>{if(/check\.html/.test(a.href)){const f=(Qp.get('from')||'').replace(/[^\w.-]/g,'').slice(0,24);if(f){const u=new URL(a.href);u.searchParams.set('from',f);a.href=u}return}
  const u=new URL(a.href);if(SRC)u.searchParams.set('src',SRC);if(LG!=='uk')u.searchParams.set('ui','en');a.href=u})}
$$('.lang a').forEach(a=>{if(location.search)a.href=a.getAttribute('href')+location.search});

/* ---------- голос: ті самі записи, що в грі; немає — голос пристрою ---------- */
const SP='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const key=t=>{t=t.trim().replace(/\s+/g,' ');let a=0x811c9dc5,c=0x9747b28c;for(const x of new TextEncoder().encode(t)){a=Math.imul(a^x,0x01000193)>>>0;c=Math.imul(c^x,0x01000193)>>>0}return (a.toString(16).padStart(8,'0')+c.toString(16).padStart(8,'0')).slice(0,12)};
let au=null,no=0;
function say(t){const n=++no;try{if(au)au.pause();if(window.speechSynthesis)speechSynthesis.cancel();const k=key(t);let once=false;const dev=()=>{if(once||n!==no)return;once=true;try{const u=new SpeechSynthesisUtterance(t);u.lang='da-DK';u.rate=.9;const v=speechSynthesis.getVoices().find(x=>/^da/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
  au=new Audio('https://voice-da'+(/^[0-7]/.test(k)?0:1)+'.nightlex.com/'+k+'.m4a');au.onerror=dev;const p=au.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name!=='AbortError')dev()})}catch(e){}}

/* ---------- перший екран ---------- */
/* [репліка, переклад, правильна [da, пер.], зайва [da, пер.], пояснення] — усі репліки мають запис у грі */
const CAFE=[['Hej! Hvad skulle det være?',L('Привіт! Що бажаєте?','Hi! What can I get you?'),['En kaffe, tak.',L('Каву, будь ласка.','A coffee, please.')],['Med kort, tak.',L('Карткою, будь ласка.','By card, please.')],L('<b>tak</b> — «дякую», а в проханні ще й «будь ласка».','<b>tak</b> means “thanks”. At the end of a request it works like “please”.')],
 ['Lille eller stor?',L('Маленьку чи велику?','Small or large?'),['En stor, tak.',L('Велику, будь ласка.','A large one, please.')],['Her, tak.',L('Тут, будь ласка.','For here, please.')],L('<b>eller</b> означає «чи»: тебе просять обрати.','<b>eller</b> means “or”: you are asked to choose.')],
 ['Ellers andet?',L('Щось іще?','Anything else?'),['Kan jeg betale med kort?',L('Можна заплатити карткою?','Can I pay by card?')],['Jeg bor i en lejlighed.',L('Я живу в квартирі.','I live in an apartment.')],L('<b>betale med kort</b> — платити карткою.','<b>betale med kort</b> = to pay by card.')]];
const talk=$('#talk'),play=$('#play');let R=[],i=0,lit=0,round=0,seen=null;
const CAFE_ID=()=>(window.NX_PHR||[]).map((p,k)=>/^(En kaffe, tak|Lille eller stor|Kan jeg betale med kort)/.test(p[0])?k:-1).filter(k=>k>=0);  // фрази з кав'ярні в «Ще 3 фрази» не повторюємо
const mix=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
function wins(){$$('#wins .win').forEach((w,k)=>w.classList.toggle('lit',k<lit));$('#wins').setAttribute('aria-label',L('Засвічено вікон: ','Windows lit: ')+lit+L(' з 3',' of 3'))}
function win(){const w=$$('#wins .win')[lit++];wins();if(red||!w)return;const r=w.getBoundingClientRect(),p=play.getBoundingClientRect();for(let k=0;k<12;k++){const s=document.createElement('i');s.className='spark';s.style.left=r.left-p.left+6+'px';s.style.top=r.top-p.top+8+'px';play.append(s);const a=k/12*6.283,d=34+Math.random()*40;s.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+20}px) scale(.2)`,opacity:0}],{duration:900,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>s.remove()}}
/* показати новий вміст: якщо низ картки під краєм екрана — м'яко підтягнути, але не ховати репліку під шапку */
function reveal(el){setTimeout(()=>{try{const nav=$('#nav').getBoundingClientRect().bottom,r=el.getBoundingClientRect(),top=talk.getBoundingClientRect().top;const need=r.bottom-innerHeight+16;if(need>0)scrollBy({top:Math.max(0,Math.min(need,top-nav-8)),behavior:red?'auto':'smooth'})}catch(e){}},60)}
function step(q){return {da:q[0],tr:q[1],ask:L('Твоя відповідь:','Your answer:'),ops:mix([[q[2][0],q[2][1],1,1],[q[3][0],q[3][1],0,1]]),why:q[4],mine:q[2][0]}}
function draw(auto){const q=R[i];talk.innerHTML=`<button type="button" class="say"><span class="sp">${SP}</span><span><b lang="da">${esc(q.da)}</b>${q.tr?`<small>${esc(q.tr)}</small>`:''}</span></button><p class="ask">${q.ask}</p><div class="ops">${q.ops.map((o,k)=>`<button type="button" class="op" data-k="${k}"><span${o[3]?' lang="da"':''}>${esc(o[0])}</span></button>`).join('')}</div><div class="fb" role="status"></div>`;
 const s=$('.say');s.setAttribute('aria-label',L('Послухати: ','Listen: ')+q.da+(q.tr?' — '+q.tr:''));s.onclick=()=>say(q.da);$$('.op').forEach(b=>b.onclick=()=>pick(b,q));if(auto){say(q.da);s.focus({preventScroll:true});const y=play.getBoundingClientRect().top;if(y<$('#nav').getBoundingClientRect().bottom)scrollBy({top:y-$('#nav').getBoundingClientRect().bottom-8,behavior:red?'auto':'smooth'})}}
function pick(b,q){const o=q.ops[+b.dataset.k],fb=$('.fb');if(o[1]&&!b.querySelector('small'))b.insertAdjacentHTML('beforeend',`<small>${esc(o[1])}</small>`);
 if(!o[2]){b.classList.add('no');b.disabled=true;q.miss=1;const nb=$('.op:not([disabled])');if(nb)nb.focus({preventScroll:true});fb.innerHTML=`<p class="why">${o[3]?L('Це про інше. Спробуй другу відповідь.','That answers a different question. Try the other one.'):L('Не зовсім. Спробуй ще.','Not quite. Try again.')}</p>`;reveal(fb);return}
 $$('.op').forEach(x=>x.disabled=true);b.classList.add('ok');if(o[3])say(o[0]);win();
 fb.innerHTML=`<p class="why">${q.why}</p><button type="button" class="next">${i<R.length-1?L('Далі','Next'):round?L('Готово','Done'):L('Забрати каву','Take your coffee')}</button>`;const n=$('.next');n.onclick=()=>{i++;i<R.length?draw(true):done()};n.focus({preventScroll:true});reveal(fb)}
function done(){if(!round)say('Værsgo, her er din kaffe.');
 talk.innerHTML=`<div class="done"><h2 tabindex="-1">${round?L('Три нові фрази спробувано!','Three new phrases tried!'):L('Кава твоя. Данською!','The coffee is yours. In Danish!')}</h2><p>${L('У грі фрази повертаються, доки не запам\'ятаються. Без поспіху.','In the game, phrases come back until they stick. No rush.')}</p><ul class="said">${R.map(q=>`<li><button type="button" lang="da">${esc(q.mine)}</button></li>`).join('')}</ul><a class="btn" href="${APP}">${L('Продовжити в грі','Continue in the game')}</a><button type="button" class="more">${L('Ще 3 фрази','3 more phrases')}</button></div>`;
 $$('.said button').forEach(b=>b.onclick=()=>say(b.textContent));$('.more').onclick=more;links();$('.done h2').focus({preventScroll:true});dockSync();const y=play.getBoundingClientRect().top,n=$('#nav').getBoundingClientRect().bottom;if(y<n)scrollBy({top:y-n-8,behavior:red?'auto':'smooth'})}
/* 30 фраз з данського дня (tools/landing/try_phrases.py → phrases.js): щоразу 3 випадкові, без повторів, доки не пройдено всі */
function more(){const go=()=>{const P=window.NX_PHR||[];if(!P.length){location.href=APP;return}if(!seen)seen=CAFE_ID();const all=P.map((_,k)=>k);let id=all.filter(k=>!seen.includes(k));if(id.length<3){seen=CAFE_ID();id=all.filter(k=>!seen.includes(k))}id=mix(id).slice(0,3);seen.push(...id);round++;
  R=id.map(k=>{const p=P[k],o=LG==='uk'?p[1]:p[3];return {da:p[0],tr:'',ask:L('Що це означає?','What does it mean?'),ops:mix(o.map((t,n)=>[t,'',n===0?1:0,0])),why:esc(LG==='uk'?p[2]:p[4]),mine:p[0]}});i=0;lit=0;wins();dockSync();draw(true)};
 if(window.NX_PHR)return go();const s=document.createElement('script');s.src='/phrases.js';s.onload=go;s.onerror=()=>{location.href=APP};document.head.append(s)}
if(LG==='da'){$('#wins').hidden=true;talk.innerHTML=`<button type="button" class="say" aria-label="Lyt"><span class="sp">${SP}</span><span><b lang="da">Hej! Hvad skulle det være?</b></span></button><p class="ask">Sådan tjekker du: Lyder sætningen naturlig?</p><div class="ops"><button type="button" class="op">Ja, helt naturlig</button><button type="button" class="op">Jeg ville sige det anderledes</button></div><div class="fb" role="status"></div>`;
 $('.say').onclick=()=>say('Hej! Hvad skulle det være?');$$('.op').forEach((b,k)=>b.onclick=()=>{$$('.op').forEach(x=>x.classList.toggle('ok',x===b));$('.fb').innerHTML=`<p class="why">${k?'Godt! På tjeksiden kan du skrive din egen version.':'Tak! Sådan er resten også.'} Dette var kun et eksempel.</p><a class="next" href="${CHECK}">Gå til sætningerne</a>`;links();reveal($('.fb'))});$$('.fin .btn,.dock .btn').forEach(a=>a.href=CHECK)}
else{R=CAFE.map(step);draw()}

/* ---------- ситуації ---------- */
$$('.sc').forEach(b=>b.onclick=()=>{b.classList.add('on');b.setAttribute('aria-expanded','true');say(b.querySelector('b').textContent)});
/* ---------- твій вечір ---------- */
const flip=$('#flip'),side=()=>{const f=flip.classList.contains('f'),s=flip.querySelectorAll('i>span');s[0].setAttribute('aria-hidden',f);s[1].setAttribute('aria-hidden',!f);flip.setAttribute('aria-pressed',f)};side();flip.onclick=()=>{flip.classList.toggle('f');side();say('hovedpine')};
const T=['Jeg','vil','gerne','have','en','kaffe'],ORD=[3,0,5,2,4,1],ln=$('#ln'),bk=$('#bk');let pos=0;
bk.innerHTML=ORD.map(k=>`<button type="button" class="tl" data-k="${k}" lang="da">${T[k]}</button>`).join('');
$$('#bk .tl').forEach(b=>b.onclick=()=>{if(+b.dataset.k!==pos){$('#bst').textContent=L('Ще не це слово.','Not this word yet.','Ikke det ord endnu.');if(!red)b.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:220});return}pos++;$('#bst').textContent='';const s=document.createElement('span');s.className='tl';s.lang='da';s.textContent=b.textContent;ln.append(s);const nx=b.nextElementSibling||b.previousElementSibling;b.remove();if(nx)nx.focus({preventScroll:true});if(pos===T.length){ln.classList.add('ok');$('#bst').textContent=L('Готово! «Мені б каву»','Done! “I’d like a coffee.”','Færdig!');ln.tabIndex=-1;ln.focus({preventScroll:true});say('Jeg vil gerne have en kaffe.')}});
/* ---------- телефон ---------- */
const os=o=>{$$('#os button').forEach(b=>{const on=b.dataset.o===o;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$$('.steps').forEach(e=>e.hidden=e.dataset.o!==o)};$$('#os button').forEach(b=>b.onclick=()=>os(b.dataset.o));os(/android/i.test(navigator.userAgent)?'and':'ios');
/* ---------- вулиця: 100 КБ — лише коли до неї догортали ---------- */
const scene=()=>{if(scene.on)return;scene.on=1;const s=document.createElement('script');s.src='/street_scene.js';s.onload=()=>{$('#mini').innerHTML=window.NX_SCENE;$('#big').innerHTML=window.NX_SCENE.repeat(innerWidth>=900?3:1)};document.head.append(s)};
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();scene()}},{rootMargin:'900px'}).observe($('#eve'));
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();$$('#wk i').forEach((x,k)=>{if(k!==3&&k<6)setTimeout(()=>x.classList.add('l'),red?0:k*220)})}},{threshold:.6}).observe($('#wk'));
/* секції поза екраном не крутять анімацій */
const off=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ofs',!e.isIntersecting)),{rootMargin:'120px'});$$('section').forEach(s=>off.observe(s));
/* ---------- шапка й нижня кнопка (лише телефон; на першому й останньому екрані — своя кнопка) ---------- */
const nav=$('#nav'),dock=$('#dock'),vis=new Set();addEventListener('scroll',()=>nav.classList.toggle('on',scrollY>20),{passive:true});
function dockSync(){if(dock)dock.classList.toggle('on',!vis.size&&!document.body.classList.contains('iab-on'))}
const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));dockSync()});[play,$('.go'),$('.fin')].forEach(e=>e&&io.observe(e));

/* ---------- вбудований браузер Instagram / TikTok / Facebook: гру там не поставити на екран, прогрес може загубитися (4.12.2026, автор: «більш видною») ---------- */
(function(){const ua=navigator.userAgent||'';if(!/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|BytedanceWebview|Line\//i.test(ua))return;
 const ios=/iPhone|iPad|iPod/i.test(ua),BU=ios?'Safari':'браузері',BE=ios?'Safari':'your browser',BD=ios?'Safari':'browseren',D='<b class="iab-dots">⋯</b>',t={
  uk:['Відкрий NightLex у '+BU,'Тут, у вбудованому браузері, гру не можна поставити на екран, а прогрес може загубитися.','Натисни '+D+' угорі праворуч','Обери <b>«Відкрити в браузері»</b>'+(ios?' або <b>«Відкрити в Safari»</b>':' або <b>«Відкрити в Chrome»</b>'),'Скопіювати посилання','Скопійовано — встав у '+(ios?'Safari':'браузер'),'Відкрий у '+BU,'Закрити'],
  en:['Open NightLex in '+BE,'In this in-app browser the game can’t be added to your Home Screen, and progress may get lost.','Tap '+D+' at the top right','Choose <b>“Open in browser”</b>'+(ios?' or <b>“Open in Safari”</b>':' or <b>“Open in Chrome”</b>'),'Copy link','Copied — paste it in '+BE,'Open in '+BE,'Close'],
  da:['Åbn NightLex i '+BD,'I denne indbyggede browser kan spillet ikke lægges på hjemmeskærmen, og dine svar kan gå tabt.','Tryk på '+D+' øverst til højre','Vælg <b>»Åbn i browser«</b>'+(ios?' eller <b>»Åbn i Safari«</b>':' eller <b>»Åbn i Chrome«</b>'),'Kopiér link','Kopieret — indsæt det i '+BD,'Åbn i '+BD,'Luk']}[LG];
 const HW=L('Як?','How?','Hvordan?'),d=document.createElement('div');d.className='iab';d.setAttribute('role','note');d.innerHTML=`<div class="iab-h"><b class="iab-t">${t[0]}</b><button type="button" class="iab-how" aria-expanded="false">${HW}</button><button type="button" class="iab-x" aria-label="${t[7]}">×</button></div><div class="iab-m" hidden><p class="iab-p">${t[1]}</p><ol class="iab-s"><li><i>1</i><span>${t[2]}</span></li><li><i>2</i><span>${t[3]}</span></li></ol><button type="button" class="iab-copy">${t[4]}</button></div>`;
 const how=o=>{d.querySelector('.iab-m').hidden=!o;d.querySelector('.iab-how').setAttribute('aria-expanded',o)};d.querySelector('.iab-how').onclick=()=>how(d.querySelector('.iab-m').hidden);
 const cp=d.querySelector('.iab-copy');cp.onclick=async()=>{const u=location.origin+location.pathname+location.search;let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(e){try{const a=document.createElement('textarea');a.value=u;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}catch(x){}}cp.textContent=ok?t[5]:u};
 const pill=document.createElement('button');pill.type='button';pill.className='iab-pill';pill.textContent=t[6]+' ↗';pill.onclick=()=>{d.hidden=false;how(true);scrollTo({top:0,behavior:red?'auto':'smooth'})};d.querySelector('.iab-x').onclick=()=>{d.hidden=true;sync()};
 document.body.prepend(d);document.body.append(pill);document.body.classList.add('iab-on');const sync=()=>pill.classList.toggle('on',d.hidden||d.getBoundingClientRect().bottom<0);addEventListener('scroll',sync,{passive:true})})();
links();dockSync();
})();
