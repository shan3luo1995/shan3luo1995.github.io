// Eight little one-screen games. Loaded the first time a cottage door is opened.
window.cottageGames=function({i,root,t,hutIcon,ctrl,hikerBody,quiet,startLevel=0,stampTrip=()=>{}}){
 const $=q=>root.querySelector(q), $$=q=>[...root.querySelectorAll(q)];
 const idx=n=>Array.from({length:n},(_,k)=>k),rand=n=>Math.floor(Math.random()*n);
 function shuffle(a){for(let k=a.length-1;k>0;k--){let j=rand(k+1);[a[j],a[k]]=[a[k],a[j]]}return a}
 const act=(name,label,cl='')=>`<button type="button" class="${cl}" data-act="${name}">${label}</button>`;
 const cell=(j,label,body='',cl='')=>`<button type="button" data-cell="${j}" aria-label="${label}" class="${cl}">${body}</button>`;
 const svg=(s,w=400,h=285)=>`<svg class="gscene" aria-hidden="true" viewBox="0 0 ${w} ${h}">${s}</svg>`;
 const star='<svg class="hutpic" viewBox="0 0 24 24" aria-hidden="true" stroke="#633514" stroke-width="1.45" stroke-linejoin="round"><path fill="#ffd639" d="M12 1l3.5 7 7.5 1-5.6 5.4 1.5 7.6-6.9-3.6L5 22l1.5-7.6L1 9l7.5-1Z"/></svg>';
 let level=startLevel,cleared=0;
 const levelCount=i===1?8:i===6?6:5;
 let patrol=i===0,classic=false,record,medalKey,medals;
 function ledger(){
 cleared=0;medals='';
 const fresh=patrol?'patrol':!classic&&(i===0||i===7)?i?'watch':'rally':'';
 record=fresh?'park.hut.'+fresh+'.v1':i===0?'park.hut.flight.v1':i===6?'park.hut.petChess.v2':i===5?'park.hut.rescue.v1':i===7?'park.hut.harvest.v1':i===4?'park.hut.parkDrive.v1':'park.hut.v2.'+i;
 medalKey='park.hut.stars.'+(fresh||i||'flight');
 try{
  if(i!==6)medals=localStorage.getItem(medalKey)||'';
  cleared=Number(localStorage.getItem(record))&((1<<levelCount)-1);
  if(i===6){
   // Nine Stars moved one spot. Keep the new fifth stage unearned on old saves.
   const legacy=Number(localStorage.getItem('park.hut.petChess.v1'))&31;
   const merged=cleared|(legacy&15)|((legacy&16)<<1);
   if(merged!==cleared){cleared=merged;localStorage.setItem(record,String(cleared))}
  }
 }catch{}
 }
 ledger();
 const choose=(...a)=>a[level];
 let detach,ended=false,frame=0,queue=new Set(),onAction,flag=null,cols=0;
 const delay=(fn,ms)=>{const id=setTimeout(()=>{queue.delete(id);if(!ended)fn()},ms);queue.add(id)};
 function stop(){if(detach){detach();detach=null}cancelAnimationFrame(frame);frame=0;queue.forEach(clearTimeout);queue.clear()}
 function loop(fn,active=()=>true){
  let last=0;
  function tick(now){
   if(ended||!root.isConnected)return;
   if(!document.hidden&&now-last>=32){fn(last?Math.min(.16,(now-last)/1000):0);last=now}
   if(!ended&&active())frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 function score(s){$('#gscore').textContent=s}
 function hint(s){$('#glegend').textContent=s}
 let nextTrip,entry;
 const best=k=>Math.max(cleared>>k&1,Math.min(3,Number(medals[k])||0));
 const rating=n=>'★'.repeat(n)+'☆'.repeat(3-n);
 function goalNote(line){
  $('#gmedal').innerHTML=`<b>${t('Best','最佳')} ${rating(best(level))}</b><span>${line}</span>`
 }
 function finishGame(s,grade){result(s,true,null,grade)}
 function result(s,win=true,pack,grade=1){
  ended=true;stop();
  if(win){
   if(i===7&&!classic)stampTrip('apple');
   if(i===6)stampTrip('friend');
   cleared|=1<<level;
   if(i!==6)medals=idx(levelCount).map(k=>Math.max(best(k),k===level?grade:0)).join('');
   try{
    const mask=(1<<levelCount)-1,all=(Number(localStorage.getItem(record))|cleared)&mask;
    localStorage.setItem(record,String(all));
    if(i!==6){
     cleared=all;
     const prev=localStorage.getItem(medalKey)||'';
     medals=idx(levelCount).map(k=>Math.max(best(k),Math.min(3,+prev[k]||0))).join('');
     localStorage.setItem(medalKey,medals)
    }
   }catch{}
   mark()
  }
  if(i!==6&&win){
   $('#gmedal').innerHTML=`<b>${t('This round','本局')} ${rating(grade)}</b><span>${grade===3?t('Three stars!','三星达成！'):t('Best here · ','本关最佳 ')+rating(best(level))}</span>`
  }
  $('#glegend').innerHTML=(win?star:'')+s;
  if(win&&i===7&&!classic)$('#glegend').insertAdjacentHTML('beforeend',ctrl('adventure',t('Golden apple','金苹果'),'story-nav'));
  $('#glegend').className=win?'good':'oops';
  $('#gagain').classList.add('gmain');
  $('#gagain').textContent=entry?t('Retry stage','重试本关'):t('Play again','再玩一次');
  if(win&&level<levelCount-1){
   $('#gagain').classList.remove('gmain');
   nextTrip=pack;
   $('#gagain').insertAdjacentHTML('afterend',act('next',(pack?t('Continue','继续闯关'):t('Next level','下一级'))+' ›','gmain'))
  }else if(win){
   if(i===6){
    $('#glegend').append(t(' Level '+levelCount+' cleared!',' 第 '+levelCount+' 级通关！'));
    $('#gagain').classList.remove('gmain');
    $('#gagain').insertAdjacentHTML('afterend',act('newrun',t('New run','再闯一轮')+' ›','gmain'))
   }
  }
 }
 function board(line,count,html,bar=''){
  root.innerHTML=`<style>#cabinplay{font:600 clamp(14px,3vw,16px)/1.45 var(--ui);color:#4e3822;user-select:none;-webkit-user-select:none}
#cabinplay button{font-weight:700;line-height:1.3;touch-action:manipulation;cursor:pointer;border-radius:8px}
#cabinplay button:focus-visible{outline:3px solid #1da9dc;outline-offset:-2px;z-index:2}
#cabinplay :is(.gline,.gfoot,.gbar){display:flex;align-items:center;justify-content:space-between;gap:8px}
#cabinplay .gline{min-height:2.9em;margin-bottom:9px}
#gscore{flex:none;color:#67390f;padding:4px 10px;border-radius:16px;background:#ffe2a4;border:1px solid #dda152;font-variant-numeric:tabular-nums}
#glegend.good{display:flex;align-items:center;color:#136044;gap:6px}
#glegend.oops{color:#9e391d}
#cabinplay .gbasin{position:relative;background:#76512b;border-radius:12px;overflow:hidden;border:3px solid #734121;box-shadow:0 2px 0 #d79743}
#cabinplay .gscene{display:block;width:100%;height:auto}
#cabinplay .gfoot{margin-top:14px}
#cabinplay .gbar{margin-top:13px;justify-content:center}
#cabinplay :is(.gfoot,.gbar) button{min-height:36px;padding:6px 12px;border:1.5px solid #97551c;box-shadow:0 2px #a06a32;background:#ffedb8;color:#643914}
#cabinplay :is(.gfoot,.gbar) button:hover{filter:brightness(1.06)}
#cabinplay :is(.gfoot,.gbar) button:is([aria-pressed=true],.gmain){background:#217257;color:#fffbe4;border-color:#124c38;box-shadow:0 2px #234f38}
#cabinplay .gfoot .gother{box-shadow:none;border:none;background:none;color:#466644;padding-left:3px}
#cabinplay .gother:before{content:'‹';font-size:1.3em}
#cabinplay .gbasin .hutpic{width:64%;height:auto;pointer-events:none}
#cabinplay .gbar .hutpic{width:19px;height:19px}
#cabinplay .gbar button:disabled{cursor:default;opacity:.8}
#cabinplay .game1{display:grid;width:min(100%,max(var(--tap),calc((94dvh - 308px)*var(--ratio))));gap:3px;padding:5px;margin:auto}
#cabinplay .game1 button{aspect-ratio:1;background:linear-gradient(#cbeb79,#87bf49 82%,#579832 83%);box-shadow:inset 0 2px #e7ff9c,inset 0 -1px #46692e;border-radius:5px;display:grid;place-items:center;position:relative}
#cabinplay .game1 button:empty:not(.open):before{content:'';width:24%;height:19%;position:absolute;left:15%;bottom:26%;background:#59963588;clip-path:polygon(0 28%,41% 59%,50% 0,65% 63%,100% 22%,71% 100%,32% 100%)}
#cabinplay .game1 button.open{background:#ffe8b3;color:var(--num,#3e341b);box-shadow:inset 1px 2px #d69b65}
#cabinplay .game1 button.boom{background:#ff9572;color:#781f14}
#cabinplay .game1 button{-webkit-touch-callout:none;touch-action:manipulation}
@media(hover:hover){#cabinplay .game1 button:not(.open):hover{filter:brightness(1.1)}}
@media(max-width:390px){#cabinplay .gline{font-size:13px}#cabinplay :is(.gfoot,.gbar) button{padding:5px 8px}#cabinplay .game1{gap:2px;padding:3px}}
@media(max-height:520px){#cabinplay .gbasin{max-width:62dvh;margin:auto}#cabinplay .game1{max-width:min(100%,max(246px,74dvh))}}
#cabinplay .gfield{display:block;width:100%;padding:0;border:0;line-height:0}
#cabinplay .game3 .gfield,#cabinplay .game3+.gbar .gmain{touch-action:none;-webkit-touch-callout:none}
#cabinplay :is(.game2,.game3)+.gbar .gmain{min-width:40%;min-height:44px}
#cabinplay .game2~.gfoot,#cabinplay .game3~.gfoot{margin-top:10px}
#cabinplay .gmain:disabled{opacity:.8}
#cabinplay .glevels button.cleared:after{content:'✓';margin-left:3px;font-weight:800;font-size:.8em}
#gmedal{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:11px;padding:6px 9px;color:#5d4a2e;border-radius:8px;background:#f7eac2;font-size:13px;text-align:right;line-height:1.4}
#gmedal b{white-space:nowrap;color:#905215}
#cabinplay .glevels button.gold:after{content:'★';color:#ad580b}
#cabinplay .glevels button.gold[aria-pressed=true]:after{color:#ffdf79}
#cabinplay:not(:has(#pc-content)) .gbar{flex-wrap:wrap}
#cabinplay:not(:has(#pc-content)) .gfoot{margin-top:9px}
@media(max-width:380px),(max-height:680px){
 #gmedal{font-size:11.5px;padding:5px 6px;margin-top:8px}
 #cabinplay:not(:has(#pc-content)) .gline{font-size:12.5px;margin-bottom:5px}
 #cabinplay:not(:has(#pc-content)) :is(.gbar,.gfoot){gap:5px;margin-top:8px}
 #cabinplay:not(:has(#pc-content)) :is(.gbar,.gfoot) button{font-size:13px;padding:4px 7px}
}
@media(prefers-reduced-motion:no-preference){
 #cabinplay .game1 .open{animation:turnCard .15s ease-out}
 @keyframes turnCard{from{scale:.78;opacity:.7}}
}
@media(prefers-reduced-motion:reduce){#cabinplay *{animation:none!important}}
#cabinplay .glevels{display:grid;grid-template-columns:${i===1?'repeat(8,minmax(0,1fr))':'auto repeat(5,minmax(0,1fr))'};gap:6px;align-items:center;color:#6b441a;margin-bottom:5px}
#cabinplay .glevel-title{${i===1?'display:none;':''}}
#cabinplay .glevels button{min-width:0;${i===1?'padding:2px 0;':''}}
#cabinplay .glevels button{flex:1;min-height:34px;color:#714018;background:#fff2cc;border:1px solid #c28b42;box-shadow:0 2px #ddb77a}
#cabinplay .glevels button[aria-pressed=true]{background:#226854;color:white;border-color:#174538;box-shadow:0 2px #143e32}
#cabinplay .gfoot{flex-wrap:wrap}
#cabinplay .gfoot .gvariant{background:#ebf3db;color:#295e46;border-color:#99b374;box-shadow:0 2px #a1b889}
@media(max-width:470px){#cabinplay .gfoot:has(.gvariant){gap:5px}#cabinplay .gfoot:has(.gvariant) button{padding-inline:5px;font-size:12px}}
#cabinplay .game1{grid-template-columns:repeat(${cols||1},minmax(0,1fr))}
#cabinplay .game1 button{min-width:0;padding:0}
#cabinplay .game1 button{font-size:clamp(14px,4vw,23px)}
#cabinplay .gbar button[hidden]{display:none}
#cabinplay:not(:has(.game6)) .glevels{padding:4px;gap:4px;border-radius:11px;background:#f3e4ba}
#cabinplay:not(:has(.game6)) .glevels button{border:1px solid transparent;box-shadow:none;min-height:31px}
#cabinplay:not(:has(.game6)) .glevels button[aria-pressed=true]{box-shadow:0 2px #164d3b}
#cabinplay .glevel-title{font-size:13px;padding:0 4px}
#cabinplay .gbasin:not(.game6){border-color:#865731;border-radius:14px;box-shadow:0 2px #deae6c}
#cabinplay:has(.game1) .glevels button.cleared:after{margin-left:1px}
#cabinplay:has(.game1) .gbar button{display:flex;align-items:center;gap:4px}
#cabinplay:not(:has(.game6)) .gfoot button{font-size:14px}
#cabinplay:not(:has(.game6)) .gline{font-size:14px}
#cabinplay .gbar button:disabled{cursor:default}
@media(max-width:380px){#cabinplay:not(:has(.game6)) .gline{font-size:12px}#gscore{padding:4px 6px}#cabinplay:not(:has(.game6)) .gfoot button{font-size:12px}}
@media(max-height:630px) and (orientation:portrait){
 dialog.cottage:has(.game1) .dtop{padding-block:3px}
 dialog.cottage:has(.game1) .dcontent{padding:2px 8px}
 #cabinplay:has(.game1) .gline{font-size:12px;min-height:26px;margin:2px 0}
 #cabinplay:has(.game1) .glevels{padding:2px;margin:0}
 #cabinplay:has(.game1) .gbar{margin-top:6px}
 #cabinplay:has(.game1) :is(.gbar,.gfoot) button{min-height:30px;padding-block:2px}
 #cabinplay:has(.game1) #gmedal{padding-block:1px;margin-top:6px}
 #cabinplay:has(.game1) .gfoot{margin-top:4px}
}
@media(min-width:570px) and (max-height:535px){
 dialog.cottage:has(.gbasin:not(.game6)){width:min(94vw,870px)}
 dialog.cottage:has(.gbasin:not(.game6)) .dtop{padding:3px 12px}
 dialog.cottage:has(.gbasin:not(.game6)) .dcontent{padding:6px 10px 10px}
 #cabinplay:has(.gbasin:not(.game6)){display:grid;grid-template-columns:1.1fr 1fr;gap:4px 12px;align-items:center;font-size:13px}
 #cabinplay:has(.gbasin:not(.game6))>.gbasin{grid-row:1/span 5;grid-column:1;width:100%;max-width:min(100%,calc(94dvh - 68px));margin:auto}
 #cabinplay:has(.gbasin:not(.game6))>:is(.glevels,.gline,.gbar,.gfoot,#gmedal){grid-column:2;margin:0}
 #cabinplay:has(.gbasin:not(.game6))>:is(.game4,.game5,.game2,.game3){max-width:min(100%,calc((94dvh - 68px)*1.38))}
 #cabinplay:has(.gbasin:not(.game6))>.game1{max-width:min(100%,calc((94dvh - 68px)*var(--ratio)));gap:2px;padding:2px}
 #cabinplay:not(:has(.game6)) :is(.gbar,.gfoot) button{min-height:31px}
 #cabinplay:not(:has(.game6)) .gline{font-size:12px}
}
</style>
  <div class="glevels" role="group" aria-label="${t('Difficulty','游戏难度')}"><span class="glevel-title">${t('Level','难度')}</span>${idx(levelCount).map(k=>`<button type="button" data-level="${k}" aria-pressed="${k===level}">${k+1}</button>`).join('')}</div>
  <div class="gline"><div id="glegend" role="status">${line}</div><strong id="gscore">${count}</strong></div>
  <div class="gbasin game${i}">${html}</div>${bar?'<div class="gbar">'+bar+'</div>':''}
  ${i===6?'':'<div id="gmedal"></div>'}
  <div class="gfoot">${ctrl('hutlist',t('Other cottages','其他小屋'),'gother')}${patrol?act('oldflight',t('Board games','飞行棋'),'gvariant'):i===0||i===7?(i===0?act('sky',t('Sky Patrol','萌宠空战'),'gvariant'):'')+act('classic',i===7?classic?t('Defense','果园保卫战'):t('Links','果园连线'):classic?t('Sprint','双骰竞速'):t('Classic','经典飞行棋'),'gvariant'):''}<button type="button" id="gagain" data-act="again">${t('Restart','重新开始')}</button></div>`;
 }
 function mark(){
  for(const b of $$('[data-level]')){
   const k=+b.dataset.level;
   if(cleared&(1<<k)){
    b.classList.add('cleared');if(i!==6&&best(k)===3)b.classList.add('gold');b.setAttribute('aria-label',t('Level '+(k+1)+' cleared','第 '+(k+1)+' 级已通过'))
   }
  }
 }
 function start(trip,resume,restart=false){
  stop();ended=false;cols=0;flag=null;nextTrip=null;entry=trip;
  if(i===0||i===7){
   const title=root.closest('dialog')?.querySelector('#dtitle')?.lastChild;
   if(title?.nodeType===3)title.textContent=patrol?t('Pet Sky Patrol','萌宠空战'):i===0?classic?t('Orchard Air Race','经典飞行棋'):t('Sky Rally','双骰飞行棋'):classic?t('Orchard Links','果园连线'):t('Orchard Watch','果园保卫战')
  }
  if(i===6&&files)cleared=resume?.cleared??(trip?cleared:0);
  onAction=()=>{};
  [airRace,sweeper,mining,fish,parkDrive,cloudRescue,petChess,classic?harvest:watch][i](trip,resume,restart);mark()
 }
 root.onclick=e=>{
  const b=e.target.closest('button,.game0 [data-act]');
  if(!b||b.dataset.do)return;
  e.stopPropagation();
  if(patrol&&ended&&b.dataset.act?.startsWith('grow:')){onAction(b.dataset.act);return}
  if(i===0&&['oldflight','sky','hangar'].includes(b.dataset.act)){
   patrol=b.dataset.act!=='oldflight';classic=false;
   if(b.dataset.act!=='hangar')level=0;
   ledger();if(!patrol)restoreAir();start();return
  }
  if((i===0||i===7)&&b.dataset.act==='classic'){
   classic=!classic;level=0;ledger();if(i===0)restoreAir();start();return
  }
  if(i===6&&files&&b.dataset.act==='trail'){files.reset();level=6;start();return}
  if(i===6&&b.dataset.act==='saves'){
   stop();ended=true;nextTrip=null;files.show();return
  }
  if(b.dataset.level!==undefined){
   const k=+b.dataset.level;
   if(Number.isInteger(k)&&k>=0&&k<levelCount&&k!==level){
    const trip=k===level+1?nextTrip?.():null;
    if(i===6&&!trip)files.reset();
    level=k;start(trip);$('[data-level="'+level+'"]').focus({preventScroll:true})
   }
   return
  }
  if(b.dataset.act==='next'&&ended&&level<levelCount-1){const trip=nextTrip?.();level++;start(trip);return}
  if(b.dataset.act==='newrun'&&i===6&&ended){files.reset();level=0;start();return}
  if(b.dataset.act==='again'){
   if(i===6&&!entry)files?.reset();
   start(entry,null,true);return
  }
  if(!ended)onAction(b.dataset.act??Number(b.dataset.cell))
 };
 root.oncontextmenu=e=>{
  const b=e.target.closest('[data-cell]');
  if(!b||!flag)return;
  e.preventDefault();if(!ended)flag(+b.dataset.cell)
 };
 root.onkeydown=e=>{
  const b=e.target.closest('[data-cell]');
  if(ended||!b||e.altKey||e.ctrlKey||e.metaKey)return;
  const j=+b.dataset.cell;
  if(flag&&e.key.toLowerCase()==='f'){e.preventDefault();flag(j);return}
  const step={ArrowUp:-cols,ArrowDown:cols,ArrowLeft:-1,ArrowRight:1}[e.key];
  if(cols&&step){e.preventDefault();if(Math.abs(step)===1&&Math.floor(j/cols)!==Math.floor((j+step)/cols))return;$('[data-cell="'+(j+step)+'"]')?.focus()}
 };
 const fruit=(k)=>{
  if(!k)return '<svg class="hutpic" viewBox="0 0 24 24" aria-hidden="true" stroke="#633514" stroke-width="1.45"><path fill="#fd5541" d="M12 7C-4 0 3 26 12 21c8 5 17-21 0-14Z"/><path fill="#79c942" d="M11 7Q11 0 20 2Q17 9 11 7Z"/><path stroke="white" d="M6 12l1-2"/></svg>';
  const tint=['','#ff9422','#ad67c9','#b5d746','#ef465c','#ffde45'][k];
  const form=['','','','M10 5C3 9 9 10 4 14A9 6 0 1 0 20 14C15 10 21 6 10 5Z','M12 22C6 19-6 3 12 6 30 3 18 19 12 22Z','M2 17Q2 5 16 5l6-1-2 6q0 10-13 9Z'][k];
  return `<svg class="hutpic" aria-hidden="true" viewBox="0 0 24 24" stroke="#5a351e" stroke-width="1.4" fill="${tint}">${form?'<path d="'+form+'"/>':'<circle cx="12" cy="13" r="9"/>'}<path d="M11 7Q11 0 19 3Q18 7 11 7L8 2" fill="#71b945"/><path d="M7 13l2-3" stroke="#fff8b5" stroke-linecap="round"/>${k===4?'<path stroke="#ffdb73" d="M13 10v2m-3 2v2m5-3v2"/>':''}</svg>`
 };

function harvest(){
 const N=6,K=choose(3,4,4,5,5),goal=choose(18,30,41,51,61),limit=choose(6,7,8,9,10);
 const line=choose(5,6,5,5,5),names=t(['Apple','Orange','Grapes','Pear','Berry'],['苹果','橙子','葡萄','梨','草莓']);
 const faces=idx(K).map(k=>k===2?`<svg class="hutpic" viewBox="0 0 24 24" aria-hidden="true" stroke="#573460" stroke-width="1.2"><path fill="#69b942" d="M12 6q1-6 9-4-4 6-9 4L9 1"/>${[[12,18],[9,13],[15,13],[6,8],[18,8],[12,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#a275de"/><circle cx="${x-1}" cy="${y-1}" r="1" stroke="none" fill="#ffeaff"/>`).join('')}</svg>`:fruit(k));
 const ids=idx(N*N),tiles=ids.map(()=>rand(K));
 const row=j=>Math.floor(j/N),near=(a,b)=>Math.max(Math.abs(row(a)-row(b)),Math.abs(a%N-b%N))===1;
 const neighbours=ids.map(j=>ids.filter(k=>near(k,j)));
 const blooms=new Set(level<2?[]:shuffle(ids.filter(j=>neighbours[j].some(k=>tiles[k]===tiles[j]))).slice(0,level));
 const garden=blooms.size;
 const guide=t('Link 3 matching fruit, diagonals too. 5 clears a row, 7 adds a column.','同种水果可斜连。连 3 个收获，5 个清一行，7 个清十字。');
 const help=t('Drag then release, or tap fruit and press Pick.','划过水果松手收获，或逐个点选后点「收获」。');
 board(guide,'',`<style>
 #cabinplay .game7{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));padding:6px;gap:3px;background:#7b532e;width:min(100%,max(238px,calc(94dvh - 328px)));margin:auto;touch-action:none;-webkit-touch-callout:none}
 #cabinplay .game7 button{width:100%;min-width:0;display:grid;place-items:center;aspect-ratio:1;padding:0;border:0;background:#fff2cc;box-shadow:inset 0 -3px #dfbc76;position:relative;touch-action:none}
 #cabinplay .game7 button:nth-child(4n+1){background:#fff8de}
 #cabinplay .game7 .hutpic{width:78%;filter:drop-shadow(0 1px #8e3a293b)}
 #cabinplay .game7 .bloom:before{content:'✿';position:absolute;top:0;left:0;font-size:clamp(13px,4.5vw,19px);line-height:1.15;width:1.15em;background:#fffbd2;border-radius:50%;color:#ec8d0a;box-shadow:0 0 0 1.5px #e3931a;z-index:1}
 #cabinplay .game7 .blast{outline:3px solid #ffb72c;outline-offset:-3px}
 #cabinplay .game7 .link{background:#c0f2ae;box-shadow:inset 0 0 0 3px #208354}
 #cabinplay .game7 .link:after{content:attr(data-n);position:absolute;bottom:0;right:0;border-radius:1em;background:#155540;color:white;font-size:11px;line-height:1.4;min-width:1.4em}
 #cabinplay .game7 .tip{box-shadow:inset 0 0 0 3px #db7541}
 #cabinplay .game7+.gbar .gmain{min-width:34%}
 #cabinplay .game7+.gbar button:disabled{opacity:.65}
 @media(prefers-reduced-motion:no-preference){#cabinplay .game7 .fresh svg{animation:gather .23s ease-out}@keyframes gather{from{transform:translateY(-45%);opacity:.35}to{transform:none}}}
 </style>${ids.map(j=>`<button type="button" data-fr="${j}"></button>`).join('')}`,
 act('fruitTip',t('Hint','提示'))+act('pick',t('Pick','收获'),'gmain')+act('cancel',t('Clear','取消')));
 const grid=$('.game7'),cells=$$('[data-fr]'),pick=$('[data-act=pick]');
 let path=[],total=0,bestChain=0,moves=limit,pointer=null,drag=false;
 const triplet=()=>{
  for(const j of ids){
   const a=neighbours[j].filter(k=>tiles[k]===tiles[j]);
   if(a.length>=2)return [a[0],j,a[1]]
  }
 };
 function refill(taken=new Set()){
  for(let x=0;x<N;x++){
   let pos=30+x;
   for(let j=pos;j>=0;j-=N)if(!taken.has(j)){tiles[pos]=tiles[j];pos-=N}
   for(;pos>=0;pos-=N)tiles[pos]=rand(K)
  }
  if(!triplet()){
   const j=rand(N)*N+rand(4);tiles[j]=tiles[j+2]=tiles[j+1]
  }
  cells.forEach((b,j)=>{
   if(b.dataset.k!==String(tiles[j])||taken.has(j)){
    b.innerHTML=faces[tiles[j]];b.dataset.k=tiles[j];
    b.setAttribute('aria-label',names[tiles[j]]+' '+(row(j)+1)+'-'+(j%N+1))
   }
   b.classList.toggle('bloom',blooms.has(j));
   if(blooms.has(j))b.setAttribute('aria-label',names[tiles[j]]+' '+(row(j)+1)+'-'+(j%N+1)+t(' · flower',' · 金花'));
   b.classList.toggle('fresh',taken.has(j))
  });
  score(Math.min(total,goal)+'/'+goal+' · '+moves+t(' left',' 步'));
  if(garden)goalNote(t('★★★ Link 5 and clear ✿ ','三星 · 五连并清掉金花 ')+(garden-blooms.size)+'/'+garden);
 }
 function area(){
  const all=new Set(path),j=path.at(-1);
  if(path.length>=5)for(const k of ids)if(row(k)===row(j)||path.length>=7&&k%N===j%N)all.add(k);
  return all
 }
 function preview(){
  const all=area();
  cells.forEach((b,j)=>{
   const n=path.indexOf(j);
   b.classList.toggle('link',n>=0);b.classList.toggle('blast',n<0&&all.has(j));b.classList.remove('tip');
   if(n>=0)b.dataset.n=n+1
  });
  pick.disabled=path.length<3;
  pick.textContent=t('Pick','收获')+(pick.disabled?'':' +'+all.size);
  $('[data-act=cancel]').disabled=!path.length
 }
 function collect(){
  if(path.length<3||ended)return;
  const all=area(),n=path.length;
  bestChain=Math.max(bestChain,n);total+=all.size;moves--;path=[];
  for(const j of all)blooms.delete(j);
  refill(all);preview();
  hint(n+t(' linked! Picked ',' 连！收获 ')+all.size+t(' fruits.',' 个水果。'));
  if(total>=goal||!moves){
   $$('.gbar button').forEach(b=>b.disabled=true);
   if(total>=goal)finishGame(t('Harvest complete! Best chain: ','果篮装满啦！最长连线 ')+bestChain+t('',' 个。'),garden?1+Number(bestChain>=5)+Number(!blooms.size):1+Number(bestChain>=line-1)+Number(bestChain>=line));
   else result(t('Out of moves. Try ending on a full row.','步数用完啦。连够 5 个就能清一行。'),false)
  }
 }
 function add(j,tap){
  if(ended||!Number.isInteger(j)||j<0||j>=tiles.length)return;
  const last=path.at(-1);
  if(last==null)path=[j];
  else if(last===j){if(!tap)return;if(path.length>=3)return collect();path.pop()}
  else if(path.at(-2)===j)path.pop();
  else if(!path.includes(j)&&near(last,j)&&tiles[j]===tiles[last])path.push(j);
  else if(tap)path=[j];else return;
  hint(path.length>=3?path.length+t(' linked · Release or pick',' 连 · 松手或点「收获」'):help);
  preview()
 }
 grid.onpointerdown=e=>{
  const b=e.target.closest('[data-fr]');if(!b||ended||e.button||!e.isPrimary)return;
  pointer=e.pointerId;drag=false;grid.setPointerCapture(pointer);add(+b.dataset.fr,true)
 };
 grid.onpointermove=e=>{
  if(e.pointerId!==pointer||ended)return;
  const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-fr]');
  if(b&&+b.dataset.fr!==path.at(-1)){
   const before=path.length;add(+b.dataset.fr,false);
   if(before!==path.length)drag=true
  }
 };
 grid.onpointerup=e=>{if(e.pointerId===pointer){pointer=null;if(drag)collect()}};
 grid.onpointercancel=grid.onlostpointercapture=()=>{pointer=null};
 grid.onclick=e=>{
  const b=e.target.closest('[data-fr]');if(b){e.stopPropagation();if(e.detail===0)add(+b.dataset.fr,true)}
 };
 onAction=op=>{
  if(op==='pick')return collect();
  if(op!=='cancel'&&op!=='fruitTip')return;
  path=[];preview();hint(op==='cancel'?guide:help);
  if(op==='fruitTip')triplet().forEach(j=>cells[j].classList.add('tip'))
 };
 goalNote(t('★★★ One chain of ','三星 · 单次连到 ')+line+t(' fruits',' 个水果'));
 refill();preview()
}

// Load the race board only when the orchard opens.
let air,orchard,local=false;
function watch(){
 let live=true;detach=()=>{live=false};
 const ready=api=>{
  if(!live||!root.isConnected)return;
  orchard=api;
  onAction=api.mount({level,t,root,act,board,quiet,delay,hint,score,goalNote,finishGame,result,fruit});mark()
 };
 if(orchard||window.orchardWatch)return ready(orchard||window.orchardWatch);
 root.textContent=t('Planting the orchard…','正在布置果园…');
 import('./orchard-watch.js?v=2').then(ready).catch(()=>{if(live)root.innerHTML=act('again',t('Retry','重新加载'))})
}
function restoreAir(){
 local=false;
 const prefix=classic?'park.hut.air.':'park.hut.rally.';
 try{
 const last=localStorage.getItem(prefix+'last');
 if(/^[0-4]\.(duo|solo)$/.test(last)&&localStorage.getItem(prefix+'v1.'+last)){
  level=Number(last[0]);local=last.endsWith('.duo')
 }
}catch{}
}
const getPals=()=>window.meadowPals||import('./meadow-pals.js?v=1');
function skyGame(trip){
 let live=true,client;
 detach=()=>{live=false;client?.dispose()};
 root.textContent=t('Warming the engines…','正在准备起飞…');
 Promise.all([window.cloudPatrol||import('./cloud-patrol.js?v=1'),getPals()]).then(([api,lib])=>{
  if(!live||!root.isConnected)return;
  client=api.mount({root,t,level,trip,quiet,act,board,pals:lib.collection(),result,score,hint,goalNote,remember:party=>{entry=party}});
  onAction=client.action;mark()
 }).catch(err=>{
  if(!live)return;
  console.error(err);root.innerHTML=act('again',t('Retry','点此重试'))
 })
}
function airRace(trip,resume,restart){
 if(patrol)return skyGame(trip);
 let live=true;detach=()=>{live=false};
 const ready=api=>{
  if(!live||!root.isConnected)return;
  air=api;
  onAction=api.mount({sprint:!classic,level,local,restart,quiet,t,root,act,board,delay,hint,score,goalNote,finishGame,result,
   switchMode:()=>{local=!local;start()}});
  mark()
 };
 if(air||window.orchardAir)return ready(air||window.orchardAir);
 root.textContent=t('Opening the airfield…','正在准备跑道…');
 import('./orchard-air-27.js?board=3').then(ready).catch(()=>{if(live)root.innerHTML=act('again',t('Retry','重新加载'))})
}
function sweeper(){
 // Keep the first five fields; later fields grow vertically to preserve touch targets.
 const [N,rows,total]=[[5,5,3],[6,6,5],[7,7,8],[8,8,12],[9,9,16],[9,10,20],[9,11,23],[9,12,26]][level];
 const size=N*rows,goal=size-total,ids=idx(size),seen=new Set(),marked=new Set();
 const valid=j=>Number.isInteger(j)&&j>=0&&j<size;
 const intro=t(total+' mines. First dig is safe. Hold to flag.',total+' 颗雷，首步安全。长按或右键插旗。');
 const around=j=>ids.filter(k=>k!==j&&Math.abs(k%N-j%N)<=1&&Math.abs(Math.floor(j/N)-Math.floor(k/N))<=1);
 const names=j=>t('Plot ','方格 ')+(Math.floor(j/N)+1)+'-'+(1+j%N);
 let mines=null,marking=false,helps=2;
 cols=N;
 board(intro,'0 / '+goal,ids.map(j=>cell(j,names(j))).join(''),
 act('dig',t('Dig','翻开'))+act('flag',hutIcon(1)+t('Flag','插旗')+' <span id="gflags">0/'+total+'</span>')+act('scout',t('Scout','探路')+' <span id="ghelps">2</span>'));
 const tiles=$$('[data-cell]'),scout=$('[data-act=scout]');
 scout.disabled=true;
 goalNote(t('★★★ Clear without scouting','三星目标 · 不用探路通关'));
 function mode(f){
  marking=f;$('[data-act="flag"]').setAttribute('aria-pressed',f);$('[data-act="dig"]').setAttribute('aria-pressed',!f);
  hint(f?t('Tap a tile to toggle its flag.','点格子插旗，再点一次拔旗。'):mines?t('Tap a number to clear its neighbours when flags match.','周围旗数齐了，点数字连开。插错旗会触雷。'):intro)
 }
 // A touch hold consumes the following tap, including the native context menu.
 const grid=$('.game1');
 grid.style.setProperty('--ratio',N/rows);
 grid.style.setProperty('--tap',N*25+20+'px');
 let hold,consumed=-1,x0,y0;
 function cancel(){clearTimeout(hold);hold=null}
 grid.onpointerdown=e=>{
  cancel();consumed=-1;
  const b=e.target.closest('[data-cell]');if(!b||ended||!e.isPrimary||e.pointerType==='mouse')return;
  x0=e.clientX;y0=e.clientY;
  hold=setTimeout(()=>{const j=+b.dataset.cell;if(!ended&&!seen.has(j)){consumed=j;flag(j)}},440)
 };
 grid.onpointermove=e=>{if(Math.hypot(e.clientX-x0,e.clientY-y0)>10)cancel()};
 grid.onpointercancel=grid.onpointerup=grid.onpointerleave=cancel;
 grid.oncontextmenu=e=>{if(e.pointerType==='touch'||hold||consumed>=0){e.stopPropagation();e.preventDefault()}};
 grid.onclick=e=>{if(e.detail&&consumed>=0){e.stopPropagation();consumed=-1}};
 detach=cancel;
 mode(false);
 flag=j=>{
  if(!valid(j)||seen.has(j))return;
  if(marked.has(j))marked.delete(j);
  else if(marked.size<total)marked.add(j);
  else{hint(t('Remove a flag first.','旗子用完了，先拔一面旗。'));return}
  tiles[j].innerHTML=marked.has(j)?hutIcon(1):'';
  tiles[j].setAttribute('aria-label',names(j)+(marked.has(j)?t(' flagged',' 已插旗'):''));
  $('#gflags').textContent=marked.size+'/'+total;mode(marking)
 };
 onAction=j=>{
  if(j==='scout'){
   if(!helps||!mines)return;
   const options=ids.filter(k=>!seen.has(k)&&!mines.has(k)&&!marked.has(k));
   if(!options.length){hint(t('A safe tile is flagged. Remove a flag.','安全格被标记了，先检查旗子。'));return}
   const edge=options.filter(k=>around(k).some(a=>seen.has(a)));
   j=(edge.length?edge:options)[rand(edge.length||options.length)];
   $('#ghelps').textContent=--helps;scout.disabled=!helps;mode(false)
  }else if(typeof j==='string'){mode(j==='flag');return}
  if(!valid(j))return;
  if(marking){flag(j);return}
  if(marked.has(j))return;
  if(!mines){
   const safe=[j,...around(j)];
   mines=new Set(shuffle(ids.filter(k=>!safe.includes(k))).slice(0,total));mode(false);scout.disabled=false
  }
  let todo=[j];
  if(seen.has(j)){
   const near=around(j),n=Number(tiles[j].textContent),count=near.filter(k=>marked.has(k)).length;
   todo=near.filter(k=>!marked.has(k)&&!seen.has(k));
   if(!todo.length)return;
   if(n!==count){hint(t('This tile needs '+n+' flags. You placed '+count+'.','数字 '+n+' 的周围已插 '+count+' 面旗，旗数相等时可连开。'));return}
  }
  const danger=todo.find(k=>mines.has(k));
  if(danger!==undefined){
   for(const k of mines){
    tiles[k].className=k===danger?'boom':'open';
    tiles[k].innerHTML='<svg class="hutpic" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12h22M12 1v22M4 4l16 16M4 20L20 4" stroke="#402d39" stroke-width="2.6"/><circle cx="12" cy="12" r="8" fill="#443445"/><circle cx="10" cy="9" r="2.2" fill="#fff3de"/></svg>';
    tiles[k].setAttribute('aria-label',names(k)+t(' mine',' 有雷'))
   }
   for(const k of marked)if(!mines.has(k)){tiles[k].textContent='×';tiles[k].className='boom';tiles[k].setAttribute('aria-label',names(k)+t(' wrong flag',' 错旗'))}
   result(seen.has(j)?t('A misplaced flag. Check the × tiles.','旗子插错了，× 标出错旗。'):t('A mine! Try a new field.','踩到雷了，再试一次吧。'),false);return
  }
  while(todo.length){
   const k=todo.pop();
   if(seen.has(k)||marked.has(k)||mines.has(k))continue;
   seen.add(k);const near=around(k),n=near.filter(x=>mines.has(x)).length;
   const b=tiles[k];b.className='open';b.textContent=n||'';
   b.setAttribute('aria-label',names(k)+t(', nearby mines ', '，周围雷数 ')+n);
   b.style.setProperty('--num',['','#16558a','#32631d','#a11d27','#73266a','#704116','#0b736c','#212736','#635f57'][n]);
   if(!n)todo.push(...near)
  }
  score(seen.size+' / '+goal);
  if(seen.size===goal){
   for(const k of mines){tiles[k].innerHTML=hutIcon(1);tiles[k].setAttribute('aria-label',names(k)+t(' mine',' 有雷'))}
   $('#gflags').textContent=total+'/'+total;finishGame(t('Every safe plot is clear!','安全格都翻开了！'),1+helps)
  }
 }
}
function mining(){
 const goal=level+2,speed=choose(.76,.93,1.11,1.32,1.52),range=choose(25,24,23,22,21);
 const ore=[[ -55,185],[-34,218],[-12,118],[12,152],[34,121],[55,185]];
 const traps=[[-45,111],[24,213],[0,197],[-24,173],[45,157]];
 // Distance and angle from the hook pivot. Every nugget has a clear line through its centre.
 const gem=rand(6),mirror=rand(2)?1:-1,bias=rand(5)-2;
 let found=false;
 const spots=ore.concat(shuffle(traps).slice(0,level+1)).map(([angle,d],j)=>{
  const a=(mirror*angle+bias)*Math.PI/180;d+=rand(9)-4;
  return {x:200+d*Math.sin(a),y:63+d*Math.cos(a),a,bomb:j>=ore.length,r:j<ore.length?range:17,off:false}
 });
 const mine=(x,y,j)=>`<g transform="translate(${x} ${y})">
 <g id="ore${j}" stroke-width="2.4" stroke="#261e26">
  <path d="M6-17q3-15 13-8" fill="none" stroke="#fac66c" stroke-width="4"/>
  <path fill="#ffd245" stroke="#f65031" d="M20-35l2 8 7-2-5 6 5 6-8-3-4 6v-7l-7-4 8-1Z"/>
  <path fill="#d85a35" d="M-3-15l3-7 11 3-2 7Z"/>
  <circle r="17" fill="#202032" stroke="#ff7352"/>
  <path fill="#474562" d="M-15 2a15 15 0 0 1 26-12Q-9-7-6 13Q-12 11-15 2" stroke="none"/>
  <path stroke="#fff1d2" stroke-linecap="round" stroke-width="4.5" d="M-6-5L5 6M-6 6 5-5"/>
 </g><path id="boom${j}" display="none" fill="#ffdc50" stroke="#fa5528" stroke-width="5" d="M-29-20l20 6L0-34 7-14 27-23 18-4 33 9 11 12 7 33-6 16-27 23-16 3-32-3-18-8Z"/></g>`;
 const crystal='<path d="M-22-6l11-13h22l11 13L0 20Z" fill="#40cadf" stroke="#322944" stroke-width="3"/><path d="M-19-6h38M0-17L-10-6 0 17 10-6Z" fill="#c5fff3" stroke="#398dbd" stroke-width="2"/><path fill="#fffad6" d="M-16-25l2 8 7 2-7 2-2 7-2-7-7-2 7-2Z"/>';
 const chunk=(x,y,j)=>j===gem||j==='Trip'&&hit===gem?`<g id="ore${j}" transform="translate(${x} ${y})">${crystal}</g>`:`<g id="ore${j}" transform="translate(${x} ${y})">
  <ellipse fill="#381926" opacity=".5" rx="26" ry="7" cy="16"/>
  <path d="M-22 7l6-16 19-11 14 6 6 16-10 14-18 3Z" fill="#e59018" stroke="#4e2220" stroke-width="3"/>
  <path d="M-21 6l6-14L3-18l2 11-10 15Z" fill="#ffe85b"/>
  <path d="M3-18l13 6 5 13L5-7Z" fill="#fff394"/>
  <path d="M-5 8L5-7l16 8-9 13Z" fill="#ffbf10"/>
  <path d="M-13-26l2 9 8 3-8 2-2 9-2-9-9-2 9-3Z" fill="#fffbd7"/>
 </g>`;
 const layers=idx(6).map(j=>`<path fill="${['#9c5242','#83403a','#76383c','#633039','#4c2937','#392334'][j]}" d="M0 ${70+34*j}q50 -15 100 0t100 0t100 0t100 0v220H0Z"/>`).join('');
 const flecks=idx(90).map(j=>`<path d="M${j*67%400} ${89+(j*91+j*j*29)%197}l${3+j%6} -1" stroke="${j%2?'#ffbd72':'#291a2d'}" stroke-opacity=".37" stroke-width="${2+j%3}" stroke-linecap="round"/>`).join('');
 const trees=idx(14).map(j=>`<path transform="translate(${(j<7?0:126)+j*21} 61)" fill="${j%2?'#247350':'#388458'}" d="M-15 0l8-14h-5L0-${25+j*7%33}l12 ${11+j*7%33}H7L15 0Z"/>`).join('');
 const scene=svg(`<rect width="400" height="80" fill="#9ee8ec"/>
 <path d="M0 40l90-31 94 37L315 7l85 34v40H0Z" fill="#6bb6a3"/>
 <path d="M0 35q60-38 160 6T400 25v60H0Z" fill="#8cc861"/>${trees}
 ${layers}${flecks}
 <path fill="#4b9136" d="M0 56H400v16H0Z"/><path stroke="#bee552" stroke-width="6" d="M0 56H400"/>
 <path fill="#bc6930" stroke="#632e1d" stroke-width="3" d="M137 59h105v11H137zm43 0 11-32h20l12 32Z"/>
 <g transform="translate(134 5) scale(2.3)" shape-rendering="crispEdges">${hikerBody(true)}</g>
 <g fill="#a35a2d" stroke="#532c1c" stroke-width="3"><circle cx="200" cy="55" r="19"/><circle cx="200" cy="55" r="12" fill="#ffc14f"/><path d="M189 55h22m-11-11v22"/></g>
 ${spots.map(({x,y,bomb},j)=>(bomb?mine:chunk)(x,y,j)).join('')}
 <g id="gcrane" transform="translate(200 63)"><path id="gaim" stroke="#fffad9" stroke-opacity=".65" stroke-width="2" stroke-dasharray="4 7"/>
 <path id="grope" stroke="#3d2226" stroke-width="5"/><path id="gfiber" stroke="#e9bb7a" stroke-width="2"/>
 <g id="ghook"><path fill="none" stroke="#402736" stroke-width="8" d="M0-12L-13-2l5 11M0-12L13-2 8 9"/><path fill="none" stroke="#cfe8ed" stroke-width="4" d="M0-12L-13-2l5 11M0-12L13-2 8 9"/><rect x="-6" y="-19" width="12" height="10" rx="3" fill="#e16a2f" stroke="#603119" stroke-width="2"/><g id="ghaul"></g></g>
 </g>`,400,285);
 const instruction=quiet?t('Aim with the arrows or tap a nugget. Avoid mines!','用箭头瞄准或点金块，避开黑雷。'):t('Tap to drop. A mine costs one heart.','对准金块下钩，碰到黑雷会扣一颗心。');
 const turn=(n,label)=>act(n,label);
 board(instruction,'',act('drop',scene,'gfield'),(quiet?turn('left',t('‹ Left','‹ 左')):'')+act('drop',t('Lower hook','下钩'),'gmain')+(quiet?turn('right',t('Right ›','右 ›')):''));
 const field=$('.gfield'),lever=$('.gbar .gmain'),arm=$('#gcrane'),hook=$('#ghook'),dashed=$('#gaim'),haul=$('#ghaul'),rope=$('#grope'),fiber=$('#gfiber');
 field.setAttribute('aria-label',instruction);
 goalNote(t('★★★ Mine the crystal and keep both hearts','三星 · 拿到水晶且不掉心'));
 hint(quiet?t('Tap a nugget. The crystal disarms a mine.','点金块下钩，蓝水晶能拆一颗雷。'):t('Tap to dig, tap again to retract. Blue disarms a mine.','点一下下钩，再点收回。蓝水晶能拆一颗雷。'));
 let time=0,l=38,a=0,phase=0,hit=-1,len=0,lives=2,gold=0;
 const update=()=>score('♥'.repeat(lives)+'♡'.repeat(2-lives)+'  '+gold+' / '+goal);
 function aim(){
  let reach=Math.min(187/Math.abs(Math.sin(a)),207/Math.cos(a)),near=reach;
  hit=-1;
  const sin=Math.sin(a),cos=Math.cos(a);
  spots.forEach(({x,y,r,off},j)=>{
   if(off)return;
   const u=x-200,v=y-63,d=u*sin+v*cos,h=u*cos-v*sin;
   if(Math.abs(h)>r||d<=0)return;
   const edge=d-Math.sqrt(r*r-h*h);
   if(edge<near){hit=j;near=edge;reach=d}
  });
  len=reach
 }
 function draw(){
  arm.setAttribute('transform','translate(200 63) rotate('+(-a*180/Math.PI)+')');
  hook.setAttribute('transform','translate(0 '+l+')');
  const path='M0 0V'+(l-15);
  rope.setAttribute('d',path);fiber.setAttribute('d',path);
  dashed.setAttribute('d',phase?'':'M0 48V'+(len-18));
  dashed.setAttribute('stroke',hit<0?'#dbc2a3':spots[hit].bomb?'#ff5d52':'#fffa96')
 }
 function dock(){
  phase=0;haul.replaceChildren();lever.disabled=false;lever.textContent=t('Lower hook','下钩');
  if(!lives||gold===goal){
   field.disabled=lever.disabled=true;
   if(lives)finishGame(t('A full cart!','矿车装满啦！'),1+Number(found)+Number(lives===2));
   else result(t('Out of hearts. Avoid the red guide.','爱心用完了。瞄准线变红时别下钩。'),false);
   return
  }
  if(hit<0)hint(t('Miss! Wait for the gold guide.','抓空啦，等虚线变成金色。'));
  else if(hit===gem)hint(t('Crystal secured!','蓝水晶入袋！'));
  else if(!spots[hit].bomb)hint(t('Got it! Watch for mines.','挖到了！小心黑雷。'));
  aim()
 }
 function collect(){
  phase=2;lever.disabled=true;lever.textContent=t('Reeling…','回收中…');
  if(hit<0)return;
  const o=spots[hit];o.off=true;$('#ore'+hit).style.display='none';
  if(o.bomb){
   lives--;hint(t('Boom! One heart lost.','碰到雷了，扣一颗心！'));
   const flash=$('#boom'+hit);
   if(!quiet){flash.setAttribute('display','inline');delay(()=>flash.setAttribute('display','none'),270)}
  }else{
   gold++;
   if(hit===gem){
    found=true;
    const d=spot=>Math.hypot(spot.x-o.x,spot.y-o.y);
    const nearest=spots.filter(p=>p.bomb&&!p.off).sort((a,b)=>d(a)-d(b))[0];
    if(nearest){
     const j=spots.indexOf(nearest);nearest.off=true;$('#ore'+j).style.display='none';
     const fx=$('#boom'+j);fx.setAttribute('fill','#64ffff');
     if(!quiet){fx.removeAttribute('display');delay(()=>fx.setAttribute('display','none'),410)}
     hint(t('Crystal! Nearest mine cleared.','水晶拆掉了最近的一颗雷！'))
    }
   }
   if(!quiet)haul.innerHTML='<g transform="scale(.78)">'+chunk(0,7,'Trip')+'</g>'
  }
  update()
 }
 function advance(dt){
  if(!phase){time+=dt;a=1.1*Math.sin(time*speed);aim()}
  else if(phase===1){l=Math.min(len,l+330*dt);if(l>=len)collect()}
  else{l=Math.max(38,l-(hit<0||spots[hit].bomb?385:226)*dt);if(l<=38)dock()}
  draw()
 }
 function drop(){
  if(phase===1){hit=-1;collect();return}
  if(ended||phase)return;
  aim();
  if(quiet){collect();dock()}else{phase=1;lever.textContent=t('Retract','收回')}
  draw()
 }
 if(quiet)field.onclick=e=>{
  e.stopPropagation();if(ended)return;
  if(e.detail){
   const r=field.getBoundingClientRect(),x=(e.clientX-r.left)*400/r.width-200,y=(e.clientY-r.top)*285/r.height-63;
   if(y<=0)return;
   a=Math.max(-1.1,Math.min(1.1,Math.atan2(x,y)))
  }
  drop()
 };
 onAction=op=>{
  if(op==='drop'){drop();return}
  a=Math.max(-1.1,Math.min(1.1,a+(op==='left'?-.1:.1)));aim();draw();
  hint(hit<0?t('Empty ground','空地'):spots[hit].bomb?t('Mine ahead!','前方有雷！'):t('Gold ahead!','瞄准了金块！'))
 };
 update();advance(0);if(!quiet)loop(advance)
}
function fish(){
 const regular=choose(t('Bluegill','蓝鳃鱼'),t('Goldfish','小金鱼'),t('Trout','虹鳟'),t('Koi','锦鲤'),t('Golden carp','金鳞鲤王'));
 const tint=choose('#4fbbed','#ffae22','#8fcac6','#fff8dc','#ffcc31'),fin=choose('#28739b','#eb662c','#ce6376','#ea4528','#ef6830');
 const special=t(['Moonfin','Rose carp','Star ray','Blue koi','Aurora carp'],['月光鱼','蔷薇鲤','星斑鱼','琉璃锦鲤','极光龙鲤'])[level];
 let species=regular,rare=false,offTime=0;
 const base=21+level*4;
 let low=base,high=100-base;
 const scene=svg(`<defs>
 <linearGradient id="brook" x2="0" y2="1"><stop stop-color="#11686e"/><stop offset=".47" stop-color="#30c9c0"/><stop offset="1" stop-color="#18759b"/></linearGradient>
 <g id="pad"><ellipse cy="4" rx="18" ry="10" fill="#164d57" opacity=".55"/><path d="M-18 0a18 10 0 1 1 11 9L0 1-12 7Z" fill="#8cce4a" stroke="#246749" stroke-width="2"/><path d="M-12-4Q0-12 11-4" stroke="#ddf383" stroke-width="2" fill="none"/></g>
 <g id="lily"><use href="#pad"/><path fill="#ffabc8" stroke="#923c62" stroke-width="1.4" d="M0 2Q-13 1-14-8L-6-6 0-17 6-6 14-8Q10 1 0 2"/><ellipse cy="-4" rx="5" ry="3" fill="#ffdc55"/></g></defs>
 <path fill="url(#brook)" d="M0 0h400v285H0Z"/>
 ${idx(32).map(k=>`<path d="M${k*109%416-8} ${26+(k*k*7+k*13)%204}q10 -4 20 0t20 0" stroke="#c5ffff" opacity=".36" stroke-width="2" fill="none"/>`).join('')}
 <path fill="#195647" d="M0 0h400v41l-26-6-6-9-47-9-75 8-83-12-64 12-39-5-60 23Z"/>
 ${idx(15).map(k=>`<ellipse cx="${k*29}" cy="${7+9*Math.cos(k*.85)}" rx="${13+k%7}" ry="11" stroke="#484536" stroke-width="2" fill="${['#919578','#d8b68f','#aa977e'][k%3]}"/>`).join('')}
 <path d="M0 0H400V22Q376-1 335 6T239 3Q204-1 141 4T45 12Q9 15 0 27Z" fill="#82c447"/>
 <use href="#pad" x="314" y="43"/><use href="#lily" x="349" y="49"/><use href="#pad" x="375" y="65"/>
 <use href="#lily" x="66" y="199"/><use href="#pad" x="27" y="188"/><use href="#pad" x="41" y="218"/>
 <g stroke="#5d361f" stroke-width="2.5">
 <path fill="#155762" opacity=".45" stroke="none" d="M0 97H98v73H0Z"/>
 ${idx(5).map(k=>`<rect x="${k*20-6}" y="83" width="21" height="69" rx="3" fill="${k%2?'#d89449':'#e9ae60'}"/><path d="M${k*20} 90v47" stroke="#ffce7d"/>`).join('')}
 <path fill="#9f562d" d="M0 151H95v7H0Z"/>
 <path fill="#9c6034" d="M81 84h14v14H81ZM81 147h14v16H81Z"/>
 <g fill="#ffe089"><ellipse cx="88" cy="84" rx="8" ry="4"/><ellipse cx="88" cy="147" rx="8" ry="4"/></g>
 </g>
 <ellipse cx="64" cy="123" rx="25" ry="6" fill="#653931" opacity=".5"/>
 <path d="M56 109v10h12v-10h8v10h10v-13Z" fill="#874522" stroke="#382432" stroke-width="3"/>
 <g transform="translate(35 59) scale(2.4)" shape-rendering="crispEdges">${hikerBody(true)}</g>
 <path d="M72 101Q121 30 168 65" fill="none" stroke="#593421" stroke-width="6" stroke-linecap="round"/>
 <path d="M75 98Q121 31 168 65" fill="none" stroke="#ffd071" stroke-width="2"/>
 <circle cx="77" cy="96" r="6" fill="#ffe0a2" stroke="#512823" stroke-width="3"/>
 <path id="line" stroke="#fffce3" stroke-width="1.75" fill="none"/>
 <g id="catch" transform="translate(308 157)">
 <ellipse cx="3" cy="12" rx="38" ry="13" fill="#104c65" opacity=".36"/>
 <g stroke="#264258" stroke-width="2.4" fill="${fin}" stroke-linejoin="round">
 <path d="M23 0Q42-23 47-13L43 0 47 14Q43 19 23 2M-9-12Q8-33 16-10M-4 10L14 22 16 10"/>
 <path id="scales" d="M-33 1Q-19-29 21-9L32 0Q6 24-23 12Z" fill="${tint}"/>
 <path d="M-25 9Q-9 8 19 5Q-1 17-25 9" fill="#fff6cb" stroke="none"/>
 <path d="M-5 1Q5-8 12 0L5 6Z"/>
 <path d="M-12-11Q-7-4-11 6" fill="none"/>
 <circle cx="-20" cy="-2" r="4" fill="#fff"/><circle cx="-21" cy="-2" r="2.4" stroke="none" fill="#20253d"/>
 <path d="M0-10l5-2M13-6l4-1" stroke="#fffad1" stroke-linecap="round"/>
 </g></g>
 <g id="float" transform="translate(207 133)">
 <ellipse rx="23" ry="7" stroke="#eeffff" fill="none" stroke-width="2"/>
 <path stroke="#483127" stroke-width="3" d="M0 8v-31"/><rect x="-7" y="-16" width="14" height="20" rx="7" fill="#fff9cb" stroke="#64362a" stroke-width="2"/>
 <path d="M-7-7q0-17 7-17t7 17" fill="#e64124"/>
 </g>
 <g id="strike" display="none" transform="translate(207 95)" stroke="#5c310b" stroke-width="3" fill="#ffea54">
 <path d="M-10-27Q0-36 10-27L5-4H-5Z"/><circle cy="5" r="5"/>
 <path d="M-28-15l9 9m39 1 10-11" stroke="#fff6a2" stroke-width="4"/>
 </g>
 <g id="meter" display="none">
 <rect x="30" y="232" width="340" height="23" rx="11" fill="#d36546" stroke="#522f2a" stroke-width="3"/>
 <g id="sweet"><rect x="${30+low*3.4}" y="233" height="21" width="${(high-low)*3.4}" fill="#85df68" stroke="#265b48" stroke-width="2"/>
 <path d="M194 243l5 5 9-11" fill="none" stroke="#23533d" stroke-width="3.5"/></g>
 <path id="needle" d="M-7 224H7L3 233V257H-3V233Z" stroke="#48273b" stroke-width="2.5" fill="#fff"/>
 <rect x="31" y="264" width="338" height="9" fill="#17425a" rx="4"/>
 <rect id="reeled" x="31" y="264" height="9" width="0" fill="#ffda69" rx="4"/></g>`);
 const hook=t('Strike!','提竿！'),cast=t('Cast','抛竿'),reel=t('Hold to reel','按住收线'),ease=t('Let go','松开');
 board(t('Cast, then strike when the float dips and ! appears.','抛竿后等浮漂下沉，出现「！」再提竿。'),species,act('fish',scene,'gfield'),act('lure',t('Use spinner','换亮片'))+act('fish',cast,'gmain')+(quiet?act('loosen',t('Give line','放线')):''));
 const field=$('.gfield'),btn=$('.gbar .gmain'),slack=$('[data-act="loosen"]'),fish=$('#catch'),line=$('#line'),bob=$('#float'),alert=$('#strike'),meter=$('#meter'),needle=$('#needle'),bar=$('#reeled');
 let state='idle',hold=false,timer=0,biteAt=0,phase=0,tension=50,progress=0,pulse=0,advice='',clock=0;
 const lure=$('[data-act=lure]'),band=$('#sweet');
 goalNote(t('★★★ Spinner · outside green ≤ 1 s','三星 · 亮片钓稀有鱼，离开绿区 ≤ 1 秒'));
 function show(el,b){el.setAttribute('display',b?'inline':'none')}
 function label(s){btn.textContent=s;field.setAttribute('aria-label',s)}
 function setLine(x,y){line.setAttribute('d','M168 65Q'+(168+x)/2+' '+(y-14)+' '+x+' '+y)}
 function float(y){bob.setAttribute('transform','translate(207 '+y+')');setLine(207,y-22)}
 function move(x,y){fish.setAttribute('transform','translate('+x+' '+y+')')}
 function reset(message){
  state='idle';stop();lure.hidden=false;hold=false;clock=0;pulse=0;show(alert,false);show(meter,false);show(bob,false);line.setAttribute('d','');move(308,157);
  if(slack)slack.hidden=true;
  label(cast);score(species);if(message)hint(message)
 }
 function feedback(){
  const word=tension<low?t('Too loose! Reel in.','线松了，收线！'):tension>high?t('Too tight! Ease off.','线绷紧了，快放松！'):quiet?t('Reel or give line to stay in green.','交替点收线和放线，保持在绿区。'):t('Hold to reel, release to ease. Stay in green.','按住收线，松开放线，指针留在绿区。');
  if(advice!==word){hint(word);advice=word}
  needle.setAttribute('transform','translate('+(30+3.4*tension)+' 0)');
  bar.setAttribute('width',Math.min(338,progress*338));
  const x=262-133*progress+(quiet?0:Math.sin(phase*3)*17),y=144+(quiet?0:Math.sin(phase*4)*31);
  move(x,y);setLine(x-31,y)
 }
 function fight(dt,pull){
  phase+=dt;
  const offset=rare?Math.sin(phase*(1.45+.21*level))*(9+level):0;
  low=base+offset;high=100-base+offset;
  if(rare)band.setAttribute('transform','translate('+(offset*3.4)+' 0)');
  const drag=quiet?0:Math.sin(phase*(2.3+level*.6))*(4+level*3)+Math.cos(phase*4)*level;
  tension+=dt*((pull?1:-1)*(quiet?31:32+level*7)+drag);
  if(tension<=0||tension>=100){
   reset(tension<=0?t('The fish slipped away. Cast again.','线太松，鱼溜了。再抛一次吧。'):t('Line snapped! Release sooner.','线断了！下次早点松开。'));return
  }
  if(tension>=low&&tension<=high)progress+=dt/(quiet?1.25+level*.35:2.4+.75*level);else offTime+=dt;
  feedback();
  if(progress>=1){state='done';hold=false;show(meter,false);field.disabled=btn.disabled=true;if(slack)slack.hidden=true;
   finishGame(t('Landed '+species+'! Outside green ','钓到'+species+'！离开绿区 ')+offTime.toFixed(1)+t(' s',' 秒'),1+Number(rare)+Number(offTime<=1))}
 }
 function tick(dt){
  if(state==='idle')return;
  if(state==='reel'){if(!hold&&!pulse&&!phase&&timer<1){timer+=dt;return}fight(dt,hold||pulse>0);pulse=Math.max(0,pulse-dt);return}
  timer+=dt;
  if(state==='wait'){
   const left=biteAt-timer;
   if(!quiet){
    move(283-40*timer/biteAt,151+Math.sin(timer*5)*10);
    float(133+Math.sin(timer*6)*2+(level>0&&Math.abs(left-.65)<.12?8:0)+(level>2&&Math.abs(left-1.32)<.11?7:0))
   }
   if(left<=0){state='bite';timer=0;float(151);show(alert,true);label(hook);hint(t('Bite! Strike now!','咬钩了，快提竿！'))}
  }else if(!quiet&&timer>choose(2,1.65,1.35,1.05,.82))reset(t('Too late! Try again.','提竿慢了，鱼跑啦。再来一次。'))
 }
 onAction=op=>{
  if(state==='idle'){
   if(op==='lure'){
    rare=!rare;species=rare?special:regular;
    lure.textContent=rare?t('Use rice','换米饵'):t('Use spinner','换亮片');
    $('#scales').setAttribute('fill',rare?['#ddbdff','#f67fb2','#bcb5fb','#68f0ea','#f4b0fa'][level]:tint);
    reset(rare?t('Spinner: follow the moving green zone. Strike on !','亮片吸引稀有鱼，绿区会移动。看见「！」再提竿。'):t('Rice: fixed green zone. Strike on !','米饵的绿区固定。出现「！」再提竿。'));return
   }
   if(op!=='fish')return;
   lure.hidden=true;low=base;high=100-base;band.removeAttribute('transform');offTime=0;
   state='wait';timer=0;biteAt=1.55+Math.random()*1.1;
   show(bob,true);float(133);label(t('Wait…','等咬钩…'));hint(t('Wait for ! A twitch can be a nibble.','等「！」出现再提竿，轻晃只是试探。'));
   if(quiet)delay(()=>tick(4),1000);else loop(tick,()=>state!=='idle');
  }else if(state==='wait'){
   if(!quiet)reset(t('Too early! Wait for !','提早了！等「！」出现再点。'))
  }else if(state==='bite'){
   state='reel';show(bob,false);show(alert,false);show(meter,true);if(slack)slack.hidden=false;
   tension=50;timer=progress=phase=pulse=0;hold=false;advice='';feedback();label(quiet?t('Reel in','收线'):reel)
  }else if(state==='reel'){
   if(quiet)fight(.24,op==='fish');
   else if(!hold&&clock===0)pulse=.23
  }
 };
 for(const el of [btn,field]){
  if(quiet)break;
  el.oncontextmenu=e=>e.preventDefault();
  const press=()=>{if(state==='reel'&&!ended){hold=true;clock=performance.now();label(ease)}};
  const release=()=>{if(hold){if(performance.now()-clock<110)pulse=.15;hold=false;if(state==='reel')label(reel)}};
  el.onpointerdown=e=>{
   if(state!=='reel'||ended||e.button!==0||hold)return;
   el.setPointerCapture(e.pointerId);press()
  };
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=el.onblur=release;
  el.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&state==='reel'){e.preventDefault();if(!e.repeat)press()}};
  el.onkeyup=e=>{if(e.key===' '||e.key==='Enter')release()};
 }
 reset()
}
function parkDrive(){
 // Park Drive: gentle, untimed driving. All feedback is visual.
 const W=480,H=320,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const levels=[
  {route:[[56,244],[160,244],[280,244],[420,244]],width:72,obstacles:[],name:t('Garden lane','林荫直道')},
  {route:[[58,258],[180,258],[320,258],[412,210],[412,132],[412,62]],width:70,obstacles:[],name:t('A gentle turn','转弯练习')},
  {route:[[52,260],[155,260],[155,162],[300,162],[300,65],[423,65]],width:66,obstacles:[{x:232,y:180,r:10}],name:t('Lakeside bends','湖边弯道')},
  {route:[[54,260],[145,260],[225,220],[225,115],[330,74],[425,74],[425,165],[425,260]],width:64,obstacles:[{x:225,y:163,r:11},{x:377,y:87,r:10}],name:t('Flower avenue','花园绕行')},
  {route:[[54,264],[150,264],[150,184],[65,138],[65,60],[207,60],[298,116],[412,116],[412,250],[304,250]],width:62,obstacles:[{x:150,y:218,r:10},{x:242,y:90,r:10},{x:412,y:188,r:11}],name:t('A park tour','公园巡游')}
 ];
 const course=levels[level],route=course.route,checks=route.slice(1,-1),goal=route.at(-1),last=route.at(-2);
 const parkAngle=Math.atan2(goal[1]-last[1],goal[0]-last[0]),maxSpeed=choose(72,76,80,84,88);
 const guide=t('Hold Gas to drive, brake to stop or reverse. Pass each marker, then park.','按住油门前进，刹停后长按可倒车。依次过路标，再停进 P 位。');
 const quietGuide=t('Step mode: tap the controls to move or turn a little. Tap Brake to stop.','步进模式：点按按钮前进或转向一小步，点「刹车」停稳。');
 const startLabel=t('Start driving','开始驾驶'),pauseLabel=t('Pause','暂停'),resumeLabel=t('Resume','继续驾驶');
 board(quiet?quietGuide:guide,'',`<style>
#cabinplay .game4{display:block;grid-template-columns:none;padding:0;gap:0;width:100%;max-width:none;background:#b9d99c;touch-action:none}
#cabinplay .game4 canvas{display:block;width:100%;height:auto;aspect-ratio:3/2;outline-offset:-3px}
#cabinplay .game4+.gbar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin-top:9px}
#cabinplay .game4+.gbar .dmove{min-height:48px;padding:6px 3px;touch-action:none;-webkit-touch-callout:none;font-size:14px}
#cabinplay .game4+.gbar .dmode{grid-column:span 2;min-height:40px}
#cabinplay .game4+.gbar .dmove[aria-pressed=true]{background:#27725b;color:#fff9e7}
#cabinplay:has(.game4) .gline{align-items:flex-start;font-size:13px;gap:6px}
#cabinplay:has(.game4) #gscore{padding:5px 7px;white-space:pre-line;font-size:12px;text-align:center}
@media(max-height:520px){#cabinplay .game4{max-width:min(100%,480px);margin:auto}#cabinplay .game4+.gbar .dmove{min-height:42px}}
</style><canvas id="drivecanvas" width="960" height="640" tabindex="0" role="img" aria-label="${t('Park driving course. Use the keyboard or the controls below.','公园驾驶路线。可用键盘或下方按钮驾驶。')}"></canvas>`,
 act('dleft',t('◀ Left','◀ 左转'),'dmove')+act('dright',t('Right ▶','右转 ▶'),'dmove')+act('dgas',t('↑ Gas','↑ 油门'),'dmove')+act('dbrake',t('↓ Brake','↓ 刹车'),'dmove')+
 act('drive',startLabel,'gmain dmode')+act('drecover',t('Back to marker','回到路标'),'dmode'));
 const canvas=$('#drivecanvas'),field=$('.game4'),play=$('[data-act="drive"]'),recover=$('[data-act="drecover"]');
 const ctx=canvas.getContext('2d'),buttons=$$('.dmove');
 if(!ctx){hint(t('This browser cannot display the driving canvas. Try another browser.','当前浏览器无法显示驾驶画面，请换一个浏览器再试。'));onAction=()=>{};play.disabled=true;recover.disabled=true;return}
 const car={x:route[0][0],y:route[0][1],a:Math.atan2(route[1][1]-route[0][1],route[1][0]-route[0][0]),v:0,steer:0};
 const keys=new Set(),pointers=new Map(),pulse={dleft:0,dright:0,dgas:0,dbrake:0};
 let state='ready',at=0,parked=0,brakeRest=0,bumps=0,cooldown=0,notice='',noticeTime=0,lastHint='',lastScore='';
 let anchor={x:car.x,y:car.y,a:car.a};
 const actions={ArrowLeft:'dleft',a:'dleft',A:'dleft',ArrowRight:'dright',d:'dright',D:'dright',ArrowUp:'dgas',w:'dgas',W:'dgas',ArrowDown:'dbrake',s:'dbrake',S:'dbrake'};
 const held=op=>keys.has(op)||[...pointers.values()].includes(op)||pulse[op]>0;
 const aligned=()=>Math.abs(Math.sin(car.a-parkAngle))<=.5;
 // Pick from open stretches of road. Parcels never cover a checkpoint or obstacle.
 const parcels=shuffle(route.slice(1).map(([x,y],j)=>{
  const [a,b]=route[j],d=Math.hypot(y-b,x-a),side=level?rand(2)?13:-13:0;
  return {x:(x+a)/2+side*(y-b)/d,y:(y+b)/2-side*(x-a)/d}
 }).filter(p=>course.obstacles.every(o=>Math.hypot(o.x-p.x,o.y-p.y)>o.r+26))).slice(0,choose(1,2,2,3,4));
 let collected=0;
 goalNote(t('★★★ All gifts, no bumps','三星 · 收齐包裹且零碰撞'));
 function announce(s){if(s!==lastHint){lastHint=s;hint(s)}}
 function feedback(s,seconds=2.2){notice=s;noticeTime=seconds;announce(s)}
 function release(){keys.clear();pointers.clear();for(const k in pulse)pulse[k]=0;buttons.forEach(b=>b.setAttribute('aria-pressed','false'))}
 function controls(){buttons.forEach(b=>b.setAttribute('aria-pressed',String(held(b.dataset.act))))}
 function roadDistance(x,y){
  let best=Infinity;
  for(let j=1;j<route.length;j++){
   const a=route[j-1],b=route[j],dx=b[0]-a[0],dy=b[1]-a[1],u=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy),0,1);
   best=Math.min(best,Math.hypot(x-a[0]-u*dx,y-a[1]-u*dy))
  }
  return best
 }
 function update(){
  const speed=Math.round(Math.abs(car.v)*.45),s=at+' / '+checks.length+' '+t('markers','路标')+'\n'+(car.v<-.8?'R · ':'')+speed+' km/h';
  if(s!==lastScore){lastScore=s;score(s)}
  if(state==='pause'){announce(t('Paused. Resume when you are ready.','已暂停，准备好再继续。'));return}
  if(state!=='run'||noticeTime>0)return;
  if(at<checks.length)announce(t('Next: marker '+(at+1)+'. Take your time.','下一站：'+(at+1)+' 号路标，慢慢开就好。'));
  else if(Math.hypot(car.x-goal[0],car.y-goal[1])<30){
   if(!aligned())announce(t('Line up with the parking bay. Reverse if you need to.','把车身对齐车位，可慢慢倒车调整。'));
   else announce(t('Brake and stop inside the green bay.','踩住刹车，在绿色车位里停稳。'))
  }else announce(t('All markers visited. Drive to P and park.','路标已全部通过，开到 P 车位并停稳。'))
 }
 function path(){ctx.beginPath();route.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]))}
 function roundRect(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}}
 function draw(){
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,H);ctx.fillStyle='#b9d99c';ctx.fillRect(0,0,W,H);
  // Static scenery is quiet in both modes; only the player's car moves.
  for(let j=0;j<42;j++){
   const x=18+(j*79)%444,y=18+(j*47)%284;
   if(roadDistance(x,y)<course.width/2+14)continue;
   ctx.fillStyle=j%4===0?'#7ba77d':'#96bc82';ctx.beginPath();ctx.arc(x,y,j%4===0?11:5,0,Math.PI*2);ctx.fill();
   if(j%4===0){ctx.fillStyle='#dfedb7';ctx.beginPath();ctx.arc(x-3,y-4,5,0,Math.PI*2);ctx.fill()}
   else{ctx.fillStyle=j%3?'#fff2d7':'#e5aeb8';ctx.fillRect(x-2,y-2,4,4)}
  }
  ctx.lineJoin=ctx.lineCap='round';path();ctx.strokeStyle='#8da97c';ctx.lineWidth=course.width+8;ctx.stroke();path();ctx.strokeStyle='#eee0c5';ctx.lineWidth=course.width;ctx.stroke();
  path();ctx.setLineDash([10,11]);ctx.lineWidth=2;ctx.strokeStyle='#cbbd9b';ctx.stroke();ctx.setLineDash([]);
  ctx.lineWidth=1.3;ctx.font='600 12px system-ui';ctx.textAlign='left';ctx.fillStyle='#365744';ctx.fillText((level+1)+' · '+course.name,14,20);
  ctx.save();ctx.translate(goal[0],goal[1]);ctx.rotate(parkAngle);ctx.lineWidth=2;
  roundRect(-25,-18,50,36,5,at===checks.length?'#82bd91':'#a8c8a0','#4e8666');
  ctx.setLineDash([5,4]);roundRect(-22,-15,44,30,3,null,'#faffec');ctx.setLineDash([]);
  ctx.fillStyle='#fffdf0';ctx.font='800 20px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('P',0,1);ctx.restore();
  checks.forEach((p,j)=>{
   ctx.beginPath();ctx.arc(p[0],p[1],j===at?16:12,0,Math.PI*2);ctx.fillStyle=j<at?'#91c8a4':j===at?'#fff1a9':'#f9f2df';ctx.fill();ctx.lineWidth=j===at?3:1.5;ctx.strokeStyle=j<at?'#4f8e6c':j===at?'#b8913c':'#b8b197';ctx.stroke();
   ctx.fillStyle='#365744';ctx.font='800 13px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(j<at?'✓':String(j+1),p[0],p[1]+1)
  });
  for(const p of parcels)if(!p.taken){
   ctx.save();ctx.translate(p.x,p.y);ctx.lineWidth=2;
   roundRect(-10,-9,20,18,3,'#ffcf52','#7a3f2b');roundRect(-12,-10,24,6,2,'#fff1a0','#7a3f2b');
   ctx.fillStyle='#da4441';ctx.fillRect(-2,-10,5,19);
   ctx.beginPath();ctx.arc(-4,-13,4,0,Math.PI*2);ctx.arc(4,-13,4,0,Math.PI*2);ctx.fill();ctx.restore()
  }
  ctx.fillStyle='#5a3922';ctx.textAlign='right';ctx.fillText(t('Gifts ','包裹 ')+collected+'/'+parcels.length+t(' · Bumps ',' · 碰撞 ')+bumps,465,20);
  course.obstacles.forEach(o=>{
   ctx.beginPath();ctx.arc(o.x,o.y,o.r+2,0,Math.PI*2);ctx.fillStyle='#b88f68';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#795e48';ctx.stroke();
   ctx.beginPath();ctx.arc(o.x,o.y-1,o.r-2,0,Math.PI*2);ctx.fillStyle='#6d9e70';ctx.fill();
   ctx.fillStyle='#edbac2';ctx.beginPath();ctx.arc(o.x-3,o.y-3,3,0,Math.PI*2);ctx.arc(o.x+4,o.y+1,3,0,Math.PI*2);ctx.fill()
  });
  ctx.save();ctx.translate(car.x,car.y);ctx.rotate(car.a);ctx.lineWidth=1.2;
  roundRect(-11,-8,23,17,5,'#49644655');
  for(const x of [-7,6]){roundRect(x-3,-9,6,4,1.4,'#37483e');roundRect(x-3,5,6,4,1.4,'#37483e')}
  roundRect(-13,-7,26,14,4,'#e8e7cf',cooldown>0?'#b78b60':'#426c5b');
  roundRect(-5,-5.5,13,11,3,'#72a69c','#426c5b');
  roundRect(3,-4.5,4,9,1.2,'#cae5df');roundRect(-5,-4,3,8,1.2,'#b6d7cd');
  ctx.fillStyle='#fff6bb';ctx.fillRect(11,-5.5,2,3);ctx.fillRect(11,2.5,2,3);ctx.fillStyle='#d18b85';ctx.fillRect(-13,-5,2,2.5);ctx.fillRect(-13,2.5,2,2.5);
  ctx.restore();
  if(state==='ready'||state==='pause'){
   ctx.lineWidth=1;roundRect(118,28,244,32,10,'#fff9e9ee','#a0b58f');ctx.font='700 13px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#365744';ctx.fillText(state==='pause'?t('Paused','已暂停'):t('Ready for a gentle drive?','准备好，慢慢开一圈吧'),240,45)
  }
  update()
 }
 function finish(){
  state='done';release();play.disabled=true;recover.disabled=true;buttons.forEach(b=>b.disabled=true);
  finishGame(t('Parked! Gifts ','停稳啦！包裹 ')+collected+'/'+parcels.length,1+Number(!bumps)+Number(collected===parcels.length))
 }
 function advance(dt){
  if(state!=='run'||ended)return;
  const steps=Math.max(1,Math.ceil(dt/.018)),h=dt/steps;
  for(let j=0;j<steps&&!ended;j++){
   cooldown=Math.max(0,cooldown-h);noticeTime=Math.max(0,noticeTime-h);
   const gas=held('dgas'),brake=held('dbrake'),steer=Number(held('dright'))-Number(held('dleft'));
   car.steer+=(steer-car.steer)*Math.min(1,h*9);
   if(brake){
    if(car.v>0){car.v=Math.max(0,car.v-138*h);brakeRest=0}
    else if(car.v<-.1||brakeRest>=.9)car.v=Math.max(-30,car.v-42*h);
    else brakeRest+=h
   }else{
    brakeRest=0;
    if(gas)car.v=Math.min(maxSpeed,car.v+66*h);
    else car.v=Math.sign(car.v)*Math.max(0,Math.abs(car.v)-23*h)
   }
   if(roadDistance(car.x,car.y)>course.width/2)car.v*=Math.max(0,1-h*2.8);
   car.a+=car.steer*clamp(car.v*.029,-1.35,2.2)*h;
   const nx=car.x+Math.cos(car.a)*car.v*h,ny=car.y+Math.sin(car.a)*car.v*h;
   const hit=nx<14||nx>W-14||ny<14||ny>H-14||course.obstacles.some(o=>Math.hypot(nx-o.x,ny-o.y)<o.r+11);
   if(hit){
    car.v=0;car.steer=0;
    if(!cooldown){bumps++;cooldown=1.2;feedback(t('A soft bump. Steer away or reverse; you can keep going.','轻轻碰到了，转向或倒一点就能继续。'),2.8)}
   }else{car.x=nx;car.y=ny}
   for(const p of parcels)if(!p.taken&&Math.hypot(car.x-p.x,car.y-p.y)<19){
    p.taken=true;collected++;
    feedback(t('Picked up a gift! ','捡到包裹！')+collected+'/'+parcels.length,1.1)
   }
   if(at<checks.length&&Math.hypot(car.x-checks[at][0],car.y-checks[at][1])<25){
    const p=checks[at],next=route[at+2];at++;anchor={x:p[0],y:p[1],a:Math.atan2(next[1]-p[1],next[0]-p[0])};
    feedback(at===checks.length?t('All markers! Finish with a gentle stop in P.','路标全部通过！开到 P 车位停稳。'):t('Marker '+at+' complete.','通过 '+at+' 号路标。'),1.1)
   }
   const inBay=at===checks.length&&Math.hypot(car.x-goal[0],car.y-goal[1])<18&&aligned()&&Math.abs(car.v)<7;
   parked=inBay?parked+h:0;
   if(inBay&&(quiet||parked>=.65)){car.v=0;draw();finish();break}
   for(const op in pulse)pulse[op]=Math.max(0,pulse[op]-h)
  }
  controls();if(!ended)draw()
 }
 function begin(){
  if(state==='done')return;state='run';play.textContent=pauseLabel;noticeTime=0;
  if(!quiet){cancelAnimationFrame(frame);loop(advance,()=>state==='run')}
  draw()
 }
 function pause(){
  release();if(state!=='run')return;state='pause';cancelAnimationFrame(frame);frame=0;play.textContent=resumeLabel;draw()
 }
 function smallStep(op){
  if(state==='pause'||ended)return;if(state==='ready')begin();release();
  if(op==='dleft'||op==='dright'){
   // Reduced-motion mode allows a small steering adjustment while stationary.
   car.a+=(op==='dleft'?-1:1)*.24;car.steer=0;
   if(Math.abs(car.v)>2){keys.add('dgas');advance(.16);keys.clear()}else{advance(0);draw()}
  }else if(op==='dbrake'){car.v=0;car.steer=0;advance(.12)}
  else{keys.add('dgas');advance(.32);keys.clear()}
  controls()
 }
 function resetToMarker(){
  release();car.x=anchor.x;car.y=anchor.y;car.a=anchor.a;car.v=car.steer=parked=brakeRest=0;cooldown=0;
  feedback(t('Back on the route. Your visited markers are kept.','已回到路标，已经过的路标会保留。'));draw()
 }
 onAction=op=>{
  if(op==='drive'){if(state==='run')pause();else begin();return}
  if(op==='drecover'){resetToMarker();return}
  if(!Object.hasOwn(pulse,op))return;
  if(quiet){smallStep(op);return}
  if(state==='pause')return;if(state==='ready')begin();pulse[op]=.18;controls()
 };
 for(const b of buttons){
  b.setAttribute('aria-pressed','false');
  b.oncontextmenu=e=>e.preventDefault();
  b.onpointerdown=e=>{
   if(quiet||ended||state==='pause'||e.button!==0)return;e.preventDefault();
   if(state==='ready')begin();pulse[b.dataset.act]=.12;pointers.set(e.pointerId,b.dataset.act);b.setPointerCapture(e.pointerId);controls()
  };
  b.onclick=e=>{if(!quiet&&e.detail)e.stopPropagation()};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{pointers.delete(e.pointerId);controls()}
 }
 function keydown(e){
  if(ended||e.altKey||e.ctrlKey||e.metaKey||e.target?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName||''))return;
  const op=actions[e.key];
  if(op){e.preventDefault();e.stopPropagation();if(state==='pause')return;if(quiet){if(!e.repeat)smallStep(op)}else{if(state==='ready')begin();keys.add(op);controls()}}
  else if(e.key===' '&&e.target===canvas){e.preventDefault();e.stopPropagation();if(!e.repeat)onAction('drive')}
 }
 function keyup(e){const op=actions[e.key];if(op){keys.delete(op);controls()}}
 function hidden(){if(document.hidden)pause()}
 document.addEventListener('keydown',keydown);document.addEventListener('keyup',keyup);document.addEventListener('visibilitychange',hidden);window.addEventListener('blur',pause);
 canvas.onpointerdown=()=>canvas.focus({preventScroll:true});
 detach=()=>{
  document.removeEventListener('keydown',keydown);document.removeEventListener('keyup',keyup);document.removeEventListener('visibilitychange',hidden);window.removeEventListener('blur',pause);
  release();canvas.onpointerdown=null;for(const b of buttons)b.onpointerdown=b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.oncontextmenu=null
 };
 draw()
}
function cloudRescue(){
 const goal=choose(4,6,8,10,12),speed=choose(87,104,117,135,150),gap=choose(175,162,157,153,149);
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),planeX=76,need=choose(2,2,3,3,4);
 const guide=t('Drag or use ↑ ↓. Rescue pets. Dodge storms. Two stars give a shield.','上下拖动或按 ↑ ↓ 救小动物。躲开雷云，集 2 星得护盾。');
 const quietGuide=t('Adjust height, then advance. 2 stars shield one storm.','调好高度后点「前进」。救小动物，集 2 星可挡一次雷。');
 const launchLabel=t('Take off','起飞救援'),pauseLabel=t('Pause','暂停'),resumeLabel=t('Resume','继续飞行'),crossLabel=t('Advance','前进');
 let height=1;
 const rings=idx(goal+need+1).map((_,j)=>{
  const shift=!j?1:rand(3);
  if(j)height=height===1?rand(2)*2:level>=2&&rand(2)?2-height:1;
  const risk=(height+1+rand(2))%3;
  return {x:308+j*gap,pet:height,storm:!j||(!level&&j%3===2)?-1:risk,star:j%2===1?3-risk-height:-1,dy:0,kind:shift}
 });
 const lane=k=>53+78*k;
 const column=r=>`<g transform="translate(0 ${lane(r.pet)})"><use href="#rescue" color="${['#ffaf68','#fff9eb','#ffe15a'][r.kind]}"/><use href="#ears${r.kind}"/></g>`+
  (r.storm<0?'':`<use href="#storm" y="${lane(r.storm)}"/>`)+(r.star<0?'':`<use href="#lucky" y="${lane(r.star)}"/>`);
 const scene=svg([
 '<defs><linearGradient id="psky" x2="0" y2="1"><stop stop-color="#74c9f3"/><stop offset=".73" stop-color="#c8f1ff"/><stop offset="1" stop-color="#fff5c5"/></linearGradient>',
 '<linearGradient id="phill" x2="0" y2="1"><stop stop-color="#b7dd6d"/><stop offset="1" stop-color="#73b94c"/></linearGradient>',
 '<g id="pcloud"><path d="M-36 8q-12-15 6-19q5-14 21-10q13-16 30 0q16-2 19 11q17 4 11 18Z" fill="#fbffff"/><path d="M-27 9H43" stroke="#b9dfe8" stroke-width="2.5" stroke-linecap="round"/></g>',
 '<g id="rescue" stroke-linecap="round" stroke-linejoin="round"><circle r="26" fill="#d5fff9" fill-opacity=".7" stroke="#349eae" stroke-width="2"/><path d="M-22 0Q-21-17-6-21M19 10l-4 5" stroke="white" stroke-width="3.4" fill="none"/><ellipse cy="4" rx="15" ry="13" fill="currentColor" stroke="#6e3926" stroke-width="1.9"/><path d="M-6 2v3M6 2v3M-2 8q2 3 4 0" stroke="#61322b" stroke-width="2.5" fill="none"/><path d="M-11 8h3M8 8h3" stroke="#f68983" stroke-width="2.8"/></g>',
 '<g stroke="#6e3926" stroke-width="1.8" stroke-linejoin="round"><path id="ears0" d="M-14 1l-2-16 11 7M14 1l2-16-11 7" fill="#ffaf68"/><path id="ears1" d="M-10-6Q-16-20-10-19Q-6-19-4-8M10-6Q16-20 10-19Q6-19 4-8" fill="#fff9eb"/><path id="ears2" d="M-4 6l4-3 4 3-4 4ZM-3-8l-2-6 5 3 4-3-1 6" fill="#ff9338"/></g>',
 '<g id="storm"><path d="M-19 11q-13-3-7-16 4-7 11-6 10-22 27-4 15-1 15 13 7 11-9 13Z" fill="#63538e" stroke="#382e56" stroke-width="2.5"/><path d="M-20-7q4-3 7-2 7-13 18-9" stroke="#a798d5" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-13-4l7 4M13-4L6 0" stroke="white" stroke-width="3"/><path d="M-2 4h10l-8 9h7l-15 13 4-10h-6Z" fill="#ffe346" stroke="#542c72" stroke-width="1.7"/></g>',
 '<g id="lucky"><circle r="23" fill="#fffcd9" opacity=".66"/><path d="M0-18l5 11 13 2-9 9 2 13-11-6-11 6 2-13-9-9 13-2Z" fill="#ffcf34" stroke="#b36b11" stroke-width="2"/><path d="M-10-2l7-2 3-7" fill="none" stroke="#fff6af" stroke-width="3"/></g></defs>',
 '<rect width="400" height="270" fill="url(#psky)"/><circle cx="344" cy="38" r="23" fill="#fff2b1" opacity=".9"/><circle cx="344" cy="38" r="32" fill="none" stroke="#fff7d3" stroke-width="2" opacity=".65"/>',
 '<g id="pclouds" opacity=".89"><use href="#pcloud" transform="translate(64 42) scale(.82)"/><use href="#pcloud" transform="translate(215 89) scale(.56)"/><use href="#pcloud" transform="translate(324 62) scale(.8)"/><use href="#pcloud" transform="translate(464 42) scale(.82)"/><use href="#pcloud" transform="translate(615 89) scale(.56)"/><use href="#pcloud" transform="translate(724 62) scale(.8)"/></g>',
 '<path fill="#8bbec2" d="M0 222l74-46 47 32 70-45 90 55 57-42 62 36v58H0Z"/><path fill="#e3f3df" d="M55 188l19-12 23 16-18-6-8 5-7-5ZM168 179l23-16 31 19-22-8-8 6-10-6Z"/>',
 '<path fill="#9fcf83" d="M0 230Q54 198 129 225T264 228T400 211V270H0Z"/><path fill="url(#phill)" d="M0 241Q83 220 172 246T400 233V270H0Z"/>',
 '<path d="M0 255Q86 243 172 259T400 249" fill="none" stroke="#dfef9b" stroke-width="4"/>',
 idx(15).map(j=>'<g transform="translate('+(12+j*29)%400+' '+(249+j*13%17)+')"><path d="M0 6v-9" stroke="#538b45" stroke-width="1.8"/><circle cy="-4" r="2.7" fill="'+(j%3?'#fff6bc':'#f9a9a2')+'"/></g>').join(''),
 '<g id="pwind" opacity=".45" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><path d="M5 80h26m10 0h9M142 119h24m8 0h7M270 158h30m10 0h6M375 110h20"/></g>',
 '<path id="ptrail" stroke="#fffdf1" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 5" fill="none"/>',
 '<g id="prings">'+rings.map((r,j)=>'<g id="pr'+j+'">'+column(r)+'</g>').join('')+'</g>',
 '<g id="paper"><circle id="bubble" r="26" fill="#93f4f9" opacity=".86" stroke="white" stroke-width="3" display="none"/><path d="M-23-13L24 0-18 15-9 2Z" fill="#fffdf4" stroke="#375f79" stroke-width="1.9" stroke-linejoin="round"/><path d="M-9 2L24 0-16 6-18 15Z" fill="#9cd5ed" stroke="#375f79" stroke-width="1.4" stroke-linejoin="round"/><path d="M-23-13L-9 2 24 0" fill="none" stroke="#769eaf" stroke-width="1.2"/><path d="M-16-8L7-2" stroke="white" stroke-width="1.8" stroke-linecap="round"/></g>',
 '<g id="pburst" display="none"><path d="M-12-10l-6-7m29 7 6-7M-15 4l-9 1m38-1 8 1" fill="none" stroke="#fff6b0" stroke-width="3" stroke-linecap="round"/><text id="pbonus" text-anchor="middle" y="-24" font-size="21" font-weight="900" fill="#fff7ac" stroke="#9f732b" stroke-width="2.4" paint-order="stroke">+1</text></g>',
 '<rect x="24" y="255" width="352" height="7" rx="3.5" fill="#426e4a" opacity=".48"/><rect id="pdist" x="24" y="255" width="0" height="7" rx="3.5" fill="#ffe581"/>'
 ].join(''),400,270);
 board(quiet?quietGuide:guide,'', '<style>#cabinplay .game5{touch-action:none;cursor:ns-resize;-webkit-touch-callout:none}#cabinplay .game5 .gscene{pointer-events:none}#cabinplay .game5+.gbar button{min-height:44px}#cabinplay .game5+.gbar .gmain{min-width:44%}#cabinplay .game5+.gbar .pmove{min-width:19%;font-size:20px}#plives{display:block;text-align:center;color:#bd3839;letter-spacing:2px;line-height:1.1}#pcount{display:block;text-align:center}@media(max-height:520px){#cabinplay .game5{max-width:min(100%,max(200px,calc(148dvh - 343px)))}}</style>'+scene,act('up','↑','pmove')+act('launch',launchLabel,'gmain')+act('down','↓','pmove'));
 const field=$('.game5'),button=$('[data-act="launch"]'),paper=$('#paper'),clouds=$('#pclouds'),wind=$('#pwind'),trail=$('#ptrail'),burst=$('#pburst'),bonus=$('#pbonus'),progress=$('#pdist');
 const gates=rings.map((_,j)=>$('#pr'+j));
 let stars=0,shield=false;
 goalNote(t('★★★ Rescue + collect ','三星 · 完成救援并收集 ')+need+t(' stars',' 颗星'));
 field.setAttribute('tabindex','0');field.setAttribute('role','group');field.setAttribute('aria-label',quiet?quietGuide:guide);
 $('[data-act="up"]').setAttribute('aria-label',t('Fly higher','向上飞'));
 $('[data-act="down"]').setAttribute('aria-label',t('Fly lower','向下飞'));
 let state='ready',y=132,target=132,angle=0,dir=0,distance=0,at=0,count=0,lives=3,flash=0,clock=0,history=idx(12).map(()=>132);
 const limit=n=>clamp(n,28,235);
 function update(){
  $('#gscore').innerHTML='<span id="plives" aria-label="'+t('Hearts left','剩余爱心')+': '+lives+'">'+'♥'.repeat(lives)+'♡'.repeat(3-lives)+'</span><span id="pcount">'+count+'/'+goal+' · ★ '+stars+'</span>';
  progress.setAttribute('width',352*at/rings.length);
  $('#bubble').setAttribute('display',shield?'inline':'none')
 }
 function draw(){
  paper.setAttribute('transform','translate('+planeX+' '+y.toFixed(1)+') rotate('+angle.toFixed(1)+')');
  clouds.setAttribute('transform','translate('+(-distance*.12%400).toFixed(1)+' 0)');
  wind.setAttribute('transform','translate('+(-distance*.22%40).toFixed(1)+' 0)');
  trail.setAttribute('d',quiet?'':'M'+(planeX-18)+' '+y.toFixed(1)+history.map((h,j)=>' L'+(planeX-20-j*5)+' '+h.toFixed(1)).join(''));
  rings.forEach((r,j)=>{
   const x=quiet?267+(j-at)*gap:r.x-distance;
   const visible=x>=-35&&x<=435&&(!quiet||j===at);
   if(visible!==r.visible){gates[j].setAttribute('display',visible?'inline':'none');r.visible=visible}
   if(visible)gates[j].setAttribute('transform','translate('+x.toFixed(1)+' '+r.dy.toFixed(1)+')')
  });
  if(flash>0){burst.setAttribute('display','inline');burst.setAttribute('transform','translate('+(planeX+25)+' '+limit(y-12)+')');burst.setAttribute('opacity',Math.min(1,flash*2))}
  else burst.setAttribute('display','none')
 }
 function finish(win){
  state='done';dir=0;button.disabled=true;$$('.pmove').forEach(b=>b.disabled=true);
  if(win)finishGame(t('Everyone is safe!','救援成功，平安返航！'),1+Number(stars>0)+Number(stars>=need));
  else result(!lives?t('Storm damage. Collect two stars for cover.','遇到雷云啦，试试先攒护盾。'):t('Out of sky. Aim for more pets.','已到终点，下一次优先救小动物。'),false)
 }
 function pass(){
  const r=rings[at];if(!r||ended)return;
  const near=(k,w)=>k>=0&&Math.abs(y-r.dy-lane(k))<=w;
  bonus.setAttribute('fill','#fff7ac');
  if(near(r.pet,32-level)){
   count++;bonus.textContent='+1';hint(t('Rescued!','救到了！')+' '+(rings.length-at-1)+t(' routes left.',' 段航线可飞。'))
  }else if(near(r.star,28)){
   stars++;bonus.textContent='★';if(!(stars%2))shield=true;
   hint(shield?t('Shield ready!','护盾亮起，可挡一次雷。'):t('One more star for a shield.','再收一颗星就有护盾。'))
  }else if(near(r.storm,27)){
   if(shield){shield=false;bonus.textContent='✓';hint(t('Shield blocked a storm!','护盾挡住了雷云！'))}
   else{lives--;bonus.textContent='−♥';bonus.setAttribute('fill','#ffdcda');hint(t('Storm! Watch the purple clouds.','碰到雷云，避开紫色云朵。'))}
  }else{bonus.textContent='';hint(t('Gliding. Keep an eye on the bubbles.','滑翔中，靠近小动物的泡泡。'))}
  gates[at].setAttribute('opacity','.25');
  flash=.55;at++;update();
  if(count>=goal)finish(true);else if(!lives||at>=rings.length)finish(false)
 }
 function tick(dt){
  if(state!=='run')return;
  // Integrate in small steps so a delayed animation frame never skips a ring.
  const steps=Math.max(1,Math.ceil(dt/.025)),h=dt/steps;
  for(let k=0;k<steps&&!ended;k++){
   clock+=h;
   if(dir)target=limit(target+dir*178*h);
   const next=limit(target+(level>=3?Math.sin(clock*2.1)*6:0));
   const dy=clamp((next-y)*6,-220,220)*h;
   y=limit(y+dy);angle+=(clamp(dy/(h||1)*.095,-23,23)-angle)*Math.min(1,9*h);
   const before=distance;distance+=speed*h;
   if(level>=2)for(let j=at;j<Math.min(at+4,rings.length);j++)rings[j].dy=Math.sin(clock*2.1+j)*3*level;
   if(at<rings.length&&rings[at].x-planeX>=before-1e-6&&rings[at].x-planeX<=distance+1e-6)pass();
   flash=Math.max(0,flash-h)
  }
  history.unshift(y);history.pop();draw()
 }
 function setAltitude(n){target=limit(n);if(quiet){y=target;angle=0;draw()}}
 function begin(){
  if(state!=='ready')return;
  state='run';button.textContent=quiet?crossLabel:pauseLabel;hint(quiet?quietGuide:guide);
  if(!quiet)loop(tick,()=>state==='run')
 }
 onAction=op=>{
  if(op==='up'||op==='down'){setAltitude(target+(op==='up'?-26:26));return}
  if(op!=='launch')return;
  if(state==='ready'){begin();return}
  if(quiet){pass();draw();return}
  if(state==='run'){cancelAnimationFrame(frame);state='pause';dir=0;button.textContent=resumeLabel;hint(t('Flight paused.','飞行已暂停。'))}
  else if(state==='pause'){state='ready';begin()}
 };
 function aim(e){
  const r=field.querySelector('svg').getBoundingClientRect();
  if(r.height){dir=0;setAltitude(270*(e.clientY-r.top)/r.height)}
 }
 field.onpointerdown=e=>{
  if(ended||e.button!==0||!e.isPrimary||state==='pause')return;
  if(state==='ready')begin();
  field.setPointerCapture(e.pointerId);aim(e)
 };
 field.onpointermove=e=>{if(!ended&&state==='run'&&e.isPrimary&&field.hasPointerCapture(e.pointerId))aim(e)};
 const arrows={ArrowUp:-1,ArrowDown:1};
 function keydown(e){
  if(ended||state==='pause'||e.altKey||e.metaKey||e.ctrlKey)return;
  const n=arrows[e.key];
  if(n){e.preventDefault();e.stopPropagation();if(state==='ready')begin();if(quiet){if(!e.repeat)setAltitude(target+n*26)}else dir=n}
  else if(e.key===' '&&e.target===field){e.preventDefault();if(!e.repeat)onAction('launch')}
 }
 function keyup(e){if(arrows[e.key]===dir)dir=0}
 function release(){dir=0;if(!ended&&!quiet&&state==='run')onAction('launch')}
 document.addEventListener('keydown',keydown);document.addEventListener('keyup',keyup);window.addEventListener('blur',release);document.addEventListener('visibilitychange',release);
 detach=()=>{document.removeEventListener('keydown',keydown);document.removeEventListener('keyup',keyup);window.removeEventListener('blur',release);document.removeEventListener('visibilitychange',release);field.onpointerdown=field.onpointermove=null;release()};
 update();draw();if(quiet)begin()
}
// Only the pet cottage needs the meadow, sprites and battle rules.
let meadow,files;
function petChess(trip,resume){
  const view=level;
  let live=true;
  detach=()=>{live=false};
  function ready(api){
    if(!live||!root.isConnected||view!==level)return;
    const demo=!files&&new URLSearchParams(location.search).get('demo')==='wild';
    if(!files){
     files=api.createSaves({root,t,board,load:(state,stage=0)=>{
      level=state?.level??stage;start(state?.trip,state)
     }});
     if(!demo&&files.show(true))return
    }
    onAction=api.mount({root,t,level:view,demo,trip,resume,files,cleared,quiet,act,board,result,delay,stampTrip,stopTimers:()=>{
      queue.forEach(clearTimeout);queue.clear()
    }});
    if(!ended)$('#gagain').textContent=trip?t('Retry stage','重试本关'):t('New save','新开档');
    mark()
  }
  if(meadow)return ready(meadow);
  root.textContent=t('Opening the meadow…','正在进入草地…');
  Promise.all([window.savedMeadow||import('./pet-meadow-26x.js?stages=6&trip=11'),getPals()]).then(([api,lib])=>{api.usePals(lib.collection());meadow=api;ready(api)}).catch(err=>{
    if(!live)return;
    console.error(err);
    root.innerHTML=act('again',t('Could not open. Retry','暂时没打开，点此重试'))
  })
}

 start();
 return ()=>{ended=true;stop();root.onclick=root.onkeydown=root.oncontextmenu=null;root.replaceChildren()}
};
