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
  if(from===end||from<0&&die<5)return;
  let to=from<0?0:from+die;
  if(to>end)to=end*2-to;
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
#cabinplay .game0 svg{display:block;width:100%;height:auto}
#cabinplay .game0 [data-act]{cursor:pointer}
#cabinplay .game0+.gbar{display:grid;grid-template-columns:1fr auto;gap:6px}
#cabinplay .airturn{display:flex;justify-content:center;align-items:center;gap:5px;min-height:42px}
#cabinplay .airturn>button{flex:1;flex-direction:column;display:flex;align-items:center;justify-content:center;padding:3px;min-width:32px;min-height:41px}
#cabinplay .airturn .active small{display:block;font-size:10px;color:#fff5be}\n#cabinplay .airturn .active{background:var(--pilot);color:white;border-color:var(--pilot)}
#cabinplay .airdie{border:1.5px solid #805537;background:#fffcf0;box-shadow:0 2px #bc874c;border-radius:9px;width:37px;height:37px;padding:5px;flex:none}
#cabinplay .airguide{grid-column:1/-1;display:flex;justify-content:space-between;gap:4px;align-items:start}
#cabinplay .airguide button{font-size:12px;flex:none;min-height:25px;padding:3px 6px;box-shadow:none}
#cabinplay .airturn button[data-act=wind]{flex:.67;min-width:65px;color:#164b66;background:#def4ff;border-color:#447992;box-shadow:0 2px #629ab3}
#cabinplay .airhelp{padding-block:3px;font-size:12px;color:#5c462d;line-height:1.55}
#cabinplay .airhelp summary{cursor:pointer;color:#255949;font-weight:700}
#cabinplay .airhelp p{margin:5px 0}
#cabinplay:has(.game0) .gline{font-size:14px;margin-bottom:4px}
#cabinplay:has(.game0) #gscore{padding:4px 7px;font-size:13px}
@media(max-width:365px){#cabinplay:has(.game0) .gline{font-size:12.5px}#cabinplay .airturn>button{padding:3px}#cabinplay .airturn{gap:3px}#cabinplay .airdie{width:30px;height:30px;padding:4px}#cabinplay .game0+.gbar{gap:4px}}
</style>`;
function airport(side,n,labels){
 const jet=`<g id="airjet" stroke="#462e25" stroke-width="1.25" stroke-linejoin="round">
  <path fill="currentColor" d="M-2-5Q0-14 2-5L3-2 10 2V5L2 3 1 7 4 9H-4L-1 7-2 3-10 5V2L-3-2Z"/>
  <path fill="#fffcea" stroke="none" d="M-1.7-4Q0-7 1.7-4V-2H-1.7Z"/>
 </g>`;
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
 const runways=colors.map((color,s)=>range(6).map(j=>`<g transform="${move(spin(s,1+j,7))} rotate(${s*90})"><rect x="-13" y="-13" width="26" height="26" rx="4" fill="${color}"/><path stroke="#fff" stroke-width="3" fill="none" d="M-4-6 3 0-4 6"/></g>`).join('')).join('');
 return `<svg viewBox="0 0 422 422" aria-hidden="true" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="800">
 <defs>${jet}${star}</defs><rect width="422" height="422" fill="#fcf4d8"/>${hangars}${road}${runways}
 <circle cx="211" cy="211" r="19" fill="#fff7d7" stroke="#9c5b25" stroke-width="2"/><use href="#airstar" transform="translate(211 211) scale(1.4)"/>
 <g id="airpawns"></g></svg>`
}
export function mount({level,local,restart,quiet,t,root,act,board,delay,hint,score,goalNote,finishGame,result,switchMode}){
 const side=local||level<2?[0,2]:level<4?[0,1,2]:[0,1,2,3];
 const n=[1,2,2,3,4][level],labels=t(['Red','Green','Blue','Amber'],['红队','绿队','蓝队','黄队']);
 const key='park.hut.air.v1.'+level+(local?'.duo':'.solo');
 const $=q=>root.querySelector(q);
 let g={p:side.map(()=>range(n).map(i=>i?-1:0)),turn:0,die:0,feats:side.map(()=>0)};
 let resumed=false,busy=false,over=false,quick=level>=2;
 const save=()=>{
  try{
   if(over)localStorage.removeItem(key);
   else{
    localStorage.setItem(key,JSON.stringify(g));
    localStorage.setItem('park.hut.air.last',level+(local?'.duo':'.solo'))
   }
  }catch{}
 };
 if(!restart)try{
  const a=JSON.parse(localStorage.getItem(key)),num=(x,l,r)=>Number.isInteger(x)&&x>=l&&x<=r;
  if(a&&num(a.turn,0,side.length-1)&&num(a.die,0,6)&&a.p.length===side.length&&a.feats.length===side.length&&
     side.every((_,k)=>Array.isArray(a.p[k])&&a.p[k].length===n&&a.p[k].every(d=>num(d,-1,end))&&a.p[k].some(d=>d<end)&&num(a.feats[k],0,10000))){
   g=a;resumed=true
  }
 }catch{}
 if(!Array.isArray(g.wind)||g.wind.length!==side.length||g.wind.some(v=>typeof v!=='boolean'))g.wind=side.map(()=>true);
 save();
 const turnName=()=>labels[side[g.turn]],human=()=>local||g.turn===0;
 const landed=k=>g.p[k].filter(d=>d===end).length;
 const info=t('5 or 6 launches a plane. A 6 earns another roll.','掷出 5 或 6 起飞，6 点可再掷一次。');
 const tail=t('Once per team, use Tailwind for a guaranteed six.','每队有一次顺风，直接掷出 6 点。');
 const help=`<details class="airhelp"><summary>${local?t('Two players','同屏双人'):t('Against the computer','人机对战')} · ${t('How to play','玩法')} · ${n} ${t('per team','架 / 队')}</summary>
 <p>${t('Red starts. The first plane is on the runway. Roll and choose one plane. Travel clockwise. '+info+' '+tail+' Land on your colour for +4 or your coloured star for +12, once per move. Catch opponents on the final tile to send them home.','红队先手，每队首架已上跑道。掷骰后选一架顺时针飞行。'+info+tail+'落在己方同色格跳 4 格，同色星格直飞 12 格，每步只跳一次。最终落点的对方飞机会被撞回机库。')}</p>
 <p>${t('No jumps at launch or near home. Follow your runway to the centre. Overshooting bounces back. Land every plane first to win. Solo and two-player games resume separately.','起飞和最后 8 格不跳。沿同色跑道回中心，超过终点要退回多出的步数。先让全队抵达者获胜。人机和双人分别续局。')}</p></details>`;
 const pace=()=>t('CPU '+(quick?'fast':'normal'),'电脑回合 '+(quick?'快进':'常速'));
 board('', '', styles+airport(side,n,labels),'<div class="airturn"></div>'+act('crew',local?t('vs CPU','切回人机'):t('2 players','双人玩'))+'<div class="airguide">'+help+(local?'':act('pace',pace()))+'</div>');
 const controls=$('.airturn'),pawns=$('#airpawns');
 const target=(local?[2,2,2,4,7]:[2,2,3,7,16])[level];
 const grade=()=>{
  const k=local?g.turn:0;
  const task=level?t('Captures + star flights','撞机与星格飞跃'):t('Captures + jumps','撞机与跳格');
  goalNote(t('★★★ ','三星 · ')+(local?labels[side[k]]+' ':'')+task+' '+Math.min(g.feats[k],target)+'/'+target)
 };
 function dieFace(){
  const spots=[[0,0],[-7,-7],[7,7],[-7,7],[7,-7],[7,0],[-7,0]];
  return `<svg class="airdie" aria-label="${g.die}" viewBox="-11 -11 22 22">${[[0],[0],[1,2],[0,1,2],[1,2,3,4],[0,1,2,3,4],[1,2,3,4,5,6]][g.die].map(j=>`<circle cx="${spots[j][0]}" cy="${spots[j][1]}" r="2.35" fill="${g.die===1?colors[0]:'#533829'}"/>`).join('')}</svg>`
 }
 function draw(choices=[]){
  let html=choices.map(a=>`<g transform="${move(a.to===end?[7,7]:pos(side[g.turn],a.i,a.to))}"><circle fill="#fff4aa" stroke="${dark[side[g.turn]]}" stroke-width="2" stroke-dasharray="4 2" r="12"/><text font-size="16" y="6" fill="${dark[side[g.turn]]}">${a.i+1}</text></g>`).join('');
  side.forEach((s,k)=>{
   $('#base'+k).textContent=(k===g.turn?'• ':'')+labels[s]+'  '+landed(k)+'/'+n;
   g.p[k].forEach((d,i)=>{
    const moving=k===g.turn&&choices.some(a=>a.i===i);
    const angle=heading(s,d);
    const at=pos(s,i,d,n),pile=d>=0&&d!==end?g.p[k].filter(x=>x===d).length:1;
    const size=d<0||d===end?1.23:1;
    html+=`<g id="jet${k}-${i}" ${moving?'data-act="fly:'+i+'"':''} transform="${move(at)}">
      <circle r="${13*size}" fill="${moving?'#ffdf56':'#fffcf0'}" stroke="${moving?'#693c10':dark[s]}" stroke-width="${moving?2.6:1.5}"/>
      ${d===end?`<path d="M-8 0l6 6L9-7" stroke="${dark[s]}" stroke-width="4" fill="none"/>`:`<use href="#airjet" color="${colors[s]}" transform="rotate(${angle}) scale(${size})"/>`}
      ${d===end?'':`<circle cx="9" cy="8" r="7.5" fill="${dark[s]}"/><text x="9" y="12" font-size="11" fill="white">${pile>1?'×'+pile:i+1}</text>`}</g>`
   })
  });
  pawns.innerHTML=html;
  score(turnName()+' '+landed(g.turn)+'/'+n)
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
   g.feats[k]+=a.hits.length+Number(a.jump===12||!level&&a.jump===4)
  }
  if(landed(k)===n){
   over=true;save();draw();controls.innerHTML=dieFace();$('[data-act=crew]').disabled=true;
   const label=turnName()+t(' landed every plane!', '全员抵达！');
   if(human())finishGame(label,1+Number(g.feats[k]>=target/2)+Number(g.feats[k]>=target));else result(label,false);
   return
  }
  const extra=g.die===6;
  if(!extra)g.turn=(g.turn+1)%side.length;
  g.die=0;save();busy=false;
  ready(summary+(extra?t(' · Roll again',' · 再掷一次'):''))
 }
 function fly(a){
  busy=true;
  const rolled=g.die;
  controls.innerHTML=dieFace()+`<b>${message(a)}</b>`;draw();
  if(!human()&&quick){delay(()=>next(a),quiet?80:160);return}
  if(!a||quiet||a.from<0){delay(()=>next(a),quiet?100:320);return}
  const pawn=$('#jet'+g.turn+'-'+a.i),s=side[g.turn];
  pawns.appendChild(pawn);
  let j=0;
  function step(){
   const d=++j>rolled?a.to:Math.min(a.from+j,end*2-a.from-j);
   pawn.setAttribute('transform',move(d===end?[7,7]:pos(s,a.i,d)));
   pawn.querySelector('use').setAttribute('transform','rotate('+heading(s,d)+')');
   if(j<rolled||j===rolled&&a.jump)delay(step,j===rolled?135:56);
   else delay(()=>next(a),155)
  }
  step()
 }
 function choose(){
  const list=options(g,side);
  if(!human()||list.length<=1){
   const value=a=>200*Number(a.to===end)+60*a.hits.length+3*a.jump+(a.from<0?17:a.to*.38)+Math.random()*(12-level*2);
   const auto=human()||Math.random()>level*.23?list[Math.floor(Math.random()*list.length)]:
    list.map(a=>[a,value(a)]).sort((a,b)=>b[1]-a[1])[0]?.[0];
   fly(auto);return
  }
  busy=false;draw(list);
  controls.innerHTML=dieFace()+list.map(a=>{
   const tag=a.to===end?t('Home','抵达'):a.hits.length?t('Hit','撞回'):a.jump?'+'+a.jump:a.from<0?t('Fly','起飞'):'';
   return act('fly:'+a.i,(a.i+1)+t('','号')+(tag?'<small>'+tag+'</small>':''),'active')
  }).join('');
  hint(turnName()+t(' · Pick a plane. Dots mark landings.',' · 选飞机或点编号，虚线圈是落点。'))
 }
 function ready(line){
  draw();hint(line);grade();
  controls.style.setProperty('--pilot',dark[side[g.turn]]);
  if(g.die){choose();return}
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
 ready(resumed?t('Game resumed','已接上次棋局'):level?info:t('Roll to race home. ','掷骰飞回中心。')+tail);
 return op=>{
  if(op==='crew'){switchMode();return}
  if(op==='pace'&&!local){quick=!quick;const b=$('[data-act=pace]');b.textContent=pace();b.setAttribute('aria-pressed',quick);return}
  if(busy||over)return;
  if(op==='wind'&&g.wind[g.turn]&&!g.die&&human())roll(true);
  else if(op==='roll'&&!g.die&&human())roll();
  else if(typeof op==='string'&&op.startsWith('fly:')&&g.die&&human()){
   const a=options(g,side).find(a=>a.i===Number(op.slice(4)));
   if(a)fly(a)
  }
 }
}
