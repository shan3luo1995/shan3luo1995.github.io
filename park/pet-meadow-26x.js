// Meadow tactics — every hero occupies a unique house / job intersection.
// The battle state has no dependency on DOM, animation speed or wall-clock time.
const houses=['Greenwood|森林','Tides|潮汐','Sunrise|暖阳','Frost|冰原','Twilight|星月','Bamboo|青竹'];
const jobs=['Guard|守卫','Brawler|斗士','Archer|射手','Mage|法师','Medic|医师','Scout|游侠'];
const colors=['#2b8955','#2782b0','#ba571d','#536bbc','#915bb6','#238174'];
const label=[
 'Bear|小熊','Hedgehog|刺猬','Squirrel|松鼠','Owl|猫头鹰','Rabbit|小兔','Raccoon|浣熊',
 'Turtle|小龟','Shark|鲨鱼','Otter|海獭','Whale|鲸鱼','Seal|海豹','Frog|青蛙',
 'Lion|狮子','Pup|小狗','Chick|小鸡','Fox|狐狸','Bee|蜜蜂','Cat|小猫',
 'Polar bear|白熊','Yak|牦牛','Penguin|企鹅','Snowman|雪宝','Lamb|绵羊','Wolf|雪狼',
 'Panda|熊猫','Badger|蜜獾','Raven|乌鸦','Bat|蝙蝠','Fawn|小鹿','Mouse|小鼠',
 'Rhino|犀牛','Tiger|老虎','Parrot|鹦鹉','Drake|青龙','Koala|考拉','Red panda|小熊猫'
];
const skills=[
 'Oak shield|橡果盾','Needle storm|飞刺','Nut volley|松果连珠','Windfall|夜风','Clover|三叶草','Leaf dash|叶影突袭',
 'Shell guard|龟甲','Rip tide|浪斩','Pearl shot|珍珠弹','Whirlpool|鲸落','Sea foam|浪花','Spring leap|水跃',
 'Sun armor|日轮盾','Rousing howl|破阵吼','Dawn call|晨鸣','Fox fire|狐火','Honey|蜂蜜','Cat pounce|飞爪',
 'Ice wall|冰壁','Horn sweep|横扫','Ice shards|冰棱','Snowfall|落雪','Warm wool|暖绒','Moon fang|寒牙',
 'Moon shield|月华盾','Claw flurry|裂爪','Dark dart|夜羽','Echo|回声','Starlight|星露','Shadow step|掠影',
 'Stone hide|磐石','Tiger rush|虎啸','Quill rain|翎羽','Storm|龙卷','Herbal tea|竹露','Bamboo dash|竹影'
];
const traits=[
 'Grows a shield for itself and the weakest ally.|保护自己和生命比例最低的队友。',
 'Sweeps foes within two squares.|横扫身边两格内的敌人。',
 'Fires three bonus arrows.|向目标追加三支箭。',
 'Blasts and slows a group for 2 s.|轰击目标周围，减速两秒。',
 'Heals the two most injured allies.|为生命比例最低的两人治疗。',
 'Leaps to the weakest foe for a critical hit.|跃向最虚弱的敌人并重击。'
];
const campsBonus=['HP|生命','Shield|护盾','ATK|攻击','Defense|减伤','Speed|攻速','Healing per hit|每击回血'];
const rates=[12,10,10,7,12,4];
const workBonus=['+20% HP|生命 +20%','+18% ATK|攻击 +18%','+1 range|射程 +1','+35% skill damage|技能伤害 +35%','+35% healing|治疗 +35%','+22% speed|攻速 +22%'];
const types=['Guard|守护','Strike|强攻','Revive|回春','Rally|振奋','Storm|雷击','Freeze|冰冻'];
const effects=[
 'Grants every ally a shield.|全队获得护盾。','Slashes three weakened foes twice.|双斩三名虚弱敌人。',
 'Restores HP across the team.|为全队恢复生命。','Raises attack for the rest of battle.|全队本场攻击提高。',
 'Lightning jumps to five foes.|雷光弹射至五名敌人。','Freezes all foes for a moment.|短暂冻结敌方全队。'
];
const tints=['#2776ae','#bd4724','#ae4177','#7e46ac','#a57513','#4373ba'];
// First two join the cast. Third upgrades it. Type, title.
const links=[
 [0,6,1,0,'Oak guard|森林壁垒'],[17,15,14,1,'Twin slash|焰尾双斩'],
 [14,4,0,2,'Rebloom|春日复苏'],[13,1,15,3,'Star pack|星光集结'],
 [2,8,26,4,'Spark volley|松果惊雷'],[3,9,20,5,'Moon tide|月潮冰封'],
 [12,21,6,0,'Sun halo|暖阳之环'],[22,28,3,2,'Snow blossom|雪花绽放'],
 [16,10,35,2,'Honey dew|蜜糖雨'],[18,24,22,0,'Twin peaks|双峰守望'],
 [7,23,12,1,'Sea fang|海狼破浪'],[5,11,2,1,'Night leap|月下奇袭'],
 [26,32,19,4,'Wing bolts|雷羽齐飞'],[19,31,18,3,'Wild roar|山林长啸'],
 [25,30,24,3,'Drum line|战鼓齐鸣'],[20,29,27,4,'Polar flash|极地闪光'],
 [27,33,28,5,'Frost wing|霜翼'],[34,35,30,5,'Cold snap|竹林初雪']
];
const levels=['First picnic|新芽草坡','Brook raid|溪谷追兵','Veiled woods|迷雾森林','Echo towers|回声双塔','Nine stars|九星之门'];
const goals=[1,3,3,3,1];
const gearNames=['Acorn helm|橡果盔','Coral charm|珊瑚坠','Sun blade|日光刃','Snow cape|雪绒披风','Moon boots|月影靴','Bamboo bow|青竹弓'];
const gearInfo=['HP|生命','Shield|开场盾','ATK|攻击','Defense|减伤','Speed|攻速','Range|射程'];
const gearInc=[36,42,6,8,18,1];
const hero=label.map((_,id)=>{
 const job=id%6,house=Math.floor(id/6);
 const [hp,atk,range,period]=[[192,15,1,14],[153,21,1,11],[108,14,5,8],[116,23,4,16],[125,12,4,12],[122,13,1,7]][job];
 return {id,job,house,hp:hp+((id*7)%11)*2,atk:atk+(id*5%4),range,period:period+(house+job)%3-1,link:links.findIndex(([a,b])=>a===id||b===id)}
});
const all=hero.map(x=>x.id);
const randomItem=arr=>arr[Math.floor(Math.random()*arr.length)];
const shuffle=a=>{
 const r=a.slice();
 for(let j=r.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[r[j],r[k]]=[r[k],r[j]]}
 return r
};
const col=p=>p%12,row=p=>Math.floor(p/12);
const dist=(a,b)=>Math.max(Math.abs(col(a)-col(b)),Math.abs(row(a)-row(b)));
const sq=(x,y)=>12*y+x;
const stars=n=>n>=6?3:n>=3?2:1;
const piece=(id,p,copies=1)=>({id,p,copies});
const pads=[75,78,81,99,102,105,123,126,129];
const coords=[76,79,90,88,92,115,111,113,114];
function slot(team,id,final=false){
 const free=p=>!team.some(u=>u.p===p);
 const order=final?pads:(hero[id].range===1?coords:coords.slice().reverse());
 return order.find(free)??Array.from({length:72},(_,i)=>i+72).find(free)
}
function synergy(team){
 const house=Array(6).fill(0),job=house.slice(),combo=[];
 const ids=new Set();
 for(const {id} of team){ids.add(id);house[hero[id].house]++;job[hero[id].job]++}
 for(let i=0;i<links.length;i++){
  const [a,b,c,type]=links[i];
  if(ids.has(a)&&ids.has(b))combo.push({i,type,power:ids.has(c)?2:1})
 }
 return {house,job,combo}
}
// A pair of orthogonal Latin squares. The seal looks at cells, never at a prewritten answer.
function seal(team){
 const a=pads.map(p=>team.find(u=>u.p===p)?.id);
 const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]];
 const check=(key,vals)=>lines.filter(line=>vals.every(k=>line.some(i=>hero[a[i]]?.[key]===k))).length;
 const filled=a.filter(id=>id!=null).length,hs=check('house',[0,1,2]),js=check('job',[0,2,3]);
 const hints=Number(a[0]===0)+Number(a[1]===8)+Number(hero[a[3]]?.house===1);
 return {filled,hs,js,hints,valid:filled===9&&new Set(a).size===9&&hs===6&&js===6&&hints===3}
}
function conditions(team,level,practice=false){
 const {combo,house,job}=synergy(team);
 const types=new Set(combo.map(v=>v.type));
 const ok=practice || level<2 || (level===2?types.has(0)&&types.has(1):level===3?Math.max(...house)>=4&&Math.max(...job)>=3&&types.size>=2:seal(team).valid);
 return {ok,types,house,job,combo}
}
function shopRoll(team,first=false,keep=[]){
 const pool=shuffle(all.filter(x=>!keep.includes(x)));
 const owned=team.map(v=>v.id);
 const buddies=owned.map(i=>links[hero[i].link]).map(([a,b])=>owned.includes(a)?b:a).filter(id=>!owned.includes(id));
 const pool0=[...new Set([...shuffle(buddies).slice(0,1),...shuffle(owned).slice(0,2),...pool])].filter(id=>!keep.includes(id));
 if(first&&!team.length)pool0.unshift(...randomItem(links).slice(0,2));
 const options=shuffle([...new Set(pool0)].slice(0,4));
 return Array.from({length:4},(_,i)=>keep[i]??options.shift())
}
function rivals(level,round,n=0,prev=[]){
 const size=n||Math.min(9,[2,4,6,7,9][level]+Math.min(2,round-1));
 const pairs=Math.min(Math.floor(size/2),n?Math.floor(size/3):[0,1,2,3,3][level]);
 const last=prev.map(v=>v.id).sort().join();
 let ids;
 do{
  const preset=shuffle(links).slice(0,pairs).flatMap(v=>v.slice(0,2));
  ids=[...new Set([...preset,...shuffle(all)])].slice(0,size)
 }while(last===ids.slice().sort().join());
 const front=shuffle([49,51,53,55,57,59,40,43,46]),back=shuffle([13,15,17,19,21,23,27,30,33]);
 return ids.map((id,i)=>piece(id,(hero[id].range>1?back:front).pop(),n?1:1+Number(level>=2&&i<level-1)+Number(level>=3&&i<round)))
}

function stats(u,sy,gear=[],scale=1){
 const h=hero[u.id],{job,house}=h;
 const star=stars(u.copies),growth=1+.067*(u.copies-1)+.105*(star-1);
 const boost=k=>k===house?rates[k]*Math.floor(sy.house[k]/2):0;
 const bonus=k=>gear[k]?.owner===u.id?gearInc[k]*gear[k].rank:0;
 const double=sy.job[job]>=2;
 const hp=Math.round((h.hp*growth+bonus(0))*scale*(1+boost(0)/100+(double&&job===0?.2:0)));
 const atk=Math.round((h.atk*growth+bonus(2))*scale*(1+boost(2)/100+(double&&job===1?.18:0)));
 const period=Math.max(4,Math.round(h.period/(1+(boost(4)+bonus(4))/100+(double&&job===5?.22:0))));
 return {...u,job,house,star,hp,max:hp,atk,period,range:h.range+Number(double&&job===2)+bonus(5),
 shield:Math.round(hp*boost(1)/100)+bonus(1),armor:(boost(3)+bonus(3))/100,leech:boost(5),
 force:double&&(job===3||job===4)?1.35:1}
}
const rivalPower=(lv,round,training)=>training?1:[.69,.93,1.13,1.28,1.53][lv]+.04*(round-1);
function startBattle(team,enemy,lv,round,gear=[],training=false){
 const rule=conditions(team,lv,training);
 const rivalScale=rivalPower(lv,round,training);
 const sides=[team,enemy].map((line,s)=>{
  const sy=synergy(line);
  const units=line.map(u=>({...stats(u,sy,s?[]:gear,s?rivalScale:1),side:s,from:u.p,walkAt:-6,nextMove:Math.floor(Math.random()*3)+1,
    attackAt:4+Math.floor(Math.random()*5),hits:0,stun:0,slow:0,damage:0}));
  return {units,sy,max:units.reduce((a,u)=>a+u.max,0)}
 });
 const casts=[];
 for(const s of [0,1]){
  const list=sides[s].sy.combo.slice();
  if(!s&&lv===2)list.sort((a,b)=>Number(a.type>1)-Number(b.type>1));
  list.forEach((c,i)=>casts.push({...c,s,at:6+4*s+9*i}))
 }
 const sealOn=!training&&lv>=2;
 return {lv,sides,training,all:sides.flatMap(x=>x.units),casts,tick:0,events:[],result:null,
  ward:sealOn,rule,lit:new Set(),effects:[],notes:[]}
}
const living=(b,s)=>b.sides[s].units.filter(v=>v.hp>0);
function stepBattle(b){
 if(b.result!=null)return;
 const tick=++b.tick;
 b.events=[];
 const add=(kind,data)=>{b.events.push({kind,tick,...data})};
 const effect=(kind,p,to,n=0,side=0,u,v)=>{if(b.effects.length<100)b.effects.push({kind,p,to,n,side,tick,u,v})};
 b.effects=b.effects.filter(e=>tick-e.tick<8);
 function heal(u,n){
  const gain=Math.min(u.max-u.hp,Math.round(n));
  if(gain>0&&u.hp>0){u.hp+=gain;effect('heal',u.p,u.p,gain,u.side)}
 }
 function hurt(u,v,n,kind,crit=false){
  if(!v||v.hp<=0)return;
  if(v.side&&b.ward){effect('barrier',u.p,v.p,0,u.side);return}
  const loss=Math.max(1,Math.round(n*(1-v.armor))),block=Math.min(loss,v.shield);
  v.shield-=block;const dealt=Math.min(v.hp,loss-block);
  v.hp-=dealt;u.damage+=dealt;v.hitAt=tick;v.hitFrom=u.p;
  effect(kind,u.p,v.p,crit?-dealt:dealt,u.side,u,v);
  if(!v.hp){v.out=tick;effect('out',v.p,v.p,0,v.side)}
 }
 function openGate(){
  b.ward=false;add('open',{lv:b.lv});
  for(const u of living(b,0)){
   const final=b.lv===4;
   u.atk=Math.ceil(u.atk*(final?2.65:1.19));
   u.shield+=Math.floor(u.max*(final?1.8:.3));effect('shield',u.p,u.p,0,0)
  }
 }
 if(tick===2&&b.ward&&b.lv!==2&&b.rule.ok)openGate();
 const weak=(a,z)=>a.hp/a.max-z.hp/z.max;
 for(const c of b.casts){
  if(c.at!==tick)continue;
  const {s,i,power,type}=c;
  const us=living(b,s),foes=living(b,1-s).sort(weak);
  const [a,d]=links[i].map((id,k)=>k<2?us.find(u=>u.id===id):null);
  if(!a||!d||!foes.length)continue;
  add('cast',{s,i,type,power,a:a.p,d:d.p});
  if(s===0&&b.lv===2&&b.ward){
   b.lit.add(type);
   if(b.lit.has(0)&&b.lit.has(1))openGate()
  }
  const strength=(power===2?1.55:1)*(a.atk+d.atk)/35;
  if(type===0)for(const v of us){v.shield+=Math.round(34*strength);effect('shield',a.p,v.p,0,s)}
  if(type===1)for(const v of foes.slice(0,3)){
   hurt(a,v,24*strength,'slash',true);hurt(d,v,24*strength,'slash',true)
  }
  if(type===2)for(const v of us){heal(v,48*strength);v.regen=4;v.regenHP=Math.round(10*strength);effect('petals',a.p,v.p,0,s)}
  if(type===3)for(const v of us){v.atk+=Math.ceil(4*strength);effect('star',d.p,v.p,0,s)}
  if(type===4)for(const v of foes.slice(0,5))hurt(d,v,31*strength,'bolt',true);
  if(type===5)for(const v of foes){v.stun=tick+(power===2?19:12);effect('frost',d.p,v.p,0,s)}
 }
 const taken=new Set(b.all.filter(v=>v.hp>0).map(v=>v.p));
 function move(u,to){
  taken.delete(u.p);u.from=u.p;u.p=to;taken.add(to);u.walkAt=tick
 }
 // Short, local walks. Reserve a cell immediately to prevent stacking.
 function neighbors(p){
  const cells=[];
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const x=col(p)+j,y=row(p)+i;
   if(x>=0&&x<12&&y>=0&&y<12&&!taken.has(sq(x,y)))cells.push(sq(x,y))
  }
  return cells
 }
 for(const u of shuffle(b.all)){
  if(!u.hp)continue;
  if(u.regen&&tick%9===0){heal(u,u.regenHP);u.regen--}
  if(u.stun>tick)continue;
  const enemies=living(b,1-u.side);if(!enemies.length)break;
  const byDistance=(a,z)=>dist(a.p,u.p)-dist(z.p,u.p);
  let v=shuffle(enemies).sort(byDistance)[0];
  const slow=u.slow>tick;
  if(tick>=u.nextMove){
   const options=neighbors(u.p);
   const far=dist(v.p,u.p)>u.range;
   if(options.length&&(far||Math.random()<(u.range>1?.52:.3))){
    const aim=u.range>1?Math.max(2,u.range-1):1;
    const risk=p=>Math.abs(dist(p,v.p)-aim)+(far?Math.random()*1.28:Math.random()*.8);
    const dest=options.map(p=>[p,risk(p)]).sort((a,z)=>a[1]-z[1])[0][0];
    if(far||dist(dest,v.p)<=u.range)move(u,dest)
   }
   u.nextMove=tick+(slow?7:u.job===5?3:4)+Math.floor(Math.random()*3)
  }
  if(tick<u.attackAt||dist(v.p,u.p)>u.range)continue;
  u.attackAt=tick+Math.round(u.period*(slow?1.55:1));
  u.hits++;u.fired=tick;
  const skill=u.hits%3===0;
  if(skill){
   add('skill',{id:u.id,s:u.side,p:u.p});
   const same=living(b,u.side).sort(weak);
   const pow=u.atk*u.force;
   if(u.job===0)for(const z of new Set([u,same[0]===u?same[1]:same[0]])){
    if(!z)continue;z.shield+=Math.ceil(1.5*pow);effect('shield',u.p,z.p,0,u.side)
   }
   if(u.job===1)for(const z of enemies)if(dist(u.p,z.p)<=2)hurt(u,z,pow,'slash',true);
   if(u.job===2)for(let j=0;j<3;j++)hurt(u,v,pow*.52,'arrow');
   if(u.job===3)for(const z of enemies)if(dist(v.p,z.p)<=1){hurt(u,z,pow*1.32,'orb',true);z.slow=tick+20}
   if(u.job===4)for(const z of same.slice(0,2)){heal(z,pow*2.1);effect('leaf',u.p,z.p,0,u.side)}
   if(u.job===5){
    const low=enemies.sort(weak)[0],free=neighbors(low.p);
    if(free.length){move(u,randomItem(free));v=low}
    hurt(u,v,pow*1.9,'star',true)
   }
  }
  u.target=v.p;u.foeId=v.id;
  hurt(u,v,u.atk,u.range>1?'arrow':'hit');
  if(u.leech)heal(u,u.leech)
 }
 const live=[living(b,0),living(b,1)];
 if(!live[1].length)b.result=0;
 else if(!live[0].length||tick>=550)b.result=1;
 // A closed gate never falls to equipment or a timeout.
 if(b.ward&&!b.rule.ok&&tick>=145)b.result=1;
 if(tick>=320&&tick%10===0)for(const u of b.all)u.atk+=4;
 for(const e of b.events)if(e.kind!=='skill'||b.notes.length===0)b.notes.push(e)
}

