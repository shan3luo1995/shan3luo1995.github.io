/* Pet Meadow · the garden cottage. No external assets and no polling loop. */
const pets={
 chick:[2,3,'Chick','小鸡','Pep talk','鼓劲','At the start, the next pet gains 1 ATK per star.','开战时，身后一位伙伴每星加 1 攻击。'],
 bear:[2,6,'Bear','小熊','Guard','护盾','Start with 2 shield per star.','开战时，每星获得 2 点护盾。'],
 rabbit:[3,4,'Rabbit','小兔','Recover','回血','Survive a hit to heal 2 HP per star, once.','首次受击后若存活，每星回复 2 点生命。'],
 cat:[4,2,'Cat','小猫','Pounce','突袭','The first strike deals 2 extra damage per star.','首次攻击时，每星额外造成 2 点伤害。'],
 turtle:[2,5,'Turtle','小龟','Cover','守护','On defeat, give the next leader 2 shield per star.','倒下时，给最前方伙伴每星 2 点护盾。'],
 hedgehog:[3,3,'Hedgehog','刺猬','Spikes','反刺','On defeat, hit the enemy leader for 2 per star.','倒下时，对敌方最前排每星造成 2 点伤害。'],
 fox:[3,3,'Fox','狐狸','Splash','溅射','Also deal 1 damage per star to the second enemy.','攻击时，每星对第二位敌人追加 1 点伤害。'],
 dog:[2,4,'Pup','小狗','Rally','振奋','Gain 1 ATK per star whenever an ally falls.','每有一位伙伴倒下，每星增加 1 点攻击。']
};
const ids=Object.keys(pets);
const bonds=[
 {key:'guard',pair:['bear','turtle'],third:'hedgehog',en:'Oak guard',zh:'森林壁垒',power:[2,4],effect:n=>[`Front two start with ${n} extra shield.`,`开战时，前两位各加 ${n} 点护盾。`]},
 {key:'claw',pair:['cat','fox'],third:'chick',en:'Twin slash',zh:'焰尾双斩',power:[3,5],effect:n=>[`First cat or fox strike deals ${n} extra damage.`,`猫或狐狸首次出击时追加 ${n} 点伤害，限一次。`]},
 {key:'bloom',pair:['chick','rabbit'],third:'bear',en:'Rebloom',zh:'春日复苏',power:[3,5],effect:n=>[`Rescue the first fallen pet with ${n} HP, up to its max.`,`首位倒下的伙伴恢复 ${n} 点生命，不超过上限。`]},
 {key:'rally',pair:['dog','hedgehog'],third:'fox',en:'Star pack',zh:'星光集结',power:[1,2],effect:n=>[`First ally down gives all survivors +${n} ATK.`,`首位伙伴倒下时，存活队友攻击加 ${n}。`]}
];
const unit=(id,copies=1)=>({id,copies});
const stars=n=>n>=6?3:n>=3?2:1;
function stats(u){
 const star=stars(u.copies),extra=u.copies+star-2,[atk,hp]=pets[u.id];
 return {atk:atk+extra,hp:hp+extra,star}
}
function links(team){
 const set=new Set(team.filter(Boolean).map(u=>u.id));
 return bonds.map(b=>b.pair.every(id=>set.has(id))?1+Number(set.has(b.third)):0)
}
const mix=list=>{
 const a=list.slice();
 for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}
 return a
};
function offer(opening=false,keep=[]){
 const pool=mix(ids.filter(id=>!keep.includes(id)));
 if(opening){
  const pair=mix(bonds)[0].pair;
  return mix(pair.concat(pool.filter(id=>!pair.includes(id)).slice(0,2)))
 }
 return Array.from({length:4},(_,i)=>keep[i]||pool.pop())
}
function recruit(team,id,gold){
 if(!pets[id]||gold<3)return;
 let index=team.findIndex(u=>u?.id===id&&u.copies<6);
 if(index<0)index=team.indexOf(null);
 if(index<0)return;
 const next=team.slice();
 next[index]=unit(id,(team[index]?.copies||0)+1);
 return {next,index}
}
function foe(level,r){
 const n=Math.min(5,r+(level===0&&r<=2?1:2));
 const want=Math.min(Math.floor(n/2),Number(level+r>=3)+Number(level+r>=6));
 const pool=mix(bonds),list=[];
 for(const b of pool.slice(0,want))list.push(...b.pair);
 for(const id of mix(ids)){
  if(list.length>=n)break;
  if(list.includes(id)||pool.slice(want).some(b=>b.pair.includes(id)&&b.pair.some(x=>list.includes(x))))continue;
  list.push(id)
 }
 // Tank and support units lead more often on later levels.
 const order=['bear','turtle','chick','hedgehog','rabbit','cat','fox','dog'];
 const line=mix(list).map(id=>unit(id));
 if(level>=2)line.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
 let extra=Math.max(0,Math.floor((r-1)*[1,1.15,1.6,1.9,2][level])-(level<4?1:0));
 for(let i=0;extra-->0;i++)line[i%n].copies++;
 return line
}
// Every effect is resolved here, independently of playback speed or animation.
function begin(teams){
 const events=[];
 const sides=teams.map((team,s)=>{
  const line=team.filter(Boolean).map(u=>{
   const v=stats(u);
   return {...u,...v,max:v.hp,shield:u.id==='bear'?2*v.star:0,first:true,healed:false}
  });
  const power=links(line).map((tier,j)=>bonds[j].power[tier-1]||0);
  line.forEach((u,j)=>{if(u.id==='chick'&&line[j+1])line[j+1].atk+=u.star});
  if(power[0]){
   for(const u of line.slice(0,2))u.shield+=power[0];
   events.push({s,bond:0,n:power[0]})
  }
  return {line,power}
 });
 return {sides,events}
}
function outcome(sides){
 const [a,b]=sides.map(v=>v.line.length);
 return a&&b?null:a?0:b?1:-1
}
function strike(sides){
 const events=[],front=sides.map(side=>side.line[0]),hits=[];
 function trigger(s,bond){
  const n=sides[s].power[bond];
  if(n){events.push({s,bond,n});sides[s].power[bond]=0}
  return n
 }
 function hit(u,n){
  if(!u||u.hp<=0)return;
  const blocked=Math.min(u.shield,n);
  u.shield-=blocked;u.hp-=n-blocked
 }
 // Both fronts act, even when their simultaneous exchange knocks one out.
 front.forEach((u,s)=>{
  sides[s].last=u.id;
  const enemy=sides[1-s].line;
  let d=u.atk+(u.id==='cat'&&u.first?2*u.star:0);
  if(u.id==='cat'||u.id==='fox')d+=trigger(s,1);
  hits[1-s]=Math.max(0,d-enemy[0].shield);hit(enemy[0],d);
  if(u.id==='fox')hit(enemy[1],u.star);
  u.first=false
 });
 // Resolve simultaneous defeats in waves. One rescue precedes all farewell skills.
 for(;;){
  const fallen=sides.map((side,s)=>{
   const lost=[];
   for(const u of side.line){
    if(u.hp<=0){
     const hp=trigger(s,2);
     if(hp){u.hp=Math.min(u.max,hp);u.healed=true}
     else lost.push(u)
    }else if(u.id==='rabbit'&&u.hp<u.max&&!u.healed){
     const n=Math.min(u.max-u.hp,2*u.star);
     u.hp+=n;u.healed=true;events.push({s,heal:n})
    }
   }
   side.line=side.line.filter(u=>u.hp>0);
   return lost
  });
  if(!fallen[0].length&&!fallen[1].length)break;
  fallen.forEach((out,s)=>{
   const {line}=sides[s];
   if(!out.length||!line.length)return;
   const bonus=trigger(s,3);
   for(const u of line)u.atk+=bonus+(u.id==='dog'?out.length*u.star:0);
   for(const u of out)if(u.id==='turtle')line[0].shield+=2*u.star
  });
  fallen.forEach((out,s)=>{
   for(const u of out)if(u.id==='hedgehog')hit(sides[1-s].line[0],u.star*2)
  })
 }
 return {events,front,hits,winner:outcome(sides)}
}

