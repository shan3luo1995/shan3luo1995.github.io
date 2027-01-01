// Pet Sky Patrol. Simulation runs in logical pixels with a fixed, bounded step.
// A run owns its little squad. Neither the meadow nor the two board games are mutated.
const W=400,H=460,TAU=2*Math.PI,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const pilots=[
 // character, name, trait, projectile colour, reload, power
 [15,'Fox|狐狸','Piercing fire|火球穿透','#ff8530',.25,2.5],
 [6,'Turtle|小龟','Shell shield|定时护盾','#59f2aa',.42,1.7],
 [3,'Owl|猫头鹰','Homing|追踪星弹','#ffdc49',.38,1.95],
 [1,'Hedgehog|刺猬','Needle fan|扇形飞刺','#fff3ae',.42,1.56],
 [9,'Whale|鲸鱼','Tide heal|潮汐回血','#76eaff',.54,3.25],
 [21,'Snowman|雪宝','Slow shots|冰霜缓弹','#c4fbff',.32,1.85]
];
const skies=[
 // place, boss, id, wave count, boss hp, sky, horizon, distant peaks, bright hills
 ['Apricot Hills|杏花山谷','Honey Queen|蜂蜜女王',16,3,89,'#4aa9e4','#ffe9b2','#609fc7','#6fbd83'],
 ['Coral Bay|珊瑚海湾','Reef Shark|冰礁鲨',7,4,130,'#348acc','#99fbec','#418ebe','#53c3a6'],
 ['Dusk Woods|暮色森林','Night Raven|暮羽鸦',26,4,177,'#7066c1','#ffc7a7','#786ab1','#538997'],
 ['Ember Ridge|赤霞山脊','Solar Lion|炎阳狮',12,5,226,'#dc6489','#ffdda1','#ba6174','#d38a52'],
 ['Moonlit Sky|星月云海','Sky Dragon|金角青龙',33,6,288,'#273586','#b287dc','#494494','#4b8ca4']
];
const foes=[[14,16],[10,7],[27,26],[31,15],[32,23]];
const form=(team,k)=>team.find(p=>p.k===k)?.rank||0;
const wingX=[0,-45,45],wingY=[0,18,18];
// The wings tuck behind the lead when the player hugs the edge.
const planeX=(x,j)=>clamp(x+wingX[j],20,W-20);
const planeY=(x,y,j)=>y+wingY[j]+(j?Math.max(0,36-Math.abs(planeX(x,j)-x)):0);
const health=5;
function sortie(level,team,rng=Math.random,extra=0){
 const bot=skies[level],L=level,m=team.map(({k,rank})=>({k,rank,cool:0}));
 const turtle=form(m,1),whale=form(m,4),ice=form(m,5);
 const heal=()=>18-3*whale,arm=()=>15-2.5*turtle;
 const g={m,x:200,y:365,dx:0,hp:health+extra,max:health+extra,immune:0,shield:!!turtle,arm:arm(),heal:heal(),charge:42,points:0,time:0,hit:0,
   wave:0,wait:.65,foes:[],shots:[],danger:[],items:[],sparks:[],rays:[],notice:'',fade:0,ring:0,boss:null,over:0,chain:0};
 let hold=0,anchor=g.x;
 const rand=a=>Math.floor(rng()*a);
 const note=(msg,time=1.12)=>{g.notice=msg;g.fade=time};
 function pop(x,y,color,n=6){
  for(let j=0;j<n&&g.sparks.length<72;j++){
   const a=rng()*TAU,s=36+rng()*69;
   g.sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,color,t:.22+rng()*.26})
  }
 }
 function spawn(){
  if(g.wave===bot[3]){
   const b={x:200,y:-48,hp:bot[4],cap:bot[4],age:0,big:true,id:bot[2],r:35,reload:1.68,flash:0,turn:0,shift:rand(2)?1:-1};
   g.boss=b;g.foes.push(b);note('Boss · '+bot[1].split('|')[0]+'|首领 · '+bot[1].split('|')[1],1.45);
   return
  }
  const n=(L<2?3:L<3?4:5)+(g.wave%2),step=309/(n-1),style=rand(3),dir=rand(2)?1:-1;
  for(let j=0;j<n;j++){
   const col=dir>0?j:n-1-j;
   const x=45+col*step,hp=4+L*1.1+(g.wave%2);
   g.foes.push({x,base:x,y:-35-j*9,age:-j*.105,r:17,hp,cap:hp,shift:dir,
    band:style===0?(col%2)*37:style===1?Math.abs(col-(n-1)/2)*20:0,
    id:foes[L][(j+g.wave)%2],reload:1.18+rng()*.82,flash:0})
  }
  ++g.wave
 }
 function kill(e){
  pop(e.x,e.y,e.big?'#fff89a':'#ffe888',e.big?30:11);
  g.points+=e.big?500:50+Math.min(g.chain,10)*5;
  g.chain++;g.charge=Math.min(100,g.charge+5);
  if(!e.big&&(g.chain%3===0||rng()<.18))g.items.push({x:e.x,y:e.y,hp:g.hp<4&&rng()<.34});
  if(e.big&&!g.over){g.over=1;g.danger.length=g.rays.length=0}
 }
 function hurt(e,v){if(e.hp<=0)return;e.hp-=v;e.flash=.085;if(e.hp<=0)kill(e)}
 function bump(){
  if(g.immune>0||g.over)return;
  g.immune=1.45;
  if(g.shield){g.shield=false;g.arm=arm();pop(g.x,g.y,'#58ffbb',14);note('Shell blocked!|龟甲挡住了！',.68);return}
  --g.hp;g.hit++;g.chain=0;pop(g.x,g.y,'#ff7460',12);
  if(g.hp<=0)g.over=-1
 }
 function burst(){
  if(g.charge<100||g.over)return;
  g.charge=0;g.immune=Math.max(.92,g.immune);g.ring=.6;
  g.danger.length=g.rays.length=0;
  for(const e of g.foes)if(e.y>0)hurt(e,e.big?23:9);
  note('Sky burst!|合击清屏！',.78)
 }
 function volley(p,j){
  const {k,rank}=p,row=pilots[k],x=planeX(g.x,j),y=planeY(g.x,g.y,j)-10;
  p.cool+=row[4]/(1+(rank-1)*(k===2?.28:.095));
  const n=k===3?1+rank*2:1;
  for(let i=0;i<n;i++){
   const a=(i-(n-1)/2)*.168;
   g.shots.push({x,y,vx:Math.sin(a)*380,vy:-Math.cos(a)*380,k,r:k===4?8:k===0?5:4,
    v:row[5]*(1+(rank-1)*(k===0?.48:.22))*(j===0?1.25:1),hit:k===0?new Set():null})
  }
 }
 function spray(e,center,n,step,speed,type=0){
  const v=speed*(ice?1-.089*ice:1);
  for(let i=0;i<n&&g.danger.length<92;i++){
   const a=center+(i-(n-1)/2)*step;
   g.danger.push({x:e.x,y:e.y+9,vx:v*Math.sin(a),vy:v*Math.cos(a),type,r:type?5.5:6.2})
  }
 }
 function attack(e){
  const a=Math.atan2(g.x-e.x,g.y-e.y),v=105+11*L;
  if(!e.big){
   spray(e,a,1,0,v);
   e.reload=2.1-L*.12+rng()*.85;
   return
  }
  const t=e.turn++,hot=e.hp<=e.cap*.5;
  e.reload=(hot?.79:1)*(1.11-.077*L);
  if(L===0)spray(e,a,hot?5:3,.31,128);
  if(L===1){spray(e,Math.cos(t*1.2)*.51,6,.32,127,1);if(hot)spray(e,a,1,0,167)}
  if(L===2){spray(e,t*.36,14,TAU/14,125,1);spray(e,a,hot?3:1,.28,168)}
  if(L===3){spray(e,a+(t%2?.16:-.16),7,.246,154);if(t%3===1)g.rays.push({x:g.x,w:hot?27:20,t:1.2})}
  if(L===4){
   if(t%3===2){
    g.rays.push({x:g.x,w:22,t:1.18},{x:(g.x+174)%400,w:20,t:1.18});
   }else{spray(e,t*.196,16,TAU/16,135,1);spray(e,a,hot?5:3,.247,174)}
  }
 }
 const live=o=>o.x>-24&&o.x<W+24&&o.y>-68&&o.y<H+26&&!o.gone;
 const near=(o,x,y,r)=>(x-o.x)**2+(y-o.y)**2<r*r;
 function step(dt,control){
  if(g.over)return;
  g.time+=dt;g.fade-=dt;g.immune-=dt;g.ring-=dt;
  const before=g.x,speed=246*dt;
  if(control.aim){
   const x=control.aim.x-g.x,y=control.aim.y-g.y,mult=Math.min(1,speed*1.55/(Math.hypot(x,y)||1));
   g.x+=x*mult;g.y+=y*mult
  }else{
   const len=Math.hypot(control.x,control.y)||1;
   g.x+=speed*control.x/len;g.y+=speed*control.y/len
  }
  g.x=clamp(g.x,30,W-30);g.y=clamp(g.y,157,H-43-Math.max(0,56-Math.min(g.x,W-g.x)));
  g.dx=g.dx*.83+(g.x-before)*.17;
  g.charge=Math.min(100,g.charge+3.65*dt);
  if(!g.shield&&turtle&&(g.arm-=dt)<=0)g.shield=true;
  if(whale&&g.hp<g.max&&(g.heal-=dt)<=0){g.hp++;g.heal=heal();pop(g.x,g.y,'#7bffec',10);note('Tide +1|潮汐回复 1 点',.8)}
  if(!g.boss&&g.foes.length===0&&(g.wait-=dt)<=0){spawn();g.wait=.44}
  m.forEach((p,i)=>{if((p.cool-=dt)<=0)volley(p,i)});
  if(g.wave>=2||g.boss){
   if(Math.abs(g.x-anchor)>28){anchor=g.x;hold=0}
   if((hold+=dt)>2.5&&g.rays.length===0){
    g.rays.push({x:g.x,w:20,t:1.39});hold=0;
    note('Sidestep the red beam!|横移躲开红光！',1.07)
   }
  }
  for(const e of g.foes){
   if(e.hp<=0)continue;
   const a=e.age+=dt;e.flash-=dt;
   if(e.big){
    e.x=200+e.shift*(119+L*4)*Math.sin(a*(.76+L*.11));
    e.y=Math.min(95,-47+142*a)+Math.sin(a*2)*14
   }else{
    e.x=e.base+e.shift*32*Math.sin(a*1.8);
    e.y=a<0?-40:Math.min(1,a)*148-40+e.band+Math.sin(a*2)*13+Math.max(0,a-3.45)*146
   }
   if(e.y>0&&e.y<g.y-20&&(e.reload-=dt)<=0)attack(e);
   if(near(e,g.x,g.y,e.r+6))bump()
  }
  if(g.over)return;
  for(const o of g.shots){
   if(o.k===2&&o.y>0){
    let best=1e8,dx=0,dy=0;
    for(const e of g.foes){
     if(e.hp<=0||e.y<-8||e.y>o.y+18)continue;
     const d=(e.x-o.x)**2+(e.y-o.y)**2;
     if(d<best){best=d;dx=e.x-o.x;dy=e.y-o.y}
    }
    if(best<1e8){const s=330/(Math.sqrt(best)||1);o.vx=dx*s;o.vy=dy*s}
   }
   o.x+=dt*o.vx;o.y+=dt*o.vy;
   for(const e of g.foes){
    if(!o.gone&&e.hp>0&&e.y>0&&!o.hit?.has(e)&&near(o,e.x,e.y,o.r+e.r)){
     if(o.hit)o.hit.add(e);else o.gone=true;
     hurt(e,o.v)
    }
   }
  }
  for(const o of g.danger){
   o.x+=dt*o.vx;o.y+=dt*o.vy;
   if(near(o,g.x,g.y,6+o.r)){bump();o.gone=true}
  }
  for(const ray of g.rays)if((ray.t-=dt)<.27&&Math.abs(ray.x-g.x)<ray.w+5)bump();
  for(const drop of g.items){
   drop.y+=108*dt;
   if(near(drop,g.x,g.y,59))drop.x+=(g.x-drop.x)*dt*7;
   if(near(drop,g.x,g.y,27)){
    if(drop.hp)g.hp=Math.min(g.max,g.hp+1);
    else g.charge=Math.min(100,g.charge+16);
    drop.gone=true;g.points+=25;pop(drop.x,drop.y,'#fff987')
   }
  }
  for(const o of g.sparks){o.t-=dt;o.x+=o.vx*dt;o.y+=o.vy*dt}
  g.foes=g.foes.filter(e=>e.hp>0&&e.y<H+27);
  g.shots=g.shots.filter(live);g.danger=g.danger.filter(live);g.items=g.items.filter(live);
  g.sparks=g.sparks.filter(o=>o.t>0);g.rays=g.rays.filter(o=>o.t>0)
 }
 return {g,step,burst}
}

