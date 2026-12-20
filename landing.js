// Лендінг NightLex v2 (3.12.2026): мова сторінки (UA / EN / DA), зоряне небо, знімки гри, вулиця з вікнами й прикрасами за XP,
// «Скажи» з голосом пристрою, «halvfems = 90», діалог, вкладки iPhone / Android, поява при прокрутці. Без зовнішніх бібліотек.
// Тексти EN / DA — у словниках нижче (tools/landing_build.mjs бере їх звідси для /en/ і /da/).
(function(){
'use strict';
var doc=document,root=doc.documentElement;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,c){return (c||doc).querySelector(s)}function $$(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))}

/* ---------- мова ---------- */
var EN={g3n:'Café in Copenhagen',g3l:'A1 dialogue',g3b1:'Hi! What can I get you?',g3b2:'A coffee, please.',g3b3:'Small or large?',g3b4:'“tak” at the end = a polite “please”',tcta_s:'Start without sign-up · 20 minutes a day',tcta:'Start learning',e_tour:'How it looks',h_tour:'Seven screens. That’s the whole game.',sub_tour:'Scroll — each screen lights up another window.',sub_tour_m:'Swipe or tap → — each screen lights up another window.',g1e:'Every evening',g1h:'Your evening — 3 steps',g1p:'Review → new words → practice. One pink button leads the way: 20 minutes, and a window on your street lights up.',g1c:'Step 1 of 3 · ~6 min',g2e:'Words',g2h:'Every word comes with a picture and a voice',g2p:'A drawing, an example and real pronunciation. Each word comes back right when you start to forget it.',g2c:'= to greet',g3e:'Conversation',g3h:'Dialogues like real life',g3p:'Café, doctor, work. Pick an answer or say it out loud — the game helps if something is off.',g4e:'Lantern',g4h:'Show your phone at the pharmacy',g4p:'Phrases for the pharmacy, doctor, school and 112. In big letters — or the game says it for you. Keep your own in “My phrases”.',g4c:'Show in big letters',g5e:'Late-night shop',g5h:'Prices and times by ear',g5p:'“halvfems” is 90, “halv tre” is 2:30. Danish numbers are tricky — here they finally click.',g6e:'Your week',g6h:'See what you can already say',g6p:'Not just numbers: this week’s phrases, with sound. Missed a day? That’s fine.',g7e:'Achievements',g7h:'Rewards for what you’ve done — no pressure',g7p:'Medals for words, days of learning and conversations. Any order, no streaks, no guilt.',g7c:'8 of 18 unlocked',n1:'How it looks',n2:'Street',n3:'On your phone',n4:'FAQ',open:'Start',kick:'For newcomers in Denmark',
tyk:'Try it in 1 minute',tyh:'Three phrases from a Danish day',tys:'Listen and pick what it means. Every phrase you get right lights a window.',tyc:'Continue in the game',tya:'3 more phrases',h1:'Learn Danish<br><span class="grad">for real life in Denmark.</span>',
lead:'The pharmacy, the doctor, school, work — learn exactly what you’ll need tomorrow. 20 minutes a day — and your night-time street gets a little brighter each evening.',
start:'Start learning',sec:'How to add it to your phone',pl1:'Start without sign-up',pl2:'20 min a day',pl3:'iPhone & Android',pl4:'Beginner to B2',
ch1:'= 2:30',ch2:'A window lit up',ch3:'per answer',
e_life:'For real life',h_life:'What you need tomorrow',sub_life:'Not “the cat is on the table” — the phrases and numbers you meet every day in Denmark.',
f1:'Lantern',f1p:'Phrases for the pharmacy, the doctor, school and 112. Show the phrase in big letters — or let the game say it for you.',f1s:'Do you have anything for a headache?',
f2:'Night checkout',f2p:'Prices, times and numbers by ear. Danish numbers are tricky — here they become simple.',
f3:'Talk',f3p:'Dialogues in a café, at the doctor, at work. Say it aloud — and the street windows light up with every correct word.',
e_st:'Your street',h_st:'Every day of learning lights a window',sub_st:'Earn XP and your street at night gets a cat, flowers, string lights, lanterns… Drag the slider and watch it come alive.',st0:'Drag the slider →',
e_how:'How it works',h_how:'20 minutes. Three steps. Every day.',
s1:'Review',s1p:'Words come back right when you start to forget them.',s2:'New words',s2p:'A picture, a natural voice and a sentence from life — not just a translation.',
s3:'Practice',s3p:'Build a sentence, find the mistake, say it aloud — and that’s today done.',
calm:'No pressure: missed a day? No problem. You can also take a break for 3, 7 or 14 days.',
e_in:'It’s a web app',h_in:'Add NightLex to your phone in 20 seconds',sub_in:'No need to look for NightLex in the App Store or Google Play: it opens in your browser. Add it to your home screen and it starts from an icon, full screen, like a normal app.',webv:'<b>Web version</b> — runs in the browser on iPhone and Android, no App Store or Google Play.',in_open:'Open app.nightlex.com',in_desk:'Reading this on a computer? Open nightlex.com on your phone — or just play here in your browser.',
i1:'Open app.nightlex.com in Safari',i2:'Tap “Share” at the bottom',i3:'Choose “Add to Home Screen” → “Add”',
a1:'Open app.nightlex.com in Chrome',a2:'Tap ⋮ at the top right',a3:'Choose “Add to Home screen”',
inst_note:'Tip: on iPhone your progress is safer when the game is on the home screen.',
e_tr:'Honestly',h_tr:'We make this for people, not for ads',
t1:'Open',t2:'Your data is yours',t2p:'Your progress stays on your phone.',
t3:'Honest about the texts',t3p:'Words and sentences were written by AI. Danish speakers have started checking them — we fix every mistake they find.',t4:'Who is behind this?',t4p:'NightLex is a small independent project. The texts and exercises were written by AI; native speakers are checking them step by step, and we fix every mistake they find.',
dn:'Know a Dane? Ask them to check our sentences',dnp:'5 minutes · send them the link nightlex.com/da',
e_faq:'Questions',h_faq:'Common questions',
q1:'Do I need to sign up?',a1x:'Not to start. Open the game and start learning right away — no email, no password.',
q2:'How do I put the game on my phone?',a2x:'Open app.nightlex.com and add it to your home screen: on iPhone — “Share” → “Add to Home Screen”, on Android — ⋮ → “Add to Home screen”. It takes 20 seconds.',
q3:'I’m a complete beginner. Is it for me?',a3x:'Yes. Choose “I’m a beginner” and start from the very first word. If you already know some Danish, a short level test finds where to start.',
q4:'Where is my progress stored?',a4x:'On your phone. We don’t ask for your email; usage statistics without your name, only if you agree. Add the game to your home screen — progress is safer there.',
q5:'Who checks the texts?',a5x:'Words, sentences and translations were written and checked by AI. Danish speakers have started reading our sentences, and we fix every mistake they find. Spot a mistake — tap ⚑ in the game.',
q7:'How much does it cost?',a7x:'Right now every part of the game is open. Later we’ll add NightLex Plus for those who want more practice with AI: voice conversations with AI, explanations of your mistakes, feedback on your writing for the Danish PD2 and PD3 exams, and full mock exams. We’ll post the price and date here in advance.',
q6:'How much time a day?',a6x:'You choose the pace: up to 20, 30 or 60 minutes a day. Missed a day? No problem — you can even take a break.',
h_final:'Your first window lights up<br><span class="grad">tonight.</span>',start2:'Start learning',fin_s:'Start without sign-up · iPhone & Android',
ft1:'Privacy',ft2:'Sources & licenses',ft3:'Native speaker check'};
var DA={g3n:'Café i København',g3l:'dialog A1',g3b4:'«tak» til sidst gør det høfligt',g5c:'= 2.30',tcta_s:'Start uden login · 20 minutter om dagen',tcta:'Tjek sætninger',e_tour:'Sådan ser det ud',h_tour:'Sådan ser spillet ud',sub_tour:'Rul ned – hver skærm tænder lys i endnu et vindue.',sub_tour_m:'Swipe eller tryk → – hver skærm tænder lys i endnu et vindue.',g1e:'Hver aften',g1h:'Din aften — 3 trin',g1p:'Repetition → nye ord → øvelse. Én lyserød knap viser vejen: 20 minutter, og der tændes lys i et vindue på din gade.',g1c:'Trin 1 af 3 · ca. 6 min',g2e:'Ord',g2h:'Hvert ord med billede og lyd',g2p:'En tegning, et eksempel og rigtig udtale. Ordet kommer igen, lige når man er ved at glemme det.',g2c:'= at hilse (вітатися)',g3e:'Samtale',g3h:'Dialoger som i virkeligheden',g3p:'Café, læge, arbejde. Vælg et svar eller sig det højt — spillet hjælper, hvis noget er forkert.',g4e:'Lommelygten',g4h:'Vis telefonen på apoteket',g4p:'Sætninger til apotek, læge, skole og 112. Med stor skrift — eller spillet siger dem for dig. Gem dine egne under »Mine sætninger«.',g4c:'Vis med stor skrift',g5e:'Natkiosken',g5h:'Forstå priser og klokkeslæt, når de bliver sagt',g5p:'»halvfems« er 90, »halv tre« er 2.30. Danske tal er svære — her bliver de til at forstå.',g6e:'Din uge',g6h:'Se, hvad du allerede kan sige',g6p:'Ikke kun tal: ugens nye sætninger – med lyd. Har man sprunget en dag over? Det er helt i orden.',g7e:'Medaljer',g7h:'Belønning for det, man har nået – uden pres',g7p:'Medaljer for ord, dage med læring og samtaler. I din egen rækkefølge – uden streaks og uden dårlig samvittighed.',g7c:'8 af 18 åbnet',n1:'Sådan ser det ud',n2:'Gaden',n3:'På telefonen',n4:'Spørgsmål',open:'Tjek',kick:'Uden login · 5 minutter',
tyk:'Prøv på 1 minut',tyh:'Tre sætninger fra en dansk dag',tys:'Lyt og vælg, hvad det betyder. Hver rigtig sætning tænder et vindue.',tyc:'Fortsæt i spillet',tya:'3 sætninger mere',h1:'Hjælp dine nye naboer<br><span class="grad">med at lære dansk.</span>',
lead:'NightLex er et sprogspil, hvor folk, der er flyttet til Danmark, lærer dansk til hverdagen: apoteket, lægen, skolen, arbejdet. Har du dansk som modersmål? Giv os 5 minutter og tjek vores sætninger.',
start:'Tjek sætninger · 5 min',sec:'Se spillet',pl1:'Start uden login',pl2:'20 min om dagen',pl3:'iPhone og Android',pl4:'Fra begynder til B2',
ch1:'= 2:30',ch2:'Et vindue lyser op',ch3:'pr. svar',
e_life:'Til hverdagen',h_life:'Det, man har brug for i morgen',sub_life:'Ikke “katten er på bordet” — men de sætninger og tal, man møder hver dag i Danmark.',
f1:'Lommelygten',f1p:'Sætninger til apoteket, lægen, skolen og 112. Vis sætningen med stor skrift på telefonen — eller lad spillet sige den for dig.',f1s:'У вас є щось від головного болю? (ukrainsk)',
f2:'Natkiosken',f2p:'Forstå priser, klokkeslæt og numre, når de bliver sagt. Danske tal er svære — her bliver de til at forstå.',
f3:'Samtale',f3p:'Dialoger på en café, hos lægen, på arbejdet. Sig det højt — og gadens vinduer lyser op for hvert rigtigt ord.',
e_st:'Din gade',h_st:'Hver dag, du lærer, tænder lys i et vindue',sub_st:'Med XP får natgaden en kat, blomster, lyskæder, lanterner… Træk i skyderen og se den vågne.',st0:'Træk i skyderen →',
e_how:'Sådan virker det',h_how:'20 minutter. Tre trin. Hver dag.',
s1:'Repetition',s1p:'Ordene kommer igen, lige når man er ved at glemme dem.',s2:'Nye ord',s2p:'Et billede, en naturlig stemme og en sætning fra hverdagen — ikke kun en oversættelse.',
s3:'Øvelse',s3p:'Byg en sætning, find fejlen, sig det højt — så er dagen klaret.',
calm:'Uden pres: springer man en dag over, er det helt fint. Man kan også holde pause i 3, 7 eller 14 dage.',
e_in:'Det er en webapp',h_in:'Læg NightLex på telefonen på 20 sekunder',sub_in:'Du skal ikke lede efter NightLex i App Store eller Google Play: spillet åbner i browseren. Læg det på hjemmeskærmen, så starter det fra et ikon i fuld skærm som en almindelig app.',webv:'<b>Webversion</b> — kører i browseren på iPhone og Android, uden App Store og Google Play.',in_open:'Åbn app.nightlex.com',in_desk:'Læser du på en computer? Åbn nightlex.com på telefonen — eller spil bare her i browseren.',
i1:'Åbn app.nightlex.com i Safari',i2:'Tryk på “Del” nederst',i3:'Vælg “Føj til hjemmeskærm” → “Tilføj”',
a1:'Åbn app.nightlex.com i Chrome',a2:'Tryk på ⋮ øverst til højre',a3:'Vælg “Føj til startskærm”',
inst_note:'Tip: på iPhone gemmes dine fremskridt bedst, når spillet ligger på hjemmeskærmen.',
e_tr:'Ærligt',h_tr:'Vi laver det for mennesker, ikke for reklamer',
t1:'Åben',t2:'Dine data er dine',t2p:'Elevernes fremskridt bliver på deres telefon.',
t3:'Ærligt om teksterne',t3p:'Ord og sætninger er skrevet af AI. Danskere er begyndt at tjekke dem — og vi retter hver fejl, de finder. Måske også dig?',t4:'Hvem står bag — og hvad sker der med mine svar?',t4p:'NightLex er et lille, uafhængigt projekt. Dine svar gemmes på en server i EU uden dit navn, medmindre du selv skriver det, og bruges kun til at rette sætningerne.',
dn:'Er du dansker? Hjælp os med at tjekke sætningerne',dnp:'5 minutter · uden login · dine svar gemmes på vores server',
e_faq:'Spørgsmål',h_faq:'Ofte stillede spørgsmål',
q1:'Skal jeg oprette en konto?',a1x:'Ikke for at komme i gang. Du åbner spillet og går i gang med det samme — uden e-mail og adgangskode.',
q2:'Hvordan får jeg spillet på telefonen?',a2x:'Åbn app.nightlex.com og læg det på hjemmeskærmen: på iPhone — “Del” → “Føj til hjemmeskærm”, på Android — “Installer app”. Det tager 20 sekunder.',
q3:'Hvordan kan jeg hjælpe som dansker?',a3x:'Åbn tjeksiden, læs korte sætninger og tryk “Korrekt”, “Unaturligt” eller skriv en bedre version. 5 minutter hjælper allerede.',
q4:'Hvad sker der med mine svar?',a4x:'De gemmes på vores server i EU og bruges kun til at rette sætningerne. Vi beder ikke om e-mail.',
q5:'Hvem tjekker teksterne?',a5x:'Ord, sætninger og oversættelser er skrevet og tjekket af AI. Danskere er begyndt at læse dem igennem, og vi retter hver fejl, de finder.',
q7:'Hvad koster det?',a7x:'Lige nu er alle dele af spillet åbne. Senere kommer NightLex Plus til dem, der vil øve mere med AI: stemmesamtaler med AI, forklaringer på dine fejl, feedback på dine skriftlige opgaver til PD2 og PD3 og komplette øveprøver. Pris og dato skriver vi her i god tid.',
q6:'Hvor meget tid tager det om dagen?',a6x:'Man vælger selv tempoet: op til 20, 30 eller 60 minutter om dagen. Springer man en dag over, er det helt fint.',
h_final:'Giv en ny nabo en hånd<br><span class="grad">med dansken i aften.</span>',start2:'Tjek sætninger · 5 min',fin_s:'Start uden login · iPhone og Android',
ft1:'Privatliv',ft2:'Kilder og licenser',ft3:'Sprogtjek for dansktalende'};
var UK={};$$('[data-t]').forEach(function(e){var k=e.getAttribute('data-t');if(!(k in UK))UK[k]=e.hasAttribute('data-html')?e.innerHTML:e.textContent});
var LANG=root.getAttribute('data-lang')||'uk';
var APP='https://app.nightlex.com/',CHECK='https://app.nightlex.com/check.html?lang=da';
var FROM=(function(){try{var m=/[?&]from=([\w.-]{1,24})/.exec(location.search);return m?m[1]:''}catch(e){return ''}})();
function withFrom(u){return FROM?u+(u.indexOf('?')<0?'?':'&')+'from='+encodeURIComponent(FROM):u}
function setLang(l){LANG=l;var d=l==='en'?EN:l==='da'?DA:UK;root.lang=l;root.setAttribute('data-lang',l);
 $$('[data-t]').forEach(function(e){var v=d[e.getAttribute('data-t')];if(v==null)return;if(e.hasAttribute('data-html'))e.innerHTML=v;else e.textContent=v});
 $$('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-set')===l?'true':'false')});
 $$('[data-app]').forEach(function(a){a.href=withFrom(APP)});
 var m=$('#ctaMain'),s=$('#ctaSec'),f=$('.final [data-app]');
 if(l==='da'){if(m)m.href=CHECK;if(f)f.href=CHECK;var tc=$('#ctaTour');if(tc)tc.href=CHECK;if(s)s.href=withFrom(APP)}else if(s)s.href='#install';
 if(l==='da')$$('a.btn.sm.main[data-app]').forEach(function(a){a.href=CHECK});   /* (QA) на /da/ кнопка «Tjek» угорі — на перевірку речень, як головна */
 if(window.nxApplySrc)nxApplySrc();
 var pre=l==='en'?'en':'ua';$$('#scr img,.td-phone img').forEach(function(i){i.src='/img/app/'+pre+'_'+i.getAttribute('data-shot')+'.webp'});
 stName=null;xpDraw(+($('#xp')||{}).value||0)}
