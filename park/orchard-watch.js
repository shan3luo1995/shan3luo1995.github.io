// Fruit defenders. Each step is a tenth of a second. No timer between waves.
const places=[[111,96],[213,96],[315,96],[111,188],[213,188],[315,188]];
const kinds=[
 {cost:4,range:87,power:8,wait:4,ink:'#e84638'},
 {cost:5,range:84,power:14,wait:10,ink:'#ff9718'},
 {cost:4,range:98,power:7,wait:7,ink:'#8759d2'}
];
const path='M-16 50H333a46 46 0 0 1 0 92H87a46 46 0 0 0 0 92H388';
const waves=[3,3,4,4,5];
const radius=plant=>kinds[plant.k].range+5*(plant.rank-1);
const d2=(x,y,b)=>(x-b.x)**2+(y-b.y)**2;
const price=p=>p.rank===1?3:5;
function invasion(level,wave){
 const final=wave===waves[level];
 const count=5+level+wave;
 const start=38+level*7+(wave-1)*(22+level*5);
 return Array.from({length:count},(_,j)=>{
  const boss=final&&j===count-1;
  const bee=!boss&&(level+wave>1)&&(j%3===1||wave%3===0&&j%3===2);
  const tough=!bee&&!boss&&level+wave>3&&j%4===0;
  const max=Math.round(start*(boss?3.7:bee ? .65 : tough?1.75:1));
  return {j,boss,bee,tough,max,hp:max,slow:0,pace:(4.7+level*.22)*(bee?1.6:boss ? .79 : tough ? .87 : 1),
   progress:-j*(level>2?7:9),x:0,y:0}
 })
}
function advance(state,route,shot){
 const {plants,bugs}=state;
 for(const b of bugs){
  if(b.progress<0){b.progress++;if(b.progress<0)continue}
  if(!state.frost)b.progress+=b.pace*(b.slow ? .54 : 1);
  if(b.slow)b.slow--;
  const point=route[Math.min(route.length-1,Math.floor(b.progress))];b.x=point.x;b.y=point.y;
  if(b.progress>=route.length-1){
   state.life=Math.max(0,state.life-(b.boss?3:1));b.hp=0
  }
 }
 if(state.frost)state.frost--;
 plants.forEach((p,i)=>{
  if(!p)return;
  if(p.wait>0&&--p.wait>0)return;
  const [x,y]=places[i],kind=kinds[p.k],power=Math.round(kind.power*[1,1.78,2.83][p.rank-1]);
  let target;
  for(const b of bugs)if(b.hp&&b.progress>=0&&(!target||b.progress>target.progress)&&d2(x,y,b)<=radius(p)**2)target=b;
  if(!target)return;
  p.wait=kind.wait;
  shot(i,p.k,target);
  for(const b of bugs)if(b.hp&&b.progress>=0&&(b===target||p.k===1&&d2(target.x,target.y,b)<=58**2)){
   if(p.k===2)b.slow=18+3*p.rank;
   b.hp=Math.max(0,b.hp-power);
   if(!b.hp){if(++state.caught%2===0)state.coins++}
  }
 });
 state.bugs=bugs.filter(b=>b.hp>0)
}
const css=`<style>
#cabinplay .game7:has(.ow-field){background:#afd778;isolation:isolate}
.ow-field{width:100%;display:block}
#cabinplay .game7 .ow-pad{position:absolute;width:11.4%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#fbeba5;box-shadow:inset 0 -3px #e3af5d,0 3px #5a661f60;border:2px dashed #886037;display:grid;place-items:center;padding:0;color:#80542c;font-size:21px}
#cabinplay .game7 .ow-pad.filled{border-style:solid;background:#fff7ca}
#cabinplay .game7 .ow-pad b{font-size:10px;position:absolute;bottom:-5px;line-height:14px;min-width:17px;color:#ffdf64;letter-spacing:1px;background:#63412c;border-radius:12px;padding:0 4px}
#cabinplay .game7 .ow-pad:focus-visible,#cabinplay .game7 .ow-pad:hover{border-color:#176548;background:#e7ffd6}
#cabinplay .ow-picks,#cabinplay .ow-bar{width:100%;display:flex;gap:6px}
#cabinplay .ow-picks button,#cabinplay .ow-bar button{padding:4px;flex:1;min-width:0;font-size:13px}
#cabinplay .ow-picks button{display:grid;grid-template-columns:auto auto;place-items:center;justify-content:center;gap:1px 5px;line-height:1.3}
#cabinplay .ow-picks small{font-size:12px;grid-column:1/-1}
#cabinplay .ow-bar button:first-child{flex:2}
#cabinplay .ow-bar button:nth-child(2):not(:disabled){color:#114e86;background:#c1efff;border-color:#4b8992;box-shadow:0 2px #4b8992}
#cabinplay .ow-bar button:disabled{opacity:.5}
.ow-field .frozen{filter:brightness(1.15) hue-rotate(148deg)}
@media(max-width:430px){#cabinplay .ow-picks button,#cabinplay .ow-bar button{font-size:12px;padding:4px 0}#cabinplay .ow-picks small{font-size:11px}#cabinplay .ow-picks button{gap:1px 3px}}
@media(prefers-reduced-motion:no-preference){
 .ow-bug{transition:transform .1s linear}
 .ow-zap{animation:ow-fade .18s ease-out forwards}
 @keyframes ow-fade{to{opacity:0}}
}
</style>`;
const garden=`<svg viewBox="0 0 420 277" class="ow-field" aria-hidden="true">
<defs>
 <linearGradient id="ow-green" x2=".1" y2="1"><stop stop-color="#78bd6b"/><stop offset=".5" stop-color="#cde67f"/><stop offset="1" stop-color="#96ce65"/></linearGradient>
 <pattern id="ow-grass" width="53" height="43" patternUnits="userSpaceOnUse">
 <path d="M5 28l4 3 3-6m23-9 3 4 3-7" fill="none" stroke="#47944a" stroke-width="2" opacity=".46"/>
 <circle cx="20" cy="12" r="2.8" fill="#e0f6ab"/><path fill="#f7e285" d="M42 38l2-3 3 3-2 2z"/></pattern>
 <g id="ow-tree" stroke="#356338" stroke-width="2"><path fill="#357840" d="M-25 4Q-32-12-14-14Q-6-31 9-20Q26-22 25-6Q37 13 15 14Q-7 24-25 4Z"/>
 <path fill="#73b63e" d="M-24 1Q-30-16-13-16Q0-34 13-18Q28-18 26-2Q14 12 3 3Q-11 12-24 1Z"/>
 <path stroke="#b5e263" fill="none" stroke-linecap="round" stroke-width="5" d="M-18-9l7-3M-4-16l6-2M13-10l5 1"/>
 <path stroke="#983522" fill="#ff6341" d="M-14-1a4 4 0 1 0 8 1 4 4 0 1 0-8-1M3-12a4 4 0 1 0 8 1 4 4 0 1 0-8-1M13 3a4 4 0 1 0 8 1 4 4 0 1 0-8-1"/></g>
 <g id="ow-flower"><path fill="#fffceb" d="M0-3C-10-10-9 2-4 1C-9 8 1 10 1 5C7 11 11 1 5 1C10-6 3-9 0-3"/><circle r="2.9" fill="#e18b31"/></g>
 <path id="ow-road" d="${path}" fill="none"/>
 <g id="ow-moth" stroke="#57352d" stroke-width="1.6">
 <path d="M1-5Q-12-22-13-9Q-12-2-2-1Q14-4 6-13Q3-15 1-5" fill="#ecfaff"/>
 <ellipse cy="2" rx="12" ry="9" fill="#ffcb49"/><path d="M-3-6Q-8 3-2 10M-8-4Q-12 2-8 7" fill="none" stroke-width="3.2"/>
 <circle cx="6" r="1.4" fill="#572419"/><path d="M6 5h4" stroke="#ee573a" stroke-linecap="round"/></g>
 <g id="ow-crawler" stroke="#592f38" stroke-width="1.6" stroke-linecap="round">
 <path fill="#ffe1a1" d="M-13 6Q2 4 3-2Q13-9 14 1Q15 11 1 10H-11Z"/>
 <path d="M8-3L6-9M11-2L14-7"/><circle cx="10" r="1.1" fill="#4c2824"/>
 <circle cx="-3" cy="-1" r="10" fill="currentColor"/><path d="M-8 1Q-10-8-2-7Q5-6 2 0Q0 4-3 1" stroke="#ffe0af" stroke-width="2.4" fill="none"/></g>
</defs>
<rect width="420" height="277" fill="url(#ow-green)"/><rect width="420" height="277" fill="url(#ow-grass)"/>
<path d="M0 16H420M-5 265H420" stroke="#986139" stroke-width="9"/><path d="M0 13H420M-5 262H420" stroke="#f9c16d" stroke-width="4"/>
${[8,69,143,208,275,343,410].map(x=>`<path d="M${x} 0v24m0 235v18" stroke="#935332" stroke-width="8"/>`).join('')}
${[[10,6],[51,-3],[258,-5],[385,12],[420,34],[9,112],[23,146],[19,241],[64,268],[110,278],[266,281],[319,283],[419,176],[396,276]].map(([x,y])=>`<use href="#ow-tree" x="${x}" y="${y}"/>`).join('')}
${[[46,84],[66,95],[63,79],[82,18],[232,22],[367,162],[381,177],[369,185],[144,255],[158,267],[196,15],[155,122],[269,206],[262,166],[357,204],[40,20],[21,37]].map(([x,y])=>`<use href="#ow-flower" x="${x}" y="${y}"/>`).join('')}
<g fill="none" stroke-linecap="round"><use href="#ow-road" stroke="#628041" stroke-width="39"/><use href="#ow-road" stroke="#c58751" stroke-width="35"/><use href="#ow-road" stroke="#f8d58c" stroke-width="31"/><use href="#ow-road" stroke="#ffe9b6" stroke-width="27" stroke-dasharray="12 4 9 4" opacity=".69"/></g>
<g transform="translate(384 232)" stroke="#733c21" stroke-width="3" fill="none"><ellipse cy="8" rx="26" ry="12" fill="#61402a" stroke="none" opacity=".3"/><path d="M-16-2C-16-37 16-37 16-2" stroke-width="5"/>
<circle cx="0" cy="-8" r="9" fill="#fb6f38"/><circle cx="-11" cy="-4" r="9" fill="#ed453e"/><circle cx="11" cy="-3" r="9" fill="#f79a27"/>
<path fill="#dd8033" d="M-20-1L-16 17H16L20-1Z"/><path d="M-17 6H17M-8 3V15M1 4V15M10 3V15" stroke="#ffca65"/><rect x="-22" y="-4" width="44" height="6" rx="2" fill="#ffa33c"/></g>
<circle id="ow-range" r="0" fill="#fffdeb" fill-opacity=".26" stroke="#246449" stroke-width="1.8" stroke-dasharray="4 4"/>
<g id="ow-actors"></g><g id="ow-rays"></g>
</svg>`;

