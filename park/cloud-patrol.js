// Starbound Pals. All distances and cooldowns use the same virtual stage and clock.
const W=672,H=352,TAU=2*Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const pilots=[
 // Original pet ID, pilot, auto, held shot, special, effect, colour, reload, damage.
 [15,'Fox|狐狸','Fire darts|火焰连射','Piercing firebird|穿透火鸟','Sunfall|流星火雨','Meteors rain across the field|火雨连续轰炸全场','#ff882f',.19,2.8],
 [6,'Turtle|小龟','Shell shots|甲壳炮','Shield & shell|护盾甲弹','Jade dome|碧玉结界','4 seconds of protection|全队无敌 4 秒','#3de4a0',.37,4.25],
 [3,'Owl|猫头鹰','Seeking stars|追踪星','Star swarm|五星追踪','Starlight|星河连锁','Lightning hits every foe|闪电连锁打击全体敌人','#ffcf49',.36,4.2],
 [1,'Hedgehog|刺猬','Fan needles|扇形飞刺','Exploding quills|爆裂刺球','Bristle storm|万刺风暴','Three volleys of piercing spikes|连续发射三轮穿透飞刺','#f0a0ff',.38,2.42],
 [9,'Whale|鲸鱼','Splash rounds|水泡溅射','Wave clears shots|破弹浪潮','Healing tide|鲸歌回潮','Heal 3 hearts and wash away fire|回复 3 点生命，冲散敌弹','#52d3ff',.44,5.8],
 [21,'Snowman|雪宝','Ice twins|双冰锥','Slow field|寒霜缓速','Deep winter|极寒封印','Freeze foes and bullets for 3s|冻结敌机和弹幕 3 秒','#92edff',.33,2.2]
];
const worlds=[
 // Name, rival, boss sprite, two patrol sprites, sky tint, readable counter.
 ['Apricot Vale|杏花浮岛','Honey Queen|蜂蜜女王',16,14,4,'#49a8cd','Fly between the honey volleys.|蜂蜜弹会瞄准蓝点，等它射出再移动。'],
 ['Coral Bay|珊瑚海湾','Crystal Shark|冰礁鲨',7,10,8,'#198fa4','Leave the marked lane before the dash.|鲨鱼冲刺前会划出红线，及时上下躲开。'],
 ['Twilight Grove|暮光森林','Night Raven|暮羽鸦',26,27,17,'#644778','Move through gaps as the spiral turns.|螺旋弹会转向，跟着空隙移动。'],
 ['Ember Rift|熔岩裂谷','Sun Lion|炎阳狮',12,31,15,'#bd553b','Do not stay inside the red beam.|光束蓄满才发射，提前飞离红色区域。'],
 ['Bamboo Peaks|青竹云岭','Grove Elder|青竹长老',24,5,34,'#378c77','Weave through the gaps in the leaf walls.|穿过竹叶墙的缺口，注意下一个缺口会变。'],
 ['Aurora Keep|极光雪原','Frost Wolf|霜月雪狼',23,20,18,'#247db1','Give the ice crystals room to split.|冰晶飞到半途会分裂，别跟得太近。'],
 ['Clockwork Port|钟摆港湾','Gear Rhino|齿轮犀牛',30,13,29,'#b5693f','Gears stop, glow and fire in every direction.|齿轮停下会向四周发射，先离远一点。'],
 ['Thunder Spires|雷鸣塔城','Storm Bat|雷翼蝙蝠',27,3,25,'#704da4','Watch for crossing bolts on both axes.|横竖两道雷电会交叉，同时避开两条红线。'],
 ['Amber Dunes|琥珀沙海','Dune King|流沙虎王',31,19,2,'#c67b36','Two dashes in a row. Move again after the first.|虎王连扑两次，躲过第一扑后继续移动。'],
 ['Azure Abyss|深蓝秘境','Tide Oracle|潮汐鲸王',9,11,7,'#17689b','Waves push you back. Steer into the current.|海流会把你往左推，主动迎着水流飞。'],
 ['Dawn Palace|曙光天宫','Sun Parrot|赤羽鹦鹉',32,35,12,'#bb4852','Dodge the flame fan and follow the safe lane.|扇形火雨和火墙交替，优先寻找缺口。'],
 ['Star Citadel|星穹之巅','Celestial Drake|星穹青龙',33,26,32,'#534295','Watch the dragon change patterns at half health.|青龙会轮换招式，半血之后留好大招。']
];
const star=n=>Math.min(3,n+1),scale=n=>1+.22*Math.min(2,n)+.09*Math.max(0,n-2);
const wing=(g,j)=>[g.x-(j?Math.min(42,g.x-14):0),clamp(g.y+[0,-32,32][j],17,H-17)];
const MAX=7,points=l=>l+3,spent=a=>a.reduce((n,x)=>n+x,0);
function distribute(a,total){
 while(spent(a)<total)a[a.indexOf(Math.min(...a))]++;
 return a
}
function fresh(l=0,solo=false){
 return {l,solo,crew:[0,1,2],xp:distribute([0,0,0],l).concat([0,0,0]),stats:[0,0,0],score:0}
}
function upgrade(party,index){
 const next={...party,l:party.l+1,xp:[...party.xp],crew:[...party.crew],stats:[...party.stats]};
 ++next.xp[next.crew[index]];
 return next
}
function valid(p){
 const range=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 const arr=(a,n,max)=>Array.isArray(a)&&a.length===n&&a.every(v=>range(v,0,max));
 return p&&!p.solo&&range(p.l,0,11)&&arr(p.crew,3,5)&&new Set(p.crew).size===3&&
  arr(p.xp,6,11)&&spent(p.xp)===p.l&&arr(p.stats,3,MAX)&&spent(p.stats)<=points(p.l)&&range(p.score,0,1e9)&&
  (!p.pending||(p.l<11&&range(p.pending.grade,1,3)&&range(p.pending.score,0,1e6)))
}
const SAVE='park.hut.starRoute.v1',CLEAR='park.hut.starRoute.wins',BEST='park.hut.stars.starRoute';
function recall(){
 try{
  const x=JSON.parse(localStorage.getItem(SAVE));
  if(valid(x))return x
 }catch{}
 return null
}
function record(l,grade){
 try{
  const old=localStorage.getItem(BEST)||'';
  const mask=(Number(localStorage.getItem(CLEAR))||0)|(1<<l);
  localStorage.setItem(CLEAR,String(mask));
  localStorage.setItem(BEST,worlds.map((_,i)=>Math.max(clamp(+old[i]||0,0,3),l===i?grade:0)).join(''))
 }catch{}
}
function launch(p,rng=Math.random){
 const {l,stats:[atk,hull,cell]}=p,zone=worlds[l],max=5+hull;
 const amp=1+atk*.095,chargeRate=1+cell*.15,pace=.94+l*.027;
 const g={l,order:[...p.crew],xp:p.xp,x:115,y:176,v:0,hp:max,max,time:0,end:0,score:0,hit:0,
  wave:0,waves:3+Math.floor(l/4),wait:.55,boss:null,immune:0,guard:0,freeze:0,chill:0,energy:42,charge:0,held:false,
  cds:[0,.12,.23],swap:0,streak:0,banner:'',ttl:0,flash:0,flow:0,overload:null,
  foes:[],shots:[],fire:[],rays:[],drops:[],effects:[]};
 const pow=k=>amp*scale(p.xp[k]);
 const near=(p,x,y,r)=>(p.x-x)**2+(p.y-y)**2<r*r;
 const within=o=>!o.dead&&o.x>-60&&o.x<W+75&&o.y>-55&&o.y<H+55;
 const note=(s,t=1)=>{g.banner=s;g.ttl=t};
 const fx=(x,y,col,r,kind='pop',time=.36,x2=0,y2=0)=>{
  if(g.effects.length<44)g.effects.push({x,y,col,r,kind,time,age:0,x2,y2})
 };
 const energy=n=>{g.energy=Math.min(100,g.energy+n*(1+cell*.04))};
 function wave(){
  if(g.wave===g.waves){
   const hp=Math.round((138+32*l+1.52*l*l)*(l===11?1.12:1));
   const boss={big:true,x:W+65,y:175,rest:0,age:0,turn:0,id:zone[2],r:38,hp,cap:hp,cd:1.7,flash:0,phase:0};
   g.boss=boss;g.foes.push(boss);
   note('Guardian · '+zone[1].split('|')[0]+'|首领 · '+zone[1].split('|')[1],1.45);
   return
  }
  const n=3+(g.wave%2)+Math.floor(l/4),style=(g.wave+l+Math.floor(rng()*3))%4,reverse=rng()<.5;
  const hp=Math.round(6+l*1.3+g.wave*.8);
  for(let i=0;i<n;i++){
   const k=reverse?n-1-i:i,mid=52+k*248/(n-1);
   const x=W+38+i*(style===1?37:22);
   g.foes.push({x,y:mid,base:mid,home:511+(style===3?(k%2)*88:Math.abs(k-(n-1)*.5)*34),age:0,
    style,i:k,id:zone[3+(i+g.wave)%2],hp,cap:hp,r:18,cd:1.6+rng()*1.22+i*.08,flash:0})
  }
  ++g.wave
 }
 function hurt(e,n){
  if(e.hp<=0||g.end)return;
  e.hp-=n;e.flash=.075;
  if(e.hp>0)return;
  g.score+=e.big?900+150*l:70+Math.min(10,g.streak)*8;
  g.streak++;energy(4);
  fx(e.x,e.y,'#ffe481',e.big?92:29,'pop',.46);
  if(e.big){
   g.end=1;g.fire.length=g.rays.length=0
  }else if(g.streak%3===0||rng()<.16){
   g.drops.push({x:e.x,y:clamp(e.y,28,H-24),life:g.hp<g.max&&rng()<.3})
  }
 }
 function crash(){
  if(g.immune>0||g.end)return;
  if(g.guard){
   g.guard=0;g.immune=.94;fx(g.x,g.y,'#80ffe6',38,'ring');return
  }
  --g.hp;g.immune=1.38;g.hit++;g.streak=0;energy(9);
  fx(g.x,g.y,'#ff7750',32);
  if(!g.hp)g.end=-1
 }
 function shot(k,x,y,a,dmg,opt={}){
  const speed=opt.speed||480;
  g.shots.push({k,x,y,vx:speed*Math.cos(a),vy:speed*Math.sin(a),dmg,r:opt.r||4,life:2.3,...opt})
 }
 function normal(j){
  const k=g.order[j],row=pilots[k],[x,y]=wing(g,j);
  const rank=star(p.xp[k]),dmg=row[8]*pow(k)*(j?.46:1.12);
  g.cds[j]+=row[7]*(j?1.22:1);
  const n=k===3?3:k===5?2:1;
  for(let i=0;i<n;i++){
   const a=(i-(n-1)/2);
   shot(k,x+12,y+(k===5?a*12:0),a*(k===3?.137:0),dmg,{
    r:[4.5,6,5,4,8,5][k]+(rank-1)*.4,aim:k===2,pierce:k===0&&rank>1?new Set():null,bounce:k===1,
    splash:k===4?31:0,cold:k===5
   })
  }
 }
 function begin(){if(!g.end)g.held=true}
 function release(){
  if(!g.held||g.end)return;
  g.held=false;
  const n=g.charge;g.charge=0;
  const k=g.order[0],x=g.x+15,y=g.y;
  if(n<.18){if(g.cds[0]<=0)normal(0);return}
  const power=pow(k)*(.32+.68*n*n);
  const big={heavy:true,r:10+n*9,pierce:new Set(),speed:520};
  fx(x,y,pilots[k][6],25,'ring',.25);
  if(k===0)shot(k,x,y,0,35*power,{...big,r:15+n*12});
  if(k===1){
   shot(k,x,y,0,21*power,{...big,r:18+n*5});
   if(n>=.98&&!g.guard){g.guard=1;fx(g.x,g.y,'#77e8ba',32,'ring')}
  }
  if(k===2)for(let i=-2;i<=2;i++)shot(k,x,y,i*.2,5.4*power,{heavy:true,aim:true,r:7,delay:.085+Math.abs(i)*.04});
  if(k===3)shot(k,x,y,0,16*power,{heavy:true,split:power,r:12+n*5});
  if(k===4)shot(k,x,y,0,24*power,{...big,r:21+n*14,clear:true,speed:405});
  if(k===5){g.chill=1.45*n;shot(k,x,y,0,25*power,{...big,r:15+n*7,cold:true})}
  g.cds[0]=.12
 }
 function change(index=1){
  if(![1,2].includes(index)||g.swap>0||g.end)return;
  g.held=false;g.charge=0;g.swap=.38;
  if(index===1)g.order.push(g.order.shift());
  else [g.order[0],g.order[2]]=[g.order[2],g.order[0]];
  g.cds[0]=0;fx(g.x,g.y,pilots[g.order[0]][6],42,'ring')
 }
 function burst(){
  if(g.energy<100||g.end)return;
  const k=g.order[0],v=pow(k);
  g.energy=0;g.immune=Math.max(k===1?4:1.12,g.immune);g.flash=.48;
  g.fire.length=g.rays.length=0;
  note(pilots[k][4],1.05);
  fx(g.x,g.y,pilots[k][6],W,'ring',.56);
  if(k===0||k===3)g.overload={k,v,t:0,n:0};
  if(k===4)g.hp=Math.min(g.max,g.hp+3);
  if(k===5)g.freeze=3;
  for(const e of g.foes){
   if(e.x>W+10||e.hp<=0)continue;
   if(k===2)fx(g.x,g.y,'#fff298',0,'bolt',.56,e.x,e.y);
   hurt(e,v*[9,25,57,9,27,29][k])
  }
  if(k===4)shot(k,0,176,0,v*15,{r:192,clear:true,pierce:new Set(),heavy:true,speed:690})
 }
 function barrage(dt){
  const a=g.overload;
  if(!a||(a.t-=dt)>0)return;
  if(a.k===0){
   const e=g.foes.filter(u=>u.hp>0&&u.x<W+20).sort((x,y)=>y.hp-x.hp)[0];
   if(e){
    fx(e.x,e.y,'#ff9d42',35,'meteor',.33);
    for(const f of g.foes)if(near(f,e.x,e.y,74))hurt(f,7*a.v)
   }
   a.t=.18;if(++a.n===7)g.overload=null
  }else{
   for(let j=-6;j<=6;j++)shot(3,g.x,g.y,j*.103,6.1*a.v,{r:7,pierce:new Set(),heavy:true});
   a.t=.21;if(++a.n===3)g.overload=null
  }
 }
 function fire(e,a,n,d,v,kind='orb'){
  for(let i=0;i<n&&g.fire.length<92;i++){
   const f=a+(i-(n-1)*.5)*d;
   g.fire.push({x:e.x-6,y:e.y,vx:-Math.cos(f)*v,vy:Math.sin(f)*v,kind,age:0,r:kind==='mine'?11:kind==='ice'?8:5.6})
  }
 }
 function warn(line=false,w=19){
  g.rays.push({line,w,q:line?g.x:g.y,t:1.14,fire:.22})
 }
 function wall(){
  const gap=clamp(g.y+(rng()>.5?60:-60),53,H-53);
  for(let y=13;y<H;y+=24)if(Math.abs(y-gap)>45)fire({x:W+4,y},0,1,0,157+l*5,'leaf')
 }
 function attack(e){
  const a=Math.atan2(g.y-e.y,e.x-g.x),v=128+l*6;
  if(!e.big){
   fire(e,a,l>=7&&e.i===1?3:1,.28,v);
   e.cd=2.45-l*.076;return
  }
  const t=e.turn++,hot=e.phase;
  e.cd=(1.53-l*.045)*(hot?.82:1);
  const dash=()=>{e.raid={y:g.y,t:0};e.cd=l===8?1.73:2.04};
  switch(l){
   case 0:fire(e,a,hot?5:3,.34,155);break;
   case 1:if(t%3===1)dash();else fire(e,a,hot?5:3,.29,v);break;
   case 2:fire(e,t*.39,12,TAU/12,137);if(hot)fire(e,a,1,0,192);break;
   case 3:if(t%2)warn();else fire(e,a,7,.25,v);break;
   case 4:if(t%2===0)wall();else fire(e,a,hot?5:3,.31,145);break;
   case 5:fire(e,a,hot?4:3,.42,162,'ice');break;
   case 6:if(t%2===0)fire(e,a,hot?3:2,.46,224,'mine');else fire(e,a,5,.19,156);break;
   case 7:if(t%2){warn();warn(true,15)}else fire(e,t*.37,12,TAU/12,156);break;
   case 8:if(t%3!==2)dash();else fire(e,a,7,.27,196);break;
   case 9:if(t%2===0){g.flow=2;wall()}else fire(e,a,hot?7:5,.24,166);break;
   case 10:if(t%3===0)wall();else fire(e,a+Math.sin(t)*.16,hot?9:7,.23,192);break;
   default:
    if(t%4===0){warn();if(hot)warn(true,15)}
    if(t%4===1)fire(e,a,hot?5:3,.31,174,'ice');
    if(t%4===2)wall();
    if(t%4===3){fire(e,t*.52,16,TAU/16,148);fire(e,a,hot?3:1,.25,211)}
  }
 }
 function moveFoes(dt){
  if(!dt)return;
  for(const e of g.foes){
   if(e.hp<=0)continue;
   const t=e.age+=dt;
   if(e.big){
    const cy=H/2+105*Math.sin(t*(.9+.04*l)),cx=556+Math.cos(t*1.18)*42;
    if(!e.phase&&e.hp<e.cap*.5){
     e.phase=1;fx(e.x,e.y,'#ff9746',106,'ring',.46);note('Fury!|首领狂暴！',.78)
    }
    if(e.raid){
     const r=e.raid,d=r.t+=dt;
     if(d<.78){e.y+=(r.y-e.y)*Math.min(1,dt*10);e.x+=(570-e.x)*Math.min(1,dt*7)}
     else if(d<1.25){e.x=570-(d-.78)*1400;e.y=r.y}
     else if(d<1.65){e.x=745-(d-1.25)*453;e.y=cy}
     else e.raid=null
    }else{e.x=cx+Math.max(0,1-t)*170;e.y=cy}
   }else{
    const a=e.style===0?0:e.style===1?44:28;
    e.y=clamp(e.base+a*Math.sin(t*(e.style===1?2.6:1.6)+e.i*.98),20,H-20);
    const leave=e.style===0?2.25:e.style===2?3.9:3.04;
    e.x=Math.max(e.home+19*Math.cos(t*2+e.i),e.x-dt*(e.style===0?233:174));
    if(t>leave)e.x=e.home+19*Math.cos(t*2+e.i)-(t-leave)*208
   }
   if(e.x<W&&e.x>g.x+25&&(e.cd-=dt)<=0&&!e.raid)attack(e);
   if(near(e,g.x,g.y,e.r+5))crash()
  }
 }
 function moveShots(dt){
  for(const o of g.shots){
   o.life-=dt;
   if(o.aim&&!(o.delay>0)){
    let dist=Infinity,target;
    for(const e of g.foes){
     if(e.hp<=0||e.x>W+6||e.x<o.x-12)continue;
     const d=(e.x-o.x)**2+(e.y-o.y)**2;
     if(d<dist){target=e;dist=d}
    }
    if(target){const s=438/(Math.sqrt(dist)||1);o.vx=(target.x-o.x)*s;o.vy=(target.y-o.y)*s}
   }
   if(o.delay>0)o.delay-=dt;
   o.x+=o.vx*dt;o.y+=o.vy*dt;
   if(o.clear)for(const b of g.fire)if(near(b,o.x,o.y,o.r+9))b.dead=true;
   for(const e of g.foes){
    if(o.dead||e.hp<=0||e.x>W+3||o.pierce?.has(e)||!near(o,e.x,e.y,e.r+o.r))continue;
    if(o.pierce)o.pierce.add(e);else o.dead=true;
    hurt(e,o.dmg);
    if(o.cold)g.chill=Math.max(.12,g.chill);
    if(o.splash||o.split){
     const r=o.splash||68;
     fx(o.x,o.y,pilots[o.k][6],r,'ring',.23);
     for(const f of g.foes)if(f!==e&&near(f,o.x,o.y,r+f.r))hurt(f,o.dmg*.54)
    }
    if(o.split){
     for(let i=0;i<12;i++)shot(3,o.x,o.y,TAU*i/12,3.4*o.split,{r:4,pierce:new Set([e])});
     hurt(e,8*o.split)
    }
    if(o.bounce)fx(o.x,o.y,'#6affe6',14,'ring',.18)
   }
  }
 }
 function step(dt,input){
  if(g.end)return;
  g.time+=dt;g.swap-=dt;g.immune-=dt;g.freeze-=dt;g.chill-=dt;g.flow-=dt;g.flash-=dt;g.ttl-=dt;
  const speed=255,old=g.y;
  let dx=input.x,dy=input.y;
  if(input.aim){
   const a=input.aim;dx=a.x-g.x;dy=a.y-g.y;
   const ratio=Math.min(1/(dt*speed),1.55/(Math.hypot(dx,dy)||1));dx*=ratio;dy*=ratio
  }else if(dx&&dy){dx*=.707;dy*=.707}
  g.x=clamp(g.x+dt*(speed*dx-(g.flow>0?59:0)),50,410);
  g.y=clamp(g.y+dt*speed*dy,27,H-27);
  g.v=.83*g.v+.17*(g.y-old);
  const delta=dt*(g.freeze>0?0:g.chill>0?.59:1)*pace;
  if(!g.boss&&!g.foes.length&&(g.wait-=dt)<=0){wave();g.wait=.52}
  if(g.held)g.charge=Math.min(1,g.charge+dt*chargeRate/1.25);
  energy(2.95*dt);
  for(let j=0;j<3;j++){
   g.cds[j]=Math.max(0,g.cds[j]-dt);
   if((j||!g.held)&&!g.cds[j])normal(j)
  }
  barrage(dt);
  moveFoes(delta);moveShots(dt);
  const count=g.fire.length;
  for(let j=0;j<count;j++){
   const b=g.fire[j];if(b.dead)continue;
   b.age+=delta;
   if(b.kind!=='mine'||b.age<1.02){b.x+=delta*b.vx;b.y+=delta*b.vy}
   if(b.kind==='mine'&&b.age>1.72){b.dead=true;fire(b,0,9,TAU/9,159)}
   if(b.kind==='ice'&&b.age>1.36){b.dead=true;fire(b,Math.atan2(b.vy,-b.vx),3,.25,183)}
   if(near(b,g.x,g.y,b.r+5)){b.dead=true;crash()}
  }
  for(const r of g.rays)if((r.t-=delta)<r.fire&&Math.abs((r.line?g.x:g.y)-r.q)<r.w+5)crash();
  for(const d of g.drops){
   d.x-=dt*116;
   if(near(d,g.x,g.y,74)){d.x+=(g.x-d.x)*dt*7;d.y+=(g.y-d.y)*dt*7}
   if(near(d,g.x,g.y,25)){
    if(d.life)g.hp=Math.min(g.max,g.hp+1);else energy(18);
    d.dead=true;g.score+=36;fx(d.x,d.y,'#ffe877',23)
   }
  }
  for(const x of g.effects)x.age+=dt;
  for(const e of g.foes)e.flash-=dt;
  g.effects=g.effects.filter(x=>x.age<x.time);
  g.drops=g.drops.filter(within);g.rays=g.rays.filter(r=>r.t>0);
  g.fire=g.fire.filter(within);g.shots=g.shots.filter(o=>within(o)&&o.life>0);
  g.foes=g.foes.filter(e=>e.hp>0&&(e.big||e.x>-45))
 }
 return {g,step,begin,release,change,burst}
}


