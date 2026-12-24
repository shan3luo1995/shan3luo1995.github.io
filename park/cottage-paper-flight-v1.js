// Eight little one-screen games. Loaded the first time a cottage door is opened.
window.cottageGames=function({i,root,t,hutIcon,ctrl,hikerBody,quiet}){
 const $=q=>root.querySelector(q), $$=q=>[...root.querySelectorAll(q)];
 const idx=n=>Array.from({length:n},(_,k)=>k),rand=n=>Math.floor(Math.random()*n);
 function shuffle(a){for(let k=a.length-1;k>0;k--){let j=rand(k+1);[a[j],a[k]]=[a[k],a[j]]}return a}
 const act=(name,label,cl='')=>`<button type="button" class="${cl}" data-act="${name}">${label}</button>`;
 const cell=(j,label,body='',cl='')=>`<button type="button" data-cell="${j}" aria-label="${label}" class="${cl}">${body}</button>`;
 const svg=(s,w=400,h=285)=>`<svg class="gscene" aria-hidden="true" viewBox="0 0 ${w} ${h}">${s}</svg>`;
 const star='<svg class="hutpic" viewBox="0 0 24 24" aria-hidden="true" stroke="#633514" stroke-width="1.45" stroke-linejoin="round"><path fill="#ffd639" d="M12 1l3.5 7 7.5 1-5.6 5.4 1.5 7.6-6.9-3.6L5 22l1.5-7.6L1 9l7.5-1Z"/></svg>';
 let level=0,cleared=0;
 const record=i===5?'park.hut.paperFlight.v1':'park.hut.v2.'+i;
 try{cleared=Number(localStorage.getItem(record))&31}catch{}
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
 function result(s,win=true){
  ended=true;stop();
  if(win){
   cleared|=1<<level;
   try{localStorage.setItem(record,String(cleared))}catch{}
   mark()
  }
  $('#glegend').innerHTML=(win?star:'')+s;
  $('#glegend').className=win?'good':'oops';
  $('#gagain').classList.add('gmain');
  $('#gagain').textContent=t('Play again','再玩一次');
  if(win&&level<4){
   $('#gagain').classList.remove('gmain');
   $('#gagain').insertAdjacentHTML('afterend',act('next',t('Next level','下一级')+' ›','gmain'))
  }else if(win)$('#glegend').append(t(' Level 5 cleared!',' 第 5 级通关！'))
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
#cabinplay .game1,#cabinplay .game0{display:grid;gap:3px;padding:5px;grid-template-columns:repeat(6,1fr);width:min(100%,53dvh);margin:auto}
#cabinplay .game0{grid-template-columns:repeat(4,1fr);background:#5d381f;padding:8px;gap:6px;width:min(100%,70dvh)}
#cabinplay .game0 button,#cabinplay .game1 button{aspect-ratio:1;background:linear-gradient(#cbeb79,#87bf49 82%,#579832 83%);box-shadow:inset 0 2px #e7ff9c,inset 0 -1px #46692e;border-radius:5px;color:#315e27;position:relative;font:bold clamp(18px,5vw,27px)/1 var(--ui)}
#cabinplay .game0 button{background:linear-gradient(#479576,#226c55 84%,#194d40 85%);box-shadow:inset 0 2px #93c898;border-radius:9px}
#cabinplay .game0 button:empty:before{content:'?';display:grid;place-items:center;border:1.5px solid #b1da98;border-radius:50%;color:#ffedac;width:1.4em;height:1.4em}
#cabinplay .game0 button.show{background:#fff2ba;box-shadow:inset 0 -4px #ecbb72}
#cabinplay .game0 button.found{background:#eaf8c5;box-shadow:inset 0 0 0 2px #7db351}
#cabinplay .game0 button.found:after{content:'✓';position:absolute;font-size:14px;right:6%;bottom:4%}
#cabinplay .game1 button:empty:not(.open):before{content:'';width:24%;height:19%;position:absolute;left:15%;bottom:26%;background:#59963588;clip-path:polygon(0 28%,41% 59%,50% 0,65% 63%,100% 22%,71% 100%,32% 100%)}
#cabinplay .game1 button.open{background:#ffe8b3;color:var(--num,#3e341b);box-shadow:inset 1px 2px #d69b65}
#cabinplay .game1 button.boom{background:#ff9572}
@media(hover:hover){#cabinplay :is(.game1,.game0) button:not(.open):hover{filter:brightness(1.1)}}
@media(max-width:390px){#cabinplay .gline{font-size:13px}#cabinplay :is(.gfoot,.gbar) button{padding:5px 8px}#cabinplay .game1{gap:2px;padding:3px}}
@media(max-height:520px){#cabinplay .gbasin{max-width:62dvh;margin:auto}#cabinplay .game1{width:74dvh;max-width:74dvh}#cabinplay .game0{width:90dvh;max-width:90dvh}}
#cabinplay .gfield{display:block;width:100%;padding:0;border:0;line-height:0}
#cabinplay .game3 .gfield,#cabinplay .game3+.gbar .gmain{touch-action:none;-webkit-touch-callout:none}
#cabinplay :is(.game2,.game3)+.gbar .gmain{min-width:40%;min-height:44px}
#cabinplay .game2~.gfoot,#cabinplay .game3~.gfoot{margin-top:10px}
#cabinplay .gmain:disabled{opacity:.8}
#cabinplay .glevels button.cleared:after{content:'✓';margin-left:3px;font-weight:800;font-size:.8em}
#cabinplay .game4{background:linear-gradient(150deg,#6baf55,#246d50);display:grid;grid-template-columns:1fr 1fr;padding:4%;gap:6px;width:min(100%,50dvh);margin:auto}
#cabinplay .gpetal{border:2px dashed #dff49b66;border-radius:50%;padding:6%;background:#314b4147}
#cabinplay .gpetal.shine{background:#fffaa4;box-shadow:inset 0 0 0 4px #ffd740,0 0 15px #feff93;border:2px solid #fff}
#cabinplay .glight{position:absolute;display:grid;place-items:center;transform:translate(-50%,-50%);padding:0;width:15%;aspect-ratio:1}
#cabinplay .glight b{font-size:clamp(13px,3.4vw,18px);color:#2e1c42;position:absolute;top:53%;left:50%;transform:translate(-50%,-50%);line-height:1}
#cabinplay .glight .hutpic{width:100%;height:100%;filter:drop-shadow(0 2px 2px #1b1c4399)}
#cabinplay .glight .hutpic path{fill:#eeeaff;stroke:#7974bb;stroke-width:.8}
#cabinplay .glight.lit .hutpic path{fill:#ffea73;stroke:#ffb02a}
#cabinplay .glight.lit .hutpic{filter:drop-shadow(0 0 6px #ffdb71)}
#cabinplay .game6{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;padding:5px;background:#668a42;width:min(100%,57dvh);margin:auto}
#cabinplay .game6 button{background:#efd8a6;aspect-ratio:1;position:relative;box-shadow:inset 0 -3px #c59756}
#cabinplay .game6 .gtree{background:#a5d069;box-shadow:none}
#cabinplay .game6 .way{background:#fffbbc;box-shadow:inset 0 0 0 3px #f4a338}
#cabinplay .game6 .way:empty:before{content:"";width:15%;height:15%;border-radius:50%;background:#dfa633}
#cabinplay .game6 button .gscene{width:90%;height:90%;position:absolute}
#cabinplay .game6 .home .hutpic{position:absolute;bottom:3%;width:50%}
@media(prefers-reduced-motion:reduce){#cabinplay *{animation:none!important}}
#cabinplay .glevels{display:flex;gap:6px;align-items:center;color:#6b441a;margin-bottom:5px}
#cabinplay .glevels button{flex:1;min-height:34px;color:#714018;background:#fff2cc;border:1px solid #c28b42;box-shadow:0 2px #ddb77a}
#cabinplay .glevels button[aria-pressed=true]{background:#226854;color:white;border-color:#174538;box-shadow:0 2px #143e32}
#cabinplay .gfoot{flex-wrap:wrap}
#cabinplay :is(.game0,.game1,.game6){grid-template-columns:repeat(${cols||1},minmax(0,1fr))}
#cabinplay :is(.game0,.game1,.game6) button{min-width:0;padding:0}
#cabinplay .game0{width:min(100%,${Math.min(69,54*cols*cols/(2*choose(2,3,4,6,8)))}dvh)}
#cabinplay .game1 button{font-size:clamp(14px,4vw,23px)}#cabinplay .game0 button:empty:before{font-size:clamp(16px,4.8vw,25px)}</style>
  <div class="glevels" role="group" aria-label="${t('Difficulty','游戏难度')}">${t('Level','难度')}${idx(5).map(k=>`<button type="button" data-level="${k}" aria-pressed="${k===level}">${k+1}</button>`).join('')}</div>
  <div class="gline"><div id="glegend" role="status">${line}</div><strong id="gscore">${count}</strong></div>
  <div class="gbasin game${i}">${html}</div>${bar?'<div class="gbar">'+bar+'</div>':''}
  <div class="gfoot">${ctrl('hutlist',t('Other cottages','其他小屋'),'gother')}<button type="button" id="gagain" data-act="again">${t('Restart','重新开始')}</button></div>`;
 }
 function mark(){
  for(const b of $$('[data-level]')){
   const k=+b.dataset.level;
   if(cleared&(1<<k)){
    b.classList.add('cleared');b.setAttribute('aria-label',t('Level '+(k+1)+' cleared','第 '+(k+1)+' 级已通过'))
   }
  }
 }
 function start(){
  stop();ended=false;cols=0;flag=null;
  [pairs,sweeper,mining,fish,flowers,paperFlight,chick,fruitCatch][i]();mark()
 }
 root.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||b.dataset.do)return;
  e.stopPropagation();
  if(b.dataset.level!==undefined){const k=+b.dataset.level;if(k!==level){level=k;start();$('[data-level="'+level+'"]').focus({preventScroll:true})}return}
  if(b.dataset.act==='next'){level=Math.min(4,level+1);start();return}
  if(b.dataset.act==='again'){start();return}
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
  if(cols&&step){e.preventDefault();$('[data-cell="'+(j+step)+'"]')?.focus()}
 };
 const fruit=(k)=>{
  if(!k)return hutIcon(0);
  if(k>5)return '<svg class="hutpic" viewBox="0 0 24 24">'+(k===6?'<path fill="#e74a57" stroke="#39904c" stroke-width="3" d="M2 8a10 10 0 0 0 20 0Z"/>':'<circle cx="12" cy="12" r="9" fill="#9cda49" stroke="#975024" stroke-width="3"/><circle cx="12" cy="12" r="4" fill="#fff5c4"/>')+'<path stroke="#342315" stroke-width="2" d="M7 11v2m5 1v2m5-5v2"/></svg>'
  const tint=['','#ff9422','#ad67c9','#b5d746','#ef465c','#ffde45'][k];
  const form=['','','','M10 5C3 9 9 10 4 14A9 6 0 1 0 20 14C15 10 21 6 10 5Z','M12 22C6 19-6 3 12 6 30 3 18 19 12 22Z','M2 17Q2 5 16 5l6-1-2 6q0 10-13 9Z'][k];
  return `<svg class="hutpic" aria-hidden="true" viewBox="0 0 24 24" stroke="#5a351e" stroke-width="1.4" fill="${tint}">${form?'<path d="'+form+'"/>':'<circle cx="12" cy="13" r="9"/>'}<path d="M11 7Q11 0 19 3Q18 7 11 7L8 2" fill="#71b945"/><path d="M7 13l2-3" stroke="#fff8b5" stroke-linecap="round"/>${k===4?'<path stroke="#ffdb73" d="M13 10v2m-3 2v2m5-3v2"/>':''}</svg>`
 };

function fruitCatch(){
 const goal=choose(6,9,12,15,18),half=choose(48,45,42,38,34);
 const period=choose(1.38,1.15,.98,.82,.66),fall=choose(2.2,1.95,1.72,1.51,1.32);
 const bend=quiet?0:choose(0,0,13,23,34);
 const hearts=t('Chances left','剩余机会');
 const guide=quiet?t('Move, then confirm. Catch fruit'+(level?', avoid bombs.':'.'),level?'接水果、躲炸弹，移动后按「确认」。':'对准水果，按「确认」。'):
  level?t('Drag or use ← →. Missing fruit or catching a bomb costs ♥.','拖动或按 ← →，漏接水果或接到炸弹扣一颗心。'):t('Drag or use ← →. Three misses end the round.','左右拖动或按 ← →，漏接 3 个就结束。');
 const kinds=[0,1,2,3,4];
 // Keep the backdrop still. Reuse the fruit from Orchard Pairs and three falling slots.
 const scene=svg(`<defs>
  <linearGradient id="fsky" x2="0" y2="1"><stop stop-color="#6acbfb"/><stop offset="1" stop-color="#ffffd1"/></linearGradient>
  <linearGradient id="fmeadow" x2="0" y2="1"><stop stop-color="#d2e954"/><stop offset="1" stop-color="#76bf36"/></linearGradient>
  <g id="fleaves">
   <path fill="#256035" stroke="#244d2a" stroke-width="2" d="M-32 5Q-42-7-26-13Q-27-25-9-23Q2-36 15-24Q31-25 29-11Q44 1 31 10Q29 20 13 17Q4 29-11 18Q-28 24-32 5Z"/>
   <path fill="#68b328" d="M-30 1Q-39-9-21-11Q-24-25-7-19Q4-33 13-20Q33-21 24-9Q38-7 28 6L21 1Q15 12 6 4Q-3 16-12 4L-17 10Z"/>
   <path fill="#bbdb37" d="M-23-8Q-19-18-8-12Q-2-26 7-17L19-18Q16-6 4-11L-1-4L-10-9L-16-3Z"/>
  </g>
  <g id="fpost" stroke="#915128" stroke-width="1.5"><path d="M-5 4L0 0L5 4V30H-5Z" fill="#d98842"/><path d="M-3 26V5L0 3" stroke="#ffe19a" stroke-width="2"/></g>
  <g id="fshine" fill="#fffcd7" stroke="#fcb928" stroke-width="1.3"><path d="M0-9L2-2L8 0L2 2L0 9L-2 2L-8 0L-2-2Z"/></g>
  ${kinds.map(k=>`<g id="fr${k}"><circle r="15" fill="#fff" opacity=".55"/>${fruit(k).replace('class="hutpic"','x="-17" y="-17" width="34" height="34"')}</g>`).join('')}
  <g id="fbomb">
   <path d="M1-10Q4-25 13-18" stroke="#652e25" stroke-width="3" fill="none"/>
   <path fill="#ffdb37" stroke="#ed5029" stroke-width="1.7" d="M13-26l2 5 6-2-3 6 4 4-7-1-3 4-1-6-5-1 5-3Z"/>
   <circle r="14" fill="#261e32" stroke="#ff8050" stroke-width="2"/>
   <path fill="#575972" d="M-11-3Q-7-16 6-10Q-5-8-10 4Z"/>
   <path d="M-5-5L5 5M5-5L-5 5" stroke="#fff9de" stroke-linecap="round" stroke-width="3.4"/>
  </g>
 </defs>
 <path fill="url(#fsky)" d="M0 0H400V187H0Z"/>
 <path fill="#fffff4" opacity=".9" d="M29 85q9-15 26-10q18-31 44-3q19-5 27 13ZM239 66q5-10 21-9q11-24 36-11q9-3 16 7q20-1 24 13Z"/>
 <path fill="#75c6b9" d="M0 117Q40 77 101 120L159 97Q171 93 190 108L256 138Q322 74 400 108V189H0Z"/>
 <path fill="#83c265" d="M0 157Q66 94 196 147Q269 109 400 147V215H0Z"/>
 <path fill="url(#fmeadow)" d="M0 139Q68 127 202 159Q326 122 400 155V272H0Z"/>
 <path fill="#fff097" opacity=".6" d="M68 194Q98 166 200 156Q111 176 115 194ZM222 182Q273 160 378 163Q293 174 288 182Z"/>
 <g opacity=".73">${[14,49,81,303,338,390].map((x,k)=>`<g transform="translate(${x} ${154+6*(k%3)}) scale(${k%2?.83:.6})"><path stroke="#835330" stroke-width="8" d="M0 1v37"/><use href="#fleaves"/></g>`).join('')}</g>
 <path stroke="#99582d" stroke-width="9" d="M0 187H400M0 199H400"/><path stroke="#f2b45a" stroke-width="6" d="M0 186H400M0 198H400"/>
 ${idx(9).map(k=>`<use href="#fpost" x="${k*48+8}" y="176"/>`).join('')}
 <path fill="#89ca39" d="M0 202Q80 211 170 205T400 204V250H0Z"/>
 <path fill="#c5e14d" d="M8 219Q90 208 196 214T397 219Q300 234 96 226Z"/>
 ${[0,400].map((x,k)=>`<g transform="translate(${x}) scale(${k?-1:1} 1)"><path fill="#a15a26" stroke="#71391d" stroke-width="3" d="M-9 23L12 28L11 67Q28 69 45 28L53 32Q38 76 14 78Q2 178 23 210L-11 214Z"/><path stroke="#e99e4d" stroke-width="3" fill="none" d="M7 61Q-5 174 12 198"/></g>`).join('')}
 ${idx(11).map(k=>`<use href="#fleaves" transform="translate(${k*40} ${k===0||k===10?40:6+12*Math.cos(k*1.3)}) scale(1.28)"/>`).join('')}
 ${idx(25).map(k=>`<path d="M${4+k*17%397} ${246+k*13%23}l-4-5 5 3 3-5-1 7" fill="#558e22"/><path d="M${6+k*17%397} ${241+k*13%23}h.1" stroke="${k%3?'#fffbd1':'#ff897e'}" stroke-width="5" stroke-linecap="round"/>`).join('')}
 <g id="harvest">${idx(3).map(k=>`<g class="falling" transform="translate(${99+k*101} ${96+[0,45,-6][k]})"><use href="${level&&k===2?'#fbomb':'#fr'+[0,1,3][k]}"/></g>`).join('')}</g>
 <g id="hamper" transform="translate(200 213)"><g transform="scale(${half/44} 1)">
  <ellipse cy="31" rx="47" ry="6" fill="#476315" opacity=".5"/>
  <g id="picked">${[-21,19,0].map(dx=>`<use transform="translate(${dx} ${dx?2:-2}) scale(.82)"/>`).join('')}</g>
  <path fill="#c47231" stroke="#5b321a" stroke-width="2.5" d="M-41 4H41L33 30Q0 35-33 30Z"/>
  <path stroke="#f6b94b" stroke-width="4" fill="none" d="M-36 12H36M-34 19H34M-32 26H32"/>
  <path stroke="#ab5526" stroke-width="2.7" d="M-28 8l4 23M-14 8l2 24M28 8l-4 23M14 8l-2 24M0 8V32"/>
  <rect x="-44" width="88" height="8" rx="4" fill="#f8a536" stroke="#693113" stroke-width="2.5"/>
  <path d="M-39 3H39" stroke="#fff3a2" stroke-width="2"/>
  <path fill="#ee4933" stroke="#85251a" stroke-width="1.7" d="M0 13Q-18 1-13 20L-5 18L-8 26L-2 24L0 18L4 26L9 24L5 18L14 20Q18 2 0 13Z"/><circle cy="15" r="4" fill="#ffe169" stroke="#aa4025"/>
 </g></g>
 <g id="fpop" display="none"><use href="#fshine" x="-18" y="-7"/><use href="#fshine" x="20" y="-13"/><text text-anchor="middle" font-size="20" font-weight="900" fill="white" stroke="#366526" stroke-width="4" paint-order="stroke">+1</text></g>`,400,268);
 const moveBtn=(op,text)=>act(op,text,'fmove');
 board(guide,'0 / '+goal,`<style>#cabinplay .game7{touch-action:none;cursor:ew-resize;-webkit-touch-callout:none}
#cabinplay .game7 .gscene{pointer-events:none}
#cabinplay .game7+.gbar[hidden]{display:none}
#cabinplay .game7+.gbar button{min-height:42px;touch-action:none}
#cabinplay .game7+.gbar .gmain{min-width:42%}
#cabinplay .game7+.gbar .fmove{min-width:20%;font-size:20px}
#flives{display:block;text-align:center;color:#c12e29;letter-spacing:2px;line-height:1}
#fcount{display:block;text-align:center}
@media(max-height:520px){#cabinplay .game7+.gbar{margin-top:6px}#cabinplay .game7{max-width:min(100%,max(200px,calc(148dvh - 343px)))}}</style>`+scene,
  moveBtn('left','←')+act('play',t('Start','开始接水果'),'gmain')+moveBtn('right','→'));
 const field=$('.game7'),bar=$('.gbar'),play=$('[data-act=play]'),basket=$('#hamper'),pop=$('#fpop');
 const picked=$$('#picked use'),drops=$$('.falling').map(el=>({el,pic:el.querySelector('use'),active:false}));
 const hide=d=>{d.active=false;d.el.setAttribute('display','none')};
 const place=(el,x,y)=>el.setAttribute('transform','translate('+Math.round(x)+' '+Math.round(y)+')');
 const scorebox=$('#gscore');
 scorebox.innerHTML='<span id="fcount"></span><span id="flives" role="img"></span>';
 const count=$('#fcount'),lives=$('#flives');
 let caught=0,hp=3,x=200,last=200,dir=0,until=0,fx=0,state='ready';
 let safe=choose(Infinity,4,3,3,3);
 function update(){
  count.textContent=caught+' / '+goal;
  lives.textContent='♥'.repeat(hp)+'♡'.repeat(3-hp);
  lives.setAttribute('aria-label',hearts+' '+hp)
 }
 function move(to){x=Math.max(half+1,Math.min(399-half,to));place(basket,x,213)}
 function drop(){
  const d=drops.find(q=>!q.active);
  if(!d)return;
  const max=choose(116,138,156,174,180);
  const left=Math.max(40,last-max),right=Math.min(360,last+max);
  const target=left+rand(right-left+1);
  // A bomb follows the last fruit. The next fruit always lands in a safe lane.
  d.bomb=safe===0;
  if(d.bomb){
   d.x=last;safe=choose(Infinity,5,4,3,2)+rand(2);
  }else{
   safe--;
   d.x=Math.abs(target-last)>half+15?target:last+(last<200?1:-1)*(half+22+rand(32));
   last=d.x
  }
  d.drift=d.bomb?0:bend*(d.x<60?1:d.x>340?-1:rand(2)?1:-1);
  d.p=0;d.active=true;
  d.pic.setAttribute('href',d.bomb?'#fbomb':'#fr'+rand(kinds.length));
  place(d.el,d.x,quiet?106:25);d.el.removeAttribute('display')
 }
 function check(d){
  hide(d);
  const hit=Math.abs(d.x-x)<=half;
  const ok=d.bomb?!hit:hit;
  if(!ok)hp--;
  else if(!d.bomb){picked[caught%3].setAttribute('href',d.pic.getAttribute('href'));caught++}
  update();
  if(caught===goal||!hp){
   state='done';drops.forEach(hide);pop.setAttribute('display','none');
   bar.hidden=true;
   result(hp?t('Basket full!','接满一篮啦！'):d.bomb?t('Boom! Try again.','接到了炸弹，再试一次吧！'):t('Out of hearts. Try again!','爱心用完了，再试一次吧！'),!!hp);
   return
  }
  const msg=d.bomb?(ok?t('Dodged!','躲开了！'):t('Boom! −♥','接到了炸弹，−♥')):(ok?t('Caught!','接到了！'):t('Missed! −♥','没接住，−♥'));
  if(quiet){hint(msg+' '+guide);drop()}
  else{
   fx=.42;
   pop.querySelector('text').textContent=ok?(d.bomb?'✓':'+1'):'−♥';
   pop.querySelector('text').setAttribute('stroke',ok?'#366526':'#a32721');
   place(pop,d.x,190);pop.removeAttribute('display')
  }
 }
 function tick(dt){
  if(state!=='run')return;
  if(dir)move(x+dir*dt*375);
  if(fx>0){fx-=dt;if(fx<=0)pop.setAttribute('display','none')}
  until-=dt;
  if(until<=0){drop();until+=period}
  for(const d of drops)if(d.active){
   d.p=Math.min(1,d.p+dt/fall);
   const p=d.p;
   place(d.el,d.x+d.drift*Math.sin(Math.PI*p),25+181*p*(.68+.32*p));
   if(p===1){check(d);if(ended)return}
  }
 }
 function begin(){
  if(state==='ready'){drops.forEach(hide);drop();until=period}
  state='run';hint(guide);
  play.textContent=quiet?t('Confirm','确认'):t('Pause','暂停');
  if(!quiet)loop(tick,()=>state==='run')
 }
 function pause(){
  dir=0;
  if(quiet||state!=='run')return;
  cancelAnimationFrame(frame);frame=0;state='paused';
  play.textContent=t('Resume','继续');
  hint(t('Paused. Your basket is waiting.','已暂停，水果停在原处。'))
 }
 onAction=op=>{
  if(op==='play'){
   if(state!=='run')begin();
   else if(quiet)check(drops.find(d=>d.active));
   else pause()
  }else if(op==='left'||op==='right')steer(op==='left'?-1:1,false)
 };
 function steer(n,hold){
  if(ended||state==='paused')return;
  if(state==='ready')begin();
  dir=hold?n:0;move(x+23*n)
 }
 const events=new AbortController(),listen=(el,name,fn)=>el.addEventListener(name,fn,{signal:events.signal});
 detach=()=>events.abort();
 listen(window,'blur',pause);
 listen(document,'visibilitychange',()=>{if(document.hidden)pause()});
 const arrows={ArrowLeft:-1,ArrowRight:1,a:-1,d:1,A:-1,D:1};
 listen(document,'keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||ended||!root.isConnected)return;
  const n=arrows[e.key];
  if(n){e.preventDefault();if(!e.repeat||quiet)steer(n,true)}
  else if(e.key===' '&&!e.target.closest('button:not([data-act="play"])')){
   e.preventDefault();if(!e.repeat)onAction('play')
  }
 });
 listen(document,'keyup',e=>{if(arrows[e.key]===dir)dir=0});
 for(const b of $$('.fmove')){
  const n=b.dataset.act==='left'?-1:1;
  b.setAttribute('aria-label',n<0?t('Move left','往左移动'):t('Move right','往右移动'));
  b.onpointerdown=e=>{
   if(e.button||!e.isPrimary)return;
   b.setPointerCapture(e.pointerId);steer(n,true)
  };
  b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>{dir=0};
  b.onclick=e=>{if(e.detail)e.stopPropagation()}
 }
 function point(e){
  if(ended||state!=='run')return;
  const r=field.querySelector('svg').getBoundingClientRect();
  if(r.width){dir=0;move(400*(e.clientX-r.left)/r.width)}
 }
 field.onpointerdown=e=>{
  if(ended||e.button||!e.isPrimary||state==='paused')return;
  field.setPointerCapture(e.pointerId);
  if(state==='ready')begin();
  point(e)
 };
 field.onpointermove=e=>{if(e.isPrimary&&(e.pointerType==='mouse'||field.hasPointerCapture(e.pointerId)))point(e)};
 update();
 if(quiet)begin()
}

 function pairs(){
 const kinds=t(['Apple','Orange','Plum','Pear','Strawberry','Lemon','Watermelon','Kiwi'],['苹果','橙子','李子','梨','草莓','柠檬','西瓜','猕猴桃']);
 const goal=choose(2,3,4,6,8);let deck=shuffle(idx(goal*2).map(x=>x%goal)),first=-1,count=0,lock=false;
 cols=choose(2,3,4,4,4);
 const back=t('Face down','未翻开');
 board(t('Match '+goal+' pairs of fruit.','找出 '+goal+' 对相同的水果。'),'0 / '+goal,deck.map((_,j)=>cell(j,back+' '+(j+1))).join(''));
 const cards=$$('[data-cell]');
 function flip(j,up){
  cards[j].className=up?'show':'';
  cards[j].setAttribute('aria-label',up?kinds[deck[j]]:back+' '+(j+1));
  cards[j].innerHTML=up?fruit(deck[j]):''
 }
 onAction=j=>{
  if(lock||cards[j].className)return;
  flip(j,true);
  if(first<0){first=j;return}
  const a=first;first=-1;
  if(deck[a]===deck[j]){
   cards[a].className=cards[j].className='found';
   score(++count+' / '+goal);
   if(count===goal)result(t('All pairs found!','所有水果都找到了！'))
  }else{
   lock=true;delay(()=>{flip(a,false);flip(j,false);lock=false},choose(1100,950,850,730,620))
  }
 }
}
function sweeper(){
 const N=choose(5,6,7,8,9),total=choose(3,5,8,12,16),goal=N*N-total,ids=idx(N*N),seen=new Set(),marked=new Set();
 const around=j=>ids.filter(k=>k!==j&&Math.abs(k%N-j%N)<=1&&Math.abs(Math.floor(j/N)-Math.floor(k/N))<=1);
 const names=j=>t('Plot ','方格 ')+(Math.floor(j/N)+1)+'-'+(1+j%N);
 let mines=null,marking=false;
 cols=N;
 board(t(total+' mines. First dig is safe.','共 '+total+' 颗雷。第一步安全。'),'0 / '+goal,ids.map(j=>cell(j,names(j))).join(''),
 act('dig',t('Dig','翻开'))+act('flag',hutIcon(1)+t('Flag','插旗')+' <span id="gflags">0/'+total+'</span>'));
 const tiles=$$('[data-cell]');
 function mode(f){
  marking=f;$('[data-act="flag"]').setAttribute('aria-pressed',f);$('[data-act="dig"]').setAttribute('aria-pressed',!f);
  hint(f?t('Tap to add or remove a flag.','点格子插旗，再点一次拔旗。'):mines?t('Numbers count mines in the 8 surrounding plots.','数字是周围八格的雷数。翻开所有安全格就赢了。'):t(total+' mines. First dig is safe.','共 '+total+' 颗雷。第一步安全。'))
 }
 mode(false);
 flag=j=>{
  if(seen.has(j))return;
  if(marked.has(j))marked.delete(j);
  else if(marked.size<total)marked.add(j);
  else{hint(t('Remove a flag first.','旗子用完了，先拔一面旗。'));return}
  tiles[j].innerHTML=marked.has(j)?hutIcon(1):'';
  tiles[j].setAttribute('aria-label',names(j)+(marked.has(j)?t(' flagged',' 已插旗'):''));
  $('#gflags').textContent=marked.size+'/'+total;mode(marking)
 };
 onAction=j=>{
  if(typeof j==='string'){mode(j==='flag');return}
  if(marking){flag(j);return}
  if(marked.has(j)||seen.has(j))return;
  if(!mines){
   const safe=[j,...around(j)];
   mines=new Set(shuffle(ids.filter(k=>!safe.includes(k))).slice(0,total));mode(false)
  }
  if(mines.has(j)){
   for(const k of mines){
    tiles[k].className=k===j?'boom':'open';
    tiles[k].innerHTML='<svg class="hutpic" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12h22M12 1v22M4 4l16 16M4 20L20 4" stroke="#402d39" stroke-width="2.6"/><circle cx="12" cy="12" r="8" fill="#443445"/><circle cx="10" cy="9" r="2.2" fill="#fff3de"/></svg>';
    tiles[k].setAttribute('aria-label',names(k)+t(' mine',' 有雷'))
   }
   result(t('A mine! Try a new field.','踩到雷了，再试一次吧。'),false);return
  }
  const todo=[j];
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
   $('#gflags').textContent=total+'/'+total;result(t('Every safe plot is clear!','安全格都翻开了！'))
  }
 }
}
function mining(){
 const goal=level+2,speed=choose(.76,.93,1.11,1.32,1.52),range=choose(25,24,23,22,21);
 const ore=[[ -55,185],[-34,218],[-12,118],[12,152],[34,121],[55,185]];
 const traps=[[-45,111],[24,213],[0,197],[-24,173],[45,157]];
 // Distance and angle from the hook pivot. Every nugget has a clear line through its centre.
 const spots=ore.concat(traps.slice(0,level+1)).map(([angle,d],j)=>{
  const a=angle*Math.PI/180;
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
 const chunk=(x,y,j)=>`<g id="ore${j}" transform="translate(${x} ${y})">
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
  phase=0;haul.replaceChildren();lever.disabled=false;
  if(!lives||gold===goal){
   field.disabled=lever.disabled=true;
   result(lives?t('All the gold is in the cart!','金块装满一车啦！'):t('Out of hearts. Avoid the red guide.','爱心用完了。瞄准线变红时别下钩。'),!!lives);return
  }
  if(hit<0)hint(t('Miss! Wait for the gold guide.','抓空啦，等虚线变成金色。'));
  else if(!spots[hit].bomb)hint(t('Got it! Watch for mines.','挖到了！小心黑雷。'));
  aim()
 }
 function collect(){
  phase=2;
  if(hit<0)return;
  const o=spots[hit];o.off=true;$('#ore'+hit).style.display='none';
  if(o.bomb){
   lives--;hint(t('Boom! One heart lost.','碰到雷了，扣一颗心！'));
   const flash=$('#boom'+hit);
   if(!quiet){flash.setAttribute('display','inline');delay(()=>flash.setAttribute('display','none'),270)}
  }else{
   gold++;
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
  if(ended||phase)return;
  aim();
  if(quiet){collect();dock()}else{phase=1;lever.disabled=true}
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
 const species=choose(t('Bluegill','蓝鳃鱼'),t('Goldfish','小金鱼'),t('Trout','虹鳟'),t('Koi','锦鲤'),t('Golden carp','金鳞鲤王'));
 const tint=choose('#4fbbed','#ffae22','#8fcac6','#fff8dc','#ffcc31'),fin=choose('#28739b','#eb662c','#ce6376','#ea4528','#ef6830');
 const low=21+level*4,high=79-level*4;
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
 <path d="M-33 1Q-19-29 21-9L32 0Q6 24-23 12Z" fill="${tint}"/>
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
 <rect x="${30+low*3.4}" y="233" height="21" width="${(high-low)*3.4}" fill="#85df68" stroke="#265b48" stroke-width="2"/>
 <path d="M194 243l5 5 9-11" fill="none" stroke="#23533d" stroke-width="3.5"/>
 <path id="needle" d="M-7 224H7L3 233V257H-3V233Z" stroke="#48273b" stroke-width="2.5" fill="#fff"/>
 <rect x="31" y="264" width="338" height="9" fill="#17425a" rx="4"/>
 <rect id="reeled" x="31" y="264" height="9" width="0" fill="#ffda69" rx="4"/></g>`);
 const hook=t('Strike!','提竿！'),cast=t('Cast','抛竿'),reel=t('Hold to reel','按住收线'),ease=t('Let go','松开');
 board(t('Cast, then strike when the float dips and ! appears.','抛竿后等浮漂下沉，出现「！」再提竿。'),species,act('fish',scene,'gfield'),act('fish',cast,'gmain')+(quiet?act('loosen',t('Give line','放线')):''));
 const field=$('.gfield'),btn=$('.gbar .gmain'),slack=$('[data-act="loosen"]'),fish=$('#catch'),line=$('#line'),bob=$('#float'),alert=$('#strike'),meter=$('#meter'),needle=$('#needle'),bar=$('#reeled');
 let state='idle',hold=false,timer=0,biteAt=0,phase=0,tension=50,progress=0,pulse=0,advice='',clock=0;
 function show(el,b){el.setAttribute('display',b?'inline':'none')}
 function label(s){btn.textContent=s;field.setAttribute('aria-label',s)}
 function setLine(x,y){line.setAttribute('d','M168 65Q'+(168+x)/2+' '+(y-14)+' '+x+' '+y)}
 function float(y){bob.setAttribute('transform','translate(207 '+y+')');setLine(207,y-22)}
 function move(x,y){fish.setAttribute('transform','translate('+x+' '+y+')')}
 function reset(message){
  state='idle';stop();hold=false;clock=0;pulse=0;show(alert,false);show(meter,false);show(bob,false);line.setAttribute('d','');move(308,157);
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
  const drag=quiet?0:Math.sin(phase*(2.3+level*.6))*(4+level*3)+Math.cos(phase*4)*level;
  tension+=dt*((pull?1:-1)*(quiet?31:32+level*7)+drag);
  if(tension<=0||tension>=100){
   reset(tension<=0?t('The fish slipped away. Cast again.','线太松，鱼溜了。再抛一次吧。'):t('Line snapped! Release sooner.','线断了！下次早点松开。'));return
  }
  if(tension>=low&&tension<=high)progress+=dt/(quiet?1.25+level*.35:2.4+.75*level);
  feedback();
  if(progress>=1){state='done';hold=false;show(meter,false);field.disabled=btn.disabled=true;if(slack)slack.hidden=true;
   result(t('Landed the '+species+'!','钓到'+species+'啦！'))}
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
   if(op!=='fish')return;
   state='wait';timer=0;biteAt=1.55+Math.random()*1.1;
   show(bob,true);float(133);label(t('Wait…','等咬钩…'));hint(t('Wait for ! A twitch can be a nibble.','等「！」出现再提竿，轻晃只是试探。'));
   if(quiet)delay(()=>tick(4),1000);else loop(tick,()=>state!=='idle');
  }else if(state==='wait'){
   if(!quiet)reset(t('Too early! Wait for !','提早了！等「！」出现再点。'))
  }else if(state==='bite'){
   state='reel';show(bob,false);show(alert,false);show(meter,true);if(slack)slack.hidden=false;
   tension=50;timer=progress=phase=pulse=0;hold=false;advice='';feedback();label(quiet?t('Reel in','收线'):reel)
  }else if(state==='reel'){
   if(quiet)fight(.32,op==='fish');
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
function flowers(){
 const goal=3+level,pace=960-85*level;const names=t(['Daisy','Poppy','Violet','Sunflower'],['白雏菊','红罂粟','紫罗兰','向日葵']);
 const field=names.map((name,j)=>cell(j,name,svg(`<path stroke="#315937" stroke-width="6" d="M60 56v52"/><path fill="#99d44b" stroke="#315937" stroke-width="3" d="M60 98q3-27 30-24-3 22-30 24-24 3-30-22 22-2 30 22Z"/>
 <g fill="${['#fff6e4','#ff7873','#c6a4fc','#ffe151'][j]}" stroke="#88412a" stroke-width="2">${idx(6).map(k=>`<ellipse cx="60" cy="23" rx="14" ry="18" transform="rotate(${k*60} 60 44)"/>`).join('')}</g>
 <circle cx="60" cy="44" r="17" fill="#ffaf26" stroke="#914328" stroke-width="3"/><path d="M54 42v3m12-3v3" stroke="#603318" stroke-width="4" stroke-linecap="round"/>`,120,114),'gpetal')).join('');
 const play=t('Show sequence','看顺序');
 board(t('Watch the flowers light up, then tap in order.','先看哪几朵花亮起，再按顺序点一遍。'),'0 / '+goal,field,act('start',play,'gmain'));
 const picks=$$('.gpetal'),btn=$('.gbar button');
 const order=shuffle(idx(4)).slice(0,goal);while(order.length<goal)order.push((order.at(-1)+1+rand(3))%4);
 let showing=false,ready=false,at=0;
 function light(n){picks.forEach((b,k)=>b.classList.toggle('shine',k===n))}
 function watch(){
  if(showing)return;
  ready=false;showing=true;at=0;score('0 / '+goal);light(-1);btn.disabled=true;
  btn.textContent=t('Watch…','仔细看…');
  order.forEach((n,j)=>{
   delay(()=>{light(n);hint((j+1)+' · '+names[n])},320+j*pace);
   delay(()=>light(-1),320+(j+.76)*pace)
  });
  delay(()=>{hint(t('Your turn. Repeat the order.','轮到你了，按刚才的顺序点花。'));btn.disabled=false;btn.textContent=t('Show again','再看一遍');showing=false;ready=true},320+goal*pace)
 }
 onAction=j=>{
  if(showing)return;
  if(!ready||j==='start'){watch();return}
  if(j!==order[at]){hint(t('Let’s watch once more.','再看一遍花开的顺序。'));watch();return}
  score(++at+' / '+goal);light(j);
  if(at===goal){picks.forEach(b=>b.classList.add('shine'));result(t('Perfect sequence!','花开的顺序都记对了！'))}
 }
}
function paperFlight(){
 const goal=choose(5,7,9,11,13),speed=choose(84,103,122,141,158),gap=choose(196,187,178,172,166),radius=choose(43,39,35,31,28);
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),planeX=76;
 const guide=t('Drag up or down, or hold ↑ / ↓. Fly through the gold rings!','上下拖动，或按住 ↑ / ↓，让纸飞机穿过金色圆环！');
 const quietGuide=t('Choose an altitude, then fly through the next ring.','调整飞机高度，再点「穿过圆环」。');
 const launchLabel=t('Launch plane','放飞纸飞机'),pauseLabel=t('Pause','暂停'),resumeLabel=t('Resume','继续飞行'),crossLabel=t('Fly through ring','穿过圆环');
 let height=132;
 const rings=idx(goal+2).map((_,j)=>{
  height=clamp(height+(j===0?rand(61)-30:rand(113)-56),radius+15,236-radius-9);
  return {x:332+j*gap,y:height,r:radius,hit:0}
 });
 const scene=svg([
 '<defs><linearGradient id="psky" x2="0" y2="1"><stop stop-color="#74c9f3"/><stop offset=".73" stop-color="#c8f1ff"/><stop offset="1" stop-color="#fff5c5"/></linearGradient>',
 '<linearGradient id="phill" x2="0" y2="1"><stop stop-color="#b7dd6d"/><stop offset="1" stop-color="#73b94c"/></linearGradient>',
 '<g id="pcloud"><path d="M-36 8q-12-15 6-19q5-14 21-10q13-16 30 0q16-2 19 11q17 4 11 18Z" fill="#fbffff"/><path d="M-27 9H43" stroke="#b9dfe8" stroke-width="2.5" stroke-linecap="round"/></g>',
 '<g id="pring"><ellipse rx="12" ry="'+radius+'" fill="#fff2a8" fill-opacity=".19" stroke="#b87b27" stroke-width="8"/><ellipse rx="12" ry="'+radius+'" fill="none" stroke="#ffce43" stroke-width="5"/><path d="M-6 '+(-radius*.74)+'Q-12 0-6 '+(radius*.74)+'" fill="none" stroke="#fff9ba" stroke-width="2.5" stroke-linecap="round"/></g></defs>',
 '<rect width="400" height="270" fill="url(#psky)"/><circle cx="344" cy="38" r="23" fill="#fff2b1" opacity=".9"/><circle cx="344" cy="38" r="32" fill="none" stroke="#fff7d3" stroke-width="2" opacity=".65"/>',
 '<g id="pclouds" opacity=".89"><use href="#pcloud" transform="translate(64 42) scale(.82)"/><use href="#pcloud" transform="translate(215 89) scale(.56)"/><use href="#pcloud" transform="translate(324 62) scale(.8)"/><use href="#pcloud" transform="translate(464 42) scale(.82)"/><use href="#pcloud" transform="translate(615 89) scale(.56)"/><use href="#pcloud" transform="translate(724 62) scale(.8)"/></g>',
 '<path fill="#8bbec2" d="M0 222l74-46 47 32 70-45 90 55 57-42 62 36v58H0Z"/><path fill="#e3f3df" d="M55 188l19-12 23 16-18-6-8 5-7-5ZM168 179l23-16 31 19-22-8-8 6-10-6Z"/>',
 '<path fill="#9fcf83" d="M0 230Q54 198 129 225T264 228T400 211V270H0Z"/><path fill="url(#phill)" d="M0 241Q83 220 172 246T400 233V270H0Z"/>',
 '<path d="M0 255Q86 243 172 259T400 249" fill="none" stroke="#dfef9b" stroke-width="4"/>',
 idx(15).map(j=>'<g transform="translate('+(12+j*29)%400+' '+(249+j*13%17)+')"><path d="M0 6v-9" stroke="#538b45" stroke-width="1.8"/><circle cy="-4" r="2.7" fill="'+(j%3?'#fff6bc':'#f9a9a2')+'"/></g>').join(''),
 '<g id="pwind" opacity=".45" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"><path d="M5 80h26m10 0h9M142 119h24m8 0h7M270 158h30m10 0h6M375 110h20"/></g>',
 '<path id="ptrail" stroke="#fffdf1" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 5" fill="none"/>',
 '<g id="prings">'+rings.map((_,j)=>'<g id="pr'+j+'"><use href="#pring"/><path class="pring-tick" d="M-6 0l4 5 10-12" fill="none" stroke="#247652" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" display="none"/></g>').join('')+'</g>',
 '<g id="paper"><path d="M-23-13L24 0-18 15-9 2Z" fill="#fffdf4" stroke="#375f79" stroke-width="1.9" stroke-linejoin="round"/><path d="M-9 2L24 0-16 6-18 15Z" fill="#9cd5ed" stroke="#375f79" stroke-width="1.4" stroke-linejoin="round"/><path d="M-23-13L-9 2 24 0" fill="none" stroke="#769eaf" stroke-width="1.2"/><path d="M-16-8L7-2" stroke="white" stroke-width="1.8" stroke-linecap="round"/></g>',
 '<g id="pburst" display="none"><path d="M-12-10l-6-7m29 7 6-7M-15 4l-9 1m38-1 8 1" fill="none" stroke="#fff6b0" stroke-width="3" stroke-linecap="round"/><text id="pbonus" text-anchor="middle" y="-24" font-size="21" font-weight="900" fill="#fff7ac" stroke="#9f732b" stroke-width="2.4" paint-order="stroke">+1</text></g>',
 '<rect x="24" y="255" width="352" height="7" rx="3.5" fill="#426e4a" opacity=".48"/><rect id="pdist" x="24" y="255" width="0" height="7" rx="3.5" fill="#ffe581"/>'
 ].join(''),400,270);
 board(quiet?quietGuide:guide,'', '<style>#cabinplay .game5{touch-action:none;cursor:ns-resize;-webkit-touch-callout:none}#cabinplay .game5 .gscene{pointer-events:none}#cabinplay .game5+.gbar button{min-height:44px}#cabinplay .game5+.gbar .gmain{min-width:44%}#cabinplay .game5+.gbar .pmove{min-width:19%;font-size:20px}#plives{display:block;text-align:center;color:#bd3839;letter-spacing:2px;line-height:1.1}#pcount{display:block;text-align:center}@media(max-height:520px){#cabinplay .game5{max-width:min(100%,max(200px,calc(148dvh - 343px)))}}</style>'+scene,act('up','↑','pmove')+act('launch',launchLabel,'gmain')+act('down','↓','pmove'));
 const field=$('.game5'),button=$('[data-act="launch"]'),paper=$('#paper'),clouds=$('#pclouds'),wind=$('#pwind'),trail=$('#ptrail'),burst=$('#pburst'),bonus=$('#pbonus'),progress=$('#pdist');
 const gates=rings.map((_,j)=>$('#pr'+j)),ticks=gates.map(g=>g.querySelector('.pring-tick'));
 field.setAttribute('tabindex','0');field.setAttribute('role','group');field.setAttribute('aria-label',quiet?quietGuide:guide);
 $('[data-act="up"]').setAttribute('aria-label',t('Fly higher','向上飞'));
 $('[data-act="down"]').setAttribute('aria-label',t('Fly lower','向下飞'));
 let state='ready',y=132,target=132,angle=0,dir=0,distance=0,at=0,count=0,lives=3,flash=0,clock=0,history=idx(12).map(()=>132);
 const limit=n=>clamp(n,28,235);
 function update(){
  $('#gscore').innerHTML='<span id="plives" aria-label="'+t('Hearts left','剩余爱心')+': '+lives+'">'+'♥'.repeat(lives)+'♡'.repeat(3-lives)+'</span><span id="pcount">'+count+' / '+goal+'</span>';
  progress.setAttribute('width',352*Math.min(1,count/goal))
 }
 function draw(){
  paper.setAttribute('transform','translate('+planeX+' '+y.toFixed(1)+') rotate('+angle.toFixed(1)+')');
  clouds.setAttribute('transform','translate('+(-distance*.12%400).toFixed(1)+' 0)');
  wind.setAttribute('transform','translate('+(-distance*.22%40).toFixed(1)+' 0)');
  trail.setAttribute('d',quiet?'':'M'+(planeX-18)+' '+y.toFixed(1)+history.map((h,j)=>' L'+(planeX-20-j*5)+' '+h.toFixed(1)).join(''));
  rings.forEach((r,j)=>{
   const x=quiet?280+(j-at)*gap:r.x-distance;
   gates[j].setAttribute('transform','translate('+x.toFixed(1)+' '+r.y+')');
   gates[j].setAttribute('display',x < -22 || x > 423 || (quiet&&j!==at)?'none':'inline')
  });
  if(flash>0){burst.setAttribute('display','inline');burst.setAttribute('transform','translate('+(planeX+25)+' '+limit(y-12)+')');burst.setAttribute('opacity',Math.min(1,flash*2))}
  else burst.setAttribute('display','none')
 }
 function finish(win){
  state='done';dir=0;button.disabled=true;$$('.pmove').forEach(b=>b.disabled=true);
  result(win?t('Wonderful flight! All the rings collected.','飞得漂亮！圆环收集完成。'):t('Out of hearts. Aim for the centre of each ring!','爱心用完了，再试试对准圆环中心！'),win)
 }
 function pass(){
  const r=rings[at];if(!r||ended)return;
  const hit=Math.abs(y-r.y)<=r.r-5;
  r.hit=hit?1:-1;
  gates[at].setAttribute('opacity',hit?'.65':'.32');
  if(hit){
   count++;ticks[at].setAttribute('display','inline');bonus.textContent='+1';bonus.setAttribute('fill','#fff7ac');hint(t('Nice glide! Aim for the next ring.','漂亮！继续瞄准下一个圆环。'))
  }else{
   lives--;bonus.textContent='−♥';bonus.setAttribute('fill','#ffdcda');hint(t('Missed a ring! Adjust your height.','错过圆环啦！调整飞机高度。'))
  }
  flash=.7;at++;update();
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
   if(at<rings.length&&rings[at].x-planeX>=before-1e-6&&rings[at].x-planeX<=distance+1e-6)pass();
   flash=Math.max(0,flash-h)
  }
  history.unshift(y);history.pop();draw()
 }
 function setAltitude(n){target=limit(n);if(quiet){y=target;angle=0;draw()}}
 function begin(){
  if(state!=='ready')return;
  state='run';button.textContent=quiet?crossLabel:pauseLabel;hint(quiet?quietGuide:guide);
  if(!quiet)loop(tick)
 }
 onAction=op=>{
  if(op==='up'||op==='down'){setAltitude(target+(op==='up'?-28:28));return}
  if(op!=='launch')return;
  if(state==='ready'){begin();return}
  if(quiet){pass();draw();return}
  if(state==='run'){state='pause';dir=0;button.textContent=resumeLabel;hint(t('Flight paused.','飞行已暂停。'))}
  else if(state==='pause'){state='run';button.textContent=pauseLabel;hint(guide)}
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
  if(n){e.preventDefault();e.stopPropagation();if(state==='ready')begin();if(quiet){if(!e.repeat)setAltitude(target+n*28)}else dir=n}
  else if(e.key===' '&&e.target===field){e.preventDefault();if(!e.repeat)onAction('launch')}
 }
 function keyup(e){if(arrows[e.key]===dir)dir=0}
 function release(){dir=0}
 document.addEventListener('keydown',keydown);document.addEventListener('keyup',keyup);window.addEventListener('blur',release);document.addEventListener('visibilitychange',release);
 detach=()=>{document.removeEventListener('keydown',keydown);document.removeEventListener('keyup',keyup);window.removeEventListener('blur',release);document.removeEventListener('visibilitychange',release);field.onpointerdown=field.onpointermove=null;release()};
 update();draw();if(quiet)begin()
}
function chick(){
 const levels=[
 ['....','.#..','..#.','....'],
 ['.#...','.#.#.','...#.','.#..#','..#..'],
 ['...#..','.#.#.#','.#...#','.###..','...##.','.#....'],
 ['.....#.','.###.#.','.#.#...','.#.###.','...#...','.#####.','...#...'],
 ['.......#.', '.#####.#.', '.#...#...', '.#.#.###.', '...#...#.', '##.###.#.', '...#...#.', '.#.#.###.', '.#...#...']
 ];
 const N=levels[level].length,field=levels[level].join(''),home=N-1;
 let pos=N*(N-1),moves=0;
 cols=N;
 const shrub=svg('<path fill="#825229" d="M34 47h12v25H34Z"/><path fill="#2c8748" stroke="#2c5831" stroke-width="3" d="M40 6L15 35h9L8 53l28 8 34-8-14-18h9Z"/><path fill="#89bf45" d="M40 8L20 31l18-7 21 7Z"/>',80,80);
 const nest=svg('<path fill="#ffdc7e" stroke="#7c4023" stroke-width="3" d="M15 34h50v37H15Z"/><path fill="#e55535" stroke="#713920" stroke-width="3" d="M5 37L40 5l35 32H5Z"/><path fill="#803a20" d="M28 71V51q12-15 24 0v20Z"/>',80,80);
 const goal=t('Tap a neighbouring path to guide the chick home.','点小鸡上下左右的空地，送它回红屋顶的家。');
 board(goal,t('0 steps','0 步'),idx(N*N).map(j=>cell(j,j===home?t('Home','家'):field[j]==='#'?t('Tree','树'):t('Path ','空地 ')+(j+1),j===home?nest:field[j]==='#'?shrub:'',field[j]==='#'?'gtree':'')).join(''));
 const blocks=$$('[data-cell]');
 const neighbour=j=>Math.abs(j%N-pos%N)+Math.abs(Math.floor(j/N)-Math.floor(pos/N))===1&&field[j]!== '#';
 function turn(){
  blocks[pos].innerHTML=hutIcon(6);blocks[pos].setAttribute('aria-label',t('Chick','小鸡'));
  blocks.forEach((b,k)=>b.classList.toggle('way',neighbour(k)))
 }
 turn();
 onAction=j=>{
  if(!neighbour(j)){hint(t('Choose one of the glowing squares.','轻点小鸡身边亮起来的格子。'));return}
  blocks[pos].innerHTML='';blocks[pos].setAttribute('aria-label',t('Path ','空地 ')+(pos+1));
  pos=j;score(++moves+t(' steps',' 步'));hint(goal);
  if(pos===home){
   blocks.forEach(b=>b.classList.remove('way'));blocks[pos].innerHTML=nest+hutIcon(6);blocks[pos].classList.add('home');
   result(t('The chick is home!','小鸡平安到家了！'))
  }else turn()
 }
}

 start();
 return ()=>{ended=true;stop();root.onclick=root.onkeydown=root.oncontextmenu=null;root.replaceChildren()}
};
