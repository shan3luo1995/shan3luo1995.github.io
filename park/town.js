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

// Small, reusable drawings in a shared 432 x 214 coordinate system.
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
const cushion=(x,y,c)=>tile(x,y,20,18,c,5)+box(x+4,y+3,12,2,'#fff0a1')+box(x+8,y+8,4,3,'#77312b');
const art={
 shelf:wood(-41,-82,82,82)+wood(-45,-87,90,8)+times(4,i=>{
  const y=-77+i*19;
  return tile(-36,y,72,18,'#532526')+volumes(-32,y+16,11)+box(-36,y+18,72,1,'#ffbf73')
 })+g(-23,-86,.64,flowerPot),
 hearth:tile(-39,-61,78,60,'#ba6342',2)+times(6,i=>times(4,j=>box(-36+18*j,-57+i*9,16,7,(i+j)%3?'#d88352':'#f2aa61')))+tile(-26,-44,52,43,'#58262b',10)+tile(-21,-39,42,37,'#2c1a23',8)+wood(-44,-68,88,10)+wood(-45,-8,90,9)+
  '<g class="t-flame">'+oval(0,-16,17,6,'#ee3e19')+path('#ff7324','M-14-14l2-13 6 4 3-13 5 7 4 11 5-9 4 9-4 7h-22Z')+path('#ffde4c','M-6-19l6-9 9 14-5 4h-8Z')+oval(0,-15,4,5,'#ffffac')+'</g>'+wood(-18,-12,36,6)+g(26,-68,.8,flowerPot)+g(-21,-69,.8,lamp),
 couch:wood(-35,-12,8,13)+wood(27,-12,8,13)+tile(-39,-50,78,42,'#348578',10)+tile(-35,-46,34,25,'#59aa87',8)+tile(1,-46,34,25,'#59aa87',8)+tile(-37,-26,74,21,'#287065',5)+box(-32,-24,64,7,'#88c69c',3)+cushion(-31,-37,'#f2b33b')+cushion(11,-37,'#f07751')+tile(-45,-31,13,25,'#499780',4)+tile(32,-31,13,25,'#499780',4),
 desk:wood(-34,-26,9,27)+wood(25,-26,9,27)+wood(-32,-29,64,16)+wood(-41,-34,82,11)+tile(8,-23,24,10,'#b16430')+box(18,-19,6,2,'#ffd989')+g(-26,-34,1,lamp)+tile(-9,-39,31,8,'#82392c')+box(-7,-40,12,6,'#fff5ba')+box(7,-40,12,6,'#fffad3')+box(-4,-38,6,1,'#c88753')+box(9,-38,7,1,'#c88753')+tile(-11,-19,22,19,'#814d26',2)+tile(-13,-22,26,9,'#b54e3c',3),
 flowers:g(-6,-2,1.55,flowerPot)+g(17,0,.8,flowerPot),
 piano:tile(-40,-68,80,65,'#69332b',6)+tile(-42,-67,84,8,'#c26832')+tile(-35,-55,70,26,'#86432b')+tile(-14,-51,28,17,'#ffda91')+box(-1,-49,2,14,'#905444')+times(3,i=>box(-10,-47+i*4,8,1,'#83412d')+box(2,-47+i*4,8,1,'#83412d'))+tile(-42,-35,84,16,'#482323')+times(16,i=>box(-39+5*i,-33,4,11,'#fff2d0')+([2,6].includes(i%7)?'':box(-37+5*i,-33,4,6,'#231a28')))+tile(-40,-24,8,24,'#784635')+tile(32,-24,8,24,'#784635')+tile(-20,-14,6,16,'#83442b')+tile(14,-14,6,16,'#83442b')+tile(-23,-18,46,10,'#9f3735',4),
 radio:wood(-30,-31,60,31)+tile(-25,-24,50,16,'#87402a',2)+box(-5,-18,10,3,'#f7cb55')+oval(0,-35,22,5,'#231626')+oval(0,-35,8,3,'#e8583a')+path('#602b14','M17-36V-55L-9-74v33l20-10v15Z')+path('#e99718','M15-38V-54L-9-70v27l22-10v15Z')+oval(-11,-57,12,19,'#70321e')+oval(-11,-57,9,16,'#faba43')+oval(-10,-56,5,8,'#9f4523'),
 tree:g(0,-1,1.5,vase())+box(-3,-53,6,31,'#643a20')+foliage(-4,-42)+foliage(11,-36)+foliage(-9,-28)+blossom(-14,-34,'#fff4cd')+blossom(9,-46,'#ff9388'),
 easel:wood(-4,-72,8,66)+g(-17,0,1,'<g transform="rotate(14)">'+wood(-3,-45,7,46)+'</g>')+g(17,0,1,'<g transform="rotate(-14)">'+wood(-3,-45,7,46)+'</g>')+tile(-29,-63,58,46,'#ffe2a5')+box(-25,-59,50,38,'#88cce8')+oval(11,-51,5,5,'#fff698')+path('#44745e','M-25-31l14-20 16 18 7-6 13 8v10h-50Z')+path('#a5bf45','M-25-31l25 6 25-5v9h-50Z')+wood(-33,-19,66,8),
 swing:wood(-37,-80,7,80)+wood(30,-80,7,80)+wood(-41,-82,82,8)+box(-21,-75,3,59,'#603016')+box(18,-75,3,59,'#603016')+wood(-25,-20,50,9)+times(4,i=>g(-33+22*i,-76,.78,foliage(0,0)+blossom(3,-5,i%2?'#fff1da':'#ff7c80'))),
 tea:wood(-25,-20,7,21)+wood(18,-20,7,21)+tile(-32,-31,64,16,'#b3693c',5)+tile(-34,-36,68,14,'#ffda83',7)+tile(6,-40,12,10,'#fff3cd',4)+tile(-18,-46,18,16,'#fef2b6',5)+box(-14,-49,11,4,'#883425')+box(-23,-42,6,4,'#fff4cb')+times(2,i=>g(i?35:-35,0,.84,wood(-9,-14,18,14)+tile(-13,-21,26,9,'#518151',4))),
 basket:wood(-25,-26,50,26)+times(3,i=>box(-23,-19+i*6,46,2,'#804122'))+times(8,i=>g(-19+(i%4)*12,i<4?-33:-26,.97,oval(0,0,7,7,'#692223')+oval(0,0,6,6,i%3?'#ee4324':'#efa124')+box(-2,-4,4,2,'#ffedac')+box(1,-8,5,3,'#44733c')))
};
function skyWindow(phase,sky,w,h){
 const dark=phase==='night',c={day:'#86d5f0',dawn:'#ffd3a5',night:'#243c6b',dusk:'#ee9974'}[phase];
 return box(0,0,w,h,c)+oval(w*.65,h*.36,h*.14,h*.14,dark?'#fff2c8':'#fff8ad')+
  (dark?oval(w*.65+4,h*.36-4,h*.12,h*.12,c)+times(16,i=>box(5+(i*23)%(w-10),3+(i*31)%(h*.55),1.7,1.7,'#fff4d8')):times(3,i=>oval(w*(i*.3+.14),h*(.23+i*.08),w*.1,h*.055,'#fff6e2')))+
  path(dark?'#30445c':'#779b91',`M0 ${h*.6}l${w*.32} -${h*.18} ${w*.42} ${h*.23} ${w*.26} -${h*.17}V${h}H0Z`)+
  times(9,i=>g((i+.6)*w/9,h*.89,h/92*(1+i%3/5),path(dark?'#1a3b3c':'#337364','M-8 0l5-9h-4l5-9h-3l5-10 5 10H2l5 9H3l5 9Z')))+
  box(0,h*.86,w,h*.14,dark?'#27616b':'#57a8bb')+
  (sky==='clear'?'':times(30,i=>g(3+(i*27)%(w-7),5+(i*17)%(h-10),1,sky==='snow'?oval(0,0,1.8,1.8,'#fff'):path('#daefff','M0 0l-2 5h1l2-5Z'))))
}
function cabin(phase,sky,outdoor){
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
 const window=g(165,19,1,wood(-6,-5,114,78)+tile(-2,-2,106,72,'#fff6b2')+skyWindow(phase,sky,102,68)+wood(48,-3,6,74)+wood(-3,26,108,5)+wood(-12,67,125,8));
 const curtain=path('#6f2c2b','M-4-3h41Q22 34 7 42l10 29H-7Z')+path('#b5403c','M-2-1h35Q22 27 4 41l10 28H-5Z')+path('#f48054','M5 0h9L2 41l6 28H1L0 41Z')+box(-6,39,16,5,'#ffbc46');
 return box(0,0,432,214,'#edbf7e')+times(28,i=>box(i*16,0,3,110,'#e6ae63')+times(4,j=>path('#ffda8e',`M${i*16+10} ${13+j*26}l3 4-3 4-3-4Z`)))+
  box(0,75,432,35,'#864625')+times(22,i=>box(i*20,76,17,34,'#af6233'))+wood(-2,73,436,7)+wood(-2,105,436,7)+
  times(6,i=>box(0,112+i*18,432,18,'#8f472c')+times(6,j=>{
   let x=(j-1)*105+(i%2)*46,y=112+i*18;
   return box(x,y,103,16,['#db914e','#d3864c','#e6a45e'][(j+i)%3])+box(x+2,y,101,2,'#f4bb70')+box(x+11,y+8,26,2,'#a8643544')+box(x+72,y+5,25,1,'#a8643566')
  }))+wood(-2,-2,436,14)+times(4,i=>wood([0,122,298,421][i],3,12,109))+
  window+g(165,19,1,curtain)+g(267,19,1,'<g transform="scale(-1 1)">'+curtain+'</g>')+wood(145,11,142,8)+
  g(173,87,.78,flowerPot)+g(253,87,.58,flowerPot)+
  times(2,i=>g(i?297:135,13,1,box(-1,0,3,22,'#4e3023')+oval(0,26,22,21,'#fff29757')+tile(-7,17,15,20,'#ffcb55',3)+box(-3,21,7,12,'#fff6a2')+box(-10,16,21,4,'#603024')+box(-8,34,17,4,'#603024')))+
  times(2,i=>g(i?403:26,9,1,box(-1,0,3,22,'#734221')+g(0,31,.7,flowerPot)))+
  oval(216,164,109,39,'#713036')+oval(216,162,107,38,'#bd493b')+oval(216,162,99,34,'#ffc763')+oval(216,162,95,32,'#973833')+oval(216,162,83,26,'#d36344')+
  times(24,i=>g(216+Math.sin(i*.2618)*89,162+Math.cos(i*.2618)*29,1,path('#ffe594','M-4 0l4-2 4 2-4 2Z')))+box(0,0,432,214,night?'#30113447':dusk?'#8e26291a':'none')
}