// Draw the board at fixed logical resolution. The hangar uses a wide camera.
const backdrop=l=>'data:image/webp;base64,'+panoramas[l];
function studio(canvas,pals,l,quiet,tr,hangar=false){
 const c=canvas.getContext('2d',{alpha:false}),w=hangar?880:W,h=hangar?268:H;
 const dpi=hangar?1.5:Math.min(2,Math.max(1,devicePixelRatio||1));
 canvas.width=Math.round(w*dpi);canvas.height=Math.round(h*dpi);
 c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
 c.lineJoin=c.lineCap='round';
 const zone=worlds[l],sky=new Image(),ink='#32213f';
 sky.src=backdrop(l);
 function paint(col,stroke,th=1.6){
  if(col){c.fillStyle=col;c.fill()}
  if(stroke){c.lineWidth=th;c.strokeStyle=stroke;c.stroke()}
 }
 function oval(x,y,a,b,col,line,th){
  c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);paint(col,line,th)
 }
 function poly(pts,col,line,th){
  c.beginPath();
  for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  c.closePath();paint(col,line,th)
 }
 function rect(x,y,a,b,col){c.fillStyle=col;c.fillRect(x,y,a,b)}
 function spark(x,y,r,col,line,n=4,inner=.36,angle=0){
  c.beginPath();
  for(let i=0;i<n*2;i++){
   const a=i*Math.PI/n+angle-Math.PI/2,u=r*(i%2?inner:1);
   c.lineTo(x+u*Math.cos(a),y+u*Math.sin(a))
  }
  c.closePath();paint(col,line,1.35)
 }
 function caption(txt,x,y,s,col='#fffcdf'){
  c.font='900 '+s+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.strokeStyle=ink;c.lineWidth=4;c.strokeText(txt,x,y);c.fillStyle=col;c.fillText(txt,x,y)
 }
 function background(time){
  const t=quiet?0:time;
  c.imageSmoothingEnabled=true;
  if(sky.naturalWidth){
   // Stay inside a single panorama. Faster foreground details scroll independently.
   const extra=hangar?36:156,drift=hangar?.5+.39*Math.sin(t*.16):1-Math.exp(-t/37);
   const height=hangar?423:h+43,dy=hangar?-99:-25+10*Math.cos(t*.115);
   c.drawImage(sky,-Math.round(extra*drift),Math.round(dy),w+extra,height)
  }else rect(0,0,w,h,zone[5]);
  c.imageSmoothingEnabled=false;
  if(!hangar)rect(0,0,w,h,'#21245526');
  for(let i=0;i<26;i++){
   const x=w+20-((i*117+t*(23+i%6*14))%(w+48)),y=(61*i+9)%h;
   if(i%3)spark(x,y,2+i%4+Math.sin(i+t*3),'#ffffe4b0');
   else rect(x,y,11+i,1.15,'#ffffff85')
  }
  for(let i=0;i<11;i++){
   const x=w+40-(i*79+t*(hangar?32:75+i*4))%(w+90);
   const y=(i*136+33+Math.sin(t+i)*11+(l===9?-16:6)*t+h*20)%h;
   const r=1.8+i%3;
   if(l===1||l===9)oval(x,y,r,r,'#cdffff2b','#eaffff95',.8);
   else if(l===0||l===4)poly([x-r,y-r,x+r,y-1,x+r*1.5,y+r,x,y+r*.7],l?'#cfff85a6':'#ffe3f7dc');
   else if(l===3||l===10)poly([x-r,y,x+2*r,y-r,x,y+r],'#ffce718f');
   else spark(x,y,r,'#ffffef91',null,l===5?6:4,.38,t+i)
  }
  if(l!==9&&l!==11)for(let i=0;i<4;i++){
   const x=w+129-((i*271+t*(hangar?31:80+i*6))%(w+268)),y=h+4-(i%2)*7;
   oval(x+24,y+1,83,11,'#e9ffff42');oval(x-16,y+1,43,15,'#fdfdff52');
   oval(x-59,y+3,37,10,'#fffaef5c')
  }
 }
 // Little propeller planes. The animal sits behind the glass; the cyan light is the hit point.
 function jet(k,rank,j,x,y,size,time,tilt=0){
  const tone=['#f34e3a','#19bfad','#8679ef'][j],dark=['#b82737','#0c7175','#5147a8'][j];
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(size/74,size/74);
  const f=quiet?0:Math.sin(time*23+j);
  poly([-27,4,-53-f*5,7,-46,9,-54,13,-26,11],'#ffbc38','#fa682e');
  poly([-27,6,-46-f*3,9,-27,10],'#ffffde');
  poly([-26,9,-37,-11,-26,-11,-14,1,9,6,-6,13],tone,ink,2);
  poly([-34,-6,-28,-6,-22,0,-31,-1],'#fff5b8');
  poly([4,6,-12,-11,-4,-12,24,4],dark,ink,2);
  const id=pilots[k][0],s=49+rank*2,m=pals.metrics(id,rank);
  pals.draw(c,id,rank,-s*.5-2,6-(m.foot+.5)*s,s);
  poly([9,4,12,-7,15,-10,21,-9,25,1],'#abeef5dd',ink,1.8);
  rect(16,-8,3,6,'#fffddc');
  poly([-30,2,6,-1,23,-1,31,5,30,12,20,17,-2,17,-28,11],tone,ink,2.2);
  poly([-27,8,0,11,26,10,20,15,-2,16,-26,10],dark);
  poly([-26,4,16,2,20,6,-26,7],'#fff4c9');
  poly([21,-1,27,0,31,5,30,12,25,15,21,15],'#ffbe42',ink,1.7);
  oval(32,7,2.5,8+f*8,'#e1f9ffdc','#405982',1.2);
  oval(32,7,4.2,3.4,'#ffeb8a',ink,1.6);
  poly([1,7,17,9,0,23,-17,24,-18,20],tone,ink,2);
  poly([1,9,8,10,-8,22,-14,22],'#ffe590');
  spark(11,8,5,'#fff6ab','#864039',5,.5);
  c.restore()
 }
 function rival(id,big,x,y,size,t,angry,flash){
  const s=big?3:1,a=big?(angry?'#ff613c':'#b573fd'):'#fb617c';
  c.save();c.translate(x,y);c.scale(-size/90,size/90);
  if(big){
   oval(0,-2,48,48,'#52207447','#fff4ab',1.2);
   oval(0,-2,52,52,null,'#fff6db99',1);
   for(let i=0;i<8;i++){
    const r=i*TAU/8+(quiet?0:t*.85);
    spark(50*Math.cos(r),50*Math.sin(r)-2,i%2?3.4:6,'#ffe984','#954677')
   }
  }
  poly([-8,20,-47,2,-39,23,-23,31,24,31,39,23,47,2,8,20],a,ink,2.8);
  const u=86,m=pals.metrics(id,s),feet=25;
  pals.draw(c,id,s,-u/2,feet-u*(m.foot+.5),u);
  if(big){
   const top=feet-u*m.height;
   poly([-14,top+4,-19,top-12,-7,top-7,0,top-18,8,top-6,19,top-12,14,top+4],'#ffcd42',ink,2);
   spark(0,top-4,5.5,'#ff5657','#fffab5')
  }
  oval(0,28,39,11,'#523a75',ink,2.4);
  oval(0,25,37,8,a,ink,1.7);
  for(let j=-1;j<=1;j++)oval(j*21,26,5,3.7,'#fff6b6',ink);
  if(flash>0)oval(0,-2,37,37,'#fffbd98a');
  c.restore()
 }
 function preview(p,t){
  background(t);
  const surge=quiet?0:Math.sin(t*2);
  for(let j=2;j>=0;j--){
   const k=p.crew[j],x=[360,220,188][j],y=[142,110,209][j]+surge*5;
   c.save();c.globalAlpha=.64;
   poly([x-42,y+9,x-300,y+18,x-36,y+22],'#ffefc9');
   c.restore();
   jet(k,star(p.xp[k]),j,x,y,j?90:156,t,j?.055:-.08)
  }
  for(let i=0;i<3;i++)spark(461+i*44,136-3*i,10-i*2,'#fff9ac','#ef8829',5,.53,t);
  rival(zone[2],true,682,133-6*surge,149,t)
 }
 function beam(q,v,wide,hot){
  c.save();
  if(v){c.translate(W,0);c.rotate(Math.PI/2);q=W-q}
  const span=v?H:W;
  rect(0,q-wide,span,wide*2,hot?'#ff244ae0':'#fd194637');
  if(!hot)c.setLineDash([9,6]);
  for(const d of [-wide,wide]){
   c.beginPath();c.moveTo(0,q+d);c.lineTo(span,q+d);paint(null,'#a60840',3.4);paint(null,'#ffefec',1.2)
  }
  if(hot)rect(0,q-wide*.5,span,wide,'#fff2a9');
  c.restore()
 }
 function shot(o,tm){
  const {x,y,k,r,heavy}=o,a=pilots[k][6];
  c.save();c.translate(x,y);c.rotate(Math.atan2(o.vy,o.vx));
  if(r>100){
   oval(-43,0,80,r,'#29ccff7b','#e9feff',4)
  }else if(k===0||k===3&&!o.split){
   if(heavy&&k===0){
    for(const d of [1,-1]){
     poly([r*.8,0,-r*1.5,r*d*1.15,-r*1.1,r*d*.58,-r*1.9,r*d*.54,-r*.9,0],'#ff7936dd','#fff4a8');
     poly([r*.4,0,-r*1.1,r*d*.85,-r*.45,0],'#ffd544')
    }
   }
   poly([r,0,-r*.25,-r*.74,-r*(heavy?2.3:3.2),0,-r*.25,r*.74],a,k===0?'#ba3c34':'#61356f',1.3);
   oval(0,0,r*.68,r*.37,'#fffee6')
  }else if(k===2||k===3||k===5){
   spark(0,0,r+1,a,k===2?'#985913':'#41468e',k===2?5:k===3?11:6,k===3?.7:.46,tm*5);
   oval(0,0,r*.44,r*.44,'#fffce4')
  }else{
   oval(0,0,r,r,k===1?'#25bb89':'#30c4ffc4','#244b6c',1.4);
   oval(0,0,r*.81,r*.81,null,'#fbfff7',1.5);
   if(k===1)spark(0,0,.72*r,'#bbffb3',null,6,.83,tm*4);
   else oval(r*.32,-r*.3,r*.25,r*.2,'#f7ffff')
  }
  c.restore()
 }
 function hazard(b,t){
  const {x,y,r,kind}=b;
  if(kind==='mine'||kind==='ice')spark(x,y,r+2,kind==='ice'?'#d6feff':'#542147','#6b163c',kind==='ice'?6:9,.68,t*2);
  if(kind==='leaf')poly([x-9,y,x-1,y-7,x+8,y-7,x+5,y+3,x-2,y+6],'#ffa12d','#641938',1.7);
  oval(x,y,r,r,kind==='mine'?'#842251':'#fd245a','#591137',1.65);
  oval(x,y,r*.6,r*.6,kind==='mine'&&b.age>1.1?'#ff6e29':'#fff9bb')
 }
 function effect(o){
  const t=o.age/o.time,{x,y,r,col,kind}=o;
  c.save();c.globalAlpha=1-t;
  if(kind==='bolt'){
   c.beginPath();c.moveTo(x,y);
   for(let i=1;i<8;i++)c.lineTo(x+(o.x2-x)*i/8,y+(o.y2-y)*i/8+(i%2?9:-9));
   c.lineTo(o.x2,o.y2);paint(null,'#9657fa',8);paint(null,col,4)
  }else{
   if(kind==='meteor')poly([x,y+10,x+121,y-280,x+12,y-3],col,'#ffec8c');
   oval(x,y,Math.max(1,r*t),Math.max(1,r*t),null,col,r>100?8:2.5);
   if(!quiet&&kind!=='ring')for(let j=0;j<7;j++){
    const a=j*TAU/7;spark(x+Math.cos(a)*r*t,y+Math.sin(a)*r*t,6-4*t,'#fffedb',col)
   }
  }
  c.restore()
 }
 function fight(g){
  const tm=g.time;
  background(tm);
  if(g.flow>0)for(let i=0;i<16;i++)rect(W-((i*97+tm*290)%W),i*23,52,2,'#acffffad');
  if(g.freeze>0||g.chill>0)rect(0,0,W,H,g.freeze>0?'#8be5ff69':'#90e7ff24');
  if(!quiet&&g.flash>0)rect(0,0,W,H,'#ffffdd36');
  for(const r of g.rays)beam(r.q,r.line,r.w,r.t<r.fire);
  if(g.boss?.raid?.t<.78)beam(g.boss.raid.y,false,41,false);
  for(const e of g.foes){
   rival(e.id,e.big,e.x,e.y,e.big?87:41,tm,e.phase,e.flash);
   if(!e.big&&e.hp<e.cap){
    rect(e.x-11,e.y-21,22,3,ink);rect(e.x-10,e.y-20,20*e.hp/e.cap,1.5,'#ffb381')
   }
  }
  for(const d of g.drops){
   oval(d.x,d.y,11,11,d.life?'#2bac7d':'#39437e',ink);
   if(d.life){rect(d.x-6,d.y-2,12,4,'white');rect(d.x-2,d.y-6,4,12,'white')}
   else spark(d.x,d.y,8,'#ffe959',null,5,.51,tm)
  }
  for(const o of g.shots)shot(o,tm);
  for(const o of g.effects)effect(o);
  for(let j=2;j>=0;j--){
   const [x,y]=wing(g,j),k=g.order[j];
   jet(k,star(g.xp[k]),j,x,y+(j&&!quiet?Math.sin(tm*5+j)*1.5:0),j?35:61,tm,g.v*.029)
  }
  if(g.held){
   const n=g.charge;
   oval(g.x+26,g.y+4,4+n*9,4+n*9,pilots[g.order[0]][6]+'c0','#ffffdb');
   spark(g.x+26,g.y+4,5+n*12,'#fffde3',null,4,.28,tm*4)
  }
  for(const b of g.fire)hazard(b,tm);
  if(g.guard||g.immune>0){
   const r=33+(quiet?0:Math.sin(tm*7)*2);
   oval(g.x,g.y,r,r,g.guard?'#52f3b530':'#ffec602a',g.guard?'#5affd5':'#fff694',2.8)
  }
  oval(g.x,g.y,5,5,'#08dbff',ink,2.1);
  oval(g.x,g.y,2,2,'white');
  if(g.ttl>0)caption(tr(g.banner),W/2,26,16);
  else if(g.flow>0)caption(tr('Undertow|逆流'),W/2,24,14);
  else if(g.freeze>0)caption(tr('Frozen|冰封')+' '+g.freeze.toFixed(1)+' s',W/2,24,14);
 }
 return {preview,fight,sky}
}