$$('.lang button').forEach(function(b){b.addEventListener('click',function(){var l=b.getAttribute('data-set');var p=l==='uk'?'/':'/'+l+'/';
 if(location.pathname!==p){location.href=p+(location.search||'');return}setLang(l)})});

/* ---------- зорі ---------- */
(function(){var c=$('#stars');if(!c||!c.getContext)return;var x=c.getContext('2d'),S=[],W=0,H=0,dpr=Math.min(2,window.devicePixelRatio||1);
 function size(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);S=[];var n=Math.round(W*H/5200);
  for(var i=0;i<n;i++)S.push({x:Math.random()*W,y:Math.random()*H*.85,r:Math.random()<.12?1.6:Math.random()*1+.3,p:Math.random()*6.28,s:.4+Math.random()*1.2})}
 /* плавність (20.12.2026): зорі мерехтять ~15 кадрів/с (не 60), стоять, поки сторінка гортається або схована; новий розмір — лише коли справді змінилась ширина
    або висота більш ніж на 150 px (на iPhone рядок адреси під час гортання змінює висоту — раніше полотно перестворювалось посеред гортання) */
 var lt=0,busy=0,sw=0,sh=0;addEventListener('scroll',function(){busy=Date.now()},{passive:true});
 function paint(t){x.clearRect(0,0,W,H);for(var i=0;i<S.length;i++){var s=S[i],a=reduce?.7:.35+.65*Math.abs(Math.sin(s.p+t/1000*s.s));x.globalAlpha=a;x.fillStyle='#fff';x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill()}}
 function draw(t){if(!reduce)requestAnimationFrame(draw);if(document.hidden||t-lt<66||Date.now()-busy<180)return;lt=t;paint(t)}
 function fit(){var w=c.clientWidth,h=c.clientHeight;if(w===sw&&Math.abs(h-sh)<150)return;sw=w;sh=h;size();paint(performance.now())}
 fit();addEventListener('resize',fit);requestAnimationFrame(draw)})();

