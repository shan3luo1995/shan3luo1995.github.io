// Orchard Watch. Only the selected orchard is drawn. Distances use the same
// 432 x 306 coordinates as the art, independent of the size of the screen.
const maps=[
 {name:['Apple Lane','苹果小径'],waves:3,
  paths:['M-16 63C60 63 90 50 163 50S277 60 328 60C406 60 407 157 322 157C225 157 192 145 110 151C25 157 24 249 103 249C177 249 198 264 289 257Q345 252 388 253'],
  plots:[[100,103],[206,100],[320,108],[111,201],[214,208],[311,206]],basket:[388,253],gates:[[24,63]]},
 {name:['Windy Farm','风车麦田'],waves:3,
  paths:['M50-16C50 80 56 116 50 190C44 275 160 282 157 193L155 108C152 25 271 22 267 111L265 196C261 280 379 273 374 185Q369 104 377 47'],
  plots:[[102,111],[103,200],[211,101],[212,175],[318,199],[320,105]],basket:[377,47],gates:[[50,22]]},
 {name:['Lily Creek','荷塘木桥'],waves:4,
  paths:['M448 51H118C59 51 47 96 47 136V176Q47 249 116 249H318C402 249 406 146 319 146H149'],
  plots:[[98,111],[171,98],[307,99],[105,198],[176,199],[279,198],[335,196]],basket:[149,146],gates:[[405,51]]},
 {name:['Cider Market','晚霞果市'],waves:4,gold:11,speed:.93,
  paths:['M-16 87C49 87 60 49 126 49H321C407 49 407 153 319 153H45',
         'M-16 219C49 219 60 257 126 257H321C407 257 407 153 319 153H45'],
  plots:[[94,107],[169,99],[245,104],[325,100],[105,200],[190,206],[274,201],[331,207]],basket:[45,153],gates:[[21,83],[21,223]]},
 {name:['Lantern Vale','星灯山谷'],waves:5,gold:13,speed:.765,
  paths:['M-16 77H92C151 77 155 162 89 162C16 162 25 258 103 258H156Q216 258 216 193V54',
         'M448 77H340C281 77 277 162 343 162C416 162 407 258 329 258H276Q216 258 216 193V54'],
  plots:[[78,119],[174,117],[258,117],[354,119],[99,210],[167,210],[265,210],[333,210]],basket:[216,54],gates:[[24,77],[408,77]]}
];
const W=432,H=306;
const kinds=[
 {cost:4,range:87,power:8,wait:4,ink:'#ec4631'},
 {cost:5,range:84,power:14,wait:10,ink:'#ff9915'},
 {cost:4,range:98,power:7,wait:7,ink:'#9351db'}
];
const radius=plant=>kinds[plant.k].range+5*(plant.rank-1);
const d2=(x,y,b)=>(x-b.x)**2+(y-b.y)**2;
const price=p=>p.rank===1?3:5;
function invasion(level,wave){
 const map=maps[level],final=wave===map.waves;
 const count=5+level+wave;
 const start=38+level*7+(wave-1)*(22+level*5);
 return Array.from({length:count},(_,j)=>{
  const boss=final&&j===count-1;
  const bee=!boss&&(level+wave>1)&&(j%3===1||wave%3===0&&j%3===2);
  const tough=!bee&&!boss&&level+wave>3&&j%4===0;
  const max=Math.round(start*(boss?3.7:bee ? .65 : tough?1.75:1));
  // Pairs switch entrances, so splash can still catch a pack on a split path.
  const lane=(Math.floor(j/2)+wave-1)%map.paths.length;
  return {lane,boss,bee,tough,max,hp:max,slow:0,pace:(map.speed||1)*(4.7+level*.22)*(bee?1.6:boss ? .79 : tough ? .87 : 1),
   progress:-j*(level>2?7:9),x:0,y:0}
 })
}
function advance(state,routes,shot){
 const {plants,bugs,places}=state;
 for(const b of bugs){
  if(b.progress<0){b.progress++;if(b.progress<0)continue}
  const route=routes[b.lane];
  if(!state.frost)b.progress+=b.pace*(b.slow ? .54 : 1);
  if(b.slow)b.slow--;
  const at=Math.min(route.length-1,Math.floor(b.progress)),point=route[at];
  b.x=point.x;b.y=point.y;
  const dx=point.x-route[Math.max(0,at-6)].x;
  if(Math.abs(dx)>.3)b.facing=dx<0?-1:1;
  b.left=route.length-1-b.progress;
  if(b.left<=0){
   state.life=Math.max(0,state.life-(b.boss?3:1));b.hp=0
  }
 }
 if(state.frost)state.frost--;
 plants.forEach((p,i)=>{
  if(!p)return;
  if(p.wait>0&&--p.wait>0)return;
  const [x,y]=places[i],kind=kinds[p.k],power=Math.round(kind.power*[1,1.78,2.83][p.rank-1]);
  let target;
  for(const b of bugs)if(b.hp&&b.progress>=0&&(!target||b.left<target.left)&&d2(x,y,b)<=radius(p)**2)target=b;
  if(!target)return;
  p.wait=kind.wait;
  shot(i,p.k,target);
  for(const b of bugs)if(b.hp&&b.progress>=0&&(b===target||p.k===1&&d2(target.x,target.y,b)<=58**2)){
   if(p.k===2)b.slow=18+3*p.rank;
   b.hp=Math.max(0,b.hp-power);
   if(!b.hp&&++state.caught%2===0)state.coins++
  }
 });
 state.bugs=bugs.filter(b=>b.hp>0)
}


