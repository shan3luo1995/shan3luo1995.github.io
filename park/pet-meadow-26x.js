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
   c.scale(size/48,size/48);c.translate(-6,-2);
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
  let lift=step*2,tilt=step*face*.07;
  if(air){
   lift=2.6+Math.sin(phase*1.25)*1.45+step*1.3;
   tilt=face*(.04*Math.sin(phase)+step*.14)
  }else if(wet){
   lift=1.7+Math.sin(phase)*1.2;
   tilt=face*(.09*Math.sin(phase)+step*.08);
   if(battle){
    for(const sign of [-1,1]){
     const a=x-face*(base*.65+step*5),d=y+10;
     line(a,d,a-face*4,d+2.2*sign,'#bbffff',1.3)
    }
    if(u.id===9&&t){
     const p=phase%1,z=x+face*size*.2;
     disc(z,y-6-p*7,1.6*(1-p),'#abfcff');
     disc(z+3,y-9-3*p,1.15*(1-p),'#3cebff')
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