/* ---------- шапка ---------- */
var nav=$('#nav');function onScroll(){if(nav)nav.classList.toggle('on',scrollY>10);root.classList.toggle('sc',scrollY>260)}addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- знімки гри ---------- */
(function(){var imgs=$$('#scr img'),dots=$('#dots'),i=0,T;if(!imgs.length)return;
 imgs.forEach(function(_,k){var b=doc.createElement('button');b.type='button';b.tabIndex=-1;b.setAttribute('aria-label',String(k+1));b.addEventListener('click',function(){go(k);restart()});dots.appendChild(b)});
 function go(k){imgs[i].classList.remove('on');dots.children[i].classList.remove('on');i=(k+imgs.length)%imgs.length;imgs[i].classList.add('on');dots.children[i].classList.add('on')}
 function restart(){clearInterval(T);if(!reduce)T=setInterval(function(){go(i+1)},3200)}
 dots.children[0].classList.add('on');restart()})();

/* ---------- вулиця ---------- */
var ITEMS=[[1200,'cat','Кіт на підвіконні','A cat on the windowsill','En kat i vinduet'],[3600,'flow','Квіти на вікнах','Window flowers','Blomster i vinduerne'],
 [8400,'gar','Гірлянда над вулицею','String lights','Lyskæder over gaden'],[18000,'ride','Велосипед біля дверей','A bike by the door','En cykel ved døren'],
 [30000,'cafe','Столик кав\'ярні','A café table','Et cafébord'],[48000,'tree','Ялинка на набережній','A tree on the quay','Et juletræ på kajen'],
 [72000,'lant','Небесні ліхтарики','Sky lanterns','Himmellanterner'],[102000,'mus','Вуличний музикант','A street musician','En gademusikant'],
 [144000,'fly','Світлячки над водою','Fireflies over the water','Ildfluer over vandet'],[198000,'shoot','Зорепад','Shooting stars','Stjerneskud'],
 [270000,'wheel','Колесо огляду','A Ferris wheel','Et pariserhjul'],[360000,'fire','Феєрверк','Fireworks','Fyrværkeri']];
// Вулиця ближче й яскравіша (3.12.2026, автор: «будинки треба наближені, яскравіші»): кольорові фасади як Нюгавн у грі, білі рами, теплі вікна.
var HP=[['#c9563f','#9e3f2d'],['#e8b04a','#b9852f'],['#3f7db3','#2c5c88'],['#da7c4b','#ad5d35'],['#5f9a66','#477a4e'],['#b65b8a','#8d4369'],['#4d6c9c','#38517a'],['#e3a157','#b67b3a'],['#8d5ea4','#6c457f']];
function streetSVG(full){var narrow=(window.innerWidth||1200)<700,W=narrow?640:1200,H=320,G=258,s='',win=[],x=-6,i=0,F=function(f){return Math.round(f*W)};
 if(full){var wx0=F(.84),wh='<g class="it" data-k="wheel"><g stroke="#b9a8f0" stroke-width="2.2" fill="none"><circle cx="'+wx0+'" cy="92" r="66"/>';
  for(var k=0;k<12;k++){var a=k*Math.PI/6;wh+='<path d="M'+wx0+' 92L'+(wx0+66*Math.cos(a)).toFixed(1)+' '+(92+66*Math.sin(a)).toFixed(1)+'"/>'}
  wh+='</g>';for(k=0;k<12;k++){a=k*Math.PI/6;wh+='<circle cx="'+(wx0+66*Math.cos(a)).toFixed(1)+'" cy="'+(92+66*Math.sin(a)).toFixed(1)+'" r="5.5" fill="'+(k%2?'#ff7aa8':'#ffd88a')+'"/>'}
  s+=wh+'<path d="M'+wx0+' 92l-28 100M'+wx0+' 92l28 100" stroke="#7c6db0" stroke-width="4"/></g>'}
 while(x<W){var w=118+((i*37)%36),h=168+((i*53)%74),top=G-h,c=HP[(i*5)%HP.length],kind=i%4,rf='#2b2142';
  s+='<rect x="'+x+'" y="'+(top+26)+'" width="'+w+'" height="'+(h-26)+'" fill="'+c[0]+'"/><rect x="'+(x+w-12)+'" y="'+(top+26)+'" width="12" height="'+(h-26)+'" fill="'+c[1]+'"/>';
  if(kind===0)s+='<path d="M'+(x-3)+' '+(top+28)+'L'+(x+w/2)+' '+(top-6)+'L'+(x+w+3)+' '+(top+28)+'z" fill="'+c[0]+'"/><path d="M'+(x-5)+' '+(top+30)+'L'+(x+w/2)+' '+(top-8)+'L'+(x+w+5)+' '+(top+30)+'" stroke="#f2e6d2" stroke-width="3" fill="none"/><circle cx="'+(x+w/2)+'" cy="'+(top+14)+'" r="6" fill="#ffd88a"/>';
  else if(kind===1){var st=w/5;s+='<path d="M'+x+' '+(top+28)+'h'+st+'v-12h'+st+'v-12h'+st+'v12h'+st+'v12h'+st+'z" fill="'+c[0]+'"/>'}
  else if(kind===2)s+='<path d="M'+(x-4)+' '+(top+30)+'L'+(x+14)+' '+(top+4)+'H'+(x+w-14)+'L'+(x+w+4)+' '+(top+30)+'z" fill="'+rf+'"/><rect x="'+(x+w/2-12)+'" y="'+(top+8)+'" width="24" height="18" rx="2" fill="#f2e6d2"/><rect x="'+(x+w/2-8)+'" y="'+(top+11)+'" width="16" height="13" fill="#ffd88a"/>';
  else s+='<path d="M'+x+' '+(top+28)+'Q'+(x+w/2)+' '+(top-16)+' '+(x+w)+' '+(top+28)+'z" fill="'+c[0]+'"/><path d="M'+(x-3)+' '+(top+26)+'h'+(w+6)+'v5h-'+(w+6)+'z" fill="#f2e6d2" opacity=".85"/>';
  var rows=Math.max(2,Math.min(4,Math.floor((h-86)/42)));
  for(var r=0;r<rows;r++)for(var cc=0;cc<2;cc++){var wx=x+18+cc*(w/2-8),wy=top+42+r*42,ww=w/2-28;
   win.push('<rect x="'+(wx-3).toFixed(1)+'" y="'+(wy-3)+'" width="'+(ww+6).toFixed(1)+'" height="32" rx="2" fill="#f2e6d2"/><rect class="w" x="'+wx.toFixed(1)+'" y="'+wy+'" width="'+ww.toFixed(1)+'" height="26" rx="1.5" fill="#241d44"/><path d="M'+(wx+ww/2).toFixed(1)+' '+wy+'v26M'+wx.toFixed(1)+' '+(wy+13)+'h'+ww.toFixed(1)+'" stroke="#f2e6d2" stroke-width="2"/>')}
  s+='<rect x="'+(x+w/2-13)+'" y="'+(G-40)+'" width="26" height="40" rx="12" fill="#2a1f3c"/><rect x="'+(x+w/2-17)+'" y="'+(G-4)+'" width="34" height="4" fill="#5b4a6e"/><circle cx="'+(x+w/2+20)+'" cy="'+(G-44)+'" r="4" fill="#ffd88a"/><circle cx="'+(x+w/2+20)+'" cy="'+(G-44)+'" r="11" fill="#ffd88a" opacity=".22"/>';
  x+=w-1;i++}
 s+=win.join('');
 // ніч поверх фасадів — м'яко, щоб кольори лишились яскравими
 s='<defs><linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1440" stop-opacity=".05"/><stop offset="1" stop-color="#1a1440" stop-opacity=".32"/></linearGradient></defs>'+s+'<rect x="0" y="0" width="'+W+'" height="'+G+'" fill="url(#nt)" pointer-events="none"/>';
 var it={
  cat:'<g class="it" data-k="cat"><ellipse cx="'+F(.21)+'" cy="'+(G-76)+'" rx="11" ry="8" fill="#120f24"/><circle cx="'+(F(.21)+2)+'" cy="'+(G-88)+'" r="7" fill="#120f24"/><path d="M'+(F(.21)-3)+' '+(G-93)+'l1-7 4 5zM'+(F(.21)+7)+' '+(G-93)+'l-1-7-4 5z" fill="#120f24"/><path d="M'+(F(.21)+11)+' '+(G-74)+'q12-2 9-16" stroke="#120f24" stroke-width="3" fill="none"/></g>',
  flow:'<g class="it" data-k="flow">'+[.06,.31,.52,.74].map(function(f){var px=F(f),py=G-120;return '<rect x="'+(px-2)+'" y="'+py+'" width="40" height="7" rx="2" fill="#7a4a2c"/>'+[0,1,2,3,4].map(function(j){return '<circle cx="'+(px+4+j*8)+'" cy="'+(py-3)+'" r="4.2" fill="'+['#ff7aa8','#ffd36e','#c8a2ff','#ff9e6e','#a8e9cf'][j]+'"/>'}).join('')}).join('')+'</g>',
  gar:'<g class="it" data-k="gar"><path d="M0 52Q'+F(.25)+' 112 '+F(.5)+' 52Q'+F(.75)+' 112 '+W+' 52" stroke="#6a5c9a" stroke-width="1.6" fill="none"/>'+Array.from({length:28},function(_,j){var h=j<14?0:1,u=(j-h*14)/14,px=(h*.5+u*.5)*W,py=52+120*u*(1-u);return '<circle class="fly" style="animation-delay:'+(j%5)*.4+'s" cx="'+px.toFixed(1)+'" cy="'+(py+4).toFixed(1)+'" r="4.5" fill="'+['#ff7aa8','#ffd36e','#a8e9cf','#9cc8ff','#ff9e6e'][j%5]+'"/>'}).join('')+'</g>',
  bike:(function(){var bx=F(.42);return '<g class="it" data-k="bike" stroke="#f2ecff" stroke-width="2.6" fill="none"><circle cx="'+bx+'" cy="'+(G-11)+'" r="11"/><circle cx="'+(bx+33)+'" cy="'+(G-11)+'" r="11"/><path d="M'+bx+' '+(G-11)+'l10-18h15l8 18M'+(bx+10)+' '+(G-29)+'l7 18h9M'+(bx+23)+' '+(G-29)+'l-2-6h7"/><path d="M'+(bx+18)+' '+(G-22)+'h13l-2 7h-10z" fill="#e2483d" stroke="none"/></g>'})(),
  cafe:(function(){var cx=F(.63);return '<g class="it" data-k="cafe"><path d="M'+(cx-28)+' '+(G-74)+'l28-15 28 15z" fill="#e2483d"/><path d="M'+cx+' '+(G-89)+'v74" stroke="#f2ecff" stroke-width="2.2"/><ellipse cx="'+cx+'" cy="'+(G-17)+'" rx="18" ry="4.5" fill="#f2ecff"/><path d="M'+cx+' '+(G-15)+'v15M'+(cx-22)+' '+G+'v-18h8v-11M'+(cx+22)+' '+G+'v-18h-8v-11" stroke="#f2ecff" stroke-width="2.6" fill="none"/></g>'})(),
  tree:(function(){var tx=F(.93);return '<g class="it" data-k="tree"><path d="M'+tx+' '+(G-86)+'l24 30h-12l20 26h-13l20 26h-78l20-26h-13l20-26h-12z" fill="#2f7a4c"/><rect x="'+(tx-4)+'" y="'+(G-4)+'" width="8" height="6" fill="#5a3c28"/>'+[[-10,-46,'#ff7aa8'],[10,-34,'#ffd36e'],[-16,-22,'#a8e9cf'],[18,-14,'#ff9e6e']].map(function(p){return '<circle class="fly" cx="'+(tx+p[0])+'" cy="'+(G+p[1])+'" r="4" fill="'+p[2]+'"/>'}).join('')+'<path d="M'+tx+' '+(G-92)+'l2.2 5.5 5.6.5-4.3 3.4 1.3 5.6-4.8-3-4.8 3 1.3-5.6-4.3-3.4 5.6-.5z" fill="#ffd36e"/></g>'})(),
  lant:'<g class="it" data-k="lant">'+[[.12,40,0],[.28,22,1.5],[.47,48,3],[.6,16,.8],[.72,38,2.2]].map(function(p){var px=F(p[0]);return '<g class="lant" style="animation-delay:-'+p[2]+'s"><circle cx="'+px+'" cy="'+p[1]+'" r="14" fill="#ff9e5c" opacity=".22"/><path d="M'+(px-6)+' '+(p[1]-7)+'h12l2 14h-16z" fill="#ffb066"/></g>'}).join('')+'</g>',
  mus:(function(){var mx=F(.31);return '<g class="it" data-k="mus"><circle cx="'+mx+'" cy="'+(G-62)+'" r="8" fill="#120f24"/><path d="M'+(mx-9)+' '+(G-53)+'h18l2 30h-22z" fill="#120f24"/><path d="M'+(mx-6)+' '+(G-23)+'l-2 23M'+(mx+6)+' '+(G-23)+'l2 23" stroke="#120f24" stroke-width="5"/><ellipse cx="'+(mx+13)+'" cy="'+(G-37)+'" rx="9" ry="7" fill="#c47a52" transform="rotate(-30 '+(mx+13)+' '+(G-37)+')"/><path d="M'+(mx+17)+' '+(G-41)+'l18-18" stroke="#c47a52" stroke-width="2.8"/><text x="'+(mx+30)+'" y="'+(G-70)+'" font-size="18" fill="#ffd36e">♪</text></g>'})(),
  fly:'<g class="it" data-k="fly">'+[.05,.17,.3,.43,.56,.68,.8,.92].map(function(f,j){return '<circle class="fly" style="animation-delay:-'+(j*.6)+'s" cx="'+F(f)+'" cy="'+(G+24+(j%3)*14)+'" r="3.2" fill="#d9ff7a"/>'}).join('')+'</g>',
  shoot:'<g class="it" data-k="shoot"><path d="M'+F(.18)+' 26l-60 20M'+F(.52)+' 12l-60 20M'+F(.8)+' 34l-60 20" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/></g>',
  fire:'<g class="it fw" data-k="fire">'+[[.22,56,'#ff7aa8'],[.5,36,'#ffd36e'],[.75,62,'#a8e9cf']].map(function(p){var g='',px=F(p[0]);for(var j=0;j<12;j++){var a=j*Math.PI/6;g+='<path d="M'+(px+6*Math.cos(a)).toFixed(1)+' '+(p[1]+6*Math.sin(a)).toFixed(1)+'L'+(px+26*Math.cos(a)).toFixed(1)+' '+(p[1]+26*Math.sin(a)).toFixed(1)+'" stroke="'+p[2]+'" stroke-width="3.2" stroke-linecap="round"/>'}return g}).join('')+'</g>'};
 if(full)for(var key in it)s+=it[key];
 s+='<rect x="0" y="'+G+'" width="'+W+'" height="'+(H-G)+'" fill="#14102a"/><rect x="0" y="'+G+'" width="'+W+'" height="5" fill="#3a2f55"/>'+Array.from({length:Math.round(W/80)},function(_,j){return '<rect x="'+(j*80+18)+'" y="'+(G+16+(j%3)*12)+'" width="'+(28+(j%4)*12)+'" height="3.5" rx="1.5" fill="#ffd88a" opacity=".28"/>'}).join('');
 return '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMax slice">'+s+'</svg>'}