// Original 26px pieces, mirrored from the centre of each half-row. A single
// sprite sheet is drawn once, only when the cottage is visited.
let sheet,land,tiles;
function artwork(){
 if(sheet)return;
 const paper=(w,h)=>{
  const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')
 };
 let c=paper(26*36,26),seed=573;
 const box=(x,y,w,h,color)=>{c.fillStyle='#'+color;c.fillRect(Math.round(x),Math.round(y),w,h)};
 const dot=(x,y,color)=>box(x,y,1,1,color);
 const sprites={
 chick:['fff89e ffd541 f2a138 d16c21',`
..##
###hy
#hhhy
##hhyb
#hhhhh
#hhhcchh
##hbbbbbbb
#hbbbhbbbbb
#hbbbbbbbbbb
#hbbbbbbbbbb
#hbbbwkkbbbb
#bbbbkkkbbbb
#bbbbkkkb###
#bbppbbb#yyb
#bbppbbbb#dd
#sbbbbbbbbbb
##sbbbbbbbbb
#hb#sbbbccccc
#bb#sbbcccccc
#s#ssbcccccc
##ssbbccccc
##ssbbccm
##bssssss
#yy###...
####.....`],
 bear:['ffd494 c88b56 a96540 81412f',`
####........
#hhbb#......
#hbbb########
#hbdds#hhhhhh
#bdppbbbbhhhb
#sdppbbbbbbbb
#sdbbbbbbbbbb
##bbbbbbbbbb
#bbbhhbbbbbb
#bbbbbbbbbbb
#bbbbwkkbccc
#sbbbkkkcckk
#sbbbkkkccck
#bbppbbccck
#sbbccc#ccc
##sbbbbmmm
##ddssss
#ttggttt
#bbb#gg#y
#hbb#bcc#
#sbs#bccm
#ds#ssmmm
#hbb#####
#sssd#...
#####....`],
 rabbit:['ffffff fff4e3 f3d4be d9a092',`
###.....
#hbb#....
#hbpp#....
#hbppr#...
#hbppp#...
#hbppp#...
#hbppp#...
#hbppp####
#hbppbhhhh
#bbbhhhbbb
##hbbbbbbbb
#hbbbbbbbbbb
#bbbbwkkcccc
#bbbbkkkcccc
#bbbbkkkcccp
#bbppccckcc
##scccccmm
#ssbbbbb
##rrpppr
#bbb#rr#y
#hbb#bhhh
#sbs#sbbb
#bs#ssbss
#hbb#####
#sssb#...
#####....`],
 cat:['ffe79c ffb44e ec8236 b5582f',`
##........
#b#........
#hb#.......
#hbb#...###
#hccb###bhb
#hcprbbbhbb
#hcpbbbsbbs
#hbbbbbdbbd
#bhbbbbbbbs
#bbbwkkbbcc
#sbbkkkbccc
#sbbkkkccc#
#bppbbkccck
#sbbccc#ccc
##scccccmm
##sssmmm
#ggttttt
#bb#gg#y
#hb#bccc
#sbs#bccm
#bs#ssbss
#hbc#####
#sscm#...
#####....`],
 turtle:['bef782 83cb68 52a966 387564',`
######
##hhhbbb
##hhbbbbbb
##hbbbbbbbbb
#hbbbbbbbbbb
#hbbbwkkbbbb
#bbbbkkkbbbb
#bbbbkkkbbbb
#bbppbbbbbkk
#sbppbbbkkcc
#ssbbbbbbbyy
##dssbbbbbbb
#gg##ssbbbbb
#gtgd########
#gdgbb#yyyyyc
#gd#hb#yccccc
#gd#bb#yyyyyy
##bss#smmmmm
##bs#ss#####
#hbb#....
#sss#....
####.....`],
 hedgehog:['ffe7ab efbb7b ad6846 794133',`
.#....
#...##..##
##.###s###ss
#d#ss#s#ssss
#dsdssshssshs
#sssdsssdsds
#dss#####ssss
#dss#bbbh##ss
#dsd#ppbbbh##
#dsdbbbbhhhhh
#dsbbhbbbbbbb
#dsbbbwkkcccc
#dsbbbkkkcckk
#dsbbbkkkcckk
#dsbppccccck
#ssbbppcccm
###sssbbbmm
#ds######mm
#d#bbb#bccm
#d#hbb#bccc
#ds#ss#bccc
##dbbssmmm
#bbs#####
#sss#....
####.....`],
 fox:['ffcc76 ff8c39 dd5426 a74227',`
##.........
#dd#........
#dkd#.......
#dccb#......
#dccpb######
#bccpbhhhhhh
#bcpbhhhbbbb
#bbbbsbbbbbb
#bhbbbbbbbbb
#bhbbhbbbbbb
#bbbwkkbbbb
#cbbkkkbbbb
#ccbkkkbcc#
#ccppcckcck
#sccccc#ccc
##smccccmm
###ssmmm
#bb#bccc
#hb#bcmc
#sb#bcmm
#ds#ssbc
#dd#####
#ddd#....
####.....`],
 dog:['ffe3ae eab071 c78549 9f5935',`
#######
######hhhhh
#shhhbhhhccc
#sbbsbbbhcccc
#sbbsbbbccccc
#dbsbbbbccccc
#dsbbbhbccccc
#dsbbbbbccccc
#dsbbbwkkcccc
#dsbbbkkkcckk
#dssbbkkkcckk
##sbppccccck
##sccckkk#
##sccccpr
##smmmp
#rrr#rrp
#bbb#rr#y
#hbb#bccc
#sbs#bccm
#bs#ssbss
#hbc#####
#sscm#...
#####....`]
 };
 // Mix hand-pixelled bodies with small ears, masks, wings and markings.
 const coats=[
  '', '', 'f49b45 a14a2d','af8055 69412e','', '9898ad 494660',
  '', '64acd8 346da3','be7849 80402e','70a1e9 3758a4','fff5e6 b5b5c7','8cda53 369340',
  'ffcb54 cc5725','','','', 'ffde49 9a4d20','',
  'fffbf4 b6d4df','986446 633832','35476c 293451','fffdf9 b4cde8','fff7ed eacdb4','a7b2c7 575672',
  'fff9ef 363048','615562 342838','645590 3f386b','b785d4 593784','e7a454 a86639','c198bd 795c8b',
  '91afb6 56678a','ff973f c7552e','fa5b51 b63833','5fc5a0 247a6d','9eaabc 6d708c','e37044 8e3933'
 ];
 const fur=(i)=>{
  const [f,s]=coats[i].split(' '),k='442935',iv='fff4d3',p='ff9d90',g='ffbf33',w='ffffff',ink='271f36';
  const b=box,yes=(...args)=>args.includes(i);
  function o(x,y,a,d,color){
   for(let q=-d;q<=d;q++){const r=Math.round(a*Math.sqrt(1-(q/(d+.25))**2));b(x-r,y+q,r*2+1,1,color)}
  }
  function round(x,y,a,d,c){o(x,y,a,d,k);o(x,y,a-1,d-1,c)}
  const pair=fn=>{fn();c.save();c.translate(26,0);c.scale(-1,1);fn();c.restore()};
  const scarf=['2e9958','448fdf','ee6132','5aaeca','b65cc4','218780'][i/6|0];
  const skin=yes(11)?'d8fba4':iv;
  pair(()=>{
   if(yes(2)){round(4,16,4,6,s);o(4,15,2,4,f);b(2,15,3,2,iv)}
   if(yes(16,27,26,32)){round(3,17,3,5,i===16?'bff2f8':s);b(1,13,3,2,i===16?'e9ffff':f)}
   if(yes(12,22,19))for(let q=0;q<4;q++)round(5-q%2,7+q*3,4,4,s);
   if(yes(24,29,34,28,18,25,30,8,19,31,33,35)){
    const r=yes(29,34)?5:4;
    round(r,5,r,r,s);o(r,5,r-2,r-2,yes(34)?iv:p)
   }
   if(yes(2,3,5,23,27,35)){
    for(let j=0;j<9;j++){
     b(2,j,2+j,1,k);if(j>0)b(3,j,j,1,s);if(j>2)b(4,j,j-2,1,yes(23,5)?iv:p)
    }
   }
   if(yes(19,28,33)){b(4,0,3,6,k);b(5,1,1,5,g);b(5,3,5,3,k);b(5,4,4,1,iv);b(8,1,2,5,k);b(8,1,1,4,g)}
   if(yes(16)){b(7,1,2,6,k);b(5,0,3,3,k);dot(6,1,g)}
   round(9,23,3,2,yes(20,26,32)?g:s);
  });
  round(12,19,7,5,f);o(12,20,4,3,skin);if(i===16){b(6,20,13,2,k);b(8,23,9,1,k)}
  pair(()=>{round(6,20,2,3,s);dot(6,19,f)});
  b(6,17,14,3,k);b(7,17,12,2,scarf);b(15,19,3,3,scarf);b(11,18,3,2,g);
  if(i===7)for(let j=0;j<6;j++){b(12-j,j,4+j,1,k);if(j)b(13-j,j,j+2,1,s)}
  if(i===9){b(12,0,2,5,'369ddb');b(9,0,8,2,'77dfff');dot(8,1,w);dot(17,1,w)}
  if(i===21){b(8,0,10,4,k);b(8,2,10,2,'c5383d');b(5,4,16,2,k)}
  if(yes(32,26))for(let j=0;j<4;j++)b(8+j*2,j,3,5-j,k);
  if(i===12)o(12,9,11,9,s);
  round(12,11,10,7,s);o(12,10,9,6,f);b(10,5,5,1,iv);
  if(yes(11,3,22,19,12,27))pair(()=>{round(8,7,4,4,i===22?w:f);b(6,8,6,3,f)});
  if(yes(22,19))for(let j=0;j<3;j++){round(8+4*j,6,3,3,i===22?w:s);o(8+4*j,7,3,2,i===22?w:s)}
  if(yes(7,8,9,10,11,23,28,35,5,2,31))o(12,14,8,3,skin);
  if(yes(20,3,26,32,27))pair(()=>o(9,12,4,5,iv));
  if(yes(24,5,25,35,23))pair(()=>o(8,11,4,3,s));
  if(yes(25,5,35))b(11,5,3,9,iv);
  if(yes(16,31)){b(11,4,3,4,k);pair(()=>{b(7,6,2,2,k);b(3,10,3,1,k);b(4,13,2,1,k)})}
  if(yes(28,33))pair(()=>{dot(6,8,w);b(8,7,2,1,w);dot(10,6,w)});
  if(i===7){b(8,14,10,2,k);for(let a=8;a<18;a+=2)dot(a,14,w)}
  else if(yes(20,3,26,32,21)){
   b(11,12,4,4,k);b(10,12,6,2,k);b(11,12,4,2,g);b(12,14,2,1,'ed7624');
   if(i===21)b(12,12,6,1,'fd8135')
  }else if(i===34){round(12,13,2,3,k);b(11,11,2,1,s)}
  else{
   o(12,14,3,2,iv);b(11,13,4,2,k);b(12,15,2,1,k);
   if(i===30){b(10,11,5,4,k);b(11,10,3,4,iv);b(12,8,1,5,iv)}
   if(i===27)pair(()=>b(10,14,1,2,w))
  }
  pair(()=>{
   const y=i===11?6:10;
   if(yes(11,3))o(8,y+1,2,2,w);
   b(7,y,3,3,ink);dot(7,y,w);b(5,13,2,1,p);
   if(yes(10,29,8))b(2,14,4,1,k);
   if(i===19)b(10,15,1,2,w)
  })
 }

 const old=['bear','hedgehog','','','rabbit','','turtle','','','','','','','dog','chick','fox','','cat'];
 all.forEach(i=>{
  const id=old[i];if(id)return paintOld(id,i);
  c.save();c.translate(i*26,0);fur(i);c.restore()
 });
 function paintOld(id,i){
  const [tints,shape]=sprites[id],[h,b,s,d]=tints.split(' ');
  const pal={'#':'492c2c',k:'2e2231',c:'fff9dc',m:'efd3ab',w:'ffffff',p:'ff9891',r:'ed5364',y:'ffcf39',g:'207878',t:'54e0ce',h,b,s,d};
  const rows=shape.trim().split('\n');
  c.save();c.translate(i*26,0);
  rows.forEach((row,j)=>[...row].reverse().forEach((ch,q)=>{
   if(pal[ch])for(let x of [12-q,13+q])dot(x,j+26-rows.length,pal[ch])
  }));
  if(id==='rabbit'||id==='turtle'){
   const x=id==='rabbit'?19:6,y=id==='rabbit'?9:7;
   for(const z of [-1,1]){box(x+2*z-1,y-1,3,3,'bf3c55');box(x-1,y+2*z-1,3,3,'bf3c55')}
   box(x-2,y-1,5,3,'ff8195');box(x-1,y-2,3,5,'ffb8bf');box(x-1,y-1,3,3,'ffd13b');dot(x-1,y-1,'fffadd')
  }
  c.restore()
 }
 sheet=c.canvas;
 // Distant hills, orchard fence and glades. Seeded details stay put between rounds.
 c=paper(300,144);
 const rnd=n=>((seed=seed*16807%2147483647)%n);
 function oval(x,y,w,h,color){
  for(let i=-h;i<=h;i++){
   const a=Math.round(w*Math.sqrt(1-(i/(h+.25))**2));box(x-a,y+i,2*a+1,1,color)
  }
 }
 function grad(y,h,a,b){
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#'+a);g.addColorStop(1,'#'+b);c.fillStyle=g;c.fillRect(0,y,300,h)
 }
 grad(0,47,'67cdec','fff8c3');
 for(const [x,y] of [[39,17],[82,9],[185,18],[246,12]]){
  for(let j=0;j<7;j++)oval(x+j*5,y-rnd(4),7,2+rnd(5),'fffbdc');
  box(x-10,y+2,46,2,'fffde9')
 }
 for(let x=0;x<300;x++){
  const y=Math.round(26+5*Math.sin(x/23)+3*Math.sin(x/8)+rnd(2));
  box(x,y,1,30,'6cb7ac');box(x,y+2,1,30,'73c9ba');
  box(x,34+Math.sin(x/20)*4+rnd(2),1,25,'499b82');
  box(x,36+Math.cos(x/26)*3+rnd(2),1,20,'96cf5a')
 }
 grad(41,105,'bbe55b','72c460');
 for(let j=0;j<1000;j++){
  const y=41+rnd(104),x=rnd(300);
  box(x,y,rnd(5)+1,1,['cbe963','dbef75','a6dc5e','92ce4f','72ba55'][rnd(4)+(y>99?1:0)])
 }
 // A cottage under the far hill.
 box(193,31,19,13,'9b603e');box(194,31,17,12,'ffefb6');box(206,22,3,9,'9c6348');
 for(let j=0;j<10;j++){
  box(191+j,32-j,23-2*j,1,'884240');box(193+j,32-j,19-2*j,1,j%3?'ec6840':'ffb059')
 }
 box(200,36,5,7,'a65739');box(195,36,3,4,'51a9ac');box(207,36,3,4,'51a9ac');
 for(let y of [42,46]){
  box(0,y,300,3,'975a32');box(0,y,300,1,'ffdd8e')
 }
 for(let x=0;x<300;x+=15){
  box(x,39,4,12,'a76435');box(x,39,3,10,'e69a4e');box(x,39,3,2,'ffe59b')
 }
 function bush(x,y,r){
  oval(x,y,r+1,r,'216248');oval(x,y-2,r,r-1,'36884e');
  for(let j=0;j<r*2;j++){
   let a=rnd(r*2)-r,b=y-Math.round(Math.sqrt(r*r-a*a))+rnd(5);
   oval(x+a,b,2+rnd(3),2,['61af44','a6dc46','8bcc43','b9df4b'][rnd(4)])
  }
 }
 function bloom(x,y){
  let color=['fffada','ffe03c','ff96a3','fc7a65','fffaee'][rnd(5)];
  box(x,y,1,4,'388645');box(x-1,y,3,1,color);box(x,y-1,1,3,color);dot(x,y,'f7952b')
 }
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(300,0);c.scale(-1,1)}
  for(let x=1;x<85;x+=9)bush(x,48,4+rnd(5));
  box(4,9,12,55,'70422b');box(9,12,5,49,'9b5d31');box(14,12,1,48,'cf8a44');
  for(let k=0;k<4;k++)box(13+k*3,41-k*3,5,6,'92562e');
  for(const [x,y,r] of [[1,21,18],[22,20,13],[38,8,12],[54,1,7],[19,0,17],[0,0,25],[1,57,14],[14,51,6]])bush(x,y,r);
  for(let j=0;j<35;j++){
   const x=rnd(48),y=rnd(24)-6;
   if(x+y<36){oval(x,y,4,3,'499939');oval(x,y-2,3,2,rnd(2)?'81bf36':'9ccc3f')}
  }
  for(let k=0;k<40;k++)bloom(rnd(25),49+rnd(16));
  for(let k=0;k<55;k++)bloom(rnd(14),68+rnd(72));
  for(let k=0;k<14;k++)bush(k*10,148+rnd(7),7+rnd(10));
  for(let k=0;k<80;k++)bloom(rnd(110),136+rnd(13));
  c.restore()
 }
 for(let j=0;j<10;j++){
  const x=rnd(272)+14;
  for(let q=0;q<3;q++)bloom(x+rnd(9),84+rnd(5))
 }
 const vista=c.canvas;c=paper(448,490);c.imageSmoothingEnabled=false;
 c.drawImage(vista,0,5,300,49,0,0,448,52);
 box(0,45,448,445,'618c3c');
 for(let j=0;j<12;j++)for(let i=0;i<12;i++){
  const x=i*36+8,y=j*36+48;
  const even=(i+j)%2,base=even?'abd768':'c0e57d';
  box(x,y,36,36,even?'98c760':'aed469');box(x+1,y+1,35,35,base);
  box(x+2,y+1,33,1,even?'c1e584':'d0ed94');
  for(let k=0;k<14;k++){
   let a=x+4+rnd(26),d=y+4+rnd(26);
   box(a,d,1+rnd(3),1,even?'b6e174':'c9ec86');
   if(!rnd(16)){box(a,d,2,2,'91bf55');dot(a-1,d-1,'8ab955');dot(a+2,d-1,'8ab955')}
  }
 }
 for(let k=0;k<12;k++){
  box(9+36*k,263,34,2,'f9fac4');box(21+36*k,263,10,2,'fcdb81');
  box(24+k*36,262,4,4,'ffffff')
 }
 for(let x=0;x<448;x+=12){bush(x,485,6+rnd(4));if(x%24===0)bloom(x+1,480)}
 for(let k=0;k<36;k++){
  for(let x of [1,446]){
   const y=52+k*12;bush(x,y,5+rnd(4));if(!rnd(3))bloom(x,y-2)
  }
 }
 for(let x of [0,447])for(let k=0;k<3;k++){
  bush(x,20+9*k,16-k*3);bloom(x===0?7:440,18+9*k)
 }
 box(3,40,442,5,'80522b');box(3,40,442,2,'ffd584');
 for(let x=4;x<448;x+=40){
  box(x-3,36,7,12,'79502e');box(x-2,36,5,10,'dc9246');box(x-2,36,5,3,'fff1a6');
  if(x%80===4)bloom(x+7,42)
 }
 land=c.canvas;tiles=all.map(i=>{
  const tile=paper(26,26);tile.drawImage(sheet,i*26,0,26,26,0,0,26,26);
  return tile.canvas.toDataURL()
 })
}

