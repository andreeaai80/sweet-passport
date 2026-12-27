(async function(){
const M=SweetModel,$=id=>document.getElementById(id);let state,saveOK=true,selected=-1,scene,toastTimer,modal=$('modal'),lastDrag=null,kbd=-1,lastWallet=null;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
try{let raw=localStorage.getItem(M.KEY),s=raw&&JSON.parse(raw);if(M.valid(s))state=s;else{let old=localStorage.getItem(M.OLD_KEY);state=old?M.migrate(JSON.parse(old)):M.fresh()}}catch(e){state=M.fresh();saveOK=false}
M.upgrade(state);M.regen(state);
let art,faces;try{({art,faces}=await loadSweetArt())}catch(e){$('board').innerHTML='<p class="loading">Game art could not load. Check the assets folder, then reload.</p>';console.error(e);return}
const images={};for(const [id,c] of Object.entries(art))images[id]=c.toDataURL('image/webp',.9);for(const [id,it] of Object.entries(M.ITEMS))if(it.art!==undefined)images[id]=images[it.art];const texture=id=>'item'+(M.ITEMS[id]?.art??id);function cityStyle(c){return 'background-position:'+(c.index%5)*25+'% '+Math.floor(c.index/5)*(100/3)+'%'};$('board').innerHTML='';
for(let [el,id] of [['giftIcon','gift'],['chestIcon','chest'],['travelIcon','passport'],['boardArt',13]])$(el).innerHTML='<img src="'+images[id]+'" alt="">';
function save(){try{localStorage.setItem(M.KEY,JSON.stringify(state));saveOK=true}catch(e){saveOK=false}}
function toast(msg){if(!msg)return;$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2700)}
let audioCtx, rewardAudio=new Audio('assets/reward.wav');rewardAudio.volume=.5;rewardAudio.preload='auto';
function sound(kind){if(!state.sound)return;try{if(kind==='reward'||kind==='deliver'){rewardAudio.currentTime=0;rewardAudio.play().catch(()=>{});return}if(!['generate','merge','move','sell','error'].includes(kind))return;let A=window.AudioContext||window.webkitAudioContext;if(!A)return;audioCtx=audioCtx||new A();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});let t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=kind==='error'?'triangle':'sine';let f=kind==='merge'?560:kind==='generate'?440:kind==='error'?210:300;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(kind==='merge'?1.9:kind==='error'?.6:.7),t+.12);g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+.17)}catch{}}
function confetti(){let el=$('confetti');el.innerHTML='';if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<24;i++){let p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.background=['#f18ab4','#ffcb63','#72c7a6','#a58ae3'][i%4];p.style.setProperty('--drift',(Math.random()*160-80)+'px');p.style.animationDelay=Math.random()*.25+'s';el.append(p)}setTimeout(()=>el.innerHTML='',1900)}
function buzz(p){if(state.haptics&&navigator.vibrate)try{navigator.vibrate(p)}catch{}}
function feedback(r){if(!r)return;if(r.ok){if(r.kind==='merge')buzz(12);else if(r.kind==='deliver')buzz([15,40,15]);else if(r.kind==='reward')buzz([10,30,10,30,10]);return}
 if(!r.msg)return;sound('error');buzz([35,45,35]);const b=$('board');if(!reduced()){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),450)}}