function mountStreet(id,full){var el=$('#'+id);if(!el)return null;
 if(window.nxStreet){el.classList.remove('scene');el.innerHTML=window.nxStreet((window.innerWidth||1200)<700?700:1200);return el}
 if(window.NX_SCENE){var h=el.clientHeight||220,k=id==='playStreet'?1:1.2,w=h*k*390/330,n=Math.max(1,Math.ceil((el.clientWidth||innerWidth)/w));if(n%2===0)n++;
  el.classList.add('scene');var th=Math.round(h*k),tw=Math.round(w);el.innerHTML=Array.from({length:n},function(_,i){return '<div class="sc-t'+(i===(n-1)/2?' mid':'')+'" style="width:'+tw+'px;height:'+th+'px">'+window.NX_SCENE+'</div>'}).join('');return el}
 el.innerHTML=streetSVG(full);return el}
var heroSt=mountStreet('heroStreet',false),finSt=mountStreet('finStreet',false),play=mountStreet('playStreet',true),NARROW=(window.innerWidth||1200)<700;
addEventListener('resize',function(){var n=(window.innerWidth||1200)<700;if(n===NARROW)return;NARROW=n;heroSt=mountStreet('heroStreet',false);finSt=mountStreet('finStreet',false);play=mountStreet('playStreet',true);if(heroSt)lightUp(heroSt,.62,false);if(finSt)lightUp(finSt,.85,false);stName=null;xpDraw(+($('#xp')||{}).value||0)});
function lightUp(el,frac,anim){if(el&&el.classList.contains('scene'))return;var w=$$('.w',el);var order=w.map(function(_,k){return k}).sort(function(a,b){return ((a*7919)%97)-((b*7919)%97)});
 var n=Math.round(w.length*frac);order.forEach(function(k,j){var on=j<n;if(!anim)w[k].classList.toggle('lit',on);else if(on)setTimeout(function(){w[k].classList.add('lit')},j*90)})}
if(heroSt)lightUp(heroSt,.62,!reduce);
if(finSt){var fo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){lightUp(finSt,.85,!reduce);fo.disconnect()}})},{threshold:.3});fo.observe(finSt)}
var stName=null;
// повзунок — 12 кроків, по одному на прикрасу (огляд колег 3.12.2026: XP до 360 000 стискали перші прикраси в куток)
function xpOf(i){return i>0?ITEMS[Math.min(i,ITEMS.length)-1][0]:0}
function xpDraw(i){var v=xpOf(i),n=$('#xpN');if(n)n.textContent=String(v).replace(/\B(?=(\d{3})+$)/g,'\u202f');if(!play)return;lightUp(play,Math.min(1,.15+i/ITEMS.length*.85),false);var last=null;
 ITEMS.forEach(function(t){var on=v>=t[0];$$('[data-k="'+t[1]+'"],[data-st="'+t[1]+'"]',play).forEach(function(g){g.classList.toggle('show',on);g.classList.toggle('sc-off',!on)});if(on)last=t});
 var p=$('#stNew');if(!p)return;var nm=last?(LANG==='en'?last[3]:LANG==='da'?last[4]:last[2]):null;
 if(nm!==stName){stName=nm;p.textContent=nm?'✨ '+nm:(LANG==='en'?EN.st0:LANG==='da'?DA.st0:UK.st0)}}
