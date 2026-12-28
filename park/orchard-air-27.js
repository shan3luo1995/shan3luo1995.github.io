// Each pilot has a private distance. Only the outer 52 tiles are shared.
const end=56,ring=(s,d)=>(s*13+d)%52;
const range=n=>Array.from({length:n},(_,i)=>i);
const colors=['#df5440','#27936b','#307dc6','#da8b20'];
const dark=['#992c26','#116149','#224f98','#945414'];
const paper=['#ffe6d5','#ddf5dc','#daedff','#ffedb2'];
const spin=(s,x,y)=>s?spin(s-1,14-y,x):[x,y];
const track=range(52).map(k=>{
 const j=k%13;
 return spin(Math.floor(k/13),...(j<5?[j+1,6]:j<11?[6,10-j]:[j-4,0]))
});
function home(s,i,n=4){
 const [x,y]=spin(s,2.5,2.5);
 return [x+(n===1||n===3&&i===2?0:i%2?1.12:-1.12),y+(s===0||s===3?-.41:.39)+(n<=2?0:i<2?-.99:.99)]
}
const heading=(s,d)=>{
 if(d<0)return s*90-35;
 if(d>=50)return s*90+90;
 const [x,y]=track[ring(s,d)],[u,v]=track[ring(s,d+1)];
 return Math.round(Math.atan2(u-x,y-v)*180/Math.PI)
};
const pos=(s,i,d,n)=>d<0||d===end?home(s,i,n):d<=50?track[ring(s,d)]:spin(s,d-50,7);
const coord=x=>15+x*28;
const move=([x,y])=>'translate('+coord(x)+' '+coord(y)+')';
function options(g,side){
 const {die,p}=g,s=side[g.turn];
 const actions=[];
 p[g.turn].forEach((from,i)=>{
  if(from===end||!g.sprint&&from<0&&die<5)return;
  let to=from<0?g.sprint?die:0:from+die;
  if(to>end)to=g.sprint?end:end*2-to;
  const jump=to===16?12:to>=4&&to<=44&&to%4===0?4:0;
  to+=jump;
  const hits=[];
  if(to<=50)side.forEach((v,k)=>{
   if(s===v)return;
   p[k].forEach((d,j)=>{if(d>=0&&d<=50&&ring(v,d)===ring(s,to))hits.push([k,j])})
  });
  actions.push({i,from,to,jump,hits})
 });
 return actions
}
const styles=`<style>
#cabinplay .game0{margin:auto;width:min(100%,max(216px,calc(94dvh - 337px)));background:#f3edce;border-color:#86542f}
#cabinplay .game0 .airview{width:100%;aspect-ratio:1;overflow:hidden;overscroll-behavior:contain}
#cabinplay .airview svg{display:block;width:100%;height:auto}
#cabinplay .airview.zoomed{overflow:auto;scrollbar-width:thin}
#cabinplay .airview.zoomed svg{width:165%}
#cabinplay .airview.zoomed.panning{cursor:grabbing}
#cabinplay .airview.zoomed:not(.panning){cursor:grab}
#cabinplay .airteams{display:none}
#cabinplay .game0 [data-act]{cursor:pointer}
#cabinplay .game0+.gbar{display:grid;grid-template-columns:1fr auto;gap:6px}
#cabinplay .airturn{display:flex;justify-content:center;align-items:center;gap:5px;min-height:42px}
#cabinplay .airturn>button{flex:1;flex-direction:column;display:flex;align-items:center;justify-content:center;padding:3px;min-width:32px;min-height:41px}
#cabinplay .airturn button.airpick,#cabinplay .airturn button.airboost{display:flex;flex-direction:row;align-items:center;gap:6px;background:#fff5d3;color:#663715}
#cabinplay .airturn button.airboost{background:#286d67;color:#fff8cb;flex-direction:column;gap:1px;font-size:12px}
#cabinplay .airturn .airpick svg{width:26px;height:26px;flex-shrink:0}
#cabinplay .airturn button.airpick:hover{background:#ffdc8b}
#cabinplay .airturn .active small{display:block;font-size:10px;color:#fff5be}
#cabinplay .airturn .active{background:var(--pilot);color:white;border-color:var(--pilot)}
#cabinplay .airdie{border:1.5px solid #805537;background:#fffcf0;box-shadow:0 2px #bc874c;border-radius:9px;width:37px;height:37px;padding:5px;flex:none}
#cabinplay .airguide{grid-column:1/-1;display:flex;justify-content:space-between;gap:4px;align-items:start}
#cabinplay .airguide button{font-size:12px;flex:none;min-height:25px;padding:3px 6px;box-shadow:none}
#cabinplay .airturn button[data-act=wind]{flex:.67;min-width:65px;color:#164b66;background:#def4ff;border-color:#447992;box-shadow:0 2px #629ab3}
#cabinplay .airhelp{padding-block:3px;font-size:12px;color:#5c462d;line-height:1.55}
#cabinplay .airhelp summary{cursor:pointer;color:#255949;font-weight:700}
#cabinplay .airhelp p{margin:5px 0}
#cabinplay:has(.game0) .gline{font-size:14px;margin-bottom:4px}
#cabinplay:has(.game0) #gscore{padding:4px 7px;font-size:13px}
#cabinplay .airguide{flex-wrap:wrap;align-items:center}
#cabinplay .airguide .airhelp[open]{flex-basis:100%}
#cabinplay:has(.game0) .airguide button{min-height:28px;line-height:1.1}
#cabinplay .airguide [data-act=magnify]{margin-left:auto}
#cabinplay .airview .airhalo{transform-box:fill-box;transform-origin:center}
@media(prefers-reduced-motion:no-preference){
 #cabinplay .airview:not(.still) .airhalo{animation:airwave .78s ease-out 2}
 @keyframes airwave{to{scale:1.52;opacity:.08}}
}
@media(max-width:819px) and (min-height:536px), (min-width:820px) and (orientation:portrait){
 dialog.cottage:has(.game0){width:min(99vw,calc(96dvh - 238px));max-width:99vw;max-height:98dvh}
 dialog.cottage:has(.game0) .dtop{padding:4px 10px}
 dialog.cottage:has(.game0) .dcontent{padding:6px 4px 9px}
 #cabinplay:has(.game0) .game0{width:min(100%,max(228px,calc(97dvh - 313px)))}
 #cabinplay:has(.game0) :is(.gbar,.gfoot,#gmedal){margin-top:7px}
 #cabinplay:has(.game0) :is(.glevels,.gline,.gbar,.gfoot,#gmedal){margin-inline:3px}
}
@media(min-width:820px) and (min-height:536px) and (orientation:landscape){
 dialog.cottage:has(.game0){--rail:clamp(278px,25vw,338px);width:min(97vw,calc(min(875px,96dvh - 94px) + var(--rail) + 48px));max-width:98vw;max-height:97dvh}
 dialog.cottage:has(.game0) .dcontent{padding:12px 13px 14px}
 #cabinplay:has(.game0){display:grid;grid-template-columns:minmax(0,1fr) var(--rail);grid-template-rows:auto auto 1fr auto auto;align-items:center;gap:10px 16px}
 #cabinplay:has(.game0)>.game0{grid-column:1;grid-row:1/6;width:100%}
 #cabinplay:has(.game0)>:is(.gline,.glevels,.gbar,.gfoot,#gmedal){margin:0;grid-column:2}
 #cabinplay:has(.game0) .gline{font-size:15px}
 #cabinplay .game0+.gbar{align-self:stretch;grid-template-columns:minmax(0,1fr) auto;align-content:center;gap:12px 6px}
 #cabinplay .airteams{display:grid;grid-template-columns:1fr 1fr;grid-column:1/-1;gap:8px}
 #cabinplay .airteams>span{display:flex;align-items:center;justify-content:space-evenly;background:var(--sky);color:var(--c);padding:8px 1px;gap:2px;font-size:14px;border-radius:12px;border:2px solid transparent}
 #cabinplay .airteams .now{border-color:var(--c);box-shadow:0 2px var(--c)}
 #cabinplay .airteams svg{width:38px;height:38px}
 #cabinplay .airturn{grid-column:1/-1;min-height:52px}
 #cabinplay .airturn>button{min-height:50px;font-size:16px}
 #cabinplay .airguide{grid-column:1;grid-row:3;justify-content:start;gap:6px}
 #cabinplay .airguide button{min-height:36px}
 #cabinplay .airguide [data-act=magnify]{margin-left:0}
 #cabinplay .airguide details{display:block;flex-basis:100%;order:3;font-size:13px}
 #cabinplay:has(.game0) .airguide button,#cabinplay:has(.game0) [data-act=crew]{min-height:34px;font-size:13px;padding:4px 7px}
 #cabinplay:has(.game0) [data-act=crew]{grid-column:2;grid-row:3;align-self:start}
 #cabinplay:has(.game0) #gmedal{flex-wrap:wrap;line-height:1.65}
}
@media(min-width:820px) and (min-height:536px) and (max-height:625px){
 #cabinplay:has(.game0){row-gap:5px}#cabinplay .game0+.gbar{row-gap:7px}
 #cabinplay .airteams>span{padding:3px 1px}#cabinplay .airteams svg{width:30px;height:30px}
}
@media(max-width:365px){#cabinplay .airguide{gap:2px}#cabinplay:has(.game0) .airguide button{font-size:11.5px;padding:3px 4px}#cabinplay:has(.game0) .gline{font-size:12.5px}#cabinplay .airturn>button{padding:3px}#cabinplay .airturn{gap:3px}#cabinplay .airdie{width:30px;height:30px;padding:4px}#cabinplay .game0+.gbar{gap:4px}}
</style>`;
function airport(side,n,labels){
 // The plane banks under the pilot. Faces stay upright and readable at turns.
 const ears=[
  '<path d="M-6-3l.5-6 4 3m3 0 4-3 .5 6" fill="#ffac65"/>',
  '<circle cx="-4" cy="-5" r="3" fill="#9bd674"/><circle cx="4" cy="-5" r="3" fill="#9bd674"/>',
  '<path d="M-5-4Q-9-13-5-12Q-3-12-2-5M2-5Q4-13 6-12Q9-10 5-3" fill="#fff"/>',
  '<path d="M-2-4l-2-5 4 2 3-2-1 5" fill="#f98535"/>'
 ];
 const jet=`<g id="airjet" stroke="#462e25" stroke-width="1.2" stroke-linejoin="round">
  <path d="M-6 11q0-3 4-5l-2-3Q-15 7-14 1q0-3 9-5Q-5-13 0-13T5-4q9 2 9 5 1 6-10 2L2 6q4 2 4 5l-6-1Z" fill="currentColor"/>
  <path d="M-11-1v5M11-1v5" stroke="#fff8db" stroke-width="2"/>
  <path d="M-3-9Q0-14 3-9" fill="#fcfff2" stroke="none"/>
 </g>${ears.map((e,s)=>`<g id="pup${s}" stroke="#422b29" stroke-width="1.05" stroke-linejoin="round" stroke-linecap="round">${e}
  <ellipse cy="-1" rx="6.2" ry="5.1" fill="${['#ffe0b7','#c4ed9e','#fff9f5','#ffef88'][s]}"/>
  <path d="M-2.7-2v1.2M2.7-2v1.2" stroke-width="1.65"/>
  <path d="M-1 .2Q0 2 1 .2"/><path d="M-4.7 .5h1.3m6.8 0h1.3" stroke="#f08072" stroke-width="1.3"/></g>`).join('')}`;
 const star='<path id="airstar" d="M0-10 3-3 10-3 5 2 6 9 0 6-6 9-5 2-10-3-3-3Z" fill="#ffcf42" stroke="#a35719" stroke-width="1.5"/>';
 const hangars=colors.map((color,s)=>{
  const [x,y]=spin(s,2.5,2.5),k=side.indexOf(s);
  const pad=range(n).map(i=>`<circle transform="${move(home(s,i,n))}" r="21" fill="#fffaf0" stroke="${dark[s]}" stroke-width="2"/>`).join('');
  const idle=`<g transform="${move([x,y])}"><path fill="#fff" d="M-45-10q-10-20 8-17q6-17 19-1q15 0 10 18ZM8 29q-7-16 6-16q9-17 19-6q17-1 14 22Z"/><path fill="#efd09f" stroke="#80532d" d="M-8 10H8L6 20H-6Z"/>
   <path d="M-8 12C-53-34 53-34 8 12Z" fill="${color}"/><path d="M-3 12C-19-34 19-34 3 12Z" fill="#fff5ce"/></g>`;
  return `<rect x="${coord(x)-76}" y="${coord(y)-76}" width="152" height="152" rx="23" fill="${paper[s]}" stroke="${color}" stroke-width="4"/>
   ${k<0?idle:pad+`<text id="base${k}" x="${coord(x)}" y="${coord(y)+(s===0||s===3?63:-51)}" fill="${dark[s]}" font-size="15">${labels[s]}</text>`}`
 }).join('');
 const road=track.map((p,j)=>{
  const s=j%4;
  return `<g transform="${move(p)}"><rect x="-13" y="-13" width="26" height="26" rx="6" fill="${paper[s]}" stroke="${colors[s]}" stroke-width="1.5"/>
   ${j%13===3?'<use href="#airstar"/>':j%13===0?`<path transform="rotate(${90*s})" d="M-7-5 2-5 2-9 10 0 2 9 2 5-7 5Z" fill="${colors[s]}"/>`:`<circle r="3.4" fill="${colors[s]}"/>`}</g>`
 }).join('');
 // Five inner steps (51–55) and the centre (56). The last roll may rebound.
 const runways=colors.map((color,s)=>range(5).map(j=>`<g transform="${move(spin(s,1+j,7))} rotate(${s*90})"><rect x="-13" y="-13" width="26" height="26" rx="4" fill="${color}"/><path stroke="#fff" stroke-width="3" fill="none" d="M-4-6 3 0-4 6"/></g>`).join('')).join('');
 return `<svg viewBox="0 0 422 422" aria-hidden="true" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="800">
 <defs>${jet}${star}</defs><rect width="422" height="422" fill="#fcf4d8"/>${hangars}${road}${runways}
 <circle cx="211" cy="211" r="38" fill="#ffedaa" stroke="#ae6c28" stroke-width="2"/><circle cx="211" cy="211" r="32" fill="#fff9df" stroke="#dfa63e" stroke-width="2" stroke-dasharray="6 3"/><use href="#airstar" transform="translate(211 211) scale(2.25)"/>
 <g id="airpawns"></g></svg>`
}
export function mount({sprint=false,level,local,restart,quiet,t,root,act,board,delay,hint,score,goalNote,finishGame,result,switchMode}){
 const side=local||level<2?[0,2]:level<4?[0,1,2]:[0,1,2,3];
 const n=sprint?2:[1,2,2,3,4][level],labels=t(['Red','Green','Blue','Amber'],['红队','绿队','蓝队','黄队']);
 const prefix=sprint?'park.hut.rally.':'park.hut.air.';
 const key=prefix+'v1.'+level+(local?'.duo':'.solo');
 const $=q=>root.querySelector(q);
 let g={sprint,p:side.map(()=>range(n).map(i=>sprint?i*3:i?-1:0)),turn:0,die:0,feats:side.map(()=>0)};
 let resumed=false,busy=false,over=false,quick=sprint||level>=2;
 const save=()=>{
  try{
   if(over)localStorage.removeItem(key);
   else{
    localStorage.setItem(key,JSON.stringify(g));
    localStorage.setItem(prefix+'last',level+(local?'.duo':'.solo'))
   }
  }catch{}
 };
 if(!restart)try{
  const a=JSON.parse(localStorage.getItem(key)),num=(x,l,r)=>Number.isInteger(x)&&x>=l&&x<=r;
  if(a&&num(a.turn,0,side.length-1)&&num(a.die,0,sprint?11:6)&&a.p.length===side.length&&a.feats.length===side.length&&
     side.every((_,k)=>Array.isArray(a.p[k])&&a.p[k].length===n&&a.p[k].every(d=>num(d,-1,end))&&a.p[k].some(d=>d<end)&&num(a.feats[k],0,10000))){
   if(!sprint||a.p.every(team=>team.every(d=>d!==end))&&(!a.dice||Array.isArray(a.dice)&&a.dice.length===2&&a.dice.every(v=>num(v,1,6))&&a.dice[0]!==a.dice[1])){
    g=a;g.sprint=sprint;resumed=true
   }
  }
 }catch{}
 if(!Array.isArray(g.wind)||g.wind.length!==side.length||g.wind.some(v=>typeof v!=='boolean'))g.wind=side.map(()=>true);
 save();
 const turnName=()=>labels[side[g.turn]],human=()=>local||g.turn===0;
 const landed=k=>g.p[k].filter(d=>d===end).length;
 const info=t('5 or 6 launches a plane. A 6 earns another roll.','掷出 5 或 6 起飞，6 点可再掷一次。');
 const tail=t('Once per team, use Tailwind for a guaranteed six.','每队有一次顺风，直接掷出 6 点。');
 const sprintTip=t('Choose a die, then a plane. Land one to win.','先选点数，再选飞机。任一架到中心即胜。');
 const help=sprint?`<details class="airhelp"><summary>${t('Sprint rules','竞速玩法')}</summary><p>${sprintTip} ${t('Every team starts with two planes in flight. Match a colour for +4 or the star for +12. Catch a rival to send it back to its hangar. Any roll relaunches it and moves that many steps.','每队两架都已起飞。同色格跳 4 格，己方星格跳 12 格。落在对方的飞机上可撞回机库，下次任选点数就能从起点飞出相应步数。')}</p><p>${t('Fall 10 squares behind the leader to combine both dice once per team. Overshooting the finish counts. No extra turns.','落后领跑队至少 10 格时，可用一次两骰相加的冲刺。超过终点也算抵达，6 点不再连掷。')}</p></details>`:`<details class="airhelp"><summary>${local?t('Duo','双人'):t('Solo','人机')} · ${t('Rules','玩法')} · ${n} ${t('each','架/队')}</summary>
 <p>${t('Red starts. The first plane is on the runway. Roll and choose one plane. Travel clockwise. '+info+' '+tail+' Land on your colour for +4 or your coloured star for +12, once per move. Catch opponents on the final tile to send them home.','红队先手，每队首架已上跑道。掷骰后选一架顺时针飞行。'+info+tail+'落在己方同色格跳 4 格，同色星格直飞 12 格，每步只跳一次。最终落点的对方飞机会被撞回机库。')}</p>
 <p>${t('No jumps at launch or near home. Follow your runway to the centre. Overshooting bounces back. Land every plane first to win. Solo and two-player games resume separately.','起飞和最后 8 格不跳。沿同色跑道回中心，超过终点要退回多出的步数。先让全队抵达者获胜。人机和双人分别续局。')}</p></details>`;
 const pace=()=>t('CPU '+(quick?'fast':'normal'),'电脑'+(quick?'快进':'常速'));
 board('', '', styles+'<div class="airview'+(quiet?' still':'')+'">'+airport(side,n,labels)+'</div>','<div class="airteams">'+side.map((s,k)=>`<span id="team${k}" style="--sky:${paper[s]};--c:${dark[s]}"><svg viewBox="-16 -16 32 32" aria-hidden="true"><use href="#airjet" color="${colors[s]}"/><use href="#pup${s}"/></svg>${labels[s]} <b></b></span>`).join('')+'</div><div class="airturn"></div>'+act('crew',local?t('vs CPU','切回人机'):t('2 players','双人玩'))+'<div class="airguide">'+help+act('magnify',t('Zoom +','放大 ＋'))+(local?'':act('pace',pace()))+'</div>');
 const controls=$('.airturn'),pawns=$('#airpawns'),view=$('.airview'),zoom=$('[data-act=magnify]');
 let enlarged=false,pan=null;
 function centre([x,y]){
  if(!enlarged)return;
  view.scrollLeft=view.scrollWidth*coord(x)/422-view.clientWidth/2;
  view.scrollTop=view.scrollHeight*coord(y)/422-view.clientHeight/2
 }
 zoom.setAttribute('aria-pressed','false');
 zoom.onclick=e=>{
  e.stopPropagation();enlarged=!enlarged;
  view.classList.toggle('zoomed',enlarged);
  zoom.textContent=enlarged?t('Fit','还原'):t('Zoom +','放大 ＋');
  zoom.setAttribute('aria-pressed',enlarged);
  const i=g.p[g.turn].findIndex(d=>d>=0&&d<end);
  centre(i<0?home(side[g.turn],0,n):pos(side[g.turn],i,g.p[g.turn][i],n))
 };
 // Touch and trackpads scroll the enlarged view natively.
 view.onpointerdown=e=>{
  if(!enlarged||e.pointerType!=='mouse'||e.button||e.target.closest('[data-act]'))return;
  pan=[e.clientX+view.scrollLeft,e.clientY+view.scrollTop];
  view.setPointerCapture(e.pointerId);view.classList.add('panning')
 };
 view.onpointermove=e=>{if(pan){view.scrollLeft=pan[0]-e.clientX;view.scrollTop=pan[1]-e.clientY}};
 view.onlostpointercapture=()=>{pan=null;view.classList.remove('panning')};
 const target=sprint?[2,2,3,3,4][level]:(local?[2,2,2,4,7]:[2,2,3,7,16])[level];
 const grade=()=>{
  const k=local?g.turn:0;
  const task=!sprint&&level?t('Captures + star flights','撞机与星格飞跃'):t('Captures + jumps','撞机与跳格');
  goalNote(t('★★★ ','三星 · ')+(local?labels[side[k]]+' ':'')+task+' '+Math.min(g.feats[k],target)+'/'+target)
 };
 function dieFace(d=g.die){
  if(d>6)return '<b>+'+d+'</b>';
  const spots=[[0,0],[-7,-7],[7,7],[-7,7],[7,-7],[7,0],[-7,0]];
  return `<svg class="airdie" aria-label="${d}" viewBox="-11 -11 22 22">${[[0],[0],[1,2],[0,1,2],[1,2,3,4],[0,1,2,3,4],[1,2,3,4,5,6]][d].map(j=>`<circle cx="${spots[j][0]}" cy="${spots[j][1]}" r="2.35" fill="${d===1?colors[0]:'#533829'}"/>`).join('')}</svg>`
 }
 const standing=k=>sprint?Math.max(0,...g.p[k])+'/'+end:landed(k)+'/'+n;
 function draw(choices=[],departing=-1){
  let html='',targets='';
  // Mark each unique destination once, even with three planes ready for take-off.
  for(const to of new Set(choices.map(a=>a.to))){
   const group=choices.filter(a=>a.to===to),a=group[0],s=side[g.turn];
   const full=to!==end&&(a.hits.length||g.p[g.turn].includes(to)),ink=dark[s];
   const tag=group.length===1?a.i+1:'×'+group.length;
   targets+=`<g pointer-events="none" transform="${move(to===end?[7,7]:pos(s,a.i,to))}">
    <circle fill="${full?'none':'#fff4aa'}" stroke="${ink}" stroke-width="2" stroke-dasharray="4 2" r="${full?14:12}"/>
    ${full?'':`<text font-size="${group.length>1?12:16}" y="5" fill="${ink}">${tag}</text>`}</g>`
  }
  side.forEach((s,k)=>{
   const team=$('#team'+k);team.classList.toggle('now',k===g.turn);
   team.querySelector('b').textContent=standing(k);
   $('#base'+k).textContent=(k===g.turn?'• ':'')+labels[s]+'  '+standing(k);
   g.p[k].forEach((d,i)=>{
    const moving=k===g.turn&&choices.some(a=>a.i===i);
    const angle=heading(s,d);
    const leaving=k===g.turn&&i===departing;
    const pile=d>=0&&d!==end&&!leaving?g.p[k].filter((x,r)=>x===d&&(k!==g.turn||r!==departing)).length:1;
    const at=pos(s,i,d,n),size=d<0&&!leaving?1.48:1;
    const badge=pile>1?'×'+pile:i+1;
    html+=`<g id="jet${k}-${i}" ${moving?'data-act="fly:'+i+'"':''} transform="${move(at)}">
     ${moving?`<circle class="airhalo" r="${15*size}" stroke="#fa9200" stroke-width="2.5" fill="none"/>`:''}
     <g class="prop">
      <circle r="${13.4*size}" fill="${moving?'#fff09a':'#fffdee'}" stroke="${moving?'#d77307':dark[s]}" stroke-width="${moving?2.8:1.5}"/>
      ${d===end?`<path d="M-8 0l6 6L9-7" stroke="${dark[s]}" stroke-width="4" fill="none"/>`:`<g transform="scale(${size})">
       <use href="#airjet" color="${colors[s]}" transform="rotate(${angle})"/><use href="#pup${s}"/></g>
       <g transform="translate(${8*size} ${8*size}) scale(${size>1?1.22:1})">
        <circle r="7" fill="${dark[s]}" stroke="white" stroke-width="1"/><text y="3.8" font-size="${pile>1?8:11}" fill="white">${badge}</text>
       </g>`}
     </g></g>`
   })
  });
  pawns.innerHTML=html+targets;
  score(turnName()+' '+standing(g.turn))
 }
 function message(a){
  if(!a)return t('No launch','等待起飞');
  const name=t('Plane '+(a.i+1),(a.i+1)+' 号');
  return name+(a.to===end?t(' landed','抵达终点'):a.hits.length?t(' captured '+a.hits.length,' 撞回 '+a.hits.length+' 架'):a.jump===12?t(' express +12',' 星格飞跃 +12'):a.jump?t(' jump +4',' 同色跳 +4'):a.from<0?t(' launched',' 起飞'):a.to<a.from+g.die?t(' bounced back',' 折返'):t(' moved',' 前进'))
 }
 function next(a){
  const k=g.turn,s=side[k],summary=turnName()+' '+g.die+t(' · ',' 点 · ')+message(a);
  if(a){
   g.p[k][a.i]=a.to;
   for(const [r,j] of a.hits)g.p[r][j]=-1;
   g.feats[k]+=a.hits.length+Number(a.jump===12||(!level||sprint)&&a.jump===4)
  }
  if(landed(k)===(sprint?1:n)){
   over=true;save();draw();controls.innerHTML=dieFace();$('[data-act=crew]').disabled=true;
   const label=turnName()+(sprint?t(' wins the sprint!','率先抵达！'):t(' landed every plane!', '全员抵达！'));
   if(human())finishGame(label,1+Number(g.feats[k]>=target/2)+Number(g.feats[k]>=target));else result(label,false);
   return
  }
  const extra=!sprint&&g.die===6;g.dice=null;
  if(!extra)g.turn=(g.turn+1)%side.length;
  g.die=0;save();busy=false;
  ready(summary+(extra?t(' · Roll again',' · 再掷一次'):''))
 }
 function fly(a){
  busy=true;
  const rolled=g.die;
  controls.innerHTML=dieFace()+`<b>${message(a)}</b>`;draw([],a?.i);
  const fast=!human()&&quick;
  if(!a||quiet){delay(()=>next(a),quiet?100:fast?145:320);return}
  const pawn=$('#jet'+g.turn+'-'+a.i),s=side[g.turn],jet=pawn.querySelector('.prop');
  const destination=d=>d===end?[7,7]:pos(s,a.i,d,n);
  const points=[destination(a.from)];
  if(a.from>=0)for(let j=1;j<=rolled&&(!sprint||a.from+j<=end);j++)points.push(destination(Math.min(a.from+j,end*2-a.from-j)));
  if(a.jump||a.from<0)points.push(destination(a.to));
  const last=points.at(-1);
  pawns.appendChild(pawn);
  if(enlarged&&!pan){
   // Keep both ends of ordinary flights in view without moving a user's drag.
   const first=points[0];
   centre(last.map((v,i)=>v+Math.max(-3.75,Math.min(3.75,(first[i]-v)/2))))
  }
  const sprite=jet.querySelector('use');
  sprite.setAttribute('transform','rotate('+heading(s,a.to)+')');
  if(!jet.animate){pawn.setAttribute('transform',move(last));delay(()=>next(a),180);return}
  // One native animation per move, with a short arc for take-off and shortcuts.
  const keys=[],x0=points[0][0],y0=points[0][1];
  const at=(x,y,z,r,ms)=>keys.push({transform:`translate(${28*(x-x0)}px,${28*(y-y0)}px) rotate(${r}deg) scale(${z})`,offset:ms});
  let ms=0;
  at(x0,y0,a.from<0?1.48:1,0,ms);
  for(let j=1;j<points.length;j++){
   const [x,y]=points[j],[px,py]=points[j-1],leap=a.from<0||j>rolled;
   const dt=leap?(fast?170:415):(fast?49:121);
   for(const u of leap?[.2,.4,.6,.8]:[.5]){
    const rise=4*u*(1-u),cx=px+(x-px)*u,cy=py+(y-py)*u;
    const lift=rise*(leap?1.08:.24);
    at(cx,cy+(py+y<2?lift:-lift),1+rise*(leap?.56:.18),rise*(x>=px?1:-1)*(leap?16:9),ms+dt*u)
   }
   ms+=dt;at(x,y,1,0,ms)
  }
  const duration=ms+(fast?95:220);
  at(last[0],last[1],1,0,duration);
  keys.forEach(key=>key.offset/=duration);
  jet.animate(keys,{duration,fill:'forwards'});
  const mark=document.createElementNS('http://www.w3.org/2000/svg','circle');
  mark.setAttribute('transform',move(last));mark.setAttribute('r','15');mark.setAttribute('fill','none');
  mark.setAttribute('stroke',a.hits.length?'#f46222':colors[s]);mark.setAttribute('stroke-width','3');
  pawns.appendChild(mark);
  mark.setAttribute('opacity','0');mark.animate([{opacity:1,strokeWidth:4},{opacity:0,strokeWidth:11}],{duration:duration-ms,delay:ms});
  delay(()=>next(a),duration)
 }
 // Hold the dice until the turn is complete, including after a reload.
 function sprintMoves(){
  if(!g.dice){
   const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*5);
   g.dice=[a,b>=a?b+1:b];save()
  }
  const dice=g.dice.slice(),dist=g.p.map(team=>Math.max(...team,0));
  if(g.wind[g.turn]&&Math.max(...dist)-dist[g.turn]>=10)dice.push(dice[0]+dice[1]);
  return dice.map(die=>({die,list:options({...g,die},side)}))
 }
 function sprintTurn(){
  const moves=sprintMoves();
  if(!human()){
   const values=moves.flatMap(({die,list})=>list.map(a=>({die,a,
    rank:(a.to===end?250:0)+a.to+5*a.hits.length+a.jump*.4+Math.random()*(18-4*level)})));
   const {die,a}=values.sort((x,y)=>y.rank-x.rank)[0];
   busy=true;controls.innerHTML='<b>'+turnName()+t(' · choosing…',' · 选点中…')+'</b>';
   delay(()=>{g.die=die;if(!g.dice.includes(die))g.wind[g.turn]=false;save();fly(a)},quick?160:530);return
  }
  controls.innerHTML=moves.map(({die,list},i)=>{
   const bonus=list.some(a=>a.to===end)?t('Win','可夺冠'):list.some(a=>a.hits.length)?t('Hit','可撞回'):Math.max(...list.map(a=>a.jump))?'+'+Math.max(...list.map(a=>a.jump)):t('Move','直飞');
   return act('die:'+die,(i===2?'<b>'+t('Boost','冲刺')+' '+die+'</b>':dieFace(die))+'<span>'+bonus+'</span>',i===2?'airboost':'airpick')
  }).join('')
 }
 function choose(){
  const list=options(g,side);
  if(sprint&&!human()){fly(list.sort((x,y)=>(y.to===end?250:y.to+y.hits.length*5)-(x.to===end?250:x.to+x.hits.length*5))[0]);return}
  if(!human()||list.length<=1){
   const value=a=>200*Number(a.to===end)+60*a.hits.length+3*a.jump+(a.from<0?17:a.to*.38)+Math.random()*(12-level*2);
   const auto=human()||Math.random()>level*.23?list[Math.floor(Math.random()*list.length)]:
    list.map(a=>[a,value(a)]).sort((a,b)=>b[1]-a[1])[0]?.[0];
   fly(auto);return
  }
  busy=false;draw(list);
  controls.innerHTML=dieFace()+list.map(a=>{
   const tag=a.to===end?t('Home','抵达'):a.hits.length?t('Hit','撞回'):a.jump?'+'+a.jump:sprint?a.to+'/'+end:a.from<0?t('Fly','起飞'):'';
   return act('fly:'+a.i,(a.i+1)+t('','号')+(tag?'<small>'+tag+'</small>':''),'active')
  }).join('')+(sprint?act('reselect',t('Undo','重选')):'');
  hint(turnName()+t(' · Pick a plane. Dashed rings mark landings.',' · 选飞机或点编号，虚线圈是落点。'))
 }
 function ready(line){
  draw();hint(line);grade();
  controls.style.setProperty('--pilot',dark[side[g.turn]]);
  if(g.die){choose();return}
  if(sprint){sprintTurn();return}
  if(human())controls.innerHTML=act('roll',turnName()+t(' · Roll',' · 掷骰子'),'active')+(g.wind[g.turn]?act('wind',t('Wind 6','顺风 6')):'');
  else{
   busy=true;controls.innerHTML='<b>'+turnName()+t(' is rolling…','正在掷骰…')+'</b>';
   const wind=g.wind[g.turn]&&options({...g,die:6},side).some(a=>a.to===end||a.from<0||a.hits.length||a.jump);
   delay(()=>roll(wind),quick?170:quiet?360:520)
  }
 }
 function roll(wind=false){
  if(document.hidden){delay(()=>roll(wind),400);return}
  if(wind)g.wind[g.turn]=false;
  g.die=wind?6:1+Math.floor(Math.random()*6);save();choose()
 }
 ready(sprint?sprintTip:resumed?t('Game resumed','已接上次棋局'):level?info:t('Roll to race home. ','掷骰飞回中心。')+tail);
 return op=>{
  if(op==='crew'){switchMode();return}
  if(op==='pace'&&!local){quick=!quick;const b=$('[data-act=pace]');b.textContent=pace();b.setAttribute('aria-pressed',quick);return}
  if(busy||over)return;
  if(sprint&&human()&&typeof op==='string'){
   if(op==='reselect'&&g.die){g.die=0;save();ready(sprintTip);return}
   if(!g.die&&op.startsWith('die:')){
    const pick=sprintMoves().find(m=>m.die===+op.slice(4));
    if(pick){g.die=pick.die;save();choose()}return
   }
  }
  if(!sprint&&op==='wind'&&g.wind[g.turn]&&!g.die&&human())roll(true);
  else if(!sprint&&op==='roll'&&!g.die&&human())roll();
  else if(typeof op==='string'&&op.startsWith('fly:')&&g.die&&human()){
   const a=options(g,side).find(a=>a.i===Number(op.slice(4)));
   if(a){if(sprint&&g.dice&&!g.dice.includes(g.die))g.wind[g.turn]=false;fly(a)}
  }
 }
}