function walletFx(){const now={eVal:state.energy,cVal:state.coins,dVal:state.gems};if(lastWallet)for(const [id,v] of Object.entries(now)){const d=v-lastWallet[id];if(d>0&&!(id==='eVal'&&d===1)){const pill=$(id).parentElement;pill.classList.remove('bump');void pill.offsetWidth;pill.classList.add('bump');if(!reduced()){const f=document.createElement('span');f.className='wallet-float';f.textContent='+'+d;pill.append(f);setTimeout(()=>f.remove(),1000)}}}lastWallet=now}
function coachText(){if(state.merges===0)return state.board.some((id,i)=>id&&!M.ITEMS[id].generator&&state.board.indexOf(id)!==i)?'Tip: drag two matching treats together to merge them.':'Tip: tap a glowing green generator to bake an ingredient.';if(M.total(state)===0)return M.canDeliver(state,0)||M.canDeliver(state,1)||M.canDeliver(state,2)?'Tip: an order is ready, so press Deliver!':'Tip: bake what the customers ask for, then press Deliver.';return '6 × 7 table · merge matching treats'}
function version(){
 const c=M.CITIES[state.city],total=M.total(state),level=1+Math.floor(total/5),found=M.recipesFound(state,state.city),next=M.nextCity(state.city),finished=M.complete(state,state.city),missions=M.missionState(state);
 walletFx();$('boardHint').textContent=coachText();$('eVal').textContent=state.energy;$('cVal').textContent=state.coins;$('dVal').textContent=state.gems;
 $('chapter').classList.toggle('rome',c.index%2===1);$('chapter').dataset.decor=state.decor||0;
 $('chapter').querySelector('.chapter-art').style.cssText=cityStyle(c);
 $('chapterTag').textContent=c.flag+' '+c.country+' · Chapter '+(c.index+1)+' / 20';
 $('cityTitle').textContent=c.title;$('citySubtitle').textContent=c.subtitle;
 $('levelNumber').textContent=level;$('levelLabel').textContent=['Apprentice','Baker','Pâtissier','Pastry master','World chef'][Math.min(Math.floor(level/5),4)];
 $('xpLabel').textContent=(total%5)+' / 5';$('xpBar').style.width=(total%5)/5*100+'%';
 $('travelBar').style.width=(Math.min(1,state.completed/c.goal)*.7+found/18*.3)*100+'%';
 $('travelText').textContent=finished?'✓ '+c.name+' stamp earned!':state.completed+' / '+c.goal+' orders · '+found+' / 18 recipes';
 const ready=state.orders.filter((_,i)=>M.canDeliver(state,i)).length;
 $('orderCount').textContent=ready+' / '+state.orders.length+' ready';
 $('navOrderBadge').textContent=ready;$('navOrderBadge').hidden=ready===0;$('ordersNav').setAttribute('aria-label','Orders, '+ready+' ready to deliver');
 $('travelTitle').textContent=next?(M.available(state,next)?M.CITIES[next].name+' is unlocked!':M.CITIES[next].name+' awaits!'):'The grand finale';
 $('travelDescription').textContent=finished?'Your passport is stamped. Keep exploring!':'Complete '+c.goal+' orders and discover all 18 items.';
 $('chestStatus').textContent=M.chests(state)?M.chests(state)+' ready to open':(total%3)+' / 3 orders';
 $('dailyStatus').textContent=state.daily===M.day()?'Claimed · day '+state.streak+' streak':'Ready · day '+M.streakStep(state)+' of 7';
 $('missionStatus').textContent=M.MISSIONS.filter(t=>missions[t.key]>=t.goal).length+' / 2 completed';
 $('cafeStatus').textContent=['Cozy starter café','Golden counter','Flower garden','Signature café'][state.decor||0];
 $('whiskCount').textContent=state.premium.demo?state.premium.boosts+' demo uses':'Premium';$('chefStatus').textContent=state.premium.demo?state.signatureDone.length+' / 3 done':'Premium';
 $('pantry').hidden=!state.pantry.length;$('pantryCount').textContent=state.pantry.length+' stored';
 $('sound').textContent=state.sound?'🔊':'🔇';$('sound').setAttribute('aria-pressed',String(state.sound));
}
function clock(ms){const t=Math.ceil(ms/1000);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function rushTick(){let expired=false;document.querySelectorAll('[data-rush]').forEach(el=>{const left=M.rushLeft(state,+el.dataset.rush);if(!left)expired=true;else el.textContent='⚡ '+clock(left)});if(expired)orderUI()}
const parisFaces=[0,1,2,3,4,5,6,7,1,4,3,2],romeFaces=[8,9,10,11,12,13,14,15,10,9,8,13];
function orderUI(){const el=$('orders'),scroll=el.scrollLeft;el.innerHTML=state.orders.map((idx,slot)=>{let o=M.catalog(state)[idx],face=faces[(state.city==='paris'&&idx<12?parisFaces[idx]:state.city==='rome'&&idx<12?romeFaces[idx]:(idx+M.CITIES[state.city].index*3)%faces.length)];let rush=M.rushLeft(state,slot),bonus=rush?Math.round(o.coins*.5):0;return '<article class="order'+(rush?' rush-order':'')+'">'+(rush?'<span class="rush" data-rush="'+slot+'" title="Deliver before the timer ends for +50% coins">⚡ '+clock(rush)+'</span>':'')+'<div class="order-head"><div class="avatar"><img src="'+face+'" alt=""></div><div><div class="order-name">'+o.name+'</div><p class="order-quote">'+o.quote+'</p></div></div><div class="order-body"><div class="order-items">'+o.needs.map(([id,n])=>{let count=Math.min(M.amount(state,id),n);return '<button type="button" class="need '+(count===n?'ready':'')+'" data-item="'+id+'" title="'+M.ITEMS[id].name+'"><img src="'+images[id]+'" alt="'+M.ITEMS[id].name+'"><span>'+count+'/'+n+'</span></button>'}).join('')+'</div><div><button class="deliver" data-slot="'+slot+'" '+(M.canDeliver(state,slot)?'':'disabled')+'>Deliver</button><span class="reward">✦ '+o.coins+(bonus?' <b class="rush-bonus">+'+bonus+'</b>':'')+' &nbsp; ◆ '+o.gems+'</span></div></div></article>'}).join('');el.scrollLeft=scroll;el.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>recipeDetail(+b.dataset.item));el.querySelectorAll('.deliver').forEach(b=>b.onclick=()=>{let r=M.deliver(state,+b.dataset.slot);selected=-1;refresh(r);if(r.stamp){confetti();let city=state.city,c=M.CITIES[city],next=M.nextCity(city);setTimeout(()=>{show(c.name+' stamp earned!','<div class="stamp-reward"><img class="stamp-slam" src="'+images.stamp+'" alt="'+c.name+' passport stamp"></div><p class="modal-copy">You completed '+c.goal+' orders and discovered all 18 items! '+(next?M.CITIES[next].name+' is now unlocked.':'You explored all 20 cities!')+'</p><p class="fact"><b>Sweet fact unlocked:</b> '+esc(M.FACTS[city]||'')+'</p><button class="modal-btn" id="stampContinue">'+(next?'Explore '+M.CITIES[next].name:'Open passport')+'</button><button class="modal-btn secondary" id="stampShare">Share my stamp</button>');$('stampContinue').onclick=next?map:passport;$('stampShare').onclick=shareProgress},250)}})}
function info(){let id=state.board[selected],it=M.ITEMS[id];$('itemThumb').innerHTML=it?'<img src="'+images[id]+'" alt="">':'✦';$('selectedName').textContent=it?it.name:'Make something sweet';$('selectedInfo').textContent=it?(it.generator?'Chain '+['A','B','C'][M.CITIES[state.city].gens.indexOf(id)]+' · Tap to create '+M.ITEMS[it.generator].name+' · 1 energy':it.chain+' · '+(it.level===6?'Maximum level':'Level '+it.level+' · Merge two matching treats')):'Drag two identical items together, or tap to select.';$('sell').hidden=!it||!!it.generator;$('sell').textContent=it&&!it.generator?'Sell · '+it.level*2:'Sell'}
function refresh(r){if(r?.msg)toast(r.msg);if(r?.ok){sound(r.kind);if(r.kind==='reward'||r.kind==='deliver')confetti()}feedback(r);save();version();orderUI();info();if(scene)scene.drawBoard(r?.index??-1,r?.kind)}
function choose(i){if(i<0){selected=-1;refresh();return}let id=state.board[i];if(id&&M.ITEMS[id].generator){selected=i;refresh(M.generate(state,i));return}if(selected>=0&&selected!==i&&state.board[selected]!=null&&(id===null||id===state.board[selected])){let r=M.move(state,selected,i);selected=i;refresh(r);return}selected=i;refresh()}
function drag(from,to){if(to<0||from===to){selected=from;refresh();return}let r=M.move(state,from,to);selected=r.ok?to:from;refresh(r)}
// Glossy, hand-designed table tiles rendered from original gradient textures.
function tileTexture(theme,kind){
 const c=document.createElement('canvas');c.width=c.height=128;
 const g=c.getContext('2d');g.scale(2,2);
 const palettes={
  parisA:['#fff9e9','#ffdfbf','#e3a9a2','#fbb9aa'],
  parisB:['#fff0f8','#fac7df','#d789b4','#efa6cc'],
  romeA:['#fffbea','#f7ddac','#d3ac79','#f3d09a'],
  romeB:['#e8fff0','#bde8cf','#83b79a','#a7d8b8'],
  coastA:['#e5f8ff','#bde4fb','#84b8dc','#b0d7ef'],coastB:['#fff3cf','#f8db93','#d6ae5e','#f2ca75'],
  sunsetA:['#fff2d6','#fbd1aa','#cf947c','#edae8d'],sunsetB:['#ffe6e1','#efb2a1','#c27c72','#e8a08e'],
  blossomA:['#fff0f8','#fac7df','#d789b4','#efa6cc'],blossomB:['#f0ebff','#d6c6fb','#ac91d5','#c1abef'],
  generator:['#ecffca','#a9e790','#58a36f','#90d58a'],
  selected:['#fff8c7','#ffd27a','#e59430','#ffb54d'],
  match:['#fffed9','#ffe79b','#e6af48','#ffdb71']
 };
 const p=palettes[kind]||palettes[theme];
 const round=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
 const grad=(x,y,x2,y2,stops)=>{const a=g.createLinearGradient(x,y,x2,y2);for(let n=0;n<stops.length;n++)a.addColorStop(n/(stops.length-1),stops[n]);return a};
 g.shadowColor='#43223855';g.shadowBlur=2;g.shadowOffsetY=2;round(1,2,62,60,11);g.fillStyle=p[2];g.fill();g.shadowBlur=0;g.shadowOffsetY=0;
 round(1,0,62,57,11);g.fillStyle=grad(0,0,0,57,[p[0],p[1],p[3]]);g.fill();
 round(2.5,1.5,59,54,10);g.strokeStyle='#ffffffb8';g.lineWidth=1.5;g.stroke();
 round(4,4,56,48,9);g.fillStyle=grad(0,5,0,52,['#ffffff32','#ffffff00','#ffffff22']);g.fill();
 g.beginPath();g.moveTo(11,7);g.quadraticCurveTo(32,3,53,7);g.strokeStyle='#ffffff8a';g.lineWidth=2;g.lineCap='round';g.stroke();
 if(kind==='generator'||kind==='match'||kind==='selected'){
  round(2,1,60,55,10);g.strokeStyle=kind==='generator'?'#65ae64':'#ffd76b';g.lineWidth=2.2;g.stroke();
 }
 if(kind==='generator'){
  g.save();g.globalAlpha=.16;g.fillStyle='#fff';for(let i=0;i<8;i++){let a=i*Math.PI/4;g.beginPath();g.moveTo(32,29);g.arc(32,29,25,a,a+.18);g.closePath();g.fill()}g.restore();
 }
 return c;
}
function tableBackground(theme){
 const c=document.createElement('canvas');c.width=418;c.height=486;const g=c.getContext('2d');
 let colors={paris:['#aa3e73','#db6aa0','#8c3167'],rome:['#277660','#3c9f83','#1e6b56'],coast:['#2e6e9e','#5ea9ca','#2b5b95'],sunset:['#b05d43','#e4a178','#9e483b'],blossom:['#704da4','#b88ad5','#734490']}[theme];let grad=g.createLinearGradient(0,0,418,486);colors.forEach((col,i)=>grad.addColorStop(i/2,col));
 g.beginPath();g.roundRect(0,0,418,486,18);g.fillStyle=grad;g.fill();g.lineWidth=2;g.strokeStyle='#ffedb9';g.stroke();
 return c;
}
class Table extends Phaser.Scene{
constructor(){super('Table')}
create(){scene=this;Object.entries(art).forEach(([id,c])=>this.textures.addCanvas('item'+id,c));for(const k of ['parisA','parisB','romeA','romeB','coastA','coastB','sunsetA','sunsetB','blossomA','blossomB','generator','selected','match'])this.textures.addCanvas('tile-'+k,tileTexture(k,k));for(const t of ['paris','rome','coast','sunset','blossom'])this.textures.addCanvas('table-'+t,tableBackground(t));this.layer=this.add.container();this.ghost=null;this.dragStart=null;this.drawBoard();this.input.on('pointerdown',p=>{const i=this.cell(p.x,p.y);if(i<0)return;this.dragStart={i,x:p.x,y:p.y};});this.input.on('pointermove',p=>{if(!this.dragStart||!p.isDown)return;let a=this.dragStart,id=state.board[a.i];if(!id)return;if(!this.ghost&&Math.hypot(p.x-a.x,p.y-a.y)>8){this.ghost=this.add.image(p.x,p.y,texture(id)).setDisplaySize(78,78).setDepth(30).setAlpha(.96);this.drawBoard();}if(this.ghost)this.ghost.setPosition(p.x,p.y)});this.input.on('pointerup',p=>{let a=this.dragStart;if(!a)return;let wasDrag=!!this.ghost;this.clearDrag();let i=this.cell(p.x,p.y);if(wasDrag)drag(a.i,i);else if(i===a.i)choose(i);else this.drawBoard()});this.input.on('gameout',()=>{if(this.dragStart){this.clearDrag();this.drawBoard()}});}
cell(x,y){let col=Math.floor((x-5)/68),row=Math.floor((y-5)/68);return col>=0&&col<M.COLS&&row>=0&&row<M.ROWS?row*M.COLS+col:-1}
clearDrag(){if(this.ghost)this.ghost.destroy();this.ghost=null;this.dragStart=null}
drawBoard(flash=-1,kind){
 (this.pulses||[]).forEach(o=>this.tweens.killTweensOf(o));this.pulses=[];
 this.layer.removeAll(true);
 const coach=state.merges===0&&!reduced(),focused=$('board').matches(':focus-visible');
 const index=M.CITIES[state.city].index,theme=['paris','rome','coast','sunset','blossom'][index%5],rome=theme==='rome';
 $('board').classList.toggle('rome-board',rome);
 this.layer.add(this.add.image(209,243,'table-'+theme));
 const source=this.ghost?this.dragStart?.i:selected,sourceId=state.board[source];
 for(let i=0;i<M.SIZE;i++){
  const x=6+(i%M.COLS)*68,y=6+Math.floor(i/M.COLS)*68,id=state.board[i],it=M.ITEMS[id];
  const matches=sourceId&&id===sourceId&&i!==source&&!it?.generator&&it.level<6;
  const tile= it?.generator?'generator':i===selected?'selected':matches?'match':theme+((i+Math.floor(i/M.COLS))%2?'B':'A');
  this.layer.add(this.add.image(x+32,y+32,'tile-'+tile).setDisplaySize(64,64));
  if(focused&&i===kbd){const cur=this.add.graphics();cur.lineStyle(4,0x3b2a6b).strokeRoundedRect(x,y,64,64,12);cur.lineStyle(2,0xffffff).strokeRoundedRect(x+3,y+3,58,58,9);this.cursor=cur}
  if(!id){if(focused&&i===kbd)this.layer.add(this.cursor);continue}
  const img=this.add.image(x+32,y+29,texture(id)).setDisplaySize(70,70);
  if(this.ghost&&this.dragStart?.i===i)img.setAlpha(.2);
  this.layer.add(img);
  const badge=this.add.graphics();
  if(it.generator){
   badge.fillStyle(0x398d5b).fillCircle(x+53,y+49,10);
   badge.fillStyle(0x67c66b).fillCircle(x+53,y+47,9);
   badge.lineStyle(1.7,0xf5ffd9).strokeCircle(x+53,y+47,9);
   this.layer.add(badge);
   if(coach){const halo=this.add.graphics();halo.lineStyle(5,0xffc93c,1).strokeRoundedRect(-31,-31,62,62,12);halo.lineStyle(2,0xffffff,.9).strokeRoundedRect(-27,-27,54,54,9);halo.setPosition(x+32,y+29);this.layer.add(halo);this.tweens.add({targets:halo,scale:{from:.96,to:1.06},alpha:{from:1,to:.35},duration:650,yoyo:true,repeat:-1});this.pulses.push(halo)}
   this.layer.add(this.add.text(x+53,y+46,['A','B','C'][M.CITIES[state.city].gens.indexOf(id)]||'ϟ',{fontFamily:'Arial',fontSize:'17px',fontStyle:'bold',color:'#ffffff',stroke:'#417b46',strokeThickness:1}).setOrigin(.5));
  }else{
   badge.fillStyle(it.level===6?0xe7a33b:0xaf598c).fillCircle(x+54,y+51,8);
   badge.fillStyle(it.level===6?0xffd36b:0xfff8ea).fillCircle(x+54,y+49,7);
   badge.lineStyle(1.2,it.level===6?0xfff4bf:0xe9a4c7).strokeCircle(x+54,y+49,7);
   this.layer.add(badge);
   this.layer.add(this.add.text(x+54,y+49,''+it.level,{fontFamily:'Arial',fontSize:'10px',fontStyle:'bold',color:it.level===6?'#884a12':'#9d4c77'}).setOrigin(.5));
  }
  if(matches){
   const ring=this.add.graphics();ring.lineStyle(2,0xffd865).strokeRoundedRect(x+2,y+2,60,56,10);this.layer.add(ring);
  }
  if(focused&&i===kbd)this.layer.add(this.cursor);
  if(i===flash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   img.setScale(img.scaleX*.64,img.scaleY*.64);
   this.tweens.add({targets:img,scaleX:70/160,scaleY:70/160,duration:280,ease:'Back.Out'});
   if(kind==='merge'){
    const glow=this.add.circle(x+32,y+29,25,0xffeb9c,.7).setDepth(10);
    this.tweens.add({targets:glow,scale:1.55,alpha:0,duration:350,onComplete:()=>glow.destroy()});
    for(let k=0;k<10;k++){const a=k*Math.PI/5;const spark=this.add.star(x+32,y+29,4,2,5,k%2?0xffd760:0xff90cf).setDepth(20);this.tweens.add({targets:spark,x:spark.x+47*Math.cos(a),y:spark.y+47*Math.sin(a),alpha:0,scale:.2,angle:110,duration:420,onComplete:()=>spark.destroy()})}
    const label=this.add.text(x+32,y+10,'SWEET!',{fontFamily:'Arial',fontSize:'13px',fontStyle:'bold',color:'#fff8cb',stroke:'#a34676',strokeThickness:3}).setOrigin(.5).setDepth(25);
    this.tweens.add({targets:label,y:y-12,alpha:0,duration:650,onComplete:()=>label.destroy()});
   }else if(kind==='generate'){
    const ring=this.add.circle(x+32,y+30,17,0xf8ffdc,.45).setDepth(10);this.tweens.add({targets:ring,scale:1.7,alpha:0,duration:260,onComplete:()=>ring.destroy()});
   }
  }
 }
}
}

