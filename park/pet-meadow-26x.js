// id is also the save-file equipment index. Row order must not change.
const houses=['Greenwood|森林','Tides|潮汐','Sunrise|暖阳','Moonlit|星月'];
const jobs=['Guard|守卫','Brawler|斗士','Archer|射手','Medic|医师'];
const colors=['#27794b','#237697','#b95221','#78519a'];
const campStat=['HP|生命','Starting shield|开场护盾','ATK|攻击','Speed|攻速'];
const jobStat=['HP|生命','ATK|攻击','Speed|攻速','Healing|治疗'];
const rates=[12,16,12,15];
const ranks=[[0,15,32,55],[0,15,30,50],[0,15,32,55],[0,20,40,65]];
const tier=n=>Math.min(3,Math.floor(n/3));
const thresholds=[3,6,9];
const byJob=(n,j)=>ranks[j][tier(n)];
const label=[
 'Bear|小熊','Hedgehog|刺猬','Squirrel|松鼠','Owl|猫头鹰','Rabbit|小兔','Raccoon|浣熊',
 'Turtle|小龟','Shark|鲨鱼','Otter|海獭','Whale|鲸鱼','Seal|海豹','Frog|青蛙',
 'Lion|狮子','Pup|小狗','Chick|小鸡','Fox|狐狸','Bee|蜜蜂','Cat|小猫',
 'Polar bear|白熊','Yak|牦牛','Penguin|企鹅','Snowman|雪宝','Lamb|绵羊','Wolf|雪狼',
 'Panda|熊猫','Badger|蜜獾','Raven|乌鸦','Bat|蝙蝠','Fawn|小鹿','Mouse|小鼠',
 'Rhino|犀牛','Tiger|老虎','Parrot|鹦鹉','Drake|青龙','Koala|考拉','Red panda|小熊猫'
];
const skills=[
 "Wild rush|护林奔袭",
 "Quill fan|万刺齐发",
 "Acorn volley|松果连珠",
 "Night breeze|夜枭拂风",
 "Clover|三叶草",
 "Ringtail spin|环尾回旋",
 "Jade shell|碧甲庇护",
 "Shark bite|鲨口撕咬",
 "Pearl shot|珍珠连弹",
 "Healing tide|鲸歌水域",
 "Foam bath|泡沫净化",
 "Pond vault|跃水重击",
 "Lion roar|狮子吼",
 "Paw sweep|飞扑横扫",
 "Twin chirps|雏鸣双响",
 "Fox fire|狐火",
 "Royal jelly|蜂王浆",
 "Cat pounce|猫扑",
 "Glacier stomp|冰原震击",
 "Horn sweep|巨角横扫",
 "Ice shards|冰棱扩散",
 "Snowfall|落雪冰封",
 "Warm wool|暖绒净化",
 "Pack hunt|孤狼追猎",
 "Moon guard|月华盾",
 "Fury claws|狂怒利爪",
 "Night feather|夜羽狙击",
 "Echolocation|回声波",
 "Starlight|星露",
 "Sneak attack|钻隙偷袭",
 "Horn strike|独角冲撞",
 "Triple claw|猛虎三连爪",
 "Quill rain|彩羽齐射",
 "Frost cyclone|霜龙卷",
 "Dew drops|桉叶晨露",
 "Bamboo screen|竹林掩护"
];
const types=['Guard|守护','Strike|强攻','Revive|回春','Rally|振奋','Storm|雷击','Freeze|冰冻'];
const effects=[
 'Grants every ally a shield.|全队获得护盾。','Slashes three weakened foes twice.|双斩三名虚弱敌人。',
 'Restores HP across the team.|为全队恢复生命。','Raises attack for the rest of battle.|全队本场攻击提高。',
 'Lightning jumps to five foes.|雷光弹射至五名敌人。','Freezes all foes for a moment.|短暂冻结敌方全队。'
];
const tints=['#2776ae','#bd4724','#ae4177','#7e46ac','#a57513','#4373ba'];
// Pairs cast once, no extra partner needed.
const links=[
 [0,6,0,'Oak guard|森林壁垒'],[17,15,1,'Twin slash|焰尾双斩'],
 [14,4,2,'Rebloom|春日复苏'],[13,1,3,'Star pack|星光集结'],
 [2,8,4,'Spark volley|松果惊雷'],[3,9,5,'Moon tide|月潮冰封'],
 [12,21,0,'Sun halo|暖阳之环'],[22,28,2,'Snow blossom|雪花绽放'],
 [16,10,2,'Honey dew|蜜糖雨'],[18,24,0,'Twin peaks|双峰守望'],
 [7,23,1,'Sea fang|海狼破浪'],[5,11,1,'Night leap|月下奇袭'],
 [26,32,4,'Wing bolts|雷羽齐飞'],[19,31,3,'Wild roar|山林长啸'],
 [25,30,3,'Drum line|战鼓齐鸣'],[20,29,4,'Polar flash|极地闪光'],
 [27,33,5,'Frost wing|霜翼'],[34,35,5,'Cold snap|竹林初雪']
];
const levels=['First picnic|新芽草坡','Brook raid|溪谷追兵','Veiled woods|迷雾森林','Echo towers|回声双塔','Lantern court|星灯庭院','Nine stars|九星之门','Endless trek|无尽远征'];
const goals=[1,2,3,4,5,1,Infinity];
const towers=3,court=4,gate=5,trail=6;
const flameWidth=2,flamePct=30,freezeSec=3;
const slotPrices=[3,3,4,5,6,8];
const minSlots=[3,3,4,6,6,9,3];
const startingGold=[3,6,10,13,15,slotPrices.reduce((a,n)=>a+n,0),4];
const basePay=7,bankStep=5,interestCap=3;
// Each hand lasts one round. Position-based bonuses use deployment tiles.
const plans=[
 ['Bulwark|盾墙','First two rows start with 22% HP as shield.|前两排开场获得生命上限 22% 的护盾。','#287599','M3 4L10 2L17 4V10Q15 16 10 18Q5 16 3 10Z M10 5V14'],
 ['Volley|齐射','Last two rows deal 18% more basic damage.|后两排的普通攻击伤害提高 18%。','#ac5130','M2 16L16 2M7 3Q16 3 17 12L6 14Z M12 2H17V7'],
 ['Duet|共鸣','Each duo shields both partners for 36 when they cast.|合体技释放时，两名搭档各得 36 点护盾。','#854597','M3 16Q8 3 13 7T15 14T8 9T3 4 M14 2V6M12 4H16'],
 ['Bloom|回春','At 5s all surviving allies recover 15% HP and cleanse control.|第 5 秒，存活队友解除控制并恢复 15% 生命。','#247358','M10 17V9M10 12Q10 4 18 4Q18 12 10 12M10 14Q2 14 2 7Q9 7 10 14'],
 ['Chill|寒霜','Each ally’s first nonlethal basic hit outside a seal slows for 2s.|每只宠物首次普攻命中存活且无结界的敌人，使其减速 2 秒。','#3262a8','M10 1V19M2 5L18 15M2 15L18 5M7 3L10 6L13 3M7 17L10 14L13 17'],
 ['Pursuit|追击','Basic attacks deal 30% more to enemies below 40% HP.|对生命低于 40% 的敌人，普攻伤害提高 30%。','#aa3c50','M12 1L4 11H9L7 19L17 7H11Z']
];
const draft=()=>shuffle([randomItem([0,1]),randomItem([2,3]),randomItem([4,5])]);
const affected=(plan,p)=>plan===0?row(p)<=7:plan===1?row(p)>=10:false;
const threats=[
 'Briar king · every 5s shields all foes|荆棘王 · 每 5 秒给敌方全体加盾',
 'Storm king · every 5s strikes your two rearmost pets|雷霆王 · 每 5 秒雷击我方最后方两只',
 'Frost king · every 5s freezes your front three for 1.5s|霜雪王 · 每 5 秒冰冻我方最前方三只 1.5 秒'
];
const chief=wins=>(wins+1)%3===0?Math.floor(wins/3)%3:-1;
function crown(line,wins){
 if(chief(wins)<0)return;
 const leader=line[0];
 leader.boss=true;leader.max=leader.hp=Math.round(leader.hp*1.55)
}
function affordable(capacity,gold,target){
 let slots=capacity,price=0;
 while(slots<target&&price+slotPrices[slots-3]<=gold){
  price+=slotPrices[slots-3];slots++
 }
 return {slots,price}
}
// A win reveals one more lamp. A loss changes the supporting cast, not the puzzle.
// Cell, required job, opposing duo for this wave.
const lamps=[[78,0,10],[123,2,4],[129,3,2],[99,0,5],[105,2,0]];
const lampAtk=6,lampShield=8;
function lanterns(team,wins){
 return lamps.slice(0,wins+1).map(([p,job])=>{
  const unit=team.find(u=>u.p===p);
  return {p,job,occupied:!!unit,on:hero[unit?.id]?.job===job}
 })
}
function payout(gold,training){
 const interest=training?0:Math.min(interestCap,Math.floor(gold/bankStep));
 const base=training?Math.max(0,Math.min(basePay,15-gold)):basePay;
 return {base,interest,total:base+interest}
}
const gearNames=['Acorn helm|橡果盔','Coral charm|珊瑚坠','Sun blade|日光刃','Snow cape|雪绒披风','Moon boots|月影靴','Bamboo bow|青竹弓'];
const gearInfo=['HP|生命','Shield|开场盾','ATK|攻击','Defense|减伤','Speed|攻速','Range|射程'];
const gearInc=[36,42,6,8,18,1];
// Job, faction, health, attack, reach, tenths per attack, skill, ATK multiplier, scope.
const rosterData=[
 [0,0,205,15,1,16,'rush',1.65,2],   // Bear
 [1,0,165,21,1,13,'spines',1.05,2],
 [2,0,118,15,5,10,'volley',.52,3],
 [3,0,136,16,4,16,'mist',2.4,1],
 [3,0,140,13,4,14,'heal',2.3,2],
 [0,0,188,16,1,14,'bash',1.7,9],
 [0,1,222,14,1,17,'shell',1.25,3],
 [1,1,180,22,1,15,'drain',1.65,0],
 [2,1,123,16,5,11,'scatter',.9,3],
 [3,1,162,16,4,19,'pool',1.28,4],
 [3,1,147,14,4,15,'mend',2.2,2],
 [0,1,195,18,1,15,'bound',1.15,14],
 [0,2,224,18,1,16,'roar',0,0],
 [1,2,171,21,1,12,'sweep',1.5,1],
 [2,2,108,13,5,9,'chirp',.7,2],
 [3,2,132,19,4,15,'siphon',1.82,1],
 [3,2,115,13,5,12,'heal',3.8,1],
 [1,2,135,15,1,9,'leap',1.8,0],
 [0,3,219,16,1,17,'chill',.86,2],
 [1,3,188,23,1,15,'sweep',1.18,2],
 [2,1,127,16,5,12,'frost',1.18,1],
 [2,3,133,20,4,18,'bind',.9,10],
 [3,3,148,14,4,15,'mend',3.8,1],
 [1,3,151,19,1,11,'leap',2.12,0],
 [0,0,211,16,1,16,'cover',2.35,1],
 [1,0,177,18,1,12,'drain',1.6,0],
 [2,3,114,17,6,12,'snipe',2.24,1],
 [2,3,120,15,4,11,'frost',.76,2],
 [3,0,152,13,5,16,'tide',1.65,3],
 [1,3,130,14,1,8,'leap',1.45,0],
 [0,2,232,18,1,18,'bash',2.35,13],
 [1,2,159,25,1,14,'rend',.76,3],
 [2,2,117,15,5,10,'scatter',.81,4],
 [2,1,138,22,4,19,'bind',1.34,8],
 [3,0,159,15,4,17,'brood',2.0,3],
 [0,0,195,17,1,14,'cover',1.1,3]
];
const hero=rosterData.map(([job,house,hp,atk,range,period,kind,mult,n],id)=>({
 id,job,house,hp,atk,range,period,kind,mult,n,link:links.findIndex(([a,b])=>a===id||b===id)
}));
// Original nine candidates keep the final puzzle unambiguous after redistribution.
const gateIds=[0,2,3,6,8,9,12,14,15];
// Base movement interval in tenths, gait and size on a 36-unit tile.
// Pace is independent of attack speed. A new star never changes the hit box.
const motion=[
 [7,'heavy',34],[5,'scurry',32],[4,'hop',29],[5,'fly',29],[4,'hop',27],[5,'trot',34],
 [8,'crawl',28],[4,'swim',35],[5,'swim',33],[6,'swim',35],[6,'slide',33],[5,'hop',29],
 [5,'prowl',32],[4,'trot',29],[5,'waddle',24],[4,'prowl',31],[4,'fly',24],[4,'prowl',28],
 [6,'heavy',35],[6,'heavy',34],[5,'waddle',27],[6,'slide',27],[5,'trot',29],[4,'prowl',31],
 [6,'heavy',33],[5,'scurry',32],[5,'fly',32],[4,'fly',32],[5,'trot',29],[4,'scurry',26],
 [6,'heavy',35],[4,'prowl',33],[4,'fly',29],[5,'swim',32],[6,'waddle',27],[5,'trot',34]
];
const gaitName={
 heavy:'Heavy stride|重步',scurry:'Scurry|疾走',hop:'Bound|跳跃',fly:'Flight|飞行',
 trot:'Trot|小跑',crawl:'Crawl|爬行',swim:'Swim|游动',slide:'Slide|滑行',
 prowl:'Prowl|潜行',waddle:'Waddle|摇摆步'
};
const rushTicks=30,poolRadius=2,poolEvery=10;
function stride(u,tick){
 const rush=u.rushUntil>tick,base=rush?2:motion[u.id][0];
 return (u.slow>tick?Math.max(8,base+3):base)+(rush?0:Math.floor(Math.random()*3))
}
function bodySize(id,star,boss=false){
 const base=motion[id][2],tall=silhouette[id].height;
 // Small species and low, broad animals have more space to grow.
 const room=25+(star-1)*.75-(motion[id][1]==='fly'?2:0);
 return Math.min(36,room/tall,base+(star-1)*(id===6?4:2)+(boss?3:0))
}

function spell(u){
 const {kind,mult,n}=hero[u.id];
 const power=Math.round(u.atk*mult*(u.job===3?u.cure:1));
 const radius=kind==='roar'?1+u.star:n;
 const duration=kind==='roar'?radius*10:n;
 return {kind,n,power,radius,duration,pulse:Math.round(power*.22)}
}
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
// Left, right, centre and split fronts. Each rank has its own tiles.
const lanes=[[2,4,1,3,5,2,0,4,6],[9,7,10,8,6,9,11,7,5],[5,7,3,6,4,8,2,5,9],[8,2,10,1,9,3,7,5,4]];
function arrange(line,enemy=false,layout){
 if(layout===4){
  for(const u of line)u.p=sq(11-col(u.p),row(u.p));
  return line
 }
 const files=lanes[layout]||randomItem(lanes.filter(xs=>xs[0]!==col(line[0].p)));
 const used=[0,0];
 for(const u of line){
  const back=+(hero[u.id].range>1),k=used[back]++,depth=3*back+Math.floor(k/3);
  u.p=sq(files[k],enemy?5-depth:6+depth)
 }
 return line
}
const lastDraw=[];
function deal(lv,count,reserve,previous=[]){
 const ids=[],pool=shuffle(all);
 const pick=fn=>ids.push(pool.find(id=>!ids.includes(id)&&fn(hero[id])));
 const pair=fn=>randomItem(links.filter(fn)).slice(0,2);
 if(lv===2){
  // One pair and a lead for the other. The player still clears the fog.
  const type=randomItem([0,1]);
  ids.push(...pair(v=>v[2]===type),randomItem(pair(v=>v[2]===1-type)))
 }else if(lv===towers){
  const job=randomItem([0,3]);
  for(let i=0;i<Math.min(4,count);i++)pick(h=>h.job===job&&h.house===0)
 }else{
  const jobs=v=>v.slice(0,2).map(i=>hero[i].job);
  ids.push(...pair(v=>{
   const [a,b]=jobs(v);
   return lv===court?a!==b&&[0,2,3].includes(a)&&[0,2,3].includes(b):[a,b].some(j=>j===0||j===2)
  }));
  for(const job of [0,2,3])if(ids.length<count&&!ids.some(id=>hero[id].job===job))pick(h=>h.job===job);
  if(lv===court)for(const job of [0,2])if(ids.length<count)pick(h=>h.job===job)
 }
 if(count-ids.length>=2)ids.push(...pair(([a,b])=>!ids.includes(a)&&!ids.includes(b)));
 while(ids.length<count)pick(()=>true);
 const prior=previous.length?previous.map(u=>u.id):lastDraw[lv]||[];
 if(prior.length===count&&ids.every(id=>prior.includes(id))){
  const i=lv===towers?0:count-1;
  ids[i]=pool.find(id=>!ids.includes(id)&&hero[id].job===hero[ids[i]].job)
 }
 lastDraw[lv]=ids;
 return arrange(ids.map(id=>piece(id,previous.find(u=>u.id===id)?.p??-1,reserve[id])))
}
function synergy(team){
 const house=houses.map(()=>0),job=jobs.map(()=>0),combo=[];
 const ids=new Set();
 for(const {id} of team){ids.add(id);house[hero[id].house]++;job[hero[id].job]++}
 for(let i=0;i<links.length;i++){
  const [a,b,type]=links[i];
  if(ids.has(a)&&ids.has(b))combo.push({i,type})
 }
 return {house,job,combo}
}
// A pair of orthogonal Latin squares. The seal looks at cells, never at a prewritten answer.
function seal(team){
 const a=pads.map(p=>team.find(u=>u.p===p)?.id);
 const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]];
 const check=(key,vals)=>lines.filter(line=>vals.every(k=>line.some(i=>hero[a[i]]?.[key]===k))).length;
 const filled=a.filter(id=>gateIds.includes(id)).length,hs=check('house',[0,1,2]),js=check('job',[0,2,3]);
 const hints=Number(a[0]===0)+Number(a[1]===8)+Number(hero[a[3]]?.house===1);
 return {filled,hs,js,hints,valid:filled===9&&new Set(a).size===9&&hs===6&&js===6&&hints===3}
}
// Lock onto the last winning deployment. Moving pets and retrying never retarget the towers.
function echoZone(team,wins,saved){
 if(wins<1||wins>=goals[towers])return null;
 // Old saves have no imprint. In that case use the saved board once.
 function busiest(fixed,first,last,test){
  if(Number.isInteger(fixed)&&fixed>=first&&fixed<=last)return fixed;
  let best=first,high=-1;
  for(let i=first;i<=last;i++){
   const count=team.filter(u=>test(u.p,i)).length;
   if(count>high){best=i;high=count}
  }
  return best
 }
 const x=wins===2?-1:busiest(saved?.x,0,12-flameWidth,(p,i)=>col(p)>=i&&col(p)<i+flameWidth);
 const y=wins===1?-1:busiest(saved?.y,6,11,(p,i)=>row(p)===i);
 return {x,y}
}
function inEcho(p,z){
 if(!z||p<72)return 0;
 return (z.x>=0&&col(p)>=z.x&&col(p)<z.x+flameWidth?1:0)|(row(p)===z.y?2:0)
}
function conditions(team,level,practice=false,wins=0){
 const {combo,house,job}=synergy(team);
 const types=new Set(combo.map(v=>v.type));
 const lights=level===court&&!practice?lanterns(team,wins):[];
 const count=lights.filter(l=>l.on).length;
 const ok=practice || level===trail || level<2 || (level===2?types.has(0)&&types.has(1):level===towers?Math.max(...house)>=4&&Math.max(...job)>=6:level===court?count===lights.length:seal(team).valid);
 return {ok,types,house,job,combo,lights,count}
}
function shopRoll(team,first=false,keep=[],reserve=[],limit=9){
 const ok=id=>!keep.includes(id)&&(reserve[id]||1)<6;
 const owned=team.map(v=>v.id);
 const buddies=owned.map(i=>links[hero[i].link]).map(([a,b])=>owned.includes(a)?b:a).filter(id=>!owned.includes(id));
 const pool=[...new Set([...shuffle(owned.filter(ok)).slice(0,team.length>=limit?4:2),
   ...(team.length<9?shuffle(buddies.filter(ok)).slice(0,1):[]),
   ...shuffle((team.length<9?all:owned).filter(ok)),...shuffle(owned.filter(x=>!keep.includes(x)))])];
 const options=shuffle(pool.slice(0,4));
 return Array.from({length:4},(_,i)=>keep[i]??options.shift())
}
function rivals(level,round,n=0,prev=[],wins=0){
 const wave=!n&&level===court;
 const size=n||(level===trail?Math.min(9,3+Math.floor(wins*.85)):Math.min(9,[2,4,5,6,6,9][level]+wins));
 const pairs=Math.min(Math.floor(size/2),n?Math.floor(size/3):[0,1,2,3,3,3,4][level]);
 const rival=wave?links[lamps[wins][2]]:null;
 const last=prev.map(v=>v.id).sort().join();
 let ids;
 do{
  const pool=rival?[rival,...shuffle(links.filter(v=>v!==rival))]:shuffle(links);
  const preset=pool.slice(0,pairs).flatMap(v=>v.slice(0,2));
  ids=[...new Set([...preset,...shuffle(all)])].slice(0,size)
 }while(last===ids.slice().sort().join());
 const front=shuffle([49,51,53,55,57,59,40,43,46]),back=shuffle([13,15,17,19,21,23,27,30,33]);
 if(!n&&level===trail){
  const total=Math.max(0,Math.floor((wins-2)*1.9));
  return ids.map((id,i)=>piece(id,(hero[id].range>1?back:front).pop(),Math.min(6,1+Math.floor((total+size-1-i)/size))))
 }
 const trained=wave?wins+1:Math.min(3,level-1);
 const progress=level===gate?round:wins+1;
 return ids.map((id,i)=>piece(id,(hero[id].range>1?back:front).pop(),n?1:1+Number(i<trained)+Number(level>=3&&i<progress)))
}