var xr=$('#xp');if(xr){xr.addEventListener('input',function(){xpDraw(+xr.value)});xpDraw(0);
 var stp=$('#stNew'),auto=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting||reduce||+xr.value)return;auto.disconnect();if(stp)stp.setAttribute('aria-live','off');var v=0,T=setInterval(function(){v+=1;if(v>3||+xr.dataset.touched){clearInterval(T);if(stp)stp.setAttribute('aria-live','polite');return}xr.value=v;xpDraw(v)},700)})},{threshold:.5});
 auto.observe(xr);xr.addEventListener('pointerdown',function(){xr.dataset.touched='1'})}

/* вбудований браузер Instagram / TikTok / Facebook: там немає «На екран „Додому“» і прогрес може загубитися → помітна підказка відкрити в Safari / Chrome.
   4.12.2026 (автор, перевірка на iPhone в Instagram: «плашку зробити більш видною»): яскрава смуга з кроками 1–2, стрілка-пульс до ⋯ угорі праворуч,
   «Скопіювати посилання»; коли гортаєш — плаваюча кнопка внизу «Відкрий у Safari ↗» (повертає до підказки). */
(function(){var ua=navigator.userAgent||'';if(!/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|BytedanceWebview|Line\//i.test(ua))return;
 var ios=/iPhone|iPad|iPod/i.test(ua),B=ios?'Safari':'Chrome',BU=ios?'Safari':'браузері',BE=ios?'Safari':'your browser',BD=ios?'Safari':'browseren',T={
  uk:['Відкрий NightLex у '+BU,'Тут, у вбудованому браузері, гру не можна поставити на екран, а прогрес може загубитися.','Натисни <b class="iab-dots">⋯</b> угорі праворуч','Обери <b>«Відкрити в браузері»</b>'+(ios?' або <b>«Відкрити в Safari»</b>':' або <b>«Відкрити в Chrome»</b>'),'Скопіювати посилання','Скопійовано — встав у '+(ios?'Safari':'браузер'),'Відкрий у '+BU,'Закрити'],
  en:['Open NightLex in '+BE,'In this in-app browser the game can’t be added to your Home Screen, and progress may get lost.','Tap <b class="iab-dots">⋯</b> at the top right','Choose <b>“Open in browser”</b>'+(ios?' or <b>“Open in Safari”</b>':' or <b>“Open in Chrome”</b>'),'Copy link','Copied — paste it in '+BE,'Open in '+BE,'Close'],
  da:['Åbn NightLex i '+BD,'I denne indbyggede browser kan spillet ikke lægges på hjemmeskærmen, og dine svar kan gå tabt.','Tryk på <b class="iab-dots">⋯</b> øverst til højre','Vælg <b>»Åbn i browser«</b>'+(ios?' eller <b>»Åbn i Safari«</b>':' eller <b>»Åbn i Chrome«</b>'),'Kopiér link','Kopieret — indsæt det i '+BD,'Åbn i '+BD,'Luk']},t=T[LANG]||T.uk;
 var d=document.createElement('div');d.className='iab';d.setAttribute('role','note');
 d.innerHTML='<span class="iab-ptr" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span><b class="iab-t"></b><p class="iab-p"></p><ol class="iab-s"><li><i>1</i><span></span></li><li><i>2</i><span></span></li></ol><div class="iab-r"><button type="button" class="iab-copy"></button><button type="button" class="iab-x">×</button></div>';
 d.querySelector('.iab-t').textContent=t[0];d.querySelector('.iab-p').textContent=t[1];var li=d.querySelectorAll('.iab-s span');li[0].innerHTML=t[2];li[1].innerHTML=t[3];
 var cp=d.querySelector('.iab-copy');cp.textContent=t[4];var x=d.querySelector('.iab-x');x.setAttribute('aria-label',t[7]);
 cp.onclick=function(){var u=location.origin+location.pathname+location.search;var ok=false;try{navigator.clipboard.writeText(u);ok=true}catch(e){}
  if(!ok){try{var a=document.createElement('textarea');a.value=u;document.body.appendChild(a);a.select();ok=document.execCommand('copy');a.remove()}catch(e){}}cp.textContent=ok?t[5]:u;cp.classList.add('ok')};
 var pill=document.createElement('button');pill.type='button';pill.className='iab-pill';pill.innerHTML='<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';pill.querySelector('span').textContent=t[6];
 pill.onclick=function(){d.style.display='';scrollTo({top:0,behavior:'smooth'});d.classList.remove('pulse');void d.offsetWidth;d.classList.add('pulse')};
 x.onclick=function(){d.style.display='none'};document.body.insertBefore(d,document.body.firstChild);document.body.appendChild(pill);document.body.classList.add('iab-on');  /* 5.12.2026: місце під плаваючою кнопкою, щоб вона не закривала низ сторінки */
 var tk=false;addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;var r=d.getBoundingClientRect();pill.classList.toggle('on',d.style.display==='none'||r.bottom<0)})},{passive:true})})();

/* ---------- «Скажи» ---------- */
(function(){var b=$('#sayDemo');if(!b)return;b.addEventListener('click',function(){try{var ss=window.speechSynthesis;if(!ss)return;ss.cancel();
 var u=new SpeechSynthesisUtterance(b.querySelector('.w').textContent);u.lang='da-DK';u.rate=.9;var v=(ss.getVoices()||[]).filter(function(x){return /^da/i.test(x.lang)})[0];if(v)u.voice=v;
 b.classList.add('on');u.onend=function(){b.classList.remove('on')};ss.speak(u);setTimeout(function(){b.classList.remove('on')},4000)}catch(e){}})})();

/* ---------- halvfems = 90 ---------- */
(function(){var f=$('#flip');if(!f)return;var P=[['halvfems',90],['halvtreds',50],['tres',60],['halvfjerds',70],['firs',80],['femogtyve',25],['halv tre','2:30']],i=0;
 if(reduce)return;setInterval(function(){i=(i+1)%P.length;var w=$('.fw',f),n=$('.fn',f);w.textContent=P[i][0];n.textContent=P[i][1];n.classList.remove('tick');void n.offsetWidth;n.classList.add('tick')},2400)})();

/* ---------- діалог, поява при прокрутці ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');
 if(e.target.id==='chat')$$('.b',e.target).forEach(function(b,k){setTimeout(function(){b.classList.add('show')},reduce?0:300+k*700)});io.unobserve(e.target)})},{threshold:.25});
$$('.sec h2,.fc,.steps li,.inst li,.tc,.dane,.faq details').forEach(function(e){e.classList.add('rv');io.observe(e)});var ch=$('#chat');if(ch)io.observe(ch);

/* ---------- iPhone / Android ---------- */
$$('.tabs button').forEach(function(b){b.addEventListener('click',function(){var os=b.getAttribute('data-os');$$('.tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b?'true':'false')});
 $$('.inst').forEach(function(o){o.hidden=o.getAttribute('data-os')!==os})})});
(function(){var a=/android/i.test(navigator.userAgent||'');if(a){var b=$('.tabs [data-os="and"]');if(b)b.click()}})();

setLang(LANG);
})();

/* 4.12.2026: мітка джерела з відео (?src=tt / ig / … або utm_source) іде далі в гру — щоб в адмінці «Повернення» було видно, яке відео приводить людей, що повертаються. Без імен і без cookie. */
window.nxApplySrc=function(){try{var q=new URLSearchParams(location.search),s=(q.get('src')||q.get('utm_source')||q.get('from')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,20);if(!s)return;
  document.querySelectorAll('a[href^="https://app.nightlex.com/"]').forEach(function(a){if(/check\.html/.test(a.href))return;var u=new URL(a.href);u.searchParams.set('src',s);a.href=u.toString()})}catch(e){}};nxApplySrc();   /* 5.12.2026 (QA): викликається й після зміни мови — мітка не губиться */

/* 4.12.2026 (автор: «більше екранів з телефоном, щоб кожен щось розповідав» + «анімацію, щоб було вау»): 7 глав.
   Глава заходить у кадр → номер-віконце засвічується, телефон виринає з 3D-нахилу, сяйво розгорається, відблиск пробігає екраном, бульбашка вискакує.
   Під час прокрутки телефон трохи «пливе» (паралакс). prefers-reduced-motion — усе одразу, без руху. */
/* ---------- «Як це виглядає» (20.12.2026): на комп'ютері телефон стоїть, екрани змінюються під час прокрутки;
   на телефоні (≤ 820 px) глави гортаються вбік — свайп, стрілки або дотик до віконця (автор: «незручно читати», коли текст їде під телефон) ---------- */