// Only one tinted field is kept alongside the base turf.
let scene,sceneIndex=-1;
function terrainImage(index){
 if(!index)return land;
 if(sceneIndex===index)return scene;
 if(!scene){scene=document.createElement('canvas');scene.width=448;scene.height=490}
 const c=scene.getContext('2d');
 c.drawImage(land,0,0);
 const [tone,light,dark,flower]=[
  [],['#1480ae29','#4ad8d349','#0599bf53','#cef9ff'],['#7055a848','#ada5dc68','#4a77ac58','#ffdbec'],
  ['#ff8a2745','#ffcc5494','#ee9a388c','#fff0a6'],['#2a28508c','#346394db','#293f79da','#ffefad']
 ][index];
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 rect(0,0,448,490,tone);
 for(let i=0;i<144;i++){
  const x=cx(i),y=cy(i);
  rect(x-18,y-18,36,36,(row(i)+col(i))%2?dark:light);
  if((i*17+index)%7===0){
   const a=x+((i*19)%21)-10,d=y+((i*7)%19)-9;
   rect(a-2,d,5,1,flower);rect(a,d-2,1,5,flower);
   rect(a+3,d-4,1,1,flower)
  }
  if(index===4){rect(x+9,y+9,1,1,'#ffeb95ac');rect(x-10,y-12,1,1,'#b6f0ff8c')}
 }
 for(let j=0;j<12;j++){rect(9+j*36,263,34,2,'#fffad8ad');rect(25+j*36,262,3,4,flower)}
 for(let x of [5,442]){
  for(let y of [55,161,264,370,477]){
   rect(x-4,y-7,9,14,'#764530');rect(x-3,y-6,7,10,'#ed9b36');rect(x-2,y-4,5,7,flower);
   rect(x-5,y-7,11,2,'#502e25');rect(x-2,y-10,5,3,'#ffe8a7')
  }
 }
 sceneIndex=index;
 return scene
}