// Original 26px pieces, mirrored from the centre of each half-row. A single
// sprite sheet is drawn once, only when the cottage is visited.
let sheet,land;
function artwork(){
 if(sheet)return;
 const paper=(w,h)=>{
  const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')
 };
 let c=paper(26*ids.length,26),seed=573;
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
 ids.forEach((id,i)=>{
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
 });
 sheet=c.canvas.toDataURL();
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
 land=c.canvas.toDataURL()
}

const skin=`/* The style lives inside this cottage and disappears on exit. */
dialog.cottage{width:min(590px,96vw);max-height:97dvh;--nut:#694021;--tea:#175e50;--caramel:#c38a47;background:#fff5d8;border-color:#663c21;border-radius:18px}
dialog.cottage .dtop{padding:7px 14px;background:linear-gradient(#fff1c5,#ffdf93);box-shadow:inset 0 2px #fff9db;border-bottom:2px solid #d39d58}
dialog.cottage .dtop h2{letter-spacing:.02em;font-size:clamp(18px,4vw,22px)}
dialog.cottage .dcontent{padding:10px 14px 12px}
dialog.cottage .xbtn{border:1.5px solid #ba8242;color:#744325;background:#fff3cc;box-shadow:0 2px #d09c59;width:32px;height:32px}
dialog.cottage .xbtn:focus:not(:focus-visible){outline:none}
#cabinplay{--ink:#57341e;font-size:14px;color:var(--nut);font-variant-numeric:tabular-nums}
#cabinplay .gline,#cabinplay [hidden]{display:none}
#cabinplay .gbasin.game6{background:none;border:0;box-shadow:none;overflow:visible}
#cabinplay .glevels{grid-template-columns:auto repeat(5,minmax(0,1fr)) auto;gap:6px;margin:0 0 10px;font-size:14px}
#cabinplay .glevels button,#pc-content :is(.pm-shophead,.pm-tabs,.pm-actions) button{border:1.5px solid #bc894a;min-height:32px;background:linear-gradient(#fffdf0,#ffebbb);box-shadow:0 2px #c89050;color:#744522;border-radius:9px;gap:4px}
#cabinplay .glevels button[aria-pressed=true],#pc-content .pm-tabs button.current,#pc-content .pm-shophead button[aria-pressed=true]{background:#26735d;color:white;box-shadow:0 2px #124536;border-color:#215646}
#cabinplay .glevels [data-act=guide]{font-size:13px;padding:0 9px;color:var(--tea);gap:6px}
#cabinplay .gfoot{margin-top:11px}
#cabinplay .gfoot button{min-height:30px;font-size:13px;padding:3px 10px}
#pc-content button:disabled{cursor:default}
#pc-content button:not(:disabled):hover,#cabinplay .glevels button:hover{filter:brightness(1.05)}
#pc-content button:active:not(:disabled){transform:translateY(2px)}
#pc-content{--piece:clamp(42px,min(12vw,7.4dvh),58px);--card:clamp(38px,min(11vw,6.65dvh),52px);font-size:13px}
.pm-animal{display:inline-block;width:var(--piece);aspect-ratio:1;flex:none;background:var(--pm-sheet) no-repeat 0 0/800% 100%;image-rendering:pixelated;vertical-align:middle;pointer-events:none}
.pm-icon{display:inline-block;position:relative;width:1em;height:1em;vertical-align:-.13em;flex:none;font-style:normal}
.pm-heart{background:linear-gradient(#ff9d9b 0 16%,#ff5763 16% 65%,#d8254c 65%);clip-path:polygon(0 18%,17% 18%,17% 3%,42% 3%,42% 19%,58% 19%,58% 3%,83% 3%,83% 18%,100% 18%,100% 52%,83% 52%,83% 69%,67% 69%,67% 84%,51% 100%,33% 84%,33% 69%,17% 69%,17% 52%,0 52%)}
.pm-heart.off{background:#c8b498}
.pm-coin{background:#ffca27;border:1.5px solid #b86116;border-radius:50%;box-shadow:inset 1px 1px #ffef97,inset -1px -1px #e7990f}
.pm-coin:after{content:'';position:absolute;inset:19% 37%;background:#c77813;box-shadow:1px 0 #fff27c}
.pm-blade,.pm-swords:before,.pm-swords:after{width:1em;height:1em;background:linear-gradient(45deg,#955235 0 18%,#f4971f 18% 34%,#fff4ae 34% 56%,#fffbe4 56%);clip-path:polygon(8% 80%,23% 65%,9% 51%,20% 41%,34% 54%,77% 7%,99% 1%,92% 26%,47% 67%,60% 80%,49% 92%,35% 78%,20% 93%,20% 100%,0 100%,0 80%)}
.pm-swords:before,.pm-swords:after{content:'';position:absolute;inset:0}.pm-swords:after{transform:scaleX(-1)}
.pm-shield{background:#70cfff;clip-path:polygon(0 17%,50% 0,100% 17%,92% 64%,50% 100%,8% 64%)}
.pm-win{background:linear-gradient(95deg,#ee920b,#ffdc37 52%,#e89112);clip-path:polygon(0 12%,21% 12%,21% 0,80% 0,80% 12%,100% 12%,92% 44%,72% 56%,58% 66%,58% 80%,78% 80%,78% 99%,22% 99%,22% 80%,42% 80%,42% 66%,28% 56%,8% 44%)}
.pm-book-icon{border:2px solid #37785b;border-radius:2px;background:linear-gradient(90deg,#fffced 45%,#37785b 45% 55%,#fffced 55%);transform:skewY(-3deg)}
.pm-lock{border-radius:3px;background:currentColor;width:.88em;height:.66em;margin:4px 2px 0 0}
.pm-lock:before{content:'';position:absolute;inset:-60% 17% 30%;border:2px solid;border-radius:4px}
.pm-lock:after{content:'';position:absolute;inset:25% 41%;background:#f2bc62}
.pm-grass{position:relative;isolation:isolate;background:#aece64;border:2px solid #876334;border-radius:13px;overflow:hidden;padding:8px 0 14px;box-shadow:0 2px #e2b967}
.pm-grass:before{content:'';position:absolute;inset:0;z-index:-1;background:var(--pm-land) no-repeat center/100% 100%;image-rendering:pixelated;box-shadow:inset 0 1px 6px #55390f3d}
.pm-hud,.pm-hud>*,.pm-stats,.pm-badge,.pm-label,.pm-shophead,.pm-price,.pm-actions,.pm-tabs,.pm-row,#pm-feed,.pm-trait,.pm-recipe>div,.pm-lineup{display:flex;align-items:center}
.pm-hud{padding:0 9px;gap:6px}
.pm-hud>*{justify-content:center;gap:4px;padding:3px 8px;min-height:26px;line-height:1;color:#66361a;background:#fff5cf;border:1.5px solid #a36b34;box-shadow:0 2px #60411d61;border-radius:8px;font-weight:800;font-size:14px}
.pm-hud>*:first-child{margin-right:auto;color:#fff4c6;background:#704329;border-color:#54371b;letter-spacing:.03em}
.pm-hud .pm-icon{font-size:16px}
.pm-lane{position:relative;margin:6px 0 0}
.pm-label{gap:5px;padding:0 10px;height:22px;font-size:12px}
.pm-label b,.pm-badge,.pm-label small{background:#136954;color:#fffcec;padding:2px 9px;border-radius:6px;line-height:1.4;font-weight:800;box-shadow:0 1px #5246245c}
.pm-label b{padding-right:13px;clip-path:polygon(0 0,100% 0,91% 50%,100% 100%,0 100%)}
.pm-enemy .pm-label b{background:#a54133}
.pm-label small{background:#fffadddc;color:#51542b;font-size:11px;font-weight:600;padding:2px 6px}
.pm-badge{background:var(--tone);gap:3px;font-size:11px}
.pm-badge.guard,.guard{--tone:#26598c}.pm-badge.bloom,.bloom{--tone:#ae355e}.pm-badge.claw,.claw{--tone:#ae4312}.pm-badge.rally,.rally{--tone:#764aa0}
.pm-row{display:flex;padding:0 4%;justify-content:center;margin-top:1px}
#pc-content .pm-row>*{width:20%;min-width:0;position:relative;display:flex;align-items:center;justify-content:end;flex-direction:column;height:calc(var(--piece) + 20px);gap:0;color:white}
.pm-stats{justify-content:center;background:#372a27df;gap:3px;border-radius:6px;padding:3px 5px;font:800 12px/1 var(--ui);color:#fffdfa;position:relative;box-shadow:0 1px #46260966}
.pm-stats i+i{margin-left:2px}.pm-stats .pm-heart{background:#ff6a75}
.pm-piece:before,.pm-space span{content:'';position:absolute;bottom:16px;width:80%;max-width:84px;height:30%;background:#3d6d2d69;border-radius:50%}
.pm-space span{display:grid;place-items:center;font-weight:bold;font-size:24px;color:#fffed8;line-height:1;height:54%;aspect-ratio:1.25;width:auto;bottom:15%;border:2px dashed #ffffd3c7;background:#50843569}
.pm-space:not(:disabled) span{background:#fff7a4b8;color:#527f40;border-color:white}
.pm-piece .pm-animal{position:relative;margin-bottom:3px}
.pm-piece small{position:absolute;top:-4px;right:4px;z-index:2;color:#ffe858;text-shadow:1px 0 #88411e,-1px 0 #88411e,0 1px #88411e,0 -1px #88411e;letter-spacing:-1px}
.pm-pick{background:#fff5a74d;outline:2px solid #fff196;box-shadow:0 0 0 3px #be7b2a}
.pm-pick .pm-animal{transform:translateY(-3px);filter:drop-shadow(0 -3px 4px #fff5a3)}
.pm-shophead{gap:7px;margin:10px 0 8px}
.pm-shophead strong{font-size:16px;margin-right:auto}
#pc-content .pm-shophead button{padding:3px 10px;font-size:13px;min-height:31px}
.pm-shophead button span{font:800 18px/1 var(--ui)}
.pm-shophead button:disabled{opacity:.55}
.pm-stock{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
#pc-content .pm-card{position:relative;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:1.5px solid #c78b45;box-shadow:0 2px #bd8b4d,inset 0 0 0 2px #fff9e2;border-radius:11px;background:linear-gradient(#fffcf0,var(--pm-wash,#ffe0ac));color:#62391e;padding:5px 0;min-height:calc(var(--card) + 68px)}
.pm-card b{font-size:13px;line-height:18px}
.pm-card .pm-animal{width:var(--card)}
.pm-card .pm-stats{background:none;color:var(--nut);box-shadow:none;padding:2px;font-size:12px}
.pm-card .pm-blade{background:#c4771b}
.pm-card small{font-size:11px;line-height:16px;color:#80542d}
.pm-price{gap:3px;font-size:12px;line-height:15px;justify-content:center;background:#ffcc54;min-width:38px;border:1px solid #e4a03e;border-radius:7px}
#pc-content .pm-card.pm-link{background:linear-gradient(#fcffea,#d9f3bc);border-color:#598744;box-shadow:0 2px #588144,inset 0 0 0 2px #fffcdc}
.pm-link small{color:var(--tea);font-weight:900}
#pc-content .pm-card.pm-bought{background:#eddbb373;border:2px dashed #d9b77c;box-shadow:none;color:#946e45;font-size:12px}
.pm-bought .pm-animal{filter:sepia(1);opacity:.45}
.pm-bought span{position:absolute;top:48%;right:14%;color:white;line-height:1.4;width:18px;border-radius:50%;background:#5b885a}
#pc-content .pm-card[data-id=bear],#pc-content .pm-card[data-id=turtle]{--pm-wash:#c9ecc5}
#pc-content .pm-card[data-id=chick],#pc-content .pm-card[data-id=rabbit]{--pm-wash:#ffdae1}
#pc-content .pm-card[data-id=dog],#pc-content .pm-card[data-id=hedgehog]{--pm-wash:#e1dcff}
.pm-card:disabled{filter:saturate(.55);opacity:.74}
.pm-help{min-height:38px;display:block;text-align:center;font-size:13px;line-height:1.45;padding:11px 0 5px;color:#71502c}
.pm-help b{color:var(--tea)}
.pm-actions{gap:8px;justify-content:center;flex-wrap:wrap}
#pc-content .pm-actions button{min-height:40px;flex:1;padding:4px 10px;font-size:15px}
#pc-content .pm-actions .pm-fight{background:linear-gradient(#328a64,#17694e);box-shadow:0 3px #124333,inset 0 1px #7bc596;color:#fffad6;flex:2;border:1.5px solid #1c583e;letter-spacing:.03em}
.pm-actions button:disabled{opacity:.65}
#pm-switch .pm-help{width:100%;font-size:14px}
#pc-content .pm-tabs button{flex:1;font-size:14px;min-height:34px}
.pm-tabs{gap:8px}.pm-book>p{margin:10px 2px;font-size:13px;line-height:1.5}
.pm-recipe{padding:9px 7px;margin:8px 0;display:grid;grid-template-columns:auto 1fr auto;gap:10px;background:#fffdf2;border:1px solid #daba81;border-left:4px solid var(--tone);border-radius:9px}
.pm-mini{text-align:center;width:65px;font-size:11px;display:flex;flex-direction:column;align-items:center}
.pm-mini i{width:42px;margin-bottom:4px}
.pm-mine{color:var(--tea);background:#d7efbb;border-radius:6px}
.pm-recipe .pm-skill{display:block;align-self:center;font-size:13px}
.pm-skill b{display:inline-block;color:var(--tone);font-size:14px}
.pm-skill span{display:block}.pm-skill em{font-size:11px;color:var(--tea);margin-left:4px;font-style:normal}
.pm-trait{padding:5px 0;gap:10px;border-bottom:1px dashed #d6b37d;line-height:1.35}
.pm-trait b{width:76px;flex:none}
.pm-trait i{width:35px}

.pm-battle{display:grid;grid-template-rows:auto auto 1fr;min-height:clamp(252px,42dvh,342px)}
#pm-feed{margin:8px 4px;justify-content:center;align-self:start;gap:4px;flex-wrap:wrap;font-weight:bold;color:#593420;min-height:30px;position:relative;text-shadow:1px 1px #fff6cb,-1px -1px #fff6cb;font-size:17px}
#pm-feed .pm-badge{font-size:14px;box-shadow:0 2px #62493563;padding:4px 8px;text-shadow:none}
#pm-duel{display:flex;align-items:center;justify-content:center;gap:7%;position:relative;align-self:end;margin-bottom:12px}
#pm-duel strong{font:italic 900 22px/1 var(--ui);color:#fffad2;text-shadow:2px 2px #b05c2d,0 -2px #b05c2d}
.pm-fighter{width:33%;display:flex;flex-direction:column;align-items:center;gap:6px;--jump:44%}
.pm-fighter:last-child{--jump:-44%}
.pm-fighter>b{font-size:13px;background:#1c6c58;color:#fffce8;padding:2px 9px;border-radius:10px}
.pm-fighter:last-child>b{background:#9e4931}
.pm-big{position:relative;display:grid;place-items:center;width:100%;--size:clamp(74px,min(20vw,14dvh),110px);height:var(--size)}
.pm-big .pm-animal{height:var(--size);width:var(--size);position:relative}
.pm-big:before{content:'';position:absolute;width:77%;height:24%;border-radius:50%;bottom:-3%;background:#315f2d69}
.pm-big em{position:absolute;font:900 25px/1 var(--ui);color:#fff4c7;right:5%;top:6%;text-shadow:0 2px #b4361c,2px 0 #b4361c,-2px 0 #b4361c,0 -2px #b4361c;z-index:3;animation:pm-rise .55s ease-out both}
.pm-big .pm-block{color:#d6ffff;text-shadow:1px 2px #18638a,-1px -1px #18638a;font-size:17px}
.pm-bar{border:2px solid #5d3922;background:#623833;border-radius:5px;height:10px;width:92%;max-width:145px;overflow:hidden}
.pm-bar>div{height:100%;background:#68ea84;box-shadow:inset 0 2px #def89a}
.pm-fighter:last-child .pm-bar>div{background:#ff7769;box-shadow:inset 0 2px #ffc895}
.pm-fighter .pm-stats{font-size:15px;gap:5px}
#pm-lineups{display:grid;gap:7px;margin-top:14px}
.pm-lineup{display:flex;align-items:center;gap:4px;border-radius:12px;border:1px solid #d5af72;background:#ffedc5;padding:5px 3px;min-height:68px}
.pm-lineup>b{width:16%;font-size:12px;text-align:center}
.pm-lineup>span{display:grid;justify-items:center;align-items:center;gap:2px;flex:1;max-width:18%}
.pm-lineup .pm-animal{width:34px}.pm-lineup .pm-stats{font-size:11px;gap:2px}
.pm-strike .pm-big{animation:pm-dash var(--time,.21s) ease-in both}
.pm-down .pm-animal{animation:pm-down .48s ease-in both}
@keyframes pm-dash{30%{transform:translateY(-9%) rotate(-3deg)}100%{transform:translateX(var(--jump)) scale(1.08)}}
@keyframes pm-rise{0%{transform:scale(.65)}38%{transform:translateY(-12px) scale(1.18)}100%{transform:translateY(-23px);opacity:0}}
@keyframes pm-down{40%{opacity:.9;transform:translateY(-6%) rotate(-7deg)}100%{transform:translateY(16%) scale(.6);opacity:.1}}
.pm-fx{display:grid;place-items:center;position:absolute;pointer-events:none;inset:0;color:#fffbd9;z-index:2;animation:pm-pop .62s both}
.pm-fx:before,.pm-fx:after,.pm-fx i{content:'';grid-area:1/1}
.pm-fx i{width:13px;height:13px;position:absolute;clip-path:polygon(50% 0,63% 34%,100% 50%,63% 65%,50% 100%,36% 65%,0 50%,37% 34%);background:currentColor;left:8%;top:10%;box-shadow:0 0 18px currentColor}
.pm-fx i+i{left:80%;top:38%}.pm-fx i+i+i{top:71%;left:22%}
.pm-fx:before,.pm-fx:after{width:75%;max-width:110px;aspect-ratio:1;border-radius:50%;border:3px solid #fffde5;box-shadow:0 0 12px #ffc900,inset 0 0 12px #ffe852}
.pm-fx:after{width:65%;opacity:.7}
.pm-fx.hit{animation-duration:.26s}.pm-fx.hit:before,.pm-fx.hit:after{background:#fff7c682;border:0}
.pm-fx.claw:before,.pm-fx.claw:after{border:0;border-top:7px solid #fff4d0;box-shadow:0 -8px 5px #ff6031;transform:rotate(-43deg) scaleY(.48)}
.pm-fx.claw:after{transform:rotate(40deg) scaleY(.5)}
.pm-fx.guard:before,.pm-fx.guard:after{border-color:#dbfffe;background:#4aaeff2e;box-shadow:0 0 10px #408ee8,inset 0 0 11px #6ddcff}
.pm-fx.bloom:before,.pm-fx.bloom:after{width:27%;background:#ffd6e4;box-shadow:24px 0 #ff86a3,-24px 0 #ff86a3,0 24px #ff86a3,0 -24px #ff86a3;transform:rotate(44deg)}
.pm-fx.bloom:after{transform:scale(.86)}
.pm-fx.rally:before{background:#ffdf47;clip-path:polygon(50% 0,63% 35%,100% 37%,72% 60%,82% 100%,50% 75%,18% 100%,28% 60%,0 37%,37% 35%)}
.pm-fx.bond{color:#fff045}.pm-fx.join{animation-duration:.4s}
@keyframes pm-pop{0%{transform:scale(.38);opacity:0}28%{opacity:.95}100%{transform:scale(1.32);opacity:0}}
@media(max-width:520px){
 dialog.cottage .dcontent{padding:8px}
 #cabinplay .glevels{gap:4px;font-size:12px}
 #cabinplay .glevels button.cleared:after{margin:0}
 #cabinplay .glevels [data-act=guide]{font-size:12px;padding:0 6px}
 .pm-hud{gap:4px;padding:0 6px}
 .pm-hud>*{gap:3px;font-size:13px;padding:3px 6px}
 .pm-hud .pm-icon{font-size:14px}
 .pm-stock{gap:5px}.pm-shophead strong{font-size:15px}
 .pm-card b{font-size:12px}.pm-card small{font-size:10.5px}
 .pm-row{padding:0 3%}.pm-row .pm-stats{font-size:11px;gap:2px;padding:3px}
 .pm-stats i+i{margin-left:1px}
 .pm-help{font-size:12px;min-height:34px}
 .pm-lane{margin-top:5px}
 .pm-recipe{padding:8px 4px;gap:6px}
 .pm-mini{width:48px;font-size:9px}
 .pm-mini i{width:34px}.pm-skill b{font-size:12px}
 .pm-recipe .pm-skill,.pm-trait{font-size:12px}
 .pm-trait b{width:58px}.pm-trait{gap:6px}
 .pm-lineup{gap:2px}
 .pm-lineup .pm-stats{font-size:10px;gap:1px;padding:3px 2px}
 .pm-fighter>b{font-size:12px}.pm-fighter .pm-stats{font-size:12px}
 #pm-feed .pm-badge{font-size:12px}
}
@media(max-width:375px){
 #cabinplay .glevels [data-act=guide] i{display:none}
 .pm-hud>*{padding:3px 4px}
 .pm-label{padding:0 5px}.pm-badge{font-size:10px;padding:2px 5px}
 .pm-card b,.pm-trait{font-size:11px}.pm-card small{font-size:9.5px}
 .pm-recipe{gap:5px;padding-inline:2px}.pm-mini{width:44px;font-size:8px}
 .pm-lineup .pm-stats,.pm-fighter>b{font-size:10px}
 .pm-fighter>b{padding:3px 4px}
}
@media(max-height:725px){
 #pc-content{--piece:42px;--card:36px}
 dialog.cottage .dcontent{padding-top:6px;padding-bottom:7px}
 dialog.cottage .dtop{padding:5px 10px}
 .pm-label{height:18px}.pm-grass{padding:5px 0 8px}.pm-lane{margin-top:3px}
 #pc-content .pm-card{padding:3px 0;gap:0}
 .pm-shophead{margin:7px 0 6px}
 .pm-help{min-height:30px;padding:7px 0 3px}
 #cabinplay .gfoot{margin-top:7px}
 #pm-lineups{margin-top:7px;gap:4px}
}

#pc-content.pm-still *{animation:none!important}
#pc-content:not(.pm-still) .pm-piece:not(.pm-pick) .pm-animal{animation:pm-peek 4.8s ease-in-out infinite}
#pc-content:not(.pm-still) .pm-piece:nth-child(2n) .pm-animal{animation-delay:-2.3s}
#pc-content:not(.pm-still) .pm-piece:nth-child(3n) .pm-animal{animation-delay:-1.1s}
@keyframes pm-peek{0%,9%,100%{transform:none}4%{transform:translateY(-3px)}}
#pc-content .pm-card:not(:disabled):hover .pm-animal{transform:translateY(-2px)}
#pc-content .pm-mini{line-height:1.2;text-align:center}
#pc-content .pm-mini.pm-mine{box-shadow:0 0 0 2px #cceba5}
@media(max-width:360px){
 .pm-lineup .pm-stats{font-size:9px}
 .pm-lineup{gap:1px;padding-inline:1px}
 .pm-stats i+i{margin-left:0}
 .pm-recipe .pm-skill{font-size:11px}
}

@media(max-height:665px){
 .pm-battle{min-height:228px}
 .pm-lineup{min-height:58px;padding-block:3px}
 #pm-switch .pm-help{padding:4px 0 1px;min-height:22px}
 #pm-switch{gap:5px}
 #pm-duel{margin-bottom:5px}
}

.pm-out .pm-animal{transform:translateY(6%) scale(.85) rotate(-12deg);filter:saturate(.5);opacity:.78}
.pm-out .pm-big:after{content:'Z ᶻ';position:absolute;right:10%;top:2%;font-weight:bold;font-size:17px;color:#324569;text-shadow:1px 1px #fff,-1px -1px #fff;transform:rotate(-12deg)}
@media(max-height:590px){
 #pc-content{--piece:34px;--card:30px}
 #cabinplay .glevels{margin-bottom:6px}
 .pm-help{padding-top:4px;min-height:26px}
 #pc-content .pm-card{min-height:94px;padding:1px 0}
 .pm-shophead{margin-block:5px}
 #pm-feed{margin-block:4px}
}
`;