(function(){try{var sc=document.getElementById('tourSc');if(!sc)return;var dev=sc.querySelector('.tour-dev'),ph=sc.querySelector('.td-phone'),root=document.documentElement;
  var all=[].slice.call(sc.querySelectorAll('.ch')),wins=[].slice.call(sc.querySelectorAll('.td-wins i'));
  var avail=function(e){return !(e.classList.contains('no-da')&&root.getAttribute('data-lang')==='da')};
  var steps=all.filter(avail);if(!steps.length)return;
  root.classList.add('tour-js');
  var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HALO=[['rgba(255,122,168,.42)','rgba(143,107,255,.22)'],['rgba(255,210,122,.42)','rgba(255,122,168,.2)'],['rgba(143,107,255,.45)','rgba(110,200,255,.18)'],['rgba(255,196,120,.5)','rgba(255,150,90,.16)'],['rgba(120,230,200,.36)','rgba(143,107,255,.22)'],['rgba(255,122,168,.4)','rgba(255,210,122,.2)'],['rgba(168,140,255,.45)','rgba(255,122,168,.2)']];
  var ARIA={uk:['Попередній екран','Наступний екран'],en:['Previous screen','Next screen'],da:['Forrige skærm','Næste skærm']};
  var bP=sc.querySelector('.td-arr.prev'),bN=sc.querySelector('.td-arr.next');
  var cur=-1,deck=false,tick=false;
  function arrows(){if(!bP||!bN)return;var a=ARIA[root.getAttribute('data-lang')]||ARIA.uk;bP.setAttribute('aria-label',a[0]);bN.setAttribute('aria-label',a[1]);bP.disabled=cur<=0;bN.disabled=cur>=steps.length-1}
  function show(k){if(k===cur)return;var prev=cur;cur=k;var n=steps[k].getAttribute('data-n');dev.setAttribute('data-i',n);
    var h=HALO[(+n-1)%HALO.length];dev.style.setProperty('--h1',h[0]);dev.style.setProperty('--h2',h[1]);
    [].forEach.call(sc.querySelectorAll('.td-scr img'),function(im){var on=im.getAttribute('data-i')===n;
      if(on){im.classList.remove('was');im.classList.add('on')}else if(im.classList.contains('on')){im.classList.remove('on');im.classList.add('was')}else im.classList.remove('was')});
    [].forEach.call(sc.querySelectorAll('.td-chips .ch-chip'),function(c){c.classList.toggle('on',c.getAttribute('data-i')===n)});
    wins.filter(avail).forEach(function(w,j){w.classList.toggle('lit',j<=k);w.classList.toggle('cur',j===k)});
    steps.forEach(function(s,j){s.classList.toggle('act',j===k);if(j<=k)s.classList.add('in')});
    if(prev>=0&&!red){ph.classList.remove('flash');void ph.offsetWidth;ph.classList.add('flash')}
    arrows()}
  function upd(){tick=false;var st2=all.filter(avail);if(st2.length!==steps.length){steps=st2;cur=-1}
    if(deck){show(Math.max(0,Math.min(steps.length-1,cur)));arrows();return}
    var line=innerHeight*.55,k=0;steps.forEach(function(s,j){if(s.getBoundingClientRect().top<line)k=j});show(k);
    if(red)return;var r=steps[k].getBoundingClientRect(),p=Math.max(0,Math.min(1,(line-r.top)/Math.max(1,r.height)));
    ph.style.setProperty('--try',((p-.5)*-16-2).toFixed(2)+'deg');ph.style.setProperty('--trx',(5-p*4).toFixed(2)+'deg')}
  function go(k,d){if(k<0||k>=steps.length||k===cur)return;
    if(!deck){steps[k].scrollIntoView({behavior:red?'auto':'smooth',block:'center'});return}
    sc.classList.toggle('back',d<0);show(k);
    if(!red){ph.style.setProperty('--try',(d>0?-18:6)+'deg');clearTimeout(go.t);go.t=setTimeout(function(){ph.style.setProperty('--try','-7deg')},420)}}
  function mode(){var m=innerWidth<=820;if(m!==deck){deck=m;sc.classList.toggle('deck',m);ph.style.setProperty('--try','-7deg');ph.style.setProperty('--trx','5deg')}upd()}
  if(bP)bP.addEventListener('click',function(){go(cur-1,-1)});if(bN)bN.addEventListener('click',function(){go(cur+1,1)});
  wins.forEach(function(w,i){w.addEventListener('click',function(){var k=steps.indexOf(all[i]);if(k>=0)go(k,k>cur?1:-1)})});
  var x0=null,y0=0;sc.addEventListener('touchstart',function(e){if(!deck||e.touches.length>1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  sc.addEventListener('touchend',function(e){if(!deck||x0===null)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)go(cur+(dx<0?1:-1),dx<0?1:-1)},{passive:true});
  addEventListener('scroll',function(){if(!deck&&!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',mode);mode();
  if(window.MutationObserver)new MutationObserver(function(){requestAnimationFrame(upd)}).observe(root,{attributes:true,attributeFilter:['data-lang']})}catch(e){}})();
/* ---------- перший екран: телефон злегка повертається за курсором (лише миша) ---------- */
(function(){var st=document.querySelector('.hero .stage');if(!st||!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var raf=0,tx=0,ty=0;st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5);ty=((e.clientY-r.top)/r.height-.5);if(!raf)raf=requestAnimationFrame(function(){raf=0;st.style.setProperty('--hx',(tx*12).toFixed(2)+'deg');st.style.setProperty('--hy',(ty*-10).toFixed(2)+'deg')})});
  st.addEventListener('pointerleave',function(){st.style.setProperty('--hx','0deg');st.style.setProperty('--hy','0deg')})})();
/* ---------- смужка прочитаного вгорі й «прожектор» на картках (лише миша) ---------- */
(function(){var nav=document.getElementById('nav');if(!nav)return;var st=document.createElement('div');st.className='nav-st';st.setAttribute('aria-hidden','true');nav.appendChild(st);
  /* вулиця під шапкою (20.12.2026): будиночки на всю ширину, вікна засвічуються в розкиданому порядку, поки гортаєш сторінку; унизу світиться вся */
  var ws=[],ord=[],t=false,W=0;
  function build(){if(innerWidth===W)return;W=innerWidth;st.innerHTML='';ws=[];var x=0,i=0,seed=11;var r=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
    while(x<W+40){var w=22+Math.round(r()*16),h=7+Math.round(r()*6),n=w>30?3:2,b=document.createElement('b');b.style.width=w+'px';b.style.height=h+'px';if(r()<.3)b.className='f';
      for(var k=0;k<n;k++){var e=document.createElement('i');b.appendChild(e);ws.push(e)}st.appendChild(b);x+=w+2;i++}
    ord=ws.map(function(_,k){return k});for(var a=ord.length-1;a>0;a--){var c=Math.floor(r()*(a+1)),z=ord[a];ord[a]=ord[c];ord[c]=z}}
  var ln=-1,lall=null;
  function u(){t=false;var w0=W;build();if(W!==w0)ln=-1;var h=document.documentElement.scrollHeight-innerHeight,p=h>0?Math.min(1,scrollY/h):0,n=Math.round(p*ws.length),all=p>.995;
    if(n!==ln){ord.forEach(function(k,j){ws[k].classList.toggle('lit',j<n)});ln=n}if(all!==lall){st.classList.toggle('all',all);lall=all}}
  addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(u)}},{passive:true});addEventListener('resize',u);u();
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  [].forEach.call(document.querySelectorAll('.tc,.inst li,.faq details'),function(c){c.classList.add('spot');c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})})})();

/* фінал: велике вікно засвічується, коли до нього догортаєш (20.12.2026) */
(function(){var w=document.getElementById('finWin');if(!w)return;if(!('IntersectionObserver' in window)){w.classList.add('lit');return}
  var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){w.classList.add('lit');o.disconnect()}})},{threshold:.6});o.observe(w)})();

/* ---------- «Спробуй за 1 хвилину» (20.12.2026, автор: «зроби цікавішим» → «роби як радиш»; «30 варіантів», «кожен новий — новий варіант»):
   30 фраз з данського дня (дані — tools/landing/try_phrases.py; перший варіант у даних — правильний), щоразу 3 випадкові без повторів, поки не пройдено всі 30;
   варіанти відповіді перемішуються. Кожна вгадана фраза засвічує будинок. Нічого не зберігається в браузері (лендінг без cookies і localStorage).
   Голос — ті самі записи, що в грі: voice-da0/1.nightlex.com/<ttsKey(текст)>.m4a (ключ 0–7 → da0, 8–f → da1); немає — голос пристрою. Без оцінок і таймера. ---------- */