// The static landscape and the little cloud banks are painted once per visit.
function scenery(l,h){
 const s=skies[l],make=(w,h)=>{
  const el=document.createElement('canvas');el.width=w;el.height=h;
  return el.getContext('2d')
 };
 const c=make(400,h),d=make(145,51);
 const sky=c.createLinearGradient(0,0,0,h);
 sky.addColorStop(0,s[5]);sky.addColorStop(.69,s[6]);sky.addColorStop(1,s[7]);
 c.fillStyle=sky;c.fillRect(0,0,W,h);
 function oval(ctx,x,y,w,height,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,height,0,0,TAU);ctx.fill()
 }
 const horizon=.73*h;
 for(const r of [52,36,24])oval(c,312,h*.29,r,r,r===24?'#fff5c5':'#fffadb37');
 for(let j=0;j<(l===4?92:23);j++){
  c.fillStyle='#ffffdb9a';
  const x=(j*151+41)%399,y=(j*j*69+15)%Math.floor(h*.69);
  c.fillRect(x,y,2,2);if(j%5===0){c.fillRect(x-2,y,6,1);c.fillRect(x,y-2,1,6)}
 }
 for(let row=0;row<3;row++){
  const small=h<220;
  for(let x=0;x<400;x+=2){
   const peak=Math.abs(Math.sin(x*.019+row*2.2))*.72+Math.abs(Math.cos(x*.031-row*.3))*.29;
   const y=Math.floor(horizon+row*h*.12-peak*(small?24:65)+3*Math.sin(x*.12));
   c.fillStyle=[s[7]+'85',s[7],s[8]][row];c.fillRect(x,y,2,h);
   c.fillStyle=['#f0faf05c','#fdf0d45e','#e1ff9355'][row];c.fillRect(x,y,2,4)
  }
 }
 for(let i=0;i<15;i++){
  const x=i*29-3,y=h-7-Math.round(13*Math.cos(i*.71));
  oval(c,x,y,31,20,'#ffeed54d');oval(c,x-3,y-4,31,19,'#fff8e076')
 }
 for(const [y,ink] of [[4,'#83b7df'],[1,'#d8efff'],[-5,'#fffdf4']]){
  for(const [x,dy,r] of [[21,36,20],[44,30,24],[70,24,32],[104,33,21],[126,39,17]]){
   oval(d,x,dy+y,r,Math.round(r*.59),ink)
  }
 }
 // A little striped balloon and its basket.
 const x=l%2?353:38,y=h<220?29:74;
 c.fillStyle='#82423e';c.fillRect(x-6,y+4,1,12);c.fillRect(x+5,y+4,1,12);
 c.fillRect(x-5,y+15,10,7);c.fillStyle='#ffbe57';c.fillRect(x-4,y+16,8,3);
 for(const [r,color] of [[13,'#8d4b4c'],[12,'#ff7151'],[8,'#ffed9a'],[4,'#f66850']])oval(c,x,y-2,r,Math.min(r+10,13),color)
 oval(c,x-5,y-8,2,3,'#ffffffb9');
 return (ctx,time,quiet)=>{
  ctx.drawImage(c.canvas,0,0);
  ctx.save();
  for(let i=0;i<(h<220?5:12);i++){
   const z=.43+.17*(i%4),v=quiet?0:time;
   const x=(i*199+((i%2?1:-1)*v*7*z)+573)%550-100;
   const y=(i*93+v*(14+32*z)+5)%(h+55)-45;
   ctx.globalAlpha=h<220?.79:.29+z*.25;
   ctx.drawImage(d.canvas,Math.round(x),Math.round(y),Math.round(145*z),Math.round(51*z))
  }
  ctx.restore();
  if(h>220){
   ctx.fillStyle=['#19508e4b','#1769a33b','#26144340','#44275240','#1516443b'][l];
   ctx.fillRect(0,0,W,h)
  }
 }
}
function studio(canvas,pals,l,tr,quiet){
 const h=canvas.height/2,ctx=canvas.getContext('2d'),sky=scenery(l,h);
 ctx.setTransform(2,0,0,2,0,0);ctx.lineJoin='round';ctx.lineCap='round';
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
 function ellipse(x,y,w,h,color,line,width=1.6){
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,TAU);
  if(color){ctx.fillStyle=color;ctx.fill()}
  if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke()}
 }
 function shape(list,color,line,width=1.8){
  ctx.beginPath();for(let i=0;i<list.length;i+=2)ctx.lineTo(list[i],list[i+1]);
  ctx.closePath();ctx.fillStyle=color;ctx.fill();
  if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke()}
 }
 function glint(x,y,r,fill,line){
  const a=[];for(let j=0;j<10;j++){const s=j*TAU/10-Math.PI/2,d=j%2?r*.53:r;a.push(x+d*Math.cos(s),y+d*Math.sin(s))}
  shape(a,fill,line,1.4)
 }
 function label(text,x,y,size,col='#fff9e9',max=366){
  ctx.font='bold '+size+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=3.5;ctx.strokeStyle='#2b2444';ctx.strokeText(text,x,y,max);
  ctx.fillStyle=col;ctx.fillText(text,x,y,max)
 }
 const ink='#3c2541';
 function jet(p,j,x,y,w,time,tilt){
  const tone=['#ed503c','#159d99','#5166ce'][j],edge=['#a22232','#126573','#373c84'][j];
  ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(w/62,w/62);
  for(const sign of [1,-1]){
   ctx.save();ctx.scale(sign,1);
   const fire=quiet?11:10+3*Math.cos(time*26+j);
   shape([10,7,16,7,14,14+fire,11,14+fire*.47],'#ffbc49','#f57528',1);
   rect(12,10,2,fire,'#fff4b1');
   shape([3,-3,25,-1,32,-5,31,4,22,9,7,11],edge,ink);
   shape([4,-2,24,0,30,-3,28,3,22,6,4,7],tone);
   shape([20,0,24,0,23,6,20,7],'#fff3b6');
   ellipse(14,6,4,6,'#fbb23f',ink);ellipse(14,5,3,4,'#fff2ae')
   ctx.restore()
  }
  ellipse(0,0,13,14,edge,ink);
  pals.draw(ctx,pilots[p.k][0],p.rank,-18,-29,36);
  shape([-12,1,-7,3,8,3,12,1,10,9,6,14,-6,14,-10,9],tone,ink);
  rect(-9,5,18,2,'#ffe077');
  ellipse(0,8,5,5,'#ffbd42',ink,1.2);ellipse(0,7,3,3,'#fffbd2');
  if(!j)glint(0,7,3.8,'#ffae19');
  ctx.restore()
 }
 function rival(e,time){
  const size=e.big?75:33;
  ctx.save();ctx.translate(e.x,e.y);ctx.rotate(quiet?0:.08*Math.cos(e.age*3));
  ctx.scale(size/40,size/40);
  ellipse(0,12,23,8,'#812b58',ink);
  ellipse(0,9,27,6.5,e.big?'#ffb73f':'#ff6486',ink);
  if(e.big)for(const dir of [-1,1]){
   ctx.save();ctx.scale(dir,1);shape([18,6,36,-5,31,7,23,11],'#fb553c',ink);ctx.restore()
  }
  pals.draw(ctx,e.id,e.big?3:1,-20,-24,40);
  for(let j=-2;j<=2;j++)ellipse(j*9,14-j*j*.7,2.2,1.9,j===0?'#fffac5':'#ffa04d',ink,1);
  if(e.flash>0&&!quiet)ellipse(0,0,21,18,'#fff0c86a');
  ctx.restore()
 }
 function lineup(crew,time){
  sky(ctx,time,quiet);
  for(const j of [1,2,0]){
   const x=[200,69,331][j],y=(j?73:60)+(quiet?0:Math.sin(time*2.5+j*2)*3);
   jet(crew[j],j,x,y,j?99:125,time,quiet?0:Math.sin(time*1.5+j*3)*.04)
  }
 }
 function battle(g){
  sky(ctx,g.time,quiet);
  for(const ray of g.rays){
   const hot=ray.t<.27,x=ray.x,w=ray.w;
   rect(x-w,0,2*w,H,hot?'#ff2843bc':'#fd1f5530');
   for(const side of [-w,w])rect(x+side-1,0,2,H,'#f9275c');
   if(hot)rect(x-w*.57,0,w*1.14,H,'#fff0c4');
   else label('!',x,H*.65,30,'#ffca61')
  }
  for(const o of g.shots){
   const col=pilots[o.k][3];
   if(o.k===2)glint(o.x,o.y,5,col,'#ad6743');
   else{
    ellipse(o.x,o.y+4,o.r,8,col+'85');
    ellipse(o.x,o.y,o.r-1,o.k===3?5:o.r,col,'#fcfffa',1.25)
   }
  }
  for(const e of g.foes)rival(e,g.time);
  if(!quiet)for(const p of g.sparks)rect(p.x,p.y,3.7,3.7,p.color);
  for(const p of g.items){
   ellipse(p.x,p.y,10,10,'#226b79','#e9fff1');
   if(p.hp)label('♥',p.x,p.y,13,'#ff8892');else glint(p.x,p.y,7,'#ffde4a','#fff6b2')
  }
  if(g.ring>0&&!quiet)ellipse(g.x,g.y,540*(.6-g.ring)+5,540*(.6-g.ring)+5,null,'#cafffe',5);
  for(const j of [1,2,0]){
   ctx.globalAlpha=j?.87:g.immune>0?.63:1;
   jet(g.m[j],j,planeX(g.x,j),planeY(g.x,g.y,j),j?37:57,g.time,quiet?0:g.dx*.045);
   ctx.globalAlpha=1
  }
  if(g.shield||g.immune>0)ellipse(g.x,g.y,28,29,'#a5fff329',g.shield?'#8bffda':'#fff5ce',2.5);
  ellipse(g.x,g.y,5.7,5.7,'#fff7ba',ink,1.6);
  ellipse(g.x,g.y,3.5,3.5,'#02c4da');
  for(const p of g.danger){
   ellipse(p.x,p.y,p.r+1,p.r+1,'#821039','#ffe1c1',1.2);
   ellipse(p.x,p.y,p.r-1,p.r-1,p.type?'#ec1497':'#ff3131');
   ellipse(p.x-1.4,p.y-1.4,2.4,2.4,'#ffeeb8')
  }
  rect(0,0,W,31,'#182749a8');
  label('♥'.repeat(g.hp)+'♡'.repeat(g.max-g.hp),56,15,17,'#ff8895',99);
  label(g.boss?tr(skies[l][1]):tr('Wave |第 ')+Math.max(1,g.wave)+' / '+skies[l][3]+tr('| 波'),200,16,14,'#fff5d5',141);
  label(String(g.points).padStart(5,'0'),351,16,16,'#fff6c2');
  if(g.chain>=3&&!g.boss)label(tr('Chain |连击 ')+g.chain,350,48,13,'#fff57c',84);
  if(g.boss){
   const ratio=Math.max(0,g.boss.hp/g.boss.cap);
   rect(0,30,400,6,'#4c2945');rect(0,30,400*ratio,5,'#fc5665');rect(0,30,400*ratio,2,'#ffdaa5')
  }
  if(g.fade>0&&g.time>0)label(tr(g.notice),200,54,16,'#fff392')
 }
 return {lineup,battle}
}

