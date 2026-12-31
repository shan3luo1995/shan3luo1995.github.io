// Town keepsakes and casebook, loaded separately from the walking map.
export function mount({root,page,t,ctrl,hikerBody,ic,petPic,palNames,fare,hasFruit,friends,get,save,ok,quiet}){
 const dialog=root.closest('dialog'),tr=x=>{const [zh,en]=x.split('|');return t(en,zh)};
 const count=(v,n)=>Array.from({length:n},(_,j)=>(v>>j)&1).reduce((s,k)=>s+k,0);
 const tickets=count(fare,4),solved=()=>count(get().cases,6);
 const button=(action,html,style='',attr='')=>`<button type="button" class="${style}" data-page="${action}" ${attr}>${html}</button>`;
 const link=(action,text,main=false)=>ctrl(action,text,main?'j-main':'j-paper');
 const why=()=>ok()?'':`<small role="status">${t('Storage is off. This visit only.','浏览器未能保存，本次游园期间仍然有效。')}</small>`;
 function render(body,focus){
  const top=dialog.scrollTop;
  root.innerHTML=`<style>#journey{line-height:1.55;color:#284437;font:500 16px/1.55 var(--ui)}
#journey .j-land{display:block;width:100%;max-height:245px;background:#65becd}
.j-pad{padding:20px clamp(14px,4vw,28px) 24px}
#journey .j-pad>*+*{margin-top:14px}
#journey h3{color:#174f40;font:800 clamp(20px,3.6vw,25px)/1.38 var(--serif);margin:0}
#journey small,.j-cases span{color:#73532f;display:inline-flex;align-items:center;font:700 14px/1.5 var(--ui);gap:6px}
#journey .ico{width:20px;height:20px}
#journey button{white-space:normal;min-width:0;overflow-wrap:anywhere;font:700 15px/1.45 var(--ui);padding:9px 13px;background:#fff7dd;display:inline-flex;gap:7px;align-items:center;justify-content:center;border-radius:11px;border:1px solid #cdaf71;box-shadow:0 2px #e4ce99;color:#5b421e}
#journey button:enabled:hover{filter:brightness(.97);border-color:#518151}
#journey button:disabled{filter:grayscale(.8);opacity:.6;cursor:default}
#journey button.j-main,#journey button[aria-pressed=true]{background:#176452;border-color:#1c5044;box-shadow:0 2px #0e473b;color:#fffce6}
#journey button.miss{background:#fee0d2;border-color:#c66550;color:#772c15}
#journey p{margin:0}
.j-row,.j-clues,.j-pets,.j-list p{display:flex;gap:9px;justify-content:space-between;align-items:center}
.j-row{flex-wrap:wrap}
.j-border{border-top:1px dashed #c8bb92;padding-top:14px}
.j-fares,.j-cases,.j-answers,.j-list{display:grid;gap:10px}
.j-fares{grid-template-columns:repeat(4,minmax(0,1fr))}
.j-fares div{isolation:isolate;position:relative;padding:10px 4px;text-align:center;font-size:14px;font-weight:700;border:1.5px dashed #c6b58e;border-radius:7px;background:#f9efd7;color:#796249}
.j-fares .j-won{background:#ffde88;color:#774421;border-color:#b66d2a}
.j-fares b{display:block;font-size:16px;letter-spacing:1px}
.j-pets>button,.j-clues>button{flex:1 1 0;align-self:stretch;flex-direction:column}
#journey .j-pets button{font-size:14px;padding:6px 4px}
.j-pets svg{width:min(55px,10vw);display:block}
#journey .j-list button{font-size:14px;flex:none;padding:6px 11px}
.j-letter,.j-result,.j-proof{padding:13px 15px;border-radius:11px;background:#e4f1e2}
.j-letter summary{font-weight:700;color:#265640;cursor:pointer}
.j-cases{grid-template-columns:repeat(2,minmax(0,1fr))}
#journey .j-cases button{align-items:flex-start;text-align:left;flex-direction:column;padding:12px 15px;min-height:88px;background:linear-gradient(150deg,#fffcef,#f6e8c2)}
#journey .j-cases b{font:750 18px/1.4 var(--serif)}
#journey .j-cases .j-solved{background:#e3f3dd;border-color:#95b989;box-shadow:0 2px #c4d2ac;color:#174f40}
#journey .j-proof{background:#f6f0dd;color:#5d513d}
#journey .j-proof p{display:flex;gap:9px;align-items:baseline}
#journey .j-proof b{color:#975931;font-size:13px}
#journey .j-proof .fresh{color:#11493d;font-weight:700}
#journey .j-proof p+p,#journey .j-result p{margin-top:7px}
#journey .j-answers button{justify-content:flex-start;text-align:left}
@media(max-width:510px){
 #journey{font-size:15px}
 .j-pad{padding:15px 12px 20px}
 #journey .j-pad>*+*{margin-top:12px}
 #journey button,#journey .j-cases button{font-size:14px;padding:9px}
 #journey .j-cases b{font-size:16px}
 #journey .j-pets button,#journey .j-clues button{font-size:13px;padding:7px 3px}
 #journey small,.j-cases span,.j-fares div{font-size:12px}
 .j-fares,.j-pets,.j-clues{gap:5px}
}
@media(prefers-reduced-motion:no-preference){
 .j-view:not(.calm) .j-water{animation:j-wave 4s ease-in-out infinite alternate}
 @keyframes j-wave{to{transform:translateX(5px);opacity:.7}}
}
#journey .j-post{border:6px solid transparent;background:linear-gradient(#fffaed,#fffaed) padding-box,repeating-linear-gradient(135deg,#cd6a50 0 10px,#fce7ba 10px 20px,#468889 20px 30px,#fce7ba 30px 40px) border-box;box-shadow:0 3px 12px #472a1022}
#journey .j-post .j-pad{background:linear-gradient(#fffbef,#fff4d9);font:600 18px/33px var(--serif)}
#journey .j-post p{line-height:1.6;margin-top:6px;text-wrap:pretty}
#journey .j-list p>svg{flex:none}
#journey .j-list p>span{flex:1}
</style><div class="j-view ${quiet?'calm':''}">${body}${why()}</div>`;
  dialog.scrollTop=focus?top:0;
  if(focus)root.querySelector(focus)?.focus({preventScroll:true})
 }
 const group=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 function banner(mode='day',path=-1){
  const night=mode==='island',desk=mode==='detective';
  const [sky,haze,ridge,sea,light,coast,grass]=night?['#21365e','#fd9786','#625c85','#27788a','#f9cc89','#906e6c','#579573']:desk?['#567b9c','#fae1ad','#809b89','#478c91','#ffe4a4','#ae8862','#89ba6e']:['#65becd','#fff4bf','#76ba9a','#53bfc3','#fff9b1','#b77d4b','#96c757'];
  const tree=(x,y,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})"><path fill="#573534" d="M-3-12h6V4h-6z"/><path stroke="#22554e" stroke-width="2" stroke-linejoin="round" fill="#26715d" d="M0-43-12-22h5l-10 12h7l-10 9h40l-10-9h7L7-22h5Z"/><path fill="#96bf66" d="M0-42-10-23l7-4 2 6 3-8 6 2Z"/></g>`;
  const person=(x,y,ghost=false)=>`<g transform="translate(${x} ${y}) scale(1.84)" shape-rendering="crispEdges" opacity="${ghost?.55:1}"><ellipse fill="#47313355" cx="11" cy="26" rx="11" ry="2"/><path fill="#372131" d="M6 19h10v4h2v3H6Z"/><path fill="#3f84b1" d="M7 20h3v3H7Zm5 0h3v3h-3Z"/><path fill="#c36a3a" d="M7 23h4v1H7zm6 0h4v1h-4Z"/>${hikerBody()}</g>`;
  const house=(x,y,book)=>`<g transform="translate(${x} ${y})" stroke="#5a3731" stroke-width="2.5" stroke-linejoin="round">
   <path fill="#faddab" d="M-56-57H53V0H-56Z"/><path fill="#a7694e" d="M32-98h12v30H32Z"/><path fill="${book?'#3c6083':'#ae4e3b'}" d="M-67-54-45-85H44L65-54Z"/><path stroke="#ffcc7b" d="M-45-82h88m-106 25h124"/>
   <path fill="#f5d9a7" d="M-22 0v-63L0-87 22-63V0Z"/><path fill="#87503b" d="m-33-59 33-36 33 36h-8L0-85l-25 26zM-11 0v-25a11 11 0 0 1 22 0V0Z"/>
   <path fill="#ffdda0" d="M-7-6v-17H7V-6zM-49-36h19v24h-19Zm79 0h16v24H30Z"/><path d="M-40-36v24m78-24v24M-49-25h19m60 0h16"/>
   <circle cy="-55" r="13" fill="#fff2cd"/>
   ${book?'<path fill="#ffcd65" d="M-9-61q5-2 9 2 4-4 9-2v12q-6-2-9 1-3-3-9-1Zm9 2v10"/>':'<path d="M-7-59h11v6q-4 7-11 0Zm11 1q7 2 0 5M-8-48H7" fill="#da8866"/>'}</g>`;
  return `<svg aria-hidden="true" class="j-land" viewBox="0 0 720 ${night?230:172}" xmlns="http://www.w3.org/2000/svg">
   <defs><linearGradient id="j-sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${haze}"/></linearGradient></defs>
   <path fill="url(#j-sky)" d="M0 0H720V116H0Z"/><circle cx="506" cy="68" r="47" fill="${light}" opacity=".18"/><circle cx="506" cy="68" r="34" fill="${light}"/>
   ${night?group(36,i=>`<circle cx="${i*293%719}" cy="${i*139%64}" r="${i%2+.8}" fill="#fff2bc"/>`):''}
   <path fill="#fff4db" opacity=".65" d="M40 38q7-10 27-8 19-28 42-3 22-6 39 11ZM300 58q5-6 18-6 19-19 32 0 9-3 21 6ZM560 27q6-10 20-8 18-18 35 2 20-5 28 6Z"/>
   <path stroke="#2d4857" fill="none" stroke-width="2" d="M385 28q7 1 10 6 5-6 12-6m19 20q6-1 9 5 4-6 10-5"/>
   <path fill="${ridge}" d="M0 67Q58 26 150 66T316 68Q395 44 467 81T615 70T720 63V122H0Z"/>
   <path fill="#245e60" d="M0 85q145-30 233 0t218 8q83 12 161-6t108-4v29H0Z"/>
   <path fill="${sea}" d="M0 103H720V234H0Z"/>
   <g class="j-water" stroke-linecap="round">${group(56,i=>`<path stroke="${i%3?'#fffdda':'#9ce2ce'}" stroke-width="${i%3+1}" opacity=".44" d="M${i*239%719} ${106+i*103%121}h${6+i*37%23}"/>`)}</g>
   ${night?`<path fill="#ffc38c99" d="M475 104h56l-15 3 22 4-43 5 23 4-44 3 18-5-24-4 23-4Z"/><g transform="translate(348 21)" stroke="#432f44" stroke-width="2.6"><path fill="#fbdeaa" d="M4 37h22l8 69H-4Z"/><path fill="#b54347" d="m2 58 25-10 2 16-28 11zm-4 29 33-12 2 15-36 12Z"/><path fill="#feaf4b" d="M2 15h26v23H2Z"/><path fill="#bd4842" d="M-6 15 15 0l21 15ZM-3 38h36v5H-3Z"/><circle cx="15" cy="27" r="5" fill="#fffbed" stroke="none"/></g>
   <path d="m365 48 200-38 22 47Z" fill="#fff4b9" opacity=".31"/>
   <path fill="${coast}" d="M40 171Q180 91 357 114T680 171l-35 23Q370 244 68 195Z"/>
   <ellipse fill="${grass}" cx="360" cy="157" rx="319" ry="43"/>
   <path d="M366 203Q365 168 188 160M361 198Q397 156 546 165" fill="none" stroke="#ffe2a4" stroke-width="14"/>
   ${tree(99,158,1.5)}${tree(245,143)}${tree(567,149,1.4)}${tree(606,160)}${house(171,154,true)}${house(528,154,false)}
   <path fill="#ac754c" stroke="#593c38" stroke-width="3" d="M319 196h84v35h-84Zm0 9h84m-84 12h84"/>
   ${path<0?person(342,140):person(path%2?456:220,126)+(path>1?person(path%2?220:456,126,true):'')}`:
   `<path fill="${coast}" d="M0 134Q235 83 375 125T720 108V188H0Z"/><path fill="${grass}" d="M0 124Q235 73 375 124T720 98V188H0Z"/>
    ${tree(50,120,1.4)}${tree(90,117,1.9)}${tree(247,116,1.2)}${tree(628,120,1.6)}${tree(677,109,2.1)}
    <path fill="none" stroke="#ffda99" stroke-width="16" d="M156 110Q238 154 373 149T720 144"/>
    ${house(171,120,desk)}${person(324,99)}
    ${desk?`<g stroke="#553b28" stroke-width="6" stroke-linecap="round"><path d="m425 121 30 28"/><circle cx="412" cy="105" r="22" fill="#9ae1d6"/><path stroke="#fff" stroke-width="3" d="M401 104q0-8 9-10"/></g>`:`<g transform="translate(378,113) scale(2)">${petPic(Number.isInteger(get().pet)&&get().pet>=0&&get().pet<4?get().pet:0).replace(/<svg [^>]*>|<\/svg>/g,'')}</g>`}`}
   ${group(28,i=>`<circle cx="${i%2?70+i*17%176:490+i*151%132}" cy="${(night?162:131)+i*43%21}" r="${i%3+1.7}" fill="${['#ff8877','#fff1c3','#ffcb5c'][i%3]}"/>`)}
  </svg>`
 }
 const apple='<svg aria-hidden="true" width="27" height="30" viewBox="0 0 27 30" stroke="#894a15" stroke-width="1.6" stroke-linejoin="round"><path fill="#ffd95d" d="M13 10C1 3-2 18 7 26q3 2 6 0 3 2 6 0c8-8 6-23-6-16Z"/><path fill="#589d56" d="M13 9q0-7 9-7 0 6-9 7Z"/><path d="M13 10q0-6-3-7" fill="none"/><path fill="#fffde2" stroke="none" d="m8 10 1 4 3 1-3 1-1 4-1-4-3-1 3-1Z"/></svg>';
 function card(){
  render(`<div class="j-pad"><div class="j-post">${banner('island',get().isle===2?3:2)}
    <div class="j-pad"><small>${t('COUNTERFACTUAL ISLAND  ·  No. 11','反事实岛邮局　·　十一号邮戳')}</small>
    <h3>${t('To the other me','寄给另一条路上的我')}</h3>
    <p>${get().isle===2?t('I drank my coffee before the train left. I like to think you found the leaf in that old book.','赶上末班车之前，我喝到了那杯咖啡。希望你也翻到了那枚叶脉书签。'):t('I saved a leaf from the library for you. I wonder if the little hat in your coffee lasted to the last sip.','我把图书馆的叶脉书签留给你。你那杯咖啡里的小草帽，有没有一直漂到最后一口？')}</p>
    <p>${t('Until our paths cross again.','愿我们都喜欢自己走的那条路。')}</p></div></div>
    <div class="j-row">${link('island',t('Visit again','再去岛上'))}${link('adventure',t('Keep this postcard','收进纪念册'),true)}</div></div>`)
 }
 function memory(focus){
  const p=get(),reading=Math.min(3,p.read||0),all=fare===15;
  const marks=['苹果坡|Apple Hill','荷塘桥|Lily Bridge','晚霞镇|Sunset','星灯谷|Star Vale'];
  const sent=reading===3?`<details class="j-letter"><summary>${t('A letter in your book','夹在书里的一封信')}</summary><p>${t('“I used to put this book away every evening. After your third visit I left a leaf on your page. Come back when the chestnuts bloom.” — The librarian','“每晚打烊，我都把这本书放回原处。今天你第三次来，我捡了片叶子，夹在你上次停下的那一页。等栗树开花，再来吧。”　—— 图书管理员')}</p></details>`:'';
  render(`${banner()}<div class="j-pad">
   <h3>${t('The four-stop line','四站小旅行')} <small>${tickets}/4</small></h3>
   <div class="j-fares">${marks.map((m,i)=>`<div class="${fare&(1<<i)?'j-won':''}"><b>${fare&(1<<i)?'✓':'0'+(i+1)}</b>${tr(m)}</div>`).join('')}</div>
   <div class="j-row">${link('train',t('Orchard rewind','果园倒带'),!all)}${all?link('island',t('Visit stop 11','前往第十一站'),true):`<small>${t('Collect four tickets for the secret island.','集齐四张车票，解锁反事实岛。')}</small>`}</div>
   <div class="j-row j-border">${link('detective',ic('book')+t('Casebook','因果侦探事务所'))}<b>${solved()} / 6 ${t('solved','件已结案')}</b></div>
   <h3>${t('Little memories','小镇记忆')}</h3>
   <div class="j-list"><p>${hasFruit?apple:''}<span>${hasFruit?t('Golden apple · The orchard is safe.','金苹果 · 你守住了果园！'):t('Save a basket in Orchard Watch for a golden apple.','在果园保卫战获胜一次，收下金苹果。')}</span> ${link('hut.7',t('Orchard','去果园'))}</p>
   <p>${p.coffee>1?t('“Your usual? I saved a seat by the flowers.”','“还是老样子吗？给你留了花丛旁的座位。”'):p.coffee?t('One cup of coffee. The owner remembers your hat.','第一杯咖啡，店主记住了你的草帽。'):t('Sit at the café table for your first coffee.','在咖啡桌旁坐下，喝第一杯咖啡。')}</p>
   <p>${t('Read on either library bench for a letter.','在图书馆的长椅上读三次书，会收到一封信。')} ${reading}/3</p>${sent}
   ${p.isle?`<p>${t('Lighthouse postcard · Two possible evenings, one choice.','灯塔明信片 · 两个可能的傍晚，一次选择。')}${button('card',t('Read','翻阅'))}</p>`:''}
   ${solved()===6?`<p>${t('Town detective · Six cases closed.','小镇侦探徽章 · 六宗委托全部结案。')}</p>`:''}</div>
   <div class="j-row j-border"><h3>${t('Travel buddy','散步伙伴')}</h3>${link('hut.6',t('Pet chess','萌宠自走棋'))}</div>
   <p>${!friends?t('Clear a pet chess stage or win a trek wave to invite a buddy.','通过任意一关自走棋或赢下远征一波，就能邀请伙伴。'):p.star?t('Star fox has come home!','星尾狐也跟你回家了！'):t('Defeat a trek boss to meet Star fox.','打赢远征首领，星尾狐就会来。')}</p>
   <div class="j-pets">${palNames.map((label,k)=>button('pet.'+k,petPic(k)+label,'',`aria-pressed="${p.pet===k}" ${(k===3?!p.star:!friends)?'disabled':''}`)).join('')}${button('pet.-1',t('Go solo','独自走'),'',`aria-pressed="${!(p.pet>=0)}"`)}</div>
   <div class="j-row"><small role="status">${t('Saved in this browser only.','进度仅保存在本机浏览器。')}</small>${link('close',t('Walk on','继续散步'),true)}</div>
  </div>`,focus)
 }

 // Each file has a witness, a record and a check the player can request.
 const files=[
 [7,'消失的成绩单|The missing marks','全班真的平均 90 分吗？|Did the class average 90?',
  ['问班长|Monitor','翻名册|Roster','找回试卷|Recover papers'],
  ['“我把回信里的分数加起来，平均正好 90！”|“I averaged the replies. Exactly 90!”','班里有 10 人，只有 6 人回信。|Only 6 of 10 pupils replied.','另外 4 人的平均分是 65。他们都没回信。|The four who never replied averaged 65.'],
  ['90 分，回信已经足够|90, the replies suffice','80 分，把两组按人数合起来|80, weight by group size','77.5 分，取两组均值的平均|77.5, average the two means'],1,
  '回信者只有 6 人。6 × 90 加上 4 × 65，再除以 10，全班平均 80 分。|The six replies and four missing papers give (6 × 90 + 4 × 65) / 10 = 80.',
  '谁没回信，也会影响我们看到的均分。|Who replies matters for the average we see.'],
 [3,'咖啡馆的满分榜|The café leaderboard','喝咖啡就能考得更好吗？|Does coffee improve grades?',
  ['看榜单|Scores','问店主|Barista','按复习时间分组|Group by study time'],
  ['喝咖啡的 10 人平均 86 分，没喝的 10 人平均 74 分。|Ten coffee drinkers averaged 86. Ten others averaged 74.','“昨晚复习到很晚的同学，今早都想来一杯。”喝和没喝的两组里，长时间复习的分别有 8 人和 2 人。|Of the students who studied longer last night, 8 had coffee and 2 did not.','昨晚复习久的两组均分都是 90，复习短的两组均分都是 70。|Within long-study groups both averages were 90. Within short-study groups both were 70.'],
  ['咖啡让每个人都多考 12 分|Coffee gives everyone 12 points','咖啡对每个人都无效|Coffee never helps anyone','复习时间构成能解释这里的均分差|The study-time mix explains the observed gap'],2,
  '复习久的人占比高，整组平均分就高。分组后这里的差异为零。|More long-study students raise the overall mean. Within each group the observed gap is zero.',
  '还可能有别的混杂因素，也不能判定每个人的效应。|There could be other confounders. Individual effects remain unknown.'],
 [5,'少收的两枚金币|Two coins short','顾客多买了东西，怎么付得更少？|More items but a smaller bill?',
  ['问面包师|Baker','查标价|Prices','试算同一笔订单|Replay the sale'],
  ['“小兔说，没有券她会买两只，有券就买三只。”|“Rabbit would buy two rolls without the coupon, three with it.”','每只面包 4 枚金币。有券减 6 枚，两只和三只都能用。|Each roll costs 4 coins. A coupon takes 6 off either order.','没券买两只付 8 枚。有券买两只付 2 枚，买三只付 6 枚。|Two cost 8 without a coupon, 2 with one. Three with a coupon cost 6.'],
  ['固定两只少付 6 枚，加购又多付 4 枚|Discount −6, extra roll +4','加购导致少付 2 枚|The extra roll saves 2','优惠券共让她少付 6 枚|Her final bill drops by 6'],0,
  '按这个假想购物过程，先固定原件数看折扣，再把加购算进去。合起来少付 2 枚。|In this model, hold quantity fixed, then allow the extra roll. The bill changes by −6 + 4 = −2.',
  '件数是中介。现实中需要额外假设才能从数据识别这两条路径。|Quantity mediates part of the effect. Identifying these paths from observations needs assumptions.'],
 [6,'昨天的苹果也甜了|Yesterday’s apples','今天喷的营养液，能让昨天采下的苹果也变甜吗？|Can today’s spray sweeten yesterday’s harvest?',
  ['看日历|Calendar','看测糖仪|Test fruit','查喷洒路线|Spray route'],
  ['昨天先摘果装箱，今天才决定哪些树喷洒。|Packing finished yesterday. Spraying was assigned today.','今天喷过的树，今天的果实更甜。昨天的样本里，这些树的果实也更甜。|Sprayed trees have sweeter fruit today. Their fruit was sweeter yesterday too.','园丁从向阳坡开始喷，背阴坡没有喷。|The gardener sprayed the sunny slope and skipped the shady one.'],
  ['昨天的差异证明营养液无效|Yesterday proves no effect','两组原来就有差别，要排查偏倚|Check for pre-existing differences','今天的差异全是营养液的作用|All of today’s gap is due to spray'],1,
  '今天的喷洒改变不了昨天的果实。昨天的甜度可以作阴性对照结局，提醒我们留意日照等因素。|Today’s spray cannot change yesterday’s fruit. The earlier sweetness is a negative control outcome that flags possible bias.',
  '仅凭这个信号，还不知道真实效果多大。|That warning alone does not measure the effect.'],
 [8,'谁救了这座村庄？|Who saved the village?','钟声响了，大门也关了。没有钟声会怎样？|A bell rang and the gate closed. Was the bell needed?',
  ['问守门人|Gatekeeper','看水位表|Water level','重放闸门模型|Replay model'],
  ['“我听见钟声就关了门，水没有进村。”|“I closed the gate at the bell. No flood.”','洪峰在 8 点到村口，自动闸会在 7 点 55 分关闭。|The surge arrives at 8. The automatic gate closes at 7:55.','模拟器保持水位和设备不变。关掉钟声，自动闸仍按时关闭，村庄平安。|Keep water and equipment fixed. Even in silence, the automatic gate closes in time.'],
  ['模型中，这一次没有钟声也能守住|In this replay the bell was unnecessary','听见了钟声，所以它必不可少|Hearing the bell means it was essential','以后所有洪水都不需要预警|No future flood needs a warning'],0,
  '在给定模型中，两种情形下村庄都安全。钟声确实触发了人工关门，但并非这一次安全的必要条件。|The bell prompted action, yet the village was safe either way in this model.',
  '若设备会失灵，答案可能不同。一次模拟也不能替代现实证据。|A faulty backup could change the answer. This replay is conditional on the model.'],
 [1,'隔壁的花也开了|The neighbour’s flowers','给小熊家的花园放蜜蜂，怎么隔壁也多结了果？|Could Bear’s bees help the garden next door?',
  ['问邻居|Neighbour','追踪蜜蜂|Track bees','重放花园模拟|Replay garden'],
  ['“我没有放蜂，但我家的果子多了。”|“I put out no bees, yet I got more fruit.”','标过记号的蜜蜂越过篱笆，在两家花园传粉。|Marked bees crossed the fence to pollinate both gardens.','在模拟中固定邻居不放蜂。小熊放蜂时邻居收 18 个果子，不放时收 12 个。|Keep the neighbour untreated in the model. The neighbour gets 18 fruits with Bear’s bees, 12 without.'],
  ['两户之间没有影响|The households never interact','邻居自己放蜂多得了 6 个|The neighbour’s own bees added 6','小熊放蜂给邻居带来了溢出效应|Bear’s bees have a spillover effect'],2,
  '邻居自己的做法没变，只改小熊的安排，模拟产量多了 6 个。|Only Bear’s choice changed. In the model that added six fruits for the neighbour.',
  '这叫干扰。描述邻居的潜在结果时，还要注明小熊是否放蜂。|This is interference. The neighbour’s potential outcome also depends on Bear’s treatment.']
 ];
 let file=0,seen=0,clue=-1,answer=-1,route=-1;
 const done=i=>!!(get().cases&1<<i);
 function desk(){
  render(`${banner('detective')}<div class="j-pad"><div class="j-row"><h3>${t('The town’s letters','小镇来信')}</h3><b>${solved()}/6 ${t('solved','件已结案')}</b></div>
   <p>${solved()===6?t('All six solved. Your badge is in the keepsake book.','六宗委托都破案了，纪念册里多了一枚侦探徽章。'):t('Open a letter. Collect three clues in any order and explain what happened.','拆一封信，自己决定先查哪条线索。集齐三条，再给镇民回信。')}</p>
   <div class="j-cases">${files.map((c,i)=>button('case.'+i,`<span>${ic(done(i)?'ticket':'book')} ${done(i)?t('Solved','已结案'):t('Letter ','来信 ')+'0'+(i+1)}</span><b>${tr(c[1])}</b>`,done(i)?'j-solved':'')).join('')}</div>
   </div>`)
 }
 const hints=[
  '想想没回信的 4 人。两组人数相同吗？|What about the missing four? Are the groups equally large?',
  '在同样复习时长内比较均分，还能看到 12 分差距吗？|Compare students with similar study time. Is there still a 12-point gap?',
  '先固定两只看折扣，再算第三只的标价。|Hold the order at two first. Then add the price of the third roll.',
  '喷洒发生在昨天采摘之前还是之后？|Was yesterday’s fruit picked before or after spraying?',
  '试着关掉钟声，看看自动闸什么时候关闭。|Without the bell, when would the automatic gate close?',
  '邻居自己放蜂了吗？蜜蜂从哪座花园来？|Which garden did the bees come from?'
 ];
 function inspect(focus){
  const [topic,name,q,names,proof,answers,key,finding,caveat]=files[file],finish=answer===key;
  const detail=finish?`<div class="j-result" role="status"><b>${t('Case closed','委托完成')}</b><p>${tr(finding)}</p><p>${tr(caveat)}</p></div>
   <div class="j-row">${link('topic.'+topic,t('Field notes','查看知识卡'))}${button('desk',t('Back to letters','返回信箱'),'j-main')}</div>`:seen===7?`<div class="j-answers">${answers.map((s,i)=>button('answer.'+i,tr(s),answer===i?'miss':'')).join('')}</div>
   ${answer<0?'':`<small role="status">${tr(hints[file])}</small>`}`:`<small>${t('Clues left to check · ','还有线索没查 · ')}${3-count(seen,3)}</small>`;
  render(`<div class="j-pad"><div class="j-row">${button('desk','‹ '+t('Letters','信箱'),'j-paper')}<small>0${file+1} / 06　${tr(name)}</small></div>
   <h3>${tr(q)}</h3><div class="j-clues">${names.map((n,i)=>button('clue.'+i,(seen&1<<i?'✓ ':'')+tr(n),'',`aria-pressed="${clue===i}"`)).join('')}</div>
   <div aria-live="polite" class="j-proof">${seen?proof.map((p,i)=>seen&1<<i?`<p class="${clue===i?'fresh':''}"><b>0${i+1}</b>${tr(p)}</p>`:'').join(''):t('Choose where to start.','想从哪里查起？点上方任意一条线索。')}</div>${detail}</div>`,focus)
 }
 function island(){
  const after=route>1,first=route%2===0;
  const story=[t('You find a pressed leaf in a book. Your last train leaves before you can visit the café.','你在图书馆的旧书里找到一枚叶脉书签。末班车来了，没时间再去咖啡馆。'),t('The owner sketches your hat in the foam. Your last train leaves before you can visit the library.','店主把你的草帽画在奶泡上。末班车来了，没时间再去图书馆。')];
  render(`${banner('island',route)}<div class="j-pad"><small>${t('One return ticket · 17:40','返程车票 · 17:40')}</small><h3>${route<0?t('One last stop before sunset','日落前，只够去一个地方'):after?t('Two possible evenings','同一个傍晚，两种可能'):first?t('Inside the library','你推开了图书馆的门'):t('At the café','你走进了咖啡馆')}</h3>
   ${route<0?`<p>${t('The ferry is moored. Both paths take twenty minutes. The last train leaves at six.','渡船靠岸了。无论走哪条路都要二十分钟，六点就是末班车。你想去哪儿？')}</p><div class="j-row">${button('path.0',t('Library','去图书馆'),'j-main')}${button('path.1',t('Café','去咖啡馆'),'j-main')}</div>`:`<p>${story[route%2]}</p>${after?`<div class="j-result"><b>${t('The path you did not take','如果当时走了另一条路')}</b><p>${story[1-route%2]}</p></div><p>${t('“Here you can go back as often as you wish. In life we observe just one world. That is why we need causal inference.” — The conductor','“在这里，你可以无数次回到过去。在现实中，我们只能观察到一个世界。这就是为什么我们需要因果推断。”　—— 列车长')}</p>
    <div class="j-row">${button('reset',t('Choose again','重新选择'),'j-paper')}${button('card',t('See the postcard','查看明信片'),'j-main')}</div>`:button('other',t('Rewind to the other path','倒带，看看没走的那条路'),'j-main')}`}</div>`)
 }
 root.onclick=e=>{
  const b=e.target.closest('[data-page]');if(!b||b.disabled)return;
  const [k,i]=b.dataset.page.split('.'),n=Number(i),focus='[data-page="'+b.dataset.page+'"]';
  if(k==='pet'&&(n===-1||(n===3?get().star:friends))){save({pet:n});memory(focus)}
  if(k==='case'){file=n;clue=answer=-1;seen=done(n)?7:0;inspect()}
  if(k==='desk')desk();
  if(k==='clue'){seen|=1<<n;clue=n;inspect(focus)}
  if(k==='answer'&&seen===7){
   answer=n;if(n===files[file][6])save({cases:(get().cases||0)|1<<file});
   inspect(n===files[file][6]?'.j-result + div button':focus)
  }
  if(fare!==15&&k!=='card')return;
  if(k==='card'&&get().isle)card();
  if(k==='path'){route=n;island()}
  if(k==='other'&&route>=0&&route<2){route+=2;save({isle:route-1});island()}
  if(k==='reset'){route=-1;island()}
 };
 if(page==='detective')desk();else if(page==='island'&&fare===15)island();else memory();
 return ()=>{root.onclick=null}
}

