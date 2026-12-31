// The park loads these panels only on request. All progress stays on this device.
const townCSS=`
#town-pane{font:500 15px/1.45 var(--ui);color:#324739;--fir:#155b4d;--light:#faf4dd;--rim:#dac594;--paper:#fffdf3}
#town-pane *{box-sizing:border-box}
#town-pane button{font:650 14px/1.35 var(--ui);color:#354635;cursor:pointer;border:1px solid var(--rim);background:var(--paper);padding:8px 12px;border-radius:11px;transition:background .14s}
#town-pane button:is(:hover,:focus-visible):not(:disabled){background:#ffe9a5;color:#5e361b}
#town-pane button:disabled{cursor:default;background:#efe8d7;color:#856f55}
#town-pane button[aria-pressed=true],#town-pane button.do-it{background:var(--fir);border-color:var(--fir);color:white}
#town-pane button:focus-visible,#town-pane input:focus{outline:3px solid #2c968a;outline-offset:1px}
#town-pane .tpad{padding:15px 18px}
#town-pane .trow{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#town-pane .trow label{display:flex;align-items:center;gap:6px;cursor:pointer}
#town-pane .seg{display:flex;gap:6px;align-items:stretch;flex-wrap:wrap}
#town-pane .seg button{flex:auto}
#town-pane small{font:500 13px/1.5 var(--ui);color:#676345}
#town-pane .tmap{position:relative;aspect-ratio:3.1;background:var(--land) 50% 75% / 100% auto #95bc6e;overflow:hidden;border-radius:12px;box-shadow:inset 0 0 0 2px #74512344}
#town-pane .tpin,#town-pane .tnum{display:grid;place-items:center;width:25px;height:25px;flex-shrink:0;background:var(--pin,#9d4033);border-radius:50%;color:#fff;font:bold 13px var(--ui)}
#town-pane .tpin{position:absolute;border:2px solid #fff7ce;padding:0;box-shadow:0 1px 4px #312111c9;transform:translate(-50%,-50%);width:29px;height:29px}
#town-pane .tpin.hoverpin{outline:3px solid white;z-index:2;background:#ae4725;scale:1.08}
#town-pane .tself{display:grid;place-items:center;width:14px;height:14px;border-radius:50%;background:#00afff;border:3px solid white;box-shadow:0 0 0 1.5px #075077,0 1px 4px #00325469;pointer-events:none}
#town-pane .tself.here{position:absolute;transform:translate(-50%,-50%);z-index:3}
#town-pane .tdest{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
#town-pane .tdest button{display:flex;gap:7px;text-align:left;align-items:center;padding:6px 8px;min-height:42px}
#town-pane .tdest button span{flex:1;overflow-wrap:anywhere}
#town-pane .tdest .hutpic{width:23px;height:23px;padding:0;margin:0;border:none;background:none;box-shadow:none}
#town-pane .tsearch{padding:8px 11px;border:1px solid var(--rim);font:500 16px/1.4 var(--ui);min-width:0;width:34%;border-radius:10px;background:white;color:var(--fir);flex:1}
#town-pane .sky-card{height:124px;position:relative;margin-bottom:14px;overflow:hidden;border-radius:14px;background:linear-gradient(var(--sky-tone,#fff0,#fff0)),var(--land) center 21%/cover}
#town-pane .sky-card label{position:absolute;left:12px;bottom:10px;color:#fff;background:#143634cc;padding:6px 13px;border-radius:8px;font-weight:bold}
#town-pane .sky-card i{position:absolute;color:white;font-weight:900;font-style:normal}
#town-pane .skypick{margin:6px 0 16px}
#town-pane .skypick button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:9px}
#town-pane .skypick .ico{display:block;margin:0 auto 5px;font-size:21px}
#town-pane .tpill{color:#683e21;background:#ffebae;padding:5px 12px;border-radius:9px;font-weight:bold;font-variant-numeric:tabular-nums}
#town-pane .h-err{background:#fce3d4;padding:4px 9px;color:#7c361d;font-size:13px}
@media(max-width:620px){
 #town-pane .tpad{padding:10px}
 #town-pane .trow{gap:6px}
 #town-pane .tmap{aspect-ratio:2.05}
 #town-pane .tpin{width:22px;height:22px;font-size:11px;border-width:1.5px}
 #town-pane .tdest{grid-template-columns:repeat(2,minmax(0,1fr))}
 #town-pane .tdest button{padding:5px;font-size:13px;gap:4px}
 #town-pane .tnum{width:21px;height:21px;font-size:12px}
 #town-pane .skypick button{padding:7px 6px;font-size:13px}
 #town-pane .tsearch{min-width:100%;order:-1}
 #town-pane .seg{width:100%}
 #town-pane .seg button{padding-inline:6px}
}
`;
const homeKey='park.cottage.v1';
let tempHouse=null;
export function mount(env){
 const {root,page,t,ic,ctrl,close,skyState,skyPref,skyNames,weatherNames,setSky}=env;
 const sheet=document.createElement('style');
 sheet.textContent=townCSS+(page==='home'?roomCSS:'');root.before(sheet);
 const q=s=>root.querySelector(s),put=html=>{root.innerHTML='<div class="tpad">'+html+'</div>'};
 const button=(key,label,active=null,attr='')=>`<button data-town="${key}" ${active===null?'':'aria-pressed="'+active+'"'} ${attr}>${label}</button>`;
 function action(handler){
  root.onclick=e=>{
   const b=e.target.closest('[data-town]');if(!b||b.disabled)return;
   const [key,v]=b.dataset.town.split('.');
   handler(key,v,b)
  }
 }
 let unmount;
 if(page==='weather'){
  let {time,weather}=skyPref,ok=true;
  function draw(){
   const {phase,sky}=skyState(),tint={day:'#fff0,#fff0',dawn:'#ffd7c587,#ffda7b33',dusk:'#a343a36e,#ff975b75 48%,#6512446b',night:'#081a4cdb,#0a174fd1'}[phase];
   const precip=sky==='clear'?'':Array.from({length:35},(_,i)=>`<i style="left:${i*37%100}%;top:${i*51%100}%">${sky==='rain'?'╱':'•'}</i>`).join('');
   const part=(list,k,val)=>'<div class="seg skypick">'+Object.entries(list).map(([id,n])=>button(k+'.'+id,ic(({auto:'compass',clear:'sun',dawn:'sun',day:'sun',dusk:'moon'})[id]||id)+n,id===val)).join('')+'</div>';
   put(`<div class="sky-card" style="--sky-tone:${tint}">${precip}<label>${skyNames[phase]} · ${weatherNames[sky]}</label></div>
    <b>${t('Time of day','时段')}</b>${part(skyNames,'time',time)}
    <b>${t('Weather','天气')}</b>${part(weatherNames,'sky',weather)}
    <small>${t('Local time follows your device clock. Changing weather brings occasional showers or winter snow.','时段可跟随设备时间。选「自然变化」会偶尔飘雨，冬季会下雪。')}</small>
    ${ok?'':storageWarning(t)}
    <div class="trow" style="margin-top:16px;justify-content:space-between">${button('reset',t('Sunny day','恢复晴天白昼'))}${button('done',t('Back to town','回到小镇'),null,'class="do-it"')}</div>`);
  }
  action((op,v,b)=>{
   if(op==='done')return close();
   if(op==='time')time=v;
   if(op==='sky')weather=v;
   if(op==='reset'){time='day';weather='clear'}
   ok=setSky(time,weather);draw();q('[data-town="'+b.dataset.town+'"]')?.focus({preventScroll:true})
  });
  draw()
 }else if(page==='minimap'){
  const {worldW,worldH,marginX,marginY,traveller,townDestinations,walkTown,hutIcon}=env;
  const colors=['#8f4032','#165b53','#3e5698'];
  const groups=townDestinations().map((a,g)=>a.map((d,i)=>({...d,g,num:i+1})));
  const all=groups.flat(),names=t(['Town','Study','Games'],['小镇生活','学习景点','小游戏']);
  let group=0,visible=[];
  const search=t('Find a place or a game','搜地点或游戏');
  put(`<div class="trow" style="margin-bottom:10px"><div class="seg">${names.map((n,i)=>button('group.'+i,n,i===0)).join('')}</div><input type="search" class="tsearch" placeholder="${search}" aria-label="${search}"></div>
   <div class="tmap" role="group" aria-label="${t('Destinations','目的地')}"></div>
   <div class="trow" style="justify-content:space-between;margin:11px 0"><div class="trow" style="padding-left:4px"><i class="tself"></i><small>${t('You are here','我的位置')}</small></div>
   <div class="trow"><label><input name="transit" value="walk" type="radio" checked>${t('Walk','自动步行')}</label><label><input name="transit" value="direct" type="radio">${t('Instant','直接到达')}</label></div></div>
   <div class="tdest"></div><small style="display:block;margin-top:9px">${t('Choose a pin or name. Tap the lawn to change course.','点地标或名称就出发。途中点草地可以改道。')}</small>`);
  const map=q('.tmap'),field=q('.tsearch'),list=q('.tdest');
  function pins(){
   const w=map.clientWidth,h=map.clientHeight;if(!w||!h)return;
   const full=w*worldH/worldW,diam=w>560?31:24;
   const coord=pt=>[w*(pt.x+marginX)/worldW,full*(pt.y+marginY)/worldH-(full-h)*.75];
   const keep=(n,d,r)=>Math.min(d-r,Math.max(r,n));
   const [a,b]=coord(traveller),used=[[a,b]];
   const parts=visible.map((d,i)=>{
    const [u,v]=coord(d.point);
    let x,y;
    for(let k=0;k<105;k++){
     x=keep(u+Math.sqrt(k)*8*Math.cos(k*2.4),w,diam/2+2);
     y=keep(v+Math.sqrt(k)*8*Math.sin(k*2.4),h,diam/2+2);
     if(!used.some(([c,z])=>Math.hypot(x-c,y-z)<diam))break
    }
    used.push([x,y]);
    return button('go.'+i,d.num,null,`class="tpin" style="--pin:${colors[d.g]};left:${x}px;top:${y}px" aria-label="${d.label}" title="${d.label}"`)
   });
   map.innerHTML=parts.join('')+`<i class="tself here" style="left:${keep(a,w,9)}px;top:${keep(b,h,9)}px"></i>`
  }
  function update(){
   const term=field.value.trim().toLowerCase();
   visible=term?all.filter(d=>(d.label+' '+(d.find||'')+(d.g===1?' '+d.num:'')).toLowerCase().includes(term)):groups[group];
   root.querySelectorAll('.seg button').forEach((b,i)=>b.setAttribute('aria-pressed',String(!term&&group===i)));
   list.innerHTML=visible.map((d,i)=>button('go.'+i,`<i class="tnum" style="--pin:${colors[d.g]}">${d.num}</i>${d.g===2?hutIcon(d.game):''}<span>${d.label}${d.locked?'<br><small>'+t('Collect tickets','先集车票')+'</small>':''}</span>`)).join('')||'<small style="grid-column:1/-1">'+t('Try a different name.','没有找到，换个词试试。')+'</small>';
   pins()
  }
  field.oninput=update;
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&visible.length===1)list.querySelector('button').click()};
  function mark(e){
   for(const b of map.children)b.classList.toggle('hoverpin',!!b.dataset.town&&b.dataset.town===e.target.closest('button')?.dataset.town)
  }
  list.onfocusin=list.onpointerover=mark;
  list.onpointerleave=()=>map.querySelector('.hoverpin')?.classList.remove('hoverpin');
  action((k,v)=>{
   if(k==='group'){field.value='';group=+v;update()}
   if(k==='go'&&visible[v])walkTown(visible[v],q('[value=direct]').checked)
  });
  update();
  if(typeof ResizeObserver==='function'){
   const obs=new ResizeObserver(pins);obs.observe(map);unmount=()=>obs.disconnect()
  }
 }else unmount=cottage(env,put,button,action);
 return ()=>{unmount?.();sheet.remove();root.onclick=null}
}
function storageWarning(t){
 return '<div class="h-err">'+t('Storage is unavailable. These changes may be lost on reload.','浏览器暂时无法保存，刷新后可能丢失本次更改。')+'</div>'
}