const css=`
dialog.cottage:has(.sflight){width:min(930px,96vw);max-height:98dvh;background:#fff8e2;border:3px solid #483044;box-shadow:0 4px #2e213b,0 12px 40px #180f295c}
dialog.cottage:has(.sflight) .dcontent{padding:10px 13px}
dialog.cottage:has(.sflight) .dtop{padding:6px 15px;border-bottom:2px solid #503447;background:linear-gradient(110deg,#282849,#444477 68%,#263259)}
dialog.cottage:has(.sflight) .dtop h2{color:#fff1bb;font:900 20px var(--ui);letter-spacing:.05em}
dialog.cottage:has(.sflight) .dtop h2:before{content:"✦";color:#ffd654}
dialog.cottage:has(.sflight) .dtop button{width:32px;height:32px;background:#ffffff17;color:#fff3ca;border:1px solid #ffffff4a}
.sflight{font:600 14px/1.42 var(--ui);color:#352b4a;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;letter-spacing:0}
.sflight img{image-rendering:pixelated;object-fit:contain;vertical-align:middle;pointer-events:none}
.sflight button{font-weight:800;border:1.5px solid #bba383;background:#fffefa;color:#443450;box-shadow:0 2px #dfc195;padding:7px 13px;min-height:36px;line-height:1.3;transition:filter .12s}
.sflight button:hover:enabled{filter:brightness(1.03) saturate(1.15);border-color:#735333}
.sflight button:active:enabled{filter:brightness(.95);transform:translateY(1px)}
.sflight button:disabled{opacity:.44;cursor:default;box-shadow:none}
.sflight button.sf-link,.sflight .sf-foot button{color:#564365;box-shadow:none;border:0;background:transparent;padding:6px}
.sflight button.sf-primary{font-size:17px;letter-spacing:.05em;padding:10px 32px;min-width:168px;background:linear-gradient(#ffe270,#ffad3c);color:#522c28;border:2px solid #813f29;box-shadow:inset 0 2px #fff1a4,0 3px #ad562a}
.sflight button.sf-primary em{font:900 24px/15px system-ui}
.sflight button.sf-mapbtn{background:#eae6ff;border-color:#6c558e;color:#42316a;box-shadow:0 2px #8975ac}
.sflight .sf-mapbtn:before{content:'✧';color:#715bb2;font-size:18px}
.sflight .sf-art,.sflight .sf-arena{position:relative;overflow:hidden;border:2px solid #3c3151;border-radius:14px;isolation:isolate}
.sflight canvas{display:block;width:100%;height:auto;outline:none;max-width:none}
.sflight .sf-art:after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 2px #ffffff54;border-radius:12px}
.sflight .sf-title{position:absolute;left:0;top:0;background:linear-gradient(115deg,#182747e8,#233767c9);border-bottom:2px solid #ffd772;border-right:2px solid #ffd772;color:white;border-radius:0 0 24px 0;padding:10px 27px 11px 18px;text-shadow:0 2px #1f203999}
.sflight .sf-title span{display:block;font-size:12px;color:#ffe399;letter-spacing:.09em}
.sflight .sf-title strong{font-size:clamp(17px,2.5vw,24px);font-weight:900;line-height:1.35;letter-spacing:.04em}
.sflight .sf-rival{position:absolute;bottom:6%;left:77.5%;transform:translateX(-50%);white-space:nowrap;color:white;border:1.5px solid #ffd986;border-radius:18px;background:#38234ded;padding:4px 15px;box-shadow:0 2px 0 #411942a8}
.sflight .sf-go,.sflight .sf-heading,.sflight .sf-sub,.sflight .sf-foot,.sflight .sf-row,.sflight .sf-result,.sflight .sf-hud,.sflight .sf-dock{display:flex;align-items:center;gap:10px}
.sflight .sf-go{margin:9px 1px 12px}
.sflight .sf-go .sf-record{display:flex;align-items:center;gap:5px;color:#74503a}
.sflight .sf-go .sf-primary{margin-left:auto}
.sflight .sf-stars{font:900 15px/1.17 system-ui;color:#ffbb26;-webkit-text-stroke:.65px #a25412;letter-spacing:1px}
.sflight .sf-stars i{font-style:normal;color:#e2d8bc;-webkit-text-stroke:.5px #ab926f}
.sflight .sf-panels{display:grid;grid-template-columns:1.86fr 1fr;gap:10px}
.sflight .sf-panels>div{padding:11px 12px;background:#fffefa;border:1.5px solid #d9bd95;box-shadow:0 2px #edd5a5;border-radius:13px;min-width:0}
.sflight .sf-heading{margin:0 0 9px;gap:6px;min-height:23px;justify-content:space-between}
.sflight .sf-heading strong{font-size:16px;font-weight:900}
.sflight .sf-heading span,.sflight .sf-auto,.sflight .sf-tip,.sflight .sf-foot,.sflight .sf-hints{font-size:12px;color:#715d57}
.sflight .sf-roster{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.sflight .sf-card{position:relative;flex-direction:column;gap:2px;padding:15px 0 5px;font-size:12px;color:#443652;background:#faf4e7;border:1px solid #d7c6a6;box-shadow:0 2px #cdb894}
.sflight .sf-card img{width:min(100%,54px);aspect-ratio:1}
.sflight .sf-card[aria-pressed=true]{background:#dcf6f3;border-color:#3e9e95;box-shadow:0 2px #3c847b}
.sflight .sf-card:has(span:first-child){border-width:1.5px}
.sflight .sf-card span:first-child{border-radius:8px 0 8px 0;background:#267a75;color:white;position:absolute;top:-1px;left:-1px;z-index:1;font-size:10px;padding:2px 6px}
.sflight .sf-card.lead{background:#fff0c3;border-color:#dc8635;box-shadow:0 2px #ba5918}
.sflight .sf-card.lead span:first-child{background:#b75917}
.sflight .sf-card .sf-stars{font-size:12px}
.sflight .sf-moves{display:flex;align-items:center;gap:5px 14px;flex-wrap:wrap;margin-top:12px;font-size:13px}
.sflight .sf-moves b{color:#b9432f;margin-right:5px}
.sflight .sf-moves span:nth-child(2) b{color:#086c80}
.sflight .sf-moves span:nth-child(3) b{color:#753fbb}
.sflight .sf-tip{margin-top:5px}
.sflight .sf-stats{display:flex;flex-direction:column;gap:4px}
.sflight .sf-stats .sf-heading{justify-content:start;margin-bottom:0}
.sflight .sf-heading .sf-points{margin-left:auto;color:#734112;background:#ffe39e;padding:2px 8px;border-radius:20px}
.sflight .sf-heading .sf-link{padding:0;font-size:12px;min-height:25px;color:#71588d}
.sflight .sf-stat{display:grid;flex:1;grid-template-columns:3.7em 1fr 34px 34px;align-items:center;gap:7px}
.sflight .sf-stat small{font-size:11px;display:block;margin-top:2px;color:#614c5b;white-space:nowrap}
.sflight .sf-stat button{padding:0;min-height:32px;min-width:0;font-size:18px;border-color:#bea984}
.sflight .sf-stat button:last-child{background:#e2f5ed;color:#1a625c;border-color:#6b9d84;box-shadow:0 2px #8eb699}
.sflight .sf-bars{display:flex;gap:2px}
.sflight .sf-bars i{flex:1;height:8px;background:#e8e1d5;border-radius:2px}
.sflight .sf-bars .on{background:#f0873e}
.sflight .sf-stat:nth-child(3) .on{background:#e54d64}
.sflight .sf-stat:nth-child(4) .on{background:#389cbd}
.sflight .sf-auto{text-align:center}
.sflight .sf-intro{margin:11px 0 6px;padding:7px 10px;border-radius:8px;background:#ece9fc;font-size:13px}
.sflight .sf-intro strong{color:#564493;margin-right:5px}
.sflight .sf-hints{text-align:center;margin:6px auto}
.sflight .sf-foot{border-top:1px dashed #cdb897;margin-top:7px;padding-top:4px;gap:10px}
.sflight .sf-foot button{font-size:13px;min-height:30px}
.sflight .sf-foot span{margin-left:auto}
.sflight .sf-sub{justify-content:space-between;margin:2px auto 12px;font-size:18px}
.sflight .sf-sub button{font-size:14px}
.sflight .sf-grid,.sflight .sf-award{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:12px 0 18px}
.sflight .sf-grid button{position:relative;background-size:cover;box-shadow:0 2px #504067;border-color:#3e3255;display:flex;flex-direction:column;padding:7px 2px;gap:1px;color:#fff;font-size:15px;text-shadow:0 1px 3px #15192d}
.sflight .sf-grid img,.sflight .sf-award img{width:clamp(54px,7vw,78px)}
.sflight .sf-grid button>i{position:absolute;left:6px;top:6px;background:#272141de;border-radius:6px;padding:2px 5px;font-style:normal;color:#ffe490;font-size:12px}
.sflight .sf-grid .sf-stars{font-size:14px}
.sflight .sf-grid .sf-stars i{color:#615474;-webkit-text-stroke:.7px #faedc6}
.sflight .sf-note{display:flex;align-items:center;gap:18px;padding:14px 10px;border-top:1px dashed #d8bd8f;line-height:1.65}
.sflight .sf-note b{min-width:4em;color:#985539}
.sflight .sf-award{grid-template-columns:repeat(3,minmax(0,1fr))}
.sflight .sf-award button{flex-direction:column;background:#fff5d6;border-color:#c98b49;gap:4px;padding:10px 0}
.sflight .sf-award button:hover{background:#ffeaaf}
.sflight .sf-award small{color:#79542b;font-size:12px}
.sflight .sf-result{justify-content:center;flex-wrap:wrap;font-size:16px;margin:14px auto}
.sflight .sf-result strong{font-size:22px}
.sflight .sf-result .sf-stars{font-size:22px}
.sflight .sf-result span:last-child{color:#67534f;font-size:14px}
.sflight.sf-finish p{text-align:center}
.sflight .sf-row{justify-content:center;margin:12px 0}
.sflight .sf-row button{min-height:42px}
.sflight .sf-row .sf-primary{font-size:15px;min-width:0;padding:8px 20px}
dialog.cottage:has(.sf-battle){width:min(1030px,98vw,calc((98dvh - 205px)*1.91));min-width:min(96vw,480px);max-width:98vw}
dialog.cottage:has(.sf-battle) .dcontent{padding:4px 9px}
.sflight .sf-hud{margin-bottom:6px;gap:8px;font-weight:900;font-variant-numeric:tabular-nums}
.sflight .sf-hp{color:#d03651;white-space:nowrap;font-size:16px}
.sflight .sf-hp.low{background:#ffe7dd}
.sflight .sf-wave{flex:1;line-height:1.35;text-align:center;background:#e5e9ef;border-radius:7px;padding:4px 0;font-size:13px}
.sflight .sf-wave.fight{background:linear-gradient(90deg,#ffa396 var(--gauge),#e0d6df var(--gauge))}
.sflight .sf-hud button{min-height:32px;font-size:13px;padding:5px 12px}
.sflight .sf-dock{margin:7px auto;gap:8px;display:grid;grid-template-columns:1.3fr 1fr 1fr}
.sflight .sf-arena{background:#383253}
.sflight .sf-shade:not([hidden]){position:absolute;inset:0;background:#17132fcb;color:#fff8df;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:10px}
.sflight .sf-shade strong{font-size:22px;margin:6px}
.sflight .sf-arena canvas,.sflight .sf-dock button{touch-action:none;cursor:pointer}
.sflight .sf-swap{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
.sflight .sf-swap>div,.sflight .sf-swap button,.sflight .sf-key{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:2px 0;min-height:56px;min-width:0}
.sflight .sf-swap img{width:35px;max-width:88%}
.sflight .sf-swap small,.sflight .sf-swap b{max-width:100%;font-size:11px}
.sflight .sf-swap>div{background:#ffe498;border-radius:8px}
.sflight button.sf-key{background:linear-gradient(90deg,#a7f1ed var(--gauge,0%),#e0f4ff var(--gauge,0%));border:1.5px solid #287182;box-shadow:0 3px #3d777d;color:#184463;font-size:16px}
.sflight .sf-key small{font-size:12px}
.sflight button.sf-burst{background:linear-gradient(90deg,#c8bbff var(--gauge,0%),#ece6fa var(--gauge,0%));border-color:#7056a2;box-shadow:0 3px #62477c;color:#3e266b}
.sflight button.charged{background:linear-gradient(#ffe877,#ffa849);border-color:#98431f;box-shadow:0 3px #96371c;color:#542634}
@media(max-width:790px){
.sflight .sf-panels{grid-template-columns:1.7fr 1fr}
.sflight .sf-card{font-size:11px}
.sflight .sf-roster{gap:4px}
.sflight .sf-moves{font-size:12px;gap:3px 7px}
.sflight .sf-panels>div{padding:9px}
.sflight .sf-stat{grid-template-columns:3.1em 1fr 30px 30px;gap:4px}
.sflight .sf-hints{font-size:11px}
.sflight .sf-title{padding:6px 14px 7px 10px}
}
@media(max-width:690px){
dialog.cottage:has(.sflight) .dcontent{padding:7px}
.sflight .sf-panels{grid-template-columns:1fr;gap:9px}
.sflight .sf-title{padding:4px 10px 5px;font-size:12px}
.sflight .sf-title span{font-size:10px}
.sflight .sf-rival{padding:2px 8px;font-size:11px;bottom:2%}
.sflight .sf-go{gap:6px;margin:7px 0 10px}
.sflight .sf-go .sf-record{display:none}
.sflight .sf-go button{padding:5px 8px;font-size:13px;min-height:36px}
.sflight .sf-go button.sf-primary{font-size:15px;padding:6px 13px;min-width:0;min-height:39px}
.sflight .sf-card span:first-child{padding:2px 4px}
.sflight .sf-heading{margin-bottom:5px}
.sflight .sf-heading strong{font-size:15px}
.sflight .sf-stat{grid-template-columns:3.8em 1fr 38px 38px;gap:8px}
.sflight .sf-stat>div{display:flex;align-items:center;gap:6px}
.sflight .sf-stat small{width:6.6em;text-align:right}
.sflight .sf-bars{flex:1}
.sflight .sf-foot{gap:3px}
.sflight .sf-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.sflight .sf-grid button{font-size:12px;white-space:normal;line-height:1.25}
.sflight .sf-grid button>i{font-size:10px;top:2px;left:2px}
.sflight .sf-result{gap:6px}
.sflight .sf-award{gap:5px}
.sflight .sf-award small{font-size:11px;white-space:normal}
.sflight .sf-hud{gap:5px}
.sflight .sf-hud button{padding:3px 7px}
.sflight .sf-hp,.sflight .sf-wave,.sflight .sf-total{font-size:12px}
.sflight .sf-dock{grid-template-columns:1fr 1fr;gap:7px}
.sflight .sf-swap{grid-column:1/-1}
.sflight .sf-swap>div,.sflight .sf-swap button{flex-direction:row;min-height:44px}
.sflight .sf-swap small,.sflight .sf-swap b{white-space:normal;font-size:11px}
.sflight .sf-swap img{max-width:39%}
.sflight button.sf-key{font-size:14px;white-space:normal}
}
@media(orientation:landscape) and (max-height:540px){
dialog.cottage:has(.sf-battle){max-height:100dvh;margin:auto;width:99vw;max-width:100vw;border-width:1px;border-radius:7px}
dialog.cottage:has(.sf-battle) .dcontent{padding:2px 6px 4px}
dialog.cottage:has(.sf-battle) .dtop{position:absolute;right:2px;top:1px;border:none;padding:0;background:transparent}
dialog.cottage:has(.sf-battle) .dtop h2{display:none}
dialog.cottage:has(.sf-battle) .dtop button{height:30px;width:30px;background:#383253}
.sflight.sf-battle{display:grid;grid-template-columns:minmax(0,1fr) minmax(135px,21vw);align-items:center;gap:3px 6px}
.sflight .sf-hints{display:none}
.sflight .sf-hud{grid-column:1/-1;margin:0 33px 1px 0}
.sflight .sf-hud button{min-height:27px}
.sflight .sf-arena{width:min(100%,calc((100dvh - 54px)*1.9));justify-self:center}
.sflight .sf-dock{grid-template-columns:1fr;gap:6px;margin:0}
.sflight .sf-swap{grid-template-columns:1fr 1fr;gap:4px}
.sflight .sf-swap>div{display:none}
.sflight .sf-swap button{flex-direction:column;min-height:40px;white-space:normal;font-size:11px}
.sflight .sf-swap img{width:30px}
.sflight button.sf-key{min-height:52px;font-size:14px;white-space:normal}
}
@media(max-width:480px){
.sflight .sf-title{padding:4px 8px;border-radius:0 0 13px}
.sflight .sf-title strong{font-size:14px}
.sflight .sf-title span{font-size:9px}
.sflight .sf-card img{width:100%}
.sflight .sf-card b{font-size:10px;letter-spacing:-.2px}
.sflight .sf-team .sf-heading span{font-size:11px}
.sflight .sf-grid button{min-height:87px}
.sflight .sf-note{padding:10px 6px;font-size:13px}
html[lang=en] .sflight .sf-roster{grid-template-columns:repeat(3,1fr)}
html[lang=en] .sflight .sf-card img{width:40px}
html[lang=en] .sflight .sf-title strong{font-size:12px}
html[lang=en] .sflight .sf-title span{font-size:8px}
}

@media(max-width:690px){
.sflight .sf-art{display:flex;flex-direction:column;background:#29345b}
.sflight .sf-title{order:-1;display:flex;align-items:center;gap:8px;height:28px;padding:0 9px;position:static;border:none;border-radius:0;background:transparent}
.sflight .sf-title span{font-size:10px;letter-spacing:0}
.sflight .sf-title strong{font-size:14px}
.sflight .sf-rival{top:0;bottom:auto;left:auto;right:6px;transform:none;line-height:28px;padding:0;border:0;box-shadow:none;background:none;color:#fff1c2}
.sflight .sf-art canvas{margin:0;width:100%}
.sflight .sf-grid img{margin-left:10px}
.sflight .sf-hints .sf-desktop{display:none}
html[lang=en] .sflight .sf-title span{font-size:10px}
html[lang=en] .sflight .sf-rival{font-size:10px}
html[lang=en] .sflight .sf-title strong{font-size:12px}
}
@media(max-width:370px){
html[lang=en] .sflight .sf-rival{display:none}
.sflight .sf-go button{padding-inline:5px}
.sflight .sf-hud .sf-total{display:none}
}
@media(pointer:coarse){.sflight .sf-hints .sf-desktop{display:none}}
@media(min-width:691px) and (pointer:fine){.sflight .sf-hints .sf-touch{display:none}}
`;