function stats(u,sy,gear=[],scale=1){
 const h=hero[u.id],{job,house}=h;
 const star=stars(u.copies),growth=1+.067*(u.copies-1)+.105*(star-1);
 const bonus=k=>gear[k]?.owner===u.id?gearInc[k]*gear[k].rank:0;
 const camp=k=>house===k&&sy.house[k]>=3?rates[k]/100:0;
 const work=k=>job===k?byJob(sy.job[job],job)/100:0;
 const hp=Math.round((h.hp*growth+bonus(0))*scale*(1+camp(0)+work(0)));
 const atk=Math.round((h.atk*growth+bonus(2))*scale*(1+camp(2)+work(1)));
 const period=Math.max(5,Math.round(h.period/(1+camp(3)+work(2)+bonus(4)/100)));
 return {...u,job,house,star,hp,max:hp,atk,period,range:h.range+bonus(5),
  shield:Math.round(hp*camp(1))+bonus(1),armor:bonus(3)/100,cure:1+work(3)}
}
function rivalPower(lv,round,training,wins=0){
 if(training)return 1;
 if(lv===trail)return .87+Math.min(wins,9)*.03+Math.max(0,wins-9)*.054;
 if(lv===gate)return 1.53+.04*(round-1);
 if(lv===court&&round===1&&wins===0)return .91;
 if(lv===court)return .98+.055*wins;
 return [.69,.93,1.08,1][lv]+.02*wins
}
function startBattle(team,enemy,lv,round,gear=[],training=false,wins=0,zone=null,plan=-1,risk=1){
 const rule=conditions(team,lv,training,wins);
 if(lv===towers&&!training&&wins&&zone)rule.zone=zone;
 const rivalScale=rivalPower(lv,round,training,wins)*risk;
 const sides=[team,enemy].map((line,s)=>{
  const sy=synergy(line);
  const units=line.map(u=>({...stats(u,sy,s?[]:gear,s?rivalScale:1),side:s,from:u.p,walkAt:-6,nextMove:Math.floor(Math.random()*4)+1,
    attackAt:5+Math.floor(Math.random()*6),hits:0,stun:0,slow:0,tally:{damage:0,taken:0,healing:0,cc:0}}));
  return {units,sy,max:units.reduce((a,u)=>a+u.max,0)}
 });
 if(lv===trail&&!training&&wins>=3){
  const fox=sides[0].units.find(u=>u.id===15);if(fox)fox.starlit=true
 }
 const casts=[];
 for(const s of [0,1]){
  const list=sides[s].sy.combo.slice();
  if(!s&&lv===2)list.sort((a,b)=>Number(a.type>1)-Number(b.type>1));
  list.forEach((c,i)=>casts.push({...c,s,at:8+7*s+14*i}))
 }
 const sealOn=!training&&lv>=2&&lv!==court&&lv!==trail;
 const boss=!training&&lv===trail?chief(wins):-1;
 if(boss>=0){
  crown(sides[1].units,wins);
  sides[1].max=sides[1].units.reduce((total,v)=>total+v.hp,0)
 }
 for(const u of sides[0].units)u.boost=affected(plan,u.p);

 return {lv,sides,training,all:sides.flatMap(x=>x.units),casts:casts.sort((a,b)=>a.at-b.at),nextCast:0,tick:0,events:[],result:null,
  ward:sealOn,rule,plan,boss,lit:new Set(),pools:[],effects:[],notes:[]}
}
const living=(b,s)=>b.sides[s].units.filter(v=>v.hp>0);
// A shared cast splits its effective output. Alternate the odd point (or tick)
// so the totals are exact even for repeated heals and multi-target freezes.
function credit(src,key,n){
 if(!src.a){src[key]+=n;return}
 const first=Math.floor((n+src.odd)/2);
 src.odd=(n+src.odd)%2;
 src.a[key]+=first;src.d[key]+=n-first
}
function stepBattle(b){
 if(b.result!=null)return;
 const tick=++b.tick;
 // Credit the elapsed 0.1s before this tick's actions. Only one effect per
 // target counts. Hard control takes priority while a slow keeps ticking.
 for(const v of b.all){
  if(!v.hp)continue;
  const hard=v.hard?.[0],soft=v.soft?.[0],active=hard||soft;
  if(active)credit(active.src,'cc',1);
  if(hard?.end===tick)v.hard.shift();
  if(soft?.end===tick)v.soft.shift()
 }
 b.events=[];
 const add=(kind,data)=>{b.events.push({kind,tick,...data})};
 const effect=(kind,p,to,n=0,side=0,u,v)=>{if(b.effects.length<100)b.effects.push({kind,p,to,n,side,tick,u,v})};
 b.effects=b.effects.filter(e=>tick-e.tick<8);
 function heal(u,n,src){
  const gain=Math.min(u.max-u.hp,Math.round(n));
  if(gain>0&&u.hp>0){u.hp+=gain;credit(src,'healing',gain);effect('heal',u.p,u.p,gain,u.side)}
 }
 function hurt(u,v,n,kind,crit=false,src=u.tally){
  if(!v||v.hp<=0)return;
  if(v.side&&b.ward){effect('barrier',u.p,v.p,0,u.side);return}
  const loss=Math.max(1,Math.round(n*(1-v.armor))),block=Math.min(loss,v.shield);
  v.shield-=block;const dealt=Math.min(v.hp,loss-block);
  v.hp-=dealt;v.hitAt=tick;v.hitFrom=u.p;
  credit(src,'damage',dealt+block);v.tally.taken+=dealt+block;
  effect(kind,u.p,v.p,crit?-dealt:dealt,u.side,u,v);
  if(!v.hp){v.out=tick;effect('out',v.p,v.p,0,v.side)}
 }
 function openGate(){
  b.ward=false;add('open',{lv:b.lv});
  for(const u of living(b,0)){
   const final=b.lv===gate;
   if(!u.caught)u.atk=Math.ceil(u.atk*(final?2.65:1.19));
   u.shield+=Math.floor(u.max*(final?1.8:.3));effect('shield',u.p,u.p,0,0)
  }
 }
 if(tick===2&&b.ward&&b.lv!==2&&b.rule.ok)openGate();
 if(tick===2&&b.rule.count){
  const n=b.rule.count;
  add('light',{n});
  for(const u of living(b,0)){
   u.atk=Math.round(u.atk*(100+n*lampAtk)/100);
   protect(u,u,Math.round(u.max*n*lampShield/100))
  }
 }
 const weak=(a,z)=>a.hp/a.max-z.hp/z.max;
 // Casts share the combat clock. A disabled pair waits until both can act.
 function control(v,len,src,kind='stun'){
  if(!v.hp||v.side&&b.ward)return;
  const soft=kind==='slow',key=soft?'slow':'stun',end=tick+len;
  if(end>v[key]){
   // An extension earns only the extra time. Cleanse drops all pending time.
   v[key]=end;
   if(!soft)v.control=kind;
   (v[soft?'soft':'hard']??=[]).push({src,end})
  }
  if(kind==='ice')effect('frost',v.p,v.p,0,1-v.side)
 }
 function protect(u,v,n){
  v.shield+=n;effect('shield',u.p,v.p,0,u.side)
 }
 if(tick===1&&b.rule.zone){
  // Resolve once, before movement. Tower damage/CC belongs to no rival pet.
  const tower={cc:0};
  let n=0;
  for(const v of living(b,0)){
   const hit=inEcho(v.p,b.rule.zone);
   if(!hit)continue;
   n++;v.caught=true;
   if(hit&1){
    const loss=Math.round(v.max*flamePct/100);
    v.hp-=loss;v.tally.taken+=loss;v.hitAt=tick;v.hitFrom=v.p-12;
    effect('hit',v.hitFrom,v.p,loss,1,null,v)
   }
   if(hit&2)control(v,freezeSec*10,tower,'ice')
  }
  b.rule.caught=n;add('tower',{n})
 }
 if(tick===1&&b.plan===0){
  for(const u of living(b,0))if(u.boost)protect(u,u,Math.round(u.max*.22))
 }
 if(b.boss>=0&&tick%50===0){
  const king=b.sides[1].units[0];
  if(king.hp&&king.stun<=tick){
   add('boss',{id:king.id});
   const us=living(b,0).sort((a,d)=>a.p-d.p);
   if(!b.boss)for(const u of living(b,1))protect(king,u,Math.round(u.max*.1));
   if(b.boss===1)for(const u of us.slice(-2))hurt(king,u,king.atk*1.65,'bolt',true);
   if(b.boss===2)for(const u of us.slice(0,3))control(u,15,king.tally,'ice')
  }
 }
 if(tick===50&&b.plan===3){
  add('bloom',{});
  for(const u of living(b,0)){
   u.stun=u.slow=0;u.hard=u.soft=null;
   heal(u,u.max*.15,u.tally);effect('petals',u.p,u.p,0,0)
  }
 }
 for(const c of b.casts){
  if(c.done||tick<c.at||tick<b.nextCast)continue;
  const {s,i,type}=c;
  const us=living(b,s),foes=living(b,1-s).sort(weak);
  const [a,d]=links[i].slice(0,2).map(id=>us.find(u=>u.id===id));
  if(!a||!d||!foes.length){c.done=true;continue}
  if(a.stun>tick||d.stun>tick)continue;
  c.done=true;b.nextCast=tick+7;
  add('cast',{s,i,type,a:a.p,d:d.p});
  if(!s&&b.plan===2){protect(a,a,36);protect(d,d,36)}
  if(s===0&&b.lv===2&&b.ward){
   b.lit.add(type);
   if(b.lit.has(0)&&b.lit.has(1))openGate()
  }
  const strength=(a.atk+d.atk)/35,pair={a:a.tally,d:d.tally,odd:0};
  if(type===0)for(const v of us)protect(a,v,Math.round(34*strength));
  if(type===1)for(const v of foes.slice(0,3)){
   hurt(a,v,24*strength,'slash',true,pair);hurt(d,v,24*strength,'slash',true,pair)
  }
  if(type===2)for(const v of us){
   const rate=strength*Math.max(a.cure,d.cure);
   heal(v,48*rate,pair);v.regen=4;v.regenHP=Math.round(10*rate);v.regenBy=pair;effect('petals',a.p,v.p,0,s)
  }
  if(type===3)for(const v of us){v.atk+=Math.ceil(4*strength);effect('star',d.p,v.p,0,s)}
  if(type===4)for(const v of foes.slice(0,5))hurt(d,v,31*strength,'bolt',true,pair);
  if(type===5)for(const v of foes)control(v,12,pair,'ice')
 }
 // The water stays on the cast tile. Re-evaluate occupants on each pulse,
 // crediting actual recovery to the whale even if it has since gone down.
 for(let i=b.pools.length-1;i>=0;i--){
  const pool=b.pools[i],age=tick-pool.tick;
  if(age%poolEvery===0){
   const hit=living(b,pool.side).filter(z=>dist(z.p,pool.p)<=poolRadius).sort(weak);
   for(const z of hit.slice(0,pool.limit))heal(z,pool.heal,pool.src)
  }
  if(age>=poolEvery*2)b.pools.splice(i,1)
 }

 const taken=new Set(b.all.filter(v=>v.hp>0).map(v=>v.p));
 function move(u,to){
  taken.delete(u.p);u.from=u.p;u.p=to;taken.add(to);u.walkAt=tick;
  u.travel=u.rushUntil>tick?2:Math.min(5,motion[u.id][0]*.78)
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
  if(u.bud?.at===tick){heal(u,u.bud.heal,u.bud.src);u.bud=null}
  if(u.regen&&tick%9===0){heal(u,u.regenHP,u.regenBy);u.regen--}
  if(u.stun>tick)continue;
  const enemies=living(b,1-u.side);if(!enemies.length)break;
  const byDistance=(a,z)=>dist(a.p,u.p)-dist(z.p,u.p);
  let v=shuffle(enemies).sort(byDistance)[0];
  const slow=u.slow>tick,rush=u.rushUntil>tick;
  if(tick>=u.nextMove){
   const options=neighbors(u.p);
   const far=dist(v.p,u.p)>u.range;
   const retreat=hero[u.id].range>1&&dist(v.p,u.p)<3;
   if(options.length&&(far||retreat||rush||Math.random()<(u.range>1?.42:.25))){
    const aim=u.range>1?Math.max(2,u.range-1):1;
    const risk=p=>Math.abs(dist(p,v.p)-aim)+(far?Math.random()*1.28:Math.random()*.8);
    const dest=options.map(p=>[p,risk(p)]).sort((a,z)=>a[1]-z[1])[0][0];
    if(far||dist(dest,v.p)<=u.range)move(u,dest)
   }
   u.nextMove=tick+stride(u,tick)
  }
  const turn=col(v.p)-col(u.p);
  if(turn&&(tick>=u.attackAt||u.walkAt===tick||u.face==null))u.face=Math.sign(turn);

  if(tick<u.attackAt||dist(v.p,u.p)>u.range)continue;
  u.attackAt=tick+Math.round(u.period*(slow?1.55:1));
  u.hits++;u.fired=tick;
  const skill=u.hits%3===0;
  if(skill){
   const {kind,n,power,radius,duration,pulse}=spell(u);
   const same=living(b,u.side).sort(weak);
   const event={id:u.id,s:u.side,p:u.p};
   const near=(p,r)=>enemies.filter(z=>dist(p,z.p)<=r);
   const strike=(z,fx='slash')=>hurt(u,z,power,fx,true);
   switch(kind){
    case 'rush':
     for(const z of [u,...same.filter(z=>z!==u).slice(0,n-1)])protect(u,z,power);
     u.rushUntil=tick+rushTicks;u.travel=2;u.nextMove=Math.min(u.nextMove,tick+2);break;
    case 'shell':{
     const close=same.filter(z=>z!==u).sort(byDistance);
     for(const z of [u,...close.slice(0,n-1)])protect(u,z,power);
     break
    }
    case 'pool':{
     for(const z of same.slice(0,n))heal(z,power-2*pulse,u.tally);
     b.pools.push({side:u.side,p:same[0].p,tick,heal:pulse,limit:n,src:u.tally});
     break
    }
    case 'spines':
     for(const z of near(u.p,radius))strike(z,'quill');
     break;
    case 'rend':
     for(let j=0;j<n&&v.hp;j++)strike(v,'claw');
     break;
    case 'bound':{
     // A frog can vault the last square and land beside its victim.
     const spots=neighbors(v.p).filter(p=>dist(p,u.p)<=2);
     if(spots.length&&(!b.ward||u.side))move(u,randomItem(spots));
     strike(v,'splash');control(v,duration,u.tally);break
    }
    case 'chirp':{
     const other=enemies.filter(z=>z!==v&&dist(z.p,u.p)<=u.range).sort(weak)[0];
     strike(v,'arrow');strike(other||v,'arrow');break
    }
    case 'brood':
     for(const z of same.slice(0,n)){
      const follow=Math.round(power*.35);
      heal(z,power-follow,u.tally);z.bud={at:tick+10,heal:follow,src:u.tally}
     }
     break;


    case 'roar':{
     const targets=near(u.p,radius);
     for(const z of targets)control(z,duration,u.tally);
     if(!b.ward||u.side){
      event.count=targets.length;event.seconds=duration/10
     }
     break
    }
    case 'cover':{
     const allies=n===1?same.slice(0,1):[u,...same.filter(z=>z!==u).slice(0,n-1)];
     for(const z of allies)protect(u,z,power);
     break
    }
    case 'bash':{
     strike(v);control(v,duration,u.tally);
     if(u.id===30&&v.hp&&(!b.ward||u.side)){
      const x=col(v.p)+Math.sign(col(v.p)-col(u.p)),y=row(v.p)+Math.sign(row(v.p)-row(u.p));
      if(x>=0&&x<12&&y>=0&&y<12&&!taken.has(sq(x,y))){move(v,sq(x,y));v.travel=2}
     }
     break
    }
    case 'sweep':for(const z of near(u.p,radius))strike(z);break;
    case 'drain':{
     const bite=u.id===7&&v.hp<v.max*.4,furious=u.id===25&&u.hp<u.max*.5;
     hurt(u,v,bite?Math.round(power*1.25):power,'slash',true);
     heal(u,furious?Math.round(power*1.25):power,u.tally);break
    }
    case 'leap':{
     const prey=enemies.slice().sort(weak);
     if(u.id===23){
      const pack=z=>enemies.filter(q=>dist(q.p,z.p)<=1).length;
      prey.sort((a,d)=>pack(a)-pack(d))
     }
     if(u.id===29)prey.sort((a,d)=>byDistance(d,a));
     const low=prey[0],free=neighbors(low.p);
     if(free.length){move(u,randomItem(free));v=low}
     if(free.length)u.travel=3;
     strike(v,'star');break
    }
    case 'volley':for(let j=0;j<n;j++)strike(v,'arrow');break;
    case 'scatter':
     for(const z of enemies.filter(z=>dist(z.p,u.p)<=u.range).sort(weak).slice(0,n))strike(z,'arrow');
     break;
    case 'snipe':{
     v=enemies.filter(z=>dist(z.p,u.p)<=u.range).sort(weak)[0]||v;
     strike(v,'arrow');break
    }
    case 'chill':case 'frost':case 'bind':{
     // Snowfall hits the current target. The drake chooses the densest cluster in reach.
     if(u.id===33){
      const crowd=z=>near(z.p,1).length;
      v=enemies.filter(z=>dist(z.p,u.p)<=u.range).sort((a,d)=>crowd(d)-crowd(a)||byDistance(a,d))[0]||v
     }
     const center=kind==='chill'?u.p:v.p;
     for(const z of near(center,kind==='bind'?1:radius)){
      strike(z,'orb');
      if(kind==='bind')control(z,duration,u.tally,'ice');
      else control(z,20,u.tally,'slow')
     }
     break
    }
    case 'mist':control(v,20,u.tally,'slow');heal(same[0],power,u.tally);break;
    case 'siphon':
     hurt(u,v,Math.round(u.atk*.85),'orb',true);heal(same[0],power,u.tally);
     if(u.starlit&&same[1]){heal(same[1],Math.round(power/2),u.tally);effect('leaf',u.p,same[1].p,0,u.side)}
     break;
    case 'heal':case 'mend':case 'tide':
     for(const z of same.slice(0,n)){
      if(kind==='mend'){z.stun=0;z.slow=0;z.hard=z.soft=null}
      heal(z,power,u.tally);effect('leaf',u.p,z.p,0,u.side)
     }
     break
   }
   // One short-lived cue per caster. The impact follows the actual target.
   u.castAt=tick;u.castFrom=event.p;
   const support=['heal','mend','tide','mist','pool','brood'].includes(kind);
   const mark=support?same[0]:kind==='cover'&&n===1?same[0]:['rush','shell','cover'].includes(kind)?u:v;
   u.castTo=mark.p;u.castSide=mark.side;u.castId=mark.id;
   add('skill',event)
  }
  const facing=col(v.p)-col(u.p);
  if(facing)u.face=Math.sign(facing);
  u.target=v.p;u.foeId=v.id;
  const boost=u.side?1:b.plan===1&&u.boost?1.18:b.plan===5&&v.hp<v.max*.4?1.3:1;
  hurt(u,v,u.atk*boost,hero[u.id].range>1?'arrow':'hit');
  if(!u.side&&b.plan===4&&!u.frosted&&!b.ward&&v.hp){
   u.frosted=true;control(v,20,u.tally,'slow');effect('frost',v.p,v.p,0,0)
  }
 }
 const live=[living(b,0),living(b,1)];
 if(!live[1].length)b.result=0;
 else if(!live[0].length||tick>=550)b.result=1;
 // A closed gate never falls to equipment or a timeout.
 if(b.ward&&!b.rule.ok&&tick>=145)b.result=1;
 if(tick>=320&&tick%10===0)for(const u of b.all)u.atk+=4;
 for(const e of b.events)if(e.kind!=='skill'||b.notes.length===0)b.notes.push(e)
}

// One 6 x 6 atlas, decoded only on the first visit to the meadow. Palette
// entries 0..254 are RGB, 255 skips a run of transparent pixels. No network
// request, asynchronous image loading or new save-file fields are required.
const cellSize=48,strip=cellSize*6;
const sheetX=id=>id%6*cellSize,sheetY=id=>Math.floor(id/6)*cellSize;
let sheet,land,tiles,vista;
const silhouette=[];
function artwork(){
 if(sheet)return;
 const paper=(w,h)=>{
  const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')
 };
 let c=paper(strip,strip),seed=573;
 const box=(x,y,w,h,color)=>{c.fillStyle='#'+color;c.fillRect(Math.round(x),Math.round(y),w,h)};
 const dot=(x,y,color)=>box(x,y,1,1,color);
 const raw=atob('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');
 const pixels=c.createImageData(strip,strip),out=pixels.data;
 for(let i=765,k=0;i<raw.length;){
  const j=raw.charCodeAt(i++);
  if(j===255){k+=raw.charCodeAt(i++)*4;continue}
  out[k++]=raw.charCodeAt(3*j);out[k++]=raw.charCodeAt(3*j+1);
  out[k++]=raw.charCodeAt(3*j+2);out[k++]=255
 }
 c.putImageData(pixels,0,0);
 sheet=c.canvas;
 tiles=all.map(id=>{
  const x=sheetX(id),y=sheetY(id),tile=paper(cellSize,cellSize);
  tile.drawImage(sheet,x,y,cellSize,cellSize,0,0,cellSize,cellSize);
  let top=cellSize,bottom=0;
  for(let j=0;j<cellSize;j++)for(let k=0;k<cellSize;k++){
   if(out[4*((y+j)*strip+x+k)+3]){top=Math.min(top,j);bottom=j+1;break}
  }
  silhouette[id]={height:(bottom-top)/cellSize,foot:bottom/cellSize-.5};
  return tile.canvas.toDataURL()
 });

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
 vista=c.canvas;c=paper(448,490);c.imageSmoothingEnabled=false;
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
 land=c.canvas
}

// Only one tinted field is kept alongside the base turf.
let scene,sceneIndex=-1;
function terrainImage(index,battle){
 if(!index&&!battle)return land;
 const key=index+(battle?levels.length:0);
 if(sceneIndex===key)return scene;
 if(!scene){scene=document.createElement('canvas');scene.width=448;scene.height=490}
 const c=scene.getContext('2d');
 c.drawImage(land,0,0);
 const [tone,light,dark,flower]=[
  ['#164a4211','#edffd80c','#1c4c5015','#fffbc5'],['#1480ae29','#4ad8d349','#0599bf53','#cef9ff'],['#7055a848','#ada5dc68','#4a77ac58','#ffdbec'],
  ['#ff8a2745','#ffcc5494','#ee9a388c','#fff0a6'],['#44236189','#af75adc5','#805195c9','#ffe9a9'],
  ['#2a28508c','#346394db','#293f79da','#ffefad']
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
  if(index===gate){rect(x+9,y+9,1,1,'#ffeb95ac');rect(x-10,y-12,1,1,'#b6f0ff8c')}
 }
 for(let j=0;j<12;j++){rect(9+j*36,263,34,2,'#fffad8ad');rect(25+j*36,262,3,4,flower)}
 if(index===court&&!battle){
  // Lantern strings in the skyline are painted once, outside the playable cells.
  for(const x of [0,288]){
   for(let i=0;i<160;i++)rect(x+i,Math.floor(14*Math.sin(Math.PI*i/160)),1,2,'#562e46');
   for(let i=20;i<160;i+=30){
    const a=x+i,y=Math.floor(14*Math.sin(Math.PI*i/160))+9;
    glow(c,4,a,y,17);
    rect(a-1,y-8,2,17,'#ffd04f');rect(a-6,y-4,12,9,'#a53435');
    rect(a-5,y-5,10,11,'#fd6939');rect(a-3,y-5,6,11,'#ffc448');
    rect(a-1,y-5,2,10,'#fffbad');
    for(const d of [-6,6])rect(a-4,y+d,8,2,'#7a3b34')
   }
  }
 }
 for(let x of [5,442]){
  for(let y of [55,161,264,370,477]){
   rect(x-4,y-7,9,14,'#764530');rect(x-3,y-6,7,10,'#ed9b36');rect(x-2,y-4,5,7,flower);
   rect(x-5,y-7,11,2,'#502e25');rect(x-2,y-10,5,3,'#ffe8a7')
  }
 }
 if(battle){
  // Bake the theatre lighting into the same cached field as the grass.
  const shade=c.createRadialGradient(208,236,30,224,264,301);
  shade.addColorStop(0,['#10584b46','#00698155','#58398144','#a7422144','#98395633','#22375f25'][index]);
  shade.addColorStop(.63,['#0443438f','#103e6199','#35276a88','#722a1e77','#5d163a88','#12194568'][index]);
  shade.addColorStop(1,'#081831ec');
  rect(0,40,448,450,shade);
  c.save();c.translate(224,264);
  const rim=(r,ink,w)=>{c.beginPath();c.arc(0,0,r,0,6.284);c.strokeStyle=ink;c.lineWidth=w;c.stroke()};
  rim(89,'#fff1ab55',1);rim(94,'#feefad5c',1);rim(64,'#ffedab36',1);
  for(let i=0;i<24;i++){
   c.rotate(Math.PI/12);
   if(i%3===0){
    c.beginPath();c.moveTo(0,16);c.lineTo(8,42);c.lineTo(0,82);c.lineTo(-8,42);c.closePath();
    c.fillStyle='#fff6bd1f';c.fill();c.strokeStyle='#fff2b62f';c.stroke()
   }
   rect(-1,-96,2,i%3===0?10:4,'#fff3bc99')
  }
  c.restore();
  for(const x of [6,442])for(const y of [55,161,264,370,477]){
   const light=c.createRadialGradient(x,y,1,x,y,44);
   light.addColorStop(0,'#fffbb3');light.addColorStop(.16,'#ffbf54a3');light.addColorStop(1,'#ff9d2800');
   rect(x-44,y-44,88,88,light);rect(x-2,y-5,4,10,'#fffcdc')
  }
 }
 sceneIndex=key;
 return scene
}

// Tiny reusable light sprites. Each hero also has a distinct motion or silhouette.
const hues=['#f8ffff','#58ceff','#ff502d','#66f9a2','#ffce46','#bc91ff','#ff929e','#39eff6'];
const aura=[4,4,4,0,3,6,7,7,1,1,7,3,0,4,4,2,4,6,1,4,1,1,6,5,5,5,5,5,6,4,4,2,3,7,3,3];
let lights;
function glow(c,i,x,y,r){
 if(!lights){
  lights=document.createElement('canvas');lights.width=64*hues.length;lights.height=64;
  const g=lights.getContext('2d');
  hues.forEach((ink,k)=>{
   const x=k*64+32,d=g.createRadialGradient(x,32,1,x,32,32);
   d.addColorStop(0,'#fffff8ed');d.addColorStop(.24,ink+'c0');d.addColorStop(.65,ink+'45');d.addColorStop(1,ink+'00');
   g.fillStyle=d;g.fillRect(x-32,0,64,64)
  })
 }
 c.drawImage(lights,i*64,0,64,64,x-r,y-r,r*2,r*2)
}