new Phaser.Game({type:Phaser.AUTO,parent:'board',width:418,height:486,backgroundColor:'#c483a1',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:Table,render:{antialias:true},input:{activePointers:1}});
function show(title,html){$('modalContent').innerHTML='<h2 class="modal-title">'+title+'</h2>'+html;if(!modal.open)modal.showModal()}
function recipeDetail(id){let it=M.ITEMS[id],base=id-it.level+1;show(it.name,'<div class="detail-treat"><img src="'+images[id]+'" alt="'+it.name+'"><div><b>'+it.chain+' · Level '+it.level+'</b><p class="modal-copy">Merge two identical items from the previous tier to make this treat.</p><p class="modal-copy">On your table: '+M.amount(state,id)+'</p></div></div><div class="recipe-list">'+Array.from({length:6},(_,n)=>'<div class="recipe-card '+(n+1===it.level?'target-recipe':'')+'"><img src="'+images[base+n]+'" alt=""><div>'+M.ITEMS[base+n].name+'</div><span>Lv. '+(n+1)+'</span></div>').join('')+'</div><button id="backTable" class="modal-btn">Back to pastry table</button>');$('backTable').onclick=()=>modal.close()}
function recipes(city=state.city){let c=M.CITIES[city],discovered=state.city===city?state.discovered:state.chapters[city]?.discovered||[];show('Recipe collection','<label class="picker-label">Destination<select id="recipeCity">'+M.ROUTE.map(k=>'<option value="'+k+'" '+(k===city?'selected':'')+'>'+M.CITIES[k].flag+' '+M.CITIES[k].name+'</option>').join('')+'</select></label><p class="modal-copy">'+M.recipesFound(state,city)+' / 18 discoveries · 360 items worldwide</p>'+c.chainIds.map(({name,base})=>'<section class="recipe-group"><h3>'+name+'</h3><div class="recipe-list">'+Array.from({length:6},(_,n)=>{let id=base+n,it=M.ITEMS[id];return '<div class="recipe-card '+(discovered.includes(id)?'':'locked')+'"><img src="'+images[id]+'" alt=""><div>'+it.name+'</div><span>Lv. '+it.level+(discovered.includes(id)?' ✓':'')+'</span></div>'}).join('')+'</div></section>').join(''));$('recipeCity').onchange=e=>recipes(e.target.value)}
function passport(){let earned=M.ROUTE.filter(k=>M.complete(state,k)).length;show('Your sweet passport','<div class="world-summary"><strong>'+earned+' / 20 stamps</strong><span>'+M.total(state)+' orders · '+state.merges+' merges</span></div>'+M.ROUTE.map(city=>{let c=M.CITIES[city];let done=M.complete(state,city);return '<div class="stamp-card'+(done?' earned':'')+'"><div class="mini-city" style="'+cityStyle(c)+'">'+(done?'<img class="stamp-mark" src="'+images.stamp+'" alt="Stamp earned">':'')+'</div><div><h3>'+c.flag+' '+c.name+'</h3><p>'+(done?'✓ Stamp earned!':Math.min(M.count(state,city),c.goal)+' / '+c.goal+' orders · '+M.recipesFound(state,city)+' / 18 items')+'</p><p class="fact'+(done?'':' locked')+'">'+(done?esc(M.FACTS[city]||''):'🔒 Earn this stamp to unlock a sweet fact.')+'</p></div></div>'}).join('')+'<button class="modal-btn" id="passportShare">Share my passport</button><button class="modal-btn secondary" id="passportMap">Explore the map</button>');$('passportMap').onclick=map;$('passportShare').onclick=shareProgress}
async function shareProgress(){const earned=M.ROUTE.filter(k=>M.complete(state,k)).length,c=M.CITIES[state.city],url=location.href.split(/[?#]/)[0],text='🍰 I have '+earned+' / 20 passport stamps in Sweet Passport and I am baking in '+c.name+' '+c.flag+' ('+M.total(state)+' orders served). Can you beat me?';
 try{if(navigator.share){await navigator.share({title:'Sweet Passport',text,url});return}}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text+' '+url);toast('Copied! Paste it anywhere to share.')}catch{show('Share your progress','<p class="modal-copy">Copy this message and send it to a friend:</p><textarea class="share-text" readonly rows="4">'+esc(text+' '+url)+'</textarea>');modal.querySelector('.share-text').select()}}
