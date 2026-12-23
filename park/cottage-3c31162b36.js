// Seven little one-screen games. Loaded the first time a cottage door is opened.
window.cottageGames=function({i,root,t,hutIcon,ctrl,hikerBody,quiet}){
 const $=q=>root.querySelector(q), $$=q=>[...root.querySelectorAll(q)];
 const idx=n=>Array.from({length:n},(_,k)=>k),rand=n=>Math.floor(Math.random()*n);
 function shuffle(a){for(let k=a.length-1;k>0;k--){let j=rand(k+1);[a[j],a[k]]=[a[k],a[j]]}return a}
 const act=(name,label,cl='')=>`<button type="button" class="${cl}" data-act="${name}">${label}</button>`;
 const cell=(j,label,body='',cl='')=>`<button type="button" data-cell="${j}" aria-label="${label}" class="${cl}">${body}</button>`;
 const svg=(s,w=400,h=285)=>`<svg class="gscene" aria-hidden="true" viewBox="0 0 ${w} ${h}">${s}</svg>`;
 const star=hutIcon(5);
 let level=0;
 const choose=(...a)=>a[level];
 let ended=false,frame=0,queue=new Set(),onAction,flag=null,cols=0;
 const delay=(fn,ms)=>{const id=setTimeout(()=>{queue.delete(id);if(!ended)fn()},ms);queue.add(id)};
 function stop(){cancelAnimationFrame(frame);frame=0;queue.forEach(clearTimeout);queue.clear()}
 function loop(fn){
  let last=0;
  function tick(now){
   if(ended||!root.isConnected)return;
   if(!document.hidden&&now-last>=32){fn(last?Math.min(.16,(now-last)/1000):0);last=now}
   if(!ended)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 function score(s){$('#gscore').textContent=s}
 function hint(s){$('#glegend').textContent=s}
 function result(s,win=true){
  ended=true;stop();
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
#cabinplay .gswim{position:absolute;display:block;width:23%;padding:0}
#cabinplay .gswim[hidden]{display:none}
@keyframes pond{0%{left:2%}100%{left:75%}}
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
 function start(){
  stop();ended=false;cols=0;flag=null;
  [pairs,sweeper,mining,fish,flowers,stars,chick][i]()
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
 function pairs(){
 const kinds=t(['Apple','Orange','Plum','Pear','Strawberry','Lemon','Watermelon','Kiwi'],['苹果','橙子','李子','梨','草莓','柠檬','西瓜','猕猴桃']);
 const fruit=(k)=>{
  if(!k)return hutIcon(0);
  if(k>5)return '<svg class="hutpic" viewBox="0 0 24 24">'+(k===6?'<path fill="#e74a57" stroke="#39904c" stroke-width="3" d="M2 8a10 10 0 0 0 20 0Z"/>':'<circle cx="12" cy="12" r="9" fill="#9cda49" stroke="#975024" stroke-width="3"/><circle cx="12" cy="12" r="4" fill="#fff5c4"/>')+'<path stroke="#342315" stroke-width="2" d="M7 11v2m5 1v2m5-5v2"/></svg>'
  const tint=['','#ff9422','#ad67c9','#b5d746','#ef465c','#ffde45'][k];
  const form=['','','','M10 5C3 9 9 10 4 14A9 6 0 1 0 20 14C15 10 21 6 10 5Z','M12 22C6 19-6 3 12 6 30 3 18 19 12 22Z','M2 17Q2 5 16 5l6-1-2 6q0 10-13 9Z'][k];
  return `<svg class="hutpic" aria-hidden="true" viewBox="0 0 24 24" stroke="#5a351e" stroke-width="1.4" fill="${tint}">${form?'<path d="'+form+'"/>':'<circle cx="12" cy="13" r="9"/>'}<path d="M11 7Q11 0 19 3Q18 7 11 7L8 2" fill="#71b945"/><path d="M7 13l2-3" stroke="#fff8b5" stroke-linecap="round"/>${k===4?'<path stroke="#ffdb73" d="M13 10v2m-3 2v2m5-3v2"/>':''}</svg>`
 };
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
 const goal=level+2;const instruction=t('Tap when the hook points to gold. Collect '+goal+'.','钩子对准金块时点一下，挖到 '+goal+' 块就过关。');
 const spots=[[50,159],[109,240],[169,155],[231,235],[278,155],[350,214]];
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
 ${spots.map(([x,y],j)=>chunk(x,y,j)).join('')}
 <g id="gcrane" transform="translate(200 63)"><path id="gaim" stroke="#fffad9" stroke-opacity=".65" stroke-width="2" stroke-dasharray="4 7"/>
 <path id="grope" stroke="#3d2226" stroke-width="5"/><path id="gfiber" stroke="#e9bb7a" stroke-width="2"/>
 <g id="ghook"><path fill="none" stroke="#402736" stroke-width="8" d="M0-12L-13-2l5 11M0-12L13-2 8 9"/><path fill="none" stroke="#cfe8ed" stroke-width="4" d="M0-12L-13-2l5 11M0-12L13-2 8 9"/><rect x="-6" y="-19" width="12" height="10" rx="3" fill="#e16a2f" stroke="#603119" stroke-width="2"/><g id="ghaul"></g></g>
 </g>`,400,285);
 board(quiet?t('Choose a nugget to dig up. Find '+goal+'.','点金块开挖，挖出 '+goal+' 块金子。'):instruction,'0 / '+goal,act('drop',scene,'gfield'),act('drop',t('Lower hook','下钩'),'gmain'));
 const field=$('.gfield'),lever=$('.gbar button'),arm=$('#gcrane'),hook=$('#ghook'),dashed=$('#gaim'),haul=$('#ghaul'),rope=$('#grope'),fiber=$('#gfiber');
 field.setAttribute('aria-label',quiet?t('Pick a nugget','选择一块金子'):t('Tap the mine to lower the hook','轻点矿洞放下钩子'));
 let time=0,l=38,a=0,phase=0,hit=-1,len=0,found=new Set();
 const project=()=>{
  let best=-1,reach=Math.min(188/Math.abs(Math.sin(a)),210/Math.cos(a));
  for(const [j,[x,y]] of spots.entries()){
   if(found.has(j))continue;
   const u=x-200,v=y-63,d=u*Math.sin(a)+v*Math.cos(a);
   if(d<reach&&Math.abs(u*Math.cos(a)-v*Math.sin(a))<choose(32,29,26,23,20)){best=j;reach=d}
  }
  hit=best;len=reach
 };
 function render(){
  arm.setAttribute('transform','translate(200 63) rotate('+(-a*180/Math.PI)+')');
  hook.setAttribute('transform','translate(0 '+l+')');
  const path='M0 0V'+(l-15);
  rope.setAttribute('d',path);fiber.setAttribute('d',path);
  dashed.setAttribute('d',phase?'':('M0 48V'+(len-18)));
  dashed.setAttribute('stroke',hit<0?'#ffdcc4':'#fffbd4')
 }
 function collect(){
  if(hit>=0){found.add(hit);$('#ore'+hit).style.display='none';score(found.size+' / '+goal)}
 }
 function dock(){
  phase=0;haul.replaceChildren();lever.disabled=false;
  if(found.size===goal){field.disabled=lever.disabled=true;result(t('Gold collected!','金块收齐了！'));return}
  hint(hit<0?t('Missed! Line up the dotted guide and try again.','没挖中，沿着虚线瞄准再来一次。'):t('Nice catch! Keep digging.','挖到了！继续找下一块。'))
 }
 function draw(dt){
  if(phase===0){time+=dt;a=1.12*Math.sin(time*choose(.8,1,1.2,1.45,1.7));project()}
  else if(phase===1){
   l=Math.min(len,l+300*dt);
   if(l>=len){
    phase=2;collect();
    if(hit>=0)haul.innerHTML='<g transform="scale(.78)">'+chunk(0,7,'Trip')+'</g>'
   }
  }else{
   l=Math.max(38,l-(hit<0?350:225)*dt);
   if(l<=38)dock()
  }
  render()
 }
 field.onclick=e=>{
  if(!quiet||ended)return;
  e.stopPropagation();
  const r=field.getBoundingClientRect();
  const x=e.detail?400*(e.clientX-r.left)/r.width:200,y=e.detail?285*(e.clientY-r.top)/r.height:200;
  hit=idx(spots.length).filter(j=>!found.has(j)).sort((j,k)=>Math.hypot(spots[j][0]-x,spots[j][1]-y)-Math.hypot(spots[k][0]-x,spots[k][1]-y))[0];
  collect();dock()
 };
 onAction=()=>{
  if(phase!==0)return;
  if(quiet){field.click();return}
  project();phase=1;lever.disabled=true;render()
 };
 draw(0);if(!quiet)loop(draw)
}
function fish(){
 const goal=level+3;const types=t(['Blue fish','Golden fish','Red fish'],['蓝色小鱼','金色小鱼','红色小鱼']);
 const bg=svg(`<defs><linearGradient id="river" x2="0" y2="1"><stop stop-color="#138182"/><stop offset=".36" stop-color="#29c7bc"/><stop offset="1" stop-color="#23799d"/></linearGradient></defs>
 <path fill="url(#river)" d="M0 0h400v285H0Z"/>
 ${idx(40).map(k=>`<path d="M${k*107%400-5} ${14+k*k*29%255}q10 -4 20 0t20 0" stroke="#bcfff4" stroke-opacity=".37" stroke-width="2" fill="none"/>`).join('')}
 ${idx(17).map(k=>`<circle cx="${k*29%406}" cy="${k%2?-3:289}" r="${15+(k*79)%23}" fill="${k%3?'#599f38':'#a4ce42'}" stroke="#305b35" stroke-width="3"/>`).join('')}
 <g transform="translate(26 23) scale(1.7)">${hutIcon(4).replace('class="hutpic"','width="20" height="20"')}</g>`);
 const swimmers=types.map((name,k)=>{
  const color=['#52b8f9','#ffbf2f','#ff7252'][k];
  return cell(k,name,svg(`<g transform="${k===1?'translate(80) scale(-1 1)':''}">
  <ellipse cx="41" cy="38" rx="28" ry="6" fill="#0e556d" opacity=".4"/>
  <path fill="${color}" stroke="#273747" stroke-width="2.3" d="M23 19Q37 3 46 10Q69 7 74 24Q70 37 46 38Q31 38 23 29L7 37Q1 25 7 12Z"/>
  <path fill="#fff4cb" d="M25 27Q54 34 71 25Q68 35 48 36Q34 36 25 27M37 13q4-3 8-3l-2 15-8-1Z"/>
  <circle cx="60" cy="20" r="5" fill="#24303c"/><circle cx="62" cy="18" r="1.8" fill="white"/>
  <path stroke="#fff5c3" stroke-width="3" d="M48 15l6-1"/></g>`,80,48),'gswim')
 }).join('');
 board(t('Catch '+goal+' fish.','点一下游过的小鱼，钓到 '+goal+' 条就过关。'),'0 / '+goal,bg+swimmers);
 const targets=$$('.gswim');let count=0;
 targets.forEach((b,j)=>{b.style.top=(13+j*28)+'%';b.style.left=[15,56,35][j]+'%';if(!quiet)b.style.animation='pond '+([7,8,7.6][j]/(1+level*.46))+'s ease-in-out -'+[1.4,2.3,3.4][j]+'s infinite alternate'});
 onAction=j=>{
  const b=targets[j];if(b.hidden)return;
  b.hidden=true;score(++count+' / '+goal);
  if(count===goal){targets.forEach(b=>b.style.animationPlayState='paused');result(t('A perfect catch!','小鱼钓够啦！'))}
  else if(count<=goal-3)delay(()=>{b.style.left=(10+rand(58))+'%';b.hidden=false},420)
 }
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
function stars(){
 const dots=choose([[200,35],[346,143],[200,249],[54,143]],[[200,36],[340,125],[298,233],[102,233],[60,125]],[[200,36],[330,90],[330,196],[200,249],[70,196],[70,90]],[[200,31],[241,104],[349,143],[241,181],[200,254],[159,181],[51,143],[159,104]],[[200,248],[111,175],[71,119],[95,62],[154,51],[200,94],[246,51],[305,62],[329,119],[289,175]]),goal=dots.length;
 const sky=svg(`<defs><linearGradient id="nightfall" x2="0" y2="1"><stop stop-color="#1e2554"/><stop offset="1" stop-color="#855184"/></linearGradient></defs>
 <path fill="url(#nightfall)" d="M0 0H400V285H0Z"/>
 ${idx(104).map(j=>`<circle cx="${j*73%391}" cy="${j*j*17%282}" r="${1+(j%4===1)}" fill="#fffad4" opacity=".63"/>`).join('')}
 <path fill="#ffecaa" d="M362 16a22 22 0 1 0 20 28q-28 5-20-28"/>
 <path fill="#3a3457" d="M0 266l71-39 90 42 114-16 74-36 51 29v39H0Z"/><path fill="#231e46" d="M0 279l77-21 114 18 143-24 66 15v18H0Z"/>
 <polyline id="gpath" points="" stroke="#ffde69" stroke-linejoin="round" stroke-width="5" fill="none"/>`);
 board(t('Connect stars 1 to '+goal+' in order.','从 1 连到 '+goal+'，看看会出现什么。'),'0 / '+goal,sky+dots.map(([x,y],j)=>cell(j,''+(j+1),star+'<b>'+(j+1)+'</b>','glight')).join(''));
 const lights=$$('.glight'),line=$('#gpath');
 lights.forEach((b,k)=>{b.style.left=dots[k][0]/4+'%';b.style.top=dots[k][1]/2.85+'%'});
 let n=0;
 onAction=j=>{
  if(j!==n){hint(t('Find star ','找一找第 ')+(n+1)+t('.',' 颗星。'));return}
  lights[j].classList.add('lit');n++;score(n+' / '+goal);hint(t('Next star ','下一颗星是 ')+(n+1));
  const path=dots.slice(0,n);
  if(n===goal){path.push(dots[0]);line.setAttribute('fill','#ffacb833');result(t('You drew a '+choose('diamond','pentagon','hexagon','star','heart')+'!', '夜空里出现了'+choose('菱形','五边形','六边形','四角星','爱心')+'！'))}
  line.setAttribute('points',path.map(p=>p.join(',')).join(' '))
 }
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