// Shared drawings. Indoors uses a 540 × 324 grid, the garden keeps its original coordinates.
const times=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const tile=(x,y,w,h,c,r=0)=>box(x,y,w,h,'#452527',r)+box(x+2,y+2,w-4,h-4,c,Math.max(0,r-2));
const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
const path=(c,d)=>`<path fill="${c}" d="${d}"/>`;
const g=(x,y,s,draw)=>`<g transform="translate(${x} ${y}) scale(${s})">${draw}</g>`;
const vase=(c='#ad4342')=>tile(-9,-14,18,14,c,4)+tile(-11,-16,22,6,'#ffb161',2);
const foliage=(x,y)=>g(x,y,1,times(9,i=>g(0,0,1,`<path transform="rotate(${i*32-128})" d="M-1 0Q-10-9-3-18Q6-16 1 0" fill="${['#4a8943','#29633c','#b9cc4e'][i%3]}" stroke="#294232"/>`)));
const blossom=(x,y,c)=>g(x,y,1,path('#83333c','M-6-2h3v-3h6v3h3v5H3v3h-5V3h-4Z')+path(c,'M-5-1h3v-3h4v3h3v3H2v3h-4V2h-3Z')+box(-1,-1,3,3,'#ffde61'));
const flowerPot=g(0,-11,1,foliage(0,0)+blossom(-11,-10,'#ff7991')+blossom(9,-7,'#fff8ce')+blossom(0,-15,'#ffa9be'))+vase();
const lamp=tile(-7,-4,14,5,'#efb643')+box(-2,-16,4,14,'#663925')+path('#58302a','M-11-12l4-15H7l4 15Z')+path('#ffa641','M-8-14l3-11H5l3 11Z')+box(-3,-24,5,10,'#fff7b4');
const wood=(x,y,w,h)=>tile(x,y,w,h,'#b8642c',2)+box(x+2,y+2,w-4,2,'#ffb65b');
const volumes=(x,y,n)=>times(n,i=>{
 const h=10+(i*5+Math.floor(i/4))%6,c=['#a83834','#efa744','#489589','#824354','#f7d79d','#327281','#588148'][(i*3+y*y)%7],a=x+i*6;
 return box(a,y-h,5,h,c)+box(a,y-h+2,5,1,'#ffe483')+box(a+1,y-4,3,1,'#ffe483')
});
// The illustration is shared by the room, its inventory and the collection.
// Each entry gives the source rectangle, then the display size at the floor.
const sprites={
 shelf:[44,10,258,310,64,72],hearth:[337,23,276,296,60,64],
 couch:[630,77,306,235,74,55],desk:[950,34,281,281,60,57],
 flowers:[30,332,260,285,34,37],piano:[320,337,298,282,89,83],
 radio:[678,323,217,296,40,54],tree:[962,328,266,296,46,53],
 easel:[64,629,199,292,45,63],swing:[314,629,310,292,90,85],
 tea:[638,634,281,284,55,52],basket:[968,641,243,270,40,38],
 bed:[31,934,268,307,88,99],scope:[356,935,244,304,53,64],
 vanity:[657,931,245,309,57,71],chair:[957,933,261,304,51,58]
};
const art=Object.fromEntries(Object.entries(sprites).map(([id,[x,y,a,b,w,h]])=>[id,
 `<svg x="${-w/2}" y="${-h}" width="${w}" height="${h}" viewBox="${x} ${y} ${a} ${b}" preserveAspectRatio="xMidYMax meet" overflow="hidden"><use href="#cottage-decor"/></svg>`
]));
function furnitureSheet(indoor){
 const src=document.documentElement.dataset.furniture||'../park/lake-furniture.webp';
 return `<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><image id="cottage-decor" href="${src}" width="1254" height="1254"/><radialGradient id="room-gold"><stop stop-color="#fff6ab" stop-opacity=".72"/><stop offset=".36" stop-color="#ffc645" stop-opacity=".32"/><stop offset="1" stop-color="#ff9128" stop-opacity="0"/></radialGradient>${indoor?'<image id="house-floors" href="'+(document.documentElement.dataset.rooms||'../park/lake-rooms.webp')+'" width="540" height="972" preserveAspectRatio="none"/>':''}</defs></svg>`
}
function skyWindow(phase,sky,w,h){
 const dark=phase==='night',c={day:'#86d5f0',dawn:'#ffd3a5',night:'#243c6b',dusk:'#ee9974'}[phase];
 return box(0,0,w,h,c)+oval(w*.65,h*.36,h*.14,h*.14,dark?'#fff2c8':'#fff8ad')+
  (dark?oval(w*.65+4,h*.36-4,h*.12,h*.12,c)+times(16,i=>box(5+(i*23)%(w-10),3+(i*31)%(h*.55),1.7,1.7,'#fff4d8')):times(3,i=>oval(w*(i*.3+.14),h*(.23+i*.08),w*.1,h*.055,'#fff6e2')))+
  path(dark?'#30445c':'#779b91',`M0 ${h*.6}l${w*.32} -${h*.18} ${w*.42} ${h*.23} ${w*.26} -${h*.17}V${h}H0Z`)+
  times(9,i=>g((i+.6)*w/9,h*.89,h/92*(1+i%3/5),path(dark?'#1a3b3c':'#337364','M-8 0l5-9h-4l5-9h-3l5-10 5 10H2l5 9H3l5 9Z')))+
  box(0,h*.86,w,h*.14,dark?'#27616b':'#57a8bb')+
  (sky==='clear'?'':times(30,i=>g(3+(i*27)%(w-7),5+(i*17)%(h-10),1,sky==='snow'?oval(0,0,1.8,1.8,'#fff'):path('#daefff','M0 0l-2 5h1l2-5Z'))))
}
function cabin(phase,sky,outdoor,floor){
 const night=phase==='night',dusk=phase==='dusk',shade=night?'#10123877':dusk?'#97172822':'none';
 if(outdoor){
  const cherry=(x,y,k)=>g(x,y,k,oval(0,0,41,6,'#2b401c66')+
    path('#603920','M-22 0l12-14 3-34-21-22 4-3 22 15 13-15 5 1-11 25 3 33L21 0 0-7Z')+
    path('#aa6b39','M-14-3l12-13-1-28 4-6v37Z')+
    times(19,i=>{
     const a=Math.round(Math.sin(i*2)*32),b=Math.round(Math.cos(i*.66)*18)-66;
     return oval(a,b,20,14,'#813644')+oval(a,b-3,20,14,'#d96079')+oval(a,b-8,16,10,i%2?'#ffa1aa':'#ffd2c4')+blossom(a+7,b-5,'#fff6d4')
    }));
  return skyWindow(phase,sky,432,86)+box(0,82,432,136,sky==='snow'?'#e8ede0':'#98bf5b')+
   times(97,i=>box((i*113)%430,85+(i*29)%128,6+i%4,3,'#68813e51'))+
   times(25,i=>g(i*18,84,1+i%3*.36,foliage(0,0)))+
   times(29,i=>g(i*16,84,.93,path('#76503a','M-6 0v-26l6-7 6 7V0Z')+path('#fff4cd','M-4 0v-25l4-5 4 5V0Z')))+tile(-2,58,436,7,'#f9e2b1')+tile(-2,75,436,7,'#fff1c5')+
   cherry(20,99,1.05)+cherry(429,95,.91)+
   times(13,i=>g(9+i*34,88,.72+(i%3)/11,foliage(0,0)+blossom(3,-7,i%2?'#fff9cd':'#ffa1b7')))+
   times(35,i=>g(9+(i*39)%410,96+(i*17)%114,.4,blossom(0,0,i%3?'#fffbe6':'#ff9290')))+
   times(8,i=>oval(216+Math.sin(i*1.2)*9,90+i*18,23+i*.5,7,'#f8dfaa'))+
   times(2,i=>g(i?412:15,190,1.2,wood(-4,-44,8,45)+wood(-8,-6,16,7)+tile(-9,-53,18,20,'#ffdf7c')+box(-4,-51,6,15,'#fff5ac')+path('#533429','M-13-52l13-12 13 12Z')))+
   times(23,i=>g(i*20,219,1+(i%4)*.13,foliage(0,0)+blossom(0,-9,['#ffe9cd','#ff93ae','#fce995'][i%3])))+box(0,0,432,214,shade)
 }
 // One shared background sheet. Keep the weather behind the frames and curtains.
 const glass=[
  'M260 62V32a15 15 0 0 1 30 0V62Z M102 99V77h58v22Z M425 89V50H470V89Z',
  'M327 103V56a10 10 0 0 1 21 0v47Z M367 103V42a15 15 0 0 1 30 0v61Z M414 103V56a10 10 0 0 1 21 0v47Z',
  'M351 75a43 43 0 1 0 86 0a43 43 0 1 0-86 0Z M156 76V54h19v22Z'
 ][floor];
 const lamps=[
  [[24,81],[224,54],[326,53],[344,102],[520,125],[504,187]],
  [[91,82],[185,82],[300,75],[463,75]],
  [[22,139],[122,60],[199,60],[245,100],[302,94],[481,87]]
 ][floor];
 const glow='url(#room-gold)',light=night||dusk;
 const tint=night?'#121c53a6':dusk?'#ee72324c':phase==='dawn'?'#ffcf9740':'none';
 const star=(x,y,k)=>g(x,y,k,path('#fff7bd','M0-4L1-1 4 0 1 1 0 4-1 1-4 0-1-1Z'));
 const stars=floor===2?star(370,61,.83)+star(417,75,.65)+star(395,40,.96):night?times(25,i=>star(112+i*67%355,25+i*47%76,i%3?.42:.74)):'';
 const flurry=sky==='clear'?'':times(105,i=>g(97+i*71%376,10+i*31%107,.82,sky==='snow'?oval(0,0,1.6,1.6,'#fff'):path('#e6f8ffbd','M0 0l-1 5h1l1-5Z')));
 const pond=floor===0?`<g fill="none" stroke="#fff2bb" stroke-width=".9">
  <ellipse class="ripple" cx="425" cy="215" rx="12" ry="4"/>
  <ellipse class="ripple" style="animation-delay:-2.5s" cx="477" cy="206" rx="8" ry="3"/>
 </g><g class="glimmer">${star(441,208,.85)+star(464,215,.52)+star(421,204,.6)}</g>`:'';
 return `<defs><clipPath id="cottage-pane-${floor}"><path d="${glass}"/></clipPath></defs>
 <svg width="540" height="324" viewBox="0 ${floor*324} 540 324" preserveAspectRatio="none" overflow="hidden">
  <use href="#house-floors" opacity="${night?.74:dusk?.9:1}"/>
 </svg>
 <g clip-path="url(#cottage-pane-${floor})">${floor!==2?box(90,0,400,113,tint):''}
 ${flurry?'<g class="snowglass">'+flurry+'</g>':'<g class="glimmer">'+stars+'</g>'}</g>
 ${lamps.map(([x,y])=>oval(x,y,light?28:11,light?32:12,glow)).join('')}${pond}`
}


