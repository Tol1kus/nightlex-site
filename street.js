// NightLex — вулиця Нюгавн для лендінгу, v3 (3.12.2026; автор: «не квадратні, більше деталей, реалістичніше — човни, люди, велосипед»).
// Один SVG: далекий силует міста → будинки з фронтонами (голландський, ступінчастий, трикутний, мансарда, «дзвін», карниз) →
// набережна з бруківкою, ліхтарями й кнехтами → канал з відображенням, брижами й дерев'яними човнами. Прикраси за XP — групи [data-k].
// window.nxStreet(W) → рядок SVG. W — ширина в одиницях (1200 комп'ютер / 700 телефон), висота 440.
(function(){
'use strict';
function rnd(seed){var s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
var PAL=[['#d9a441','#b3832e'],['#c0533a','#98402c'],['#3d6e8f','#2d5470'],['#e8c37a','#c4a05c'],['#b8433f','#923431'],['#5d8a78','#47705f'],['#e5d6bd','#c2b298'],['#d17a4c','#ab5f38'],['#7b5c9e','#61477e'],['#9fb7c9','#7f97a9']];
var CREAM='#f3ead8',ROOF='#5b2f2a',DARKG='#1c2442';
function f(n){return Math.round(n*10)/10}

window.nxStreet=function(W){
 W=W||1200;var H=440,G=318,WT=334,R=rnd(20261203),o=[],refl=[],items={},wins=[];
 function P(s){o.push(s)}
 // ---------- defs ----------
 var defs='<defs>'+
  '<linearGradient id="xsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2457" stop-opacity="0"/><stop offset="1" stop-color="#3a2f6e" stop-opacity=".55"/></linearGradient>'+
  '<linearGradient id="xlight" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>'+
  '<linearGradient id="xshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0b22" stop-opacity=".05"/><stop offset="1" stop-color="#0e0b22" stop-opacity=".42"/></linearGradient>'+
  '<linearGradient id="xwin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset=".6" stop-color="#ffc56b"/><stop offset="1" stop-color="#f29a4a"/></linearGradient>'+
  '<linearGradient id="xdark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4a78"/><stop offset=".35" stop-color="#1e2747"/><stop offset="1" stop-color="#151b36"/></linearGradient>'+
  '<linearGradient id="xwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1840"/><stop offset="1" stop-color="#0c0a1d"/></linearGradient>'+
  '<linearGradient id="xstreak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></linearGradient>'+
  '<linearGradient id="xhull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a2a"/><stop offset="1" stop-color="#1c1416"/></linearGradient>'+
  '<linearGradient id="xdeck" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#6b4229"/></linearGradient>'+
  '<radialGradient id="xglow"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="xmoonl" cx="0" cy="0" r="1"><stop offset="0" stop-color="#e7dcff" stop-opacity=".18"/><stop offset="1" stop-color="#e7dcff" stop-opacity="0"/></radialGradient>'+
  '<pattern id="xplas" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="2" r=".6" fill="#000" opacity=".18"/><circle cx="5" cy="5.5" r=".5" fill="#fff" opacity=".12"/></pattern>'+
  '<pattern id="xbrick" width="14" height="8" patternUnits="userSpaceOnUse"><path d="M0 .5h14M0 4.5h14M7 .5v4M0 4.5v4M14 4.5v4" stroke="#000" stroke-opacity=".16" stroke-width=".8" fill="none"/></pattern>'+
  '<pattern id="xtile" width="8" height="6" patternUnits="userSpaceOnUse"><path d="M0 5.5q2-2.5 4 0t4 0" stroke="#000" stroke-opacity=".3" stroke-width="1" fill="none"/></pattern>'+
  '<pattern id="xcob" width="14" height="7" patternUnits="userSpaceOnUse"><ellipse cx="3.5" cy="2" rx="3" ry="1.5" fill="#fff" opacity=".07"/><ellipse cx="10.5" cy="5.5" rx="3" ry="1.5" fill="#fff" opacity=".06"/></pattern>'+
  '<filter id="xblur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>'+
  '<filter id="xrb" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.8 3.5"/></filter>'+
  '<clipPath id="xwc"><rect x="0" y="'+WT+'" width="'+W+'" height="'+(H-WT)+'"/></clipPath>'+
  '</defs>';
 // ---------- далеке місто ----------
 var far='',x=0;
 while(x<W){var w=40+R()*70,h=60+R()*70,t=R();
  var fy=G-h-40,rf=R();far+='<rect x="'+f(x)+'" y="'+f(fy)+'" width="'+f(w)+'" height="'+f(h+40)+'" fill="#2b2456"/>'+(rf<.5?'<path d="M'+f(x-2)+' '+f(fy)+'L'+f(x+w/2)+' '+f(fy-w*.35)+'L'+f(x+w+2)+' '+f(fy)+'z" fill="#2b2456"/>':rf<.8?'<path d="M'+f(x)+' '+f(fy)+'q'+f(w/2)+' -'+f(w*.4)+' '+f(w)+' 0z" fill="#2b2456"/>':'');
  if(t<.18)far+='<path d="M'+f(x+w/2-6)+' '+f(G-h-40)+'l6-70 6 70z" fill="#251f4a"/>';
  else if(t<.3)far+='<path d="M'+f(x+w/2-16)+' '+f(G-h-40)+'q16-40 32 0z" fill="#2f5a57" opacity=".8"/><rect x="'+f(x+w/2-1)+'" y="'+f(G-h-70)+'" width="2" height="12" fill="#2f5a57"/>';
  for(var k=0;k<3;k++)if(R()<.35)far+='<rect x="'+f(x+6+R()*(w-12))+'" y="'+f(G-h-30+R()*(h-10))+'" width="3" height="4" fill="#ffd88a" opacity=".55"/>';
  x+=w}
 // колесо огляду (прикраса, позаду)
 var wx=W*.86,wy=150,wr=86,wh='<g class="it" data-k="wheel"><g stroke="#a99be0" stroke-width="1.6" fill="none" opacity=".9"><circle cx="'+f(wx)+'" cy="'+wy+'" r="'+wr+'"/><circle cx="'+f(wx)+'" cy="'+wy+'" r="'+(wr-6)+'" stroke-opacity=".5"/>';
 for(k=0;k<16;k++){var a=k*Math.PI/8;wh+='<path d="M'+f(wx)+' '+wy+'L'+f(wx+wr*Math.cos(a))+' '+f(wy+wr*Math.sin(a))+'"/>'}
 wh+='</g>';for(k=0;k<16;k++){a=k*Math.PI/8;var cx=wx+wr*Math.cos(a),cy=wy+wr*Math.sin(a);wh+='<rect x="'+f(cx-4)+'" y="'+f(cy)+'" width="8" height="7" rx="2" fill="'+(k%3?'#ffd88a':'#ff8fb6')+'"/><circle cx="'+f(cx)+'" cy="'+f(cy+3)+'" r="7" fill="#ffd88a" opacity=".18"/>'}
 wh+='<path d="M'+f(wx)+' '+wy+'l-34 '+(G-wy-40)+'M'+f(wx)+' '+wy+'l34 '+(G-wy-40)+'" stroke="#7c6db0" stroke-width="4"/></g>';
 items.wheel=wh;
 // ---------- будинки ----------
 var houses='',glow='',deco='',x0=-8,i=0,hs=[];
 while(x0<W){var hw=96+Math.round(R()*40),fl=R()<.45?4:3,fh=46,eave=G-fl*fh-26,c=PAL[(i*7+3)%PAL.length],type=[0,1,2,3,4,5][(i*5+1)%6],brick=(type===1||c[0]==='#b8433f')&&R()<.7;
  var s='';
  // фасад
  s+='<rect x="'+x0+'" y="'+eave+'" width="'+hw+'" height="'+(G-eave)+'" fill="'+c[0]+'"/>';
  // фронтон
  var gx=x0,gw=hw,top=eave;
  if(type===0){var nw=hw*.52,nx=x0+(hw-nw)/2,ht=48;top=eave-ht-22;
   s+='<path d="M'+x0+' '+eave+'q'+f(hw*.12)+' -6 '+f(hw*.16)+' -26q'+f(hw*.04)+' -14 '+f((hw-nw)/2-hw*.16)+' -16V'+f(eave-ht)+'q'+f(nw/2)+' -44 '+f(nw)+' 0V'+(eave-42)+'q'+f((hw-nw)/2-hw*.16)+' 2 '+f((hw-nw)/2-hw*.16+hw*.04)+' 16q'+f(hw*.04)+' 20 '+f(hw*.16)+' 26z" fill="'+c[0]+'"/>';
   s+='<circle cx="'+f(nx+nw/2)+'" cy="'+f(eave-ht+2)+'" r="8" fill="'+CREAM+'"/><circle class="w" cx="'+f(nx+nw/2)+'" cy="'+f(eave-ht+2)+'" r="6" fill="url(#xdark)"/>';
   s+='<path d="M'+f(nx+nw/2-2)+' '+f(top+2)+'h4v-10h-4z" fill="'+CREAM+'"/>'}
  else if(type===1){var st=hw/7;top=eave-st*3;var d='M'+x0+' '+eave;for(k=0;k<3;k++)d+='V'+f(eave-st*(k+1))+'h'+f(st);d+='h'+f(st);for(k=2;k>=0;k--)d+='V'+f(eave-st*k)+'h'+f(st);d+='V'+eave+'z';
   s+='<path d="'+d+'" fill="'+c[0]+'"/>';for(k=0;k<3;k++)s+='<rect x="'+f(x0+st*k-1)+'" y="'+f(eave-st*(k+1)-3)+'" width="'+f(st+2)+'" height="3" fill="'+CREAM+'" opacity=".75"/><rect x="'+f(x0+hw-st*(k+1)-1)+'" y="'+f(eave-st*(k+1)-3)+'" width="'+f(st+2)+'" height="3" fill="'+CREAM+'" opacity=".75"/>'}
  else if(type===2){top=eave-38;s+='<path d="M'+(x0-3)+' '+eave+'L'+f(x0+hw/2)+' '+top+'L'+(x0+hw+3)+' '+eave+'z" fill="'+c[0]+'"/><path d="M'+(x0-5)+' '+(eave+1)+'L'+f(x0+hw/2)+' '+(top-2)+'L'+(x0+hw+5)+' '+(eave+1)+'" stroke="'+CREAM+'" stroke-width="3.5" fill="none"/><circle cx="'+f(x0+hw/2)+'" cy="'+(eave-14)+'" r="7" fill="'+CREAM+'"/><circle class="w" cx="'+f(x0+hw/2)+'" cy="'+(eave-14)+'" r="5" fill="url(#xdark)"/>'}
  else if(type===3){top=eave-44;s+='<path d="M'+(x0-4)+' '+eave+'L'+(x0+10)+' '+top+'H'+(x0+hw-10)+'L'+(x0+hw+4)+' '+eave+'z" fill="'+ROOF+'"/><path d="M'+(x0-4)+' '+eave+'L'+(x0+10)+' '+top+'H'+(x0+hw-10)+'L'+(x0+hw+4)+' '+eave+'z" fill="url(#xtile)"/>';
   var dn=hw>115?3:2;for(k=0;k<dn;k++){var dx=x0+hw*(k+1)/(dn+1)-9;s+='<path d="M'+f(dx-3)+' '+(eave-12)+'L'+f(dx+9)+' '+(eave-32)+'L'+f(dx+21)+' '+(eave-12)+'z" fill="'+ROOF+'"/><rect x="'+f(dx)+'" y="'+(eave-24)+'" width="18" height="16" fill="'+CREAM+'"/><rect class="w" x="'+f(dx+2)+'" y="'+(eave-22)+'" width="14" height="12" fill="url(#xdark)"/>';wins.push(0)}}
  else if(type===4){top=eave-52;s+='<path d="M'+x0+' '+eave+'C'+(x0+6)+' '+(eave-20)+' '+f(x0+hw*.28)+' '+(eave-14)+' '+f(x0+hw*.3)+' '+(eave-34)+'C'+f(x0+hw*.34)+' '+(eave-58)+' '+f(x0+hw*.66)+' '+(eave-58)+' '+f(x0+hw*.7)+' '+(eave-34)+'C'+f(x0+hw*.72)+' '+(eave-14)+' '+(x0+hw-6)+' '+(eave-20)+' '+(x0+hw)+' '+eave+'z" fill="'+c[0]+'"/><path d="M'+f(x0+hw/2)+' '+(top+2)+'v-8" stroke="'+CREAM+'" stroke-width="2.5"/><circle cx="'+f(x0+hw/2)+'" cy="'+(top-8)+'" r="3" fill="#e8c37a"/>'}
  else{top=eave-14;s+='<rect x="'+(x0-3)+'" y="'+(eave-14)+'" width="'+(hw+6)+'" height="14" fill="'+c[1]+'"/><rect x="'+(x0-5)+'" y="'+(eave-2)+'" width="'+(hw+10)+'" height="5" fill="'+CREAM+'"/>';for(k=0;k<hw;k+=7)s+='<rect x="'+(x0+k)+'" y="'+(eave+3)+'" width="4" height="3" fill="'+CREAM+'" opacity=".8"/>'}
  // фактура, світло, карнизи
  s+='<rect x="'+x0+'" y="'+eave+'" width="'+hw+'" height="'+(G-eave)+'" fill="url('+(brick?'#xbrick':'#xplas')+')"/>';
  s+='<rect x="'+x0+'" y="'+eave+'" width="'+hw+'" height="'+(G-eave)+'" fill="url(#xlight)" opacity=".9"/>';
  for(var fi=1;fi<fl;fi++)s+='<rect x="'+x0+'" y="'+(G-26-fi*fh-1)+'" width="'+hw+'" height="3" fill="'+CREAM+'" opacity=".55"/>';
  s+='<rect x="'+(x0+hw-3)+'" y="'+eave+'" width="4" height="'+(G-eave)+'" fill="#000" opacity=".25"/><rect x="'+x0+'" y="'+(G-30)+'" width="'+hw+'" height="30" fill="#000" opacity=".14"/>';
  // димар
  if(R()<.55&&type!==1){var chx=x0+hw*(R()<.5?.2:.72);s+='<rect x="'+f(chx)+'" y="'+f(top-12)+'" width="10" height="22" fill="#6e3b2f"/><rect x="'+f(chx-2)+'" y="'+f(top-14)+'" width="14" height="4" fill="#4a2a24"/>'}
  // вікна
  var cols=hw>118?3:2,ww=cols===3?18:22,gap=(hw-cols*ww)/(cols+1);
  for(fi=0;fi<fl-1;fi++){var wy=G-26-(fi+1)*fh+8;
   for(var cc=0;cc<cols;cc++){var wxp=x0+gap+cc*(ww+gap),lit=R()<.62,sh=!lit&&R()<.35&&fi<2;
    s+='<path d="M'+f(wxp-3)+' '+(wy-1)+'q'+f(ww/2+3)+' -9 '+f(ww+6)+' 0z" fill="'+CREAM+'" opacity=".85"/>';
    s+='<rect x="'+f(wxp-2)+'" y="'+(wy-1)+'" width="'+(ww+4)+'" height="33" fill="'+CREAM+'"/>';
    s+='<rect class="w" x="'+f(wxp)+'" y="'+(wy+1)+'" width="'+ww+'" height="29" fill="url(#xdark)" data-lit="'+(lit?1:0)+'"/>';
    s+='<path d="M'+f(wxp+ww/2)+' '+(wy+1)+'v29M'+f(wxp)+' '+(wy+11)+'h'+ww+'M'+f(wxp)+' '+(wy+21)+'h'+ww+'" stroke="'+CREAM+'" stroke-width="1.6"/>';
    s+='<path d="M'+f(wxp+1)+' '+(wy+2)+'q3 12 0 27M'+f(wxp+ww-1)+' '+(wy+2)+'q-3 12 0 27" stroke="#7a2f3a" stroke-width="3" fill="none" opacity=".35"/>';
    s+='<rect x="'+f(wxp-4)+'" y="'+(wy+31)+'" width="'+(ww+8)+'" height="3" fill="'+CREAM+'"/>';
    if(sh)s+='<rect x="'+f(wxp-9)+'" y="'+(wy+1)+'" width="7" height="29" fill="#2f5a4a"/><rect x="'+f(wxp+ww+2)+'" y="'+(wy+1)+'" width="7" height="29" fill="#2f5a4a"/>';
    wins.push({x:wxp,y:wy,w:ww,h:i,fi:fi})}}
  // перший поверх: двері або вітрина
  var dx2=x0+hw/2-13,shop=(i%4===2);
  if(shop){s+='<rect x="'+(x0+8)+'" y="'+(G-44)+'" width="'+(hw-16)+'" height="44" fill="#2a1f2e"/><rect x="'+(x0+12)+'" y="'+(G-40)+'" width="'+(hw-24)+'" height="30" fill="url(#xwin)" opacity=".85"/>';
   var aw='';for(k=0;k<hw-12;k+=12)aw+='<path d="M'+(x0+6+k)+' '+(G-52)+'h12l-2 12h-8z" fill="'+(k/12%2?'#f3ead8':'#c23b4b')+'"/>';s+=aw+'<rect x="'+(x0+4)+'" y="'+(G-54)+'" width="'+(hw-8)+'" height="3" fill="#7a2230"/>';
   glow+='<rect x="'+(x0+4)+'" y="'+(G-46)+'" width="'+(hw-8)+'" height="50" rx="10" fill="#ffc56b" opacity=".45" filter="url(#xblur)"/>'}
  else{s+='<path d="M'+f(dx2-4)+' '+G+'V'+(G-36)+'q17-18 34 0V'+G+'z" fill="'+CREAM+'"/><path d="M'+f(dx2)+' '+G+'V'+(G-34)+'q13-14 26 0V'+G+'z" fill="#3a2430"/><path d="M'+f(dx2)+' '+(G-34)+'q13-14 26 0z" fill="url(#xwin)" opacity=".9"/><circle cx="'+f(dx2+20)+'" cy="'+(G-16)+'" r="1.6" fill="#e8c37a"/>';
   s+='<rect x="'+f(dx2-8)+'" y="'+(G-3)+'" width="42" height="3" fill="#6a5a70"/>';
   var lx=dx2+40;s+='<path d="M'+f(lx)+' '+(G-46)+'h6v3h-6z" fill="#2a2030"/><path d="M'+f(lx-1)+' '+(G-43)+'h8l-1 10h-6z" fill="url(#xwin)"/>';glow+='<circle cx="'+f(lx+3)+'" cy="'+(G-38)+'" r="16" fill="url(#xglow)"/>'}
  hs.push({x:x0,w:hw,top:top,eave:eave,door:dx2,shop:shop});
  houses+='<g>'+s+'</g>';x0+=hw-1;i++}
 // ---------- набережна ----------
 var quay='<rect x="0" y="'+G+'" width="'+W+'" height="'+(WT-G)+'" fill="#3d3452"/><rect x="0" y="'+G+'" width="'+W+'" height="'+(WT-G)+'" fill="url(#xcob)"/><rect x="0" y="'+(WT-4)+'" width="'+W+'" height="5" fill="#5a4f70"/><rect x="0" y="'+(WT+1)+'" width="'+W+'" height="3" fill="#000" opacity=".35"/>';
 var lamps='';for(var lxp=W*.08;lxp<W;lxp+=W*.21){lamps+='<rect x="'+f(lxp-1.5)+'" y="'+(G-70)+'" width="3" height="'+(70+8)+'" fill="#1c1830"/><path d="M'+f(lxp-7)+' '+(G-82)+'h14l-3 12h-8z" fill="#1c1830"/><path d="M'+f(lxp-5)+' '+(G-80)+'h10l-2 9h-6z" fill="url(#xwin)"/><path d="M'+f(lxp-3)+' '+(G-86)+'h6l-3-4z" fill="#1c1830"/>';glow+='<circle cx="'+f(lxp)+'" cy="'+(G-76)+'" r="26" fill="url(#xglow)"/><ellipse cx="'+f(lxp)+'" cy="'+(G+6)+'" rx="30" ry="5" fill="#ffcf7a" opacity=".18"/>'}
 var bol='';for(k=W*.03;k<W;k+=W*.13)bol+='<rect x="'+f(k)+'" y="'+(WT-12)+'" width="7" height="10" rx="2" fill="#1a1528"/><rect x="'+f(k-1)+'" y="'+(WT-13)+'" width="9" height="3" rx="1.5" fill="#2a2440"/>';
 // люди (завжди): пара за руку, людина з парасолькою, перехожий у шарфі
 // люди (3.12.2026, автор: «чого люди чорні?») — кольорові: обличчя й волосся, пальто, шарф, штани, черевики; тепле світло від ліхтарів збоку
 function person(px,h,o){o=o||{};var sk=o.skin||'#e8b996',hr=o.hair||'#3a2418',ct=o.coat||'#c9a06a',pn=o.pants||'#2c3350',sh='#1c1622',hd=G-h,s='<g>';
  var legT=G-h*.42,bodT=hd+11;
  s+='<path d="M'+f(px-4.5)+' '+f(legT)+'l-1.5 '+f(h*.42-3)+'h4l1.6-'+f(h*.3)+'l1.6 '+f(h*.3)+'h4l-1.5-'+f(h*.42-3)+'z" fill="'+pn+'"/>';
  s+='<path d="M'+f(px-7)+' '+(G-2)+'h6v2h-7zM'+f(px+1)+' '+(G-2)+'h6l1 2h-7z" fill="'+sh+'"/>';
  s+='<path d="M'+f(px-6.5)+' '+f(bodT)+'q6.5-3.5 13 0l2.2 '+f(h*.5)+'h-17.4z" fill="'+ct+'"/>';
  s+='<path d="M'+f(px+2)+' '+f(bodT)+'q4 .5 4.5 1l2.2 '+f(h*.5)+'h-6z" fill="#000" opacity=".18"/>';
  s+='<path d="M'+f(px-6.5)+' '+f(bodT+1)+'l-3 '+f(h*.34)+'h3l2.6-'+f(h*.26)+'z" fill="'+ct+'"/><circle cx="'+f(px-8.6)+'" cy="'+f(bodT+h*.35)+'" r="1.8" fill="'+sk+'"/>';
  if(o.bag)s+='<rect x="'+f(px+6)+'" y="'+f(bodT+h*.24)+'" width="7" height="8" rx="1.5" fill="'+o.bag+'"/><path d="M'+f(px+7)+' '+f(bodT+h*.24)+'q2.5-6 5 0" stroke="'+o.bag+'" stroke-width="1" fill="none"/>';
  s+='<rect x="'+f(px-1.6)+'" y="'+f(hd+8)+'" width="3.2" height="4" fill="'+sk+'"/>';
  s+='<circle cx="'+f(px)+'" cy="'+f(hd+4.5)+'" r="5" fill="'+sk+'"/>';
  s+=o.long?'<path d="M'+f(px-5.4)+' '+f(hd+5)+'q-.5-7.5 5.4-7.5t5.4 7.5v6q-1.5-1.5-2-5q-3-3-6.8 0q-.5 3.5-2 5z" fill="'+hr+'"/>':'<path d="M'+f(px-5.2)+' '+f(hd+4)+'q0-6 5.2-6t5.2 6q-2-2.4-5.2-2.6t-5.2 2.6z" fill="'+hr+'"/>';
  if(o.hat)s+='<path d="M'+f(px-5.5)+' '+f(hd+1)+'q5.5-8 11 0z" fill="'+o.hat+'"/><circle cx="'+f(px)+'" cy="'+f(hd-5)+'" r="2" fill="#f3ead8"/>';
  if(o.scarf)s+='<path d="M'+f(px-5)+' '+f(hd+10)+'h10l-1 3.5h-8zM'+f(px+1)+' '+f(hd+13)+'l2.4 7h-2.6l-1.4-6z" fill="'+o.scarf+'"/>';
  if(o.umb)s+='<path d="M'+f(px-17)+' '+f(hd-3)+'q17-19 34 0q-4.2-3-8.5 0q-4.2-3-8.5 0q-4.2-3-8.5 0q-4.2-3-8.5 0z" fill="'+o.umb+'"/><path d="M'+f(px+.5)+' '+f(hd-12)+'v'+f(h*.42)+'q0 3 -3 3" stroke="#3a2a30" stroke-width="1.4" fill="none"/>';
  s+='<path d="M'+f(px-6.5)+' '+f(bodT+1)+'l-.6 '+f(h*.48)+'" stroke="#ffd08a" stroke-opacity=".45" stroke-width="1.4"/><path d="M'+f(px-5)+' '+f(hd+3)+'q.6-4 3-5" stroke="#ffe2b0" stroke-opacity=".5" stroke-width="1.1" fill="none"/>';
  return s+'</g>'}
 var ppl=person(W*.233,52,{coat:'#c9a06a',scarf:'#c23b4b',hair:'#3a2418'})+person(W*.25,48,{coat:'#3d6e8f',long:1,hair:'#d9b36a',skin:'#f0c9a8',bag:'#8a3a4a'})+'<path d="M'+f(W*.24)+' '+(G-31)+'h'+f(W*.006)+'" stroke="#e8b996" stroke-width="2.4" stroke-linecap="round"/>'+person(W*.555,50,{coat:'#5d8a78',umb:'#c8102e',long:1,hair:'#2a1a14',skin:'#b98a63'})+person(W*.715,54,{coat:'#2f3a5c',scarf:'#e8c37a',hat:'#7b5c9e',hair:'#5a3a22',skin:'#8d5e3f'});
 // ---------- канал: відображення, брижі, човни ----------
 var water='<rect x="0" y="'+WT+'" width="'+W+'" height="'+(H-WT)+'" fill="url(#xwater)"/>';
 var reflect='<g clip-path="url(#xwc)" opacity=".38" filter="url(#xrb)"><g transform="translate(0 '+(2*WT)+') scale(1 -1)">'+houses+'</g></g>';
 var streaks='';wins.forEach(function(w,j){if(!w||!w.x||j%2)return;streaks+='<rect class="ws" x="'+f(w.x+w.w/2-2)+'" y="'+(WT+6)+'" width="4" height="'+f(40+((j*13)%50))+'" fill="url(#xstreak)" opacity=".4"/>'});
 for(lxp=W*.08;lxp<W;lxp+=W*.21)streaks+='<rect x="'+f(lxp-3)+'" y="'+(WT+4)+'" width="6" height="80" fill="url(#xstreak)" opacity=".6"/>';
 var rip='';for(k=0;k<26;k++){var ry=WT+12+((k*37)%(H-WT-16)),rx=(k*191)%W;rip+='<path d="M'+f(rx)+' '+ry+'h'+(20+(k%5)*8)+'" stroke="#c8b8ff" stroke-opacity=".14" stroke-width="1.4"/>'}
 function boat(bx,by,L,o){var s='',h=L*.16;
  s+='<path d="M'+f(bx)+' '+f(by)+'C'+f(bx+L*.05)+' '+f(by+h)+' '+f(bx+L*.85)+' '+f(by+h)+' '+f(bx+L)+' '+f(by-h*.25)+'L'+f(bx+L*.96)+' '+f(by-h*.05)+'H'+f(bx+L*.06)+'z" fill="url(#xhull)"/>';
  s+='<path d="M'+f(bx+L*.04)+' '+f(by+h*.12)+'C'+f(bx+L*.3)+' '+f(by+h*.42)+' '+f(bx+L*.75)+' '+f(by+h*.42)+' '+f(bx+L*.97)+' '+f(by)+'" stroke="'+(o.stripe||'#e8dcc4')+'" stroke-width="2.4" fill="none"/>';
  s+='<rect x="'+f(bx+L*.06)+'" y="'+f(by-h*.22)+'" width="'+f(L*.9)+'" height="'+f(h*.2)+'" fill="url(#xdeck)"/>';
  if(o.cabin)s+='<rect x="'+f(bx+L*.34)+'" y="'+f(by-h*.9)+'" width="'+f(L*.3)+'" height="'+f(h*.7)+'" rx="3" fill="#e8dcc4"/><rect x="'+f(bx+L*.37)+'" y="'+f(by-h*.75)+'" width="'+f(L*.08)+'" height="'+f(h*.3)+'" fill="url(#xwin)"/><rect x="'+f(bx+L*.5)+'" y="'+f(by-h*.75)+'" width="'+f(L*.08)+'" height="'+f(h*.3)+'" fill="url(#xwin)"/><path d="M'+f(bx+L*.32)+' '+f(by-h*.9)+'h'+f(L*.34)+'" stroke="#8a5a3a" stroke-width="3"/>';
  if(o.mast){var mx=bx+L*(o.cabin?.22:.45),mh=o.mast;s+='<path d="M'+f(mx)+' '+f(by-h*.2)+'V'+f(by-mh)+'" stroke="#6b4229" stroke-width="3"/><path d="M'+f(mx)+' '+f(by-mh*.75)+'h'+f(L*.3)+'" stroke="#6b4229" stroke-width="2"/>';
   s+='<path d="M'+f(mx)+' '+f(by-mh)+'L'+f(bx+L*.03)+' '+f(by-h*.2)+'M'+f(mx)+' '+f(by-mh)+'L'+f(bx+L*.97)+' '+f(by-h*.3)+'" stroke="#c9b9a0" stroke-width=".9" opacity=".8"/>';
   for(var q=1;q<10;q++){var t=q/10,px=mx+(bx+L*.97-mx)*t,py=by-mh+(mh-h*.3)*t;s+='<circle cx="'+f(px)+'" cy="'+f(py)+'" r="1.6" fill="'+(q%2?'#ffd88a':'#ff9eb8')+'"/>'}
   if(o.flag)s+='<path d="M'+f(mx)+' '+f(by-mh)+'l12 4-12 4z" fill="#c8102e"/>'}
  return s}
 var boats=boat(W*.06,WT+30,W*.2,{mast:120,cabin:1,flag:1})+boat(W*.44,WT+40,W*.16,{mast:92,stripe:'#3d6e8f'})+boat(W*.7,WT+28,W*.22,{mast:132,cabin:1,flag:1,stripe:'#c23b4b'})+boat(W*.33,WT+62,W*.08,{stripe:'#e8c37a'});
 var boatRefl='<g clip-path="url(#xwc)" opacity=".3" filter="url(#xrb)"><g transform="translate(0 '+(2*WT+60)+') scale(1 -1)">'+boats+'</g></g>';
 // ---------- прикраси за XP ----------
 var hw2=hs[2]||hs[0],hw3=hs[3]||hs[0],hw5=hs[5]||hs[1];
 var topWin=wins.filter(function(w){return w&&w.x&&w.h===1&&w.fi===1})[0]||wins.filter(function(w){return w&&w.x})[3];
 items.cat=topWin?'<g class="it" data-k="cat"><ellipse cx="'+f(topWin.x+topWin.w/2)+'" cy="'+(topWin.y+25)+'" rx="8" ry="6" fill="#0f0c1e"/><circle cx="'+f(topWin.x+topWin.w/2+2)+'" cy="'+(topWin.y+17)+'" r="5" fill="#0f0c1e"/><path d="M'+f(topWin.x+topWin.w/2-1)+' '+(topWin.y+14)+'l1-5 3 4zM'+f(topWin.x+topWin.w/2+5)+' '+(topWin.y+14)+'l-1-5-3 4z" fill="#0f0c1e"/><path d="M'+f(topWin.x+topWin.w/2+8)+' '+(topWin.y+28)+'q8 0 6-10" stroke="#0f0c1e" stroke-width="2.4" fill="none"/></g>':'';
 var fb='';wins.filter(function(w){return w&&w.x&&w.fi===0}).forEach(function(w,j){if(j%2)return;fb+='<rect x="'+f(w.x-3)+'" y="'+(w.y+34)+'" width="'+(w.w+6)+'" height="6" rx="1.5" fill="#6b4229"/>';for(k=0;k<5;k++)fb+='<circle cx="'+f(w.x-1+k*(w.w+2)/4)+'" cy="'+(w.y+33)+'" r="'+(2.6+(k%2))+'" fill="'+['#ff7aa8','#ffd36e','#c8a2ff','#ff9e6e','#a8e9cf'][(k+j)%5]+'"/><path d="M'+f(w.x-1+k*(w.w+2)/4)+' '+(w.y+35)+'v-3" stroke="#4f8a5a" stroke-width="1"/>'});items.flow='<g class="it" data-k="flow">'+fb+'</g>';
 var gy=G-26-46-6,gar='<g class="it" data-k="gar"><path d="M0 '+gy+(function(){var d='';for(var gx2=0;gx2<W;gx2+=W/6)d+='Q'+f(gx2+W/12)+' '+(gy+26)+' '+f(gx2+W/6)+' '+gy;return d})()+'" stroke="#5a4d86" stroke-width="1.4" fill="none"/>';
 for(k=0;k<6;k++)for(var b2=1;b2<9;b2++){var t2=b2/9,px2=k*W/6+t2*W/6,py2=gy+26*4*t2*(1-t2)*.5*2;gar+='<circle class="fly" style="animation-delay:'+((k+b2)%5)*.4+'s" cx="'+f(px2)+'" cy="'+f(py2+3)+'" r="3.4" fill="'+['#ff7aa8','#ffd36e','#a8e9cf','#9cc8ff','#ff9e6e'][(k+b2)%5]+'"/>'}
 items.gar=gar+'</g>';
 var bx=hw3.door+30;items.ride='<g class="it" data-k="ride" stroke-linecap="round" fill="none"><g stroke="#e9e4f5" stroke-width="1.6"><circle cx="'+f(bx)+'" cy="'+(G-12)+'" r="12"/><circle cx="'+f(bx+40)+'" cy="'+(G-12)+'" r="12"/>'+(function(){var sp='';for(var q=0;q<8;q++){var a2=q*Math.PI/4;sp+='<path d="M'+f(bx)+' '+(G-12)+'l'+f(11*Math.cos(a2))+' '+f(11*Math.sin(a2))+'M'+f(bx+40)+' '+(G-12)+'l'+f(11*Math.cos(a2))+' '+f(11*Math.sin(a2))+'"/>'}return sp})()+'</g><path d="M'+f(bx)+' '+(G-12)+'l12-20h18l10 20M'+f(bx+12)+' '+(G-32)+'l8 20h10M'+f(bx+30)+' '+(G-32)+'l-3-8h8M'+f(bx+14)+' '+(G-36)+'h8" stroke="#2f6a8f" stroke-width="3"/><path d="M'+f(bx+33)+' '+(G-46)+'h14l-2 10h-10z" fill="#8a5a3a" stroke="#5b3b25" stroke-width="1"/><path d="M'+f(bx+35)+' '+(G-46)+'q5-6 10 0" stroke="#ff7aa8" stroke-width="2"/></g>';
 var cx2=hw5.x+hw5.w/2;items.cafe='<g class="it" data-k="cafe"><path d="M'+f(cx2-34)+' '+(G-78)+'q34-22 68 0z" fill="#c23b4b"/><path d="M'+f(cx2-34)+' '+(G-78)+'q34-8 68 0" fill="#f3ead8" opacity=".5"/><path d="M'+f(cx2)+' '+(G-96)+'v80" stroke="#e9e4f5" stroke-width="2"/><ellipse cx="'+f(cx2)+'" cy="'+(G-20)+'" rx="16" ry="4" fill="#e9e4f5"/><path d="M'+f(cx2)+' '+(G-18)+'v18" stroke="#e9e4f5" stroke-width="2"/><path d="M'+f(cx2-26)+' '+G+'v-20h9v-14M'+f(cx2+26)+' '+G+'v-20h-9v-14" stroke="#e9e4f5" stroke-width="2.4" fill="none"/><rect x="'+f(cx2-5)+'" y="'+(G-27)+'" width="6" height="5" fill="#ffd88a"/><circle cx="'+f(cx2-2)+'" cy="'+(G-30)+'" r="6" fill="url(#xglow)"/></g>';
 var tx=W*.93;items.tree='<g class="it" data-k="tree"><path d="M'+f(tx)+' '+(G-104)+'l26 32h-12l22 28h-14l22 30h-88l22-30h-14l22-28h-12z" fill="#2f7a4c"/><path d="M'+f(tx)+' '+(G-104)+'l26 32h-12l22 28h-14l22 30h-44z" fill="#000" opacity=".15"/><rect x="'+f(tx-5)+'" y="'+(G-14)+'" width="10" height="14" fill="#5a3c28"/>'+[[-12,-60,'#ff7aa8'],[10,-48,'#ffd36e'],[-18,-30,'#a8e9cf'],[20,-22,'#ff9e6e'],[0,-36,'#9cc8ff']].map(function(p){return '<circle class="fly" cx="'+f(tx+p[0])+'" cy="'+(G+p[1])+'" r="3.5" fill="'+p[2]+'"/>'}).join('')+'<path d="M'+f(tx)+' '+(G-112)+'l2.4 6 6 .6-4.6 3.8 1.4 6-5.2-3.2-5.2 3.2 1.4-6-4.6-3.8 6-.6z" fill="#ffd36e"/></g>';
 items.lant='<g class="it" data-k="lant">'+[[.1,60,0],[.24,34,1.5],[.4,70,3],[.58,26,.8],[.68,54,2.2]].map(function(p){var px=W*p[0];return '<g class="lant" style="animation-delay:-'+p[2]+'s"><circle cx="'+f(px)+'" cy="'+p[1]+'" r="16" fill="#ff9e5c" opacity=".2"/><path d="M'+f(px-6)+' '+(p[1]-8)+'h12l2.4 15h-16.8z" fill="#ffb066"/><path d="M'+f(px-6)+' '+(p[1]-8)+'h12l2.4 15h-16.8z" fill="url(#xwin)" opacity=".55"/></g>'}).join('')+'</g>';
 var mx2=W*.4;items.mus='<g class="it" data-k="mus">'+person(mx2,54,{coat:'#8a3a4a',hat:'#2c3350',hair:'#3a2418',skin:'#d9a27c',scarf:'#e8c37a'})+'<ellipse cx="'+f(mx2+8)+'" cy="'+(G-30)+'" rx="9" ry="7" fill="#c47a52" transform="rotate(-30 '+f(mx2+8)+' '+(G-30)+')"/><circle cx="'+f(mx2+8)+'" cy="'+(G-30)+'" r="2.2" fill="#3a2418"/><path d="M'+f(mx2+12)+' '+(G-34)+'l18-17" stroke="#8a5a3a" stroke-width="2.6"/><rect x="'+f(mx2-24)+'" y="'+(G-8)+'" width="14" height="8" rx="2" fill="#5b3b25"/><text x="'+f(mx2+24)+'" y="'+(G-66)+'" font-size="16" fill="#ffd36e">♪</text><text x="'+f(mx2+36)+'" y="'+(G-78)+'" font-size="12" fill="#ffd36e" opacity=".7">♫</text></g>';
 var fl2='';for(k=0;k<14;k++)fl2+='<circle class="fly" style="animation-delay:-'+(k*.5)+'s" cx="'+f((k*0.071+0.03)*W)+'" cy="'+(WT+16+(k%4)*18)+'" r="2.6" fill="#e6ff8a"/><circle cx="'+f((k*0.071+0.03)*W)+'" cy="'+(WT+16+(k%4)*18)+'" r="8" fill="#e6ff8a" opacity=".12"/>';items.fly='<g class="it" data-k="fly">'+fl2+'</g>';
 items.shoot='<g class="it" data-k="shoot">'+[[.2,30],[.55,16],[.8,44]].map(function(p){return '<path d="M'+f(W*p[0])+' '+p[1]+'l-70 24" stroke="url(#xstreak)" stroke-width="3" stroke-linecap="round"/><circle cx="'+f(W*p[0])+'" cy="'+p[1]+'" r="2.4" fill="#fff"/>'}).join('')+'</g>';
 items.fire='<g class="it fw" data-k="fire">'+[[.18,70,'#ff7aa8'],[.5,46,'#ffd36e'],[.72,84,'#a8e9cf']].map(function(p){var g='',px=W*p[0];for(var j=0;j<16;j++){var a3=j*Math.PI/8;g+='<path d="M'+f(px+8*Math.cos(a3))+' '+f(p[1]+8*Math.sin(a3))+'L'+f(px+32*Math.cos(a3))+' '+f(p[1]+32*Math.sin(a3))+'" stroke="'+p[2]+'" stroke-width="2.6" stroke-linecap="round"/><circle cx="'+f(px+36*Math.cos(a3))+'" cy="'+f(p[1]+36*Math.sin(a3))+'" r="1.8" fill="'+p[2]+'"/>'}return g}).join('')+'</g>';
 // ---------- складання ----------
 var sky='<rect x="0" y="0" width="'+W+'" height="'+G+'" fill="url(#xsky)"/><circle cx="'+f(W*.12)+'" cy="40" r="'+f(W*.5)+'" fill="url(#xmoonl)"/>';
 var out=defs+sky+'<g opacity=".5" filter="url(#xrb)">'+far+'</g>'+items.wheel+items.shoot+items.fire+items.lant+'<g>'+houses+'</g>'+'<g class="glows">'+glow+'</g>'+items.cat+items.flow+items.gar+quay+lamps+bol+ppl+items.ride+items.cafe+items.mus+items.tree+water+reflect+streaks+rip+boatRefl+boats+items.fly+'<rect x="0" y="0" width="'+W+'" height="'+G+'" fill="url(#xshade)" pointer-events="none"/>';
 return '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">'+out+'</svg>'};
})();