export function mount({root,t,act,ctrl,pals,quiet}){
 const tr=s=>t(...s.split('|')),el=q=>root.querySelector(q),num=i=>String(i+1).padStart(2,'0');
 const img=(id,rank=1)=>`<img alt="" draggable="false" src="${pals.icon(id,rank)}">`;
 const pet=(k,x=p.xp[k])=>img(pilots[k][0],star(x));
 const name=k=>tr(pilots[k][1]),link=(a,s)=>act(a,s,'sf-link');
 const stars=n=>'<span role="img" aria-label="'+n+t(' of 3 stars',' 星')+'" class="sf-stars">'+'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i></span>';
 const scene=p=>num(p.l)+' · '+tr(worlds[p.l][0]),solo=()=>t('Practice','单关练习');
 const footer=()=>`<div class="sf-foot">${ctrl('hutlist',t('Other cottages','其他小屋'))}${link('oldflight',t('Board games','飞行棋'))}<span>${volatile?t('Session only','本次临时进度'):p.solo?t('Practice · separate progress','练习不影响闯关存档'):t('Saved on this device','进度保存在本机')}</span></div>`;
 let run=recall()||fresh(),p=run,mode='',frame=0,live=true,volatile=false;
 let game,display,input,hold,drag,last=0,delay=0,at=0,token=0,badges='';
 const keys=new Set();
 try{badges=localStorage.getItem(BEST)||''}catch{}
 const grade=i=>clamp(Number(badges[i])||0,0,3);
 function save(){
  if(p.solo)return;
  run=p;
  try{localStorage.setItem(SAVE,JSON.stringify(run));volatile=false}catch{volatile=true}
 }
 function resetInput(){
  keys.clear();drag=hold=null;input={x:0,y:0,aim:null};
  if(game){game.g.held=false;game.g.charge=0}
 }
 function page(id,content){
  stop();mode=id;game=null;
  root.innerHTML=`<style>${css}</style><div class="sflight sf-${id}">${content}</div>`;
  const dialog=root.closest('dialog');if(dialog)dialog.scrollTop=0
 }
 function stop(){
  token++;cancelAnimationFrame(frame);frame=0;resetInput();
  if(display)display.sky.onload=null;
  display=null
 }
 const best=()=>stars(grade(p.l));
 function art(){
  const v=display=studio(el('canvas'),pals,p.l,quiet,tr,true),stamp=token;
  let prev=-100;
  const step=now=>{
   if(!live||token!==stamp||!root.isConnected)return;
   if(now-prev>=42||quiet){v.preview(p,now/1000);prev=now}
   if(!quiet)frame=requestAnimationFrame(step)
  };
  v.sky.onload=()=>{if(live&&stamp===token)v.preview(p,quiet?0:performance.now()/1000)};
  step(0)
 }
 function banner(label){
  const z=worlds[p.l];
  return `<div class="sf-art"><canvas aria-hidden="true"></canvas>
  <div class="sf-title"><span>${label}  ·  ${num(p.l)} / 12</span><strong>${tr(z[0])}</strong></div>
  <div class="sf-rival">${t('Boss','首领')} · ${tr(z[1])}</div></div>`
 }
 const labels=t(['Power','Hearts','Charge'],['火力','生命','蓄力']);
 function stats(){
  const left=points(p.l)-spent(p.stats);
  const adj=(i,s,off)=>`<button type="button" data-act="${s>0?'inc':'dec'}:${i}" aria-label="${s>0?t('Raise ','增加'):t('Lower ','减少')}${labels[i]}" ${off?'disabled':''}>${s>0?'+':'−'}</button>`;
  el('.sf-stats').innerHTML=`<div class="sf-heading"><strong>${t('Tune up','属性加点')}</strong><span class="sf-points">${t('Points','剩余')} ${left} / ${points(p.l)}</span>${link('reset',t('Reset','重置'))}</div>
   ${p.stats.map((n,i)=>`<div class="sf-stat"><b>${labels[i]}</b><div><div class="sf-bars">${Array.from({length:MAX},(_,j)=>`<i class="${j<n?'on':''}"></i>`).join('')}</div>
   <small>${[t('Damage ','伤害 ')+'+'+n*9.5+'%',(5+n)+t(' HP',' 点生命'),t('Speed ','速度 ')+'+'+n*15+'%'][i]}</small></div>
   ${adj(i,-1,n===0)}${adj(i,1,!left||n>=MAX)}</div>`).join('')}
   <div class="sf-auto">${t('Unused points are balanced at launch.','起飞时自动均分剩余点数。')}</div>`
 }
 function team(){
  const k=p.crew[0],v=pilots[k];
  el('.sf-team').innerHTML=`<div class="sf-heading"><strong>${t('Flight crew','出战小队')}</strong><span>${t('Last 3 picks fly · newest leads','点选队长，最近选的 3 只出战')}</span></div>
   <div class="sf-roster">${pilots.map((row,j)=>{
    const slot=p.crew.indexOf(j);
    return `<button type="button" class="sf-card ${slot===0?'lead':''}" data-act="pet:${j}" aria-pressed="${slot!==-1}">
     ${slot<0?'':`<span>${slot===0?t('Lead','队长'):t('Wing ','僚机')+slot}</span>`}
     ${pet(j)}<b>${name(j)}</b>${stars(star(p.xp[j]))}</button>`
   }).join('')}</div>
   <div class="sf-moves"><span><b>${t('Auto','普攻')}</b>${tr(v[2])}</span><span><b>${t('Hold','蓄力')}</b>${tr(v[3])}</span><span><b>${t('Burst','大招')}</b>${tr(v[4])}</span></div>
   <div class="sf-tip">${tr(v[5])} · ${t('Pilot power','萌宠伤害')} +${Math.round((scale(p.xp[k])-1)*100)}%</div>`;
  if(display)display.preview(p,quiet?0:performance.now()/1000)
 }
 function ready(){
  if(p.pending)return finish(p.pending);
  page('ready',banner(p.solo?solo():t('Voyage','连续闯关'))+`
   <div class="sf-go">${act('map',t('Star map','星域图'),'sf-mapbtn')}${link('guide',t('Controls','怎么玩'))}
    <div class="sf-record">${t('Best','最佳')} ${best()}</div>
    ${act('play',t('Take off','起飞迎战')+' <em>›</em>','sf-primary')}</div>
   <div class="sf-panels"><div class="sf-team"></div><div class="sf-stats"></div></div>
   <div class="sf-intro"><strong>${t('Scout report','首领情报')}</strong> ${tr(worlds[p.l][6])}</div>
   <div class="sf-hints">${basic()}</div>
   ${p.solo?act('run',t('Return to voyage','回到连续闯关')+' · '+scene(run),'sf-resume'):''}`+footer());
  team();stats();art()
 }
 function map(){
  page('map',`<div class="sf-sub"><strong>${t('Star map','十二星域')}</strong>${act('home',t('Back','返回'))}</div>
  <p>${t('Choose a sky to practise. Voyage progress stays safe.','点选任一星域单独练习，不会覆盖连续闯关的进度。')}</p>
  <div class="sf-grid">${worlds.map((z,i)=>`<button type="button" data-act="select:${i}" style="background-color:${z[5]};background-image:linear-gradient(0deg,#170f41df,transparent 85%),url(${backdrop(i)})">
  <i>${num(i)}</i>${img(z[2],3)}<b>${tr(z[0])}</b>${stars(grade(i))}</button>`).join('')}</div>
  ${act('run',t('Voyage','继续闯关')+' · '+scene(run),'sf-primary')}`+footer())
 }
 function basic(){return '<span class="sf-touch">'+t('Drag to steer · Hold and release to charge · Tap a wing to swap','拖动走位，长按蓄力后松开发射，点僚机头像换队长')+'</span><span class="sf-desktop">'+t('Arrows or drag to move · Hold J and release · K burst · L swap · P pause','方向键或拖动走位 · 长按 J 松开发射 · K 大招 · L 换队长 · P 暂停')+'</span>'}
 function guide(){
  const lines=t([
   ['Steer','Use WASD, arrows or drag anywhere on the sky. Protect the blue dot on your lead plane. Wings cannot be hit.'],
   ['Charge','All three fire automatically. Hold J, Space or the charge button, then release. A full turtle charge blocks one hit.'],
   ['Burst','Collect stars for energy and green crosses for health. At 100% press K or tap Burst to clear bullets and unleash the leader’s skill.'],
   ['Swap','Press L or tap a wing to change leaders. Press P to pause. Red warning lines mark incoming beams or charges.'],
   ['Grow','After a victory choose one pilot and earn a tuning point. Each star adds 22% damage up to 3 stars, then each upgrade adds 9%.'],
   ['Medals','No damage earns three stars. Finish with 3 or more hearts for two. You can replay any sky on the star map.']
  ],[
   ['走位','方向键、WASD 或在天空任意位置拖动。只要保护队长机身上的蓝点，僚机碰到子弹不会受伤。'],
   ['蓄力','三只萌宠都会自动射击。按住 J、空格键或蓄力键，蓄满再松开。小龟蓄满能多挡一次伤害。'],
   ['大招','捡星星充能，捡绿色十字回血。能量到 100% 时，按 K 或点大招，清除敌弹并发动队长的专属技能。'],
   ['换队长','按 L 或点僚机头像换人。按 P 暂停。出现红色预警线时，及时飞出光束或冲刺区域。'],
   ['成长','过关选一只萌宠升星，再得 1 个属性点。每升一星伤害增加 22%，满三星后每次强化再加 9%。'],
   ['奖章','无伤通关得三星，受伤后剩余至少 3 点生命得两星。星域图可以单独练习，还能刷新星级。']
  ]);
  page('guide',`<div class="sf-sub"><strong>${t('Pilot handbook','飞行手册')}</strong>${act('home',t('Back','返回'))}</div>
   ${lines.map(a=>`<div class="sf-note"><b>${a[0]}</b><span>${a[1]}</span></div>`).join('')}
   ${act('home',t('Back to hangar','回到机库'),'sf-primary')}`)
 }
 function resolve(){
  const g=game.g,won=g.end===1;
  const recap={grade:won?g.hit?g.hp>=3?2:1:3:0,score:g.score};
  if(won){
   record(p.l,recap.grade);
   badges=worlds.map((_,i)=>i===p.l?Math.max(recap.grade,grade(i)):grade(i)).join('');
   if(p.l===11){
    if(!p.solo){run=fresh();try{localStorage.removeItem(SAVE)}catch{}}
   }else{p.pending=recap;save()}
  }
  finish(recap)
 }
 function finish(r){
  const won=!!r.grade,done=won&&p.l===11;
  const tag=won?done?t('Journey complete','星域之旅完成'):t('Sky cleared','星域通关'):t('Try again','再试一次');
  page('finish',banner(tag)+`<div class="sf-result">
   <strong>${tag}</strong> ${won?stars(r.grade):''}
   <span>${t('Score','本关得分')} ${r.score} · ${t('Total','累计')} ${p.score+(won?r.score:0)}</span></div>`+
   (won&&!done?`<p>${t('Choose one pilot to upgrade. One extra tuning point next sky.','选一只萌宠强化，下一关再得 1 个属性点。')}</p>
    <div class="sf-award">${p.crew.map((k,j)=>{
     const xp=p.xp[k],to=star(xp+1);
     return act('gain:'+j,pet(k,xp+1)+`<b>${name(k)}</b>${stars(to)}<small>${xp>=2?t('Power +9%','伤害 +9%'):t('Rank up · +22%','升星 · 伤害 +22%')}</small>`)
    }).join('')}</div>
    <p>${t('Next','下一站')} · ${tr(worlds[p.l+1][0])}</p>`:
   done?`<p>${t('The dragon is home among the stars. Revisit a sky for a perfect medal.','青龙回到了星海。去星域图挑战无伤三星吧！')}</p>
    <div class="sf-row">${act('done',t('Star map','星域图'))}${act('run',p.solo?t('Voyage','连续闯关'):t('New voyage','再来一轮'),'sf-primary')}</div>`:
   `<p>${tr(worlds[p.l][6])}</p>
    <div class="sf-row">${act('home',t('Adjust crew','调整小队'))}${act('play',t('Retry','重试本关'),'sf-primary')}</div>`)+
   (p.solo&&!done?link('run',t('Return to voyage','回到连续闯关')):'')+footer());
  art()
 }

 function prepare(){
  distribute(p.stats,points(p.l));save();
  page('battle',`<div class="sf-hud">
   <div class="sf-hp"></div><b class="sf-wave"></b><span class="sf-total"></span>
   ${act('pause',t('Pause','暂停'))}</div>
   <div class="sf-arena"><canvas tabindex="0" aria-label="${scene(p)}"></canvas>
    <div class="sf-shade" hidden><strong>${t('Paused','暂停飞行')}</strong><span>${tr(worlds[p.l][6])}</span>
     <div class="sf-row">${act('home',t('Hangar','回到机库'))}${act('resume',t('Resume','继续飞行'),'sf-primary')}</div>
    </div>
   </div>
   <div class="sf-dock"><div class="sf-swap"></div>
    <button type="button" data-act="charge" class="sf-key sf-charge"><span></span><small></small></button>
    <button type="button" data-act="burst" class="sf-key sf-burst"><span></span><small></small></button>
   </div>
   <div class="sf-hints">${basic()}</div>`);
  game=launch(p);const cv=el('canvas'),charge=el('.sf-charge'),burst=el('.sf-burst');
  display=studio(cv,pals,p.l,quiet,tr);
  const hp=el('.sf-hp'),wave=el('.sf-wave'),total=el('.sf-total'),swap=el('.sf-swap');
  const ct=charge.firstChild,cs=charge.lastChild,bt=burst.firstChild,bs=burst.lastChild;
  let lead=-1,life='',msg='',score=-1,bar=-1,meter=-1;
  const {g}=game;
  const controls=()=>{
   const k=g.order[0];
   if(lead!==k){
    lead=k;
    swap.innerHTML=`<div>${pet(k)}<b>${name(k)}</b></div>`+g.order.slice(1).map((u,i)=>
     act('swap:'+(i+1),pet(u)+`<small>${t('Swap','换')+name(u)}</small>`)).join('');
    ct.textContent=tr(pilots[k][3]);bt.textContent=tr(pilots[k][4]);
    bar=meter=-1
   }
   const hpText='♥ '+g.hp+'/'+g.max+(g.guard?' ◆':'');
   if(life!==hpText){life=hp.textContent=hpText;hp.classList.toggle('low',g.hp<3)}
   const cur=g.boss?tr(worlds[p.l][1])+' '+Math.ceil(Math.max(0,g.boss.hp/g.boss.cap*100))+'%':
    num(p.l)+' · '+t('Wave ','第 ')+Math.max(1,g.wave)+' / '+g.waves+t('',' 波');
   if(msg!==cur){
    msg=wave.textContent=cur;
    if(g.boss){wave.classList.add('fight');wave.style.setProperty('--gauge',100*clamp(g.boss.hp/g.boss.cap,0,1)+'%')}
   }
   if(score!==g.score){score=g.score;total.textContent=String(score).padStart(5,'0')}
   const a=Math.floor(g.charge*100),b=Math.floor(g.energy);
   if(bar!==a){
    bar=a;charge.style.setProperty('--gauge',a+'%');
    cs.textContent=a===100?t('Release!','松开发射'):a?a+'%':t('Hold J','长按 J 蓄力')
   }
   if(meter!==b){
    meter=b;burst.style.setProperty('--gauge',b+'%');burst.classList.toggle('charged',b===100);
    bs.textContent=t('Burst K','大招 K')+' · '+b+'%'
   }
  };
  cv.onpointerdown=e=>{
   if(mode!=='battle'||drag||e.button>0)return;
   e.preventDefault();cv.focus({preventScroll:true});cv.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY};
   input.aim={x:g.x,y:g.y}
  };
  cv.onpointermove=e=>{
   if(drag?.id!==e.pointerId||!input.aim)return;
   const a=input.aim,b=cv.getBoundingClientRect();
   a.x=clamp(a.x+(e.clientX-drag.x)*W/b.width*1.25,50,410);
   a.y=clamp(a.y+(e.clientY-drag.y)*H/b.height*1.25,27,H-27);
   drag.x=e.clientX;drag.y=e.clientY
  };
  cv.onpointerup=e=>{if(drag?.id===e.pointerId)drag=null};
  cv.onlostpointercapture=cv.onpointercancel=e=>{
   if(drag?.id===e.pointerId){drag=null;input.aim=null}
  };
  charge.onpointerdown=e=>{
   if(mode!=='battle'||hold!=null||e.button>0)return;
   e.preventDefault();hold=e.pointerId;charge.setPointerCapture(hold);game.begin()
  };
  charge.onpointerup=e=>{
   if(hold!==e.pointerId)return;
   hold=null;if(mode==='battle')game.release()
  };
  charge.onlostpointercapture=charge.onpointercancel=e=>{
   if(hold!==e.pointerId)return;
   hold=null;g.held=false;g.charge=0
  };
  display.update=controls;cv.focus({preventScroll:true});resume()
 }
 function loop(now){
  if(!live||mode!=='battle'||!root.isConnected)return;
  const {g}=game;
  delay+=last?Math.min(.10,(now-last)/1000):0;last=now;
  const key=(a,b)=>keys.has(a)||keys.has(b);
  input.x=+key('arrowright','d')-key('arrowleft','a');
  input.y=+key('arrowdown','s')-key('arrowup','w');
  if(input.aim&&!drag&&(input.x||input.y||Math.hypot(input.aim.x-g.x,input.aim.y-g.y)<.5))input.aim=null;
  let update=at===0;
  while(delay>=1/60&&!g.end){game.step(1/60,input);delay-=1/60;update=true}
  if(update){display.fight(g);display.update();at=now}
  if(g.end){resolve();return}
  frame=requestAnimationFrame(loop)
 }
 function resume(){
  mode='battle';el('.sf-shade').hidden=true;el('[data-act="pause"]').disabled=false;
  el('canvas').focus({preventScroll:true});last=at=delay=0;
  cancelAnimationFrame(frame);frame=requestAnimationFrame(loop)
 }
 function pause(){
  if(mode!=='battle')return;
  mode='paused';cancelAnimationFrame(frame);resetInput();display.update();el('.sf-shade').hidden=false;
  el('[data-act="pause"]').disabled=true;el('[data-act="resume"]').focus({preventScroll:true})
 }
 function action(cmd){
  if(!live||typeof cmd!=='string')return;
  const [a,q]=cmd.split(':'),i=Number(q);
  if(a==='home')return ready();
  if(a==='run'){p=run;return ready()}
  if(a==='done'){p=run;return map()}
  if(a==='play')return prepare();
  if(mode==='battle'){
   if(a==='pause')pause();
   if(a==='swap')game.change(i);
   if(a==='burst')game.burst();
   return
  }
  if(mode==='paused'&&a==='resume')return resume();
  if(mode==='finish'&&a==='gain'&&p.pending){
   const score=p.score+p.pending.score;
   p=upgrade(p,i);delete p.pending;p.score=score;save();return ready()
  }
  if(mode==='map'&&a==='select'){p=fresh(i,true);return ready()}
  if(mode!=='ready')return;
  if(a==='map')return map();
  if(a==='guide')return guide();
  if(a==='pet'){
   p.crew=[i,...p.crew.filter(x=>x!==i)].slice(0,3);
   if(p.solo&&!p.score){
    // Practice starts with the same upgrade budget for any choice of pilots.
    const budget=distribute([0,0,0],p.l);
    p.xp=pilots.map((_,j)=>budget[p.crew.indexOf(j)]||0)
   }
   team();save()
  }else if(a==='inc'||a==='dec'||a==='reset'){
   if(a==='inc'&&spent(p.stats)<points(p.l)&&p.stats[i]<MAX)p.stats[i]++;
   if(a==='dec'&&p.stats[i]>0)p.stats[i]--;
   if(a==='reset')p.stats.fill(0);
   stats();save()
  }else return;
  el('[data-act="'+cmd+'"]')?.focus({preventScroll:true})
 }
 function keyboard(e){
  if(!['battle','paused'].includes(mode)||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
  const k=e.key.toLowerCase();
  if(!['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','j',' ','k','l','p'].includes(k))return;
  if(mode==='paused'&&k!=='p')return;
  e.preventDefault();e.stopPropagation();
  if(e.type==='keyup'){
   keys.delete(k);
   if((k==='j'||k===' ')&&hold==null&&!keys.has('j')&&!keys.has(' '))game.release();
   return
  }
  if(e.repeat)return;
  if(k==='p')return mode==='battle'?pause():resume();
  keys.add(k);
  if(k===' '||k==='j')game.begin();
  else if(k==='k')game.burst();
  else if(k==='l')game.change()
 }
 const hidden=()=>{if(document.hidden)pause()};
 ready();
 document.addEventListener('keydown',keyboard,true);document.addEventListener('keyup',keyboard,true);
 window.addEventListener('blur',pause);document.addEventListener('visibilitychange',hidden);
 return {action,dispose(){
  live=false;stop();
  document.removeEventListener('keydown',keyboard,true);document.removeEventListener('keyup',keyboard,true);
  window.removeEventListener('blur',pause);document.removeEventListener('visibilitychange',hidden)
 }}
}


const panoramas=[
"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"
];