// Reuse small SVG symbols for the garden, the forecast and the planting tray.
const stamp=(name,x,y,size=1,angle=0)=>`<use href="#ow-${name}" transform="translate(${x} ${y}) rotate(${angle}) scale(${size})"/>`;
const scatter=(name,spots)=>spots.map(p=>stamp(name,...p)).join('');
const row=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const badge=(name,frame='-20 -20 40 40')=>`<svg viewBox="${frame}" aria-hidden="true"><use href="#ow-${name}"/></svg>`;
const symbols=`
 <g id="ow-coin"><circle r="16" fill="#dd8928" stroke="#844817" stroke-width="2"/><circle cy="-2" r="15" fill="#ffd559" stroke="#ad6014" stroke-width="1.6"/><circle r="10" cy="-2" fill="#ffb933" stroke="#fff291" stroke-width="2"/><path stroke="#b36a14" stroke-width="4" d="M0-9V5"/></g>
 <g id="ow-leaf" stroke="#315b2b" stroke-width="1.6" stroke-linejoin="round"><path fill="#76b93e" d="M-1 0Q-3-12 13-10Q10 2-1 0Z"/><path d="M0-2L7-7" stroke="#bbe752"/></g>
 <g id="ow-face" fill="#56261b"><ellipse cx="-5.5" rx="1.6" ry="2.7"/><ellipse cx="5.5" rx="1.6" ry="2.7"/><path d="M-2 3q2 3 4 0" stroke="#61210c" stroke-width="1.5" fill="none"/><path d="M-10 3h2M8 3h2" stroke="#ff967b" stroke-width="3" stroke-linecap="round"/></g>
 <g id="ow-f0">
 <path d="M0-8C-24-21-18 19 0 14C18 19 24-21 0-8Z" fill="#c82e32" stroke="#772c22" stroke-width="2.1"/>
 <path d="M0-7C-18-17-20 8-1 11C10 10 16 0 11-8Q9-12 0-7" fill="#ff5941"/>
 <path d="M-12-3Q-11-7-8-7" stroke="#ffe7c9" stroke-width="3.6" stroke-linecap="round"/>
 <path d="M0-6l-3-10" stroke="#653621" stroke-width="3"/>${stamp('leaf',0,-9)}${stamp('face',0,3)}</g>
 <g id="ow-f1"><circle cy="1" r="15" fill="#e37918" stroke="#8e450e" stroke-width="2.2"/><ellipse cx="-1" cy="-1" rx="13" ry="12.5" fill="#ffb42d"/>
 <path d="M-11-3Q-10-7-6-8" fill="none" stroke="#fff6c7" stroke-width="3.6" stroke-linecap="round"/>
 <path d="M-4-11Q-3-14 7-11" stroke="#9a4514" fill="none" stroke-width="2"/>${stamp('leaf',0,-12,.92,12)}${stamp('face',0,3)}</g>
 <g id="ow-f2" stroke="#4b2653" stroke-width="1.7" fill="#8947ba">
 ${[[0,12],[-6,6],[6,6],[0,-9],[-10,-5],[10,-5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6.7"/><circle cx="${x-2}" cy="${y-2}" r="2" fill="#ecb3fa" stroke="none"/>`).join('')}
 <circle r="10.5" fill="#be83e8"/>${stamp('leaf',-2,-12,.91,13)}<use href="#ow-face" stroke="none" transform="scale(.8)"/></g>
 <g id="ow-spade" transform="rotate(38)" stroke="#623d26" stroke-width="2.4" stroke-linejoin="round"><path d="M-2-12H2V9H-2Z" fill="#cb8040"/><path d="M-6-17H6Q6-9 0-9T-6-17Z" fill="none" stroke-width="3.6"/><path d="M-9 3H9Q9 15 0 18Q-9 15-9 3Z" fill="#99b9c2"/><path d="M-5 6Q-5 11 0 14" fill="none" stroke="#e2fbff"/></g>
 <g id="ow-ice" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3">${row(6,i=>`<path transform="rotate(${i*60})" d="M0 0V-17M-5-13L0-9 5-13"/>`)}</g>
 <g id="ow-tree">
 <ellipse cy="16" cx="4" rx="28" ry="11" fill="#133d29" opacity=".29"/>
 <path d="M-5 22L-3-3H4L7 22Q0 26-5 22Z" stroke="#54351e" fill="#b77939" stroke-width="2"/>
 <path d="M-22 8Q-35 3-24-12Q-25-22-12-23Q-6-34 8-26Q19-29 23-16Q32-13 26-1Q32 9 18 12Q10 22 0 15Q-14 22-22 8Z" fill="var(--deep)" stroke="#234731" stroke-width="2.2"/>
 <path d="M-23 0Q-31-6-20-13Q-20-22-9-21Q-3-30 7-24Q20-27 20-14Q30-7 21 0Q18 7 9 4Q0 14-7 7Q-17 13-23 0Z" fill="var(--foliage)"/>
 <path d="M-23-5q-3-6 7-9Q-16-23-6-20Q-5-27 6-21Q19-22 16-14Q11-9 6-12Q3-6-5-10Q-11-4-14-8Q-18-2-23-5M-8 0q7-10 14-4q-7 8-14 4" fill="var(--tip)"/>
 ${[[-18,-6],[-6,-17],[11,-9],[-3,5],[18,3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--fruit)" stroke="var(--peel)" stroke-width="1.35"/><circle cx="${x-1.3}" cy="${y-1.8}" r="1.5" fill="#fff1c0"/>`).join('')}</g>
 <g id="ow-bush"><ellipse cy="4" rx="18" ry="6" fill="#325131" opacity=".29"/>
 <path d="M-16 3Q-21-6-10-6Q-8-16 2-10Q14-14 13-4Q21 4 12 6Q-2 11-16 3" fill="var(--deep)" stroke="#38603c" stroke-width="1.4"/>
 <path d="M-15-2Q-15-6-7-5Q-6-14 2-8Q10-12 12-2Q5 2 2-2Q-6 6-15-2Z" fill="var(--foliage)"/>
 <path d="M-11-4l3 3 4-7m5 3 3 3 4-5" fill="none" stroke="var(--tip)" stroke-width="2.8"/></g>
 <g id="ow-flower"><path d="M0 1v6l5-4" stroke="#498645" stroke-width="2" fill="none"/>
 <path fill="currentColor" d="M-3-3C-5-10 5-10 3-3C10-5 9 4 4 2C6 9-5 8-3 3C-10 6-11-5-3-3Z"/><circle r="2.6" fill="#ffbe29"/></g>
 <g id="ow-clump">${stamp('bush',0,0)}<g color="#fff8dc">${stamp('flower',-13,-4,.67)}${stamp('flower',4,-9,.67)}</g>
 <g color="var(--bloom)">${stamp('flower',-4,-2,.87)}${stamp('flower',13,1,.72)}</g></g>
 <g id="ow-rail" stroke="#74441f" stroke-width="1.6" stroke-linejoin="round" fill="#ca833a"><path d="M0-12H44V-7H0ZM0-3H44V2H0Z"/><path d="M0-11H44M0-2H44" stroke="#ffdd91"/><rect x="-3" y="-17" width="7" height="24" rx="2"/><path d="M-2-14H3V-11H-2Z" fill="#ffe3a6" stroke="none"/></g>
 <g id="ow-lamp"><circle cy="-12" r="25" fill="url(#ow-light)"/><path stroke="#59371e" stroke-width="4" d="M0-12V9"/><path fill="#ffcc61" stroke="#683b26" stroke-width="2" d="M-6-14L0-21 6-14 4-5H-4Z"/><path stroke="#fff9ad" stroke-width="4" d="M0-14v7"/></g>
 <radialGradient id="ow-light"><stop stop-color="#fff08a" stop-opacity=".87"/><stop offset="1" stop-color="#ffce36" stop-opacity="0"/></radialGradient>
 <g id="ow-hut" stroke="#673c29" stroke-width="1.8" stroke-linejoin="round">
 <ellipse cy="13" rx="33" ry="8" opacity=".23" fill="#222d1c" stroke="none"/><path fill="#e5a551" d="M-25-6H25V14H-25Z"/><path fill="#fff1c2" d="M-25-9H25V11H-25Z"/>
 <path fill="#b97244" d="M14-26H21V-14H14Z"/><path fill="#b54225" d="M-31-5L-22-22H22L31-5Z"/>
 <path d="M-28-10H28M-24-17H24" stroke="#ff9553" stroke-width="3"/><path fill="#fff0c9" d="M-11 14V-6L0-20 11-6V14"/>
 <path fill="#ff6743" d="M-16-5L0-25 16-5H9L0-16-9-5Z"/>
 <path fill="#b57332" d="M-5 14V4Q0-4 5 4V14Z"/><path fill="#ffd15c" d="M-21 0H-15V7H-21ZM15 0H21V7H15Z"/><circle cy="-7" r="3.4" fill="#ffcf61"/></g>
 <g id="ow-cart" stroke="#613820" stroke-width="2" stroke-linejoin="round">
 <path d="M-20 11V-11H20V11Z" fill="#f3cc8b"/><path d="M-23 1H23V12H-23Z" fill="#c98137"/><path stroke="#f9b657" d="M-23 5H23"/>
 <circle cx="-13" cy="13" r="5" fill="#ad6437"/><circle cx="13" cy="13" r="5" fill="#ad6437"/>
 <path fill="#ff664c" d="M-26-10L-20-22H20L26-10Q21-4 16-10Q10-4 5-10Q0-4-5-10Q-10-4-16-10Q-21-4-26-10Z"/>
 <path stroke="none" fill="#fff1ca" d="M-12-21H-5L-6-10Q-11-5-15-10ZM5-21H12L15-10Q11-5 6-10Z"/>
 <path stroke="#a22723" fill="#ef492a" d="M-17-1a3 3 0 1 0 6 0a3 3 0 1 0-6 0M-9-1a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/><path stroke="#e5971c" stroke-width="6" stroke-dasharray="6 1" d="M3-2h16"/></g>

 <g id="ow-moth" stroke="#57352d" stroke-width="1.6">
 <path d="M1-5Q-12-22-13-9Q-12-2-2-1Q14-4 6-13Q3-15 1-5" fill="#ecfaff"/>
 <ellipse cy="2" rx="12" ry="9" fill="#ffcb49"/><path d="M-3-6Q-8 3-2 10M-8-4Q-12 2-8 7" fill="none" stroke-width="3.2"/>
 <circle cx="6" r="1.4" fill="#572419"/><path d="M6 5h4" stroke="#ee573a" stroke-linecap="round"/></g>
 <g id="ow-crawler" stroke="#592f38" stroke-width="1.6" stroke-linecap="round">
 <path fill="#ffe1a1" d="M-13 6Q2 4 3-2Q13-9 14 1Q15 11 1 10H-11Z"/>
 <path d="M8-3L6-9M11-2L14-7"/><circle cx="10" r="1.1" fill="#4c2824"/>
 <circle cx="-3" cy="-1" r="10" fill="currentColor"/><path d="M-8 1Q-10-8-2-7Q5-6 2 0Q0 4-3 1" stroke="#ffe0af" stroke-width="2.4" fill="none"/></g>
<g id="ow-basket" stroke="#733c21" stroke-width="3" fill="none"><ellipse cy="8" rx="26" ry="12" fill="#61402a" stroke="none" opacity=".3"/><path d="M-16-2C-16-37 16-37 16-2" stroke-width="5"/>
<circle cx="0" cy="-8" r="9" fill="#fb6f38"/><circle cx="-11" cy="-4" r="9" fill="#ed453e"/><circle cx="11" cy="-3" r="9" fill="#f79a27"/>
<path fill="#dd8033" d="M-20-1L-16 17H16L20-1Z"/><path d="M-17 6H17M-8 3V15M1 4V15M10 3V15" stroke="#ffca65"/><rect x="-22" y="-4" width="44" height="6" rx="2" fill="#ffa33c"/></g>
 <g id="ow-lily"><path d="M0 0L8-4A10 7 0 1 0 9 2Z" fill="#65c968" stroke="#27815f" stroke-width="1.6"/><path fill="#ffb7d7" d="M-5 1Q-10-10-4-6Q-2-14 0-6Q8-11 2 1Z"/></g>
 <g id="ow-bridge" fill="#c27c3a" stroke="#80522a" stroke-width="1.5"><rect x="-37" y="-17" width="74" height="34" rx="3"/>
 ${row(8,i=>`<rect x="${i*9-36}" y="-16" width="8.5" height="32" rx="1.5" fill="${i%2?'#f8c175':'#f1b566'}"/>`)}
 <path stroke-width="6" d="M-38-15H38M-38 16H38"/><path stroke="#ffcc81" stroke-width="2.5" d="M-38-16H38M-38 15H38"/>
 ${scatter('post',[[-35,-15],[35,-15],[-35,15],[35,15]])}</g>
 <circle id="ow-post" fill="#f3bd73" r="4" stroke="#733c1d" stroke-width="1.8"/>
 <g id="ow-duck" stroke="#995a2e" stroke-width="1.2"><ellipse cy="7" rx="14" ry="4" stroke="#d1fafd" fill="none"/><path d="M-11-1L-4 1Q-6-11 2-9Q9-9 7-1C13 10-12 10-11-1Z" fill="#fff2ae"/><path d="M6-4L12-3 7 0" fill="#ff9229"/><circle cx="3" cy="-5" r="1"/></g>
 <g id="ow-mill" fill="#fff3c8" stroke="#713d21" stroke-width="2" stroke-linejoin="round">
 <path d="M-21 26L-14-13H14L21 26Z"/><path fill="#db5639" d="M-21-10L0-29 21-10Z"/><path fill="#ae6835" d="M-5 26V16Q0 10 5 16V26Z"/>
 <g class="ow-rotor">${row(4,k=>`<path transform="rotate(${k*90+29})" d="M0 0V-34H-11L-8-11H0Z"/>`)}
 <circle r="5" fill="#ffb821"/></g></g>
 <g id="ow-wheat" stroke="#ad642a" stroke-width="1.4" fill="#ffbf36">${row(4,j=>`<path transform="translate(${j*8} ${j%2*3})" d="M0 9V-5M0 3Q-6-1-4-4L0-1Q6-5 5-2L0 3M0-2Q-5-9 0-12Q6-7 0-2Z"/>`)}</g>
 <g id="ow-bunting"><path fill="none" d="M0 0Q48 27 96 0" stroke="#603b25" stroke-width="2"/>${['#e65235','#ffbc36','#e95e87','#fff3b5','#3aad95'].map((ink,j)=>`<path fill="${ink}" d="M${10+16*j} ${13-(j-2)**2*1.5}l6 12 6-12Z"/>`).join('')}</g>
`;
// Grass, canopy, fruit and footpath colours for each time of day.
const colours=[
 ['#76b94f','#c9e67d','#35783a','#6ab937','#b3df4d','#ff5535','#942d20','#ff8bb1','#ffdb9a'],
 ['#bfbd51','#eee79a','#547938','#98b840','#e0d84a','#ff9b1f','#a74612','#fff0b2','#ffdfac'],
 ['#5ab689','#badf8b','#327b61','#6aba63','#c8ed89','#ff90b6','#cb5672','#ff9dcc','#ffe3b7'],
 ['#be733b','#f7ce68','#8e472d','#df7533','#ffa52c','#ffe47a','#a94a1e','#fff7c6','#ffe1a2'],
 ['#175956','#449089','#0e454c','#167072','#42aa89','#afaffe','#664580','#adbdff','#e6c8ac']
];
function scenery(level){
 const trees=[
 [[1,18],[42,-4,1.2],[293,-5],[338,14],[399,-2],[423,29],[1,120],[12,177],[6,225],[21,265],[50,296],[98,308],[343,306],[415,298],[426,166]],
 [[0,37],[5,105],[0,187],[8,265],[54,298],[130,-4],[203,-11],[285,23],[416,6],[430,84],[429,190],[402,271],[350,306]],
 [[4,24],[51,-4],[187,-14],[296,-3],[346,-8],[18,61],[3,229],[26,274],[88,304],[184,308],[309,306],[389,276],[434,207],[417,128]],
 [[5,27],[55,2],[147,-10],[332,-11],[389,21],[430,52],[434,149],[422,229],[396,284],[333,312],[226,315],[95,306],[17,284]],
 [[-5,19],[38,3],[97,23],[167,-5],[270,-8],[325,15],[386,0],[428,25],[10,135],[0,216],[16,265],[57,297],[119,312],[318,317],[391,289],[428,235],[421,149]]
 ][level];
 const patches=[
 [[53,33],[144,17],[275,24],[376,37],[413,64],[34,93],[44,131],[145,117],[253,91],[285,125],[401,155],[374,190],[159,190],[71,226],[291,291],[375,282]],
 [[97,54],[213,18],[331,39],[407,78],[11,144],[132,271],[279,277],[188,207],[250,199],[383,278],[415,229],[335,69]],
 [[72,28],[148,18],[282,17],[373,87],[414,181],[361,255],[292,281],[144,286],[199,217],[261,120],[94,148],[129,120],[24,83],[12,194]],
 [[77,25],[228,15],[367,20],[403,113],[32,114],[134,125],[219,79],[278,125],[379,153],[49,195],[152,179],[222,229],[370,274],[305,293],[97,276]],
 [[55,36],[137,36],[279,35],[380,34],[48,183],[143,177],[188,250],[301,173],[393,179],[97,286],[151,276],[251,286],[372,270],[396,113]]
 ][level];
 const rail=level===2?[[75,19],[119,19],[262,18],[308,18],[96,290],[140,290],[275,290]]:level===1?[[87,27],[245,19],[289,19],[81,289],[259,290],[303,290]]:[[55,18],[99,18],[143,18],[245,18],[289,18],[93,296],[137,296],[181,296],[225,296],[269,296]];
 let under='',over='';
 switch(level){
 case 0:
  under='<ellipse cx="394" cy="202" rx="48" ry="24" fill="#4baec1" stroke="#629449" stroke-width="4"/><ellipse cx="398" cy="199" rx="42" ry="18" fill="#85d8da"/>';
  over=stamp('hut',219,20,.85)+stamp('duck',394,198)+stamp('lily',367,213,.83)+stamp('cart',173,285,.9)+stamp('bunting',107,3,.82);break;
 case 1:
  over=stamp('mill',213,248,1.13)+stamp('hut',104,31,.8)+scatter('wheat',[[88,157],[197,137],[303,152],[311,164],[70,276],[108,281],[273,34],[312,42],[268,291],[326,277],[378,293],[6,67],[3,213],[404,130]]);break;
 case 2:
  under=`<g fill="none"><path stroke="#337e63" stroke-width="62" d="M231-10V319"/><path stroke="#45afce" stroke-width="56" d="M231-10V319"/><path stroke="#80dadd" stroke-width="44" d="M231-10V319"/>
  <path stroke="#c9f4eb" stroke-width="2" stroke-dasharray="11 25 4 5" d="M213 0V306M246 8V300"/></g>`+
  stamp('duck',230,89)+scatter('lily',[[220,21,.8],[246,116],[221,186],[240,212,.87],[223,289]]);
  over=scatter('bridge',[[231,51],[231,146],[231,249]])+stamp('hut',105,18,.77)+stamp('cart',373,96,.82);break;
 case 3:
  over=stamp('cart',153,21,.9)+stamp('cart',266,287,.97)+stamp('hut',307,17,.81)+scatter('bunting',[[16,12,.85],[183,-4],[219,273,.8]])+
   scatter('lamp',[[32,132,.83],[31,188,.83],[403,148],[178,292,.86]]);break;
 case 4:
  over=stamp('hut',215,3,.77)+stamp('cart',216,282,.85)+scatter('lamp',[[44,48],[145,56],[287,56],[388,48],[188,89],[244,89],[35,136],[397,136],[139,280],[283,280]])+
   row(25,j=>`<circle cx="${(j*181+31)%432}" cy="${(j*97+7)%306}" r="${j%2?1.6:1.1}" fill="#fff78d"/>`);break
 }
 return [under+scatter('rail',rail)+scatter('tree',trees)+scatter('clump',patches),over]
}
function garden(map,level){
 const [edge,grass,deep,foliage,tip,fruit,peel,bloom,sand]=colours[level];
 const [under,over]=scenery(level);
 const roads=map.paths.map((d,i)=>`<path id="ow-road${i}" d="${d}"/>`).join('');
 // Stroke all branches together so a shared junction has no seams.
 const bands=[[42,'#265731',.34],[38,'#755022',.78],[35,'#dda160',1],[30,sand,1],[24,'#fff4cc',.36,'11 2 5 2 19 2 8 3'],[3,'#ad6b37',.35,'1 14 1 7 1 19']];
 return `<svg viewBox="0 0 ${W} ${H}" class="ow-field" aria-hidden="true" style="--deep:${deep};--foliage:${foliage};--tip:${tip};--fruit:${fruit};--peel:${peel};--bloom:${bloom}">
 <defs>${symbols}<g id="ow-roads">${roads}</g>
 <radialGradient id="ow-meadow" r=".67"><stop stop-color="${grass}"/><stop offset="1" stop-color="${edge}"/></radialGradient>
 <pattern id="ow-grass" width="67" height="43" patternUnits="userSpaceOnUse"><path d="M5 28l4 3 3-6m23-9 3 4 3-7m9 20 3 3 4-6" fill="none" stroke="${deep}" stroke-width="2" opacity=".46"/><circle cx="20" cy="12" r="2.3" fill="#fffcd2"/><circle cx="24" cy="14" r="1.7" fill="#fffcd2"/><path fill="#ffda63" d="M42 38l2-3 3 3-2 2z"/></pattern></defs>
 <rect width="432" height="306" fill="url(#ow-meadow)"/><rect width="432" height="306" fill="url(#ow-grass)" opacity=".68"/>
 ${under}
 <g fill="none" stroke-linecap="round">${bands.map(([w,ink,a,dash])=>`<use href="#ow-roads" stroke="${ink}" stroke-width="${w}" opacity="${a}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`).join('')}</g>
 ${over}${stamp('basket',...map.basket)}
 ${map.gates.map(([x,y])=>`<g transform="translate(${x} ${y})" class="ow-flag"><path fill="#b8462d" stroke="#712d14" stroke-width="2" d="M-17-14h34v25L0 19-17 11Z"/><path stroke="#ffd983" stroke-width="3.4" d="M-19-13H19"/><text text-anchor="middle" y="8" fill="#fffeed" font-size="20" font-weight="800"></text></g>`).join('')}
 <circle id="ow-range" r="0" fill="#fffdeb" fill-opacity=".24" stroke="#206449" stroke-width="1.8" stroke-dasharray="4 4"/>
 <g id="ow-actors"></g><g id="ow-rays"></g></svg>`
}


const css=`<style>
dialog.cottage:has(.ow-field){width:min(97vw,542px);--ow-font:clamp(12px,3.5vw,14px)}
#cabinplay:has(.ow-field){display:flex;flex-direction:column;gap:9px;letter-spacing:0}
#cabinplay:has(.ow-field)>:is(.gline,.glevels,.gbar,.gfoot,.game7,#gmedal){margin:0;min-width:0}
#cabinplay:has(.ow-field)>.gline{min-height:30px;gap:7px;display:flex;align-items:center;font-size:var(--ow-font)}
.ow-name{font-size:1.1em;color:#24553a;font-weight:850}
.ow-count{padding:4px 8px;border-radius:8px;background:#f5e4b9;color:#7b451f;white-space:nowrap;font-variant-numeric:tabular-nums}
#cabinplay:has(.ow-field) #gscore{display:flex;align-items:center;gap:8px;background:none;border:none;margin-left:auto;padding:0;font-size:1.08em}
.ow-lives{color:#df4b54;font-size:1.17em;line-height:1;text-shadow:0 1px #b63f2a}
.ow-lives i{color:#dbc8a8;font-style:normal;text-shadow:none}
.ow-cash{display:inline-flex;align-items:center;gap:3px;min-width:52px;justify-content:center;border:1px solid #d7a050;background:#ffedb1;border-radius:24px;padding:2px 6px}
.ow-cash svg{height:18px;width:18px}
#cabinplay .game7:has(.ow-field){background:#98c971;isolation:isolate;flex-shrink:0;width:100%;max-width:none;align-self:center}
.ow-field{width:100%;display:block}
.ow-playing .ow-flag,.ow-finished .ow-flag{display:none}
#cabinplay .game7 .ow-pad{position:absolute;width:11.9%;min-width:min(36px,12.6%);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:0;padding:0;display:grid;grid-template:1fr / 1fr;place-items:center;background:none;box-shadow:none;outline-offset:2px}
.ow-pad:before{content:'';position:absolute;inset:8% 6% 5%;border:2px solid #795126;border-radius:50%;background:radial-gradient(ellipse at 48% 43%,#ffedaf 42%,#efbf67 65%);box-shadow:inset 0 -3px #db963c,0 2px #884e25,1px 5px #4a562945}
.ow-pad:after{content:'+';position:relative;display:grid;place-items:center;width:62%;height:60%;border-radius:50%;border:1.5px dashed #b37437;color:#89531d;font-size:clamp(21px,3.2vw,31px);line-height:1;font-weight:850}
.ow-pad.filled:before{inset:29% 2% 3%;background:#65ab3f;border:2px solid #36552c;box-shadow:inset 0 -4px #497a30,0 3px #724d20,1px 5px #59582448}
.ow-pad.filled:after{display:none}
.ow-pad svg{position:absolute;top:-2%;left:7%;width:86%;height:86%;overflow:visible;pointer-events:none}
.ow-pad b{font-size:clamp(10px,1.15vw,13px);line-height:1.37;position:absolute;bottom:-4%;min-width:17px;color:#ffdf64;background:#573623;border-radius:12px;padding:0 4px}
#cabinplay .game7 .ow-pad:focus-visible:before,#cabinplay .game7 .ow-pad:hover:before{outline:2px solid #fff9c9}
#cabinplay:has(.ow-field) .gbar{display:flex;flex-direction:column;gap:7px;align-items:stretch}
.ow-forecast{display:flex;gap:7px;align-items:center;font-size:13px;font-weight:700;color:#6a431b}
.ow-forecast strong{margin-right:auto}
.ow-forecast span{display:flex;align-items:center;gap:3px;font-variant-numeric:tabular-nums}
.ow-forecast svg{width:25px;height:24px}
.ow-forecast em{background:#a13b43;padding:2px 7px;color:#fff5db;border-radius:12px;font-style:normal;font-size:12px}
#cabinplay .ow-picks{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%}
#cabinplay .ow-picks button{display:grid;justify-items:center;align-items:center;grid-template-columns:auto auto;justify-content:center;gap:1px 4px;padding:5px 2px;min-height:57px;border-radius:11px;font-size:var(--ow-font);background:linear-gradient(#fffcdf,#ffe6a6);border-color:#c9934f;box-shadow:0 2px #bb8242}
#cabinplay .ow-picks button[aria-pressed=true]{color:#fffce1;box-shadow:0 2px #133d32,inset 0 0 0 2px #ffffff2e;background:linear-gradient(#358566,#16634d);border-color:#174635}
.ow-picks button svg{height:25px;width:25px}
.ow-picks small{font-size:12px;grid-column:1/-1;display:flex;align-items:center;gap:3px;white-space:nowrap}
.ow-picks small svg{width:15px;height:15px}
.ow-picks [aria-pressed=true] small{color:#ffedb0}
#cabinplay:has(.ow-field) #glegend{display:flex;align-items:center;justify-content:center;min-height:1.7em;font-weight:650;font-size:var(--ow-font);text-align:center;line-height:1.35}
.ow-bar{display:grid;grid-template-columns:1.6fr 1fr .7fr;gap:6px;width:100%}
#cabinplay .ow-bar button{display:flex;justify-content:center;align-items:center;gap:5px;padding:6px 3px;min-height:40px;font-size:var(--ow-font)}
#cabinplay .ow-bar button svg{width:20px;height:20px}
#cabinplay .ow-bar button:nth-child(2){color:#175281;background:linear-gradient(#e6fbff,#a4e1ff);border-color:#4e90ab;box-shadow:0 2px #387a8c}
#cabinplay .ow-bar button:disabled,#cabinplay .ow-picks button:disabled{opacity:.58}
#cabinplay:has(.ow-field) :is(.gfoot,.gbar) button{min-width:0;white-space:nowrap}
#cabinplay:has(.ow-field) .gfoot{gap:5px}
#cabinplay:has(.ow-field) .gfoot button{font-size:13px;padding:4px 7px}
#cabinplay:has(.ow-field) .gfoot .gother{padding-inline:0}
.ow-field .frozen{filter:brightness(1.12) hue-rotate(150deg)}
@media(min-width:780px) and (min-height:522px),(min-width:540px) and (max-height:565px){
 dialog.cottage:has(.ow-field){width:min(95vw,1020px,calc(131dvh + 97px));--ow-font:15px}
 #cabinplay:has(.ow-field){display:grid;grid-template-columns:minmax(0,1fr) clamp(278px,29vw,311px);grid-template-rows:auto 1fr auto;gap:10px 16px;align-items:center}
 #cabinplay:has(.ow-field)>.glevels{grid-area:1/2}
 #cabinplay:has(.ow-field)>.gline{grid-area:1/1;gap:13px;font-size:17px}
 #cabinplay:has(.ow-field)>.gbasin.game7{grid-area:2/1;max-width:none}
 #cabinplay:has(.ow-field)>.gbar{grid-area:2/2;align-self:stretch;justify-content:space-between;flex-wrap:nowrap;gap:8px}
 #cabinplay:has(.ow-field)>#gmedal{grid-area:3/1}
 #cabinplay:has(.ow-field)>.gfoot{grid-area:3/2}
 #cabinplay .ow-picks{grid-template-columns:repeat(2,1fr);gap:10px;flex:1}
 #cabinplay .ow-picks button{grid-template-columns:1fr;align-content:center;font-size:16px;gap:3px}
 .ow-picks button svg{width:clamp(35px,5.3vw,57px);height:clamp(35px,5.3vw,57px)}
 .ow-picks small{font-size:14px}
 .ow-picks small svg{width:17px;height:17px}
 .ow-forecast{background:#f8e9c3;border-radius:10px;padding:6px 9px;min-height:39px;font-size:14px}
 #cabinplay:has(.ow-field) #glegend{min-height:2.85em;font-size:14px}
 .ow-bar{grid-template-columns:1.15fr .95fr .7fr}
 #cabinplay .ow-bar button{font-size:14px;min-height:44px}
}
@media(min-width:540px) and (max-height:565px),(min-width:780px) and (max-width:915px),(min-width:780px) and (max-height:666px){
 dialog.cottage:has(.ow-field){--ow-font:13px;width:min(97vw,calc(132dvh + 119px))}
 dialog.cottage:has(.ow-field) .dcontent{padding:6px 9px 11px}
 #cabinplay:has(.ow-field){gap:6px 10px}
 #cabinplay:has(.ow-field)>.gbar{gap:5px}
 #cabinplay .ow-picks{gap:6px}
 #cabinplay .ow-picks button{grid-template-columns:auto auto;gap:2px;font-size:14px}
 .ow-picks button svg{width:29px;height:29px}
 .ow-picks small svg{width:15px;height:15px}
 #cabinplay .ow-bar button{min-height:32px}
 #cabinplay:has(.ow-field)>.gline{font-size:14px;gap:6px}
 #cabinplay:has(.ow-field) #glegend{min-height:2.7em;font-size:13px}
 .ow-forecast{padding:1px 6px;min-height:25px;font-size:12px}
}
@media(max-width:779px) and (min-height:536px){
 dialog.cottage:has(.ow-field){width:min(98vw,540px,max(310px,calc(128dvh - 555px)))}
 #cabinplay:has(.ow-field) #glegend{min-height:2.7em}
}
@media(max-width:375px),(max-height:735px) and (max-width:779px){
 dialog.cottage:has(.ow-field) .dcontent{padding:6px}
 dialog.cottage:has(.ow-field){width:min(96vw,max(308px,calc(133dvh - 503px)))}
 #cabinplay:has(.ow-field),#cabinplay:has(.ow-field)>.gbar{gap:5px;--ow-font:12px}
 #cabinplay:has(.ow-field)>.gline{gap:4px}
 .ow-count{padding:4px}
 .ow-lives{font-size:1.02em}
 #cabinplay .ow-picks button{font-size:12px;gap:1px}
 .ow-picks button svg{width:21px;height:21px}
 .ow-picks small svg{width:13px;height:13px}
 .ow-picks small{font-size:11px;gap:2px}
 #cabinplay:has(.ow-field) .gfoot button{font-size:12px;padding-inline:4px}
}
@media(max-width:779px) and (max-height:690px){
 dialog.cottage:has(.ow-field) .dtop{padding-block:2px}
 dialog.cottage:has(.ow-field) .dcontent{padding:3px 6px 7px}
 #cabinplay:has(.ow-field),#cabinplay:has(.ow-field)>.gbar{gap:3px}
 #cabinplay:has(.ow-field)>.glevels{padding:2px}
 #cabinplay:has(.ow-field)>.gline{min-height:25px}
 #cabinplay:has(.ow-field)>#gmedal{padding-block:2px;font-size:11px}
 #cabinplay:has(.ow-field)>.gfoot button{min-height:30px;padding-block:2px}
 #cabinplay:has(.ow-field) .ow-picks button{min-height:49px;padding:2px}
 #cabinplay:has(.ow-field) #glegend{font-size:12px;line-height:1.25;min-height:2.5em}
}
@media(min-width:540px) and (max-height:535px),(min-width:780px) and (max-height:565px){
 dialog.cottage:has(.game7 .ow-field){width:min(96vw,calc(135dvh + 264px),870px)}
 #cabinplay:has(.game7 .ow-field){grid-template-columns:minmax(0,1fr) max(45%,266px);grid-template-rows:auto auto 1fr auto;gap:2px 8px}
 dialog.cottage:has(.game7 .ow-field) .dcontent{padding:3px 7px 6px}
 #cabinplay:has(.game7 .ow-field) .ow-picks{gap:4px}
 #cabinplay:has(.game7 .ow-field) .ow-picks button{gap:0 2px}
 #cabinplay:has(.game7 .ow-field)>.gbasin{grid-area:1/1/span 3;max-width:calc(133dvh - 145px)}
 #cabinplay:has(.game7 .ow-field)>:is(.glevels,.gline,.gbar,.gfoot){grid-area:auto/2}
 #cabinplay:has(.game7 .ow-field)>.glevels{padding:2px}
 #cabinplay:has(.game7 .ow-field)>.gbar{gap:2px}
 #cabinplay:has(.game7 .ow-field)>.gline{font-size:12px;gap:4px;min-height:26px}
 #cabinplay:has(.game7 .ow-field) #glegend{min-height:2.5em;line-height:1.25;font-size:12px}
 #cabinplay:has(.game7 .ow-field)>.gbar .ow-picks button{min-height:42px;padding:0 2px}
 .ow-picks button svg{width:23px;height:23px}
 .ow-picks small svg{width:14px;height:14px}
 .ow-picks small{font-size:12px}
 #cabinplay:has(.game7 .ow-field)>#gmedal{grid-area:4/1;padding-block:1px}
 #cabinplay:has(.game7 .ow-field)>.gfoot button{padding-block:1px;min-height:29px}
 #cabinplay:has(.game7 .ow-field) .ow-bar button{padding-block:3px}
}
@media(max-width:350px),(max-height:565px) and (max-width:725px){
 #cabinplay:has(.ow-field) #gscore{gap:4px;font-size:1em}
 .ow-lives{font-size:.98em}
 .ow-name{font-size:1em}
 .ow-cash{min-width:42px;padding:2px 4px;gap:1px}
 .ow-forecast{font-size:12px;gap:4px}
 .ow-forecast span{gap:1px}
 .ow-forecast svg{width:21px}
 .ow-forecast em{font-size:11px;padding:2px 4px}
}
@media(min-width:540px) and (max-height:365px){
 #cabinplay:has(.game7 .ow-field)>.gfoot{grid-area:4/1}
 #cabinplay:has(.game7 .ow-field)>.gline{font-size:11px}
 #cabinplay:has(.game7 .ow-field)>.gbar .ow-picks small{font-size:11px}
 #cabinplay:has(.game7 .ow-field)>.gfoot button{font-size:11px;padding-inline:3px}
 #cabinplay:has(.game7 .ow-field)>#gmedal{display:none}
 #cabinplay:has(.game7 .ow-field)>.gbar{grid-area:3/2/span 2}
 #cabinplay:has(.game7 .ow-field)>.glevels button{min-height:25px}
 #cabinplay:has(.game7 .ow-field)>.gbar .ow-picks button{min-height:38px}
 #cabinplay:has(.game7 .ow-field) .ow-picks button>svg{width:18px;height:18px}
}
@media(prefers-reduced-motion:no-preference){
 .ow-bug{transition:transform var(--ow-step,.1s) linear}
 .ow-zap{animation:ow-fade .18s ease-out forwards}
 .ow-playing .ow-rotor{animation:ow-spin 9s linear infinite}
 .ow-paused .ow-rotor{animation-play-state:paused}
 @keyframes ow-fade{to{opacity:0}}
 @keyframes ow-spin{to{transform:rotate(360deg)}}
}
</style>`;


export function mount({level,t,root,act,board,quiet,delay,hint,goalNote,finishGame,result}){
 const $=q=>root.querySelector(q),titles=t(['Apple','Orange','Grape'],['苹果','橙子','葡萄']),labels=t(['Rapid','Splash','Slow'],['速射','群攻','减速']);
 const map=maps[level],places=map.plots,total=map.waves;
 const state={places,plants:places.map(()=>null),life:5,coins:map.gold||9,frost:0,caught:0,bugs:[]};
 const pads=places.map(([x,y],i)=>`<button type="button" class="ow-pad" style="left:${100*x/W}%;top:${100*y/H}%" data-act="pad:${i}"></button>`).join('');
 const picks=kinds.map(({cost},k)=>act('pick:'+k,badge('f'+k)+titles[k]+'<small>'+labels[k]+badge('coin')+cost+'</small>')).join('');
 const remove=t('Sell','回收'),frost=t('Frost','冰冻');
 const welcome=t(...[
  ['Pick a fruit. Tap + to plant, tap again to upgrade.','选水果，点 ＋ 种下，再点升级。'],
  ['Bees fly fast. Try grapes at a bend to slow them.','蜜蜂跑得快，在弯道种葡萄让它慢下来。'],
  ['Protect the bridges. Oranges hit several pests at once.','桥头种橙子，一次可以打中好几只虫。'],
  ['Flags count pests per path. Guard the junction.','红旗数字是每路的虫数，守好汇合处。'],
  ['Watch both gates. Plant near the middle to cover both.','留意两边红旗的虫数，中间的果树能照顾两路。']
 ][level]);
 board(welcome,'',css+garden(map,level)+pads,
  '<div class="ow-forecast" role="group"></div><div class="ow-picks">'+picks+act('pick:3',badge('spade')+remove+'<small>'+t('Refund','退全款')+'</small>')+
  '</div><div class="ow-bar">'+act('go','','gmain')+act('freeze',frost)+act('fast','×1')+'</div>');
 const field=$('.game7'),buttons=Array.from(root.querySelectorAll('.ow-pad')),chooser=Array.from(root.querySelectorAll('.ow-picks button'));
 const actors=$('#ow-actors'),rays=$('#ow-rays'),ring=$('#ow-range'),go=$('[data-act=go]'),ice=$('[data-act=freeze]');
 $('.ow-bar').before($('#glegend'));
 $('.gline').insertAdjacentHTML('afterbegin','<b class="ow-name">'+t(...map.name)+'</b><span class="ow-count"></span>');
 // Sample each lane once. No geometry reads in the combat loop.
 const routes=map.paths.map((_,i)=>{
  const road=$('#ow-road'+i);
  return Array.from({length:Math.ceil(road.getTotalLength())+1},(_,j)=>road.getPointAtLength(j))
 });
 let round=0,selected=0,fast=false,used=false,active=false,paused=false,stats='',nodes=[],wave=[];
 function sync(){
  const key=state.life+'/'+state.coins;
  if(key===stats)return;
  stats=key;
  const score=$('#gscore');
  score.innerHTML=`<span class="ow-lives">${'♥'.repeat(state.life)}<i>${'♥'.repeat(5-state.life)}</i></span><span class="ow-cash">${badge('coin')}${state.coins}</span>`;
  score.setAttribute('aria-label',t('Hearts ','爱心 ')+state.life+t(' · Gold ',' · 金币 ')+state.coins)
 }
 function forecast(){
  wave=invasion(level,round+1);
  const counts=[0,0,0,0],gates=map.gates.map(()=>0);
  for(const b of wave){
   gates[b.lane]++;counts[b.boss?3:b.tough?2:b.bee?1:0]++
  }
  root.querySelectorAll('.ow-flag text').forEach((node,i)=>node.textContent=gates[i]);
  if(gates.length===2)$('.ow-forecast').setAttribute('aria-label',(level===3?t('Top, bottom','上路、下路'):t('Left, right','左路、右路'))+' · '+gates.join(' / '));
  const names=t(['Snails','Bees','Armoured snails','Boss'],['蜗牛','蜜蜂','铁甲蜗牛','首领']);
  $('.ow-forecast').innerHTML='<strong></strong>'+counts.map((n,i)=>!n?'':i===3?'<em>'+names[i]+'</em>':
   `<span role="img" aria-label="${names[i]+' × '+n}" style="color:${i===2?'#4e79ac':'#ed7b45'}">${badge(i===1?'moth':'crawler','-16 -16 32 32')}<b>×${n}</b></span>`).join('');
  $('.ow-count').textContent=t('Wave ','第 ')+(round+1)+t('/',' / ')+total+t('',' 波')
 }
 function ui(){
  sync();chooser.forEach((b,i)=>b.setAttribute('aria-pressed',selected===i));
  go.textContent=active?(paused?t('▶ Resume','▶ 继续'):t('Ⅱ Pause','Ⅱ 暂停')):(round+1===total?t('▶ Boss','▶ 首领战'):t('▶ Start ','▶ 开始第 ')+(round+1)+t('',' 波'));
  $('.ow-forecast strong').textContent=active?t('This wave','本波来袭'):t('Incoming','下一波');
  field.classList.toggle('ow-playing',active);field.classList.toggle('ow-paused',paused);
  chooser[3].disabled=active;
  go.disabled=!state.plants.some(Boolean);ice.disabled=!active||used||paused;
  ice.innerHTML=badge('ice')+(used?t('Used','已用'):frost+' ×1')
 }
 function summary(){
  const panel=$('.ow-forecast');
  panel.removeAttribute('aria-label');
  panel.innerHTML='<strong>'+t('Pests stopped','本关拦截')+'</strong><span>'+badge('crawler','-16 -16 32 32')+state.caught+'</span>';
  panel.style.color='#87441f';
  if($('[data-act=next]')){
   $('[data-act=next]').textContent=t('Next ›','下一级 ›');
   $('#gagain').textContent=t('Replay','再玩一次');
   $('.gother').textContent=t('Games','其他小屋')
  }
 }
 function setRange(i){
  const p=state.plants[i];
  ring.setAttribute('cx',places[i][0]);ring.setAttribute('cy',places[i][1]);
  ring.setAttribute('r',p?radius(p):selected<3?kinds[selected].range:0)
 }
 function inspect(i){
  const p=state.plants[i];
  const info=!p?t('Plot ','地块 ')+(i+1):titles[p.k]+' '+p.rank+'★ · '+(selected===3?remove+' +'+p.paid:p.rank===3?t('Max','满级'):t('Upgrade for ','升级需 ')+price(p)+t(' gold',' 金币'));
  buttons[i].setAttribute('aria-label',info);
  buttons[i].innerHTML=p?badge('f'+p.k)+'<b>'+'★'.repeat(p.rank)+'</b>':'';
  buttons[i].classList.toggle('filled',!!p);
  return info
 }
 buttons.forEach((b,i)=>{
  inspect(i);
  b.onpointerenter=b.onfocus=()=>setRange(i);
  b.onblur=b.onpointerleave=()=>ring.setAttribute('r',0)
 });
 function plant(i){
  const p=state.plants[i];
  if(selected===3){
   if(!p||active)return;
   state.coins+=p.paid;state.plants[i]=null;
   hint(t('Recovered ','收回 ')+p.paid+t(' gold.',' 金币。'));inspect(i)
  }else{
   if(p?.rank===3){hint(t('Already at three stars.','已升至三星。'));return}
   const cost=p?price(p):kinds[selected].cost;
   if(cost>state.coins){hint(t('Need ','还差 ')+(cost-state.coins)+t(' gold. Every two pests give 1.',' 金币。每拦住两只虫得 1 金币。'));return}
   state.coins-=cost;
   if(p){p.rank++;p.paid+=cost}
   else state.plants[i]={k:selected,paid:cost,rank:1,wait:0};
   hint(inspect(i))
  }
  if(!quiet)buttons[i].animate?.([{scale:'.74'},{scale:'1.12'},{scale:'1'}],{duration:210});
  setRange(i);ui()
 }

 function actor(b){
  const color=b.boss?'#a54182':b.tough?'#4e79ac':'#e87348';
  const unit=b.bee?'moth':'crawler';
  return `<g class="ow-bug" visibility="hidden" style="transform:translate(${routes[b.lane][0].x}px,${routes[b.lane][0].y}px)"><g transform="scale(${b.boss?1.42:b.tough?1.15:1})">
   <ellipse cy="11" rx="13" ry="4" fill="#834623" opacity=".25"/>
   <use href="#ow-${unit}" color="${color}"/>
   ${b.boss?'<path fill="#ffda48" stroke="#743824" stroke-width="1.5" d="M-11-10L-13-17-8-14-5-20-2-14 4-17 2-10Z"/>':''}
   <g transform="translate(-11 ${b.boss?-25:-18})"><rect width="22" height="4" rx="2" fill="#623127"/><rect x="1" y="1" width="20" height="2" fill="#86ed67"/></g></g></g>`
 }
 const zaps=[];
 function shot(i,k,b){
  if(quiet)return;
  const ink=kinds[k].ink;
  zaps.push(`<g class="ow-zap" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"><path d="M${places[i].join(' ')}L${b.x} ${b.y}"/><circle cx="${b.x}" cy="${b.y}" r="${k===1?42:7}" fill="${ink}" fill-opacity=".23"/></g>`)
 }
 let scheduled=false;
 function requestTick(){
  if(!scheduled){
   scheduled=true;
   delay(()=>{scheduled=false;tick()},document.hidden?500:fast?50:100)
  }
 }
 function tick(){
  if(!active||!root.isConnected)return;
  if(!paused&&!document.hidden){
   const hp=state.life;
   zaps.length=0;advance(state,routes,shot);
   if(hp!==state.life)hint(t('A pest reached the basket!','有虫子溜进了果篮！'));
   for(const {b,el,bar,body} of nodes){
    if(!b.hp){if(el.isConnected)el.remove();continue}
    if(b.progress<0)continue;
    el.removeAttribute('visibility');
    el.style.transform='translate('+b.x+'px,'+b.y+'px)';
    body.setAttribute('transform','scale('+(b.facing||1)+' 1)');
    el.classList.toggle('frozen',!!(state.frost||b.slow));
    bar.setAttribute('width',20*b.hp/b.max)
   }
   if(zaps.length||rays.firstChild)rays.innerHTML=zaps.join('');
   sync();
   if(!state.life||!state.bugs.length){
    active=false;state.frost=0;field.classList.remove('ow-playing');rays.replaceChildren();
    if(!state.life||round===total){
     field.classList.add('ow-finished');ring.setAttribute('r',0);
     root.querySelectorAll('.ow-pad,.gbar button').forEach(b=>b.disabled=true);
     go.textContent=state.life?t('Protected!','守住了！'):t('Over','结束');
     if(!state.life)goalNote(t('Guard the basket','守住果篮'));
     if(state.life)finishGame(t('Basket safe!','守住果篮！'),1+Number(state.life>=3)+Number(state.life===5));
     else result(t('Try splash or slow near a bend.','果篮失守。试试在拐弯处布置减速和群攻。'),false);
     summary();
     return
    }
    state.coins+=2;used=false;forecast();ui();
    hint(t('Wave clear! +2 gold. ','守住了！奖励 2 金币。')+(round+1===total?t('Boss costs 3 hearts.','下一波首领会扣 3 颗心。'):t('Upgrade or plant.','可以升级或种新树。')));
    return
   }
  }
  if(!paused)requestTick()
 }
 forecast();ui();goalNote(t('★★★ Keep all 5 hearts','三星 · 守住全部 5 颗心'));
 return action=>{
  if(typeof action!=='string')return;
  const [op,id]=action.split(':'),k=Number(id);
  if(op==='pick'&&chooser[k]&&!chooser[k].disabled){
   selected=k;ring.setAttribute('r',0);ui();
   state.plants.forEach((p,j)=>{if(p)inspect(j)});
   hint(k===3?t('Tap a tree for a full refund.','点已种的果树，退回全部花费。'):titles[k]+' · '+labels[k]+' · '+kinds[k].cost+t(' gold. Tap + to plant.',' 金币。点 ＋ 种下。'))
  }else if(op==='pad'&&buttons[k])plant(k);
  else if(op==='fast'){fast=!fast;field.style.setProperty('--ow-step',fast?'50ms':'100ms');$('[data-act=fast]').textContent=fast?'×2':'×1'}
  else if(op==='freeze'&&active&&!paused&&!used){
   used=true;state.frost=25;ui();hint(t('Frozen for 2.5 seconds.','全场冰冻 2.5 秒。'))
  }else if(op==='go'&&active){
   paused=!paused;ui();if(!paused)requestTick()
  }else if(op==='go'&&state.plants.some(Boolean)){
   if(selected===3){selected=0;state.plants.forEach((p,j)=>{if(p)inspect(j)})}
   ring.setAttribute('r',0);state.bugs=wave;round++;
   actors.innerHTML=state.bugs.map(actor).join('');
   nodes=state.bugs.map((b,i)=>{
    const el=actors.children[i];return {b,el,body:el.querySelector('use'),bar:el.querySelector('rect:last-child')}
   });
   active=true;ui();
   hint(round===total?t('Stop the crowned snail!','优先拦住戴王冠的蜗牛！'):t('One freeze each wave. Two pests earn 1 gold.','每波冰冻一次，每拦住两只虫得 1 金币。'));
   tick()
  }
 }
}