function map(){let earned=M.ROUTE.filter(k=>M.complete(state,k)).length;show('World tour','<div class="world-summary"><strong>'+earned+' / 20 destinations mastered</strong><span>Europe · Africa · Asia · Americas</span></div><button class="modal-btn secondary" id="mapPassport">▣ View my passport</button><div class="map-grid">'+M.ROUTE.map(city=>{let c=M.CITIES[city],unlocked=M.available(state,city),current=state.city===city,prev=M.CITIES[M.ROUTE[c.index-1]];return '<button class="map-card '+(current?'current':unlocked?'':'locked')+'" data-city="'+city+'"><div class="map-illustration" style="'+cityStyle(c)+'"></div><div class="map-caption"><h3>'+c.flag+' '+c.name+'</h3><p>'+c.country+' · '+c.goal+' orders</p><span class="map-state">'+(current?'You are here':M.complete(state,city)?'✓ Mastered':unlocked?'Travel now':'🔒 '+prev.name+' stamp')+'</span></div></button>'}).join('')+'</div><p class="modal-copy" id="mapHint">Your wallet travels with you. Each city has its own saved table & café.</p>');$('mapPassport').onclick=passport;modal.querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>{let r=M.travel(state,b.dataset.city);if(!r.ok){toast(r.msg);return}selected=-1;modal.close();refresh(r);$('board').scrollIntoView({block:'nearest',behavior:'smooth'})})}
$('recipes').onclick=()=>recipes();$('map').onclick=map;$('mapHero').onclick=map;$('travelButton').onclick=map;
function markSection(id){
 for(const key of ['tableNav','ordersNav']){const el=$(key),active=key===id;el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')}
}
function jumpSection(id,nav){
 const target=$(id);markSection(nav);target.focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
}
$('tableNav').onclick=()=>jumpSection('tableSection','tableNav');
$('ordersNav').onclick=()=>jumpSection('orderSection','ordersNav');
let scrollPending=false;window.addEventListener('scroll',()=>{if(scrollPending)return;scrollPending=true;requestAnimationFrame(()=>{scrollPending=false;const rect=$('orderSection').getBoundingClientRect();const bottom=$('tableSection').getBoundingClientRect().bottom;const navTop=document.querySelector('.bottom').getBoundingClientRect().top;markSection(rect.top<navTop*.55&&bottom<navTop*.55?'ordersNav':'tableNav')})},{passive:true});
$('help').onclick=()=>{show('How to play','<p class="modal-copy">1. Tap a green generator to get ingredients. Each tap uses 1 energy.</p><p class="modal-copy">2. Drag identical treats together to upgrade them, or tap one and then the other.</p><p class="modal-copy">3. Complete customer orders, earn coins and gems, and collect a chest every 3 orders.</p><p class="modal-copy">4. Complete the city order goal and discover all 18 items to unlock the next destination. Every city has its own local save.</p><p class="modal-copy">5. Claim a daily gift every day to build a streak, and refill energy with coins or gems.</p><p class="modal-copy">⚡ Orders with a timer pay +50% coins if you deliver them in time. Generators sometimes give a lucky level-2 treat.</p><p class="modal-copy">⌨ Keyboard: focus the table, use the arrow keys to move, Enter or Space to tap or place, Esc to cancel.</p><button class="modal-btn" id="replayIntro">Show the intro again</button>');$('replayIntro').onclick=welcome};
function openEnergy(){let next=Math.max(0,Math.ceil((M.REGEN-(Date.now()-state.lastEnergy))/1000));show('Energy shop','<p class="modal-copy">Energy: '+state.energy+' / '+M.MAX+'. Recover 1 energy per minute, including while away.</p><p class="modal-copy">'+(state.energy>=M.MAX?'Fully charged!':'Next point in about '+next+' seconds.')+'</p><button class="modal-btn" id="refill" '+(state.energy===M.MAX||state.gems<5?'disabled':'')+'>Refill up to 50 · 5 gems</button><button class="modal-btn secondary" id="coinRefill" '+(state.energy===M.MAX||state.coins<120?'disabled':'')+'>Refill up to 25 · 120 coins</button><button class="modal-btn premium-action" id="express">'+(state.premium.demo?'Energy Express · '+state.premium.energyPacks+' demo refills':'Energy Express · Premium')+'</button>');$('express').onclick=()=>{if(!state.premium.demo){shop();return}let r=M.expressEnergy(state);if(r.ok)modal.close();refresh(r)};$('refill').onclick=()=>{modal.close();refresh(M.refill(state))};$('coinRefill').onclick=()=>{modal.close();refresh(M.refill(state,Date.now(),'coins'))}}
function shop(){
 const demo=state.premium.demo;
 show('Sweet shop','<div class="shop-balance">⚡ '+state.energy+' energy &nbsp; ✦ '+state.coins+' coins &nbsp; ◆ '+state.gems+' gems</div><div class="demo-notice"><b>'+(demo?'Premium demo active':'Premium preview')+'</b><p>No real-money payments are enabled. Demo benefits are local test data, not purchases.</p></div><h3 class="city-recipe">Spend in-game currency</h3><button class="modal-btn" id="shopEnergy">Energy refills · coins or gems</button><h3 class="city-recipe">Premium exclusives</h3><div class="premium-offers">'+M.PREMIUM_PRODUCTS.map(p=>'<article class="premium-offer"><div class="premium-product-icon">'+p.icon+'</div><div><h3>'+p.name+'</h3><p>'+p.description+'</p><b>'+p.price+' · Suggested price</b></div></article>').join('')+'</div><button id="tryDemo" class="modal-btn premium-action" '+(demo?'disabled':'')+'>'+(demo?'Demo activated':'Try premium features · Free demo')+'</button><button id="openSignature" class="modal-btn secondary">View Signature Chef Book</button><h3 class="city-recipe">Gem bundles</h3><div class="pack-grid">'+[[80,'€1.99'],[220,'€4.99'],[500,'€9.99'],[1100,'€19.99']].map(([n,price])=>'<div class="gem-pack"><div class="gem-art">◆</div><b>'+n+' gems</b><button class="modal-btn secondary" disabled>'+price+' · Preview</button></div>').join('')+'</div>');
 $('shopEnergy').onclick=openEnergy;$('tryDemo').onclick=()=>{refresh(M.enablePremiumDemo(state));shop()};$('openSignature').onclick=signatureUI;
}
function signatureUI(){
 let demo=state.premium.demo;
 show('Signature Chef Book','<div class="demo-notice"><b>'+(demo?'Demo access':'Premium collection')+'</b><p>Three exclusive commissions in each destination. These bonus orders are not required to travel.</p></div>'+M.signatureOrders(state).map((o,i)=>'<article class="signature-card"><h3>'+o.name+'</h3><div class="signature-needs">'+o.needs.map(([id,n])=>'<div class="need '+(M.amount(state,id)>=n?'ready':'')+'"><img src="'+images[id]+'" alt="'+M.ITEMS[id].name+'"><span>'+Math.min(n,M.amount(state,id))+'/'+n+'</span></div>').join('')+'</div><p>✦ '+o.coins+' coins · ◆ '+o.gems+' gems</p><button class="modal-btn" data-signature="'+i+'" '+(!M.canSignature(state,i)?'disabled':'')+'>'+(state.signatureDone.includes(i)?'Completed':demo?'Deliver commission':'Premium locked')+'</button></article>').join('')+(!demo?'<button class="modal-btn premium-action" id="signatureShop">View premium shop</button>':''));
 modal.querySelectorAll('[data-signature]').forEach(b=>b.onclick=()=>{refresh(M.deliverSignature(state,+b.dataset.signature));signatureUI()});if(!demo)$('signatureShop').onclick=shop;
}
function pantryUI(){
 show('Saved pantry','<p class="modal-copy">Ingredients preserved when the table was resized. Restore them to any empty cell, free of charge.</p><div class="pantry-list">'+state.pantry.map((id,i)=>'<button class="pantry-item" data-pantry="'+i+'"><img src="'+images[id]+'" alt=""><span>'+M.ITEMS[id].name+'</span><b>Restore</b></button>').join('')+'</div>');
 modal.querySelectorAll('[data-pantry]').forEach(b=>b.onclick=()=>{let r=M.restorePantry(state,+b.dataset.pantry);refresh(r);if(!state.pantry.length)modal.close();else pantryUI()});
}
$('whisk').onclick=()=>{if(!state.premium.demo){shop();return}if(selected<0){toast('Tap a treat first, then use Magic Whisk.');return}show('Magic Whisk','<p class="modal-copy">Upgrade the selected treat by one level without merging. '+state.premium.boosts+' demo uses remaining.</p><button class="modal-btn premium-action" id="useWhisk">Use 1 demo whisk</button>');$('useWhisk').onclick=()=>{let r=M.magicWhisk(state,selected);if(r.ok)modal.close();refresh(r)}};
$('chefBook').onclick=signatureUI;$('pantry').onclick=pantryUI;
$('energy').onclick=openEnergy;$('coins').onclick=shop;$('gems').onclick=shop;$('shop').onclick=shop;$('shopNav').onclick=shop;
function missionsUI(){let m=M.missionState(state);show('Daily missions','<p class="modal-copy">A new set every day. Earn bonuses through ordinary play.</p>'+M.MISSIONS.map((t,i)=>'<div class="mission-card"><b>'+t.label+'</b><div class="progress"><div style="width:'+Math.min(100,m[t.key]/t.goal*100)+'%"></div></div><p>'+Math.min(m[t.key],t.goal)+' / '+t.goal+' · ✦ '+t.coins+' · ◆ '+t.gems+'</p><button class="modal-btn" data-mission="'+i+'" '+(m.claimed.includes(i)||m[t.key]<t.goal?'disabled':'')+'>'+(m.claimed.includes(i)?'Claimed':'Claim reward')+'</button></div>').join(''));modal.querySelectorAll('[data-mission]').forEach(b=>b.onclick=()=>{refresh(M.claimMission(state,+b.dataset.mission));missionsUI()})}
$('missions').onclick=missionsUI;
function cafeUI(){let c=M.CITIES[state.city],n=state.decor||0,cost=[250,650,1200][n];show(c.name+' café','<div class="cafe-scene" data-decor="'+n+'" style="'+cityStyle(c)+'"><span>'+['','✦','✦ 🌷','✦ 🌷 👑'][n]+'</span></div><h3>'+['Cozy starter café','Golden counter','Flower garden','Signature café'][n]+'</h3><p class="modal-copy">Decorate each café with coins you earn by delivering orders. Decorations also appear on your city banner.</p><button class="modal-btn" id="decorate" '+(!cost||state.coins<cost?'disabled':'')+'>'+(cost?'Upgrade · '+cost+' coins':'Fully decorated')+'</button>');$('decorate').onclick=()=>{refresh(M.decorate(state));cafeUI()}}
$('cafe').onclick=cafeUI;
$('daily').onclick=()=>{const claimed=state.daily===M.day(),step=M.streakStep(state);show('Daily gift','<div class="stamp-reward"><img src="'+images.gift+'" alt=""></div><p class="modal-copy">Come back every day to grow your streak. Rewards get bigger each day, with gems on day 4 and day 7. Each gift also gives up to 30 energy.</p><ol class="streak" aria-label="7-day streak">'+Array.from({length:7},(_,n)=>{const d=n+1,r=M.dailyReward(d),cls=d<step||(claimed&&d===step)?'done':d===step?'today':'';return '<li class="'+cls+'"'+(d===step?' aria-current="step"':'')+'><b>Day '+d+'</b><span>✦ '+r.coins+'</span>'+(r.gems?'<span>◆ '+r.gems+'</span>':'')+'</li>'}).join('')+'</ol><button class="modal-btn" id="claimDaily" '+(state.daily===M.day()?'disabled':'')+'>'+(state.daily===M.day()?'Already claimed':'Claim gift')+'</button>');$('claimDaily').onclick=()=>{modal.close();refresh(M.daily(state))}};
$('chest').onclick=()=>{show('Order chest','<div class="stamp-reward"><img src="'+images.chest+'" alt=""></div><p class="modal-copy">Every three deliveries unlock a chest with 75 coins, 3 gems and up to 15 energy.</p><button class="modal-btn" id="openChest" '+(!M.chests(state)?'disabled':'')+'>'+(M.chests(state)?'Open chest ('+M.chests(state)+')':'Deliver '+(3-M.total(state)%3)+' more orders')+'</button>');$('openChest').onclick=()=>{modal.close();refresh(M.chest(state))}};
$('sound').onclick=()=>{state.sound=!state.sound;refresh();if(state.sound)sound('generate')};
$('sell').onclick=()=>{let i=selected;if(i>=0&&state.board[i]&&!M.ITEMS[state.board[i]].generator){let r=M.sell(state,i);selected=-1;refresh(r)}};
$('settings').onclick=()=>{show('Settings','<p class="modal-copy">'+(saveOK?'Your progress is automatically saved on this browser.':'Local storage is unavailable; progress may not survive a reload.')+'</p><button class="modal-btn secondary" id="toggleSound">Sound: '+(state.sound?'On':'Off')+'</button><button class="modal-btn secondary" id="toggleHaptics">Vibration: '+(state.haptics?'On':'Off')+'</button><button class="modal-btn secondary" id="settingsShare">Share my progress</button><button class="modal-btn secondary" id="reset">Reset progress</button><p class="modal-copy">Sweet Passport v3.4 · World Tour</p>');$('toggleSound').onclick=()=>{state.sound=!state.sound;refresh();$('toggleSound').textContent='Sound: '+(state.sound?'On':'Off')};$('toggleHaptics').onclick=()=>{state.haptics=!state.haptics;save();buzz(20);$('toggleHaptics').textContent='Vibration: '+(state.haptics?'On':'Off')};$('settingsShare').onclick=shareProgress;$('reset').onclick=()=>{show('Start over?','<p class="modal-copy">This permanently clears your local game progress, coins, gems and stamps. Your original v1 save is not removed.</p><button class="modal-btn" id="confirmReset">Yes, reset my game</button><button class="modal-btn secondary" id="cancelReset">Cancel</button>');$('confirmReset').onclick=()=>{state=M.fresh();selected=-1;kbd=-1;lastWallet=null;modal.close();refresh({msg:'Welcome back to Paris!'});welcome()};$('cancelReset').onclick=()=>modal.close()}};
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
function welcome(){const c=M.CITIES[state.city];state.tutorial=true;save();show('Welcome to Sweet Passport!','<p class="modal-copy">Bake your way around the world in three simple steps:</p><div class="onboard">'+[[c.gens[0],'Tap a green generator','Each tap bakes a fresh ingredient and uses 1 ⚡ energy. Energy refills by itself.'],[c.bases[0]+1,'Merge matching treats','Drag two identical treats together, or tap one and then the other, to bake the next level.'],['passport','Serve customers, earn stamps','Deliver orders and discover all 18 recipes to stamp your passport and fly to the next city.']].map(([id,t,d],i)=>'<div class="onboard-step"><span class="onboard-num">'+(i+1)+'</span><img src="'+images[id]+'" alt=""><div><b>'+t+'</b><p>'+d+'</p></div></div>').join('')+'</div><button class="modal-btn" id="startBaking">Start baking</button>');$('startBaking').onclick=()=>modal.close()}
function announce(i){const id=state.board[i],it=M.ITEMS[id];$('boardStatus').textContent='Row '+(Math.floor(i/M.COLS)+1)+', column '+(i%M.COLS+1)+': '+(it?it.name+(it.generator?', generator':', level '+it.level):'empty')+(selected>=0&&selected!==i&&state.board[selected]?'. Holding '+M.ITEMS[state.board[selected]].name:'')}
$('board').addEventListener('keydown',e=>{const k=e.key,moves={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(kbd<0)kbd=selected>=0?selected:0;
 if(moves[k]){e.preventDefault();const [dx,dy]=moves[k],x=Math.min(M.COLS-1,Math.max(0,kbd%M.COLS+dx)),y=Math.min(M.ROWS-1,Math.max(0,Math.floor(kbd/M.COLS)+dy));kbd=y*M.COLS+x;scene?.drawBoard();announce(kbd)}
 else if(k==='Enter'||k===' '){e.preventDefault();choose(kbd);announce(kbd)}
 else if(k==='Escape'&&selected>=0){e.preventDefault();choose(-1);$('boardStatus').textContent='Selection cleared'}});
$('board').addEventListener('focus',()=>{if(kbd<0)kbd=selected>=0?selected:0;scene?.drawBoard();announce(kbd)});$('board').addEventListener('blur',()=>scene?.drawBoard());$('board').addEventListener('contextmenu',e=>e.preventDefault());
setInterval(()=>{if(M.regen(state)){save();version()}rushTick()},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){M.regen(state);refresh()}else save()});window.addEventListener('pagehide',save);refresh();if(!state.tutorial)welcome();
})();