export function mount({level,t,root,act,board,quiet,delay,hint,score,goalNote,finishGame,result,fruit}){
 const $=q=>root.querySelector(q),titles=t(['Apple','Orange','Grape'],['苹果','橙子','葡萄']),labels=t(['Rapid','Splash','Slow'],['速射','群攻','减速']);
 const total=waves[level],state={plants:places.map(()=>null),life:5,coins:9,frost:0,caught:0,bugs:[]};
 const pads=places.map(([x,y],i)=>`<button type="button" class="ow-pad" style="left:${x/4.2}%;top:${y/2.77}%" data-act="pad:${i}">+</button>`).join('');
 const picks=kinds.map(({cost},k)=>act('pick:'+k,fruit(k)+titles[k]+'<small>'+labels[k]+' · '+cost+'</small>')).join('');
 const remove=t('Sell','回收'),frost=t('Frost','冰冻');
 board(t('Choose fruit, then tap +. Tap a plant to upgrade.','选水果，点 ＋ 种下。再点果树可升级。'),'',css+garden+pads,
  '<div class="ow-picks">'+picks+act('pick:3',remove+'<small>'+t('Refund','返金币')+'</small>')+'</div><div class="ow-bar">'+act('go','','gmain')+act('freeze',frost)+act('fast','×1')+'</div>');
 const buttons=Array.from(root.querySelectorAll('.ow-pad')),chooser=Array.from(root.querySelectorAll('.ow-picks button'));
 const actors=$('#ow-actors'),rays=$('#ow-rays'),ring=$('#ow-range'),road=$('#ow-road'),go=$('[data-act=go]'),ice=$('[data-act=freeze]');
 const len=Math.ceil(road.getTotalLength()),route=Array.from({length:len+1},(_,i)=>road.getPointAtLength(i));
 let round=0,selected=0,fast=false,used=false,active=false,paused=false,stats='',nodes=[];
 function sync(){
  const text='♥ '+state.life+'　'+t('Gold ','金币 ')+state.coins;
  if(text!==stats){stats=text;score(text)}
 }
 function ui(){
  sync();chooser.forEach((b,i)=>b.setAttribute('aria-pressed',selected===i));
  go.textContent=active?(paused?t('Resume','继续'):t('Pause','暂停'))+' '+round+'/'+total:(round+1===total?t('Boss ','首领战 '):t('Start ','开始'))+(round+1)+'/'+total;
  chooser[3].disabled=active;
  go.disabled=!state.plants.some(Boolean);ice.disabled=!active||used||paused;
  ice.textContent=used?t('Used','已用'):frost+' ×1';
  goalNote(t('★★★ Keep all 5 hearts','三星 · 守住全部 5 颗心'))
 }
 function setRange(i){
  const p=state.plants[i];
  ring.setAttribute('cx',places[i][0]);ring.setAttribute('cy',places[i][1]);
  ring.setAttribute('r',p?radius(p):selected<3?kinds[selected].range:0)
 }
 function inspect(i){
  const p=state.plants[i];
  const info=!p?t('Plot ','地块 ')+(i+1):titles[p.k]+' '+p.rank+'★ · '+(selected===3?remove+' +'+p.paid:p.rank===3?t('Max','满级'):t('Upgrade ','升级 ')+price(p));
  buttons[i].setAttribute('aria-label',info);
  if(p){
   buttons[i].innerHTML=fruit(p.k)+'<b>'+'★'.repeat(p.rank)+'</b>';
   buttons[i].classList.add('filled')
  }else{buttons[i].textContent='+';buttons[i].classList.remove('filled')}
  return info
 }
 buttons.forEach((b,i)=>{
  inspect(i);
  b.onpointerenter=b.onfocus=()=>setRange(i);
  b.onblur=b.onpointerleave=()=>ring.setAttribute('r',0)
 });
 function plant(i){
  const p=state.plants[i];
  if(selected===3){
   if(!p||active)return;
   state.coins+=p.paid;state.plants[i]=null;
   hint(t('Recovered ','收回 ')+p.paid+t(' gold.',' 金币。'))
  }else{
   if(p?.rank===3){hint(t('Already at three stars.','已升至三星。'));return}
   const cost=p?price(p):kinds[selected].cost;
   if(cost>state.coins){hint(t('Need ','还差 ')+(cost-state.coins)+t(' gold. Every two pests give 1.',' 金币。每拦住两只虫得 1 金币。'));return}
   state.coins-=cost;
   if(p){p.rank++;p.paid+=cost}
   else state.plants[i]={k:selected,paid:cost,rank:1,wait:0};
   const info=inspect(i);
   hint(state.plants[i].rank<3?info+t(' · Tap to upgrade',' · 点原位升级'):info)
  }
  if(!state.plants[i])inspect(i);
  if(!quiet)buttons[i].animate?.([{scale:'.74'},{scale:'1.12'},{scale:'1'}],{duration:210});
  setRange(i);ui()
 }
 function actor(b){
  const color=b.boss?'#a54182':b.tough?'#4e79ac':'#e87348';
  const unit=b.bee?'moth':'crawler';
  return `<g class="ow-bug" visibility="hidden" style="transform:translate(-16px,50px)"><g transform="scale(${b.boss?1.42:b.tough?1.15:1})">
   <ellipse cy="11" rx="13" ry="4" fill="#834623" opacity=".25"/>
   <use href="#ow-${unit}" color="${color}"/>
   ${b.boss?'<path fill="#ffda48" stroke="#743824" stroke-width="1.5" d="M-11-10L-13-17-8-14-5-20-2-14 4-17 2-10Z"/>':''}
   <g transform="translate(-11 ${b.boss?-25:-18})"><rect width="22" height="4" rx="2" fill="#623127"/><rect x="1" y="1" width="20" height="2" fill="#86ed67"/></g></g></g>`
 }
 const zaps=[];
 function shot(i,k,b){
  if(quiet)return;
  const ink=kinds[k].ink;
  zaps.push(`<g class="ow-zap" stroke="${ink}" stroke-width="2.6"><path d="M${places[i].join(' ')}L${b.x} ${b.y}"/><circle cx="${b.x}" cy="${b.y}" r="${k===1?26:6}" fill="${ink}" fill-opacity=".23"/></g>`)
 }
 let scheduled=false;
 function requestTick(){
  if(!scheduled){
   scheduled=true;
   delay(()=>{scheduled=false;tick()},fast?50:100)
  }
 }
 function tick(){
  if(!active||!root.isConnected)return;
  if(!paused&&!document.hidden){
   const hp=state.life;
   zaps.length=0;advance(state,route,shot);
   if(hp!==state.life)hint(t('A pest reached the basket!','有虫子溜进了果篮！'));
   for(const {b,el,bar,body} of nodes){
    if(!b.hp){if(el.isConnected)el.remove();continue}
    if(b.progress<0)continue;
    el.removeAttribute('visibility');
    el.style.transform='translate('+b.x+'px,'+b.y+'px)';
    body.setAttribute('transform','scale('+(b.y>99&&b.y<190?-1:1)+' 1)');
    el.classList.toggle('frozen',!!(state.frost||b.slow));
    bar.setAttribute('width',20*b.hp/b.max)
   }
   if(zaps.length||rays.firstChild)rays.innerHTML=zaps.join('');
   sync();
   if(!state.life||!state.bugs.length){
    active=false;state.frost=0;rays.replaceChildren();
    if(!state.life||round===total){
     root.querySelectorAll('.ow-pad,.gbar button').forEach(b=>b.disabled=true);
     go.textContent=state.life?t('Protected!','守住了！'):t('Over','结束');
     if(state.life)finishGame(t('Basket safe!','守住果篮！'),1+Number(state.life>=3)+Number(state.life===5));
     else result(t('Try splash or slow near a bend.','果篮失守。试试在拐弯处布置减速和群攻。'),false);
     return
    }
    state.coins+=2;used=false;ui();
    hint(t('Wave clear! +2 gold. ','守住了！奖励 2 金币。')+(round+1===total?t('Boss costs 3 hearts.','下一波首领会扣 3 颗心。'):t('Upgrade or plant.','可以升级或种新树。')));
    return
   }
  }
  if(!paused)requestTick()
 }
 ui();
 return action=>{
  if(typeof action!=='string')return;
  const [op,id]=action.split(':'),k=Number(id);
  if(op==='pick'&&chooser[k]&&!chooser[k].disabled){
   selected=k;ui();
   state.plants.forEach((p,j)=>{if(p)inspect(j)});
   hint(k===3?t('Tap a tree for a full refund.','点已种的果树，退回全部花费。'):titles[k]+' · '+labels[k]+' · '+kinds[k].cost+t(' gold. Tap + to plant.',' 金币。点 ＋ 种下。'))
  }else if(op==='pad'&&buttons[k])plant(k);
  else if(op==='fast'){fast=!fast;$('[data-act=fast]').textContent=fast?'×2':'×1'}
  else if(op==='freeze'&&active&&!paused&&!used){
   used=true;state.frost=25;ui();hint(t('Frozen for 2.5 seconds.','全场冰冻 2.5 秒。'))
  }else if(op==='go'&&active){
   paused=!paused;ui();if(!paused)requestTick()
  }else if(op==='go'&&state.plants.some(Boolean)){
   if(selected===3)selected=0;
   ring.setAttribute('r',0);state.bugs=invasion(level,++round);
   actors.innerHTML=state.bugs.map(actor).join('');
   nodes=state.bugs.map((b,i)=>{
    const el=actors.children[i];return {b,el,body:el.querySelector('use'),bar:el.querySelector('rect:last-child')}
   });
   active=true;ui();
   hint(round===total?t('Stop the crowned snail!','优先拦住戴王冠的蜗牛！'):t('Freeze once per wave.','每波可用一次冰冻。'));
   tick()
  }
 }
}