// Reuse the common orchard canvas. Only the moving actors and effects are drawn live.
const cx=p=>26+36*col(p),cy=p=>66+36*row(p);
function paint(c,{units,b,focus,aim,final,frame=0,cut=null,progress=0,lit=false,tr,reduced,index=0,camera,watch}){
 const battle=!!b&&!lit;
 if(battle){
  const z=2*camera.z;
  c.setTransform(z,0,0,z,-camera.x*z,-camera.y*z)
 }else c.setTransform(2,0,0,2,0,0);
 c.imageSmoothingEnabled=false;c.drawImage(terrainImage(index),0,0);
 const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const disc=(x,y,r,color,ratio=1)=>{
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,r*ratio,0,0,Math.PI*2);c.fill()
 };
 const ring=(x,y,r,color,width=2)=>{
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,6.29);c.stroke()
 };
 const line=(x,y,a,d,color,width=2)=>{
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(a,d);c.stroke()
 };
 function text(str,x,y,size=13,color='#fffcec',edge='#422c33',max=410){
  c.font=`800 ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';
  c.lineJoin='round';c.lineWidth=3;c.strokeStyle=edge;c.strokeText(str,x,y,max);
  c.fillStyle=color;c.fillText(str,x,y,max)
 }
 function star(x,y,r,color='#fff7a4'){
  box(x-r,y-1,r*2,2,color);box(x-1,y-r,2,r*2,color);box(x-2,y-2,4,4,'#fff9db')
 }
 function pet(id,x,y,size,angle=0){
  c.save();c.translate(Math.round(x),Math.round(y));c.rotate(angle);
  c.drawImage(sheet,id*26,0,26,26,-size/2,-size/2,size,size);c.restore()
 }
 function cell(p,fill,outline,w=2){
  box(cx(p)-17,cy(p)-17,34,34,fill);
  c.lineWidth=w;c.strokeStyle=outline;c.strokeRect(cx(p)-16,cy(p)-16,32,32)
 }
 if(final&&!b){
  for(let i=0;i<9;i++){
   const p=pads[i],x=cx(p),y=cy(p);
   cell(p,'#ffe796b0','#aa6627');
   for(const d of [-1,1])for(const q of [-1,1])box(x+d*15-2,y+q*15-2,4,4,'#fff9d0');
   if(!units.some(u=>u.p===p))text(String(i+1),x,y+1,15,'#fff2ad','#946222')
  }
 }else if(!b){
  for(const [x,y] of [[50,104],[357,236],[184,286],[328,408],[103,371],[294,132],[36,430],[408,315],[124,460],[189,108],[24,222],[412,163],[313,352],[274,201],[362,80],[65,278],[19,390],[416,459]]){
   for(let i=0;i<3;i++){
    const a=x+i*4,d=y+(i===1?-3:0);
    box(a,d,1,4,'#65a54d');box(a-1,d-1,3,3,i===1?'#ff8b94':'#ffffcd');box(a,d,1,1,'#ffb949')
   }
  }
 }
 if(aim!=null)cell(aim,'#ffed8e55','#fff8d0');
 // Keep the health bars steady, even during hops and dashes.
 const tick=b?b.tick+frame:0;
 if(b?.ward)box(8,49,432,214,'#9188ce28');
 for(const u of units){
  if(u.hp<=0)continue;
  const dt=tick-u.walkAt,r=!battle||reduced?1:Math.min(1,dt/2.8);
  u.sx=cx(u.p);u.sy=cy(u.p);
  if(r<1){
   u.sx+=(cx(u.from)-u.sx)*(1-r);u.sy+=(cy(u.from)-u.sy)*(1-r)
  }
  u.hop=Math.sin(Math.PI*r);
 }
 const lead=watch?.attacker,enemy=watch?.target;
 const pointing=lead&&enemy&&lead.hp&&enemy.hp&&(watch.pinned||tick-lead.fired<6);
 if(pointing){
  const ax=lead.sx,ay=lead.sy,dx=enemy.sx,dy=enemy.sy;
  const stroke=lead.side?'#d94b2a':'#116f96';
  // A single link under the pieces avoids a web of paths during 9v9.
  line(ax,ay,dx,dy,'#fff9d4',4);line(ax,ay,dx,dy,stroke,2)
 }
 for(const u of units){
  if(!u.hp)continue;
  const x=u.sx,y=u.sy,stun=battle&&u.stun>tick;
  const dx=cx(u.target)-x,dy=cy(u.target)-y;
  const swing=battle&&!reduced&&tick-u.fired<3.6&&!stun;
  const hit=battle&&!reduced&&tick-u.hitAt<2.8;
  const hue=u.side?'#be3e2b':'#097062';
  if(!b&&focus?.p===u.p)cell(u.p,'#fff2b0a1','#fef8d0',3);
  disc(x,y+12,16,'#27442d70',.34);disc(x,y+11,15,hue,.29);
  disc(x,y+10,12,u.side?'#ffa783':'#95f7ba',.25);
  if(stun)disc(x,y,17,'#9ff9ffcc');
  if(u.shield>0)ring(x,y,16,'#a5edff',2.5);
  if(b?.ward&&u.side)ring(x,y,17,'#9772dc',1.7);
  let px=x,py=y+1-u.hop*6,tilt=u.hop*Math.sign(col(u.p)-col(u.from??u.p))*.17;
  if(swing){
   const t=(tick-u.fired)/3.6;
   const push=t<.2?-2*Math.sin(t*15.7):Math.sin((t-.2)*3.93)*(u.range>1?4:8);
   const len=Math.hypot(dx,dy)||1;
   px+=dx/len*push;py+=dy/len*push-Math.max(0,push)*.29;
   tilt+=(dx===0?(u.side?1:-1):Math.sign(dx))*push*.028
  }
  if(hit){
   const bounce=Math.sin((tick-u.hitAt)*1.12);
   const sx=x-cx(u.hitFrom),sy=y-cy(u.hitFrom),mag=Math.hypot(sx,sy)||1;
   px+=sx/mag*bounce*4;py+=sy/mag*bounce*4;
   tilt+=Math.sign(sx||1)*bounce*.16
  }
  if(u===lead){
   ring(x,y,17,'#fffcce',2.5);
   if(watch.pinned)text('▼',x,y-20,10,'#fffabc','#81511a')
  }
  u.px=px;u.py=py;
  pet(u.id,px,py,battle?32:31,tilt);
  box(x-15,y-18,30,5,'#473432');box(x-14,y-17,28,3,'#774333');
  box(x-14,y-17,28*u.hp/u.max,3,u.side?'#ff6752':'#23e8a9');
  box(x-14,y-17,28*u.hp/u.max,1,u.side?'#ffb078':'#a0ffb3');
  if(u.shield)box(x-14,y-13,28*Math.min(1,u.shield/u.max),2,'#48beff');
  if(u.star>1&&!battle)text('★'.repeat(u.star),x+9,y-7,8,'#fff395','#82541b');
  if(u.equipped)star(x-12,y+10,4);
  if(!b&&focus?.p===u.p)text('▼',x,y-25,13,'#fffeb2','#b36818')
 }
 if(battle){
  const floated=new Set(),swings=new Set(),busy=units.length>10;
  for(let k=b.effects.length-1;k>=0;k--){
   const e=b.effects[k],t=(tick-e.tick)/8;
   if(t>=1||t<0)continue;
   const to=e.v?.hp?e.v:null,from=e.u?.hp?e.u:null;
   const x=to?to.sx:cx(e.to),y=to?to.sy:cy(e.to),a=from?from.sx:cx(e.p),d=from?from.sy:cy(e.p);
   const r=Math.min(1,t*2.5);
   const color=e.side?'#f15b27':'#047eb5',shine=e.side?'#ffe3a7':'#d6feff';
   const chosen=e.u===lead&&lead!=null;
   c.globalAlpha=Math.min(1,(1-t)*1.6)*(busy&&!chosen?(watch.pinned?.57:.79):1);
   if(e.kind==='arrow'||e.kind==='orb'||e.kind==='leaf'){
    const dx=a+(x-a)*r,dy=d+(y-d)*r-(reduced?0:Math.sin(Math.PI*r)*7);
    const tone=e.kind==='leaf'?'#369952':e.kind==='orb'?'#a669ed':color;
    if(r<1&&!reduced){
     const len=Math.hypot(a-x,d-y)||1,tail=Math.min(16,len*r);
     const tx=dx+(a-x)/len*tail,ty=dy+(d-y)/len*tail;
     line(dx,dy,tx,ty,tone,4);line(dx,dy,tx,ty,shine,1.7);
     disc(dx,dy,3.8,tone);disc(dx,dy,2.1,'#fffdeb')
    }else if(e.kind==='orb')ring(x,y,10+t*10,'#fdb9fe',2);
    else if(t<.58)star(x,y,5,shine)
   }else if(e.kind==='bolt'){
    const mid=(a+x)/2+9,midY=(d+y)/2;
    for(const [col,k] of [['#9861ff',4],['#fffad8',2]]){
     line(a,d,mid,midY,col,k);line(mid,midY,mid-18,midY+6,col,k);line(mid-18,midY+6,x,y,col,k)
    }
   }else if(e.kind==='slash'||e.kind==='hit'){
    if(t<.47&&!swings.has(e.to)){
     swings.add(e.to);
     const dir=Math.atan2(y-d,x-a),wide=e.kind==='slash',reach=wide?14:11;
     const sweep=reduced?1:Math.min(1,t*3.7);
     for(const [ink,w] of [[color,wide?5:4],[shine,2]]){
      c.beginPath();c.strokeStyle=ink;c.lineWidth=w;
      c.arc(x,y,reach,dir+2.2,dir+2.2+sweep*1.95);c.stroke()
     }
     star(x-Math.cos(dir)*reach,y-Math.sin(dir)*reach,4+3*sweep,shine)
    }
   }else if(e.kind==='shield'||e.kind==='barrier')ring(x,y,12+r*7,e.kind==='shield'?'#cefcff':'#a584ff',2);
   else if(e.kind==='heal'||e.kind==='petals'){
    box(x-2,y-13,5,18,'#e1ffbc');box(x-9,y-6,19,5,'#e1ffbc');ring(x,y,20*r,'#ffafc9')
   }else if(e.kind==='frost'){
    for(let q=0;q<3;q++){let w=Math.cos(q*1.047)*16,h=Math.sin(q*1.047)*16;line(x+w,y+h,x-w,y-h,'#f5ffff',2)}
   }else star(x,y,10*r);
   if(e.n&&r>=.8&&!floated.has(e.to)&&(!busy||chosen||e.v===lead||e.n<0||e.kind==='heal')){
    floated.add(e.to);
    text((e.kind==='heal'?'+':'−')+Math.abs(e.n),x,y-(reduced?19:13+t*11),e.n<0?13:11,e.kind==='heal'?'#93ffbd':e.n<0?'#ffe369':'#fff','#6e3335')
   }
  }
  c.globalAlpha=1;
  if(pointing){
   const a=lead.sx,d=lead.sy,x=enemy.sx,y=enemy.sy;
   const angle=Math.atan2(y-d,x-a);
   const stroke=lead.side?'#d04325':'#116a9b';
   // Bracket the target so adjacent pieces are easy to distinguish.
   for(const i of [-1,1])for(const j of [-1,1]){
    const left=x+16*i,top=y+14*j;
    for(const [color,w] of [['#fff8cf',3.8],[stroke,1.9]]){
     line(left,top,left-i*5,top,color,w);line(left,top,left,top-j*5,color,w)
    }
   }
   c.save();c.translate(x,y);c.rotate(angle);
   c.fillStyle=stroke;c.strokeStyle='#fff8cf';c.lineWidth=1.6;
   c.beginPath();c.moveTo(-10,0);c.lineTo(-21,-6);c.lineTo(-19,0);c.lineTo(-21,6);c.closePath();c.fill();c.stroke();c.restore()
  }
  // Cut-ins stay screen sized. Project their endpoints through the field camera.
  c.setTransform(2,0,0,2,0,-84)
 }
 const screenX=p=>camera?(cx(p)-camera.x)*camera.z:cx(p);
 const screenY=p=>camera?(cy(p)-camera.y)*camera.z+42:cy(p);
 // A pair leap out of their two cells together, pose, then land back on the grid.
 if(cut){
  const {i,type,power,s}=cut,[a,d,, ,title]=links[i];
  // Prefer an empty edge, especially when the viewer is watching a particular duel.
  if(cut.y==null){
   const overlap=y=>units.reduce((score,u)=>{
    if(!u.hp||Math.abs(screenX(u.p)-224)>198)return score;
    const gap=Math.abs(screenY(u.p)-y);
    return gap>72?score:score+(u===lead||u===enemy?200:0)+74-gap
   },0);
   cut.y=overlap(105)<overlap(427)?105:427
  }
  const y=cut.y;
  const t=reduced?.48:progress;
  const v=Math.max(0,Math.min(1,t*3.4,(1-t)*3.5)),ease=1-(1-v)**3;
  const accent=tints[type];
  c.globalAlpha=.93*v;
  box(51,y-29,346,59,'#4c2e36');box(54,y-26,340,53,accent);
  box(54,y-26,340,2,'#ffdda3');box(54,y+25,340,2,'#ffdda3');
  text((s?tr('Rival|对手'):tr('Team|我方'))+' · '+tr(types[type]),224,y-10,12,'#fff2bf');
  text(tr(title)+(power===2?' ✦':''),224,y+10,19,'#ffffed','#452737',164);
  c.globalAlpha=1;
  if(!reduced&&t>.45&&t<.88){
   const r=(t-.45)/.43;
   const targetSide=[1,4,5].includes(type)?1-s:s;
   const dest=units.filter(u=>u.side===targetSide&&(u.hp>0||u.out===b.tick));
   for(let j=0;j<2;j++){
    const to=dest[j%dest.length];if(!to)continue;
    const ax=j?341:107,ay=y+17,dx=screenX(to.p),dy=screenY(to.p);
    const pt=f=>[ax+(dx-ax)*f,ay+(dy-ay)*f+Math.sign(dy-ay)*42*Math.sin(f*Math.PI)];
    for(let k=0;k<8;k++){
     const f=Math.max(0,r-k*.037),[x1,y1]=pt(f),[x2,y2]=pt(Math.max(0,f-.037));
     line(x1,y1,x2,y2,accent,7-k*.75);line(x1,y1,x2,y2,'#fff6c5',4-k*.4)
    }
    star(...pt(r),9);
    if(r>.67)ring(dx,dy,7+(r-.67)*60,'#fffad8',3)
   }
  }
  for(let j=0;j<2;j++){
   const p=j?cut.d:cut.a,to=j?351:97,sign=j?-1:1;
   const x=screenX(p)+(to-screenX(p))*ease;
   const height=screenY(p)+(y-screenY(p))*ease-(reduced?0:Math.sin(v*Math.PI)*33+v*6*Math.sin(t*Math.PI*4));
   if(!reduced){
    for(let k=0;k<7;k++){
     const angle=k*.898+t*2;star(x+Math.cos(angle)*v*42,height+Math.sin(angle)*v*36,3+2*v)
    }
   }
   disc(x,height,36*v,'#fff0bc');ring(x,height,36*v,'#fff9df',2);
   pet(j?d:a,x,height,Math.round(30+v*43),sign*v*.11)
  }
 }
}

const styles=`dialog.cottage{width:min(878px,97vw);max-width:97vw;max-height:97dvh;border-radius:19px;background:#fff5d9;border:3px solid #63371f;box-shadow:0 3px #9b5928,0 16px 42px #101a1999}
dialog.cottage .dtop{background:linear-gradient(#fff2c6,#ffdfa0);border-color:#d29a53;box-shadow:inset 0 2px #fff9e3;padding:7px 14px}
dialog.cottage .dtop h2{font-size:20px}
dialog.cottage .dcontent{padding:11px 13px}
dialog.cottage .xbtn{width:31px;height:31px;background:#fff6d7;border:1px solid #bd853f;box-shadow:0 2px #d19450}
#cabinplay{--brown:#714322;--pine:#18644e;--wash:#fffaf0;--border:#dbb36d;--panel:#ffedbc;--line:1px solid var(--border);font-size:14px;color:var(--brown);font-variant-numeric:tabular-nums}
#cabinplay .gline{display:none}
#cabinplay .gbasin.game6{max-width:none;background:none;border:none;box-shadow:none;border-radius:0;overflow:visible}
#cabinplay .gfoot{margin-top:10px}
#cabinplay .gfoot button{padding:3px 10px;font-size:13px;min-height:31px}
#cabinplay .glevels{display:flex;gap:6px;margin:0 0 11px;font-size:14px}
#cabinplay .glevels button{max-width:120px;min-width:24px;min-height:34px;gap:3px}
#cabinplay .glevels .mq-btn{flex:0 0 auto}
#cabinplay .glevels .mq-btn:first-of-type{margin-left:auto}
#cabinplay .glevels .mq-btn[data-act=practice],#cabinplay .glevels .mq-btn[data-act=back]{margin-left:auto}
#cabinplay .mq-btn,#cabinplay .glevels button{min-height:35px;border:1.4px solid #b47c3b;padding:4px 12px;color:var(--brown);background:linear-gradient(#fffdf1,#ffebbc);box-shadow:0 2px #c58640,inset 0 1px white;font-size:14px;white-space:nowrap;gap:4px}
#cabinplay .mq-btn:disabled,#pc-content button:disabled{opacity:.57;cursor:default}
#cabinplay .mq-btn.tiny{min-height:30px;font-size:13px;padding:4px 9px}
#cabinplay .mq-btn:is(.green,.primary),#cabinplay .glevels button[aria-pressed=true]{background:linear-gradient(#328564,#166650);box-shadow:0 2px #154a37,inset 0 1px #68a382;color:#fffceb;border-color:#145542}
#cabinplay .mq-btn.primary{width:100%;min-height:46px;font-size:17px;letter-spacing:.05em;box-shadow:0 3px #104632,inset 0 1px #99c6a2}
#cabinplay button:enabled:active{transform:translateY(1px)}
#cabinplay button:enabled:hover{filter:brightness(1.045)}
#pc-content{font-size:14px;line-height:1.45}
#pc-content img{image-rendering:pixelated;object-fit:contain;pointer-events:none;vertical-align:middle}
.mq-pet{width:36px;height:36px;flex-shrink:0}
.mq-layout{display:grid;grid-template-columns:1.21fr 1fr;gap:14px;align-items:center}
.mq-layout>*{min-width:0}
.mq-map{background:#714a28;box-shadow:0 2px #ad712f;padding:3px;border-radius:14px;overflow:hidden;align-self:center;width:100%}
.mq-map canvas{display:block;width:100%;height:auto;aspect-ratio:448/490;border-radius:0 0 11px 11px;cursor:crosshair;touch-action:manipulation;outline-offset:-3px}
.mq-banner,.mq-meta,.mq-actions,.mq-row,.mq-name,.mq-bench,.mq-hint,.mq-result,.mq-loot,.mq-entry,.mq-money,.mq-selected,#mq-clock,.mq-meter>div{display:flex;align-items:center;gap:7px}
.mq-banner{font-weight:800;height:34px;color:#fff7d6;background:linear-gradient(#226952,#194d42);border-radius:11px 11px 0 0;padding:0 10px}
.mq-banner b{flex:1;text-shadow:0 2px #133d31}
.mq-banner i{display:inline-block;width:12px;height:14px;clip-path:polygon(0 0,100% 0,76% 30%,100% 64%,16% 64%,16% 100%,0 100%);background:#ffd34f;margin-right:6px;vertical-align:-1px}
.mq-banner em{color:#fff3b9;font:italic 800 12px system-ui}
.mq-banner span{font-size:12px;background:#e0f5c9;color:#215c42;padding:2px 9px;border-radius:10px}
.mq-banner span:last-child{background:#ffe1c4;color:#993f26}
.mq-panel{display:flex;flex-direction:column;gap:11px;align-self:stretch;justify-content:space-evenly}
.mq-meta{justify-content:space-between;padding:0 3px;min-height:31px}
.mq-lives{color:#ed535c;letter-spacing:1px;font:800 19px/1 system-ui;text-shadow:0 1px #ad3637}
.mq-lives i{color:#e1ceb0;font-style:normal;text-shadow:none}
.mq-money{display:inline-flex;gap:4px;line-height:1;color:#75411b;font-weight:800;vertical-align:middle}
.mq-money i{width:1em;height:1em;border-radius:50%;border:1px solid #b26017;background:linear-gradient(90deg,#ffda32 0 38%,#dd8622 38% 58%,#ffd638 58%);box-shadow:inset 1px 1px #fff392,inset -1px -1px #eda332}
.mq-meta>.mq-money{padding:5px 12px;border-radius:15px;background:#ffe096;border:1px solid #db9d3e}
#pc-content .mq-hint{justify-content:space-between;white-space:normal;text-align:left;color:#235b46;background:#e4f2cc;border:1px solid #abc78b;padding:10px;line-height:1.55;font-size:13px}
#pc-content .mq-hint.locked{color:#854928;background:#ffe9bc;border-color:#d8a25a}
.mq-hint b{flex-shrink:0;border-left:1px solid #81724b48;padding-left:7px}
.mq-box,.mq-shop{padding:10px 11px;background:var(--wash);border:var(--line);border-radius:12px}
.mq-shop{background:linear-gradient(#ffe8b1,#ffeec7)}
.mq-row strong{flex:1;font-size:16px}
#pc-content .mq-chips{display:flex;justify-content:flex-start;align-items:center;gap:5px;flex-wrap:wrap;white-space:normal;padding:0;width:100%;font-weight:600}
.mq-box>.mq-chips,.mq-selected{margin-top:10px;min-height:36px}
.mq-tag,.mq-pair{display:inline-flex;align-items:center;color:white;background:var(--tag);border-radius:7px;font-size:12px;white-space:nowrap;font-weight:700;padding:4px 7px;line-height:1.25}
.mq-pair{color:var(--tag);border:1px solid var(--tag);background:#fffdf3;gap:3px;padding:3px 7px}
.mq-duo{display:inline-flex;white-space:nowrap;padding-right:3px}
.mq-duo img{width:24px;height:24px;margin-right:-3px}
.mq-selected{font-size:12px;line-height:1.5}
.mq-selected span{flex:1}
.mq-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:11px}
#pc-content .mq-card,.mq-off{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 0;background:linear-gradient(#fffdf2,#fff4d7);border:1.5px solid #bd8247;box-shadow:0 2px #c68840;min-height:121px;font-size:12px;min-width:0}
#pc-content .mq-card:before{content:'';position:absolute;width:6px;height:15px;border-radius:0 0 4px 4px;background:var(--tag);top:0;left:4px}
#pc-content .mq-card.mq-best{border-color:#488058;background:linear-gradient(#fcffe7,#d2efb3);box-shadow:0 2px #528246}
#pc-content .mq-card:disabled{opacity:.69}
.mq-card img{width:50px;height:50px}
.mq-card small{color:#765332;font-size:11px;line-height:1.4}
.mq-best small{color:#186949}
.mq-card .mq-money{background:#ffe799;min-width:37px;border-radius:12px;padding:3px 6px;justify-content:center}
#pc-content .mq-off{color:#957555;border:1.5px dashed #c99d64;border-radius:10px;background:#f3dda2;box-shadow:none}
.mq-fine{font-size:12px;text-align:center;color:#765330;margin-top:9px}
.mq-actions{gap:7px}
.mq-actions .mq-btn{flex:1}
.mq-actions button:last-child{flex:1.5}
#mq-clock{justify-content:space-between;font-size:18px}
#mq-hp{display:grid;gap:11px}
.mq-meter>div{justify-content:space-between;color:#1b7358}
.mq-meter.enemy>div{color:#b9402b}
.mq-meter>span{display:block;background:#eedab1;border:1px solid #9e6d45;border-radius:8px;height:13px;overflow:hidden;margin-top:4px}
.mq-meter i{display:block;height:100%;background:linear-gradient(#5bc481,#379669)}
.mq-meter.enemy i{background:linear-gradient(#fb9a64,#ec5253)}
#mq-log{display:flex;flex-direction:column;gap:7px;min-height:240px;justify-content:flex-start}
.mq-entry,.mq-open,.mq-loot{background:var(--wash);border:var(--line);color:var(--brown);border-radius:11px;min-height:54px;padding:6px 10px;line-height:1.4}
.mq-entry b{color:var(--tag,var(--pine))}
.mq-entry small{display:block;font-size:12px}
.mq-entry .mq-duo img{width:34px;height:34px}
.mq-open{background:#ffe6a6;display:grid;place-items:center}
.mq-result,.mq-reason{color:#934027;justify-content:space-between}
.mq-result.win{color:#14614d}.mq-result strong{font-size:22px}
.mq-loot{background:linear-gradient(#fff4c9,#ffe1aa);padding:15px;gap:14px}
.mq-loot b{font-size:16px}
.mq-loot .mq-gift{transform:scale(1.5);margin:6px}
.mq-tabs{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px;margin:4px 0 12px}
.mq-scroll{max-height:min(535px,calc(96dvh - 237px));overflow:auto;overscroll-behavior:contain;padding:2px 3px 6px;scrollbar-width:thin}
.mq-library,.mq-bag{display:grid;grid-template-columns:1.2fr 1fr;gap:12px;align-items:start}
.mq-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px}
#pc-content .mq-tile{position:relative;display:flex;flex-direction:column;gap:2px;padding:5px 0 4px;border:1px solid #d8b370;border-bottom:3px solid var(--tag);border-radius:9px;background:#fffae9;min-width:0;font-size:12px}
.mq-tile img{width:42px;height:42px}.mq-tile i{background:#21815a;color:white;font:700 11px/16px system-ui;position:absolute;border-radius:50%;right:2px;top:1px;width:16px}
#pc-content .mq-current{outline:2px solid #d58420;background:#ffe49d;outline-offset:-1px}
.mq-info,.mq-rules{border:var(--line);border-radius:12px;padding:14px;background:var(--wash);display:flex;flex-direction:column;gap:10px;font-size:14px}
#pc-content .mq-info p,#pc-content .mq-rules p,.mq-note{line-height:1.6}
.mq-name>img{height:58px;width:58px}
.mq-name>div{flex:1}.mq-name strong,.mq-info>strong,.mq-rules strong{font-size:18px;color:var(--pine)}
.mq-name .mq-tag{margin:4px 4px 0 0}
.mq-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.mq-stats span{background:#ffecbf;font-size:12px;border-radius:6px;text-align:center;padding:5px 2px}
.mq-stats b{display:block;font-size:14px}
#pc-content .mq-partner{display:flex;padding:9px;line-height:1.55;white-space:normal;text-align:left;background:#ecf1d5;color:var(--pine);font-weight:600;font-size:13px;justify-content:flex-start}
.mq-bench{flex-wrap:wrap;gap:4px;margin-top:6px}.mq-bench small{color:#9e4e27}
#pc-content .portrait{padding:1px;min-height:0;border:none;background:none;box-shadow:none}
.mq-bench img{width:27px;height:27px}
.mq-recipes{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.mq-note{margin-bottom:8px}
#pc-content .mq-recipe{display:grid;grid-template-columns:auto 1fr auto;gap:8px;white-space:normal;text-align:left;line-height:1.45;color:var(--brown);background:var(--wash);border:var(--line);padding:9px 5px}
#pc-content .mq-recipe.active{background:#e6f6cd;border-color:#74b888}
.mq-recipe>span:not(:nth-child(2)){display:flex;gap:3px;align-items:center}
.mq-mini{display:flex;align-items:center;flex-direction:column;min-width:46px;font-size:10px;line-height:1.4;white-space:nowrap}
.mq-mini.on{color:#137350;background:#caecb1;border-radius:7px}
.mq-recipe small{display:block;font-weight:600}.mq-recipe .mq-tag{font-size:11px;margin-right:5px;padding:2px 4px}
.mq-bag>div:first-child{display:grid;gap:7px}
#pc-content .mq-equip{text-align:left;gap:14px;white-space:normal;justify-content:flex-start;font-weight:500;padding:10px}
.mq-equip small{margin-left:auto}
#pc-content .mq-equip.selected{border-color:#298163;background:#e9f8da;box-shadow:0 2px #3b7d4c}
.mq-owners{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#pc-content .mq-owners button{position:relative;display:flex;flex-direction:column;font-size:12px;padding:4px}
.mq-owners .mq-gift{position:absolute;right:0;bottom:0;transform:scale(.65)}
.mq-gift{position:relative;display:inline-block;vertical-align:middle;width:28px;height:28px;flex:none;filter:drop-shadow(0 2px #845229)}
.mq-gift:before{content:'';position:absolute;inset:0;background:linear-gradient(120deg,#fbcf45,#f6a532 50%,#9f4928);clip-path:polygon(8% 76%,8% 42%,25% 24%,45% 17%,50% 3%,60% 10%,60% 17%,80% 23%,94% 44%,94% 76%,73% 94%,73% 64%,26% 64%,26% 94%)}
.mq-gift.g1:before{background:linear-gradient(80deg,#e35768,#ffbc93,#f95550);clip-path:polygon(48% 0,91% 38%,50% 96%,8% 38%)}
.mq-gift.g2:before{background:linear-gradient(45deg,#586185 20%,gold 20% 43%,#619fee 43% 60%,#b6fefc 60%);clip-path:polygon(0 84%,19% 65%,6% 50%,17% 40%,30% 53%,75% 6%,97% 2%,93% 23%,48% 67%,62% 82%,52% 93%,34% 78%,14% 99%)}
.mq-gift.g3:before{background:linear-gradient(100deg,#428cc5,#98e5eb,#5485d3);clip-path:polygon(26% 10%,77% 10%,98% 85%,54% 94%,4% 85%)}
.mq-gift.g4:before{background:linear-gradient(#593c9c,#b8a4f7);clip-path:polygon(12% 8%,73% 8%,73% 61%,97% 74%,97% 91%,11% 91%)}
.mq-gift.g5:before{background:#458746;clip-path:polygon(0 5%,69% 14%,91% 39%,97% 95%,84% 91%,74% 40%,62% 28%,5% 17%)}
.mq-gift:after{content:'';position:absolute;top:29%;left:40%;width:5px;height:5px;background:#fff8b9;transform:rotate(45deg)}
@media(max-width:790px) and (min-width:701px){
 .mq-layout{grid-template-columns:1.13fr 1fr;gap:9px}
 .mq-panel{gap:7px}
 #cabinplay .mq-btn.tiny{font-size:12px;padding:3px 6px}
 .mq-card img{width:38px;height:38px}
 #pc-content .mq-card,.mq-off{min-height:98px}
 .mq-info{padding:8px;gap:6px}
}
@media(max-width:700px){
 dialog.cottage{width:min(480px,97vw);border-width:2px;border-radius:14px}
 dialog.cottage .dtop{padding:5px 9px}
 dialog.cottage .dcontent{padding:7px}
 dialog.cottage .dtop h2{font-size:17px}
 dialog.cottage .xbtn{width:27px;height:27px}
 #cabinplay .glevels{gap:4px;margin-bottom:8px;font-size:12px}
 #cabinplay .glevel-title{display:none}
 #cabinplay .glevels button,#cabinplay .mq-btn.tiny{font-size:12px;padding:3px 6px;min-height:29px}
 #cabinplay .glevels button.cleared:after{margin:0}
 #pc-content{font-size:12px}
 .mq-layout{display:block}
 .mq-map{margin:auto;width:min(100%,45dvh);min-width:min(100%,285px);padding:2px}
 .mq-banner{height:25px;gap:5px;padding:0 6px}
 .mq-banner span{font-size:11px;padding:1px 6px}
 .mq-panel{gap:7px;margin-top:7px}
 .mq-meta{min-height:21px}.mq-meta>.mq-money{padding:3px 7px}
 .mq-box,.mq-shop{padding:0;border:none;background:none}
 #cabinplay .mq-btn.primary{min-height:37px;font-size:15px}
 #pc-content .mq-hint{padding:5px 7px;line-height:1.35;font-size:12px}
 .mq-row strong{font-size:14px}
 .mq-box>.mq-chips,.mq-selected{min-height:26px;margin-top:6px}
 .mq-duo img{width:18px;height:18px}
 .mq-tag,.mq-pair{padding:3px 5px;font-size:10px}
 .mq-cards{margin-top:7px}
 .mq-card img{width:34px;height:34px}
 #pc-content .mq-card,.mq-off{min-height:90px;padding:3px 0;gap:0;font-size:11px}
 #pc-content .mq-card:before{width:4px;left:2px;height:10px}
 .mq-card small{font-size:10px}
 .mq-fine{margin-top:5px;font-size:11px}
 #cabinplay .gfoot{margin-top:8px;gap:6px}
 #cabinplay .gfoot button{font-size:12px;padding:3px 6px;min-height:28px}
 #mq-hp{grid-template-columns:1fr 1fr;gap:8px}
 #mq-clock{font-size:14px}
 .mq-meter>span{height:9px}
 #mq-log{min-height:96px;gap:5px}
 .mq-entry,.mq-open{padding:4px 8px;min-height:44px}
 #mq-log>div:nth-child(n+3){display:none}
 .mq-library,.mq-bag,.mq-recipes{grid-template-columns:1fr;gap:8px}
 .mq-tabs{margin:0 0 8px;gap:5px}
 #pc-content .mq-tabs button{padding:3px 0;min-width:0;font-size:12px;min-height:30px}
 .mq-scroll{max-height:calc(96dvh - 205px);padding:2px}
 .mq-grid{gap:4px}
 #pc-content .mq-tile{padding:2px 0;gap:0;font-size:10px}
 .mq-tile img{width:30px;height:30px}
 .mq-tile i{width:12px;font:700 9px/12px system-ui}
 .mq-info,.mq-rules{font-size:12px;padding:8px;gap:6px}
 .mq-name>img{height:43px;width:43px}
 .mq-name strong,.mq-info>strong,.mq-rules strong{font-size:15px}
 .mq-stats span{padding:2px 0;font-size:11px}
 .mq-stats b{font-size:12px}
 #pc-content .mq-partner{font-size:12px;padding:5px}
 .mq-bench{gap:2px}
 .mq-bench img{width:21px;height:21px}
 .mq-recipe img{width:32px;height:32px}
 .mq-mini{min-width:40px}
 #pc-content .mq-recipe{gap:4px}
 #pc-content .mq-equip{padding:5px 9px;line-height:1.3;font-size:12px}
 #pc-content .mq-selected{gap:4px;font-size:11px}
 .mq-loot{padding:9px 12px}
 .mq-loot b{font-size:14px}
 html[lang=en] .mq-tile span{font-size:9px;white-space:normal}
}
@media(max-height:775px) and (max-width:700px){
 .mq-panel{gap:5px}
 .mq-map{width:min(100%,43dvh)}
 .mq-fine{display:none}
 .mq-card img{width:28px;height:28px}
 #pc-content .mq-card,.mq-off{min-height:81px}
 .mq-box>.mq-chips{margin-top:4px;min-height:22px}
 .mq-meta>.mq-money{padding:2px 6px}
}
@media(max-width:380px){
 #cabinplay .glevels button,#cabinplay .mq-btn.tiny{font-size:11px;padding:3px 5px}
 html[lang=en] .mq-card b{font-size:10px}
 .mq-mini{min-width:36px;font-size:9px}
 .mq-name>img{width:36px;height:36px}
 .mq-info .mq-btn{font-size:12px}
 .mq-tile img{width:26px;height:26px}
 #pc-content .mq-tile{font-size:9px}
 .mq-bench img{width:18px;height:18px}
}
@media(max-height:720px) and (min-width:701px){
 dialog.cottage{width:min(815px,97vw)}
 .mq-panel{gap:5px}
 .mq-layout{grid-template-columns:1.12fr 1fr}
 .mq-box,.mq-shop{padding:7px}
 #pc-content .mq-card,.mq-off{min-height:105px}
 .mq-card img{width:40px;height:40px}
}
#cabinplay .mq-mobile{display:none}
.mq-desktop .mq-money{padding:6px 12px;background:#ffdf89;border-radius:15px;border:1px solid #dc9f3b}
#cabinplay .glevels.mq-simple button:not(.mq-btn){max-width:none}
@media(max-width:700px){
 #cabinplay .mq-mobile{display:inline-flex}
 .mq-panel:not(.mq-shopping) .mq-shop,.mq-panel.mq-shopping :is(.mq-box,.mq-hint),.mq-desktop{display:none}
 #cabinplay .mq-meta button.mq-mobile{background:#ffdf93}
 .mq-panel .mq-chips{gap:4px}
 .mq-box .mq-chips{max-height:57px;overflow-y:auto}
 .mq-map{width:min(100%,max(285px,45dvh))}
 .mq-panel.mq-shopping .mq-fine{display:block;margin-top:3px}
 .mq-shopping .mq-shop{padding-top:3px}
 #pc-content .mq-recipe .mq-mini{font-size:9px}
 #pc-content .mq-owners button{padding:2px}
}
@media(max-height:780px) and (max-width:700px){
 .mq-map{width:min(100%,max(275px,43dvh));min-width:0}
 .mq-box .mq-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
 .mq-box .mq-chips>*{flex:none}
 .mq-panel.mq-shopping .mq-fine{font-size:10px;line-height:1.2}
 .mq-layout:has(.mq-shopping) .mq-map{width:min(100%,max(190px,min(39dvh,calc(87dvh - 347px))))}
}
@media(max-height:680px) and (max-width:700px){
 dialog.cottage .dcontent{padding-block:5px}
 #cabinplay .glevels{margin-bottom:6px}
 .mq-map{width:min(100%,max(252px,40dvh))}
 .mq-panel{margin-top:4px;gap:4px}
 .mq-row strong{font-size:12px}
 #cabinplay .mq-row .mq-btn.tiny,#cabinplay .mq-meta .mq-btn.tiny{min-height:26px;padding-block:2px}
 .mq-map .mq-banner{height:23px}
 .mq-box>.mq-chips{margin-top:3px}
 #pc-content .mq-hint{padding:3px 6px;font-size:11px}
 #cabinplay #pc-content .mq-btn.primary{min-height:32px;margin-top:1px;padding-block:2px}
}
@media(max-height:690px) and (max-width:700px){
 #mq-log{min-height:0}
 #mq-log>div:nth-child(n+2){display:none}
 .mq-panel>.mq-entry{min-height:40px}
 #pc-content .mq-panel>.mq-actions button{min-height:31px}
}
@media(max-width:360px){
 html[lang=en] .mq-mini{font-size:8px}
 html[lang=en] .mq-recipes{font-size:11px}
}
/* Separate the job from the training action. */
#pc-content .mq-card{gap:1px}
#pc-content .mq-card small{font-size:12px;font-weight:800;color:var(--brown)}
.mq-card em{border-radius:4px;padding:1px 4px;font-size:11px;font-weight:700;font-style:normal;line-height:1.4;color:#226548;background:#ddefc9;margin-bottom:2px}
.mq-card em.mq-up{background:#ffdc8d;color:#794012}
.mq-card.mq-best em{background:#fff7d5}
.mq-card img{width:46px;height:46px}
@media(max-width:790px){
 #pc-content .mq-card small,.mq-card em{font-size:11px}
 .mq-card img{width:34px;height:34px}
}
@media(max-width:700px){
 .mq-card img{width:30px;height:30px}
 #pc-content .mq-card small{font-size:10.5px}
 .mq-card em{font-size:10px}
 .mq-cards{gap:4px}
}
/* Combat gets the largest square the viewport can accommodate. */
dialog.cottage.mq-combat{--field:min(848px,calc(96dvh - 135px),calc(97vw - 322px));width:min(97vw,calc(var(--field) + 350px));max-width:98vw}
dialog.cottage.mq-combat .dtop{padding:4px 12px}
dialog.cottage.mq-combat .dcontent{padding:8px 10px}
.mq-combat #cabinplay .glevels{display:none}
.mq-combat #cabinplay .gfoot{margin-top:8px}
.mq-combat .mq-layout{grid-template-columns:minmax(0,var(--field)) minmax(0,1fr);gap:12px;align-items:center}
.mq-combat .mq-map{width:100%;min-width:0}
.mq-combat .mq-map canvas{aspect-ratio:1;cursor:pointer}
.mq-combat .mq-panel{gap:12px;justify-content:center}
.mq-combat .mq-options{display:flex;gap:8px}
.mq-combat .mq-options button{flex:1}
.mq-combat #mq-log{min-height:246px}
.mq-combat #pc-content #mq-watch{display:grid;gap:5px;width:100%;background:#fffaeb;box-shadow:inset 0 1px white;border:1px solid #caa46b;padding:10px 4px;color:var(--brown);opacity:1;white-space:normal}
.mq-combat #pc-content #mq-watch:enabled{border-color:#6b9c76;background:#eef6d8}
.mq-combat #mq-watch>small{color:#665431;font-size:12px}
.mq-duel,.mq-who{display:flex;justify-content:center;align-items:center;gap:6px}
.mq-duel{min-height:44px}
.mq-who{font-size:14px;line-height:1.35;min-width:0;flex:1;color:#086855}
.mq-who b{text-align:left}
.mq-who.red{color:#aa3824}
.mq-who small{display:block;font-size:11px}
.mq-aim{max-width:76px;color:#7c5a35;font-size:11px}
.mq-aim b{display:block;font-size:21px;line-height:1}
.mq-combat #pc-content .mq-actions button{min-width:0;padding-inline:6px}
@media(min-width:701px) and (max-height:800px){
 .mq-combat #mq-log{min-height:188px}
 .mq-combat #mq-log>div:nth-child(n+4){display:none}
 .mq-combat .mq-panel{gap:9px}
}
@media(min-width:701px) and (max-height:710px){
 .mq-combat #mq-log{min-height:123px}
 .mq-combat #mq-log>div:nth-child(n+3){display:none}
}
@media(min-width:701px) and (max-height:620px){
 dialog.cottage.mq-combat{--field:max(354px,min(calc(97dvh - 120px),calc(97vw - 288px)))}
 .mq-combat #mq-log{min-height:52px}
 .mq-combat #mq-log>div:nth-child(n+2){display:none}
 .mq-combat .mq-panel{gap:7px}
 .mq-combat #mq-hp{gap:4px}
}
@media(max-width:700px),(max-width:1100px) and (max-aspect-ratio:4/5){
 dialog.cottage.mq-combat{width:min(99vw,840px);max-width:99vw}
 .mq-combat .mq-layout{display:block}
 .mq-combat #mq-hp{grid-template-columns:1fr 1fr}
 dialog.cottage.mq-combat .dcontent{padding:5px 5px 7px}
 .mq-combat .mq-map{margin:auto;max-width:min(100%,max(300px,calc(96dvh - 345px)))}
 .mq-combat .mq-panel{gap:7px;display:grid;grid-template-columns:1fr auto;align-items:center}
 .mq-combat .mq-panel>*{grid-column:1/-1;min-width:0}
 .mq-combat #mq-clock{grid-column:1;grid-row:1;justify-content:flex-start;font-size:13px;gap:4px}
 .mq-combat .mq-options{grid-row:1;grid-column:2;gap:6px}
 .mq-combat #mq-log{min-height:44px}
 .mq-combat #mq-log>div:nth-child(n+2){display:none}
 .mq-combat #pc-content #mq-watch{gap:1px;padding-block:4px}
 .mq-combat #mq-watch>small{font-size:11px}
 .mq-combat .mq-duel{min-height:33px}
 .mq-combat .mq-who img{width:32px;height:32px}
 .mq-combat .mq-who{font-size:13px}
 .mq-combat #mq-hp{gap:7px}
 .mq-combat .mq-meter>span{margin-top:2px}
}
@media(max-width:700px) and (max-height:680px){
 .mq-combat .mq-panel{gap:5px;margin-top:5px}
 .mq-combat .mq-map{max-width:min(100%,max(258px,calc(97dvh - 321px)))}
 .mq-combat #pc-content #mq-watch{padding-block:3px}
 .mq-combat #mq-log{min-height:35px}
 .mq-combat #mq-log .mq-entry,.mq-combat #mq-log .mq-open{min-height:35px;padding-block:1px}
 .mq-combat #mq-log .mq-entry img{width:28px;height:28px}
 .mq-combat #mq-log small{display:none}
 .mq-combat #mq-clock{font-size:12px}
}
@media(min-width:701px) and (max-aspect-ratio:4/5) and (max-width:1100px){
 .mq-combat .mq-map{max-width:min(100%,calc(96dvh - 379px))}
 .mq-combat .mq-panel{margin-top:8px}
}
@media(max-width:700px) and (max-height:605px){
 .mq-combat #mq-log{display:none}
}
/* Keep the board and controls side by side on a phone in landscape. */
@media(min-width:550px) and (max-height:520px){
 dialog.cottage.mq-combat{--field:min(calc(97dvh - 80px),calc(97vw - 283px));width:min(98vw,calc(var(--field) + 335px))}
 dialog.cottage.mq-combat .dtop{padding:2px 9px}
 dialog.cottage.mq-combat .dcontent{padding:4px 7px}
 .mq-combat #cabinplay{position:relative}
 .mq-combat #cabinplay .gfoot{position:absolute;right:0;bottom:2px;width:calc(100% - var(--field) - 9px)}
 .mq-combat #cabinplay .gfoot button{min-height:26px;padding:2px 5px}
 .mq-combat .mq-layout{display:grid;grid-template-columns:var(--field) minmax(0,1fr);gap:9px}
 .mq-combat .mq-map{max-width:none}
 .mq-combat .mq-banner{height:24px;font-size:12px;gap:3px}
 .mq-combat .mq-panel{display:flex;margin:0 0 34px;gap:5px;align-items:stretch}
 .mq-combat #mq-clock{font-size:13px}
 .mq-combat #mq-hp{grid-template-columns:1fr 1fr}
 .mq-combat .mq-meter>span{height:8px;margin-top:2px}
 .mq-combat #pc-content #mq-watch{padding-block:3px;gap:0}
 .mq-combat .mq-duel{min-height:33px}
 .mq-combat #mq-log{min-height:38px}
 .mq-combat #mq-log>div{min-height:38px;padding:1px 4px}
 .mq-combat #mq-log small{display:none}
}
@media(max-height:350px){
 .mq-combat #mq-log{display:none}
}
`;
export function mount({root,t,level,quiet,act,board,result,delay,stopTimers}){
 artwork();
 const $=q=>root.querySelector(q);
 const tr=s=>t(...s.split('|')), name=id=>tr(label[id]), icon=(id,sz='')=>`<img alt="" class="mq-pet ${sz}" src="${tiles[id]}">`;
 const duo=i=>`<span class="mq-duo">${icon(links[i][0])}${icon(links[i][1])}</span>`;
 const badge=(txt,bg='')=>`<span class="mq-tag" style="--tag:${bg||'#327658'}">${txt}</span>`;
 const button=(k,txt,cs='',off=false)=>`<button type="button" class="mq-btn ${cs}" data-act="${k}" ${off?'disabled':''}>${txt}</button>`;
 const coin=n=>`<span class="mq-money"><i></i>${n}</span>`;
 const levelName=()=>practice?t('Practice','自由演练'):tr(levels[level]);
 const saveKey='park.hut.meadow.gear.1',bestKey='park.hut.petChess.best.v1.'+level;
 let gear=Array(6).fill(null),top=0;
 try{
  const g=JSON.parse(localStorage.getItem(saveKey));
  const owners=new Set();
  if(Array.isArray(g))gear=gear.map((_,i)=>{
   if(!Number.isInteger(g[i]?.rank)||g[i].rank<1)return null;
   let owner=g[i].owner;if(!all.includes(owner)||owners.has(owner))owner=null;else owners.add(owner);
   return {owner,rank:Math.min(3,g[i].rank)}
  });
  top=+localStorage.getItem(bestKey)||0
 }catch{}
 function own(id){return gear.findIndex(a=>a?.owner===id)}
 function save(){try{localStorage.setItem(saveKey,JSON.stringify(gear))}catch{}}
 function equip(i,id){
  if(!gear[i])return;
  const previous=own(id);
  if(previous>=0)gear[previous].owner=null;
  gear[i].owner=id;save()
 }
 const giftIcon=i=>`<span class="mq-gift g${i}" aria-hidden="true"></span>`;
 function gearText(i){
  const rank=gear[i]?.rank||1;
  return tr(gearInfo[i])+' +'+gearInc[i]*rank+([3,4].includes(i)?'%':'')
 }
 function loot(){
  const fresh=all.slice(0,6).filter(i=>!gear[i]),pool=all.slice(0,6).filter(i=>!(gear[i]?.rank>=3));
  if(!pool.length)return -1;
  const i=randomItem(fresh.length?fresh:pool);gear[i]={rank:(gear[i]?.rank||0)+1,owner:gear[i]?.owner??null};save();return i
 }
 let shopping=false,practice=false,qty=3,team=[],foes=[],gold,hp,wins,round,shop,locked,reserve,notice='',tab='',choice=0,chosenGear=0;
 let phase='prep',pick=null,aim=null,game=null,prize=-1,speed=1,paused=false,cut=null,progress=0,frame=0,feed=[],won=false;
 const final=()=>!practice&&level===4;
 const has=id=>team.find(u=>u.id===id),active=()=>conditions(team,level,practice);
 const clearPick=()=>{pick=null;aim=null;notice=''};
 function addHero(id,p=aim){
  if(team.length>=9||has(id))return;
  const pos=p>=72&&p<144&&!team.some(u=>u.p===p)?p:slot(team,id,final());
  team.push(piece(id,pos,reserve[id]));clearPick()
 }
 function removeHero(id){if(team.length<=1)return;team=team.filter(v=>v.id!==id);clearPick()}
 function fresh(){
  stopTimers();shopping=false;phase='prep';tab='';game=null;prize=-1;cut=null;paused=false;
  wins=0;hp=3;round=1;gold=10;locked=false;reserve=Array(36).fill(1);team=[];clearPick();
  const start=practice?[0,6,17]:[[0,6,17],[13,1,4,14],[0,6,14,4,2],[12,17,15,14,4,3],[0,8]][level];
  for(const id of start)addHero(id);
  foes=rivals(level,round,practice?qty:0,foes);
  shop=shopRoll(team,true);choice=team[0].id;render()
 }
 function meta(){
  return `<div class="mq-meta">${practice?`<b>${t('Enemy size','对方人数')}</b>${button('less','−','tiny',qty<=1)}<b>${qty}</b>${button('more','+','tiny',qty>=9)}`:
    `<b>${t('Round '+round,'第 '+round+' 回合')}</b><span class="mq-lives" aria-label="${t('Lives','生命')} ${hp}">${'♥'.repeat(hp)}<i>${'♥'.repeat(3-hp)}</i></span><b>${t('Wins','胜场')} ${wins}/${goals[level]}</b>`}<span class="mq-desktop">${coin(gold)}</span>${button('store',(shopping?t('Lineup','返回阵容'):t('Shop','训练铺'))+' '+coin(gold)+' ›','tiny mq-mobile')}</div>`
 }
 function instruction(){
  if(practice)return t('Set the rival count. Practice does not change progress.','可调对方人数，演练不影响通关记录。');
  if(level===0)return has(0)&&has(6)?t('Bear + Turtle are ready! Tap a hero, then a lower tile to move.','小熊和小龟已组队。点己方英雄再点下半区格子换位，开战看双宠合体！'):t('Deploy a pair. Tap an ally, then a lower tile to move.','从图鉴选一组搭档。点己方英雄再点下半区格子换位。');
  if(level===1)return t('Bring a ranged ally behind a guard. Win 3 before losing 3.','前排放守卫，后排放射手。失去三颗心前赢下三场。');
  const rule=active(),ok=rule.ok;
  if(level===2)return (rule.types.has(0)?'✓ ':'○ ')+tr(types[0])+'  '+(rule.types.has(1)?'✓ ':'○ ')+tr(types[1])+t(' · Cast both to clear the fog.',' · 两种合体技均释放才可破雾。');
  if(level===3)return t('One house ','同阵营 ')+Math.max(...rule.house)+'/4 · '+t('one job ','同职业 ')+Math.max(...rule.job)+'/3 · '+t('combo types ','合体种类 ')+rule.types.size+'/2';
  const check=seal(team);
  return ok?t('The seal fits. Start the battle!','九星就位，开战破阵！'):t('Tiles ','阵眼 ')+check.filled+'/9 · '+t('Lines ','行列 ')+(check.hs+check.js)+'/12 · '+t('Clues ','线索 ')+check.hints+'/3'
 }
 function hint(){
  const good=active().ok;
  return `<button type="button" class="mq-hint ${good?'':'locked'}" data-act="rules"><span>${notice||instruction()}</span><b>${t('Tips','线索')} ›</b></button>`
 }
 function header(){
  const play=phase!=='prep';
  const a=play?living(game,0).length:team.length,d=play?living(game,1).length:foes.length;
  return `<div class="mq-banner"><b><i></i>${levelName()}</b><span>${t('Team','我方')} ${a}</span><em>VS</em><span>${t('Rival','对手')} ${d}</span></div>`
 }
 function arena(){
  return `<div class="mq-map">${header()}<canvas tabindex="0" role="application" aria-label="${t('12 by 12. Use arrow keys and Enter to move.','十二乘十二棋盘。可用方向键和回车键移动。')}" width="896" height="${phase==='fight'?896:980}"></canvas></div>`
 }
 function lineup(){
  const {combo,house,job}=active();
  const list=combo.map(v=>`<span class="mq-pair" style="--tag:${tints[v.type]}">${duo(v.i)}${tr(links[v.i][4])}${v.power>1?' ✦':''}</span>`);
  for(let i=0;i<6;i++){
   if(house[i]>1)list.push(badge(tr(houses[i])+' '+house[i],colors[i]));
   if(job[i]>1)list.push(badge(tr(jobs[i])+' '+job[i],'#895634'))
  }
  return `<button type="button" class="mq-chips" data-act="links">${list.join('')||t('Check possible combos ›','查看可组建的合体技 ›')}</button>`
 }
 function detail(){
  if(!pick)return lineup();
  const u=stats(pick,synergy(pick.side?foes:team),pick.side?[]:gear,pick.side?rivalPower(level,round,practice):1);
  return `<div class="mq-selected">${icon(u.id)}<span><b>${name(u.id)} ${'★'.repeat(u.star)}</b> ${tr(jobs[u.job])} · ${tr(skills[u.id])}<br>
   ♥ ${u.hp}　${t('ATK','攻')} ${u.atk}　${t('Range','射程')} ${u.range}</span>
   ${button('details',t('Info','详情'),'tiny')}${pick.side?'':button('bench',t('Bench','下阵'),'tiny',team.length===1)}${button('unpick','×','tiny')}</div>`
 }
 function storeCard(id,i){
  if(id==null)return `<div class="mq-off">✓ ${t('Trained','训练完成')}</div>`;
  const u=hero[id],owned=has(id),n=reserve[id],job=tr(jobs[u.job]);
  const combo=active().combo;
  const changed=owned?null:synergy([...team,piece(id,-1)]).combo.find(q=>!combo.some(v=>v.i===q.i&&v.power===q.power));
  const full=n>=6,up=stars(n+1)>stars(n),bench=!owned&&team.length>=9;
  const value=n+'→'+(n+1);
  const msg=full?t('Max ★','已满星'):bench?t('Full','阵容已满'):!owned?t('Hire +1','招募并训练'):
   up?t('To ','升至 ')+stars(n+1)+'★':t('Train ','训练 ')+value;
  const info=[name(id),job,msg];
  if(!full&&!bench)info.push(t('3 coins, copies ','3 金币，份数 ')+value+(up?' · '+stars(n+1)+'★':''));
  if(changed)info.push(tr(links[changed.i][4]));
  return `<button class="mq-card ${changed&&!bench?'mq-best':''}" data-act="buy:${i}" type="button" title="${info.join(' · ')}" style="--tag:${colors[u.house]}" ${gold<3||full||bench?'disabled':''}>
   <b>${name(id)}</b>${icon(id)}<small>${job}</small><em class="${up?'mq-up':''}">${msg}</em>${full||bench?'':coin(3)}</button>`
 }
 function prep(){
  const multi=practice||goals[level]>1;
  const tip=pick&&!pick.side?t('Choose an allied tile to move or swap.','点下半区的格子可移动或交换。'):aim!=null?t('Pick a hero for this tile.','已选格子，点「选将」放入英雄。'):t('Train +1 copy for ATK & HP. 3 → 2★, 6 → 3★.','训练 +1 份，增加攻击和生命。3 份升 2★，6 份升 3★。');
  return `${meta()}${hint()}
   <div class="mq-box">
    <div class="mq-row"><strong>${t('Squad','出战阵容')} ${team.length}/9</strong>
    ${button('reroll',t('New rival','换对手'),'tiny')}${button('heroes',t('Pick heroes','选将')+' ＋','tiny green')}</div>
    ${detail()}</div>
   <div class="mq-shop">
    <div class="mq-row"><strong>${t('Training shop','萌宠训练铺')}</strong>
     ${multi?button('lock',locked?t('Held ✓','已锁定 ✓'):t('Hold','锁店'),'tiny '+(locked?'green':''),shop.every(id=>id==null)):''}
     ${button('roll','↻ '+t('Roll','刷新')+' '+coin(1),'tiny',locked||!gold)}</div>
    <div class="mq-cards">${shop.map(storeCard).join('')}</div>
    <div class="mq-fine">${tip}</div></div>
    ${button('battle',t('Start battle','开始战斗')+'　▷','primary')}`
 }
 function draw(){
  const canvas=$('#pc-content canvas');if(!canvas)return;
  let units;
  if(phase==='prep'){
   const a=synergy(team),d=synergy(foes);
   units=[...team.map(u=>({...stats(u,a,gear),side:0,equipped:own(u.id)>=0})),...foes.map(u=>({...stats(u,d,[],rivalPower(level,round,practice)),side:1}))]
  }else units=game.all;
  camera=cameraForBattle();
  paint(canvas.getContext('2d'),{units,camera,watch:phase==='fight'?watched:null,b:phase==='prep'?null:game,focus:pick,aim,final:final(),frame,cut:paused&&pinned?null:cut,progress,lit:phase!=='fight',tr,reduced:quiet,index:practice?0:level})
 }
 function tap(p){
  if(phase!=='prep'||p<0||p>=144)return;
  const v=(p>=72?team:foes).find(u=>u.p===p);
  notice='';
  if(pick&&pick.p===p){clearPick()}
  else if(p>=72&&pick&&!pick.side){
   const current=has(pick.id);if(!current)return;
   if(v)v.p=current.p;
   current.p=p;clearPick()
  }else if(v){pick={...v,side:Number(p<72)};aim=null;choice=v.id}
  else{clearPick();if(p>=72)aim=p}
  render()
 }
 function render(){
  const host=$('#pc-content'),nav=$('.glevels');
  root.closest('dialog')?.classList.toggle('mq-combat',phase==='fight');
  nav.querySelectorAll('[data-act]').forEach(x=>x.remove());
  if(phase==='prep'){
   nav.insertAdjacentHTML('beforeend',tab?button('back',t('Back to board','返回棋盘'),'tiny green'):
    button('practice',practice?t('Campaign','闯关'):t('Practice','演练'),'tiny')+button('heroes',t('Heroes','图鉴'),'tiny')+button('gear',t('Gear','装备'),'tiny'));
  }
  nav.classList.toggle('mq-simple',!!tab||phase!=='prep');
  const old=host.querySelector('.mq-scroll')?.scrollTop||0,contentTab=host.dataset.tab;host.dataset.tab=tab;
  if(tab){host.innerHTML=book();const sc=$('.mq-scroll');if(sc&&contentTab===tab)sc.scrollTop=old;return}
  host.innerHTML=`<div class="mq-layout">${arena()}<div class="mq-panel ${shopping?'mq-shopping':''}">${phase==='prep'?prep():phase==='fight'?livePanel():summary()}</div></div>`;
  const cv=$('canvas');
  if(phase==='fight'){
   cv.setAttribute('aria-label',t('Tap a pet to follow. Use arrows and Enter to select.','点英雄追踪攻击，或用方向键选择并按回车。'));
  }
  cv.onclick=e=>{
   if(phase==='fight'){
    const r=cv.getBoundingClientRect();
    lookAt((e.clientX-r.left)*448/r.width,(e.clientY-r.top)*448/r.height);return
   }
   const r=cv.getBoundingClientRect(),x=Math.floor(((e.clientX-r.left)*448/r.width-8)/36),y=Math.floor(((e.clientY-r.top)*490/r.height-48)/36);
   if(x>=0&&x<12&&y>=0&&y<12)tap(sq(x,y))
  };
  cv.onkeydown=e=>{
   if(phase==='fight'){
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter',' '].includes(e.key)){
     e.preventDefault();
     const alive=game.all.filter(u=>u.hp>0),back=['ArrowLeft','ArrowUp'].includes(e.key);
     if(e.key==='Enter'||e.key===' ')pinned=pinned?null:tracking||alive[0];
     else pinned=alive[(Math.max(0,alive.indexOf(pinned||tracking))+(back?-1:1)+alive.length)%alive.length];
     tracking=null;trackTargets();draw()
    }
    return
   }
   if(phase!=='prep')return;
   const p=aim??pick?.p??team[0].p;
   if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(p);$('canvas')?.focus({preventScroll:true});return}
   const dir={ArrowUp:-12,ArrowDown:12,ArrowLeft:-1,ArrowRight:1}[e.key];
   if(dir){e.preventDefault();aim=Math.max(0,Math.min(143,p+dir));draw()}
  };
  draw()
 }

 function roster(){
  const u=hero[choice],i=u.link,[a,b,boost,type,title]=links[i],mate=choice===a?b:a;
  const set=has(choice)?team:[...team,piece(choice,-1,reserve[choice])];
  const v=stats(set.find(z=>z.id===choice),synergy(set),gear);
  const ix=own(choice);
  return `<div class="mq-library">
   <div class="mq-grid">${all.map(id=>`<button class="mq-tile ${id===choice?'mq-current':''}" type="button" data-act="view:${id}" style="--tag:${colors[hero[id].house]}">
    ${has(id)?'<i>✓</i>':''}${icon(id)}<span>${name(id)}</span></button>`).join('')}</div>
   <div class="mq-info">
   <div class="mq-name">${icon(choice)}<div><strong>${name(choice)} ${'★'.repeat(v.star)}</strong> <small>${reserve[choice]}/6</small>
    <div>${badge(tr(houses[u.house]),colors[u.house])}${badge(tr(jobs[u.job]),'#865539')}</div></div>
    ${button('toggle',has(choice)?t('Bench','下阵'):t('Deploy','上阵'),has(choice)?'':'green',has(choice)?team.length<=1:team.length>=9)}</div>
   <div class="mq-stats">${[[t('HP','生命'),v.hp],[t('ATK','攻击'),v.atk],[t('Range','射程'),v.range],[t('Interval','攻击间隔'),(v.period/10).toFixed(1)+'s']].map(([k,d])=>`<span>${k}<b>${d}</b></span>`).join('')}</div>
   <p><b>${tr(skills[choice])}</b> · ${t('Every third strike. ','每三次攻击触发。')}${tr(traits[u.job])}</p>
   <p>${badge(tr(houses[u.house]),colors[u.house])} ${t('Every two','每两人')}${' · '+tr(campsBonus[u.house])} +${rates[u.house]}${u.house===5?'':'%'}</p>
   <p>${badge(tr(jobs[u.job]),'#865539')} ${t('Two or more','两人起')} · ${tr(workBonus[u.job])}</p>
   <button class="mq-partner" type="button" data-act="view:${mate}">${icon(mate)}
   <span><b>${name(mate)} × ${name(choice)} · ${tr(title)}</b><br>${tr(types[type])} · ${tr(effects[type])}<br>✦ ${t('Boost with ','强化搭档 ')}${name(boost)}</span></button>
   ${ix>=0?`<div>${giftIcon(ix)} ${tr(gearNames[ix])} · ${gearText(ix)}</div>`:''}
   <div class="mq-actions">${button('back',t('Back to board','返回棋盘'),'green')}${button('clear',t('Keep one','只留一位'),' ',team.length===1)}</div>
   </div></div>`
 }
 function combos(){
  const {combo}=active(),owned=new Map(combo.map(q=>[q.i,q.power]));
  const list=links.map((v,i)=>i).sort((a,b)=>links[a][3]-links[b][3]);
  return `<p class="mq-note">${t('The first two leap together once if alive. Tap a card to add missing partners. A third boosts it.','点卡片可补齐前两位。双方搭档存活时每场合体一次，第三位上阵可强化。')}</p>
  <div class="mq-recipes">${list.map(i=>{
    const [a,b,c,type,title]=links[i];
    const nameTag=id=>`<span class="mq-mini ${has(id)?'on':''}">${icon(id)}${name(id)}</span>`;
    return `<button type="button" data-act="pair:${i}" class="mq-recipe ${owned.has(i)?'active':''}">
     <span>${nameTag(a)} + ${nameTag(b)}</span>
     <span>${badge(tr(types[type]),tints[type])}<b>${tr(title)} ${owned.get(i)===2?'✦':owned.has(i)?'✓':''}</b><small>${tr(effects[type])}</small></span><span>✦${nameTag(c)}</span></button>`
   }).join('')}</div>`
 }
 function bag(){
  const g=gear[chosenGear];
  return `<div class="mq-bag"><div>${gearNames.map((v,i)=>button('gearPick:'+i,`${giftIcon(i)}<span><b>${tr(v)}</b> ${gear[i]?'★'.repeat(gear[i].rank):''}<br>${gearText(i)}</span><small>${gear[i]?gear[i].owner!=null?name(gear[i].owner):t('Free','空闲'):t('Locked','未获得')}</small>`,'mq-equip '+(chosenGear===i?'selected':''))).join('')}</div>
   <div class="mq-info"><strong>${giftIcon(chosenGear)} ${tr(gearNames[chosenGear])}</strong>
   <p>${t('Clear a level to earn a piece of gear. Duplicates improve it up to rank 3. One item per hero. Pick a teammate to assign it.','通关掉落一件装备，集齐后重复掉落可升星，全部满星后停止掉落。每人限一件，点队友可穿戴或转移。')}</p>
   <div class="mq-owners">${team.map(u=>button('equip:'+u.id,`${icon(u.id)}${name(u.id)}${own(u.id)>=0?giftIcon(own(u.id)):''}`,g?.owner===u.id?'green':'',!g)).join('')}</div>
   ${button('takeOff',t('Unequip','卸下装备'),' ',g?.owner==null)}
   ${button('back',t('Back to board','返回棋盘'),'green')}</div></div>`
 }
 function rules(){
  const entries=[
   t('Your Bear and Turtle cast Oak guard together. Try moving the Cat behind them. A single win completes the lesson.','小熊与小龟能一起跃出，给全队加盾。试试把小猫放到它们身后。教学关赢一场就过关。'),
   t('The raiders grow in number. Mix tough guards with back-row archers and a medic.','对方会不断增援。用守卫吸引火力，射手在后排输出，带上医师续航。'),
   t('The fog blocks damage until both Guard and Strike combos fire. Keep both pairs alive until they cast. See Combos for partners.','迷雾会挡住全部伤害。需要一组「守护」和一组「强攻」都完成合体。点「合体技」找搭档，出招前要保护好两组成员。'),
   t('Bring at least four of one house, three of one job and two distinct combo types. All three conditions break the tower shields.','至少四人同阵营、三人同职业，并有两种不同类型的合体技。三个条件同时达成，开战后才能破除双塔护盾。'),
   t('Fill all nine golden tiles. Each row AND column needs Greenwood, Tides and Sunrise, plus one Guard, one Archer and one Mage. Tile 1 is the Greenwood Guard. Tile 2 is the Tides Archer. Tile 4 belongs to Tides. No repeats. Only one solution breaks the seal.','九个金色阵眼各站一人。每行、每列都要集齐森林、潮汐、暖阳三个阵营，同时集齐守卫、射手、法师三种职业。1 号是森林守卫，2 号是潮汐射手，4 号来自潮汐。英雄不重复，只有一种站法能解开封印。')
  ];
  return `<article class="mq-rules"><strong>${levelName()}</strong>
   <p>${practice?t('Choose 1–9 heroes on either side. Practice has no seals, rewards or recorded wins.','双方都可上阵 1 至 9 位。演练不设结界，不掉落装备，也不计入通关。'):entries[level]}</p>
   ${final()?`<p>${instruction()}<br>${t('Lines count 6 house checks and 6 job checks. Select a vacant tile and open Heroes to place a pet. Tap two allies to swap.','行列进度统计 6 条阵营线和 6 条职业线。点空阵眼再选将，或先点一位己方英雄，再点目标格来移动或交换。')}</p>`:''}
   <h3>${t('Lineup & tactics','布阵与战斗')}</h3>
   <p>${t('Deploy 1 to 9 different heroes for free from Heroes. Your half is at the bottom. Tap two tiles to swap. In battle, each hero moves, picks targets and attacks on its own. Every third hit activates a skill.','从图鉴免费挑选 1 至 9 位不同英雄。点下半区己方英雄，再点格子即可移动或换位。开战后自动走位寻敌，攻速各异，每三次攻击释放职业技能。')}</p>
   <p>${t('Each pair in a house adds its bonus to that house. Two of a job grant its bonus. See each hero for details. Tap a combo card to add missing partners if space allows.','同阵营每两人叠加一次阵营效果，同职业两人激活职业加成，只强化该阵营或该职业。点合体图鉴中的配方，可补齐缺少的搭档。')}</p>
   <h3>${t('Training & rewards','训练与掉落')}</h3>
   <p>${t('Training adds ATK and HP for 3 coins per copy. Hiring also adds one copy. Training never changes the job. Stars at 3 and 6 copies. Hold preserves unsold offers for one round. Earn 7 coins per round, up to 15.','训练花费 3 金币，多 1 份同名英雄，提升攻击和生命，职业不变，招募未上阵英雄会带着训练加成入队。累计 3 份升两星、6 份升三星，换下保留训练进度。锁店保留余货一轮。每轮加 7 金币，最多 15。')}</p>
   <p>${t('Levels 1 and 5 need one win. Levels 2–4 need three wins before three losses. Clear a level for gear saved on this browser. A 55 s timeout counts as a defeat.','第 1、5 关各赢一场即可。第 2 至 4 关先赢三场通关，输三场结束。通关装备保存在当前浏览器。战斗计时 55 秒未击败全部对手算败。')}</p>
   <div class="mq-actions">${button('heroes',t('Heroes','去选将'),'green')}${button('links',t('Combos','看合体技'))}${button('back',t('Back','返回棋盘'))}</div></article>`
 }
 function book(){
  return `<div class="mq-tabs">${['heroes','links','gear','rules'].map((k,j)=>button(k,[t('Heroes · 36','英雄 · 36'),t('Combos · 18','合体技 · 18'),t('Gear','装备'),t('Tips','线索与玩法')][j],tab===k?'green':'')).join('')}</div>
   <div class="mq-scroll">${({heroes:roster,links:combos,gear:bag,rules})[tab]()}</div>
   ${tab==='heroes'||tab==='links'?`<div class="mq-bench"><b>${t('Squad','阵容')} ${team.length}/9</b>${team.map(v=>button('view:'+v.id,icon(v.id),'portrait')).join('')}<small role="status">${notice}</small></div>`:''}`
 }

 let stash=null,last=0,closing=0;
 let camera=null,autoZoom=!quiet,pinned=null,tracking=null,followingSince=0,watched=null,watchKey='';
 // The visible square follows the action. Keep every living unit and its incoming step in frame.
 function cameraForBattle(){
  const full={x:0,y:42,z:1};
  if(!autoZoom||!game||phase!=='fight')return full;
  if(camera&&camera.stamp===game.tick)return camera;
  let l=448,r=0,t=490,b=42;
  for(const u of game.all){
   if(!u.hp&&u.out<game.tick-3)continue;
   for(const p of [u.p,game.tick-u.walkAt<3?u.from:u.p]){
    const x=cx(p),y=cy(p);
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
   }
  }
  const clamp=(x,a,d)=>Math.min(d,Math.max(x,a));
  const target=Math.min(448,Math.max(274,r-l+70,b-t+70));
  const prev=camera&&!paused&&!quiet?448/camera.z:target;
  // Pull back immediately when someone breaks away. Ease in only after the pack converges.
  const size=Math.min(448,Math.max(r-l+54,b-t+54,prev+clamp((target-prev)*.24,-10,12)));
  const pos=(a,d,old,start)=>{
   const delta=(a+d-size)/2-old;
   const n=old+(!camera||paused||quiet?delta:Math.abs(delta)<9?0:clamp(delta*.22,-7,7));
   return clamp(clamp(n,d+26-size,a-26),start,start+448-size)
  };
  return {x:pos(l,r,camera?.x??0,0),y:pos(t,b,camera?.y??42,42),z:448/size,stamp:game.tick}
 }
 function lookAt(x,y){
  if(!game||phase!=='fight')return;
  const px=camera.x+x/camera.z,py=camera.y+y/camera.z;
  let unit,nearest=23*23;
  for(const u of game.all){
   if(!u.hp)continue;
   const d=(u.px-px)**2+(u.py-py)**2;
   if(d<nearest){nearest=d;unit=u}
  }
  pinned=unit&&unit!==pinned?unit:null;tracking=null;
  trackTargets();draw()
 }
 function trackTargets(){
  const list=game.all,now=game.tick;
  if(pinned&&!pinned.hp)pinned=null;
  const following=pinned||tracking;
  if(!pinned&&(!following?.hp||now-following.fired>12||now-followingSince>=14)){
   const ready=list.filter(u=>u.hp&&u.fired!=null&&now-u.fired<=5);
   tracking=ready.sort((a,b)=>b.fired-a.fired)[0]||null;
   followingSince=now
  }
  const attacker=pinned||tracking;
  const target=attacker&&game.sides[1-attacker.side].units.find(u=>u.id===attacker.foeId);
  const strike=target&&now<Math.max(attacker.fired+10,attacker.attackAt);
  watched={attacker,target:strike?target:null,pinned:!!pinned};
  const k=[attacker?.side,attacker?.id,attacker?.fired,!!pinned,strike?target.id:'',strike&&target.hp>0].join(',');
  if(k===watchKey)return;
  watchKey=k;
  const chip=u=>`<span class="mq-who ${u.side?'red':''}">${icon(u.id)}<b><small>${u.side?t('Rival','对手'):t('Ally','我方')}</small>${name(u.id)}</b></span>`;
  const hint=pinned?t('Following · tap to release','追踪中 · 点此取消'):t('Tap a pet to follow its attacks','点棋盘上的英雄，追踪它的攻击');
  $('#mq-watch').innerHTML=`<span class="mq-duel">${attacker?chip(attacker):''}${strike?
   `<span class="mq-aim">${!target.hp?t('Out','已退场'):attacker.hits%3===0?tr(skills[attacker.id]):t('Hit','普攻')}<b>➜</b></span>${chip(target)}`:
   `<span>${attacker?t('Seeking a target','寻找目标'):t('Waiting for an attack…','等待出击…')}</span>`}</span><small>${hint}</small>`;
  $('#mq-watch').disabled=!pinned
 }
 function meters(){
  return [0,1].map(s=>{
   const side=game.sides[s],hp=side.units.reduce((a,u)=>a+u.hp,0);
   return `<div class="mq-meter ${s?'enemy':''}"><div><strong>${s?t('Rival','对手'):t('Team','我方')}</strong><b>${hp} / ${side.max}</b></div>
     <span><i style="width:${100*hp/side.max}%"></i></span></div>`
  }).join('')
 }
 function livePanel(){
  return `<div id="mq-clock"></div><div id="mq-hp">${meters()}</div>
   <button type="button" id="mq-watch" data-act="unpin"></button>
   <div id="mq-log"></div>
   <div class="mq-options">${button('zoom',autoZoom?t('Full map','全图'):t('Zoom in','放大'),'tiny')}${button('slow',speed===.5?t('Normal ×1','常速 ×1'):t('Slow ×0.5','慢放 ×0.5'),'tiny')}</div>
   <div class="mq-actions">${button('pause',t('Pause','暂停'))}${button('speed','×'+speed)}${button('skip',t('Finish','直接看结果'),'green')}</div>`
 }
 function log(){
  const list=feed.slice(-4).reverse();
  return list.map(e=>{
   if(e.kind==='open')return `<div class="mq-open">✦ ${t('Seal broken · team boosted','结界已破 · 全队强化')}</div>`;
   const title=e.s?t('Rival','对方'):t('Team','我方');
   if(e.kind==='cast')return `<div class="mq-entry" style="--tag:${tints[e.type]}">${duo(e.i)}<span>${title} · <b>${tr(links[e.i][4])}${e.power===2?' ✦':''}</b><small>${tr(effects[e.type])}</small></span></div>`;
   return `<div class="mq-entry">${icon(e.id)} ${title} · ${name(e.id)} · ${tr(skills[e.id])}</div>`
  }).join('')||`<div class="mq-open">${t('Heroes are moving…','英雄正在走位…')}</div>`
 }
 function update(){
  const key=game.tick;trackTargets();
  if(key%3===0||game.events.length||game.result!=null){
   $('.mq-banner').outerHTML=header();
   $('#mq-clock').innerHTML=`<strong>${t('Battle','战斗中')} · ${(key/10).toFixed(1)} s</strong>${game.ward?badge(t('Sealed','结界未破'),'#8644a7'):badge(t('Auto','自动战斗'))}`;
   $('#mq-hp').innerHTML=meters()
  }
  if(game.events.length||key<=1){
   feed.push(...game.events);if(feed.length>8)feed.splice(0,feed.length-8);
   $('#mq-log').innerHTML=log()
  }
 }
 function fight(){
  phase='fight';shopping=false;clearPick();tab='';paused=false;cut=null;frame=progress=closing=0;feed=[];
  camera=null;pinned=null;tracking=null;watched=null;watchKey='';
  game=startBattle(team,foes,level,round,gear,practice);
  render();update();last=performance.now();delay(play,30)
 }
 function play(){
  if(phase!=='fight'||paused)return;
  if(document.hidden){last=performance.now();delay(play,350);return}
  const now=performance.now(),elapsed=Math.min(110,now-last)*speed;
  last=now;
  if(cut){
   progress+=elapsed/(quiet?440:960);
   if(progress>=1){progress=0;cut=null}
  }else if(game.result!=null){
   closing+=elapsed;if(closing>=510){finish();return}
  }else{
   frame+=elapsed/100;
   while(frame>=1&&!cut&&game.result==null){
    frame--;
    stepBattle(game);update();
    cut=game.events.find(e=>e.kind==='cast')||null;
    if(cut||game.result!=null)frame=0
   }
  }
  draw();delay(play,quiet?88:34)
 }
 function finish(){
  stopTimers();cut=null;frame=1;paused=false;
  won=game.result===0;
  if(!practice){
   if(won)wins++;else hp--;
   if(wins>top){top=wins;try{localStorage.setItem(bestKey,String(wins))}catch{}}
  }
  phase=practice?'practice':wins>=goals[level]||hp<=0?'over':'between';
  if(phase==='over'&&won)prize=loot();
  render();
  if(phase==='over')result(won?t('Stage cleared','通关成功'):t('Defeated','挑战结束'),won)
 }
 function summary(){
  const end=phase==='over';
  const mvp=game.sides[0].units.slice().sort((a,z)=>z.damage-a.damage)[0];
  const casts=game.notes.filter(e=>e.kind==='cast'&&!e.s);
  const title=won?(end?t('Stage cleared!','通关成功！'):t('Victory!','本场获胜！')):t('Defeated','本场惜败');
  const why=game.ward?t('The seal held. Check the stage clues.','未能破除结界。查看线索，再调阵容。'):won?'':game.tick>=550?t('Time ran out.','战斗超时。'):t('Try changing the front line.','试试调整前排和输出搭配。');
  return `<div class="mq-result ${won?'win':''}"><strong>${title}</strong><span>${practice?t('Practice','演练'):t('Wins ','胜场 ')+wins+'/'+goals[level]+'　'+'♥'.repeat(hp)}　${(game.tick/10).toFixed(1)} s</span></div>
   ${why?`<p class="mq-reason">${why}</p>`:''}
   <div class="mq-entry">${icon(mvp.id)}<span>${t('Top damage','最高伤害')} · <b>${name(mvp.id)}</b><br>${mvp.damage}</span></div>
   ${casts.length?`<div class="mq-chips">${casts.map(c=>`<span class="mq-pair" style="--tag:${tints[c.type]}">${duo(c.i)} ${tr(links[c.i][4])}</span>`).join('')}</div>`:''}
   ${prize>=0?`<div class="mq-loot">${giftIcon(prize)}<div><b>${t('Drop','通关掉落')} · ${tr(gearNames[prize])} ${'★'.repeat(gear[prize].rank)}</b><br>${gearText(prize)}<br>${t('Use Gear before the next fight.','下场开战前可在「装备」穿戴。')}</div></div>`:''}
   ${end?'':button('continue',practice?t('Back to practice','返回演练'):t('Next round','下一回合')+'　+'+coin(Math.min(7,15-gold)),'primary')}`
 }
 function next(){
  phase='prep';shopping=false;game=null;clearPick();
  if(!practice)round++;
  gold=Math.min(15,gold+7);shop=shopRoll(team,false,locked?shop:[]);locked=false
  foes=rivals(level,round,practice?qty:0,foes);render()
 }
 function mode(){
  if(!practice){
   stash={team,foes,gold,hp,wins,round,shop,locked,reserve};
   practice=true;fresh()
  }else{
   practice=false;({team,foes,gold,hp,wins,round,shop,locked,reserve}=stash);
   stash=null;tab='';clearPick();choice=team[0].id;render()
  }
 }
 function setup(action){
  const [op,k]=action.split(':'),id=Number(k);
  if(['heroes','links','gear','rules','back','details'].includes(op)){
   if(op==='gear')chosenGear=Math.max(0,gear.findIndex(Boolean));
   tab=op==='back'?'':op==='details'?'heroes':op;notice='';render();return
  }
  if(op==='store'){shopping=!shopping;notice=''}
  else if(op==='view'){choice=id;tab='heroes';notice=''}
  else if(op==='clear'){
   const keep=has(choice)||team[0];team=[keep];clearPick()
  }else if(op==='toggle'){
   if(has(choice))removeHero(choice);else addHero(choice)
  }else if(op==='pair'){
   const ids=links[id].slice(0,2).filter(q=>!has(q));
   if(team.length+ids.length>9)notice=t('Bench a hero first.','请先下阵一位英雄')
   else if(ids.length){for(const q of ids)addHero(q);notice=t('Pair ready!','搭档已上阵')}
   else{choice=links[id][2];tab='heroes';notice=t('Boost partner','强化搭档')}
  }else if(op==='gearPick')chosenGear=id;
  else if(op==='equip')equip(chosenGear,id);
  else if(op==='takeOff'){gear[chosenGear].owner=null;save()}
  else if(op==='unpick')clearPick();
  else if(op==='bench'&&pick&&!pick.side)removeHero(pick.id);
  else if(op==='practice'){mode();return}
  else if(op==='less'||op==='more'||op==='reroll'){
   qty=Math.min(9,Math.max(1,qty+(op==='less'?-1:op==='more'?1:0)));
   foes=rivals(level,round,practice?qty:0,foes);clearPick()
  }else if(op==='lock'){
   locked=!locked;notice=locked?t('Unused offers stay for one round.','未买的训练卡会保留到下一回合。'):''
  }else if(op==='roll'&&gold&&!locked){
   gold--;shop=shopRoll(team);clearPick()
  }else if(op==='buy'){
   const q=shop[id];if(q==null||gold<3||reserve[q]>=6||(!has(q)&&team.length===9))return;
   reserve[q]++;gold-=3;shop[id]=null;
   if(shop.every(v=>v==null))locked=false;
   if(has(q))has(q).copies=reserve[q];else addHero(q);
   clearPick();notice=`${name(q)} · ${tr(jobs[hero[q].job])} ${'★'.repeat(stars(reserve[q]))} · ${t('Training','训练')} ${reserve[q]}/6`;
   choice=q
  }else if(op==='battle'){fight();return}
  render()
 }
 board('','',`<style>${styles}</style><div id="pc-content"></div>`);
 fresh();
 return action=>{
  if(typeof action!=='string')return;
  if(phase==='prep')setup(action);
  else if(phase==='fight'){
   if(action==='pause'){
    paused=!paused;stopTimers();
    $('[data-act="pause"]').textContent=paused?t('Resume','继续'):t('Pause','暂停');
    if(!paused){last=performance.now();play()}
   }else if(action==='speed'){
    speed=speed===1?2:speed===2?3:1;
    $('[data-act="slow"]').textContent=t('Slow ×0.5','慢放 ×0.5');
    $('[data-act="speed"]').textContent='×'+speed
   }else if(action==='slow'){
    speed=speed===.5?1:.5;
    $('[data-act="speed"]').textContent='×'+speed;
    $('[data-act="slow"]').textContent=speed===.5?t('Normal ×1','常速 ×1'):t('Slow ×0.5','慢放 ×0.5')
   }else if(action==='unpin'){
    pinned=null;tracking=null;trackTargets();draw()
   }else if(action==='zoom'){
    autoZoom=!autoZoom;camera=null;
    $('[data-act="zoom"]').textContent=autoZoom?t('Full map','全图'):t('Zoom in','放大');
    draw()
   }else if(action==='skip'){
    stopTimers();while(game.result==null)stepBattle(game);finish()
   }
  }else if(action==='continue')next()
 }

}