// Reuse the common orchard canvas. Only the moving actors and effects are drawn live.
const cx=p=>26+36*col(p),cy=p=>66+36*row(p);
function drawAnimal(c,id,size,star){
  c.drawImage(sheet,sheetX(id),sheetY(id),cellSize,cellSize,-size/2,-size/2,size,size);
  if(id===6&&star===3){
   // Sun seal on the largest scute. Mirror with the turtle.
   c.scale(size/48,size/48);c.translate(-7.5,-4);
   c.lineWidth=1.3;c.strokeStyle='#623707';c.fillStyle='#ffd444';
   c.beginPath();c.moveTo(0,-7);c.lineTo(5,0);c.lineTo(0,6);c.lineTo(-5,0);c.closePath();c.fill();c.stroke();
   c.fillStyle='#fff7ad';c.fillRect(-1,-4,2,2);c.fillStyle='#217456';c.fillRect(-1.5,-1.5,3,3)
  }
}
function paint(c,{units,b,focus,aim,final,lights=[],zone,frame=0,cut=null,progress=0,lit=false,tr,reduced,index=0,camera,watch}){
 const battle=!!b&&!lit;
 if(battle){
  const z=2*camera.z;
  c.setTransform(z,0,0,z,-camera.x*z,-camera.y*z)
 }else c.setTransform(2,0,0,2,0,0);
 c.imageSmoothingEnabled=false;c.drawImage(terrainImage(index,battle),0,0);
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
 function pet(id,x,y,size,angle=0,face=1,star=1){
  c.save();c.translate(Math.round(x*2)/2,Math.round(y*2)/2);c.rotate(angle);
  c.scale(face,1);c.imageSmoothingEnabled=true;
  drawAnimal(c,id,size,star);
  c.restore()
 }

 function cell(p,fill,outline,w=2){
  box(cx(p)-17,cy(p)-17,34,34,fill);
  c.lineWidth=w;c.strokeStyle=outline;c.strokeRect(cx(p)-16,cy(p)-16,32,32)
 }
 if(lights.length&&!b){
  for(const {p,job,on,occupied} of lights){
   const x=cx(p),y=cy(p);
   glow(c,4,x,y,34);
   cell(p,on?'#16885c':occupied?'#c05a48':'#7a3c44',on?'#ceffa0':'#ffdf71',2.5);
   if(!occupied){
    box(x-5,y-12,10,9,'#ef8534');box(x-3,y-12,6,9,'#ffe481');
    box(x-4,y-14,8,2,'#fff2b4');box(x-3,y-3,6,1,'#fff4aa');
    text(tr(jobs[job]),x,y+7,11,'#fffae3','#603126',29)
   }
   star(x-14,y-13,3);star(x+14,y+13,3)
  }
 }else if(final&&!b){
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
 const tick=b?b.tick+frame:0;
 // Preview only on our half. Fade the same tiles under the opening volley.
 const mark=battle?(tick<8&&b.rule.zone):zone;
 if(mark){
  c.save();
  if(battle&&!reduced)c.globalAlpha=Math.min(1,(8-tick)/5);
  const fills=['','#d43b19b8','#1471c5c7','#8c3caddb'],edges=['','#ffbe5c','#a2ecff','#ffd4fa'];
  for(let p=72;p<144;p++){
   const hit=inEcho(p,mark);
   if(!hit)continue;
   const x=cx(p),y=cy(p);
   cell(p,fills[hit],edges[hit]);
   if(hit&1){
    const a=x-(hit===3?7:0);
    box(a-7,y-2,14,7,'#ff811d');box(a-5,y-6,3,11,'#ffab26');
    box(a,y-10,3,11,'#ffbd32');box(a+2,y-6,3,9,'#ffcc3f');
    box(a-5,y+1,10,6,'#ffd15b');box(a-3,y+2,6,5,'#fff9cd');box(a-1,y-3,3,6,'#fff9cd')
   }
   if(hit&2){
    const a=x+(hit===3?7:0);
    line(a,y-9,a,y+9,'#e9ffff');line(a-7,y+4,a+7,y-4,'#e9ffff');line(a-7,y-4,a+7,y+4,'#e9ffff');
    box(a-2,y-2,4,4,'white')
   }
  }
  c.restore()
 }
 if(!b&&units.some(v=>!v.side&&v.boost!=null)){
  for(const u of units)if(u.boost)cell(u.p,'#fff7a535','#ffe278',2)
 }
 if(!b&&focus){
  const source=units.find(u=>u.p===focus.p);
  if(source){
   const {range:r,p,side}=source;
   const left=Math.max(0,col(p)-r),top=Math.max(0,row(p)-r);
   const w=36*(Math.min(11,col(p)+r)-left+1),h=36*(Math.min(11,row(p)+r)-top+1);
   c.save();
   box(8+left*36,48+top*36,w,h,side?'#ec694027':'#86ffff36');
   c.lineWidth=2.5;c.strokeStyle=side?'#b13822':'#12706c';c.setLineDash([6,4]);
   c.strokeRect(9+left*36,49+top*36,w-2,h-2);c.restore();
   for(const v of units)if(v.side!==side&&dist(v.p,p)<=r)ring(cx(v.p),cy(v.p),17,'#ffda4c',3)
  }
 }
 if(aim!=null)cell(aim,'#ffed8e55','#fff8d0');
 // Keep the health bars steady, even during hops and dashes.
 if(b?.ward)box(8,49,432,214,'#9188ce28');
 for(const u of units){
  if(u.hp<=0)continue;
  const dt=tick-u.walkAt,r=!battle||reduced?1:Math.min(1,dt/(u.travel||3.5));
  u.sx=cx(u.p);u.sy=cy(u.p);
  if(r<1){
   u.sx+=(cx(u.from)-u.sx)*(1-r);u.sy+=(cy(u.from)-u.sy)*(1-r)
  }
  u.hop=Math.sin(Math.PI*r);
 }
 const lead=battle?watch?.attacker:null,enemy=battle?watch?.target:null;
 // A short, non-blocking layer behind the pieces. Only live casts cost drawing time.
 if(battle){
  // The five-by-five tide follows the same Chebyshev radius as the heal.
  for(const pool of b.pools){
   const x=cx(pool.p),y=cy(pool.p),r=(poolRadius+.5)*36,age=tick-pool.tick;
   const phase=reduced?.5:(age%poolEvery)/poolEvery;
   const color=pool.side?'#7077fc':'#00bfe5';
   c.save();c.beginPath();c.rect(8,48,432,432);c.clip();
   c.globalAlpha=reduced?.9:Math.min(1,(poolEvery*2-age)*.38,age+.3);
   const x0=x-r+1,y0=y-r+1;
   c.beginPath();c.roundRect(x0,y0,r*2-2,r*2-2,15);
   c.fillStyle=color+'48';c.fill();c.strokeStyle=color;c.lineWidth=1.8;c.stroke();c.clip();
   c.strokeStyle='#dfffffc9';c.lineWidth=1.35;
   c.beginPath();c.roundRect(x0+3,y0+3,r*2-8,r*2-8,13);c.stroke();
   for(let j=0;j<9;j++){
    const px=x0+11+j*17,py=y0+12+j*47%(r*2-20)+2*Math.sin(j+6.28*phase);
    c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+4,py-4,px+8,py);
    c.quadraticCurveTo(px+12,py+4,px+16,py);c.stroke();
    if(j%2===0)disc(px+6,py-5,1.45,'#edffff')
   }
   for(let j=0;j<2;j++){
    const p=(phase+.5*j)%1;
    c.beginPath();c.ellipse(x,y,13+74*p,10+51*p,0,0,6.29);
    c.strokeStyle=j?'#eefeffaa':color;c.lineWidth=2;c.stroke()
   }
   c.restore()
  }

  if(!reduced)for(let i=0;i<20;i++){
   const a=tick*.04+i*3.18;
   const x=(i*137+27)%448+6*Math.sin(a),y=489-(tick*.46+i*61)%448;
   c.globalAlpha=.4+.32*Math.sin(a*2+i);
   glow(c,4,x,y,5);box(x-1,y-1,2,2,'#fff4b4')
  }
  c.globalAlpha=1;
  for(const u of units){
   if(!(tick-u.castAt<9))continue;
   const id=u.id,k=aura[id],ink=hues[k],s=hero[id].kind;
   const dest=b.sides[u.castSide].units.find(v=>v.id===u.castId);
   const a=cx(u.castFrom),d=cy(u.castFrom);
   const x=dest?.hp?dest.sx:cx(u.castTo),y=dest?.hp?dest.sy:cy(u.castTo);
   const angle=Math.atan2(y-d,x-a);
   const elapsed=(tick-u.castAt)/9,t=reduced?.63:elapsed;
   const fade=Math.min(1,(1-elapsed)*2.2),r=Math.min(1,t*2.4),out=1-(1-t)**3;
   const px=a+(x-a)*r,py=d+(y-d)*r;
   c.save();
   c.globalAlpha=fade*(units.length>10&&lead!==u?.83:1);
   const arc=(x,y,r,start,len,color,w)=>{
    c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.arc(x,y,r,start,start+len);c.stroke()
   };
   // Two-tone facets give ice, feathers, leaves and stone their own edges.
   function shard(x,y,ang,len,w,color=ink){
    const dx=Math.cos(ang),dy=Math.sin(ang);
    for(const j of [-1,1]){
     c.beginPath();c.moveTo(x-dx*len*.18,y-dy*len*.18);
     c.lineTo(x+dx*len*.25-dy*w*j,y+dy*len*.25+dx*w*j);
     c.lineTo(x+dx*len,y+dy*len);c.closePath();
     c.fillStyle=j>0?color:'#fffdf0';c.fill()
    }
   }
   const burst=(x,y,n,r,len,w,spin=0)=>{
    for(let j=0;j<n;j++){
     const q=j*6.283/n+spin;
     shard(x+r*Math.cos(q),y+r*Math.sin(q),q,len*(j%2?.76:1),w)
    }
   };
   const spiral=(x,y,n,r)=>{
    for(let j=0;j<n;j++){
     const q=j*6.283/n+t*4;
     arc(x,y,r,q,3/n,ink,4);arc(x,y,r+1,q,2.8/n,'#ffffee',1.4);
     star(x+r*Math.cos(q),y+r*Math.sin(q),3)
    }
   };
   const slash=(ang,w=24,off=0)=>{
    const dx=Math.cos(ang)*w,dy=Math.sin(ang)*w;
    const p=x-Math.sin(ang)*off,q=y+Math.cos(ang)*off;
    line(p-dx,q-dy,p+dx*r,q+dy*r,ink,4);line(p-dx,q-dy,p+dx*r,q+dy*r,'#fff4d2',1.5)
   };
   const flame=(x,y,h)=>{
    glow(c,2,x,y-h*.25,23);
    for(let j=-1;j<=1;j++){
     const z=x+j*8,top=y-h*(j?.6:1);
     c.beginPath();c.moveTo(z-7,y);
     c.quadraticCurveTo(z-10,y-h*.45,z+Math.sin(j*3+t*9)*7,top);
     c.quadraticCurveTo(z+3,y-h*.48,z+8,y);
     c.fillStyle=j?'#ff4326':'#ff8921';c.fill();
     shard(z,y,-1.6,h*.45,4,'#ffe438')
    }
   };
   const shot=(n,curve)=>{
    for(let j=0;j<n;j++){
     const f=reduced?1:Math.min(1,Math.max(0,t*2.05-j*.11));
     const z=a+(x-a)*f,h=d+(y-d)*f-Math.sin(f*Math.PI)*(j+1)*curve;
     glow(c,k,z,h,12);disc(z,h,5,ink);disc(z-1,h-1,2.6,'#fffceb')
    }
   };
   glow(c,k,a,d,25);glow(c,k,px,py,30);
   if(s==='pool'){
    for(let j=-2;j<=2;j++){
     const h=Math.sin(t*3.14)*(42-5*Math.abs(j));
     c.beginPath();c.moveTo(a,d-4);
     c.quadraticCurveTo(a+j*6,d-h*1.5,a+j*14*out,d-h*.6);
     c.lineWidth=3.7;c.strokeStyle='#188ddd';c.stroke();
     c.lineWidth=1.5;c.strokeStyle='#edffff';c.stroke();
     disc(a+j*14*out,d-h*.6-3,2.3,'#d3ffff')
    }
    for(let j=0;j<3;j++){
     const X=x+(j-1)*17,Y=y+12-27*out;
     ring(X,Y,3+4*t,'#c2fcff',1.3);disc(X-1,Y-2,1.4,'white')
    }
   }else if(s==='shell'){
    for(let j=0;j<6;j++){
     const q=Math.PI*j/3,R=18+out*7;
     const X=a+R*Math.cos(q),Y=d+R*Math.sin(q);
     const X1=a+R*Math.cos(q+1.047),Y1=d+R*Math.sin(q+1.047);
     line(X,Y,X1,Y1,'#146646',4.2);line(X,Y,X1,Y1,'#ffef9c',2);
     disc(X,Y,2.8,'#ffce53');disc(X,Y,1.6,'#fffbd8')
    }
   }else if(s==='rush'){
    for(let j=0;j<3;j++){
     const radius=18+j*5+t*8;
     arc(a,d,radius,angle+2,2.3,'#f39726',4);
     arc(a,d,radius,angle+2.2,1.9,'#fff8ca',2)
    }
   }else if(s==='spines'){
    for(let j=0;j<15;j++){
     const dir=j*6.283/15,R=10+out*(37+(j%3)*6);
     const X=a+R*Math.cos(dir),Y=d+R*Math.sin(dir);
     line(X,Y,X+14*Math.cos(dir),Y+14*Math.sin(dir),'#6b2a23',3.4);
     shard(X,Y,dir,16,1.5,'#ffc234')
    }
   }else if(s==='rend'){
    for(let j=0;j<3;j++){
     const q=Math.min(1,Math.max(0,(t-j*.16)*4.1));if(!q)continue;
     const X=x+(j-1)*8;
     c.beginPath();c.moveTo(X+10,y-22);c.quadraticCurveTo(X+8,y-21+26*q,X+10-21*q,y-22+45*q);
     c.lineWidth=6;c.strokeStyle='#a9261b';c.stroke();
     c.lineWidth=3.5;c.strokeStyle='#ff8a16';c.stroke();
     c.lineWidth=1.3;c.strokeStyle='#fffbac';c.stroke()
    }
   }else if(s==='bound'){
    for(let j=0;j<2;j++){
     c.beginPath();c.ellipse(x,y+7,13+out*24,5+out*12+j*5,0,0,6.29);c.lineWidth=2;
     c.strokeStyle=j?'#84ec3a':'#f3ffca';c.stroke()
    }
    burst(x,y,7,10+out*18,13,3,.4)
   }else if(s==='brood'){
    for(let j=0;j<4;j++){
     const X=x+Math.cos(j*1.57)*19,Y=y+Math.sin(j*1.57)*15-18*(1-out);
     shard(X,Y,j*1.57-1,12,5,'#69bc44');disc(X,Y+6*t,3,'#97fdf9');disc(X+1,Y+6*t-1,1,'white')
    }
   }else if(id===27){
    for(let i=0;i<4;i++){
     const w=11+Math.max(0,out-i*.21)*54;
     arc(x,y,w,-1.03,2.06,'#eacaff',2);arc(x,y,w,2.11,2.06,'#955bee',2.6)
    }
   }else if(s==='roar'){
    const wave=(1+u.star)*36+15;
    for(let j=0;j<3;j++){
     const r=wave*(reduced?1-j*.24:Math.max(.01,Math.min(1,t*1.65-j*.24)));
     if(r<3)continue;
     ring(a,d,r,'#a0edff73',7-j);ring(a,d,r,'#ffffff',2.6-j*.55);
     arc(a,d,r+5,angle-.72,1.44,'#fff',2)
    }
    burst(a,d,14,16+out*22,18*(1-t),2,.11);
    if(!b.ward||u.side)text(tr('Roar|狮子吼'),a,d-27,11,'#fff','#365475')
   }else if(id===15){
     for(let j=5;j>=0;j--){
      const f=Math.max(0,r-j*.05);
      const X=a+(x-a)*f,Y=d+(y-d)*f-Math.sin(f*Math.PI)*15;
      glow(c,2,X,Y,16-j);disc(X,Y,7-j,j>1?'#ff341d':'#ffa32e')
     }
     if(r>.72){
      flame(x,y+8,53+9*Math.sin(11*t));
      for(let j of [-1,1])flame(x+j*19,y+13,28+8*Math.cos(10*t+j))
     }
   }else if(s==='bind'||s==='chill'||s==='frost'){
    const X=s==='chill'?a:x,Y=s==='chill'?d:y;
    if(id===33){
     for(let j=0;j<4;j++){
      c.save();c.translate(X,Y+10-j*10);c.scale(1,.43);
      arc(0,0,14+j*4+t*5,t*7+j,4.45,j%2?'#f5ffff':ink,3);c.restore()
     }
    }else if(id===20){
     burst(X,Y,6,13,21,4,t);ring(X,Y,32*out,'#9aefff',2)
    }else{
     const R=(id===18?55:32)*out;
     ring(X,Y,R,'#7edfff',2);
     for(let j=0;j<7;j++){
      const q=j*.898;
      shard(X+R*Math.cos(q),Y+R*.67*Math.sin(q)+8,-1.57+.45*Math.cos(q),16+(j%3)*8,6,'#2582fb')
     }
    }
   }else if(s==='cover'){
    spiral(x,y,id===24?2:3,18+t*7);
    if(id===35)for(let j=-2;j<=2;j++)shard(x+j*10,y+14,-1.7,38-Math.abs(j)*5,3,'#54d650');
    if(id===24)arc(x,y,29,t*4,2.6,'#fff6db',5)
   }else if(s==='heal'||s==='mend'||s==='tide'||s==='mist'){
    if(id===3)spiral(x,y,2,20+t*18);
    for(let j=0;j<5;j++){
     const q=j*1.257+t*2,R=22+5*Math.sin(j+t*7);
     const X=x+R*Math.cos(q),Y=y+R*Math.sin(q)-7*t;
     if(id===28)star(X,Y,6,ink);
     else if(id===4)for(let h=0;h<4;h++)disc(X+Math.cos(h*1.57)*3,Y+Math.sin(h*1.57)*3,2.5,'#96ff87');
     else if(id===16){disc(X,Y,5,'#ffb720');disc(X,Y,2,'#fffa9d')}
     else if(id===10||id===22){disc(X,Y,5,ink);ring(X,Y,id===22?6:8,'#fff6ff',1.4)}
     else shard(X,Y,q+1.35,11,4)
    }
   }else if(s==='leap'||s==='bash'){
    line(a,d,px,py,ink+'88',6);line(a,d,px,py,'#fffde4',1.4);
    if(id===17||id===23){
     for(let j=-1;j<=1;j++)slash(id===17?-.87:.94,25,7*j);
     if(id===23)arc(x,y,23,1,3.1,'#f1e4ff',4)
    }else if(id===5){arc(a,d,25,angle-2,4*out,'#fcfaf4',6);arc(a,d,25,angle-1,1.2*out,'#4f3657',6)}
    else if(id===29)spiral(px,py,3,24);
    else burst(x,y,9,18+t*8,16,6,t)
   }else if(s==='sweep'){
    if(id===19)burst(a,d,8,16+out*21,12,7,angle);
    else{arc(a,d,8+out*33,angle-1.4,2.8,ink,7);arc(a,d,10+out*33,angle-1.4,2.8,'#fffee1',2)}
   }else if(s==='drain'){
    if(id===7){for(let j=0;j<6;j++)shard(x-20+j*8,y+18,-1.57,14,4)}
    else slash(1.04,30);
    spiral(a,d,id===7?3:2,31-12*t)
   }else if(id===26){slash(angle,42);burst(x,y,4,17,13,3,angle)}
   else if(id===14){shot(2,9);burst(a,d,12,19,13,3,t)}
   else if(id===32)for(let j=-2;j<=2;j++)shard(px-j*9,py+j*7,angle+j*.37,35,6,hues[j+4]);
   else if(id===8){shot(3,5);ring(x,y,27*out,ink,1.5)}
   else{
    shot(3,13);
    for(let j=0;j<3;j++){
     const q=t*5+j*2.094,X=x+Math.cos(q)*22,Y=y+Math.sin(q)*22;
     disc(X,Y,5,'#ffdc60');box(X-5,Y-5,10,4,'#b46123');box(X-1,Y-7,3,2,'#ffe08c')
    }
   }
   c.restore()
  }
 }
 for(const u of units){
  if(!u.hp)continue;
  const x=u.sx,y=u.sy,stun=battle&&u.stun>tick;
  const dx=cx(u.target)-x,dy=cy(u.target)-y;
  const swing=battle&&!reduced&&tick-u.fired<4.2&&!stun;
  const hit=battle&&!reduced&&tick-u.hitAt<2.8;
  if(!b&&focus?.p===u.p)cell(u.p,'#fff2b0a1','#fef8d0',3);
  const [pace,gait]=motion[u.id],face=u.face||(u.side?-1:1);
  const size=bodySize(u.id,u.star,u.boss),foot=silhouette[u.id].foot*size;
  const surge=u.rushUntil>tick,air=gait==='fly',wet=gait==='swim'||u.id===10;
  const t=battle&&!reduced&&!stun?tick:0;
  const phase=t?(t/pace*3.14+u.id*1.8):0,step=t?u.hop:0;
  const ink=u.side?'#982c32':'#00634f',rim=u.side?'#ffab79':'#7effd7';
  const base=Math.min(15,size*.445);
  disc(x,y+12,base+1,'#20303370',.33);
  disc(x,y+11,base,ink,.31);disc(x,y+10,base-2,rim,.26);
  if(stun)disc(x,y,17,u.control==='ice'?'#9ff9ffba':'#ffd14a92');
  if(u.shield>0)ring(x,y,16,'#a5edff',1.35);
  if(b?.ward&&u.side)ring(x,y,17,'#9772dc',1.5);
  const jumping=u.id===11&&u.castAt===u.walkAt||hero[u.id].kind==='leap'&&u.castAt===u.walkAt;
  // Leave space below the HP bar for high wings and the whale's spout.
  const clearance=24.6-size*silhouette[u.id].height;
  let lift=step*2,tilt=step*face*.07;
  if(air){
   lift=Math.min(2.6,clearance)+Math.sin(phase*1.25)*1.45+step*1.3;
   tilt=face*(.04*Math.sin(phase)+step*.14)
  }else if(wet){
   lift=Math.min(1.7,clearance)+Math.sin(phase)*1.2;
   tilt=face*(.09*Math.sin(phase)+step*.08);
   if(battle){
    for(const sign of [-1,1]){
     const a=x-face*(base*.65+step*5),d=y+10;
     line(a,d,a-face*4,d+2.2*sign,'#bbffff',1.3)
    }
    if(u.id===9&&t){
     const p=phase%1,z=x+face*size*.16,h=y+12-foot-lift-size*.34;
     disc(z,h-p*5,1.6*(1-p),'#abfcff');
     disc(z+3,h-1-3*p,1.15*(1-p),'#3cebff')
    }
   }
  }else if(gait==='heavy'){
   lift=step*(surge?3:1.2);tilt=face*step*(surge?.22:.06);
   if(battle&&step>.1){
    for(const j of [0,1]){
     const z=x-face*(9+step*6+j*4);
     disc(z,y+9-j*4,step*(surge?3:1.8),'#ffe3a8bb')
    }
   }
  }else if(gait==='prowl'||gait==='scurry'){
   lift=step*1.2;tilt=face*step*.105
  }else if(gait==='crawl'||gait==='slide'){
   lift=step*.5;tilt=step*face*.035
  }else if(gait==='waddle'){
   tilt=step*(u.p%2?-.15:.15)
  }else if(gait==='hop'){
   lift=step*(u.id===11?7:5);tilt=-face*step*.15
  }
  if(jumping&&step){lift=step*(u.id===11?12:9);tilt=-face*step*.21}
  if(surge){
   for(let i=-1;i<=1;i++){
    const z=x-face*(base-4),d=y+i*4;
    line(z,d,z-face*(i?6:10),d+1,'#c95c1d',2.8);
    line(z,d,z-face*(i?6:10),d+1,'#fff1aa',1.5)
   }
  }
  let px=x,py=y+12-foot-lift;
  if(swing){
   const progress=(tick-u.fired)/4.2;
   const ranged=hero[u.id].range>1;
   const reach=ranged?3:u.id===6?3:gait==='prowl'?8:6;
   const push=progress<.2?-2*Math.sin(progress*15.7):Math.sin((progress-.2)*3.93)*reach;
   const len=Math.hypot(dx,dy)||1;
   px+=dx/len*push;py+=dy/len*push-Math.max(0,push)*(ranged?.28:.18);
   tilt+=face*push*(gait==='crawl'?.01:.024)
  }

  if(hit){
   const bounce=Math.sin((tick-u.hitAt)*1.12);
   const sx=x-cx(u.hitFrom),sy=y-cy(u.hitFrom),mag=Math.hypot(sx,sy)||1;
   px+=sx/mag*bounce*4;py+=sy/mag*bounce*4;
   tilt+=Math.sign(sx||1)*bounce*.16
  }
  if(battle&&u===lead&&watch.pinned)ring(x,y,17,'#fff8b0',2.3);
  u.px=px;u.py=py;
  if(u.boss){
   glow(c,4,x,y,31);ring(x,y,17,'#ffc659',2)
  }
  // Keep the animal silhouette in front of its bar during leaps.
  box(x-14,y-18,28,4,'#473432');box(x-13,y-17,26,2,'#774333');
  box(x-13,y-17,26*u.hp/u.max,2,u.side?'#ff735d':'#41f4af');
  if(u.shield)box(x-13,y-18,26*Math.min(1,u.shield/u.max),1.25,'#55ceff');
  pet(u.id,px,py,size,tilt,face,u.star);
  if(u.boss){
   box(x-17,y-13,10,4,'#763620');box(x-16,y-13,8,3,'#ffd15c');
   for(const d of [-15,-12,-9])box(x+d-1,y-15,2,4,'#ffed92')
  }
  if(u.starlit)star(px-12,py-8,5,'#fffac0');
  if(u.boost&&!b)star(x+11,y+10,4,'#fff280');
  if(u.star>1){
   for(let i=0;i<u.star;i++){
    const z=x+4*i-2*(u.star-1);box(z-1.5,y+11,3,3,'#764219');box(z-1,y+11,2,2,'#ffeb6e')
   }
  }
  if(u.equipped)star(x-12,y+10,4);
  if(!b&&mark&&!u.side){
   const hit=inEcho(u.p,mark);
   if(hit){
    const ink=hit===1?'#ab3016':hit===2?'#145584':'#69217c';
    disc(x+11,y+10,7,ink);ring(x+11,y+10,7,'#fff7ca',1.5);
    text(hit===3?'!!':'!',x+11,y+10,11,'#fff',ink)
   }
  }
  if(!b&&lights.length){
   const l=lights.find(q=>q.p===u.p);
   if(l?.on){disc(x+11,y+10,7,'#166247');text('✓',x+11,y+10,10,'#ffef98','#14523c')}
   else if(l)text(tr(jobs[l.job]),x,y+11,10,'#fff5b2','#a22524',30)
  }
  if(stun){
   const ice=u.control==='ice',count=Math.ceil((u.stun-tick)/10);
   const ang=reduced?0:tick*.44;
   if(ice){
    for(let j=-1;j<=1;j++){
     c.beginPath();c.moveTo(x+10*j-6,y+13);c.lineTo(x+14*j,y-9+j*3);c.lineTo(x+j*10+7,y+13);
     c.fillStyle='#358df790';c.fill();c.strokeStyle='#c9fcff';c.lineWidth=1;c.stroke()
    }
   }
   for(let q=0;q<3;q++){
    const a=ang+2.094*q;
    star(x+Math.cos(a)*12,y-6+Math.sin(a)*5,3,ice?'#cdffff':'#ffde40')
   }
   text((ice?tr('❄|冻'):tr('★|晕'))+count,x,y+10,9,ice?'#cdf8ff':'#fff39d',ice?'#174367':'#793e21')
  }else if(battle&&u.slow>tick){
   disc(x+11,y+9,5.7,'#194c72');ring(x+11,y+9,5,'#b7f8ff',1);
   line(x+11,y+6,x+11,y+9,'white',1.3);line(x+11,y+9,x+14,y+9,'white',1.3)
  }

  if(!b&&focus?.p===u.p)star(x,y-23,5)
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
   c.globalAlpha=Math.min(1,(1-t)*1.6)*(busy&&!chosen?(watch?.pinned?.57:.79):1);
   if(e.kind==='arrow'||e.kind==='orb'||e.kind==='leaf'){
    const dx=a+(x-a)*r,dy=d+(y-d)*r-(reduced?0:Math.sin(Math.PI*r)*7);
    const tone=e.kind==='leaf'?'#54dd87':e.u?hues[aura[e.u.id]]:color;
    if(r<1&&!reduced){
     const len=Math.hypot(a-x,d-y)||1,tail=Math.min(16,len*r);
     const tx=dx+(a-x)/len*tail,ty=dy+(d-y)/len*tail;
     line(dx,dy,tx,ty,tone,4);line(dx,dy,tx,ty,shine,1.7);
     disc(dx,dy,3.8,tone);disc(dx,dy,2.1,'#fffdeb')
    }else if(e.kind==='orb')ring(x,y,10+t*10,tone,2);
    else if(t<.58)star(x,y,5,shine)
   }else if(e.kind==='quill'||e.kind==='claw'||e.kind==='splash'){
    if(!swings.has(e.to)&&t<.59){
     swings.add(e.to);
     if(e.kind==='quill'&&r<1&&!reduced){
      const dx=x-a,dy=y-d,n=Math.hypot(dx,dy)||1;
      line(a+r*dx,d+r*dy,a+r*dx-12*dx/n,d+r*dy-12*dy/n,'#ffd761',2.3)
     }else star(x,y,6,e.kind==='splash'?'#80ffd4':'#ffc343')
    }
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
    box(x+9,y-9,3,11,'#baffab');box(x+5,y-5,11,3,'#baffab');ring(x,y,20*r,'#acffce')
   }else if(e.kind==='frost'){
    for(let q=0;q<3;q++){let w=Math.cos(q*1.047)*16,h=Math.sin(q*1.047)*16;line(x+w,y+h,x-w,y-h,'#f5ffff',2)}
   }else star(x,y,10*r);
   if(e.n&&r>=.8&&!floated.has(e.to)&&(!busy||chosen||e.v===lead||e.n<0||e.kind==='heal')){
    floated.add(e.to);
    text((e.kind==='heal'?'+':'−')+Math.abs(e.n),x,y-(reduced?19:13+t*11),e.n<0?13:11,e.kind==='heal'?'#93ffbd':e.n<0?'#ffe369':'#fff','#6e3335')
   }
  }
  c.globalAlpha=1;
  // Cut-ins stay screen sized. Project their endpoints through the field camera.
  c.setTransform(2,0,0,2,0,-84)
 }
 const screenX=p=>camera?(cx(p)-camera.x)*camera.z:cx(p);
 const screenY=p=>camera?(cy(p)-camera.y)*camera.z+42:cy(p);
 // A pair leap out of their two cells together, pose, then land back on the grid.
 if(cut){
  const {i,type,s}=cut,[a,d,,title]=links[i];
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
  c.globalAlpha=.95*v;
  const ribbon=c.createLinearGradient(15,0,433,0);
  for(const [f,h] of [[0,accent+'00'],[.19,accent],[.45,'#171735'],[.55,'#171735'],[.81,accent],[1,accent+'00']])ribbon.addColorStop(f,h);
  c.save();c.translate(224,y);c.transform(ease,0,-.32,1,0,0);c.translate(-224,0);
  box(15,-26,418,52,ribbon);
  for(const sign of [-1,1]){
   box(15,sign*30,418,2,ribbon);box(55,sign*25,338,1,'#ffed9a');
   box(104,sign*21,240,1,'#fffca63d');
   const x=224+sign*(t-.5)*346;
   glow(c,4,x,sign*25,18);star(x,sign*25,5)
  }
  c.restore();
  text((s?tr('Rival|对手'):tr('Team|我方'))+' · '+tr(types[type]),224,y-10,11,'#ffdf82','#242038');
  text(tr(title),224,y+8,19,'#ffffed','#211635',164);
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
   glow(c,[7,2,6,4,5,1][type],x,height,63*v);ring(x,height,35*v,'#fff9df',1.5);
   pet(j?d:a,x,height,Math.round(30+v*43),sign*v*.11,sign)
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
#pc-content img{image-rendering:auto;object-fit:contain;pointer-events:none;vertical-align:middle}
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
@media(hover:hover) and (prefers-reduced-motion:no-preference){
 .mq-tile img,.mq-profile img{transition:transform .16s ease-out;transform-origin:50% 85%}
 :is(.mq-tile,.mq-profile):is(:hover,:focus-visible) img{transform:translateY(-2px) rotate(-5deg)}
}
.mq-tile img{width:42px;height:42px}.mq-tile i{background:#21815a;color:white;font:700 11px/16px system-ui;position:absolute;border-radius:50%;right:2px;top:1px;width:16px}
#pc-content .mq-current{outline:2px solid #d58420;background:#ffe49d;outline-offset:-1px}
.mq-info,.mq-rules{border:var(--line);border-radius:12px;padding:14px;background:var(--wash);display:flex;flex-direction:column;gap:10px;font-size:14px}
#pc-content .mq-info p,#pc-content .mq-rules p,.mq-note{line-height:1.6}
.mq-name>img{height:76px;width:76px}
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
#pc-content .mq-recipe{display:grid;grid-template-columns:auto 1fr;gap:8px;white-space:normal;text-align:left;line-height:1.45;color:var(--brown);background:var(--wash);border:var(--line);padding:9px 5px}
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
 .mq-name>img{height:55px;width:55px}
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
 .mq-box>.mq-chips{margin-top:4px;min-height:22px}
 .mq-meta>.mq-money{padding:2px 6px}
}
@media(max-width:380px){
 #cabinplay .glevels button,#cabinplay .mq-btn.tiny{font-size:11px;padding:3px 5px}
 .mq-mini{min-width:36px;font-size:9px}
 .mq-name>img{width:45px;height:45px}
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

/* The portrait opens details. Only the small button on the right spends coins. */
.mq-cards{display:grid;gap:6px;margin-top:8px;grid-auto-rows:1fr;font-variant-numeric:tabular-nums}
.mq-offer,.mq-off{display:grid;align-items:center;min-height:56px;background:linear-gradient(#fffdf5,#fff7e0);border:1px solid #ce9e5a;border-radius:10px;box-shadow:0 2px #ddb16b;padding:4px}
.mq-offer{grid-template-columns:29% 1fr 69px;gap:5px;border-left:4px solid var(--tag)}
#pc-content .mq-profile{display:flex;justify-content:flex-start;align-items:center;gap:5px;min-width:0;background:none;border:none;text-align:left;padding:0;color:var(--brown);white-space:normal;font-size:13px}
.mq-profile img{width:39px;height:39px}
.mq-profile small,.mq-compare small{display:block;margin-top:2px;font-size:11px;font-weight:600}
.mq-profile small{color:var(--tag)}
.mq-compare{font-size:13px;line-height:1.4}
.mq-compare>span{white-space:nowrap;display:inline-block;min-width:47%}
.mq-compare i{font-style:normal;font-size:12px;color:#14734a;font-weight:800;margin-left:2px}
.mq-compare small{color:#785230}
.mq-compare small b{color:#805027}
#pc-content .mq-train{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border:1px solid #cd9237;box-shadow:0 1px #d29c42,inset 0 1px #fff9d7;background:linear-gradient(#fff1b5,#ffdf8a);font-size:11px;padding:3px 2px;color:#754016;min-height:42px}
#pc-content .rise .mq-train{color:#126344;border-color:#65a268;background:linear-gradient(#e3ffca,#bde892);box-shadow:0 1px #6a9b4b}
.mq-train .mq-money{font-size:13px}
.mq-box .mq-chips strong{margin-left:auto;color:var(--pine);font-size:12px}
.mq-filter{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
#pc-content select{font:inherit;font-weight:700;color:var(--pine);background:#fffcf0;border:var(--line);border-radius:7px;padding:6px}
.mq-spell{background:#fff1cd;border-radius:8px;padding:8px;color:#78481d}
.mq-spell small{color:#126344;font-weight:700}
.mq-bonuses{display:grid;grid-template-columns:1.2fr 1fr;gap:9px}
.mq-bonuses section{background:#fffaf0;border:var(--line);border-radius:10px;padding:10px}
#pc-content .mq-strip{display:grid;grid-template-columns:1fr repeat(3,17%);align-items:center;width:100%;font-size:13px;text-align:center;background:none;color:var(--brown);gap:3px;font-weight:700;padding:3px 0;box-shadow:none;border:0}
#pc-content button.mq-strip{min-height:37px;border-top:1px dotted #e5cca1;border-radius:0}
#pc-content .mq-strip.camp{grid-template-columns:1fr 1fr}
.mq-strip>:first-child{text-align:left}
.mq-strip span{padding:3px 2px}
.mq-strip span.active{border-radius:7px;background:#cfe9b5;color:#106345}
.mq-strip .mq-tag{padding-inline:7px}
@media(min-width:701px){
 dialog.cottage:not(.mq-combat){width:min(965px,97vw)}
 .mq-layout{grid-template-columns:1.05fr 1fr;gap:12px}
 .mq-panel{gap:8px}
 .mq-panel>.mq-box,.mq-shop{padding:8px}
 .mq-box .mq-chips{max-height:70px;overflow-y:auto;margin-top:7px}
 #pc-content .mq-hint{padding:6px 9px}
 .mq-fine{margin-top:7px}
}
@media(min-width:701px) and (max-height:770px){
 .mq-layout{grid-template-columns:1fr 1.04fr}
 .mq-box .mq-chips{max-height:40px;min-height:32px;flex-wrap:nowrap;overflow-x:auto}
 .mq-box .mq-chips>*{flex:none}
 .mq-panel{gap:6px}
 .mq-offer,.mq-off{min-height:49px;padding-block:2px}
 #cabinplay .mq-btn.primary{min-height:38px}
}
@media(max-width:875px){
 .mq-offer{grid-template-columns:29% 1fr 61px;gap:3px}
 .mq-profile img{width:31px;height:31px}
 #pc-content .mq-profile{font-size:12px;gap:3px}
 .mq-compare{font-size:12px}
 .mq-compare i{font-size:11px}
 .mq-profile small{font-size:10px}
 .mq-compare small{font-size:10.5px}
}
@media(max-width:700px){
 .mq-layout:has(.mq-shopping) .mq-map{display:none}
 .mq-shopping .mq-shop{padding:10px 6px}
 .mq-offer,.mq-off{min-height:clamp(56px,9dvh,74px)}
 .mq-shopping .mq-fine{padding-top:6px}
 .mq-bonuses{grid-template-columns:1fr}
 .mq-bonuses section{padding:6px}
 #pc-content .mq-strip{font-size:12px}
 .mq-spell{padding:6px}
 .mq-profile img{width:34px;height:34px}
 .mq-compare small{font-size:11px}
 .mq-library:has(.mq-grid>*:nth-child(12)) .mq-grid{max-height:27dvh;overflow-y:auto;scrollbar-width:thin}
}
@media(max-width:374px),(min-width:701px) and (max-width:755px){
 .mq-offer{grid-template-columns:26% 1fr 55px}
 .mq-profile img{width:27px;height:27px}
 #pc-content .mq-profile{display:grid;grid-template-columns:1fr;text-align:center;gap:0;justify-items:center}
 #pc-content .mq-profile small{font-size:9px;margin:0}
 .mq-compare,.mq-compare i{font-size:11px}
 .mq-compare small{font-size:10px}
 #pc-content .mq-train{font-size:10px}
}


#pc-content .mq-box .mq-chips{flex-wrap:nowrap;overflow:auto;max-height:none;scrollbar-width:thin}
#pc-content .mq-box .mq-chips>*{flex:none}
.mq-box .mq-chips .mq-tag>span{padding-left:.24em}
.mq-offer .mq-compare small>b{border-radius:4px;background:#f9ebc8;padding:1px 3px;color:#76501b;margin-right:2px}
.mq-compare i{margin-left:4px}
.mq-strip .mq-tag{padding:3px 6px}
@media(max-width:895px){
 .mq-box .mq-chips .mq-tag>span,.mq-compare .mq-long{display:none}
}
@media(max-width:700px){
 .mq-offer .mq-compare small>b{margin-right:0;padding:1px}
 #pc-content .mq-profile small{line-height:1.3}
}


.mq-try{display:flex;align-items:center;gap:5px}
.mq-try small{color:#735331}
#cabinplay .mq-try .mq-btn{min-height:28px;padding:2px 7px;opacity:1}
.mq-picker{min-width:0}
.mq-shapes{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:0 0 10px}
#cabinplay .mq-shapes .mq-btn{font-size:12px;min-width:0;min-height:32px;padding:3px 0;color:#255849;background:#e2f3d6;border-color:#83ac89;box-shadow:0 2px #98ba8b}
.mq-profile span{min-width:0}
@media(max-width:840px){
 html[lang=en] #pc-content .mq-profile{font-size:11px}
 html[lang=en] .mq-profile img{width:27px;height:27px}
 html[lang=en] #pc-content .mq-profile small{font-size:9px}
 html[lang=en] .mq-profile b{overflow-wrap:anywhere}
}
@media(min-width:701px) and (max-width:820px){
 html[lang=en] #pc-content .mq-profile{display:grid;grid-template-columns:1fr;justify-items:center;text-align:center;gap:0}
}
@media(max-height:700px) and (min-width:701px){
 .mq-shop{padding:5px 7px}
 .mq-cards{gap:4px}
 .mq-offer,.mq-off{min-height:45px}
}


#pc-content .mq-short{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#pc-content .mq-short .mq-tile{padding:10px 0 8px;gap:4px;font-size:14px}
.mq-short .mq-tile img{width:58px;height:58px}
.mq-short .mq-tile small{display:block;font-size:11px;color:var(--tag);margin-top:3px}
@media(max-width:700px){
 #pc-content .mq-short{gap:4px}
 #pc-content .mq-short .mq-tile{flex-direction:row;gap:4px;padding:4px 1px;font-size:11px;min-height:48px}
 .mq-short .mq-tile img{width:28px;height:28px}
 .mq-short .mq-tile small{font-size:9px;margin-top:0}
 .mq-short .mq-tile span{white-space:normal}
 html[lang=en] .mq-short .mq-tile small{display:none}
}
@media(max-width:368px){
 .mq-short .mq-tile img{width:20px;height:20px}
 .mq-short .mq-tile small{font-size:8.5px}
 .mq-short .mq-tile i{right:0;top:0}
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
.mq-aim{font-weight:800;color:#825217;background:#ffedb0;padding:4px 6px;border-radius:9px}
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

#cabinplay .mq-fork{text-align:center;font-size:14px}
#cabinplay .mq-fork>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:5px}
#cabinplay .mq-fork button{white-space:normal;overflow-wrap:anywhere;min-width:0;border:1px solid #ba935e;background:var(--road);padding:8px;display:grid;grid-template-columns:28px 1fr;gap:3px 7px;align-items:center;text-align:left;color:#52371c;box-shadow:0 2px #a98257}
#cabinplay .mq-fork svg{grid-row:span 2;width:27px;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
#cabinplay .mq-fork span{white-space:normal;min-width:0;font-size:13px;font-weight:600}
#cabinplay .mq-fork button:hover{border-color:#38836a;filter:brightness(.97)}
#cabinplay .mq-diary{background:#ecf3db;padding:4px 8px;font-size:13px;line-height:1.4;color:#225b46;border-radius:7px;text-align:center}
@media(max-width:530px){#cabinplay .mq-fork button{grid-template-columns:21px 1fr;padding:7px;gap:3px}#cabinplay .mq-fork span{grid-column:span 2;font-size:12px}#cabinplay .mq-fork svg{grid-row:1;width:19px}}

.mq-recap{display:grid;gap:9px;grid-template-columns:minmax(0,1fr)}
.mq-recap .mq-result{justify-content:flex-start;gap:14px}
.mq-recap .mq-result span{color:var(--brown)}
.mq-recap .mq-result button{margin-left:auto}
.mq-recap .mq-loot{padding:8px 13px}
.mq-recap .mq-loot small{margin-left:12px}
.mq-endmap .mq-map{width:min(100%,450px,50dvh);margin:auto}
#pc-content .mq-endmap .mq-chips:not(:empty){justify-content:center;margin-top:8px}
.mq-scores{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start}
.mq-team{--ink:#19614f;--end:#2e8264;min-width:0;background:#fffaf0;border-radius:12px;box-shadow:0 2px #b5783940;border:1px solid #d4ac69;overflow:hidden}
.mq-team[data-team="1"]{--ink:#91381f;--end:#bd5939}
.mq-teamline{display:flex;align-items:center;justify-content:space-between;color:white;background:linear-gradient(90deg,var(--ink),var(--end));padding:6px 10px;gap:4px}
.mq-teamline b{color:#ffdc68}
.mq-teamline span{font-size:12px;color:#fffce7}
.mq-team table{table-layout:fixed;border-collapse:collapse;width:100%;text-align:center;font-size:14px;font-weight:700;line-height:1.25}
.mq-team th:first-child{width:31%}
.mq-team thead{background:#ffedc3;font-size:13px}
.mq-team thead button{width:100%;min-height:32px}
#pc-content .mq-team [aria-sort=descending] button{background:var(--ink);color:white;border-radius:6px;min-height:26px}
.mq-team tbody th div{display:flex;align-items:center;gap:6px;padding:3px 0 3px 8px;text-align:left;min-height:clamp(35px,5.35dvh,47px);font-size:13px}
.mq-team small{font-size:11px;color:#896440;display:block;font-weight:600}
.mq-team small b{color:#b9630c;letter-spacing:-1px}
.mq-team img{width:32px;height:32px}
.mq-team tr+tr{border-top:1px solid #ead9b8}
.mq-team tbody tr:nth-child(even){background:#fff6df}
.mq-team tbody tr:hover{background:#f8edcc}
.mq-team td{--bar:#ce5933;padding:0 1px}
.mq-team td:nth-child(3){--bar:#3677a4}
.mq-team td:nth-child(4){--bar:#2a8a58}
.mq-team td:nth-child(5){--bar:#8454ab}
.mq-team i{display:block;width:80%;margin:3px auto 0;border-radius:4px;height:4px;background:linear-gradient(90deg,var(--bar) var(--pct),#eae0cb var(--pct))}
.mq-team .peak{background:#ffe3a0;color:#60320a;font-weight:850}
.mq-team .zero{color:#997f60;font-weight:500}
.mq-team tfoot{background:#ffedc3;color:var(--ink);height:30px;border-top:1px solid #e7c487}
.mq-ledger details{padding-top:7px;font-weight:500;line-height:1.6;font-size:12px}
.mq-ledger summary{cursor:pointer;color:#79542e;text-align:center;line-height:1.8}
.mq-ledger summary b{color:var(--pine);text-decoration:underline;text-underline-offset:2px}
.mq-teamtabs{display:none}
@media(max-width:845px),(max-height:740px){
 .mq-recap{gap:6px}
 .mq-scores{gap:8px}
 .mq-team table,.mq-teamline{font-size:13px}
 .mq-team thead,.mq-team tbody th div{font-size:12px}
 .mq-team tbody th div{min-height:34px;padding:2px 0 2px 4px;gap:4px}
 .mq-team img{width:27px;height:27px}
 .mq-team small{font-size:10px}
 .mq-recap .mq-loot small{display:block;margin:0}
}
@media(max-width:700px){
 .mq-teamtabs{display:flex;gap:7px;margin-bottom:7px}
 .mq-teamtabs button{flex:1}
 #cabinplay .mq-teamtabs [aria-pressed=true]{background:#1d7058;color:white;border-color:#144c3c;box-shadow:0 2px #174d40}
 #cabinplay .mq-teamtabs [data-pickside="1"][aria-pressed=true]{background:#a54328;border-color:#7c3822;box-shadow:0 2px #72301c}
 .mq-scores{display:block}
 .mq-scores[data-current="0"] [data-team="1"],.mq-scores[data-current="1"] [data-team="0"]{display:none}
 .mq-teamline{justify-content:center;padding:4px}
 .mq-teamline strong{display:none}
 .mq-recap .mq-result{gap:7px;flex-wrap:wrap}
 .mq-recap .mq-result strong{font-size:17px}
 .mq-recap .mq-result span:empty{display:none}
 .mq-recap .mq-loot b{font-size:13px}
 .mq-team tbody th div{min-height:clamp(33px,5.2dvh,44px)}
 .mq-team img{height:clamp(26px,4dvh,34px);width:clamp(26px,4dvh,34px)}
 .mq-team thead button{min-height:34px}
 .mq-team tfoot{height:27px}
}
@media(max-width:370px),(min-width:701px) and (max-width:765px){
 .mq-team thead,.mq-team tbody th div{font-size:11px}
 .mq-team table{font-size:12px}
 .mq-team img{width:24px;height:24px}
 .mq-team tbody th div{padding-left:3px;gap:2px}
 .mq-recap .mq-result span,.mq-ledger summary{font-size:11px}
 .mq-recap .mq-result strong{font-size:15px}
 .mq-shop .mq-row{gap:4px}
 .mq-shop .mq-row strong{font-size:12px}
}
@media(max-height:660px){
 .mq-team thead button,.mq-team tfoot{min-height:25px;height:25px}
 .mq-team tbody th div{min-height:28px;padding-block:1px;font-size:11px}
 .mq-team img{width:24px;height:24px}
 .mq-team i{margin-top:1px;height:3px}
 .mq-ledger details{padding-top:3px}
 .mq-recap{gap:4px}
}

#cabinplay .mq-btn.mq-expand{background:linear-gradient(#fff6ca,#ffda78);color:#6c3814;border-color:#c38927;white-space:nowrap}
.mq-roles{display:flex;align-items:center;flex-wrap:wrap;font-size:12px}
.mq-roles .mq-tag{padding:3px 5px;font-size:11px}
.mq-profile small+small{color:#835834;font-size:10px;margin-top:0}
.mq-cap strong{white-space:nowrap}
.mq-recap .mq-result span{white-space:nowrap}
@media(max-width:880px){
 .mq-cap{gap:4px}
 .mq-cap strong{font-size:13px}
 #cabinplay .mq-cap .mq-btn{font-size:12px;padding:4px 6px}
}
@media(max-width:700px){
 .mq-panel.mq-shopping .mq-box:has(.mq-expand){display:block}
 #pc-content .mq-shopping .mq-box>:not(.mq-cap),.mq-shopping button[data-act=reroll]{display:none}
 .mq-shopping .mq-shop{padding-top:6px}
 .mq-roles .mq-tag{font-size:10px}
}
@media(max-width:380px){
 .mq-cap strong{font-size:12px}
 #cabinplay .mq-cap .mq-btn{font-size:11px;padding:3px 4px}
 .mq-recap .mq-result{gap:4px}
}
@media(max-height:820px){
 .mq-team tbody th div{min-height:clamp(30px,calc(10dvh - 42px),38px);padding-block:2px}
 .mq-team img{width:clamp(24px,calc(9dvh - 41px),32px);height:clamp(24px,calc(9dvh - 41px),32px)}
 .mq-recap{gap:5px}
 .mq-ledger details{padding-top:4px}
 .mq-team tr+tr{border-top:none;box-shadow:inset 0 1px #eddfc1}
 .mq-team table{border-spacing:0}
 .mq-team th,.mq-team td{padding-block:0}
}
@media(max-height:710px){
 .mq-team tbody th div{font-size:11px;min-height:28px;padding-block:1px}
 .mq-team img{width:24px;height:24px}
 .mq-team thead button,.mq-team tfoot{min-height:26px;height:26px}
 .mq-recap .mq-loot{padding-block:4px}
 .mq-recap .mq-loot small{display:none}
 .mq-teamline{padding-block:3px}
 .mq-recap .mq-result strong{font-size:15px}
 .mq-team i{height:3px;margin-top:1px}
}
@media(max-height:640px){
 .mq-recap .mq-result{font-size:11px;gap:4px}
 .mq-recap .mq-loot small{display:none}
 .mq-recap .mq-loot .mq-gift{transform:none;margin:0}
 .mq-recap .mq-loot{font-size:11px}
 .mq-recap .mq-loot b{font-size:12px}
 .mq-recap .mq-reason{font-size:11px}
 .mq-teamtabs{margin-bottom:4px}
 .mq-ledger summary{font-size:11px}
 .mq-team{border-radius:8px}
 .mq-recap{gap:4px}
}
@media(max-width:350px){
 #cabinplay .glevels{gap:3px}
 #cabinplay .glevels .mq-btn{padding-inline:4px}
 #cabinplay .mq-recap .mq-btn.tiny{font-size:10px}
 .mq-team small{font-size:9px}
 .mq-profile span small{font-size:9px;line-height:1.15}
 .mq-shop .mq-row strong{font-size:11px}
}
@media(max-height:605px){
 .mq-recap .mq-result{justify-content:space-between}
 .mq-teamline{padding-block:1px}
 .mq-scores{max-height:max(164px,calc(96dvh - 267px));overflow:auto;scrollbar-width:thin}
 .mq-scores .mq-team{overflow:visible}
 .mq-team thead{position:sticky;top:0;z-index:1}
}

#pc-content .mq-tile span{max-width:100%;overflow-wrap:anywhere;white-space:normal}
@media(min-width:701px) and (max-width:850px){
 #pc-content .mq-grid:not(.mq-short) .mq-tile{font-size:10px}
}
@media(max-width:375px),(min-width:701px) and (max-width:842px){
 #pc-content .mq-profile{display:flex;text-align:left;gap:2px}
 #pc-content .mq-profile img{width:23px;height:23px}
 #pc-content .mq-profile small{font-size:9px;line-height:1.15}
 #pc-content .mq-profile b{font-size:11px}
 .mq-offer{grid-template-columns:30% 1fr 56px}
 .mq-profile span{white-space:normal}
 .mq-cap,.mq-shop .mq-row{gap:3px}
 #cabinplay .mq-cap .mq-btn{font-size:11px;padding-inline:4px}
}
@media(max-height:620px) and (max-width:700px){
 .mq-map{width:min(100%,36dvh)}
 .mq-shopping .mq-shop{padding-block:0}
 .mq-shopping .mq-offer,.mq-shopping .mq-off{padding-block:2px;min-height:49px}
 .mq-shopping .mq-fine{padding:0;margin-top:1px}
}
@media(min-width:701px) and (max-height:520px){
 .mq-recap .mq-scores{max-height:max(132px,calc(97dvh - 245px))}
 #cabinplay:has(.mq-recap) .glevels{margin-bottom:5px}
 #cabinplay:has(.mq-recap) .gfoot{margin-top:6px}
}

#pc-content .mq-bank{display:inline-block;margin-left:11px;border-left:1px solid #fff6cb70;padding-left:11px;letter-spacing:0;font:700 13px/1.3 system-ui;color:#ffe39c;white-space:nowrap}
#pc-content .mq-lit{color:var(--pine);font-weight:700}
#pc-content .mq-budget{color:var(--pine);background:#e5f4d2;padding:7px 10px;border-radius:8px;font-weight:700}
#pc-content button.primary .mq-money{color:#fff3c6}
@media(max-width:480px){
 #cabinplay .glevels{gap:3px}
 #cabinplay .glevels button[data-level]{padding-inline:1px}
 #cabinplay .glevels button.cleared:after{position:absolute;font-size:8px;top:1px;right:1px}
 #cabinplay .glevels button.cleared{position:relative}
 #pc-content .mq-bank{margin-left:7px;padding-left:7px;font-size:11px}
}
@media(max-width:365px){
 #cabinplay .glevels .mq-btn{padding-inline:3px;font-size:10px}
 #cabinplay .glevels{gap:2px}
 .mq-map .mq-banner{font-size:10px;gap:3px;padding-inline:4px;white-space:nowrap}
 .mq-map .mq-banner i{display:none}
 .mq-map .mq-banner span{padding-inline:4px;font-size:10px}
}
@media(max-width:700px){
 .mq-recap:has(.mq-lit) .mq-team tbody th div{min-height:clamp(29px,4.85dvh,41px)}
 .mq-recap:has(.mq-lit){gap:4px}
}

@media(max-width:700px) and (max-height:670px){
 .mq-recap:has(.mq-trip) .mq-scores{max-height:max(142px,calc(96dvh - 335px));overflow:auto;scrollbar-width:thin}
 .mq-recap:has(.mq-trip) .mq-scores .mq-team{overflow:visible}
 .mq-recap:has(.mq-trip) .mq-team thead{position:sticky;top:0;z-index:1}
}
.mq-trip>div{margin-left:auto;color:var(--pine);font-size:13px;line-height:1.4}
.mq-trip label{display:inline-flex;align-items:center;gap:4px;min-height:26px;cursor:pointer;vertical-align:middle}
.mq-trip input{accent-color:var(--pine);margin:0;width:16px;height:16px;cursor:pointer}
@media(max-width:820px){
 .mq-recap .mq-trip{display:grid;grid-template-columns:auto 1fr;gap:0 9px;padding:4px 9px}
 .mq-trip .mq-gift{grid-row:1/3}
 .mq-trip>div{font-size:12px;margin:0}
 .mq-trip>div:only-child{grid-column:1/-1;text-align:center}
}
@media(max-width:370px){
 .mq-recap .mq-trip{gap:0 4px;padding:3px 5px}
 .mq-recap .mq-trip .mq-gift{margin:0;transform:none}
 .mq-trip>div{font-size:11px}
}

.mq-sum{font-size:12px;line-height:1.25;color:var(--brown)}
.mq-filter{gap:4px}
.mq-filter select{min-width:0;max-width:48%;margin-left:auto}
#cabinplay .mq-filter button{white-space:nowrap;flex:none}
@media(max-width:420px),(min-width:701px) and (max-width:810px){
 #cabinplay .mq-filter .mq-btn{padding-inline:5px;font-size:12px}
 #pc-content .mq-filter select{font-size:12px;padding:5px 2px}
 .mq-sum{font-size:11px}
}
/* The save list uses the same meadow and sprites as the board. */
dialog.cottage:has(.mq-runlist){width:min(512px,97vw)}
#cabinplay:has(.mq-runlist) .gfoot{margin-top:5px}
.mq-combat .mq-saves{display:none}
#cabinplay .gfoot .mq-saves{color:var(--pine);border-color:#91b479;background:#f0f8d7;box-shadow:0 2px #96b378}
#cabinplay .mq-unsaved,#cabinplay .gfoot .mq-unsaved{color:#9c3723;background:#fff1da}
.mq-shelfhead,.mq-filetop,.mq-filerow,.mq-file form,.mq-filecash{display:flex;align-items:center;gap:8px}
.mq-shelfhead{justify-content:space-between;margin:3px 2px 12px}
.mq-shelfhead strong{font-size:19px;letter-spacing:.04em}
.mq-stack{max-height:max(145px,calc(93dvh - 235px));overflow:auto;overscroll-behavior:contain;padding:0 2px 4px}
.mq-file{background:#fffbef;border:1px solid #d7a45c;box-shadow:0 2px #e6be79;border-radius:13px;padding:9px 12px 12px}
.mq-file+.mq-file{margin-top:10px}
.mq-filetop{margin-bottom:6px}
.mq-filetop b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px}
.mq-filetop small{margin-left:auto;white-space:nowrap}
#cabinplay .mq-filetop button{background:none;padding:3px;color:var(--pine);font-size:13px;border:none;box-shadow:none;flex:none}
.mq-filerow canvas{display:block;width:26%;height:auto;image-rendering:pixelated;border:1px solid #b38a44;border-radius:8px}
.mq-filerow>div{display:grid;gap:3px;font-size:13px}
.mq-filerow strong{color:var(--pine);font-size:16px}
#cabinplay .mq-filerow button{margin-left:auto}
.mq-filecash{gap:7px;white-space:nowrap}
.mq-filecash b{color:#b3383c}
#pc-content .mq-filecash .mq-money{font-size:13px;padding:1px 6px;gap:3px}
#pc-content .mq-filecash i{width:13px;height:13px}
.mq-file form{padding-top:10px}
.mq-file form span{margin-right:auto}
.mq-file input{flex:1;min-width:0;background:#fff;border:1px solid #c18d49;border-radius:7px;padding:6px;color:var(--brown);font:inherit;font-size:16px}
#cabinplay .mq-file [data-file=remove]{background:#a33925;color:white}
.mq-runlist>small{display:block;margin:9px 2px 2px;color:#815529;font-size:12px}
@media(max-width:430px){
 .mq-file{padding:7px 8px 9px}
 .mq-filetop b,.mq-filerow strong{font-size:14px}
 .mq-filerow{gap:6px}
 .mq-filerow canvas{width:24%;min-height:50px;object-fit:cover}
 #cabinplay .mq-filerow button{font-size:13px;padding-inline:8px}
}
@media(max-width:365px),(max-height:450px){
 #cabinplay .gfoot:has(.mq-saves){gap:4px}
 #cabinplay .gfoot:has(.mq-saves) button{padding-inline:5px;font-size:11px}
 #cabinplay .gfoot:has(.mq-saves) .gother{padding-inline:0}
 .mq-filecash{gap:4px}
 .mq-filerow>div,.mq-file form{font-size:12px}
 .mq-filerow canvas{width:21%}
 #cabinplay .mq-filerow button{padding-inline:5px;font-size:12px}
}
.mq-tactics{font-size:12px;line-height:1.35;color:#59442b}
.mq-plans{display:flex;align-items:center;gap:5px;margin-bottom:4px}
.mq-plans>strong{color:#754e28;font-size:13px}
#pc-content .mq-plans button{flex:1;display:flex;justify-content:center;align-items:center;gap:4px;border-radius:10px;padding:4px 1px;background:#fffbee;border:1px solid var(--ink);font-size:13px;line-height:1.3;font-weight:800;color:var(--ink);box-shadow:0 2px #48250818}
#pc-content .mq-plans [aria-pressed=true]{background:var(--ink);color:#fff;box-shadow:inset 0 0 0 2px #ffffff42,0 2px #4d2a0e45}
.mq-plans svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}
.mq-tactics em{font-weight:750;font-style:normal;color:#a53323}
#cabinplay .mq-trek{line-height:1.4;border-radius:12px;display:flex;gap:3px;flex-wrap:wrap;justify-content:space-between;width:100%;background:linear-gradient(117deg,#28595a,#334169 76%,#504373);color:#ffeace;border:2px solid #b98743;padding:10px 13px;box-shadow:0 3px #9b692a36;margin-bottom:12px;align-items:center;font-size:15px}
#cabinplay .mq-trek b{color:#ffde7e}
#cabinplay .mq-trek small{color:#fff}
#cabinplay .mq-map .mq-trek{padding:6px 11px;margin:4px 0 0;border-radius:6px 6px 11px 11px;font-size:14px}
@media(max-width:760px),(max-height:690px){
 .mq-tactics,.mq-plans>strong{font-size:11px}
 #pc-content .mq-plans button{font-size:12px;padding:2px 1px}
 .mq-plans svg{width:14px;height:14px}
 #cabinplay .mq-map .mq-trek{font-size:12px;padding:3px 9px}
 .mq-shopping .mq-tactics{display:none}
}
`;
// One small record per run. A failed write only affects the current browser tab.
const runKey='park.hut.petChess.run.v1.',temporary=new Map();
function runIds(){
 const ids=new Set(temporary.keys());
 try{
  for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);
   if(k?.startsWith(runKey)){
    const n=Number(k.slice(runKey.length));
    if(Number.isSafeInteger(n)&&n>0)ids.add(n)
   }
  }
 }catch{}
 return [...ids]
}
function readRun(id){
 if(temporary.has(id))return temporary.get(id);
 try{return localStorage.getItem(runKey+id)}catch{return null}
}
function writeRun(id,file){
 const raw=JSON.stringify(file);
 try{localStorage.setItem(runKey+id,raw);temporary.delete(id)}
 catch{temporary.set(id,raw)}
 return raw
}
// Ignore an unreadable slot without overwriting it or blocking other saves.
function validRun(s){
 const num=(n,a=0,b=1e7)=>Number.isInteger(n)&&n>=a&&n<=b;
 const array=(v,n,test)=>Array.isArray(v)&&v.length===n&&v.every(test);
 const training=r=>array(r,36,n=>num(n,1,6));
 const offer=n=>n==null||all.includes(n);
 const lineup=(v,min=72,cap=9)=>Array.isArray(v)&&num(v.length,1,cap)&&
  v.every(u=>all.includes(u.id)&&num(u.p,min,min+71)&&num(u.copies??1,1,6))&&
  new Set(v.map(u=>u.id)).size===v.length&&new Set(v.map(u=>u.p)).size===v.length;
 const a=s.trip,r=s.report;
 return num(s.level,0,trail)&&num(s.cleared,0,63)&&num(s.capacity,3,9)&&num(s.round,1)&&num(s.gold)&&num(s.wins,0,s.level===trail?1e7:goals[s.level])&&num(s.hp,0,3)&&
  (s.hand==null||array(s.hand,3,k=>num(k,0,plans.length-1))&&new Set(s.hand).size===3&&s.hand.includes(s.plan))&&
  lineup(s.team,72,s.capacity)&&lineup(s.foes,0)&&training(s.reserve)&&array(s.shop,4,offer)&&
  array(s.gear,6,g=>!g||num(g.rank,1,3)&&offer(g.owner))&&num(s.prize,-1,5)&&(s.prize<0||s.gear[s.prize])&&
  (!s.original||lineup(s.original))&&(!a||num(a.gold)&&num(a.capacity,3,9)&&training(a.reserve)&&
   (array(a.held,0,offer)||array(a.held,4,offer))&&(Array.isArray(a.squad)&&a.squad.length===0||lineup(a.squad,72,a.capacity)))&&
  (s.phase==='prep'||r&&['between','over'].includes(s.phase))&&
  (!r||(r.plan==null||num(r.plan,-1,plans.length-1))&&num(r.round,1)&&num(r.lamps)&&num(r.lit)&&/^\d+\.\d$/.test(r.time)&&['damage','taken','healing','cc'].includes(r.sort)&&
   (r.pay?['base','interest','total'].every(k=>num(r.pay[k])):s.phase==='over'&&(!r.won||s.level===gate))&&
   array(r.teams,2,side=>Array.isArray(side)&&num(side.length,1,9)&&side.every(u=>all.includes(u.id)&&num(u.star,1,3)&&
    ['damage','taken','healing','cc'].every(k=>Number.isFinite(u[k])))))
}

export function createSaves({root,t,board,load}){
 let id=0,raw=null,title='',last='',gear;
 const name=n=>t('Save ','存档 ')+String(n).padStart(2,'0');
 function reset(){id=0;title='';last='';raw=null;gear=null}
 function save(state){
  const json=JSON.stringify(state);
  if(last!==json){
   // If another tab changed this record, keep both versions.
   if(!id||readRun(id)!==raw){id=Math.max(0,...runIds())+1;title=''}
   raw=writeRun(id,{title,time:Date.now(),state});last=json;gear=state.gear
  }
  const key=root.querySelector('.mq-saves');
  key.textContent=temporary.has(id)?t('Unsaved','仅本页有效'):name(id);
  key.setAttribute('aria-label',key.textContent+(title?' · '+title:'')+t(' · Switch saves',' · 切换存档'));
  key.classList.toggle('mq-unsaved',temporary.has(id))
 }
 function show(first=false){
  const slots=runIds(),items=[];
  let damaged=false;
  for(const n of slots){
   try{
    const data=readRun(n),file=JSON.parse(data);
    if(!validRun(file.state)||typeof file.title!=='string'||!Number.isFinite(file.time))throw Error();
    items.push({n,data,file})
   }catch{damaged=true}
  }
  if(first&&!slots.length){
   // Migrate pre-save equipment into the first adventure only.
   try{gear=JSON.parse(localStorage.getItem('park.hut.meadow.gear.1'))}catch{}
   return false
  }
  items.sort((a,b)=>b.file.time-a.file.time||b.n-a.n);
  artwork();
  root.closest('dialog')?.classList.remove('mq-combat');
  board('','',`<style>${styles}</style><div id="pc-content" class="mq-runlist">
   <div class="mq-shelfhead"><strong>${t('Saved runs','闯关存档')}</strong>
    <button type="button" class="mq-btn green" data-file="new">＋ ${t('New save','新建存档')}</button></div>
   <button type="button" class="mq-trek" data-file="trek"><span><b>${t('Endless trek','无尽远征')}</b> · ${t('New save','新开档')}</span><small>${t('A boss every 3 waves','每三波挑战首领')} ›</small></button>
   <div class="mq-stack"></div>
   <small role="status">${t('Autosaved in this browser. A new save keeps older runs.','进度自动保存在当前浏览器。新建存档会保留旧档。')}</small>
  </div>`);
  root.querySelector('.glevels').remove();root.querySelector('#gagain').remove();
  const box=root.querySelector('.mq-runlist'),stack=box.querySelector('.mq-stack');
  const notice=box.querySelector('small[role=status]');
  const warn=()=>{notice.className='mq-unsaved';notice.textContent=t('Storage unavailable. Unsaved runs last only on this page.','浏览器无法保存，标注「仅本页有效」的进度将在刷新后丢失。')};
  if(damaged)notice.textContent=t('A damaged save was left untouched.','有存档暂时无法读取，已保留原记录。');
  if(temporary.size)warn();
  box.querySelector('[data-file=new]').onclick=()=>{reset();load()};
  box.querySelector('[data-file=trek]').onclick=()=>{reset();load(null,trail)};
  if(!items.length)stack.textContent=t('Start a new adventure!','新建存档，开始一段冒险吧！');
  for(const {n,data,file} of items){
   const s=file.state,d=new Date(file.time),tmp=temporary.has(n);
   const two=n=>String(n).padStart(2,'0');
   const when=(d.getMonth()+1)+'/'+d.getDate()+' '+two(d.getHours())+':'+two(d.getMinutes());
   const node=document.createElement('section');node.className='mq-file';
   const label=file.title||name(n),finish=s.phase==='over';
   const place=s.level===trail?t('Endless trek','无尽远征'):(s.level+1)+' · '+t(...levels[s.level].split('|'));
   const progress=finish?s.hp?t('Cleared','已通关'):t('Retry','挑战结束'):t('Round '+s.round,'第 '+s.round+' 回合');
   node.innerHTML=`<div class="mq-filetop"><b></b><small class="${tmp?'mq-unsaved':''}">${tmp?t('Unsaved','仅本页有效'):when}</small>
    <button type="button" data-file="manage">${t('Edit','管理')}</button></div>
    <div class="mq-filerow"><canvas width="114" height="72" aria-hidden="true"></canvas>
     <div><strong>${place}</strong><span>${progress} · ${t('Wins','胜场')} ${s.wins}${s.level===trail?'':'/'+goals[s.level]}</span>
     <span class="mq-filecash"><span class="mq-money"><i></i>${s.gold}</span>${t('Slots','上阵')} ${s.team.length}/${s.capacity} <b>♥ ${s.hp}</b></span></div>
     <button type="button" class="mq-btn ${stack.childElementCount?'':'green'}" data-file="open">${finish&&!s.hp?t('Review','战报'):t('Resume','继续')} ›</button></div>`;
   stack.append(node);
   const el=q=>node.querySelector(q);
   el('b').textContent=label;
   const c=el('canvas').getContext('2d');
   c.drawImage(vista,112,2,114,72,0,0,114,72);
   const trio=s.team.slice(0,3);
   trio.forEach((u,j)=>{
    const x=43+30*(j-(trio.length-1)/2),y=j%2?40:36;
    c.fillStyle='#30572060';c.fillRect(x+4,y+24,20,3);
    c.drawImage(sheet,sheetX(u.id),sheetY(u.id),cellSize,cellSize,x,Math.round(y+13-26*silhouette[u.id].foot),26,26)
   });
   function current(){
    if(readRun(n)===data)return true;
    show();return false
   }
   el('[data-file=open]').onclick=()=>{
    if(!current())return;
    id=n;raw=data;title=file.title;last=JSON.stringify(s);gear=s.gear;load(s)
   };
   const manage=el('[data-file=manage]');
   manage.onclick=()=>{
    if(el('form')){el('form').remove();return}
    const form=document.createElement('form');node.append(form);
    form.innerHTML=`<input aria-label="${t('Save name','存档名称')}" maxlength="16" autocomplete="off">
     <button type="submit" class="mq-btn tiny green">${t('Save','保存')}</button>
     <button type="button" class="mq-btn tiny" data-file="delete">${t('Delete','删除')}</button>`;
    const input=el('input');input.placeholder=name(n);input.value=file.title;input.focus();
    form.onsubmit=e=>{
     e.preventDefault();
    if(current()){file.title=input.value.trim().slice(0,16);writeRun(n,file);show()}
    };
    el('[data-file=delete]').onclick=()=>{
     form.onsubmit=e=>e.preventDefault();
     form.innerHTML=`<span>${t('Delete this save permanently?','永久删除这份存档？')}</span>
      <button type="button" class="mq-btn tiny">${t('Cancel','取消')}</button>
      <button type="button" class="mq-btn tiny" data-file="remove">${t('Delete','确认删除')}</button>`;
     el('form button').onclick=()=>form.remove();
     el('[data-file=remove]').onclick=()=>{
      if(!current())return;
      try{if(!tmp)localStorage.removeItem(runKey+n);temporary.delete(n);show()}catch{notice.textContent=t('Could not delete.','删除失败，已保留存档。')}
     }
    }
   }
  }
  return true
 }
 return {save,reset,show,gear:()=>gear}
}
export function mount({root,t,level,demo=false,trip,resume,files,cleared,quiet,act,board,result,delay,stopTimers,stampTrip=()=>{}}){
 artwork();
 const $=q=>root.querySelector(q);
 const tr=s=>t(...s.split('|')), name=(id,foe=false)=>!foe&&id===15&&endless()&&wins>=3?t('Star fox','星尾狐'):tr(label[id]), icon=(id,sz='')=>`<img alt="" class="mq-pet ${sz}" src="${tiles[id]}">`;
 const duo=i=>`<span class="mq-duo">${icon(links[i][0])}${icon(links[i][1])}</span>`;
 const badge=(txt,bg='')=>`<span class="mq-tag" style="--tag:${bg||'#327658'}">${txt}</span>`;
 const button=(k,txt,cs='',off=false)=>`<button type="button" class="mq-btn ${cs}" data-act="${k}" ${off?'disabled':''}>${txt}</button>`;
 const coin=n=>`<span class="mq-money"><i></i>${n}</span>`;
 const endless=()=>!practice&&level===trail;
 // A fork belongs to the settled round. Its two roads survive a reload.
 // A chosen elite challenge lasts only until the next settlement.
 let elite=level===trail&&resume?.elite===true;
 const risk=()=>endless()&&elite?1.14:1;
 function fork(){
  const roads=[0,1,2];
  if(gear.some(g=>!g||g.rank<3))roads.push(3);
  if(hp<3)roads.push(4);
  const left=randomItem(roads),right=randomItem(roads.filter(k=>k!==left));
  return [left,right]
 }
 function forkPanel(){
  const roads=report.roads;
  if(!Array.isArray(roads)||roads.length!==2||!roads.every(k=>Number.isInteger(k)&&k>=0&&k<5))return '';
  const posts=[
   [t('Creek','溪边小路'),t('Find 2 gold','捡到 2 金币'),'#e0f3e4','M4 4q23 2 7 7T17 21m-9-5H2m17-9h4'],
   [t('Elite pass','精英山隘'),t('Next foe +14% ATK & HP. Win for 6 gold and rare gear.','下场敌军攻、血 +14%，赢得 6 金币和稀有装备。'),'#ffdfcc','M3 20 10 6l4 7 3-4 5 11ZM10 5V1l5 2-5 1'],
   [t('Fortune tree','许愿树'),t('Draw 1, 3 or 5 gold','随机获得 1、3 或 5 金币'),'#f2e4ff','M12 2 9 8l-6 2 5 5-1 7 5-4 6 4-2-7 6-5-7-2Z'],
   [t('Forge','山谷铁匠铺'),t('Spend 4 gold to gain or level up gear','花 4 金币获得或升级一件装备'),'#ffedb9','M6 2h10l5 5-5 5-5-5L3 16l5 5 7-10'],
   [t('Camp','篝火营地'),t('Recover one heart','恢复一颗爱心'),'#ffe1e3','M12 21C-9 7 7-3 12 7 17-3 33 7 12 21Z']
  ];
  return `<div class="mq-fork"><b>${t('Choose a path','选择下一段路')} · +${coin(report.pay.total)}</b>
   <div>${roads.map(k=>{
    const [name,tip,color,path]=posts[k];
    return `<button data-act="way:${k}" style="--road:${color}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><b>${name}</b><span>${tip}</span></button>`
   }).join('')}</div></div>`
 }
 function diary(){
  if(!endless()||!Array.isArray(report?.path))return "";
  const [k,i]=report.path;let note="";
  if((k===0||k===2)&&Number.isInteger(i))note=t(k===0?"Creek":"Fortune tree",k===0?"溪边小路":"许愿树")+" +"+i+t(" gold"," 金币");
  if(k===3&&Number.isInteger(i)&&gear[i])note=t("Forge · ","铁匠铺 · ")+tr(gearNames[i])+" "+gearText(i)+t(" · Equip in Gear"," · 在装备栏穿戴");
  if(k===4)note=t("Camp · +1 heart","营地 · 恢复一颗爱心");
  return note?'<div class="mq-diary">'+note+'</div>':""
 }
 function takeRoad(k){
  if(!endless()||phase!=='between'||!report?.roads?.includes(k))return;
  const paid=report.pay.total;
  if(k===3&&gold+paid<4)return;
  elite=k===1;
  if(k===0||k===2){
   const n=k===0?2:randomItem([1,3,5]);
   gold+=n;report.path=[k,n]
  }else if(k===3){
   const gift=loot();
   if(gift>=0){
    gold-=4;
    report.path=[k,gift]
   }
  }else if(k===4){
   hp=Math.min(3,hp+1);report.path=[k]
  }
  next()
 }
 function settleTrail(){
  const boss=game.boss>=0;
  if(won){
   stampTrip(boss?'star':'friend');
   if(elite){
    const gift=loot();
    report.pay.total+=6;
    if(gift>=0){
     gear[gift].rank=Math.max(2,gear[gift].rank);
     report.rare=gift
    }else report.pay.total+=3
   }
   if(boss&&wins===3){
    reserve[15]=Math.max(3,reserve[15]);
    const fox=has(15);if(fox)fox.copies=reserve[15]
   }
   report.roads=fork()
  }
  if(elite)report.elite=true;
  elite=false
 }
 function trailNote(){
  const lines=[];
  if(report.elite&&report.won){
   const k=report.rare;
   lines.push(Number.isInteger(k)&&gear[k]?t('Elite · +6 gold · ','精英战 · 结算已含 6 金币奖励 · ')+tr(gearNames[k])+' '+gearText(k):t('Max gear · +9 gold','装备已满级 · 结算已含 9 金币奖励'))
  }
  if(report.won&&report.boss>=0)lines.push(t('Star fox joins your town!','星尾狐已抵达小镇！')+(wins===3?t(' Deploy ★★ Star fox to heal two allies.',' 可在选将中上阵至少两星的星尾狐，狐火能治疗两位伙伴。'):''));
  else if(report.won&&wins===1)lines.push(t('Buddy unlocked in Town keepsakes.','可在小镇纪念册领取散步伙伴。'));
  return lines.length?'<div class="mq-diary">'+lines.join('　')+'</div>':''
 }

 const peak=()=>endless()?chief(wins):-1;
 let hand,plan;
 function dealPlan(){
  hand=draft();plan=hand.find(i=>i<2&&team.some(u=>affected(i,u.p)))??hand[2]
 }
 const levelName=()=>endless()?t('Trek · Wave '+(wins+1),'远征 · 第 '+(wins+1)+' 波'):practice?t('Practice','自由演练'):tr(levels[level]);
 const bestPrefix='park.hut.petChess.best.';
 const bestKey=bestPrefix+(level<court?'v1.':'v2.')+level;
 let gear=Array(6).fill(null),top=0;
 try{
  const g=files?files.gear():JSON.parse(localStorage.getItem('park.hut.meadow.gear.1'));
  const owners=new Set();
  if(Array.isArray(g))gear=gear.map((_,i)=>{
   if(!Number.isInteger(g[i]?.rank)||g[i].rank<1)return null;
   let owner=g[i].owner;if(!all.includes(owner)||owners.has(owner))owner=null;else owners.add(owner);
   return {owner,rank:Math.min(3,g[i].rank)}
  });
  top=+localStorage.getItem(bestKey)||0;
  if(level===gate&&!top){
   top=+localStorage.getItem(bestPrefix+'v1.4')||0;
   if(top)localStorage.setItem(bestKey,String(top))
  }
 }catch{}
 function own(id){return gear.findIndex(a=>a?.owner===id)}
 function equip(i,id){
  if(!gear[i])return;
  const previous=own(id);
  if(previous>=0)gear[previous].owner=null;
  gear[i].owner=id
 }
 const giftIcon=i=>`<span class="mq-gift g${i}" aria-hidden="true"></span>`;
 function gearText(i){
  const rank=gear[i]?.rank||1;
  return tr(gearInfo[i])+' +'+gearInc[i]*rank+([3,4].includes(i)?'%':'')
 }
 function loot(){
  const fresh=all.slice(0,6).filter(i=>!gear[i]),pool=all.slice(0,6).filter(i=>!(gear[i]?.rank>=3));
  if(!pool.length)return -1;
  const i=randomItem(fresh.length?fresh:pool);gear[i]={rank:(gear[i]?.rank||0)+1,owner:gear[i]?.owner??null};return i
 }
 let shopping=false,practice=false,qty=3,team=[],foes=[],gold,hp,wins,round,shop,locked,reserve,notice='',tab='',choice=0,chosenGear=0;
 let report=null,capacity=3,original=null,keepTeam=true,zone=null;
 // A stage boundary pays exactly once, like any other round. Copy the prep
 // state, never the damaged combat units. Retrying reads the same snapshot.
 const initialGold=trip?.gold??startingGold[level],initialSlots=trip?.capacity??3;
 function pack(){
  const line=level+1===gate?[]:keepTeam?team:deal(level+1,capacity,reserve,team);
  return {gold:gold+report.pay.total,capacity,reserve:reserve.slice(),held:locked?shop.slice():[],
   squad:line.map(({id,p})=>({id,p}))}
 }
 const required=minSlots[level];
 const warmup=()=>!practice&&capacity<required;
 const income=()=>payout(gold,practice||warmup());
 const cost=()=>slotPrices[capacity-3];
 const ready=()=>affordable(capacity,gold,required);
 const short=()=>warmup()&&gold<cost();
 function opponents(){
  const next=rivals(level,round,practice?qty:short()?capacity:0,foes,wins);
  return trip&&!practice&&!short()&&Math.random()<.5?arrange(next,true):next
 }
 const opposingPower=()=>rivalPower(level,round,practice||short(),wins)*risk();
 const lampsBonus=n=>t('ATK +'+n*lampAtk+'% · Shield '+n*lampShield+'%','攻击 +'+n*lampAtk+'% · 护盾 '+n*lampShield+'%');
 function expand(){
  if(capacity===9)return '';
  return button('expand',t('Slots '+(capacity+1),'扩至'+(capacity+1)+'人')+' '+coin(cost()),'tiny mq-expand',gold<cost())
 }
 let phase='prep',pick=null,aim=null,game=null,prize=-1,speed=1,paused=false,cut=null,progress=0,frame=0,feed=[],won=false;
 const final=()=>!practice&&level===gate;
 const has=id=>team.find(u=>u.id===id),active=()=>conditions(team,level,practice,wins);
 const clearPick=()=>{pick=null;aim=null;notice=''};
 function addHero(id,p=aim){
  if(team.length>=capacity||has(id))return;
  const pos=p>=72&&p<144&&!team.some(u=>u.p===p)?p:slot(team,id,final());
  team.push(piece(id,pos,reserve[id]));clearPick()
 }
 function removeHero(id){if(team.length<=1)return;team=team.filter(v=>v.id!==id);clearPick()}
 // Read-only showcase. No campaign save is created just for viewing the new pieces.
 function wildLineup(){
  qty=9;
  const ids=[6,0,1,31,9,2,28,27,14];
  const spots=[77,74,81,91,101,121,125,130,105];
  team=ids.map((id,j)=>piece(id,spots[j],reserve[id]));
  const others=shuffle([12,30,17,7,18,19,5,25,23,11,24]).slice(0,4);
  others.push(...shuffle([3,8,10,15,16,20,21,26,32,33,34]).slice(0,5));
  const positions=[50,53,57,43,26,29,33,13,22];
  foes=others.map((id,j)=>piece(id,positions[j]));
  shop=[...new Set([6,1,9,31,0,...ids])].filter(id=>reserve[id]<6).slice(0,4);
  while(shop.length<4)shop.push(null);
  locked=false;choice=6;group=-1;tab='';shopping=false;clearPick()
 }

 function fresh(){
  stopTimers();shopping=false;phase='prep';tab='';game=null;report=null;prize=-1;cut=null;paused=false;
  wins=0;hp=3;round=1;gold=practice?10:initialGold;locked=false;team=[];original=null;clearPick();
  capacity=practice?9:initialSlots;
  reserve=!practice&&trip?trip.reserve.slice():Array(36).fill(1);
  if(practice||final()){
   for(const id of practice?[0,6,17]:[0,8,15])addHero(id)
  }else if(trip?.squad.length){
   for(const {id,p} of trip.squad)addHero(id,p)
  }else team=deal(level,capacity,reserve);
  dealPlan();
  foes=opponents();
  shop=shopRoll(team,true,practice?[]:trip?.held||[],reserve,capacity);
  if(practice)shop=[12,...shop.filter(q=>q!==12)].slice(0,4);
  if(demo&&practice){
   reserve[6]=6;wildLineup()
  }else choice=team[0].id;
  render()
 }
 function meta(){
  return `<div class="mq-meta">${practice?`<b>${t('Enemy size','对方人数')}</b>${button('less','−','tiny',qty<=1)}<b>${qty}</b>${button('more','+','tiny',qty>=9)}${button('wild','9v9','tiny green')}`:
    `<b>${t('Round '+round,'第 '+round+' 回合')}</b><span class="mq-lives" aria-label="${t('Lives','生命')} ${hp}">${'♥'.repeat(hp)}<i>${'♥'.repeat(3-hp)}</i></span><b>${endless()?t('Best','最高')+' '+top:t('Wins','胜场')+' '+wins+'/'+goals[level]}</b>`}<span class="mq-desktop">${coin(gold)}</span>${button('store',(shopping?t('Lineup','返回阵容'):t('Shop','训练铺'))+' '+coin(gold)+' ›','tiny mq-mobile')}</div>`
 }
 function instruction(){
  if(warmup()&&ready().price){
   const intro=level===court?t('Match the gold tiles to light lamps.','按金格上的职业点灯。'):final()?t('Solve the seal on the gold tiles.','按线索站满九星阵。'):'';
   return intro+t('Unlock '+required+' slots, then add pets for free in Heroes.','扩至 '+required+' 人，点「选将」免费上阵。')
  }
  if(warmup())return t('Expand to '+required+' slots to challenge. Warm-ups cost no hearts.','扩至 '+required+' 个位置可挑战本关。筹备战赚金币，不扣爱心。');
  if(practice)return t('Try stars in Heroes. 9v9 resets practice squads only.','点「选将」试星级。「9v9」重排演练阵容，不改存档。');
  if(endless()&&elite)return t('Elite · Enemy ATK & HP +14%. ','精英战 · 敌方攻击和生命 +14%。')+(peak()>=0?tr(threats[peak()]):t('Win for 6 gold and rare gear.','赢得 6 金币和稀有装备。'));
  if(endless())return peak()>=0?tr(threats[peak()]):t('Defeat wave '+(wins+1)+'. Boss at wave '+(wins+3-wins%3)+'.','击败第 '+(wins+1)+' 波敌人。第 '+(wins+3-wins%3)+' 波将有首领出战。');
  if(level===0){
   const duo=active().combo[0],pair=duo&&links[duo.i];
   return (pair?name(pair[0])+' + '+name(pair[1])+' · '+tr(pair[3]):t('Deploy a pair','从选将中搭配一对伙伴'))+t('. Tap pet, then tile.','。点英雄再点下半区格子换位。')
  }
  if(level===1)return t('Put an archer behind a guard. Win twice before losing 3.','前排放守卫，后排放射手。失去三颗心前赢下两场。');
  const rule=active(),ok=rule.ok;
  if(level===2)return (rule.types.has(0)?'✓ ':'○ ')+tr(types[0])+'  '+(rule.types.has(1)?'✓ ':'○ ')+tr(types[1])+t(' · Cast both to clear the fog.',' · 两种合体技均释放才可破雾。');
  if(level===towers)return t('Faction ','同阵营 ')+Math.min(4,Math.max(...rule.house))+'/4 · '+t('job ','同职业 ')+Math.min(6,Math.max(...rule.job))+'/6';
  if(level===court){
   const next=rule.lights.find(l=>!l.on);
   const threat=tr(links[lamps[wins][2]][3]);
   return t('Facing ','对手 · ')+threat+'　'+t('Lamps ','点灯 ')+rule.count+'/'+rule.lights.length+'<br>'+
    (next?t('Move a '+tr(jobs[next.job])+' to its gold tile.','把'+tr(jobs[next.job])+'移到标有该职业的金格。'):lampsBonus(rule.count))
  }
  if(team.length<9)return t('Stars '+team.length+'/9 · Fill free slots in Heroes.','九星阵 '+team.length+'/9 · 点「选将」免费补齐，按线索布阵。');
  const check=seal(team);
  return ok?t('The seal fits. Start the battle!','九星就位，开战破阵！'):t('Stars ','九星候选 ')+check.filled+'/9 · '+t('Lines ','行列 ')+(check.hs+check.js)+'/12 · '+t('Clues ','线索 ')+check.hints+'/3'
 }
 function hint(){
  const activeZone=zone&&!practice&&!warmup();
  const n=activeZone?team.filter(u=>inEcho(u.p,zone)).length:0;
  const good=active().ok&&!n;
  let tip=notice||instruction();
  if(activeZone){
   const action=n?t(n+' at risk',n+' 只在险区'):t('✓ All clear','✓ 全部避开');
   const fire=t('Red −'+flamePct+'% HP','红列扣血 '+flamePct+'%');
   const ice=t('Blue freezes '+freezeSec+'s','蓝行冰冻 '+freezeSec+' 秒');
   tip+='<br>'+[zone.x>=0&&fire,zone.y>=0&&ice,action].filter(Boolean).join(' · ')
  }
  return `<button type="button" class="mq-hint ${good?'':'locked'}" data-act="rules"><span>${tip}</span><b>${t('Tips','线索')} ›</b></button>`
 }
 function header(){
  const play=phase!=='prep';
  const a=play?living(game,0).length:team.length,d=play?living(game,1).length:foes.length;
  return `<div class="mq-banner"><b><i></i>${levelName()}</b><span>${t('Team','我方')} ${a}</span><em>VS</em><span>${t('Rival','对手')} ${d}</span></div>`
 }
 function arena(){
  return `<div class="mq-map">${header()}<canvas tabindex="0" role="application" aria-label="${t('12 by 12. Use arrow keys and Enter to move.','十二乘十二棋盘。可用方向键和回车键移动。')}" width="896" height="${phase==='fight'?896:980}"></canvas>${phase==='prep'&&!practice&&level===0?button('trail','<b>✦ '+t('Endless trek','无尽远征')+'</b><small>'+t('Pick a path · Boss every 3 waves','胜后选路 · 每三波挑战首领')+' ›</small>','mq-trek'):''}</div>`
 }
 function lineup(){
  const {combo,house,job}=active(),list=[];
  const pill=(name,n,detail,tint)=>`<span class="mq-tag" style="--tag:${tint}">${name} ${n}<span> · ${detail}</span></span>`;
  job.forEach((n,j)=>{
   if(n>=3)list.push(pill(tr(jobs[j]),n,tr(jobStat[j])+' +'+byJob(n,j)+'%','#88512b'))
  });
  house.forEach((n,j)=>{
   if(n>=3)list.push(pill(tr(houses[j]),n,tr(campStat[j])+' +'+rates[j]+'%',colors[j]))
  });
  if(list.length>2){
   list.length=0;
   list.push(badge(t('Jobs ','职业 ')+job.filter(n=>n>=3).length,'#88512b'),badge(t('Factions ','阵营 ')+house.filter(n=>n>=3).length))
  }
  if(combo.length===1&&list.length<=1){
   const v=combo[0];list.push(`<span class="mq-pair" style="--tag:${tints[v.type]}">${duo(v.i)}${tr(links[v.i][3])}</span>`)
  }else if(combo.length)list.push(badge(t('Duos ','双人技 ')+combo.length,'#8454a3'));
  if(!list.length){
   const best=Math.max(...job),j=job.indexOf(best);
   list.push(`${tr(jobs[j])} ${best}/3 · ${tr(jobStat[j])} +${byJob(3,j)}%`)
  }
  return `<button type="button" class="mq-chips" data-act="links">${list.join('')}<strong>${t('Details ›','加成 ›')}</strong></button>`
 }
 function detail(){
  if(!pick)return lineup();
  const u=stats(pick,synergy(pick.side?foes:team),pick.side?[]:gear,pick.side?opposingPower():1);
  if(endless()&&pick.side&&pick.id===foes[0].id)crown([u],wins);
  return `<div class="mq-selected">${icon(u.id)}<span><b>${name(u.id,pick.side)} ${'★'.repeat(u.star)}</b> ${tr(jobs[u.job])} · ${tr(houses[u.house])} · ${tr(skills[u.id])}<br>
   ♥ ${u.hp}　${t('ATK','攻')} ${u.atk}　${t('Range','射程')} ${u.range} · ${t('In range ','射程内 ')}${(pick.side?team:foes).filter(v=>dist(pick.p,v.p)<=u.range).length}${t('',' 只')}</span>
   ${button('details',t('Info','详情'),'tiny')}${pick.side?'':button('bench',t('Bench','下阵'),'tiny',team.length===1)}${button('unpick','×','tiny')}</div>`
 }
 const styleOf=id=>hero[id].range===1?t('Melee','近战'):t('Ranged','远程');
 function portrait(u){
  const c=document.createElement('canvas');c.width=c.height=128;
  const ctx=c.getContext('2d'),size=bodySize(u.id,u.star)/36*124;
  ctx.translate(64,64);ctx.imageSmoothingEnabled=true;
  drawAnimal(ctx,u.id,size,u.star);
  return `<img alt="" class="mq-pet" src="${c.toDataURL()}">`
 }
 const addStat=(u,next,key)=>`<b>${u[key]}</b>${next?`<i>+${next[key]-u[key]}</i>`:''}`;
 const change=(a,b)=>a+(b!=null&&b!==a?'→'+b:'');
 // All figures are derived from the same rounded stats and spell as the simulation.
 function skillText(u,next){
  const {kind,n,power,radius,duration,pulse}=spell(u),up=next?spell(next):null;
  const x=change(power,up?.power),sec=duration/10;
  switch(kind){
   case 'rush':return t('Shield 2 × '+x+' · rush 3s','2 人盾 '+x+' · 疾跑 3 秒');
   case 'spines':return t('2 tiles · '+x,'2 格群伤 '+x);
   case 'shell':return t('Shield 3 × '+x,'就近 3 人盾 '+x);
   case 'pool':{
    const first=change(power-2*pulse,up?up.power-2*up.pulse:null);
    return t('Heal '+first+' + 2 × ('+change(pulse,up?.pulse)+')','首疗 '+first+' · 续疗 ('+change(pulse,up?.pulse)+') × 2')
   }
   case 'rend':return t('3 strikes × '+x,'单体 3 击各 '+x);
   case 'brood':return t('3 heals · '+x+' each','3 人分次各回 '+x);
   case 'roar':return t('Stun ','眩晕 ')+change(radius,up?.radius)+t(' tiles / ',' 格 · ')+change(sec,up?up.duration/10:null)+t('s',' 秒');
   case 'cover':return t('Shield '+n+' × '+x,n+' 人护盾 '+x);
   case 'bound':case 'bash':return (u.id===30?t('Shove · ','击退 · '):'')+t('Stun '+sec+'s · '+x,'晕 '+sec+' 秒 · 伤 '+x);
   case 'sweep':return t('Sweep '+n+' tiles · '+x,n+' 格群伤 '+x);
   case 'drain':return t('Drain '+x,'伤害与回血各 '+x);
   case 'leap':return t((u.id===23?'Isolated':u.id===29?'Farthest':'Weakest')+' · '+x,(u.id===23?'追猎落单':u.id===29?'突袭最远':'突袭弱敌')+' '+x);
   case 'chirp':case 'volley':return t('Extra ','追射 ')+n+t(' × ',' 发各 ')+x;
   case 'scatter':return t('Hit '+n+' × '+x,n+' 目标各 '+x);
   case 'snipe':return t('Finish · '+x,'狙击弱敌 '+x);
   case 'bind':return (u.id===33?t('Cluster · ','密集处 · '):'')+t('Freeze '+sec+'s · '+x,'群冻 '+sec+' 秒 · 伤 '+x);
   case 'chill':case 'frost':return t('Slow 2s · '+x,'群体减速 2 秒 · 伤 '+x);
   case 'siphon':return t('Heal ','治疗 ')+x+(endless()&&wins>=3?' + '+change(Math.round(power/2),up?Math.round(up.power/2):null):'');
   case 'mist':return t('Slow 2s + heal ','减速 2 秒 · 治疗 ')+x;
   case 'mend':return t('Cleanse '+n+' × '+x,'净化 '+n+' 人 · 治疗 '+x);
   default:return t('Heal '+n+' × '+x,'治疗 '+n+' 人各 '+x)
  }
 }
 function preview(id){
  const copies=reserve[id],owned=has(id);
  const blocked=!owned&&team.length>=capacity;
  const full=blocked&&capacity===9;
  const set=owned?team:full?[piece(id,-1)]:[...team,piece(id,-1)];
  const sy=synergy(set);
  const value=n=>stats(piece(id,-1,n),sy,gear);
  const u=value(copies),next=copies>=6||full?null:value(copies+1);
  return {u,next,blocked,owned:!!owned,copies,sy}
 }
 function storeCard(id,i){
  if(id==null)return `<div class="mq-off">✓ ${t('Trained','训练完成')}</div>`;
  const {u,next,blocked,owned,copies}=preview(id);
  const up=next&&next.star>u.star;
  const msg=blocked?capacity<9?t('Expand','需扩位'):t('Full','满员'):!next?t('Max','已满星'):up?t('To ','升至 ')+next.star+'★':owned?t('Train','训练')+` ${copies}→${copies+1}`:t('Hire +1','招募 +1');
  const detail=skillText(u,next);
  const role=tr(jobs[u.job]),label=name(id),kind=styleOf(id);
  return `<div class="mq-offer ${up?'rise':''}" style="--tag:${colors[u.house]}">
   <button type="button" class="mq-profile" data-act="inspect:${id}" aria-label="${label} · ${tr(houses[u.house])} · ${kind}${role} · ${t('Details','查看详情')}">
    ${icon(id)}<span><b>${label}</b><small>${kind} · ${role}</small><small>${tr(houses[u.house])}${t('','阵营')}</small></span></button>
   <div class="mq-compare"><span>${t('ATK','攻<span class="mq-long">击</span>')} ${addStat(u,next,'atk')}</span><span>${t('HP','血<span class="mq-long">量</span>')} ${addStat(u,next,'hp')}</span>
    <small><b>${tr(skills[id])}</b> ${detail}</small></div>
   <button type="button" class="mq-train" data-act="buy:${i}" ${!blocked&&next&&gold>=3?'':'disabled'} aria-label="${label} · ${msg}${next&&!blocked?t(' · 3 gold',' · 3 金币'):''}"><b>${msg}</b>${next&&!blocked?coin(3):''}</button></div>`
 }
 function startButton(){
  const pay=income();
  if(warmup()){
   const {slots,price}=ready();
   if(price)return button('ready',t('Expand to '+slots+' slots','一键扩至 '+slots+' 人')+'　'+coin(price),'primary');
   return button('battle',t('Warm-up','筹备战')+'　+'+coin(pay.total),'primary')
  }
  const last=!endless()&&wins+1>=goals[level];
  const lastTip=level===gate?t('Win to clear','获胜即通关'):t('Next stage · '+(gold+pay.total)+' gold','下关 '+(gold+pay.total)+' 金币');
  const bank=practice?'':`<small class="mq-bank">${last?lastTip:t('Next interest','下轮利息')+' +'+pay.interest}</small>`;
  return button('battle',t('Start battle','开始战斗')+bank,'primary')
 }
 function planCards(){
  if(warmup())return '';
  const n=plan===2?active().combo.length:team.filter(u=>affected(plan,u.p)).length;
  const count=plan>2?'':n?'<b>'+n+t(plan===2?' pairs':' pets',plan===2?' 组':' 只')+' · </b>':'<em>'+t(plan===2?'Pair required':'Empty rows',plan===2?'还没有搭档':'对应排无人')+' · </em>';
  const choices=hand.map(k=>`<button type="button" style="--ink:${plans[k][2]}" data-act="plan:${k}" aria-pressed="${plan===k}" aria-label="${tr(plans[k][0])} · ${tr(plans[k][1])}"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="${plans[k][3]}"/></svg>${tr(plans[k][0])}</button>`).join('');
  return `<div class="mq-tactics"><div class="mq-plans"><strong>${t('Tactic','本轮战术')}</strong>${choices}</div><div aria-live="polite">${count}${tr(plans[plan][1])}</div></div>`
 }
 function prep(){
  const multi=practice||!final();
  const tip=t('Green shows gains · 3 copies → 2★ · 6 → 3★','绿色为训练增量 · 3 份升 2★ · 6 份升 3★');
  return `${meta()}${hint()}
   <div class="mq-box">
    <div class="mq-row mq-cap"><strong>${t('Squad','阵容')} ${team.length}/${capacity}</strong>${expand()}
    ${button('reroll',t('Rival','换对手'),'tiny')}${button('heroes',t('Heroes','选将')+' ＋','tiny green')}</div>
    ${detail()}</div>
   ${diary()}${planCards()}
   <div class="mq-shop">
    <div class="mq-row"><strong>${t('Training shop','萌宠训练铺')}</strong>
     ${report?button('report',t('Last battle','上场战报'),'tiny green'):''}
     ${multi?button('lock',locked?t('Held ✓','已锁定 ✓'):t('Hold','锁店'),'tiny '+(locked?'green':''),shop.every(id=>id==null)):''}
     ${button('roll','↻ '+t('Roll','刷新')+' '+coin(1),'tiny',locked||!gold)}</div>
    <div class="mq-cards">${shop.map(storeCard).join('')}</div>
    <div class="mq-fine" role="status">${shopping&&notice?notice:tip}</div></div>
    ${startButton()}`
 }
 function draw(){
  const canvas=$('#pc-content canvas');if(!canvas)return;
  let units;
  if(phase==='prep'){
   const a=synergy(team),d=synergy(foes);
   units=[...team.map(u=>({...stats(u,a,gear),side:0,equipped:own(u.id)>=0})),...foes.map(u=>({...stats(u,d,[],opposingPower()),side:1}))]
   if(endless()){
    crown(units.filter(v=>v.side),wins);
    if(wins>=3)for(const u of units)if(!u.side&&u.id===15)u.starlit=true
   }
   if(plan<2&&!warmup())for(const u of units)if(!u.side)u.boost=affected(plan,u.p);
  }else units=game.all;
  camera=cameraForBattle();
  const lights=phase==='prep'&&level===court&&!practice&&!short()?lanterns(team,wins):[];
  paint(canvas.getContext('2d'),{units,camera,watch:phase==='fight'?watched:null,b:phase==='prep'?null:game,focus:pick,aim,final:final(),lights,zone:phase==='prep'&&!practice&&!warmup()?zone:null,frame,cut:paused&&pinned?null:cut,progress,lit:phase!=='fight',tr,reduced:quiet,index:practice?0:endless()?wins%6:level})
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
 // Snapshot player actions and settlement, never animation frames.
 function checkpoint(){
  // A cached cottage loader from before saved runs only supports equipment.
  if(!files){
   if(!practice&&phase!=='fight')try{localStorage.setItem('park.hut.meadow.gear.1',JSON.stringify(gear))}catch{}
   return
  }
  if(!practice&&phase!=='fight')files.save({level,trip,team,foes,gold,hp,wins,round,shop,locked,reserve,
   gear,capacity,original,phase,report,prize,keepTeam,hand,plan,...(elite?{elite}:{}),...(zone?{zone}:{}),cleared:phase==='over'&&won?cleared|(1<<level):cleared})
 }
 function render(){
  checkpoint();
  const host=$('#pc-content'),nav=$('.glevels');
  root.closest('dialog')?.classList.toggle('mq-combat',phase==='fight');
  nav.querySelectorAll('[data-act]').forEach(x=>x.remove());
  if(phase==='prep'){
   nav.insertAdjacentHTML('beforeend',tab?button('back',tab==='report'?t('Back to shop','返回训练铺'):t('Back to board','返回棋盘'),'tiny green'):
    button('practice',practice?t('Campaign','闯关'):t('Practice','演练'),'tiny')+button('heroes',t('Heroes','图鉴'),'tiny')+button('gear',t('Gear','装备'),'tiny'));
  }
  nav.classList.toggle('mq-simple',!!tab||phase!=='prep');
  const old=host.querySelector('.mq-scroll')?.scrollTop||0,contentTab=host.dataset.tab;host.dataset.tab=tab;
  if(tab==='report'||phase!=='prep'&&phase!=='fight'){showReport(host,tab==='report');return}
  if(tab){host.innerHTML=book();const sc=$('.mq-scroll');if(sc&&contentTab===tab)sc.scrollTop=old;
   const filter=$('#mq-filter');
   if(filter)filter.onchange=()=>setup('filter:'+filter.value);
   return}
  host.innerHTML=`<div class="mq-layout">${arena()}<div class="mq-panel ${shopping?'mq-shopping':''}">${phase==='prep'?prep():livePanel()}</div></div>`;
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

 // Same order as the save IDs. Explain target selection rather than repeating stats.
 function description(u){
  const tips=[
   'A slow walker. Shields itself and the most wounded teammate, then sprints for 3s.|平时步子沉。给自己和血量比例最低的队友加盾，随后加速奔跑 3 秒。',
   'Fans its long quills out in every direction, hitting each foe within two tiles.|向四周弹射长刺，命中自身周围 2 格内的所有敌人。',
   'Fires three extra acorns at the same foe.|用蓬松大尾巴保持平衡，向同一目标连发三颗松果。',
   'A gust slows the target and heals the ally with the lowest HP ratio.|扇出夜风，减慢目标的走位和攻击，同时回复血量比例最低的伙伴。',
   'Clover heals the two allies with the lowest HP ratios.|跳出两朵三叶草，给血量比例最低的两只伙伴回血。',
   'A swing of the ringed tail stuns one foe.|转身甩动环纹尾巴，打晕面前的敌人。',
   'Crawls slowly. Shields itself and its two closest teammates. Gold markings appear at three stars.|贴地慢爬，用背甲保护自己和最近的两只队友。三星时龟甲会浮现金纹。',
   'Bites and recovers HP. The bite hits 25% harder below 40% target HP.|咬住目标并回血。对方生命低于 40% 时，撕咬伤害提高 25%。',
   'Throws pearls at up to three wounded enemies within range.|向射程内血量比例最低的三只敌人投出珍珠。',
   'Heals four low-HP allies and leaves a pool at the weakest one. Each second for 2s, up to four allies within two tiles recover HP.|先治疗血量比例最低的四只伙伴，在最虚弱的一只脚下留下水域。周围 2 格内每秒最多治疗四只，持续 2 秒。',
   'Foam heals two wounded allies and clears stuns, slows and freezes.|泡沫为血量比例最低的两只伙伴回血，解除眩晕、减速和冰冻。',
   'Vaults up to two tiles to land beside its target if possible. Stuns on impact.|有空位时跃至目标身旁，最多跳 2 格，落地时震晕目标。',
   'At one, two and three stars, the shockwave stuns foes within 2, 3 and 4 tiles for 2, 3 and 4 seconds.|一、二、三星的白色声波分别震晕周围 2、3、4 格内的敌人，持续 2、3、4 秒。',
   'Pounces at all adjacent enemies.|扑向身旁的敌人，前爪横扫相邻的所有敌人。',
   'Chirps twice. The second chirp seeks another wounded foe in range if possible.|追击两次。射程内还有其他敌人时，第二声优先命中其中血量比例最低的一只。',
   'Fox fire burns the target and heals the most wounded ally.|尾尖的狐火灼伤敌人，同时为血量比例最低的伙伴回血。',
   'Delivers concentrated nectar to the most wounded ally.|把蜂王浆送给血量比例最低的一只伙伴，集中治疗。',
   'Leaps beside the foe with the lowest HP ratio if there is room, then strikes.|有空位时跳到血量比例最低的敌人身旁，迅速扑击。',
   'Stomps the ice, slowing attacks and movement within two tiles of itself.|重踏地面，减慢自身周围 2 格内敌人的攻击和走位。',
   'Swings both horns in a wide sweep within two tiles.|低头摆动双角，横扫自身周围 2 格内的敌人。',
   'Ice splinters slow the target and its immediate neighbors.|冰棱在目标脚下碎裂，减慢目标和相邻敌人的攻击与移动。',
   'A snow squall freezes the target and its neighbors.|在目标上方降雪，冰冻目标和相邻敌人。',
   'Warm fleece heals one wounded ally and clears stun, freeze and slow.|用羊毛包住血量比例最低的伙伴，治疗并解除眩晕、冰冻和减速。',
   'Leaps to the most isolated foe. Ties favor lower HP ratios. Needs a free landing tile.|优先扑向身边同伴最少的敌人，同样孤立时选血量比例最低的。有空位才能跳跃。',
   'Casts a crescent shield on the most wounded ally.|把月牙盾给血量比例最低的一只伙伴，集中保护。',
   'Slashes and recovers HP. Below half health it recovers 25% more.|利爪撕击并回血。自身生命低于一半时，回血量提高 25%。',
   'Sends a single dark feather at the weakest foe in its long reach.|从远处掷出一根黑羽，狙击射程内血量比例最低的敌人。',
   'Echoes slow movement and attacks within two tiles of the target.|回声以目标为中心扩散，减慢周围 2 格内敌人的走位和攻击。',
   'Antlers scatter starlight over the three most wounded allies.|鹿角洒下星光，立即治疗血量比例最低的三只伙伴。',
   'Slips behind the front line to hit the farthest enemy if there is room.|钻过前排，有空位时突袭距离自己最远的敌人。',
   'Rams and stuns its target, knocking it back one tile if clear.|压低独角撞晕一只敌人。如果敌人身后有空格，再将它击退 1 格。',
   'Stalks on four paws, then rakes a single enemy three times.|伏低身体扑向当前目标，连续撕抓三次，集中攻击一只敌人。',
   'Fans colorful feathers at up to four wounded targets in range.|展开双翼，彩羽优先击中射程内血量比例最低的四只敌人。',
   'The cyclone targets the tightest cluster in reach, freezing the target and its neighbors.|在射程内优先选相邻同伴最多的敌人，卷起霜风，冰冻它和相邻的敌人。',
   'Dew heals three wounded allies now and again a second later.|给血量比例最低的三只伙伴送去桉叶露，先治疗一次，1 秒后再回一次血。',
   'Bamboo leaves shield itself and the two most wounded teammates.|挥动环尾，竹叶保护自己和血量比例最低的两只队友。'
  ];
  if(u.id===15&&endless()&&wins>=3)return t('Star fox also heals a second ally for half as much.','星尾狐攻击目标，同时治疗血量比例最低的两只伙伴。第二只获得一半治疗量。');
  return tr(tips[u.id])
 }

 let group=-1;
 function groupList(k){
  return k===8?gateIds:all.filter(id=>k<0||(k<4?hero[id].job===k:hero[id].house===k-4))
 }
 function roster(){
  const u=hero[choice],[a,b,type,title]=links[u.link],mate=choice===a?b:a;
  const {u:v,next,blocked,owned,sy}=preview(choice);
  const ix=own(choice),list=groupList(group);
  const {job,house}=blocked&&capacity===9?active():sy;
  const categories=(a,start)=>a.map((v,i)=>`<option value="${i+start}"${group===i+start?' selected':''}>${tr(v)} · ${groupList(i+start).length}</option>`).join('');
  return `<div class="mq-library"><div class="mq-picker">
   <div class="mq-filter">${practice||final()?`<strong>${t('Heroes','英雄')} · ${list.length}</strong>`:
    button('deal',t('Shuffle','随机组队'),'tiny')+button('arrange',t('Move','换站位'),'tiny')+(original?button('undo',t('Undo','还原'),'tiny green'):'')}
    <select id="mq-filter" aria-label="${t('Filter by job or faction','按职业或阵营筛选')}">
     <option value="-1">${t('All heroes','全部英雄')}</option>
     ${final()?`<option value="8" ${group===8?'selected':''}>${t('Nine stars','九星候选')} · 9</option>`:''}
     <optgroup label="${t('Jobs','职业')}">${categories(jobs,0)}</optgroup>
     <optgroup label="${t('Factions','阵营')}">${categories(houses,4)}</optgroup>
    </select></div>
   ${practice||final()?'':`<div class="mq-shapes" role="group" aria-label="${t('Quick formations','快捷布阵')}">${[0,2,1,3,4].map(n=>button('layout:'+n,t(['Left','Right','Center','Split','Mirror'],['靠左','靠右','居中','分路','镜像'])[n],'tiny')).join('')}</div>`}
   <div class="mq-grid ${group>=0?'mq-short':''}">${list.map(id=>`<button class="mq-tile ${id===choice?'mq-current':''}" type="button" data-act="view:${id}" style="--tag:${colors[hero[id].house]}">
    ${has(id)?'<i>✓</i>':''}${icon(id)}<span>${name(id)}${group<0?'':`<small>${tr(houses[hero[id].house])} · ${tr(jobs[hero[id].job])}</small>`}</span></button>`).join('')}</div></div>
   <div class="mq-info">
   <div class="mq-name">${portrait(v)}<div><strong>${name(choice)} ${'★'.repeat(v.star)}</strong> <small>${reserve[choice]}/6</small>
    <div class="mq-roles">${badge(t('Job · ','职业 · ')+tr(jobs[u.job]),'#865539')}${badge(t('Faction · ','阵营 · ')+tr(houses[u.house]),colors[u.house])}${styleOf(choice)} · ${tr(gaitName[motion[choice][1]])}</div></div>
    ${button('toggle',has(choice)?t('Bench','下阵'):t('Deploy','上阵'),has(choice)?'':'green',has(choice)?team.length<=1:team.length>=capacity)}</div>
   <div class="mq-stats">${[[t('HP','生命'),v.hp],[t('ATK','攻击'),v.atk],[t('Range','射程'),v.range],[t('Interval','攻击间隔'),(v.period/10).toFixed(1)+'s']].map(([k,d])=>`<span>${k}<b>${d}</b></span>`).join('')}</div>
   ${blocked?`<small>${capacity<9?t('Preview after expansion. Buy a slot or bench an ally.','预览扩位后上阵的数值。可先扩位或下阵一位。'):t('Solo stats. Bench an ally first.','显示单独上阵数值。请先下阵一位。')}</small>`:owned?'':`<small>${t('Preview includes the bonuses after deployment.','预览已计入上阵后的阵容加成。')}</small>`}
   ${practice?`<div class="mq-try"><b>${t('Practice stars','演练试星')}</b>${[1,2,3].map(n=>button('test:'+n,n+'★','tiny '+(n===v.star?'green':''),n===v.star)).join('')}<small>${t('Practice only','不带入闯关')}</small></div>`:''}
   <div class="mq-spell"><b>${tr(skills[choice])} · ${skillText(v)}</b>
    <p>${t('Every third hit. ','每三次攻击触发。')}${description(v)}</p>
    ${next?`<small>${t('Next training','下次训练')}　${t('ATK','攻')} +${next.atk-v.atk} · ${t('HP','血')} +${next.hp-v.hp}${next.star!==v.star?' · '+next.star+'★':''}</small>`:''}</div>
   <p>${badge(tr(jobs[u.job])+' '+job[u.job],'#865539')} ${t('3 / 6 / 9 allies','3 / 6 / 9 人')} · ${tr(jobStat[u.job])} ${ranks[u.job].slice(1).map(n=>'+'+n+'%').join(' / ')}</p>
   <p>${badge(tr(houses[u.house])+' '+house[u.house],colors[u.house])} ${t('3 allies','3 人')} · ${tr(campStat[u.house])} +${rates[u.house]}%</p>
   <button class="mq-partner" type="button" data-act="view:${mate}">${icon(mate)}
   <span><b>${name(mate)} × ${name(choice)} · ${tr(title)}</b><br>${tr(effects[type])}</span></button>
   ${ix>=0?`<div>${giftIcon(ix)} ${tr(gearNames[ix])} · ${gearText(ix)}</div>`:''}
   <div class="mq-actions">${button('back',shopping?t('Shop','返回训练铺'):t('Back to board','返回棋盘'),'green')}${button('clear',t('Keep one','只留一位'),' ',team.length===1)}</div>
   </div></div>`
 }
 function combos(){
  const {combo,job,house}=active(),owned=new Set(combo.map(q=>q.i));
  const list=links.map((v,i)=>i).sort((a,b)=>links[a][2]-links[b][2]);
  return `<div class="mq-bonuses">
   <section><b>${t('Job bonuses','职业加成')}</b>
    <div class="mq-strip"><span>${t('In play','上阵')}</span>${thresholds.map(n=>`<span>${n}${t(' pets',' 人')}</span>`).join('')}</div>
    ${jobs.map((v,i)=>`<button type="button" data-act="filter:${i}" class="mq-strip"><b>${tr(v)} ${job[i]} · ${tr(jobStat[i])}</b>${thresholds.map(n=>`<span class="${tier(job[i])===n/3?'active':''}">+${byJob(n,i)}%</span>`).join('')}</button>`).join('')}</section>
   <section><b>${t('Factions · 3 to activate','阵营加成 · 3 人激活')}</b>
    <div class="mq-strip camp"><span>${t('In play','上阵')}</span><span>${t('Effect','效果')}</span></div>
    ${houses.map((v,i)=>`<button type="button" data-act="filter:${4+i}" class="mq-strip camp"><b>${badge(tr(v),colors[i])} ${house[i]}</b><span class="${house[i]>=3?'active':''}">${tr(campStat[i])} +${rates[i]}%</span></button>`).join('')}</section>
   </div><p class="mq-note">${t('Tap a row to find heroes. Only matching heroes get the highlighted tier.','点一行就能选将。绿色表示已激活，同职业只取最高档，能和本阵营加成同时生效。')}</p>
   <strong>${t('Duo skills','双人合体技')}</strong>
   <p class="mq-note">${t('Tap a pair to deploy them. They leap together once per battle when both can act.','点一对就能补齐搭档。两只都能行动时自动合体，每场一次。')}</p>
   <div class="mq-recipes">${list.map(i=>{
    const [a,b,type,title]=links[i];
    const nameTag=id=>`<span class="mq-mini ${has(id)?'on':''}">${icon(id)}${name(id)}</span>`;
    return `<button type="button" data-act="pair:${i}" class="mq-recipe ${owned.has(i)?'active':''}">
     <span>${nameTag(a)} + ${nameTag(b)}</span>
     <span>${badge(tr(types[type]),tints[type])}<b>${tr(title)} ${owned.has(i)?'✓':''}</b><small>${tr(effects[type])}</small></span></button>`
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
 function budget(){
  if(short())return t('You need '+(cost()-gold)+' more gold for the next slot. A warm-up pays '+income().total+'.','扩下一位还差 '+(cost()-gold)+' 枚。打一次筹备战可得 '+income().total+' 枚。');
  const {slots,price}=ready();
  const balance=gold-price;
  if(slots<required)return t('You can reach '+slots+' slots now. Play a warm-up for the rest.','当前可以先扩到 '+slots+' 人，再用筹备战补足扩位费。');
  const next=n=>n+payout(n,false).total;
  const intro=price?t('After expanding to '+slots+' slots, ','扩至 '+slots+' 人后，'):t('With '+slots+' slots, ','当前 '+slots+' 个位置，');
  if(wins+1===goals[level]&&!final()){
   return intro+t('you have '+balance+' gold. Win now to start the next stage with '+slots+' slots and '+next(balance)+' gold.','余 '+balance+' 枚。现在通关，下关有 '+slots+' 个位置和 '+next(balance)+' 枚金币。')
  }
  if(wins+1===goals[level])return intro+t('you have '+balance+' gold. A win ends the stage.','余 '+balance+' 枚。再赢一场就通关。')+
   (balance>=3?t(' You can train a pet now.','可以把余钱用来训练。'):t(' Add pets for free in Heroes.','可在「选将」免费补齐阵容。'));
  const extra=slotPrices[slots-3]??Infinity;
  return intro+t('keep '+balance+' gold to start next round with '+next(balance)+'.','留 '+balance+' 枚到开战，下回合有 '+next(balance)+' 枚。')+
   (balance>=extra?t(' Buy one more slot now and start with '+next(balance-extra)+' instead.','若再扩一位，下回合有 '+next(balance-extra)+' 枚。'):'')
 }
 function rules(){
  const entries=[
   t('Each opening includes a duo. Keep the partners alive to see their skill. Put guards in front and archers behind. One win clears this stage.','每局开场都有一对搭档。把守卫放在前面，射手放在后排，保护搭档直到他们一起出招。赢一场就过关。'),
   t('The raiders grow in number. Mix tough guards with back-row archers and a medic.','对方会不断增援。用守卫吸引火力，射手在后排输出，带上医师续航。'),
   t('The fog blocks damage until both Guard and Strike combos fire. Keep both pairs alive until they cast. See Lineup for partners.','迷雾会挡住全部伤害。需要一组「守护」和一组「强攻」都完成合体。点「阵容加成」找搭档，出招前要保护好两组成员。'),
   t('Break the two towers with 4 from a faction and 6 of one job. A pet can count towards both. Open Lineup to filter heroes.','双塔要求至少 4 人同阵营、6 人同职业，一位英雄可以同时计入两项。到「阵容加成」点职业或阵营就能筛选。'),
   t('Move a pet onto a gold tile matching its job. Each lit lamp gives all allies +'+lampAtk+'% ATK and a shield worth '+lampShield+'% of their own HP when battle starts. Partial sets work too. Each win reveals another lamp and changes the featured enemy duo. A loss keeps the same lamps.','点己方英雄，再点标有对应职业的金格即可点灯。每盏亮灯在开战时给全队加 '+lampAtk+'% 攻击，并为每人加相当于自身生命上限 '+lampShield+'% 的护盾。点几盏就生效几盏。每赢一场多一盏灯，对方换一组主力搭档。失利后保留当前灯阵。'),
   t('Fill the golden tiles with the nine candidates in Heroes. Each row AND column needs Greenwood, Tides and Sunrise, plus one Guard, one Archer and one Medic. Tile 1 is the Greenwood Guard. Tile 2 is the Tides Archer. Tile 4 belongs to Tides. No repeats. Only one solution breaks the seal.','用图鉴中的九星候选填满金色阵眼。每行、每列都要集齐森林、潮汐、暖阳三个阵营，同时集齐守卫、射手、医师三种职业。1 号是森林守卫，2 号是潮汐射手，4 号来自潮汐。英雄不重复，只有一种站法能解开封印。')
  ];
  return `<article class="mq-rules"><strong>${levelName()}</strong>
   <p>${practice?t('Choose 1–9 heroes on either side. Practice has no seals, rewards or recorded wins.','双方都可上阵 1 至 9 位。演练不设结界，不掉落装备，也不计入通关。'):endless()?t('You have three hearts. Beat a crowned foe every third wave to earn gear. Stun it before its five-second pulse. Keep your squad and gold until the last heart.','三颗心，输一场扣一颗。每三波击败戴王冠的首领可得装备。它每 5 秒发动一次技能，及时眩晕可打断。金币和阵容随你走到最后一波。'):entries[level]}</p>
   <p>${t('Pick one of three tactics before battle. Stars mark pets in the selected rows. Each round brings a fresh draw.','开战前从三张战术牌里选一张，行列加成以开战时的站位为准，受益的宠物有星标。每回合重新抽取。')}</p>
   ${level===towers&&!practice?`<h3>${t('Dodge the towers','躲避塔击')}</h3>
   <p>${t('After each win, the towers mark the busiest lanes in your starting formation. The fire tower hits red columns for '+flamePct+'% of max HP. Next, the ice tower freezes the blue row for '+freezeSec+'s. In the last battle both strike once at the start. Purple tiles take both effects.','双塔会记住你上一场获胜时的开局站位，瞄准站得最密的区域。第二场火塔打红色两列，扣除生命上限的 '+flamePct+'%。第三场冰塔冻住蓝色横排 '+freezeSec+' 秒。最后一场双塔齐发，紫色交叉格同时受两种影响。')}</p>
   <p>${t('Tap a marked pet, then an unmarked empty tile. The marks stay fixed until you win. All allies get a shield when the seal breaks. Only pets that dodge the strike get +19% ATK.','开战时只打一次。先点带叹号的小动物，再点没有标记的空格。赢之前，标记不会变。破塔后全队获得护盾，躲开塔击的英雄还能加 19% 攻击。')}</p>`:''}
   ${final()?`<p>${instruction()}<br>${t('Lines count 6 house checks and 6 job checks. Select a vacant tile and open Heroes to place a pet. Tap two allies to swap.','行列进度统计 6 条阵营线和 6 条职业线。点空阵眼再选将，或先点一位己方英雄，再点目标格来移动或交换。')}</p>`:''}
   ${practice?'':`<h3>${t('Slots & savings','扩位与利息')}</h3>
   <p class="mq-budget">${budget()}</p>
   <p>${t('You enter this stage with '+initialGold+' gold and '+initialSlots+' slots. It needs '+required+' slots. Slots 4–9 cost '+slotPrices.join(', ')+' gold. Add heroes for free in Heroes. If short on a required slot, earn up to 7 gold in a warm-up without risking a heart.','本关开局有 '+initialGold+' 金币和 '+initialSlots+' 个位置。正式对战至少需要 '+required+' 个位置。第 4 至 9 位依次花 '+slotPrices.join('、')+' 金币。可在「选将」免费上阵。凑不够下一必需位置时，可打筹备战拿最多 7 枚，不扣爱心。')}</p>
   <p>${t('Each new round pays '+basePay+' gold, win or lose. Every '+bankStep+' unspent gold at battle start adds 1 interest, up to +'+interestCap+'. Warm-ups and practice pay no interest.','正式对战无论输赢，进入下一回合时发 '+basePay+' 金币。开战时每余 '+bankStep+' 枚多得 1 枚利息，最多 +'+interestCap+'。筹备战和演练不计息。')}</p>
   <h3>${t('Saved runs','闯关存档')}</h3>
   <p>${t('This browser saves each formation and result. Leaving mid-battle takes you back to setup. Practice leaves your save alone. Open Saves to switch runs. A new save or a jump to another stage keeps the old one.','布阵和战报自动保存在当前浏览器。战斗中途退出会回到开战前，演练不改存档。点「存档」可切换进度，新开档或单独跳关会保留原档。')}</p>
   <h3>${t('Continue your run','连续闯关')}</h3>
   <p>${t('After a win, tap Continue or the next stage number. Keep all your gold, slots, training and held cards. Collect one round of income and interest, plus three fresh hearts for the next stage. Retry stage restores the stage entry. Jumping to a different stage starts a separate run.','通关后点「继续闯关」或下一关的数字，保留全部余钱、已开位置、训练进度与锁定的卡牌。照常结算一次收入和利息，爱心回满。重试本关会回到本关刚开始时的状态，跳选其他关会另开一局。')}</p>
   <p>${t('Keep formation preserves your team and tiles. Uncheck it for a new team. In Heroes, shuffle teammates or change positions for free. Undo restores the lineup from before the first shuffle of this round. Nine Stars requires its own formation.','默认沿用原队和站位，取消勾选可随机换队。在「选将」里可免费随机组队或只换站位，点「还原」回到本回合第一次随机前的阵容。第六关九星之门需要重新布阵。')}</p>`}
   <h3>${t('Lineup & tactics','布阵与战斗')}</h3>
   <p>${t('Pick different heroes for free within the slot limit. Your half is at the bottom. Tap two tiles to swap. In battle, each hero moves, picks targets and attacks on its own. Every third hit triggers a skill. Melee pets close in, ranged pets step away. Stunned or frozen pets cannot act. The clock keeps running during duo skills.','在空位内可从图鉴免费选择不同英雄。点下半区己方英雄，再点格子即可移动或换位。开战后自动走位寻敌，攻速各异，每三次攻击释放一次技能。近战贴身追击，远程会拉开距离。眩晕和冰冻会阻止行动，合体技期间其他英雄继续战斗。')}</p>
   <p>${t('Three allies from one faction activate its perk. Job bonuses apply to matching pets at 3, 6 and 9. Take the highest tier only. Duo skills need just two partners.','同阵营 3 人激活一次加成。职业按 3、6、9 人取最高档，阵营和职业加成都只作用于对应成员。两只搭档即可自动合体。')}</p>
   <p>${t('Training shows starting stats with gear and lineup bonuses. New recruits are previewed in your squad. Green numbers are gains. Skill figures show extra effects before defenses. Tap the portrait for details.','训练铺按开战前的装备和阵容显示攻、血。新成员按加入后计算，绿色加号只算本次训练。技能数值为额外效果，未扣除敌人减伤和护盾。点头像可看详情。')}</p>
   <h3>${t('Training & rewards','训练与掉落')}</h3>
   <p>${t('Training costs 3 gold and adds one copy, increasing ATK and HP. Hiring in the shop includes training. Reach 2★ with 3 copies and 3★ with 6. Benched pets keep their training. Hold saves unsold offers for one round.','训练花 3 金币，多 1 份同名英雄，提升攻击和生命，职业不变。训练铺招募含一次训练。累计 3 份升两星、6 份升三星，换下保留训练进度。锁店保留余货一轮。')}</p>
   <p>${t('Stages 1–5 need 1, 2, 3, 4 and 5 wins, respectively. Win once at the Nine Stars gate. Three losses end a stage. Defeat all rivals in 55 s or lose a heart. Clear a stage for gear saved on this browser.','前五关依次赢 1、2、3、4、5 场，第六关「九星之门」破阵赢一场。胜场可累计，输三场挑战结束。55 秒未击败全部对手算败。通关掉落的装备保存在当前浏览器。')}</p>
   <div class="mq-actions">${button('heroes',t('Heroes','去选将'),'green')}${button('links',t('Lineup','阵容加成'))}${button('back',t('Back','返回棋盘'))}</div></article>`
 }
 function book(){
  return `<div class="mq-tabs">${['heroes','links','gear','rules'].map((k,j)=>button(k,[t('Heroes · 36','英雄 · 36'),t('Lineup','阵容加成'),t('Gear','装备'),t('Tips','线索与玩法')][j],tab===k?'green':'')).join('')}</div>
   <div class="mq-scroll">${({heroes:roster,links:combos,gear:bag,rules})[tab]()}</div>
   ${tab==='heroes'||tab==='links'?`<div class="mq-bench"><b>${t('Squad','阵容')} ${team.length}/${capacity}</b>${expand()}${!practice?coin(gold):''}${team.map(v=>button('view:'+v.id,icon(v.id),'portrait')).join('')}<small role="status">${notice}</small></div>`:''}`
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
   for(const p of [u.p,game.tick-u.walkAt<4?u.from:u.p]){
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
  const disabled=attacker?.stun>now;
  const strike=!disabled&&target&&now<Math.max(attacker.fired+10,attacker.attackAt);
  watched={attacker,target:strike?target:null,pinned:!!pinned};
  const timer=disabled?Math.ceil((attacker.stun-now)/10):0;
  const k=[attacker?.side,attacker?.id,attacker?.fired,!!pinned,strike?target.id:'',strike&&target.hp>0,timer,attacker?.control].join(',');
  if(k===watchKey)return;
  watchKey=k;
  const chip=u=>`<span class="mq-who ${u.side?'red':''}">${icon(u.id)}<b><small>${u.side?t('Rival','对手'):t('Ally','我方')}</small>${name(u.id,u.side)}</b></span>`;
  const hint=pinned?t('Following · tap to release','追踪中 · 点此取消'):t('Tap a pet to follow its attacks','点棋盘上的英雄，追踪它的攻击');
  const status=disabled?(attacker.control==='ice'?t('Frozen ','冰冻 '):t('Stunned ','眩晕 '))+timer+t('s',' 秒'):attacker?t('Seeking a target','寻找目标'):t('Waiting for an attack…','等待出击…');
  $('#mq-watch').innerHTML=`<span class="mq-duel">${attacker?chip(attacker):''}${strike?
   `<span class="mq-aim">${!target.hp?t('Out','已退场'):attacker.hits%3===0?tr(skills[attacker.id]):t('Hit','普攻')}</span>${chip(target)}`:
   `<span>${status}</span>`}</span><small>${hint}</small>`;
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
 function towerResult(n){
  return n?t('Caught by towers · '+n,'被塔击中 '+n+' 只'):t('Perfect dodge!','完美闪避！')
 }
 function log(){
  const list=feed.slice(-4).reverse();
  return list.map(e=>{
   if(e.kind==='boss')return `<div class="mq-open">♛ ${tr(threats[game.boss])}</div>`;
   if(e.kind==='bloom')return `<div class="mq-open">✿ ${t('Bloom · healed and cleansed','回春 · 解除控制并回血')}</div>`;
   if(e.kind==='tower')return `<div class="mq-open">✦ ${towerResult(e.n)}</div>`;
   if(e.kind==='light')return `<div class="mq-open">✦ ${t('Lamps','星灯')} × ${e.n} · ${lampsBonus(e.n)}</div>`;
   if(e.kind==='open')return `<div class="mq-open">✦ ${game.rule.caught?t('Seal broken · all shielded','结界已破 · 全队获得护盾'):t('Seal broken · team boosted','结界已破 · 全队强化')}</div>`;
   const title=e.s?t('Rival','对方'):t('Team','我方');
   if(e.kind==='cast')return `<div class="mq-entry" style="--tag:${tints[e.type]}">${duo(e.i)}<span>${title} · <b>${tr(links[e.i][3])}</b><small>${tr(effects[e.type])}</small></span></div>`;
   if(e.seconds)return `<div class="mq-entry">${icon(e.id)}<span>${title} · <b>${tr(skills[e.id])}</b><small>${t('Stunned ','眩晕 ')}${e.count}${t(' foes · ',' 只 · ')}${e.seconds}${t('s',' 秒')}</small></span></div>`;
   return `<div class="mq-entry">${icon(e.id)} ${title} · ${name(e.id)} · ${tr(skills[e.id])}</div>`
  }).join('')||`<div class="mq-open">${t('Heroes are moving…','英雄正在走位…')}</div>`
 }
 function update(){
  const key=game.tick;trackTargets();
  if(key%3!==0&&!game.events.length&&game.result==null){
   $('#mq-clock strong').textContent=t('Battle','战斗中')+' · '+(key/10).toFixed(1)+' s'
  }else{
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
  original=null;
  phase='fight';shopping=false;clearPick();tab='';paused=false;cut=null;frame=progress=closing=0;feed=[];
  camera=null;pinned=null;tracking=null;watched=null;watchKey='';
  game=startBattle(team,foes,level,round,gear,practice||warmup(),wins,zone,warmup()?-1:plan,risk());
  render();update();last=performance.now();delay(play,30)
 }
 function play(){
  if(phase!=='fight'||paused)return;
  if(document.hidden){last=performance.now();delay(play,350);return}
  const now=performance.now(),elapsed=Math.min(110,now-last)*speed;
  last=now;
  if(game.result!=null){
   closing+=elapsed;if(closing>=510){finish();return}
  }else{
   frame+=elapsed/100;
   while(frame>=1&&game.result==null){
    frame--;stepBattle(game);update();
    const cast=game.events.find(e=>e.kind==='cast');
    if(cast)cut=cast
   }
  }
  // The overlay reads the clock. It never consumes time from the simulation.
  if(cut){
   progress=(game.tick-cut.tick+frame+closing/100)/(quiet?4:7);
   if(progress>=1)cut=null
  }
  draw();delay(play,quiet?88:34)
 }
 function finish(){
  stopTimers();cut=null;frame=1;paused=false;
  won=game.result===0;
  if(!practice&&!warmup()){
   if(won)wins++;else hp--;
   if(won&&level===towers)zone=echoZone(team,wins);
   if(wins>top){top=wins;try{localStorage.setItem(bestKey,String(wins))}catch{}}
  }
  phase=practice?'practice':wins>=goals[level]||hp<=0?'over':'between';
  if(endless())prize=won&&game.boss>=0?loot():-1;
  if(phase==='over'&&won)prize=loot();
  // Keep just the latest scorecard, independent of training and the next opponent.
  report={round,won,plan:game.plan,boss:game.boss,ward:game.ward,warmup:warmup(),time:(game.tick/10).toFixed(1),sort:'damage',
   caught:game.rule.caught,
   pay:phase==='over'&&(!won||level===gate)?null:income(),lamps:game.rule.lights.length,lit:game.rule.count,
   teams:game.sides.map(s=>s.units.map(({id,star,tally})=>({id,star,...tally})))};
  if(endless())settleTrail();
  recap()
 }
 function recap(){
  render();
  if(phase==='over')result(won?t('Stage cleared','通关成功'):t('Defeated','挑战结束'),won,won&&level<gate?pack:null)
 }
 const columns=['damage','taken','healing','cc'];
 const statName={damage:t('DMG','伤害'),taken:t('Taken','承伤'),healing:t('Heal','治疗'),cc:t('CC','控制')};
 const fullName={damage:t('Damage','伤害'),taken:t('Damage taken','承伤'),healing:t('Healing','治疗'),cc:t('Control time','控制时间')};
 const value=(key,n)=>key==='cc'?(n/10).toFixed(1)+'s':n;
 function scoreTable(rows,side){
  const team=side?t('Rival','对手'):t('My team','我方'),key=report.sort;
  const best={},sum={};
  for(const k of columns){
   best[k]=Math.max(...rows.map(u=>u[k]));
   sum[k]=rows.reduce((n,u)=>n+u[k],0)
  }
  const sorted=rows.slice().sort((a,b)=>b[key]-a[key]);
  const tied=sorted.filter(u=>u[key]===best[key]).length;
  const lead=tied===1?name(sorted[0].id):t(tied+' tied',tied+' 位并列');
  const title=best[key]?`<b>★</b> ${fullName[key]}${t(' leader',key==='cc'?'最长':'最高')} · ${lead}`:t('No '+fullName[key].toLowerCase(),'暂无'+fullName[key]);
  const head=columns.map(k=>`<th scope="col" aria-sort="${key===k?'descending':'none'}"><button type="button" data-sort="${k}" aria-label="${t('Rank by '+fullName[k],'按'+fullName[k]+'从高到低排名')}">${statName[k]}${key===k?'↓':''}</button></th>`).join('');
  function cell(u,k){
   const n=u[k],pct=n?100*n/best[k]:0;
   return `<td class="${!n?'zero':n===best[k]?'peak':''}">${value(k,n)}<i style="--pct:${pct.toFixed(1)}%"></i></td>`
  }
  return `<section class="mq-team" data-team="${side}">
   <div class="mq-teamline"><strong>${team} · ${rows.length}</strong><span>${title}</span></div>
   <table aria-label="${team} ${t('battle stats','战报')}">
    <thead><tr><th scope="col">${t('Hero','英雄')}</th>${head}</tr></thead>
    <tbody>${sorted.map(u=>`<tr><th scope="row"><div>${icon(u.id)}<span>${name(u.id,side)}<small>${tr(jobs[hero[u.id].job])} <b>${'★'.repeat(u.star)}</b></small></span></div></th>${columns.map(k=>cell(u,k)).join('')}</tr>`).join('')}</tbody>
    <tfoot><tr><th scope="row">${t('Total','合计')}</th>${columns.map(k=>`<td>${value(k,sum[k])}</td>`).join('')}</tr></tfoot>
   </table>
  </section>`
 }
 function rewards(){
  const drop=prize<0?'':`${giftIcon(prize)}<span><b>${t('Drop','通关掉落')} · ${tr(gearNames[prize])} ${'★'.repeat(gear[prize].rank)}</b>　${gearText(prize)}</span>`;
  const next=level+1;
  if(next>gate)return drop?`<div class="mq-loot">${drop}</div>`:'';
  const keep=next===gate?t('New formation','九星重新布阵'):`<label><input id="mq-keep" type="checkbox" checked autocomplete="off">${t('Keep formation','沿用阵容和站位')}</label>`;
  const {base,interest,total}=report.pay;
  return `<div class="mq-loot mq-trip">${drop}<div>${t('Next · '+capacity+' slots','下关保留 '+capacity+' 个位置')} · ${coin(gold+total)}　${keep}
   <div class="mq-sum">${t('Saved '+gold+' + pay '+base+' + interest '+interest,'余钱 '+gold+' + 收入 '+base+' + 利息 '+interest)}</div></div></div>`
 }
 function showReport(host,past){
  const end=phase==='over';
  const title=report.won?(end?t('Stage cleared!','通关成功！'):t('Victory!','本场获胜！')):t('Defeated','本场惜败');
  const towersHit=Number.isInteger(report.caught);
  const why=report.lamps?t('Lamps ','点灯 ')+report.lit+'/'+report.lamps+' · '+lampsBonus(report.lit):
   towersHit&&report.ward?t('Seal held · 4 in a faction + 6 in a job','结界未破 · 需同阵营 4 只、同职业 6 只')+' · '+towerResult(report.caught):
   towersHit?towerResult(report.caught)+(report.caught&&!report.won?t(' · Move marked pets to clear tiles.',' · 把标有叹号的小动物移到安全格。'):''):
   past||report.warmup?'':report.ward?t('The seal held. Check the stage clues.','未能破除结界。查看线索，再调阵容。'):won?'':+report.time>=55?t('Time ran out.','战斗超时。'):t('Try changing the front line.','试试调整前排和输出搭配。');
  const context=(report.plan>=0?tr(plans[report.plan][0])+' · ':'')+(practice?t('Practice','演练'):report.warmup?t('Warm-up','筹备战'):t('R'+report.round,'第 '+report.round+' 回合'));
  const progress=past||practice?'':report.warmup?t('Safe','不扣爱心'):(endless()?t('Cleared ','已过 ')+wins+t(' waves',' 波'):t('Wins ','胜场 ')+wins+'/'+goals[level])+' '+'♥'.repeat(hp);
  const back=t('Back to shop','返回训练铺');
  const field=t('Board','看棋盘'),stats=t('Stats','看战报');
  const pay=report.pay;
  const breakdown=pay&&!practice&&!report.warmup?`<small class="mq-bank">${t('Base ','基础 ')}${pay.base} + ${t('interest ','利息 ')}${pay.interest}</small>`:'';
  host.innerHTML=`<div class="mq-recap">
   <div class="mq-result ${report.won?'win':''}"><strong>${title}</strong><span>${context} · ${report.time}s</span><span>${progress}</span>
    ${past||!game?'':`<button type="button" class="mq-btn tiny" data-board>${field}</button>`}</div>
   ${why?`<div class="mq-reason ${report.lamps||(!report.ward&&report.caught===0)?'mq-lit':''}">${why}</div>`:''}
   <div class="mq-ledger">
    <div class="mq-teamtabs">${[t('My team','我方'),t('Rival','对手')].map((s,i)=>`<button type="button" class="mq-btn tiny" aria-pressed="${!i}" data-pickside="${i}">${s} · ${report.teams[i].length}</button>`).join('')}</div>
    <div class="mq-scores" data-current="0"></div>
    <details><summary>${t('Tap to rank · Gold marks team highs','点表头排名 · 金色为本队单项最高')}　<b>${t('Scoring','统计说明')}</b></summary>
     ${t('Damage dealt and taken include absorbed shields after mitigation. Excess damage and overhealing do not count. CC adds up the seconds each enemy spent stunned, frozen or slowed. Overlaps count once, with stun and freeze first. Partners share direct duo effects equally.','伤害与承伤包括护盾实际吸收的部分，扣除减伤和溢出。治疗只算实际回血。控制按每个敌人眩晕、冰冻或减速的秒数累加，同一目标重叠时只算一次，优先计眩晕和冰冻。合体技直接产生的数值由两位搭档平分。')}
     ${report.caught?t('Tower damage counts as damage taken. Tower effects are not credited to rivals.','塔伤计入我方承伤。塔的伤害和控制不计入对方英雄。'):''}
    </details>
   </div>
   <div class="mq-endmap" hidden></div>
   ${end&&won?rewards():endless()&&prize>=0&&report.won?'<div class="mq-loot">'+giftIcon(prize)+t('Boss drop · ','首领掉落 · ')+tr(gearNames[prize])+' '+gearText(prize)+'</div>':''}
   ${endless()&&!past?trailNote():''}
   ${!past&&endless()&&!end&&report.won&&forkPanel()||(past?button('back',back,'primary'):end?'':button('continue',practice?t('Back to practice','返回演练'):(report.warmup?t('Collect gold','领取金币'):t('Next round','下一回合'))+'　+'+coin(pay.total)+breakdown,'primary'))}
  </div>`;
  const keep=$('#mq-keep');
  if(keep){
   keep.checked=keepTeam;
   keep.onchange=()=>{keepTeam=keep.checked;checkpoint()}
  }
  const grid=$('.mq-scores'),map=$('.mq-endmap'),ledger=$('.mq-ledger');
  const rank=()=>{grid.innerHTML=report.teams.map(scoreTable).join('')};
  rank();
  // Result controls stay local: the cottage stops routing moves after the final round.
  $('.mq-recap').onclick=e=>{
   const btn=e.target.closest('button');
   if(!btn||btn.hasAttribute('data-act'))return;
   e.stopPropagation();
   const {sort,pickside,board}=btn.dataset;
   if(sort){
    const team=btn.closest('.mq-team').dataset.team;
    report.sort=sort;rank();
    grid.querySelector(`[data-team="${team}"] [data-sort="${sort}"]`).focus({preventScroll:true})
   }else if(pickside!=null){
    grid.dataset.current=pickside;
    for(const b of host.querySelectorAll('[data-pickside]'))b.setAttribute('aria-pressed',String(b===btn))
   }else if(board!=null&&!past){
    ledger.hidden=map.hidden;map.hidden=!map.hidden;btn.textContent=map.hidden?field:stats;
    if(!map.hidden&&!map.firstChild){
     const casts=game.notes.filter(e=>e.kind==='cast'&&!e.s);
     map.innerHTML=arena()+`<div class="mq-chips">${casts.map(c=>`<span class="mq-pair" style="--tag:${tints[c.type]}">${duo(c.i)} ${tr(links[c.i][3])}</span>`).join('')}</div>`;
     draw()
    }
   }
  }
 }
 function next(){
  phase='prep';shopping=false;game=null;clearPick();
  if(!practice&&!warmup())round++;
  dealPlan();gold+=report.pay.total;shop=shopRoll(team,false,locked?shop:[],reserve,capacity);locked=false;
  foes=opponents();render()
 }
 function mode(){
  if(!practice){
   stash={team,foes,gold,hp,wins,round,shop,locked,reserve,report,capacity,original,gear,hand,plan,prize};
   gear=gear.map(g=>g&&{...g});practice=true;fresh()
  }else{
   practice=false;({team,foes,gold,hp,wins,round,shop,locked,reserve,report,capacity,original,gear,hand,plan,prize}=stash);
   stash=null;tab='';clearPick();choice=team[0].id;render()
  }
 }
 function setup(action){
  const [op,k]=action.split(':'),id=Number(k);
  const hadShortfall=short();
  if(['deal','arrange','layout','undo'].includes(op)&&!practice&&!final()){
   if(op==='undo'){
    if(!original)return;
    team=original.map(({id,p})=>piece(id,p,reserve[id]));original=null
   }else{
    original??=team.map(({id,p})=>({id,p}));
    team=op==='deal'?deal(level,capacity,reserve,team):arrange(team,false,op==='layout'?id:undefined)
   }
   clearPick();choice=team[0].id;group=-1;tab='';shopping=false;render();return
  }
  if(op==='plan'&&hand.includes(id)){
   plan=id;render();return
  }
  if(op==='report'&&report){tab='report';render();return}
  if(op==='expand'||op==='ready'){
   if(practice||capacity>=9||gold<cost())return;
   const {slots,price}=op==='ready'?ready():{slots:capacity+1,price:cost()};
   if(!price)return;
   gold-=price;capacity=slots;notice='';
   if(short()){foes=opponents();clearPick()}
   if(op==='ready'){shopping=false;tab='heroes';group=final()?8:-1;choice=team[0].id}
   render();return
  }
  if(op==='test'&&practice&&[1,2,3].includes(id)){
   const copies=[0,1,3,6][id];reserve[choice]=copies;
   if(has(choice))has(choice).copies=copies;
   notice='';render();return
  }
  if(op==='filter'){
   group=id;choice=groupList(id)[0];tab='heroes';notice='';render();
   $('.mq-scroll').scrollTop=0;return
  }
  if(op==='inspect'){
   group=final()&&gateIds.includes(id)?8:hero[id].job;choice=id;tab='heroes';notice='';render();return
  }
  if(['heroes','links','gear','rules','back','details'].includes(op)){
   if(op==='gear')chosenGear=Math.max(0,gear.findIndex(Boolean));
   if(op==='heroes'||op==='details'){
    group=final()&&op==='heroes'?8:-1;
    if(!groupList(group).includes(choice))choice=groupList(group)[0]
   }
   tab=op==='back'?'':op==='details'?'heroes':op;notice='';render();return
  }
  if(op==='store'){shopping=!shopping;notice=''}
  else if(op==='view'){
   if(!groupList(group).includes(id))group=hero[id].job;
   choice=id;tab='heroes';notice=''
  }
  else if(op==='clear'){
   const keep=has(choice)||team[0];team=[keep];clearPick()
  }else if(op==='toggle'){
   if(has(choice))removeHero(choice);else addHero(choice)
  }else if(op==='pair'){
   const ids=links[id].slice(0,2).filter(q=>!has(q));
   if(team.length+ids.length>capacity)notice=t('Not enough slots.','空位不足，请扩位或先下阵。')
   else if(ids.length){for(const q of ids)addHero(q);notice=t('Pair ready!','搭档已上阵')}
   else{choice=links[id][0];group=-1;tab='heroes';notice=''}
  }else if(op==='gearPick')chosenGear=id;
  else if(op==='equip')equip(chosenGear,id);
  else if(op==='takeOff'){gear[chosenGear].owner=null}
  else if(op==='unpick')clearPick();
  else if(op==='bench'&&pick&&!pick.side)removeHero(pick.id);
  else if(op==='wild'&&practice){wildLineup();render();return}
  else if(op==='practice'){
   if(practice&&!stash){files.show();return}
   mode();return
  }
  else if(op==='less'||op==='more'||op==='reroll'){
   qty=Math.min(9,Math.max(1,qty+(op==='less'?-1:op==='more'?1:0)));
   foes=opponents();clearPick()
  }else if(op==='lock'){
   locked=!locked;notice=locked?t('Unused offers stay for one round.','未买的训练卡会保留到下一回合。'):''
  }else if(op==='roll'&&gold&&!locked){
   gold--;shop=shopRoll(team,false,[],reserve,capacity);clearPick()
  }else if(op==='buy'){
   const q=shop[id];if(q==null||gold<3||reserve[q]>=6||(!has(q)&&team.length>=capacity))return;
   const info=preview(q);reserve[q]++;gold-=3;shop[id]=null;
   if(shop.every(v=>v==null))locked=false;
   if(has(q))has(q).copies=reserve[q];else addHero(q);
   clearPick();notice=`${name(q)} · ${tr(jobs[hero[q].job])} ${'★'.repeat(stars(reserve[q]))} · ${t('ATK','攻')} +${info.next.atk-info.u.atk} · ${t('HP','血')} +${info.next.hp-info.u.hp} · ${reserve[q]}/6`;
   choice=q
  }else if(op==='battle'){if(!warmup()||short())fight();return}
  if(hadShortfall!==short()){foes=opponents();clearPick()}
  render()
 }
 board('','',`<style>${styles}</style><div id="pc-content"></div>`);
 if(files)$('#gagain').insertAdjacentHTML('beforebegin',act('saves',t('Saves','存档'),'mq-saves'));
 if(resume){
  ({team,foes,gold,hp,wins,round,shop,locked,reserve,capacity,original,phase,report,prize,keepTeam}=resume);
  if(level===towers)zone=echoZone(team,wins,resume.zone);
  if(resume.hand)({hand,plan}=resume);else dealPlan();
  choice=team[0].id;won=!!report?.won;
  recap()
 }else{if(demo)practice=true;fresh()}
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
  }else if(action.startsWith('way:'))takeRoad(Number(action.slice(4)));
  else if(action==='continue'&&phase!=='over'&&!(endless()&&report?.roads&&forkPanel()))next()
 }

}