const css=`<style>
dialog.cottage:has(.cp-stage){width:min(530px,97vw);max-height:98dvh}
dialog.cottage:has(.cp-stage) .dcontent{padding:8px 11px 12px}
#cabinplay:has(.cp-stage) .gline{min-height:27px;margin:4px 0 6px;gap:4px}
#cabinplay:has(.cp-stage) .glevels{margin:0}
#cabinplay:has(.cp-stage) .game0{border-color:#70421f;background:#fff1cf;isolation:isolate}
#cabinplay .cp-stage{color:#5b341f;text-align:center}
#cabinplay .cp-stage canvas{display:block;width:100%;height:auto}
#cabinplay .cp-stage button{min-width:0}
.cp-cloud{position:relative;border-bottom:2px solid #ae6f33}
.cp-seats{position:absolute;inset:0;display:flex;align-items:stretch;justify-content:space-between;padding:0 2% 1%}
#cabinplay .cp-seats button{background:none;flex:1;display:flex;align-items:end;justify-content:center;border:0;padding:0}
.cp-seats b{padding:3px 10px;background:#29435d;color:#fffaf0;border-radius:16px;font-size:13px;border:1px solid #fff6bb;box-shadow:0 2px #15253866}
.cp-seats .on b{background:#ffe782;color:#733315;border-color:#89391f;box-shadow:0 2px #884315}
#cabinplay .cp-prompt{font-size:13px;margin:8px auto 5px;line-height:1.45;color:#754316}
.cp-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;padding:4px 9px 12px}
#cabinplay .cp-cards button{display:flex;position:relative;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:14px;padding:5px 1px 6px;background:#fffcf0;color:#643910;border:1.5px solid #c59854;box-shadow:0 2px #d8b16d}
#cabinplay .cp-cards button.on{background:linear-gradient(#fffae4,#ffe8a2);border-color:#b66719;box-shadow:0 2px #b66719}
#cabinplay .cp-cards button.focus{background:linear-gradient(#f4ffe8,#d4f4d2);border-color:#297051;box-shadow:inset 0 0 0 1px #297051,0 2px #297051}
#cabinplay .cp-cards button:is(:focus-visible,:hover){outline:2px solid #339c76;outline-offset:-1px}
.cp-cards img{width:50px;height:50px;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 3px 0 #6b452520)}
.cp-cards i{font-style:normal;color:#fffbdb;background:#94571e;border-radius:7px 1px 7px 1px;position:absolute;left:0;top:0;font-size:11px;padding:1px 4px}
.cp-cards .focus i{background:#237254}
.cp-cards small{font-weight:600;font-size:12px;color:#765132;line-height:1.27}
#cabinplay .cp-cards em{font-style:normal;color:#b26616;font-size:12px}
#cabinplay:has(.cp-stage) :is(.gbar,.gfoot){margin-top:9px;gap:6px}
#cabinplay:has(.cp-stage) .gbar button{min-height:39px;flex:auto}
#cabinplay:has(.cp-stage) .gbar .cp-launch{font-size:17px;letter-spacing:.06em}
#cabinplay:has(.cp-stage) #gmedal{margin-top:8px}
#cabinplay .game0:has(.cp-fly){width:min(100%,max(226px,calc((96dvh - 233px)*.868)));margin:auto}
.cp-fly canvas{touch-action:none;cursor:crosshair}
#cabinplay .cp-cover{display:grid;place-items:center;position:absolute;inset:0;background:#17253e75}
#cabinplay .cp-cover[hidden],#cabinplay:has(.cp-stage) .gbar[hidden]{display:none}
#cabinplay .cp-cover button{background:#fff1c7;border:2px solid #693927;font-size:18px;color:#324c3e;padding:12px 26px;box-shadow:0 3px #693927}
#cabinplay:has(.cp-fly) :is(#gmedal,.glevels){display:none}
#cabinplay:has(.cp-fly) .gbar [data-act=burst]{background:linear-gradient(90deg,#ffcf53 var(--pct),#fff5d3 var(--pct));width:57%;opacity:1}
#cabinplay:has(.cp-fly) .gbar [data-act=burst].ready{background:#197761;color:#fffbe5;box-shadow:0 2px #0b4e39;border-color:#134c42}
.cp-results{padding:14px 5px 6px;text-align:center;background:linear-gradient(#fff6d9,#ffe7b4)}
.cp-results>img{width:72px;height:72px;image-rendering:pixelated}
.cp-cover>div{max-width:92%;padding:15px 18px;border-radius:14px;background:#fff9e7;color:#663d29;box-shadow:0 3px #5429445a}
.cp-cover p{margin:0 auto 12px;max-width:310px;font-size:14px;line-height:1.6}
.cp-results h3{font-size:21px;color:#275540;margin:0 0 5px}
.cp-results .cp-cards img{width:clamp(52px,16vw,84px);height:auto}
.cp-results p{margin:6px auto 10px;font-size:14px}
#cabinplay:has(.cp-stage) .gfoot:has([data-act=next]) #gagain{display:none}
#cabinplay:has(.cp-stage) .gfoot [data-act=next]{flex:auto}
#cabinplay .cp-cards button[disabled]{cursor:default}
@media(max-width:420px),(max-height:756px){
 dialog.cottage:has(.cp-stage) .dcontent{padding:5px 6px 9px}
 dialog.cottage:has(.cp-stage) .dtop{padding:5px 10px}
 #cabinplay .cp-cards{gap:5px;padding:3px 5px 9px}
 #cabinplay .cp-cards button{font-size:13px;padding:3px 0 4px}
 #cabinplay .cp-cards small{font-size:11px}
 .cp-cards img{width:41px;height:41px}
 .cp-seats b{padding:2px 7px;font-size:11px}
 #cabinplay .cp-prompt{font-size:12px;margin:6px 4px 3px}
 #cabinplay:has(.cp-stage) #gscore{font-size:12px;padding:3px 6px}
 #cabinplay:has(.cp-stage) .gline{font-size:12px}
 #cabinplay:has(.cp-stage) :is(.gbar,.gfoot) button{padding-inline:6px;font-size:13px}
}
@media(min-width:570px) and (max-height:535px){
 dialog.cottage:has(.cp-stage){width:min(96vw,852px)}
 #cabinplay:has(.cp-stage)>.game0{max-width:min(100%,345px)}
 #cabinplay:has(.cp-fly)>.game0{width:min(100%,calc((98dvh - 66px)*.86))}
 #cabinplay:has(.cp-stage) .cp-cloud{max-width:264px;margin:auto}
}
</style>`;
export function mount({root,t,level,trip,quiet,act,board,pals,result,score,goalNote,remember}){
 const $=s=>root.querySelector(s),tr=s=>t(...s.split('|')),scene=skies[level];
 const pilot=k=>tr(pilots[k][1]),slot=j=>t(['Lead','Left','Right'],['队长','左翼','右翼'])[j];
 const fromHangar=!trip,base=trip?.points||0,extra=trip?.extra||0;
 const crew=trip?trip.m.map(p=>({...p})):[0,1,2].map((k,j)=>({k,rank:1+Math.floor((level+2-j)/3)}));
 const stars=n=>'★'.repeat(n);
 const face=(k,rank)=>`<img alt="" src="${pals.icon(pilots[k][0],rank)}">`;
 let slotId=0,pick=0,mode='ready',view,flight,raf=0,tick=0,clock=0,was=-1,pointer=null;
 const keys=new Set(),control={x:0,y:0,aim:null};
 const party=(m,points=base,extraHP=extra)=>({m:m.map(({k,rank})=>({k,rank})),points,extra:extraHP});
 const card=(a,body,on,cls='')=>`<button type="button" data-act="${a}" aria-pressed="${on}" class="${cls}">${body}</button>`;
 const arena=(body,cl='')=>css+`<div class="cp-stage ${cl}">${body}</div>`;
 const count=()=>t('Boss · ','首领 · ')+tr(scene[1]);
 const meter=()=>t('Stage ','第 ')+(level+1)+t(' · ',' 关 · ')+tr(scene[0]);
 function formation(focus){
  const seats=$('.cp-seats');
  seats.innerHTML=[1,0,2].map(j=>{
   const {rank}=crew[j];
   return card('seat:'+j,`<b>${slot(j)} ${stars(rank)}</b>`,slotId===j,slotId===j?'on':'')
  }).join('');
  $('.cp-prompt').textContent=fromHangar?t('Choose a plane, then a pet. Swapping ','先选飞机，再点萌宠替换。当前选中')+slot(slotId)+t(' · ',' · ')+pilot(crew[slotId].k):t('Squad ready. Tap a pet to make it leader.','保留当前小队和强化。点一只萌宠换队长。');
  $('.cp-cards').innerHTML=(fromHangar?[0,1,2,3,4,5]:crew.map(p=>p.k)).map(k=>{
   const j=crew.findIndex(p=>p.k===k),n=crew[j]?.rank||1,chosen=j===slotId;
   const body=face(k,n)+`<b>${pilot(k)}</b><small>${tr(pilots[k][2])}</small>`+(j<0?'':`<i>${slot(j)}</i>`);
   return card('pet:'+k,body,j>=0,chosen?'focus':j>=0?'on':'')
  }).join('');
  view.lineup(crew,0);
  if(focus)$('[data-act="'+focus+'"]')?.focus({preventScroll:true})
 }
 function ready(){
  board(meter(),count(),arena(`<div class="cp-cloud"><canvas width="800" height="290" aria-hidden="true"></canvas>
   <div class="cp-seats"></div></div><div class="cp-prompt" aria-live="polite"></div><div class="cp-cards"></div>`),
   act('launch',t('Take off','起飞迎战')+'  ✦','gmain cp-launch'));
  $('.glevel-title').textContent=t('Stage','关卡');
  $('#gagain').textContent=t('New squad','重选小队');$('#gagain').dataset.act='hangar';
  if(fromHangar){
   $('#gagain').dataset.act='shuffle';$('#gagain').textContent=t('Shuffle','随机组队')
  }
  goalNote(t('Lead +25% damage · drag to steer · auto-fire','队长伤害 +25% · 拖动躲弹 · 自动开火'));
  view=studio($('canvas'),pals,level,tr,quiet);formation();
  if(!quiet)schedule()
 }
 function updateBar(){
  const n=Math.floor(flight.g.charge);
  if(was===n)return;was=n;
  const power=$('[data-act=burst]');
  power.disabled=n<100;power.classList.toggle('ready',n===100);
  power.style.setProperty('--pct',n+'%');
  power.textContent=n<100?t('Burst ','合击蓄力 ')+n+'%':t('✦ Burst! · Space','✦ 合击清屏')
 }
 function start(){
  mode='fly';remember(party(crew));flight=sortie(level,crew,Math.random,extra);
  board(t('Drag or WASD · protect the blue dot','拖动或按方向键，保护蓝点'),level+1+' · '+tr(scene[0]),
   arena(`<canvas tabindex="0" width="800" height="920" aria-label="${t('Move with arrows or WASD. Space for burst. P to pause.','方向键移动，空格合击，P 暂停')}"></canvas><div class="cp-cover" hidden><div><p>${t("Protect the blue dot. Collect stars, then use Burst or Space to clear fire. Take no damage for three stars.","拖动或按方向键保护蓝点。拾取星星蓄力，点合击或按空格清屏。无伤通关得三星。")}</p>${act('pause',t('Resume','继续飞行'))}</div></div>`,'cp-fly'),
   act('burst','')+act('pause',t('Pause','暂停')));
  $('#gagain').dataset.act='hangar';$('#gagain').textContent=t('New squad','重选小队');
  const field=$('canvas');
  view=studio(field,pals,level,tr,quiet);view.battle(flight.g);updateBar();
  field.focus({preventScroll:true});
  field.onpointerdown=e=>{
   if(mode!=='fly'||pointer||e.button!==0)return;
   e.preventDefault();field.setPointerCapture(e.pointerId);
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
   control.aim={x:flight.g.x,y:flight.g.y}
  };
  field.onpointermove=e=>{
   if(pointer?.id!==e.pointerId||!control.aim)return;
   const a=control.aim,scale=W/field.getBoundingClientRect().width*1.12;
   a.x=clamp(a.x+(e.clientX-pointer.x)*scale,30,W-30);
   a.y=clamp(a.y+(e.clientY-pointer.y)*scale,157,H-43);
   pointer.x=e.clientX;pointer.y=e.clientY
  };
  field.onlostpointercapture=field.onpointercancel=field.onpointerup=e=>{
   if(e.pointerId===pointer?.id)pointer=null
  };
  tick=clock=0;schedule()
 }
 function rewards(focus){
  $('.cp-cards').innerHTML=crew.map(({k,rank},j)=>{
   const n=Math.min(3,rank+1);
   const bonus=rank===3?t('Team HP +1','全队生命上限 +1'):[
    t('Pierce DMG ','穿透伤害 ')+['','+48%','+32%'][rank],
    t('Shield ','护盾间隔 ')+(15-2.5*rank)+' → '+(15-2.5*n)+t('s',' 秒'),
    t('Homing rate ','射击频率 ')+['','+28%','+22%'][rank],
    t('Quills ','飞刺 ')+(rank*2+1)+' → '+(n*2+1)+t('',' 根'),
    t('Heal ','回血间隔 ')+(18-3*rank)+' → '+(18-3*n)+t('s',' 秒'),
    t('Slow ','敌弹减速 ')+Math.round(8.9*rank)+'% → '+Math.round(8.9*n)+'%'
   ][k];
   return card('grow:'+j,face(k,n)+`<b>${pilot(k)}</b><em>${stars(n)}</em><small>${bonus}</small>${pick===j?'<i>✓</i>':''}`,pick===j,pick===j?'focus':'')
  }).join('');
  const next=$('[data-act=next]');
  if(next)next.textContent=t('Upgrade & fly','强化并进入第 '+(level+2)+' 关')+' ›';
  if(focus)$('[data-act="grow:'+pick+'"]').focus({preventScroll:true})
 }
 function finish(){
  const g=flight.g,won=g.over>0,can=won&&level<4,total=base+g.points;
  mode='end';
  const grade=g.hit===0?3:g.hp>=3?2:1;
  const msg=won?can?t('Pick an upgrade','选一项强化'):t('Sky Dragon defeated!','战胜金角青龙！'):t('Back at base','返航休整');
  const tip=won?can?t('Your team and upgrades fly into the next stage.','小队和强化会一起带到下一关。'):t('Sky route clear. Good flying!','云海航线已打通，胜利返航！'):
   t('Only the blue dot takes hits. Use Burst to clear danger.','只有蓝点受伤。红光亮起时横移，合击可以清屏。');
  const band=crew.map(({k,rank})=>face(k,rank)).join('');
  $('.game0').innerHTML=arena(`<div class="cp-results"><h3>${msg}</h3>${can?'':band}<p>${tip}</p>${can?'<div class="cp-cards"></div>':''}</div>`);
  $('.gbar').hidden=true;$('.glevel-title').textContent=t('Stage','关卡');
  score(t('Score ','得分 ')+total);
  if(!won)goalNote(t('Your team is ready to retry','重试保留本关开始时的小队和强化'));
  $('#gagain').dataset.act='again';
  result(won?tr(scene[0])+t(' cleared','通关'):tr(scene[0])+t(' · Try again',' · 再来一次'),won,can?()=>{
   const next=party(crew,total);
   if(next.m[pick].rank<3)next.m[pick].rank++;else next.extra++;
   return next
  }:null,grade);
  if(can)rewards();
  else $('#gagain').insertAdjacentHTML('beforebegin',act('hangar',t('New squad','重选小队')))
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(frame)}
 function frame(now){
  raf=0;
  if(!root.isConnected||document.hidden||mode==='pause'||mode==='end')return;
  if(mode==='ready'){
   if(now-tick>=65){tick=now;view.lineup(crew,now/1000)}
   if(!quiet)schedule();return
  }
  clock+=tick?Math.min(.1,(now-tick)*.001):0;tick=now;
  const down=(x,y)=>+(keys.has(x)||keys.has(y));
  control.x=down('arrowright','d')-down('arrowleft','a');
  control.y=down('arrowdown','s')-down('arrowup','w');
  while(clock>=1/60&&!flight.g.over){flight.step(1/60,control);clock-=1/60}
  if(flight.g.over){finish();return}
  view.battle(flight.g);updateBar();schedule()
 }
 function pause(){
  if(mode==='fly'){
   mode='pause';keys.clear();pointer=control.aim=null;
   cancelAnimationFrame(raf);raf=0;
   $('.cp-cover').hidden=false;
   $('.gbar [data-act=pause]').textContent=t('Resume','继续');
   $('.gbar [data-act=burst]').disabled=true
  }else if(mode==='pause'){
   mode='fly';tick=0;was=-1;updateBar();$('.cp-cover').hidden=true;
   $('.gbar [data-act=pause]').textContent=t('Pause','暂停');
   $('canvas').focus({preventScroll:true});schedule()
  }
 }
 function action(command){
  const [op,value]=String(command).split(':'),n=Number(value);
  if(mode==='end'){
   if(op==='grow'&&crew[n]&&flight.g.over===1&&level<4){pick=n;rewards(true)}
   return
  }
  if(op==='pause')return pause();
  if(mode==='fly'&&op==='burst'){flight.burst();updateBar();$('canvas').focus({preventScroll:true});return}
  if(mode!=='ready')return;
  if(op==='launch')return start();
  if(op==='shuffle'&&fromHangar){
   const ids=pilots.map((_,i)=>i);
   const prev=crew.map(p=>p.k);
   ids.splice(ids.indexOf(prev[0]),1);
   crew[0].k=ids.splice(Math.floor(Math.random()*ids.length),1)[0];
   ids.push(prev[0]);
   for(let j=1;j<3;j++)crew[j].k=ids.splice(Math.floor(Math.random()*ids.length),1)[0];
   slotId=0
  }else if(op==='seat'&&crew[n]){
   if(fromHangar)slotId=n;
   else [crew[0],crew[n]]=[crew[n],crew[0]]
  }else if(op==='pet'&&pilots[n]){
   const j=crew.findIndex(p=>p.k===n);
   if(j>=0&&j!==slotId){
    if(fromHangar)[crew[j].k,crew[slotId].k]=[crew[slotId].k,crew[j].k];
    else [crew[j],crew[0]]=[crew[0],crew[j]]
   }else if(j<0&&fromHangar)crew[slotId].k=n;
   if(fromHangar)slotId=(slotId+1)%3
  }else return;
  formation(command)
 }
 function keydown(e){
  if(!root.isConnected||e.ctrlKey||e.altKey||e.metaKey||!['fly','pause'].includes(mode))return;
  const k=e.key.toLowerCase();
  if(k==='p'){if(!e.repeat)pause();e.preventDefault();return}
  if(mode!=='fly')return;
  if(k===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)action('burst');return}
  if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k))return;
  e.preventDefault();control.aim=null;keys.add(k)
 }
 function keyup(e){keys.delete(e.key.toLowerCase())}
 function blur(){if(mode==='fly')pause()}
 function visibility(){if(document.hidden)blur();else if(mode==='ready'&&!quiet)schedule()}
 function dispose(){
  cancelAnimationFrame(raf);raf=0;keys.clear();
  document.removeEventListener('keydown',keydown);document.removeEventListener('keyup',keyup);
  document.removeEventListener('visibilitychange',visibility);window.removeEventListener('blur',blur)
 }
 ready();
 document.addEventListener('keydown',keydown);document.addEventListener('keyup',keyup);
 document.addEventListener('visibilitychange',visibility);window.addEventListener('blur',blur);
 return {action,dispose}
}