const roomCSS=`
#town-pane .stage{position:relative;margin:10px 0;isolation:isolate;overflow:hidden;border-radius:12px;background:#582f19;border:3px solid #64351e;aspect-ratio:2.02}
#town-pane .stage>svg{height:100%;width:100%;display:block}
#town-pane button.placehere{position:absolute;border:2px dashed transparent;background:none;border-radius:9px;padding:0;transform:translate(-50%,-92%);display:flex;justify-content:center;align-items:center;font-size:18px;color:#fff;text-shadow:0 1px 4px #222}
#town-pane .placehere i{background:#155b4d;border-radius:50%;width:25px;line-height:25px;font-style:normal}
#town-pane .placehere.empty{pointer-events:none}
#town-pane .stage button.placehere:is(:hover,:focus-visible){border-color:#fff3c0;background:#ffe9a532}
#town-pane .stage button.swap{border-color:#fff8da;box-shadow:0 0 0 2px #174d44;background:#ffffcd38}
#town-pane .stage button.chosen{border:2px solid #fff9b1;background:#ffee4633;box-shadow:0 0 0 2px #c8762a}
#town-pane .t-flame{animation:firelit .9s steps(3) infinite alternate;transform-origin:center bottom;transform-box:fill-box}
@keyframes firelit{to{transform:scale(.93,.74)}}
#town-pane .stage.quiet .t-flame,body.away #town-pane .t-flame{animation:none}
#town-pane .wardrobe{display:grid;grid-template-columns:repeat(auto-fit,minmax(65px,1fr));gap:6px}
#town-pane button.furnish{display:block;white-space:normal;min-width:0;font-size:13px;line-height:1.3;padding:4px 2px 6px;overflow-wrap:anywhere}
#town-pane .furnish svg{display:block;height:43px;width:100%;margin:0 auto 4px}
#town-pane .furnish small{white-space:normal;display:block;font-size:12px;font-weight:500;color:inherit}
#town-pane .furnish[aria-pressed=true]{background:#d6eee0;color:#104837;outline:1px solid #174835}
#town-pane .h-hint{min-height:37px;margin:0 0 9px;justify-content:space-between}
#town-pane .h-hint button{font-size:13px;padding:6px 9px}
#town-pane .display{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}
#town-pane .display button{border:2px solid #deb679;text-align:left;padding:12px;display:flex;align-items:center;gap:9px;background:#fff3ce}
#town-pane .display button.waiting{background:#f7f2df;border-color:#dfd4b9}
#town-pane .display .waiting svg{filter:grayscale(.85);opacity:.58}
#town-pane .display small{display:block;margin-top:4px}
#town-pane .display svg{width:38px;min-width:32px;height:38px;flex-shrink:0;color:#b05523}
#town-pane .budget{margin:12px 0;background:#fff0cc;padding:10px 14px;border-radius:10px}
#town-pane .budget summary{cursor:pointer;font-weight:bold}
#town-pane .budget div{margin-top:7px;border-top:1px solid #d4ae6c;padding-top:7px;line-height:1.8}
#town-pane .tabs{display:flex;justify-content:space-between;align-items:center;gap:5px}
@media(max-width:630px){
 #town-pane .wardrobe{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}
 #town-pane .furnish svg{height:32px}
 #town-pane .furnish small{font-size:10px}
 #town-pane button.furnish{font-size:12px}
 #town-pane .display{grid-template-columns:repeat(2,1fr);gap:6px}
 #town-pane .display button{padding:8px;font-size:13px;gap:6px;white-space:normal;overflow-wrap:anywhere}
 #town-pane .display svg{width:30px}
 #town-pane .tabs .seg{width:auto;flex:1}
 #town-pane .tabs button{font-size:13px;padding:7px}
 #town-pane .tpill{font-size:12px;padding:6px}
}
@media(max-width:356px){#town-pane .wardrobe{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(min-width:750px) and (max-height:800px){dialog.home{width:min(740px,94vw)}#town-pane .stage{max-width:71dvh;margin-inline:auto}#town-pane .tpad{padding-block:10px}}
`;
function cottage(env,put,button,action){
 const {root,t,ic,ctrl,petPic,hikerBody,skyState,rewards,quiet}=env;
 const dialog=root.closest('dialog');
 const layout=[[62,120],[369,120],[62,193],[369,193],[216,160]];
 const pos=t(['Back left','Back right','Front left','Front right','Centre'],['左后','右后','左前','右前','中间']);
 const names=t(['Room','Yard','Collection'],['屋里','小院','收藏']);
 const cats={
  shelf:[t('Books','藏书架'),0,1],hearth:[t('Hearth','壁炉'),0,1],couch:[t('Sofa','沙发'),0,1],desk:[t('Desk','书桌'),0,1],
  flowers:[t('Roses','蔷薇花盆'),0,3],piano:[t('Piano','钢琴'),30,1],radio:[t('Gramophone','留声机'),15,1],tree:[t('Citrus','金橘树'),15,3],
  easel:[t('Easel','画架'),20,3],swing:[t('Swing','秋千'),25,2],tea:[t('Tea','茶桌'),0,2],basket:[t('Apples','苹果篮'),10,2]
 };
 const large=['shelf','hearth','swing','piano','radio','easel'],fits=(id,n)=>!large.includes(id)||n<2;
 const defaultPlaces=[['shelf','hearth','couch','flowers','desk'],[null,'flowers',null,null,'tea']];
 const owned=(state,id)=>!cats[id][1]||state.bought.includes(id);
 const inventory=i=>Object.keys(cats).filter(id=>cats[id][2]&(1<<i));
 function check(data){
  const valid=data&&typeof data==='object',h={display:Number.isInteger(data?.display)&&data.display>=0&&data.display<=8?data.display:null,bought:Object.keys(cats).filter(k=>cats[k][1]&&Array.isArray(data?.bought)&&data.bought.includes(k))};
  h.places=defaultPlaces.map((row,i)=>{
   const a=valid?data.places?.[i]:null;
   if(!Array.isArray(a)||a.length!==5)return row.slice();
   return a.map((id,k)=>inventory(i).includes(id)&&owned(h,id)&&fits(id,k)&&a.indexOf(id)===k?id:null)
  });return h
 }
 let ok=true;
 function read(){
  if(!ok&&tempHouse)return check(tempHouse);
  try{const stored=localStorage.getItem(homeKey);return check(stored?JSON.parse(stored):tempHouse)}
  catch{ok=false;return check(tempHouse)}
 }
 let house=read(),tab=0,pick='',mode='',notice='',r=rewards();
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
  const head=`<div class="tabs"><div class="seg">${names.map((n,i)=>button('tab.'+i,n,i===tab)).join('')}</div>
  ${button('budget',t('Budget ','布置金 ')+money(),null,'class="tpill"')}</div>`;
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
  const row=house.places[tab],from=row.indexOf(pick);
  let souvenir='';
  if(!yard&&show>=0){
   const pic=set[show][4]||(show===6||show===7?petPic(show===6?0:3).replace('<svg ','<svg x="-10" y="-20" width="20" height="20" '):volumes(-11,0,4));
   souvenir=g(216,86,[.33,.48,.34,.46,1,.31,1.25,1.25,.46][show],pic)
  }
  const hero=g(140,138,1.72,oval(11,25,9,2,'#49251955')+tile(6,20,6,6,'#a35833')+tile(12,20,6,6,'#a35833')+hikerBody());
  const pal=r.pet===3&&r.star?3:r.buddy&&[1,2].includes(r.pet)?r.pet:0;
  const nest=oval(275,179,25,8,'#6f3620')+oval(275,177,23,7,'#f1b866')+oval(275,177,18,5,'#b05635')+
   (r.buddy||r.star?petPic(pal).replace('<svg ','<svg x="257" y="144" width="36" height="36" '):g(275,170,.72,cushion(-10,-9,'#da7939')));
  const piece=n=>row[n]?g(...layout[n],1,oval(0,0,46,6,'#48182349')+art[row[n]]):'';
  const slots=layout.map(([x,y],i)=>{
   const id=row[i],can=mode==='move'&&i!==from&&fits(pick,i)&&(!id||from<0||fits(id,from)),label=pos[i]+(id?' · '+cats[id][0]:'');
   const height=i<2?92:63;
   return button('space.'+i,can?'<i>+</i>':'',null,`class="placehere ${can?'swap':pick&&from===i?'chosen':id?'':'empty'}" ${!id&&!can?'disabled':''} aria-label="${label}" style="left:${x/4.32}%;top:${y/2.14}%;width:23.5%;height:${height/2.14}%"`)
  }).join('');
  const scene=`<div class="stage${quiet?' quiet':''}"><svg viewBox="0 0 432 214" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges">${cabin(phase,sky,yard)}${souvenir}${piece(0)+piece(1)+piece(4)+piece(2)+piece(3)+hero+nest}</svg>${slots}</div>`;
  const items=inventory(tab).map(id=>{
   const [name,price]=cats[id],tiny=['tree','flowers','basket','tea','couch'].includes(id);
   const caption=owned(house,id)?row.includes(id)?t('In place','已摆放'):t('Place','可摆放'):cost(price);
   return button('item.'+id,`<svg viewBox="-50 ${tiny?-67:-112} 100 ${tiny?72:117}" aria-hidden="true" shape-rendering="crispEdges">${art[id]}</svg>${name}<small>${caption}</small>`,pick===id,'class="furnish"')
  }).join('');
  let hint=notice||t('Choose furniture to place or move it.','选家具布置，也可以直接点场景里的物件。'),buttons='';
  if(pick){
   const [name,price]=cats[pick];
   if(mode==='buy'){
    const enough=money()>=price;
    hint=name+' · '+(enough?t('Balance after purchase ','买完还剩 ')+cost(money()-price):t('Still need ','还差 ')+cost(price-money()));
    buttons=enough?button('buy',t('Buy for ','花 ')+cost(price)+t('',' 购入'),null,'class="do-it"'):button('budget',t('Earn coins','怎样赚？'))
   }else{
    hint=name+' · '+(from>=0?t('Select + to swap.','点 ＋ 换位置。'):t('Select + to place. Replaced items are kept.','点 ＋ 摆放，原物件会收好。'));
    if(from>=0)buttons=button('store',t('Put away','收起'))
   }
   buttons+=button('cancel',t('Cancel','取消'))
  }
  put(head+warning+scene+`<div class="h-hint trow"><small aria-live="polite">${hint}</small><div class="trow">${buttons}</div></div><div class="wardrobe">${items}</div>${foot}`)
 }
 action((k,v)=>{
  if(k==='tab'){tab=+v;reset();dialog.scrollTop=0}
  if(k==='budget'){
   const el=root.querySelector('details');el.open=true;dialog.scrollTop=dialog.scrollHeight;return
  }
  if(k==='display'){
   house=read();house.display=+v;persist();tab=0;dialog.scrollTop=0;reset(t('Now on your windowsill.','已经摆上窗台了。'))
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
   const row=house.places[tab],from=row.indexOf(pick);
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