(function(){var $=function(x){return document.querySelector(x)};var Q=$('#tryQ'),card=$('#tryCard'),end=$('#tryEnd');if(!Q||!card||!end)return;
  /* [данська, ключ запису, [uk ×3], пояснення uk, [en ×3], пояснення en] */
  var P=[["En kaffe, tak.","1f3686333a56",["Каву, будь ласка.","Чай, дякую.","Рахунок, будь ласка."],"kaffe — кава. tak — «дякую»; у проханні данці ставлять tak там, де ми кажемо «будь ласка».",["A coffee, please.","A tea, thanks.","The check, please."],"kaffe = coffee. tak means “thanks”; Danes put it at the end of a request where English uses “please”."],["Har I noget mod hovedpine?","763ac5c1b38b",["У вас є щось від головного болю?","Де тут найближча аптека?","У мене болить зуб."],"hovedpine — головний біль (hoved — голова), mod — «проти»: дослівно «щось проти головного болю». Фраза для аптеки.",["Do you have anything for a headache?","Where is the nearest pharmacy?","I have a toothache."],"hovedpine = headache (hoved = head). A pharmacy phrase."],["Hvad er klokken? Den er halv fire.","1c3d26484c5a",["Котра година? — Пів на четверту (3:30).","Котра година? — Пів на п’яту (4:30).","Котра година? — Четверта (4:00)."],"halv fire — дослівно «пів четвертої», тобто 3:30, як наше «пів на четверту». Не 4:30!",["What time is it? — Half past three (3:30).","What time is it? — Half past four (4:30).","What time is it? — Four o’clock (4:00)."],"halv fire = 3:30: literally “half four”, counted toward four. Careful: in British English “half four” means 4:30!"],["Undskyld, hvor er stationen?","c7eb8f797c11",["Вибачте, де вокзал?","Вибачте, котра година?","Вибачте, де туалет?"],"undskyld — «вибачте», hvor — «де». -en у кінці stationen — означений артикль, як англійське the: en station → stationen.",["Excuse me, where is the station?","Excuse me, what time is it?","Excuse me, where is the restroom?"],"undskyld = excuse me, hvor = where. The -en ending in stationen works like “the”."],["Kan jeg betale med kort?","737ec5bf713d",["Можна заплатити карткою?","Можна мені пакет?","Скільки це коштує?"],"betale med kort — платити карткою. kort — це й «картка», і «мапа», а ще «короткий».",["Can I pay by card?","Can I get a bag?","How much does it cost?"],"betale med kort = pay by card. kort is also “map” — and “short”."],["Hvor er toilettet?","a447dbcc2ae4",["Де туалет?","Де вихід?","Де каса?"],"toilettet — «туалет» із закінченням -et: слово середнього роду (et toilet).",["Where is the restroom?","Where is the exit?","Where is the checkout?"],"toilettet = the toilet; -et is “the” for et-words (et toilet)."],["Taler du engelsk?","91d34d4479da",["Ти говориш англійською?","Ти розумієш данську?","Ти живеш тут?"],"taler du — «ти говориш». Данці кажуть du («ти») навіть незнайомим. Питання без питального слова починається з дієслова: du taler → taler du?",["Do you speak English?","Do you understand Danish?","Do you live here?"],"taler du = do you speak. A yes/no question starts with the verb (du taler → taler du?), and Danes say du even to strangers."],["Kan du gentage det?","87ebc7f183c7",["Можеш повторити?","Можеш говорити повільніше?","Можеш допомогти?"],"gentage — повторити, det — «це». Дуже корисна фраза на початку.",["Can you repeat that?","Can you speak more slowly?","Can you help?"],"gentage = repeat, det = that. A lifesaver phrase for beginners."],["Hvornår åbner I?","1dfb08ff7c79",["Коли ви відчиняєтесь?","Коли ви зачиняєтесь?","Де ви знаходитесь?"],"åbner — відчиняє, lukker — зачиняє. I (з великої) — «ви» до кількох людей чи закладу.",["When do you open?","When do you close?","Where are you located?"],"åbner = open, lukker = close. Capital I is “you” for several people or a business."],["Jeg vil gerne bestille en tid hos lægen.","67406478881b",["Я хочу записатися до лікаря.","Я хочу скасувати запис до лікаря.","Лікар сьогодні не працює."],"jeg vil gerne — ввічливе «хочу / хотілося б». bestille en tid — записатися (дослівно «замовити час»), hos lægen — у лікаря.",["I’d like to book a doctor’s appointment.","I’d like to cancel my doctor’s appointment.","The doctor isn’t working today."],"jeg vil gerne = I’d like (polite). bestille en tid = book an appointment (literally “order a time”); hos lægen = at the doctor’s."],["Jeg har ondt i halsen.","4f12841941ce",["У мене болить горло.","У мене болить живіт.","У мене болить вухо."],"have ondt i — «боліти»: i halsen — горло, i maven — живіт, i øret — вухо.",["My throat hurts.","My stomach hurts.","My ear hurts."],"have ondt i = something hurts: i halsen = throat, i maven = stomach, i øret = ear."],["En billet til Nørreport, tak.","c5ad3e449c5f",["Один квиток до Nørreport, будь ласка.","Квиток туди й назад до Nørreport, будь ласка.","Коли наступний потяг до Nørreport?"],"billet — квиток, til — до. Nørreport — станція в центрі Копенгагена.",["One ticket to Nørreport, please.","A return ticket to Nørreport, please.","When is the next train to Nørreport?"],"billet = ticket, til = to. Nørreport is a station in central Copenhagen."],["Hvornår kører det næste tog til Odense?","80d47ba15cde",["Коли наступний потяг до Оденсе?","Звідки відходить потяг до Оденсе?","Скільки коштує квиток до Оденсе?"],"hvornår — коли, kører — їде (відходить), det næste tog — наступний потяг.",["When does the next train to Odense leave?","Where does the train to Odense leave from?","How much is a ticket to Odense?"],"hvornår = when, kører = runs/leaves, det næste tog = the next train."],["Toget er forsinket.","617fe7c49e97",["Потяг запізнюється.","Потяг скасовано.","Потяг уже прибув."],"forsinket — запізнюється (затримується). toget — «потяг» із закінченням -et.",["The train is delayed.","The train is cancelled.","The train has arrived."],"forsinket = delayed. toget = the train (-et ending)."],["Kan jeg få en kvittering?","8f8eecbe879a",["Можна чек?","Можна пакет?","Можна решту?"],"kan jeg få — «можна мені…» (дослівно «чи можу я отримати»): ввічливий початок для будь-якого прохання. kvittering — чек.",["Can I have a receipt?","Can I have a bag?","Can I have the change?"],"kan jeg få = can I have — a polite start for any request. kvittering = receipt."],["Hvad koster osten?","59dbef2af3a2",["Скільки коштує сир?","Де лежить сир?","Цей сир свіжий?"],"hvad koster — скільки коштує. osten — «сир» із закінченням -en (en ost).",["How much is the cheese?","Where is the cheese?","Is this cheese fresh?"],"hvad koster = how much is. osten = the cheese (en ost)."],["Tak for hjælpen!","9bb353236170",["Дякую за допомогу!","Допоможіть, будь ласка!","Нема за що!"],"hjælpen — «допомога» із закінченням -en. «Нема за що» данською — ingen årsag.",["Thanks for your help!","Please help me!","You’re welcome!"],"hjælpen = the help. “You’re welcome” in Danish is ingen årsag."],["Hav en god weekend!","9bc5c9f727fc",["Гарних вихідних!","Як минули вихідні?","До понеділка!"],"hav en god … — побажання: hav en god dag — гарного дня, hav en god aften — гарного вечора.",["Have a nice weekend!","How was your weekend?","See you on Monday!"],"hav en god … is a wish: hav en god dag = have a nice day, hav en god aften = have a nice evening."],["Hvordan går det?","4988c9109958",["Як справи?","Як тебе звати?","Звідки ти?"],"Дослівно «як воно йде?». Відповідь: det går godt — усе добре.",["How are you?","What’s your name?","Where are you from?"],"Literally “how does it go?”. Answer: det går godt — it’s going well."],["Hvad hedder du?","8df31a0aae1f",["Як тебе звати?","Скільки тобі років?","Де ти живеш?"],"hedder — «звати»: Jeg hedder … — Мене звати …",["What’s your name?","How old are you?","Where do you live?"],"hedder = is called: Jeg hedder … = My name is …"],["Jeg bor i en lejlighed.","9804b598dcf0",["Я живу в квартирі.","Я живу в будинку.","Я шукаю квартиру."],"bor — живу, en lejlighed — квартира (а будинок — et hus).",["I live in an apartment.","I live in a house.","I’m looking for an apartment."],"bor = live, en lejlighed = an apartment (a house is et hus)."],["Jeg leder efter et apotek.","96c6e04e6431",["Я шукаю аптеку.","Я працюю в аптеці.","Аптека зачинена."],"leder efter — шукаю. et apotek — аптека (слово середнього роду).",["I’m looking for a pharmacy.","I work at a pharmacy.","The pharmacy is closed."],"leder efter = am looking for. et apotek = a pharmacy (an et-word)."],["Hvilken bus kører til lufthavnen?","a3484322a71c",["Який автобус їде до аеропорту?","Коли автобус до аеропорту?","Де зупинка біля аеропорту?"],"hvilken — який. lufthavnen — аеропорт (дослівно «повітряна гавань»).",["Which bus goes to the airport?","When is the bus to the airport?","Where is the stop at the airport?"],"hvilken = which. lufthavnen = the airport (literally “the air harbour”)."],["Undskyld, hvad er næste stop?","e450a0fba59b",["Вибачте, яка наступна зупинка?","Вибачте, де мені виходити?","Вибачте, це місце вільне?"],"næste — наступний, stop — зупинка.",["Excuse me, what’s the next stop?","Excuse me, where should I get off?","Excuse me, is this seat free?"],"næste = next, stop = stop."],["Undskyld, må jeg sidde her?","ed44dd993f32",["Вибачте, можна тут сісти?","Вибачте, можна пройти?","Вибачте, це ваша сумка?"],"må jeg — «чи можна мені», коли питаємо дозволу (як may I). sidde — сидіти, her — тут.",["Excuse me, may I sit here?","Excuse me, may I get past?","Excuse me, is this your bag?"],"må jeg = may I (asking permission), sidde = sit, her = here."],["Undskyld, må vi bede om regningen?","c0db95235361",["Вибачте, можна нам рахунок?","Вибачте, можна нам меню?","Вибачте, ми готові замовити."],"bede om — попросити, regningen — рахунок, vi — ми.",["Excuse me, could we have the check?","Excuse me, could we have the menu?","Excuse me, we’re ready to order."],"bede om = ask for, regningen = the check, vi = we."],["Jeg vil gerne have et rundstykke.","86f140c8eb65",["Мені, будь ласка, булочку.","Мені, будь ласка, буханець хліба.","Мені, будь ласка, тістечко."],"jeg vil gerne have — ввічливе «мені, будь ласка». Et rundstykke — кругла булочка, яку данці їдять на сніданок.",["I’d like a bread roll, please.","I’d like a loaf of bread, please.","I’d like a pastry, please."],"jeg vil gerne have = I’d like. Et rundstykke is the round roll Danes eat for breakfast."],["Jeg har en tid klokken ti.","60b181e6e8f4",["У мене запис на десяту.","У мене запис на другу.","Зараз десята година."],"en tid — запис (на прийом), klokken ti — о десятій. Не сплутай: ti — 10, to — 2.",["I have an appointment at ten.","I have an appointment at two.","It’s ten o’clock now."],"en tid = an appointment, klokken ti = at ten o’clock. Don’t mix up: ti = 10, to = 2."],["Kan jeg betale med mobilen?","ccd2dad3027b",["Можна заплатити телефоном?","Можна подзвонити?","Можна зарядити телефон?"],"mobilen — телефон (із закінченням -en). У Данії телефоном платять дуже часто.",["Can I pay with my phone?","Can I make a call?","Can I charge my phone?"],"mobilen = the (mobile) phone. In Denmark people pay by phone a lot."],["Jeg arbejder i en butik.","add00599bbee",["Я працюю в магазині.","Я шукаю роботу в магазині.","Магазин відчинено."],"arbejder — працюю. en butik — будь-який магазин, а не лише «бутик».",["I work in a shop.","I’m looking for a job in a shop.","The shop is open."],"arbejder = work. en butik = any shop, not just a boutique."]];
  var T={uk:{n:'Фраза #/3',l:'Послухати',nx:'Далі',ok:'Так!',no:'Не зовсім.',r3:'Уся вулиця світиться!',rn:'Засвічено вікон: #/3',d3:'У грі так щовечора: 20 хвилин — і нове вікно на твоїй вулиці.',dn:'У грі такі фрази повертаються, поки не запам’ятаються. Без поспіху.',ys:'Тепер ти можеш сказати:'},
    en:{n:'Phrase #/3',l:'Listen',nx:'Next',ok:'Yes!',no:'Not quite.',r3:'The whole street is lit!',rn:'Windows lit: # of 3',d3:'That’s every evening in the game: 20 minutes — and a new window on your street.',dn:'In the game, phrases like these come back until they stick. No rush.',ys:'Now you can say:'}};
  var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),z=a[i];a[i]=a[j];a[j]=z}return a}
  var deck=[],pos=0,last=[],R=[],k=0,got=0,au=null,gest=false;
  /* наступні 3 фрази: колода з 30 перемішується; коли закінчилась — нова колода, без фраз щойно зіграного раунду на її початку */
  function round(){if(pos+3>deck.length){var all=[];for(var i=0;i<P.length;i++)all.push(i);do{deck=mix(all)}while(last.length&&deck.slice(0,3).some(function(x){return last.indexOf(x)>=0}));pos=0}
    var ids=deck.slice(pos,pos+3);pos+=3;last=ids;R=ids.map(function(id){return {id:id,o:mix([0,1,2])}});k=0;got=0}
  function L(){return document.documentElement.getAttribute('data-lang')==='uk'?'uk':'en'}
  function esc(t){var d=document.createElement('span');d.textContent=t;return d.innerHTML}
  function say(i,btn){var t=P[i][0],f=P[i][1]+'.m4a';try{if(au){au.pause();au=null}var ss=window.speechSynthesis;if(ss)ss.cancel();if(btn)btn.classList.add('on');var off=function(){if(btn)btn.classList.remove('on')};
    var dev=function(){try{if(!ss)return off();var u=new SpeechSynthesisUtterance(t);u.lang='da-DK';u.rate=.9;var v=(ss.getVoices()||[]).filter(function(x){return /^da/i.test(x.lang)})[0];if(v)u.voice=v;u.onend=off;ss.speak(u);setTimeout(off,5000)}catch(e){off()}};
    if(typeof Audio==='undefined')return dev();
    au=new Audio('https://voice-da'+(/^[0-7]/.test(f)?0:1)+'.nightlex.com/'+f);au.onended=off;au.onerror=function(){au=null;dev()};var pr=au.play();if(pr&&pr.catch)pr.catch(function(){au=null;dev()})}catch(e){}}
  function wins(){[].forEach.call(card.querySelectorAll('.try-w,.try-dots i'),function(w){w.classList.toggle('lit',+w.getAttribute('data-w')<got)})}
  /* картка ховається під шапкою (телефон, після «Далі» чи в кінці) → м'яко під'їхати до її верху, щоб було видно вулицю й нову фразу */
  function seen(){try{var nav=document.getElementById('nav'),nh=nav?nav.getBoundingClientRect().bottom:0,r=card.getBoundingClientRect();
    if(r.top<nh-2||r.top>innerHeight*.5)window.scrollTo({top:Math.max(0,r.top+scrollY-nh-10),behavior:red?'auto':'smooth'})}catch(e){}}
  function foc(el){if(el&&el.focus)try{el.focus({preventScroll:true})}catch(e){}}
  function draw(){var lg=L(),t=T[lg],r=R[k],row=P[r.id],opts=row[lg==='uk'?2:4];end.hidden=true;Q.hidden=false;
    Q.innerHTML='<p class="try-n"><span>'+esc(t.n.replace('#',k+1))+'</span><span class="try-dots" aria-hidden="true"><i data-w="0"></i><i data-w="1"></i><i data-w="2"></i></span></p><div class="try-ph"><button type="button" class="try-play" aria-label="'+esc(t.l)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg></button><p class="try-da" lang="da">'+esc(row[0])+'</p></div>'
      +'<div class="try-opts">'+r.o.map(function(j){return '<button type="button" class="try-o" data-i="'+j+'">'+esc(opts[j])+'</button>'}).join('')+'</div><div class="try-fb" hidden></div>';
    var pb=Q.querySelector('.try-play');pb.addEventListener('click',function(){gest=true;say(r.id,pb)});
    [].forEach.call(Q.querySelectorAll('.try-o'),function(b){b.addEventListener('click',function(){pick(+b.getAttribute('data-i'))})});
    wins();if(gest)say(r.id,pb)}
  function pick(j){var lg=L(),t=T[lg],row=P[R[k].id],ok=j===0;gest=true;
    [].forEach.call(Q.querySelectorAll('.try-o'),function(b){var x=+b.getAttribute('data-i');b.disabled=true;if(x===0)b.classList.add('good');else if(x===j)b.classList.add('bad')});
    if(ok){got++;wins();var w=card.querySelector('.try-w[data-w="'+(got-1)+'"]');if(w&&!red){w.classList.remove('burst');void w.getBoundingClientRect();w.classList.add('burst')}}
    var fb=Q.querySelector('.try-fb');fb.hidden=false;fb.innerHTML='<p><b>'+esc(ok?t.ok:t.no)+'</b> '+esc(row[lg==='uk'?3:5])+'</p><button type="button" class="btn ghost try-nx">'+esc(t.nx)+' <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>';
    /* пояснення й «Далі» нижче краю екрана → після спалаху вікна м'яко показати їх */
    setTimeout(function(){try{var r=fb.getBoundingClientRect();if(r.bottom>innerHeight-10)window.scrollBy({top:r.bottom-innerHeight+20,behavior:red?'auto':'smooth'})}catch(e){}},red?0:650);
    fb.querySelector('.try-nx').addEventListener('click',function(){k++;if(k<3){draw();foc(Q.querySelector('.try-play'))}else{done();foc($('#tryRes'))}seen()})}
  function done(){var t=T[L()];Q.hidden=true;end.hidden=false;card.classList.toggle('all',got===3);
    $('#tryRes').textContent=got===3?t.r3:t.rn.replace('#',got);$('#tryNote').textContent=got===3?t.d3:t.dn;
    var lg=L(),sd=$('#trySaid');if(!sd)return;
    sd.innerHTML='<p class="try-said-h">'+esc(t.ys)+'</p><ul>'+R.map(function(r){var row=P[r.id];return '<li><button type="button" class="try-sb" data-id="'+r.id+'" aria-label="'+esc(t.l+': '+row[0])+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7"/></svg></button><span><b lang="da">'+esc(row[0])+'</b><small>'+esc(row[lg==='uk'?2:4][0])+'</small></span></li>'}).join('')+'</ul>';
    [].forEach.call(sd.querySelectorAll('.try-sb'),function(b){b.addEventListener('click',function(){gest=true;say(+b.getAttribute('data-id'),b)})})}
  $('#tryAgain').addEventListener('click',function(){round();card.classList.remove('all');wins();draw();foc(Q.querySelector('.try-play'));seen()});
  round();draw();
  if(window.MutationObserver)new MutationObserver(function(){if(!end.hidden)done();else draw()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']})})();

/* ---------- плавність (20.12.2026): секції поза екраном не крутять анімацій (.ofs → animation-play-state:paused) ---------- */
(function(){if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('ofs',!e.isIntersecting)})},{rootMargin:'120px 0px'});
 [].forEach.call(document.querySelectorAll('body > section, main > section, .hero, .final, .foot'),function(e){io.observe(e)})})();

/* ---------- одна рожева головна на екрані (відгуки колег 20.12.2026) ---------- */
(function(){var nb=document.querySelector('.nav .btn.main');if(!nb||!('IntersectionObserver' in window))return;var vis=new Set();
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)vis.add(e.target);else vis.delete(e.target)});nb.classList.toggle('calm',vis.size>0)},{rootMargin:'-70px 0px 0px 0px'});
 [].forEach.call(document.querySelectorAll('.btn.main'),function(b){if(b!==nb)io.observe(b)})})();
/* ---------- /en/ і /da/ → у посилання на гру ui=en: браузер не передає шлях сторінки (лише nightlex.com/), і гра вважала людину україномовною ---------- */
(function(){function ui(){var l=document.documentElement.getAttribute('data-lang');[].forEach.call(document.querySelectorAll('a[href^="https://app.nightlex.com/"]'),function(a){if(/check\.html/.test(a.href))return;try{var u=new URL(a.href);if(l==='uk')u.searchParams.delete('ui');else u.searchParams.set('ui','en');a.href=u.toString()}catch(e){}})}
 ui();if(window.MutationObserver)new MutationObserver(function(){setTimeout(ui,0)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-lang']})})();