export function mount({root,t,level,quiet,act,board,result,delay,stopTimers}){
 artwork();
 const $=q=>root.querySelector(q),local=(a,i=0)=>t(a[i],a[i+1]),name=id=>local(pets[id],2),title=b=>t(b.en,b.zh);
 const sprite=id=>`<i aria-hidden="true" class="pm-animal" style="background-position:${100*ids.indexOf(id)/(ids.length-1)}% 0"></i>`;
 const icon=id=>`<i aria-hidden="true" class="pm-icon pm-${id}"></i>`;
 const coin=()=>icon('coin'),heart=()=>icon('heart');
 const goal=t('Win three battles before losing three hearts.','先赢三场即通关，失去三颗心则结束。');
 let team=Array(5).fill(null),round=1,wins=0,hp=3,gold=10,shop=offer(true),enemy=foe(level,1);
 let sold=[],locked=false,selected=-1,phase='prep',speed=1,battle,step=0,guide='',notice='',best=0;
 const bestKey='park.hut.petChess.best.v1.'+level;
 try{best=Number(localStorage.getItem(bestKey))||0}catch{}
 const tier=(b,n)=>title(b)+(n===2?' ✦':'');
 function badges(group){
  return links(group).map((n,j)=>n?`<span class="pm-badge ${bonds[j].key}">${tier(bonds[j],n)}</span>`:'').join('')
 }
 function numbers(v){
  return `<span class="pm-stats">${icon('blade')}${v.atk}${heart()}${Math.max(0,v.hp)}${v.shield?icon('shield')+v.shield:''}</span>`
 }
 const textStats=v=>t(`attack ${v.atk}, health ${v.hp}`,`攻击 ${v.atk}，生命 ${v.hp}`);
 function hud(){
  return `<div class="pm-hud"><b>${t('Round '+round,'第 '+round+' 回合')}</b>
    <span aria-label="${t('Lives','爱心')} ${hp}">${[0,1,2].map(i=>icon(i<hp?'heart':'heart off')).join('')}</span>
    <b title="${goal}">${icon('win')}${wins}/3</b><b>${coin()}${gold}</b></div>`
 }
 function position(u,j,rival){
  const attr=`type="button" data-act="team:${j}"`;
  if(!u)return `<button ${attr} class="pm-space" aria-label="${t('Empty slot','空位')} ${j+1}" ${selected<0?'disabled':''}><span>+</span></button>`;
  const v=stats(u),chosen=!rival&&selected===j;
  const label=`${j+1}. ${name(u.id)} · ${textStats(v)} · ${local(pets[u.id],6)}`;
  const el=rival?'div':'button';
  return `<${el} ${rival?'':attr+` aria-pressed="${chosen}"`} title="${label}" aria-label="${label}" class="pm-piece${chosen?' pm-pick':''}">
    ${v.star>1?`<small>${'★'.repeat(v.star)}</small>`:''}${sprite(u.id)}${numbers(v)}</${el}>`
 }
 function lane(group,rival){
  const active=badges(group);
  return `<div class="pm-lane${rival?' pm-enemy':''}">
    <div class="pm-label"><b>${rival?t('Rivals','对手'):t('My team','我方')}</b>${active||`<small>${rival?t('Front on left','左侧为前排'):t('Tap two slots to swap','点两个位置换位')}</small>`}</div>
    <div class="pm-row">${group.map((u,j)=>position(u,j,rival)).join('')}</div></div>`
 }
 // A shop ribbon previews the exact combo before spending any coins.
 function change(id){
  const before=links(team),after=links([...team,unit(id)]);
  return after.map((v,j)=>v>before[j]?{b:bonds[j],v}:null).filter(Boolean)
 }
 function card(id,j){
  if(!id)return `<div class="pm-card pm-bought">${sprite(sold[j])}<span>✓</span>${t('Adopted','已招募')}</div>`;
  const pet=pets[id],v=stats(unit(id)),same=team.find(u=>u?.id===id&&u.copies<6);
  const can=recruit(team,id,gold),add=change(id);
  const extra=add.length?tier(add[0].b,add[0].v):same?(stars(same.copies+1)>stars(same.copies)?t('Star up!','升星'):t('Merge','强化')):'';
  const desc=`${name(id)} · ${textStats(v)} · ${local(pet,6)} ${extra}`;
  return `<button data-id="${id}" class="pm-card${extra?' pm-link':''}" type="button" data-act="buy:${j}" aria-label="${t('Recruit','招募')} ${desc}" title="${desc}" ${can?'':'disabled'}>
    <b>${name(id)}</b>${sprite(id)}${numbers(v)}
    <small>${extra||local(pet,4)}</small><span class="pm-price">${coin()}3</span></button>`
 }
 function message(){
  const u=team[selected];
  if(u)return `<b>${name(u.id)} ${'★'.repeat(stars(u.copies))} ${u.copies}/6</b> · ${local(pets[u.id],6)}`;
  if(notice)return notice;
  if(team.every(x=>!x)){
   const pair=bonds.find(b=>b.pair.every(id=>shop.includes(id)));
   if(pair)return '<b>'+pair.pair.map(name).join(' + ')+'</b> '+t('unlock ','可合体发动「')+title(pair)+t('. Win 3 battles!','」。先赢三场！');
   return t('Recruit pets, then win three battles.','招募萌宠，赢下三场战斗。')
  }
  const hint=shop.filter(Boolean).find(id=>change(id).length&&recruit(team,id,gold));
  if(hint){
   const [{b,v}]=change(hint);
   return t(`Recruit ${name(hint)} for ${tier(b,v)}.`,`招募${name(hint)}，${v===2?'强化':'激活'}「${title(b)}」。`)
  }
  return goal
 }
 function prep(){
  const picked=team[selected];
  return `<div class="pm-grass">${hud()}${lane(enemy,true)}${lane(team,false)}</div>
   <div class="pm-shophead"><strong>${t('Pet shop','萌宠小铺')}</strong>
    <button type="button" data-act="lock" ${shop.some(Boolean)?'':'disabled'} aria-pressed="${locked}">${icon('lock')}${locked?t('Saved','已锁定'):t('Hold','锁店')}</button>
    <button type="button" data-act="roll" ${gold&&!locked?'':'disabled'}><span aria-hidden="true">↻</span>${t('Roll','刷新')}${coin()}1</button></div>
   <div class="pm-stock">${shop.map(card).join('')}</div>
   <div class="pm-help" role="status">${message()}</div>
   <div class="pm-actions">${picked?act('sell',t('Sell','出售')+' +'+stars(picked.copies)+coin()):''}
    <button class="pm-fight" data-act="battle" type="button" ${team.some(Boolean)?'':'disabled'}>${icon('swords')}${t('Battle','开始战斗')}</button></div>`
 }
 function guidePage(){
  const mini=id=>`<div class="pm-mini${team.some(u=>u?.id===id)?' pm-mine':''}">${sprite(id)}${name(id)}</div>`;
  return `<div class="pm-book">
  <div class="pm-tabs">${['links','pets'].map((k,i)=>act(k,i?t('Pets & rules','技能与规则'):t('Team combos','阵容合体技'),guide===k?'current':'')).join('')}</div>
  ${guide==='links'?`<p>${t('Pair the first two pets. Add the third to power up. Order is free.','左侧两只同队即可合体，再加右侧伙伴可强化，站位不限。')}</p>
    ${bonds.map((b,j)=>{
      const n=links(team)[j];
      return `<div class="pm-recipe ${b.key}"><div>${mini(b.pair[0])}+${mini(b.pair[1])}</div><div class="pm-skill"><b>${tier(b,n)}</b>${n?`<em>${n===2?t('Boosted','已强化'):t('Active','已激活')}</em>`:''}
      <span>${local(b.effect(b.power.join(' → ')))}</span></div><div>✦${mini(b.third)}</div></div>`
    }).join('')}`:
    `<p>${goal} ${t('Both leftmost pets hit together. A draw costs a heart. Earn 7 coins per round, up to 15. Hold unsold pets for one round. Buy copies to level up at 3 and 6.','双方最左侧同时攻击，平局也扣一颗心。每回合加 7 金币，上限 15。锁店可把余货留到下回合。同种自动合并，3 只升二星，6 只升三星。')}</p>
     ${ids.map(id=>`<div class="pm-trait">${sprite(id)}<b>${name(id)}</b><span>${local(pets[id],6)}</span></div>`).join('')}`}
  <div class="pm-help">${t('Level best','本级最佳')} ${best}/3</div></div>`
 }
 function render(){
  const prev=root.contains(document.activeElement)&&document.activeElement.dataset.act;
  const g=$('[data-act="guide"]');
  g.hidden=false;g.innerHTML=guide?t('Back','返回棋盘'):icon('book-icon')+t('Combos','合体图鉴');
  g.setAttribute('aria-expanded',String(!!guide));
  $('#pc-content').innerHTML=guide?guidePage():prep();
  if(prev&&document.activeElement===document.body)$(`[data-act="${prev}"]:not(:disabled)`)?.focus({preventScroll:true})
 }
 function setup(action){
  if(action==='guide'){guide=guide?'':'links';render();return}
  if(guide){if(action==='links'||action==='pets'){guide=action;render()}return}
  const [op,k]=action.split(':'),j=Number(k);
  const pick=team[selected];notice='';
  if(op==='buy'&&shop[j]){
   const id=shop[j],r=recruit(team,id,gold);if(!r)return;
   const combo=change(id),was=team[r.index],v=r.next[r.index];
   team=r.next;gold-=3;sold[j]=id;shop[j]=null;selected=-1;
   if(shop.every(x=>!x))locked=false;
   if(combo.length){
    notice=combo.map(({b,v})=>`<b>${tier(b,v)}</b> · ${local(b.effect(b.power[v-1]))}`).join(' ');
   }else if(was){
    notice=`${name(id)} ${'★'.repeat(stars(v.copies))} · ${v.copies}/6 · ${textStats(stats(v))}`
   }
   render();spark($('.pm-lane:not(.pm-enemy) .pm-row').children[r.index],combo.length?'bond':'join');return
  }else if(op==='team'&&Number.isInteger(j)&&j>=0&&j<5){
   if(!pick){if(team[j])selected=j}
   else{[team[selected],team[j]]=[team[j],team[selected]];selected=-1}
  }else if(op==='roll'&&gold>0&&!locked){
   gold--;shop=offer();sold=[];selected=-1
  }else if(op==='lock'&&shop.some(Boolean)){
   locked=!locked;selected=-1;
   notice=locked?t('Unsold pets will stay for the next round.','未招募的萌宠会保留到下一回合。'):t('Shop unlocked.','已解除锁定。')
  }else if(op==='sell'&&pick){
   gold+=stars(pick.copies);team[selected]=null;selected=-1
  }else if(op==='battle'&&team.some(Boolean)){fight();return}
  render()
 }
 function spark(el,type){
  if(quiet||!el)return;
  const fx=document.createElement('i');fx.className='pm-fx '+type;
  fx.setAttribute('aria-hidden','true');
  fx.innerHTML='<i></i><i></i><i></i>';
  el.append(fx);fx.onanimationend=e=>{if(e.target===fx)fx.remove()}
 }
 function duel(s,actor,impact){
  const u=actor||battle[s].line[0];
  const label=s?t('Rival','对手'):t('Team','我方');
  if(!u)return `<div class="pm-fighter pm-out"><b>${label} · ${t('Resting','休息中')}</b>
   <div class="pm-big">${sprite(battle[s].last)}</div><span class="pm-stats">${heart()}0</span></div>`;
  return `<div class="pm-fighter${u.hp<=0?' pm-down':''}" id="pet-${s}"><b>${label} · ${name(u.id)}</b>
   <div class="pm-big">${sprite(u.id)}${impact?`<em>−${impact}</em>`:impact===0?`<em class="pm-block">${t('Block','格挡')}</em>`:''}</div>
   <div class="pm-bar"><div style="width:${100*Math.max(u.hp,0)/u.max}%"></div></div>
   ${numbers(u)}</div>`
 }
 function bench(){
  return battle.map(({line},s)=>`<div class="pm-lineup"><b>${s?t('Rivals','对手'):t('My team','我方')}</b>
    ${line.map(u=>`<span>${sprite(u.id)}${numbers(u)}</span>`).join('')||'—'}</div>`).join('')
 }
 function announce(events,defaultText){
  const info=events.map(({s,bond,n,heal})=>{
   const b=bonds[bond],side=s?t('Rival','对手'):t('Team','我方');
   if(!b)return `<span class="pm-badge bloom">${side} · ${t('Heal','回复')} +${heal}</span>`;
   const upgraded=n===b.power[1];
   return `<span class="pm-badge ${b.key}">${side} · ${tier(b,upgraded?2:1)} ${['+'+n+icon('shield'),'+'+n+icon('blade'),'+'+n+heart(),'+'+n+icon('blade')][bond]}</span>`
  });
  $('#pm-feed').innerHTML=info.join('')||defaultText;
  for(const e of events){
   const b=bonds[e.bond];
   spark($('#pet-'+(b?.key==='claw'?1-e.s:e.s)+' .pm-big'),b?.key||'bloom')
  }
 }
 function stage(r){
  $('#pm-duel').innerHTML=duel(0,r?.front[0],r?.hits[0])+'<strong>VS</strong>'+duel(1,r?.front[1],r?.hits[1]);
  $('#pm-lineups').innerHTML=bench();
  if(r){
   for(const s of [0,1])spark($('#pet-'+s+' .pm-big'),r.hits[s]?'hit':'guard');
   announce(r.events,t('Clash '+step,'第 '+step+' 次交锋'))
  }
 }
 const wait=(fn,d)=>delay(fn,quiet?Math.min(340,d):d/speed);
 function advance(){
  if(phase!=='fight')return;
  if(!quiet)$('#pm-duel').classList.add('pm-strike');
  wait(()=>{
   const r=strike(battle);step++;
   $('#pm-duel').classList.remove('pm-strike');stage(r);
   wait(()=>{
    if(r.winner!==null){finish(r.winner);return}
    stage();wait(advance,180)
   },r.events.length?980:520)
  },quiet?0:210)
 }
 function fight(){
  phase='fight';selected=-1;step=0;
  const start=begin([team,enemy]);battle=start.sides;
  $('[data-act="guide"]').hidden=true;
  $('#pc-content').innerHTML=`<div class="pm-grass pm-battle">${hud()}<div id="pm-feed" role="status"></div><div id="pm-duel"></div></div>
   <div id="pm-lineups"></div>
   <div class="pm-actions" id="pm-switch">${act('speed',speed===1?t('Speed ×2','加速 ×2'):t('Speed ×1','恢复 ×1'))}${act('skip',t('Finish battle','直接看结果'),'pm-fight')}</div>`;
  if(speed===2)$('#pm-duel').style.setProperty('--time','.11s');
  stage();announce(start.events,t('Battle starts','战斗开始'));wait(advance,start.events.length?1150:570)
 }
 function finish(winner){
  if(phase!=='fight')return;
  const won=winner===0;
  if(won)wins++;else hp--;
  if(wins>best){best=wins;try{localStorage.setItem(bestKey,String(best))}catch{}}
  phase=wins===3||!hp?'over':'between';
  const end=phase==='over';
  const headline=won?(end?t('Garden champion!','花园冠军！'):t('Victory!','本回合获胜！')):
   winner===-1?t('Draw · −1 life','平局 · 失去一颗心'):t('Defeat · −1 life','惜败 · 失去一颗心');
  const msg=end?(won?t('Three wins!','三场胜利，挑战成功！'):t('Try a new formation.','换个阵容再试一次吧！')):goal;
  $('.pm-hud').outerHTML=hud();
  stage();$('#pm-feed').textContent=headline;
  $('#pm-switch').innerHTML=`<div class="pm-help">${msg}</div>`+(end?'':act('continue',t('Next round','下一回合')+' +'+Math.max(0,Math.min(7,15-gold))+coin(),'pm-fight'));
  if(won)spark($('#pm-feed'),'bond');
  if(end)result(headline,won)
 }
 board('','','<style>'+skin+'</style><div id="pc-content"></div>');
 root.style.setProperty('--pm-sheet',`url(${sheet})`);
 root.style.setProperty('--pm-land',`url(${land})`);
 if(quiet)$('#pc-content').classList.add('pm-still');
 $('.glevels').insertAdjacentHTML('beforeend',act('guide',''));
 render();
 return action=>{
  if(typeof action!=='string')return;
  if(phase==='prep')setup(action);
  else if(phase==='fight'&&action==='speed'){
   speed=3-speed;
   $('[data-act="speed"]').textContent=speed===2?t('Speed ×1','恢复 ×1'):t('Speed ×2','加速 ×2');
   $('#pm-duel').style.setProperty('--time',speed===2?'.11s':'.21s')
  }else if(phase==='fight'&&action==='skip'){
   stopTimers();
   let winner=outcome(battle);
   while(winner===null)winner=strike(battle).winner;
   $('#pm-duel').classList.remove('pm-strike');finish(winner)
  }else if(phase==='between'&&action==='continue'){
   round++;gold=Math.min(15,gold+7);
   phase='prep';shop=offer(false,locked?shop:[]);locked=false;sold=[];
   enemy=foe(level,round);notice='';render()
  }
 }
}