const roomCSS=`
#town-pane .stage{position:relative;margin:10px 0;isolation:isolate;overflow:hidden;border-radius:12px;background:#000;border:3px solid #64351e;aspect-ratio:5/3}
#town-pane .stage.yard{aspect-ratio:2.02;background:#582f19}
#town-pane .stage>svg{height:100%;width:100%;display:block}
#town-pane button.placehere{position:absolute;min-height:0;min-width:0;border:2px dashed transparent;background:none;border-radius:9px;padding:0;transform:translate(-50%,-92%);display:flex;justify-content:center;align-items:center;font-size:18px;color:#fff;text-shadow:0 1px 4px #222}
#town-pane .placehere i{background:#155b4d;border-radius:50%;width:25px;line-height:25px;font-style:normal}
#town-pane .placehere.empty{pointer-events:none}
#town-pane .stage button.placehere:is(:hover,:focus-visible){border-color:#fff3c0;background:#ffe9a532}
#town-pane .stage button.swap{border-color:#fff8da;box-shadow:0 0 0 2px #174d44;background:#ffffcd38}
#town-pane .stage button.chosen{border:2px solid #fff9b1;background:#ffee4633;box-shadow:0 0 0 2px #c8762a}
#town-pane .floors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:10px;border:1px solid #e1cc9b;padding:3px;border-radius:12px;background:#f9edce;gap:3px}
#town-pane .floors button{display:flex;align-items:center;justify-content:center;gap:6px;background:none;border-color:transparent;min-width:0;padding:5px 2px;color:#76522d}
#town-pane .floors b{font:700 12px/1.5 var(--ui);border:1px solid #c4934d91;border-radius:5px;padding:0 5px;color:#8d5921}
#town-pane .floors button[aria-pressed=true]{color:#fffbe9;background:var(--room);border-color:#52362255;border-radius:9px}
#town-pane .floors button[aria-pressed=true] b{color:#ffe6aa;border-color:#fbc87a99}
#town-pane .t-flame{animation:firelit 1.6s ease-in-out infinite alternate;pointer-events:none}
@keyframes firelit{to{opacity:.46}}
@keyframes driftglass{to{transform:translate(-3px,9px)}}
#town-pane .snowglass{animation:driftglass 1.7s ease-in-out infinite alternate}
@keyframes pondRing{0%,68%,100%{opacity:0}0%{transform:scale(.32)}15%{opacity:.82}68%,100%{transform:scale(1.6)}}
#town-pane .ripple{opacity:0;transform-origin:center;transform-box:fill-box;animation:pondRing 4.8s ease-out infinite}
#town-pane .glimmer{animation:firelit 2.2s ease-in-out infinite alternate}
#town-pane .quiet :is(.t-flame,.snowglass,.ripple,.glimmer),body.away #town-pane :is(.t-flame,.snowglass,.ripple,.glimmer){animation:none}
#town-pane .wardrobe{display:grid;grid-template-columns:repeat(auto-fit,minmax(57px,1fr));gap:6px}
#town-pane .furnish:not([aria-pressed=true]):has(small[data-set]){background:#fff1d1;border-color:#d4ab66}
#town-pane .furnish:not([aria-pressed=true]) small[data-set]{color:#82501d}
@media(max-width:680px){
 #town-pane .floors button{font-size:12px;gap:4px;line-height:1.12;min-height:35px}
 #town-pane .floors b{font-size:11px;padding:0 3px}
 #town-pane .seg button{padding-inline:8px}
}
@media(max-width:360px){#town-pane .floors button{flex-direction:column;gap:2px}}
#town-pane button.furnish{display:block;white-space:normal;min-width:0;font-size:13px;line-height:1.3;padding:4px 2px 6px;overflow-wrap:anywhere}
#town-pane .furnish>svg{display:block;height:43px;width:100%;margin:0 auto 4px}
#town-pane .furnish small{white-space:normal;display:block;font-size:12px;font-weight:500;color:inherit}
#town-pane .furnish[aria-pressed=true]{background:#d6eee0;color:#104837;outline:1px solid #174835}
#town-pane .h-hint{min-height:37px;margin:0 0 9px;justify-content:space-between}
#town-pane .h-hint button{font-size:13px;padding:6px 9px}
#town-pane .display{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}
#town-pane .display button{border:2px solid #deb679;text-align:left;padding:12px;display:flex;align-items:center;gap:9px;background:#fff3ce}
#town-pane .display button.waiting{background:#f7f2df;border-color:#dfd4b9}
#town-pane .display .waiting svg{filter:grayscale(.85);opacity:.58}
#town-pane .display small{display:block;margin-top:4px}
#town-pane .display button>svg{width:38px;min-width:32px;height:38px;flex-shrink:0;color:#b05523}
#town-pane .budget{margin:12px 0;background:#fff0cc;padding:10px 14px;border-radius:10px}
#town-pane .budget summary{cursor:pointer;font-weight:bold}
#town-pane .budget div{margin-top:7px;border-top:1px solid #d4ae6c;padding-top:7px;line-height:1.8}
#town-pane .tabs{display:flex;justify-content:space-between;align-items:center;gap:5px}
@media(max-width:630px){
 #town-pane .wardrobe{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
 #town-pane .furnish>svg{height:32px}
 #town-pane .furnish small{font-size:10px}
 #town-pane button.furnish{font-size:12px}
 #town-pane .display{grid-template-columns:repeat(2,1fr);gap:6px}
 #town-pane .display button{padding:8px;font-size:13px;gap:6px;white-space:normal;overflow-wrap:anywhere}
 #town-pane .display button>svg{width:30px}
 #town-pane .tabs .seg{width:auto;flex:1}
 #town-pane .tabs button{font-size:13px;padding:7px}
 #town-pane .tpill{font-size:12px;padding:6px}
}
@media(max-width:356px){#town-pane .wardrobe{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(min-width:750px) and (max-height:800px){dialog.home{width:min(740px,94vw)}#town-pane .stage{max-width:71dvh;margin-inline:auto}#town-pane .tpad{padding-block:10px}}
#town-pane .dollhouse{isolation:isolate;display:flex;margin-top:12px;gap:10px;align-items:center;overflow:hidden;border:3px solid #58301f;border-radius:14px;background:radial-gradient(ellipse at 84% 34%,#54867566,transparent 42%),linear-gradient(130deg,#352321,#194e49 58%,#113b39);box-shadow:inset 0 0 0 2px #d8a85e}
#town-pane .stack{width:clamp(39%,52dvh - 114px,59%);flex:none;border-right:3px solid #84512a;background:#000}
#town-pane button.cutaway{display:block;position:relative;width:100%;padding:0;border:0;border-radius:0;background:#000;aspect-ratio:5/3;line-height:1}
#town-pane button.cutaway+button{border-top:2px solid #603221}
#town-pane .cutaway svg{display:block}
#town-pane .cutaway>svg{width:100%;height:100%}
#town-pane .cutaway span{position:absolute;bottom:5px;left:5px;background:#301b19eb;color:#ffefca;border:1px solid #ffd780a8;border-radius:6px;padding:5px 7px;font-size:12px;transition:background .15s}
#town-pane .cutaway b{color:#ffda80;margin-right:3px}
#town-pane .cutaway:is(:hover,:focus-visible){z-index:1;outline:2px solid #ffe496;outline-offset:-2px}
#town-pane .cutaway:is(:hover,:focus-visible) span{background:#155a4d;color:white}
#town-pane .welcome{flex:1;display:grid;justify-items:center;gap:18px;padding:15px 10px 15px 0;color:#fff1c8;text-align:center}
#town-pane .welcome img{width:min(90%,26dvh);height:auto;filter:drop-shadow(0 5px 4px #10152280)}
#town-pane .welcome span{font:700 clamp(14px,1.2vw,17px) var(--serif);letter-spacing:.04em}
#town-pane .welcome div{display:grid;gap:9px;width:min(90%,218px)}
#town-pane .welcome button{display:flex;gap:12px;align-items:center;text-align:left;background:#fff3d2;color:#57381d;box-shadow:0 2px #84502a;border-radius:9px;padding:8px 10px;font-size:15px}
#town-pane .welcome b{color:white;background:var(--room);padding:3px 7px;border-radius:6px;font-size:13px}
#town-pane .welcome i{font:700 19px/1 var(--ui);margin-left:auto}
#town-pane .wardrobe button{display:flex;flex-direction:column;justify-content:flex-start;align-items:center;gap:0}
#town-pane .furnish small{margin-top:auto}
@media(max-width:695px){
 #town-pane .dollhouse{display:block;margin-top:10px}
 #town-pane .stack{width:100%;border:0}
 #town-pane .welcome{padding:8px}
 #town-pane .welcome span{font-size:13px}
 #town-pane .welcome div,#town-pane .welcome img{display:none}
 #town-pane .tabs .seg{gap:3px;flex-wrap:nowrap}
 #town-pane .tabs .seg button{padding-inline:4px;font-size:12px}
 #town-pane .tabs .tpill{font-size:12px;padding:6px}
 #town-pane .cutaway span{font-size:11px;padding:4px 6px}
}
@media(max-width:365px){#town-pane .tabs .seg button{font-size:11px;padding-inline:2px}#town-pane .tabs .tpill{font-size:11px;padding-inline:3px}}
`;
function cottage(env,put,button,action){
 const {root,t,ic,ctrl,petPic,hikerBody,skyState,rewards,quiet}=env;
 const dialog=root.closest('dialog');
 // Slots 0 and 1 are the original downstairs and garden save rows.
 const levels=[0,2,3],floorNames=t(['Lounge','Music study','Star loft'],['会客厅','琴书室','星光阁楼']);
 const first=Number(new URLSearchParams(location.search).get('floor'));
 let floor=first===2||first===3?first-1:0;
 const room=()=>tab===1?1:levels[floor];
 const pos=t([
  ['Kitchen','Nook','Lounge','Garden door','Leaf rug'],
  ['Back left','Back right','Front left','Front right','Centre'],
  ['Library','Music alcove','Reading nook','Piano side','Ink rug'],
  ['Moon rug','Window seat','Closet','Balcony','Star window']
 ],[
  ['厨房旁','窗座旁','休息角','花房旁','绿叶地毯'],['左后','右后','左前','右前','中间'],
  ['藏书区','音乐角','阅读角','琴凳旁','蓝地毯'],['月牙地毯','窗座旁','衣橱旁','露台','星窗下']
 ]);
 const names=t(['Decorate','Yard','Shelf','House'],['布置','小院','收藏','全屋']),tones=['#9c4536','#195d52','#434b7c'];
 // Availability mask: lounge 1, garden 2, study 4, loft 8.
 const cats={
  shelf:[t('Books','藏书架'),0,13],hearth:[t('Hearth','壁炉'),0,5],couch:[t('Sofa','沙发'),0,13],desk:[t('Desk','书桌'),0,13],
  flowers:[t('Roses','蔷薇花盆'),0,15],piano:[t('Piano','钢琴'),30,5],radio:[t('Phono','留声机'),15,13],tree:[t('Citrus','金橘树'),15,11],
  easel:[t('Easel','画架'),20,7],swing:[t('Swing','秋千'),25,2],tea:[t('Tea','茶桌'),0,3],basket:[t('Apples','苹果篮'),10,2],
  bed:[t('Bed','星月床'),0,8],scope:[t('Scope','望远镜'),0,12],vanity:[t('Vanity','梳妆台'),0,8],chair:[t('Chair','读书椅'),0,12]
 };
 const large=['shelf','hearth','swing','piano','radio','easel','bed','vanity'],fits=(id,n)=>!large.includes(id)||n<2;
 const defaultPlaces=[
  ['shelf','hearth','couch','flowers','tea'],[null,'flowers',null,null,'tea'],
  ['flowers','piano','chair','couch','desk'],['bed','vanity','flowers','chair','scope']
 ];
 const owned=(state,id,i=room())=>!cats[id][1]||state.bought.includes(id)||(i===2&&id==='piano');
 const inventory=i=>Object.keys(cats).filter(id=>cats[id][2]&(1<<i));
 function check(data){
  const valid=data&&typeof data==='object',h={display:Number.isInteger(data?.display)&&data.display>=0&&data.display<=8?data.display:null,bought:Object.keys(cats).filter(k=>cats[k][1]&&Array.isArray(data?.bought)&&data.bought.includes(k))};
  h.places=defaultPlaces.map((row,i)=>{
   const a=valid?data.places?.[i]:null;
   if(!Array.isArray(a)||a.length!==5)return row.slice();
   return a.map((id,k)=>inventory(i).includes(id)&&owned(h,id,i)&&fits(id,k)&&a.indexOf(id)===k?id:null)
  });return h
 }
 let ok=true;
 function read(){
  if(!ok&&tempHouse)return check(tempHouse);
  try{const stored=localStorage.getItem(homeKey);return check(stored?JSON.parse(stored):tempHouse)}
  catch{ok=false;return check(tempHouse)}
 }
 let house=read(),tab=levels[first-1]!==undefined?0:3,pick='',mode='',notice='',r=rewards();
 const total=()=>30+r.coins+5*(r.wins+r.stamps+r.cases);
 const spent=()=>house.bought.reduce((a,id)=>a+cats[id][1],0);
 const money=()=>Math.max(0,total()-spent());
 const cost=n=>t(n+' coins',n+' 金');
 function persist(){
  tempHouse=house;
  try{localStorage.setItem(homeKey,JSON.stringify(house));ok=true}catch{ok=false}
 }
 function reset(msg=''){pick='';mode='';notice=msg}
 function update(){
  r=rewards();
  const {phase,sky}=skyState(),yard=tab===1;
  const head=furnitureSheet(!yard&&tab!==2)+`<div class="tabs"><div class="seg">${[3,0,1,2].map(i=>button('tab.'+i,names[i],i===tab)).join('')}</div>
  ${button('budget',t('Budget ','布置金 ')+money(),null,'class="tpill"')}</div>`;
  const floors=tab!==0?'':`<div class="floors" role="group" aria-label="${t('Floors','楼层')}">${floorNames.map((name,i)=>button('floor.'+i,'<b>'+(1+i)+'F</b>'+name,floor===i,'style="--room:'+tones[i]+'"')).join('')}</div>`;
  const budget=`<details class="budget"><summary>${t('How to earn decorating coins','怎样赚布置金？')}</summary>
   <div>${t('Moving-in gift','入住礼物')} +30　${t('First correct answers','答题奖励')} +${r.coins}　${t('Levels','游戏过关')} +${r.wins*5}　${t('Tickets','车票')} +${r.stamps*5}　${t('Cases','破案')} +${r.cases*5}　${t('Spent','已购入')} −${spent()}<br>
   ${t('Earn 10 per new quiz or practice answer and 5 per new level, ticket or case. Decorating leaves passport and auto chess coins untouched.','每道闯关题或复习题首次答对得 10 金，每个新关卡、车票或案件得 5 金。购买家具只用布置金，不扣护照和自走棋金币。')}</div></details>`;
  const foot=budget+'<small>'+t('This browser only · Keep site data to preserve your room.','布置保存在当前浏览器里。清除网站数据会同时清除布置。')+'</small>';
  const warning=ok?'':storageWarning(t);
  const set=[
    [r.fruit,t('Orchard basket','果园小篮'),t('Defend the orchard','保卫果园'),'hut.7',g(0,0,1,art.basket)],
    [r.read,t('Pressed rose','压花书签'),t('Read by the library','去图书馆读书'),'minimap',g(0,0,1.4,flowerPot)],
    [r.coffee,t('Tea for two','午后茶桌'),t('Have a coffee','去喝杯咖啡'),'minimap',art.tea],
    [r.stamps===4,t('Train lantern','列车提灯'),r.stamps+' / 4 '+t('tickets','张车票'),'train',g(0,0,2,lamp)],
    [r.cases===6,t('Casebook','侦探手册'),r.cases+' / 6 '+t('cases','宗案件'),'detective',null,'book'],
    [r.island,t('Island card','灯塔明信片'),t('Travel by train','乘列车登岛'),r.stamps===4?'island':'train',art.easel],
    [r.buddy,t('Little friends','散步伙伴'),t('Pet auto chess','萌宠自走棋'),r.buddy?'adventure':'hut.6',null,'pet'],
    [r.star,t('Star fox','星尾狐'),t('Pet auto chess','萌宠自走棋'),r.star?'adventure':'hut.6',null,'star'],
    [r.coins>=30,t('Study lamp','自习灯'),Math.min(3,r.coins/10)+' / 3 '+t('correct','道题'),'minimap',g(0,0,2,lamp)]
   ];
  const show=set[house.display]?.[0]?house.display:-1;
  if(tab===2){
   const cards=set.map(([has,name,how,to,pic,symbol],i)=>`<button ${has?'data-town="display.'+i+'"':i===1||i===2?'data-town="earn.'+i+'"':'data-do="'+to+'"'} class="${has?'':'waiting'}">${pic?`<svg viewBox="-46 -76 92 84" aria-hidden="true">${pic}</svg>`:symbol==='pet'||symbol==='star'?petPic(symbol==='star'?3:0):ic(symbol)}<span>${name}<small>${has?(show===i?t('On the sill','窗台展示中'):t('Display','摆上窗台')):how}</small></span></button>`).join('');
   put(head+warning+`<div style="margin-top:15px"><b>${t('Town souvenirs','我的小镇纪念品')}　${set.filter(a=>a[0]).length} / ${set.length}</b></div><div class="display">${cards}</div><div class="trow">${ctrl("adventure",t("Town keepsakes","小镇纪念册"))}<small>${t("Choose a souvenir to display it on your windowsill.","选一件已收藏的纪念品，放在小屋窗台上。")}</small></div>${foot}`);return
  }
  // Coordinates are feet on the floor. The overview and the interactive targets share these anchors.
  const layouts=[
   [[59,179],[295,163],[61,240],[309,228],[130,236]],
   [[51,176],[389,188],[179,203],[313,221],[115,198]],
   [[151,196],[310,198],[82,217],[430,255],[401,189]]
  ];
  const W=yard?432:540,H=yard?214:324;
  const layout=yard?[[62,120],[369,120],[62,193],[369,193],[216,160]]:layouts[floor];
  const row=house.places[room()],from=row.indexOf(pick);
  const pal=r.pet===3&&r.star?3:r.buddy&&[1,2].includes(r.pet)?r.pet:0;
  const renderFloor=f=>{
   const furniture=house.places[yard?1:levels[f]],points=yard?layout:layouts[f];
   const [x,y]=yard?[157,183]:[[212,209],[238,204],[243,203]][f];
   const k=yard?1.68:1.49,dx=yard?118:30,dy=yard?-3:1;
   const hero=g(x-11*k,y-25*k,k,oval(11,25,9,2,'#49251955')+tile(6,20,6,6,'#a35833')+tile(12,20,6,6,'#a35833')+hikerBody());
   const friend=r.buddy||r.star?g(x+dx,y+dy,yard?1:.76,oval(0,0,15,4,'#3c140e55')+petPic(pal).replace('<svg ','<svg x="-18" y="-35" width="36" height="36" ')):'';
   let souvenir='';
   if(!yard&&show>=0){
    const pic=set[show][4]||(show===6||show===7?petPic(show===6?0:3).replace('<svg ','<svg x="-10" y="-20" width="20" height="20" '):volumes(-11,0,4));
    souvenir=g(...[[274,86],[380,109],[387,126]][f],[.33,.48,.34,.46,1,.31,1.25,1.25,.46][show],pic)
   }
   const piece=n=>{
    const id=furniture[n];if(!id)return '';
    const w=sprites[id][4];
    const light=id==='hearth'?'<ellipse class="t-flame" cy="-17" rx="25" ry="22" fill="url(#room-gold)"/>':'';
    return g(...points[n],1,oval(0,-1,w*.48,4,'#320f1554')+oval(0,-1,w*.35,3,'#2209144a')+art[id]+light)
   };
   return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    ${cabin(phase,sky,yard,f)}${souvenir}
    ${[0,1,2,3,4].sort((i,j)=>points[i][1]-points[j][1]).map(piece).join('')}
    ${f===floor?'<g shape-rendering="crispEdges">'+hero+friend+'</g>':''}</svg>`
  };

  if(tab===3){
   const order=[2,1,0],front=document.documentElement.dataset.cottage||'../park/lake-cottage.webp';
   const stack=order.map(i=>button('floor.'+i,renderFloor(i)+'<span><b>'+(i+1)+'F</b> '+floorNames[i]+'</span>',null,'class="cutaway"')).join('');
   const enter=order.map(i=>button('floor.'+i,'<b>'+(i+1)+'F</b> '+floorNames[i]+'<i aria-hidden="true">›</i>',null,'style="--room:'+tones[i]+'"')).join('');
   put(head+warning+`<div class="dollhouse${quiet?' quiet':''}">
    <div class="stack">${stack}</div><div class="welcome">
     <img alt="" width="262" height="255" src="${front}">
     <span>${t('Choose a floor to decorate','点任一层，进屋布置')}</span>
     <div>${enter}</div>
    </div></div>`+budget);
   return
  }
  const slots=layout.map(([x,y],i)=>{
   const id=row[i],can=mode==='move'&&i!==from&&fits(pick,i)&&(!id||from<0||fits(id,from)),label=pos[room()][i]+(id?' · '+cats[id][0]:'');
   const [w,h]=id?sprites[id].slice(4):[0,0];
   const width=yard?100:Math.max(61,w+4),height=yard?(i<2?98:62):Math.max(54,h+6);
   return button('space.'+i,can?'<i>+</i>':'',null,`class="placehere ${can?'swap':pick&&from===i?'chosen':id?'':'empty'}" ${!id&&!can?'disabled':''} aria-label="${label}" style="left:${100*x/W}%;top:${100*y/H}%;width:${100*width/W}%;height:${100*height/H}%"`)
  }).join('');
  const scene=`<div class="stage${yard?' yard':''}${quiet?' quiet':''}">${renderFloor(floor)}${slots}</div>`;
  const items=inventory(room()).map(id=>{
   const [name,price]=cats[id],inUse=row.includes(id),[,,,,w,h]=sprites[id];
   const caption=owned(house,id)?inUse?t('In place','已摆放'):t('Place','可摆放'):cost(price);
   return button('item.'+id,`<svg viewBox="${-w/2-3} ${-h-3} ${w+6} ${h+6}" aria-hidden="true">${art[id]}</svg>${name}<small${inUse?' data-set':''}>${caption}</small>`,pick===id,'class="furnish"')
  }).join('');
  let hint=notice||t(floor===1&&!yard?'A piano comes with this floor. Select furniture to move it.':'Select a piece to move it or put it away.',floor===1&&!yard?'二楼自带钢琴。点家具就能换位置或收起来。':'点家具就能换位置或收起来，每层的布置会单独保存。'),buttons='';
  if(pick){
   const [name,price]=cats[pick];
   if(mode==='buy'){
    const enough=money()>=price;
    hint=name+(pick==='piano'?t(' for 1F · ','（一楼用） · '):' · ')+(enough?t('Balance after purchase ','买完还剩 ')+cost(money()-price):t('Still need ','还差 ')+cost(price-money()));
    buttons=enough?button('buy',t('Buy for ','花 ')+cost(price)+t('',' 购入'),null,'class="do-it"'):button('budget',t('Earn coins','怎样赚？'))
   }else{
    hint=name+' · '+(from>=0?t('Select + to swap.','点 ＋ 换位置。'):t('Select + to place. Replaced items are kept.','点 ＋ 摆放，原物件会收好。'));
    if(from>=0)buttons=button('store',t('Put away','收起'))
   }
   buttons+=button('cancel',t('Cancel','取消'))
  }
  put(head+warning+floors+scene+`<div class="h-hint trow"><small aria-live="polite">${hint}</small><div class="trow">${buttons}</div></div><div class="wardrobe">${items}</div>${foot}`)
 }
 action((k,v)=>{
  if(k==='floor'){floor=+v;tab=0;reset();dialog.scrollTop=0}
  if(k==='tab'){tab=+v;reset();dialog.scrollTop=0}
  if(k==='budget'){
   const el=root.querySelector('details');el.open=true;dialog.scrollTop=dialog.scrollHeight;return
  }
  if(k==='display'){
   house=read();house.display=+v;persist();tab=0;floor=0;dialog.scrollTop=0;reset(t('Now on your windowsill.','已经摆上窗台了。'))
  }
  if(k==='earn'){
   const chair=v==='1'?'readingBench':'left';
   return env.walkTown(env.townDestinations()[0].find(d=>d.chair===chair))
  }
  if(k==='cancel')reset();
  if(k==='item'){
   if(v===pick)reset();
   else {pick=v;mode=owned(house,v)?'move':'buy';notice=''}
  }
  if(k==='buy'&&mode==='buy'){
   r=rewards();house=read();
   if(!owned(house,pick)){
    if(money()<cats[pick][1]){update();return}
    house.bought.push(pick);persist()
   }
   mode='move'
  }
  if(k==='space'||k==='store'){
   house=read();
   const row=house.places[room()],from=row.indexOf(pick);
   if(k==='store'&&from>=0){row[from]=null;persist();reset(t('Stored. Place it again for free.','已收好，随时可以免费摆回来。'))}
   if(k==='space'){
    const n=+v,id=row[n];
    if(pick&&mode==='move'&&from!==n&&owned(house,pick)&&fits(pick,n)&&(!id||from<0||fits(id,from))){
     if(from>=0)row[from]=id;
     row[n]=pick;persist();reset(t('Placed · ','已摆好 · ')+cats[pick][0])
    }else if(id===pick)reset();
    else if(id){pick=id;mode='move';notice=''}
   }
  }
  update()
 });
 function sync(e){
  if(e.key!==homeKey&&e.key!==null)return;
  tempHouse=null;house=read();reset();update()
 }
 window.addEventListener('storage',sync);update();
 return ()=>window.removeEventListener('storage',sync)
}
