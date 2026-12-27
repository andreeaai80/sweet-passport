(async function(){
const M=SweetModel,$=id=>document.getElementById(id);let state,saveOK=true,selected=-1,scene,toastTimer,modal=$('modal'),lastDrag=null;
try{let raw=localStorage.getItem(M.KEY),s=raw&&JSON.parse(raw);if(M.valid(s))state=s;else{let old=localStorage.getItem(M.OLD_KEY);state=old?M.migrate(JSON.parse(old)):M.fresh()}}catch(e){state=M.fresh();saveOK=false}
M.regen(state);
let art,faces;try{({art,faces}=await loadSweetArt())}catch(e){$('board').innerHTML='<p class="loading">Game art could not load. Check the assets folder, then reload.</p>';console.error(e);return}
const images={};for(const [id,c] of Object.entries(art))images[id]=c.toDataURL();$('board').innerHTML='';
for(let [el,id] of [['giftIcon','gift'],['chestIcon','chest'],['travelIcon','passport'],['boardArt',13]])$(el).innerHTML='<img src="'+images[id]+'" alt="">';
function save(){try{localStorage.setItem(M.KEY,JSON.stringify(state));saveOK=true}catch(e){saveOK=false}}
function toast(msg){if(!msg)return;$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2700)}
let audioCtx, rewardAudio=new Audio('assets/reward.wav');rewardAudio.volume=.5;rewardAudio.preload='auto';
function sound(kind){if(!state.sound)return;try{if(kind==='reward'||kind==='deliver'){rewardAudio.currentTime=0;rewardAudio.play().catch(()=>{});return}if(!['generate','merge','move','sell'].includes(kind))return;let A=window.AudioContext||window.webkitAudioContext;if(!A)return;audioCtx=audioCtx||new A();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});let t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';let f=kind==='merge'?560:kind==='generate'?440:300;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(kind==='merge'?1.9:.7),t+.12);g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+.17)}catch{}}
function confetti(){let el=$('confetti');el.innerHTML='';if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<24;i++){let p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.background=['#f18ab4','#ffcb63','#72c7a6','#a58ae3'][i%4];p.style.setProperty('--drift',(Math.random()*160-80)+'px');p.style.animationDelay=Math.random()*.25+'s';el.append(p)}setTimeout(()=>el.innerHTML='',1900)}
function version(){let c=M.CITIES[state.city],total=M.total(state),level=1+Math.floor(total/3);$('eVal').textContent=state.energy;$('cVal').textContent=state.coins;$('dVal').textContent=state.gems;$('chapter').classList.toggle('rome',state.city==='rome');$('chapterTag').textContent=(state.city==='paris'?'🇫🇷 France · Chapter 1':'🇮🇹 Italy · Chapter 2');$('cityTitle').textContent=c.title;$('citySubtitle').textContent=c.subtitle;$('levelNumber').textContent=level;$('levelLabel').textContent=['Apprentice','Baker','Pâtissier','Pastry master','World chef'][Math.min(level-1,4)];$('xpLabel').textContent=(total%3)+' / 3';$('xpBar').style.width=(total%3)/3*100+'%';$('travelBar').style.width=Math.min(state.completed/10,1)*100+'%';$('travelText').textContent=state.completed>=10?c.name+' stamp earned!':state.completed+' / 10 orders';$('orderCount').textContent=state.orders.filter((_,i)=>M.canDeliver(state,i)).length+' / 3 ready';$('travelTitle').textContent=state.city==='paris'?(M.available(state,'rome')?'Rome is unlocked!':'Rome awaits!'):'Your Roman adventure';$('travelDescription').textContent=state.completed>=10?'Your passport is stamped. Keep exploring!':'Complete 10 orders for your '+c.name+' stamp.';$('chestStatus').textContent=M.chests(state)?M.chests(state)+' ready to open':(total%3)+' / 3 orders';$('dailyStatus').textContent=state.daily===M.day()?'Claimed today':'Ready to claim';$('sound').textContent=state.sound?'🔊':'🔇';$('sound').setAttribute('aria-pressed',String(state.sound))}
const parisFaces=[0,1,2,3,4,5,6,7,1,4,3,2],romeFaces=[8,9,10,11,12,13,14,15,10,9,8,13];
function orderUI(){const el=$('orders'),scroll=el.scrollLeft;el.innerHTML=state.orders.map((idx,slot)=>{let o=M.catalog(state)[idx],face=faces[(state.city==='paris'?parisFaces:romeFaces)[idx]];return '<article class="order"><div class="order-head"><div class="avatar"><img src="'+face+'" alt=""></div><div><div class="order-name">'+o.name+'</div><p class="order-quote">'+o.quote+'</p></div></div><div class="order-body"><div class="order-items">'+o.needs.map(([id,n])=>{let count=Math.min(M.amount(state,id),n);return '<div class="need '+(count===n?'ready':'')+'" title="'+M.ITEMS[id].name+'"><img src="'+images[id]+'" alt="'+M.ITEMS[id].name+'"><span>'+count+'/'+n+'</span></div>'}).join('')+'</div><div><button class="deliver" data-slot="'+slot+'" '+(M.canDeliver(state,slot)?'':'disabled')+'>Deliver</button><span class="reward">✦ '+o.coins+' &nbsp; ◆ '+o.gems+'</span></div></div></article>'}).join('');el.scrollLeft=scroll;el.querySelectorAll('.deliver').forEach(b=>b.onclick=()=>{let r=M.deliver(state,+b.dataset.slot);selected=-1;refresh(r);if(r.stamp){confetti();setTimeout(()=>{show(state.city==='paris'?'Paris stamp earned!':'Rome stamp earned!','<div class="stamp-reward"><img src="'+images[state.city==='paris'?'passport':'stamp']+'" alt=""></div><p class="modal-copy">You delivered 10 orders in '+M.CITIES[state.city].name+'! '+(state.city==='paris'?'Rome is now unlocked.':'Both destinations are yours to explore.')+'</p><button class="modal-btn" id="stampContinue">'+(state.city==='paris'?'Explore Rome':'Open passport')+'</button>');$('stampContinue').onclick=state.city==='paris'?map:passport},250)}})}
function info(){let id=state.board[selected],it=M.ITEMS[id];$('itemThumb').innerHTML=it?'<img src="'+images[id]+'" alt="">':'✦';$('selectedName').textContent=it?it.name:'Make something sweet';$('selectedInfo').textContent=it?(it.generator?'Tap to make an ingredient · 1 energy':it.chain+' · '+(it.level===6?'Maximum level':'Level '+it.level+' · Merge two matching treats')):'Drag two identical items together, or tap to select.';$('sell').hidden=!it||!!it.generator;$('sell').textContent=it&&!it.generator?'Sell · '+it.level*2:'Sell'}
function refresh(r){if(r?.msg)toast(r.msg);if(r?.ok){sound(r.kind);if(r.kind==='reward'||r.kind==='deliver')confetti()}save();version();orderUI();info();if(scene)scene.drawBoard(r?.index??-1,r?.kind)}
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
function tableBackground(rome){
 const c=document.createElement('canvas');c.width=486;c.height=622;const g=c.getContext('2d');
 let grad=g.createLinearGradient(0,0,486,622);for(let [f,col] of [[0,rome?'#277660':'#aa3e73'],[.47,rome?'#3c9f83':'#db6aa0'],[1,rome?'#1e6b56':'#8c3167']])grad.addColorStop(f,col);
 g.beginPath();g.roundRect(0,0,486,622,18);g.fillStyle=grad;g.fill();g.lineWidth=2;g.strokeStyle='#ffedb9';g.stroke();
 return c;
}
class Table extends Phaser.Scene{
constructor(){super('Table')}
create(){scene=this;Object.entries(art).forEach(([id,c])=>this.textures.addCanvas('item'+id,c));for(const k of ['parisA','parisB','romeA','romeB','generator','selected','match'])this.textures.addCanvas('tile-'+k,tileTexture(k,k));this.textures.addCanvas('table-paris',tableBackground(false));this.textures.addCanvas('table-rome',tableBackground(true));this.layer=this.add.container();this.ghost=null;this.dragStart=null;this.drawBoard();this.input.on('pointerdown',p=>{const i=this.cell(p.x,p.y);if(i<0)return;this.dragStart={i,x:p.x,y:p.y};});this.input.on('pointermove',p=>{if(!this.dragStart||!p.isDown)return;let a=this.dragStart,id=state.board[a.i];if(!id)return;if(!this.ghost&&Math.hypot(p.x-a.x,p.y-a.y)>8){this.ghost=this.add.image(p.x,p.y,'item'+id).setDisplaySize(78,78).setDepth(30).setAlpha(.96);this.drawBoard();}if(this.ghost)this.ghost.setPosition(p.x,p.y)});this.input.on('pointerup',p=>{let a=this.dragStart;if(!a)return;let wasDrag=!!this.ghost;this.clearDrag();let i=this.cell(p.x,p.y);if(wasDrag)drag(a.i,i);else if(i===a.i)choose(i);else this.drawBoard()});this.input.on('gameout',()=>{if(this.dragStart){this.clearDrag();this.drawBoard()}});}
cell(x,y){let col=Math.floor((x-5)/68),row=Math.floor((y-5)/68);return col>=0&&col<7&&row>=0&&row<9?row*7+col:-1}
clearDrag(){if(this.ghost)this.ghost.destroy();this.ghost=null;this.dragStart=null}
drawBoard(flash=-1,kind){
 this.layer.removeAll(true);
 const rome=state.city==='rome',theme=rome?'rome':'paris';
 $('board').classList.toggle('rome-board',rome);
 this.layer.add(this.add.image(243,311,'table-'+theme));
 const source=this.ghost?this.dragStart?.i:selected,sourceId=state.board[source];
 for(let i=0;i<63;i++){
  const x=6+(i%7)*68,y=6+Math.floor(i/7)*68,id=state.board[i],it=M.ITEMS[id];
  const matches=sourceId&&id===sourceId&&i!==source&&!it?.generator&&it.level<6;
  const tile= it?.generator?'generator':i===selected?'selected':matches?'match':theme+((i+Math.floor(i/7))%2?'B':'A');
  this.layer.add(this.add.image(x+32,y+32,'tile-'+tile).setDisplaySize(64,64));
  if(!id)continue;
  const img=this.add.image(x+32,y+29,'item'+id).setDisplaySize(67,67);
  if(this.ghost&&this.dragStart?.i===i)img.setAlpha(.2);
  this.layer.add(img);
  const badge=this.add.graphics();
  if(it.generator){
   badge.fillStyle(0x398d5b).fillCircle(x+53,y+49,10);
   badge.fillStyle(0x67c66b).fillCircle(x+53,y+47,9);
   badge.lineStyle(1.7,0xf5ffd9).strokeCircle(x+53,y+47,9);
   this.layer.add(badge);
   this.layer.add(this.add.text(x+53,y+46,'ϟ',{fontFamily:'Arial',fontSize:'17px',fontStyle:'bold',color:'#ffffff',stroke:'#417b46',strokeThickness:1}).setOrigin(.5));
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
  if(i===flash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   img.setScale(img.scaleX*.64,img.scaleY*.64);
   this.tweens.add({targets:img,scaleX:67/160,scaleY:67/160,duration:280,ease:'Back.Out'});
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

new Phaser.Game({type:Phaser.AUTO,parent:'board',width:486,height:622,backgroundColor:'#c483a1',scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:Table,render:{antialias:true},input:{activePointers:1}});
function show(title,html){$('modalContent').innerHTML='<h2 class="modal-title">'+title+'</h2>'+html;if(!modal.open)modal.showModal()}
function recipes(){let groups=Object.entries(M.CITIES).map(([city,c])=>{let discovered=state.city===city?state.discovered:state.chapters[city]?.discovered||[];return '<h3 class="city-recipe">'+c.name+'</h3>'+c.chains.map(chain=>'<section class="recipe-group"><h3>'+chain+'</h3><div class="recipe-list">'+Object.entries(M.ITEMS).filter(([id,it])=>it.chain===chain&&!it.generator).map(([id,it])=>'<div class="recipe-card '+(discovered.includes(+id)?'':'locked')+'"><img src="'+images[id]+'" alt=""><div>'+it.name+'</div><span>Lv. '+it.level+(discovered.includes(+id)?' ✓':'')+'</span></div>').join('')+'</div></section>').join('')}).join('');show('Recipe collection',groups+'<p class="modal-copy">Discover all 24 treats by merging matching items.</p>')}
function passport(){show('Your sweet passport',Object.entries(M.CITIES).map(([city,c])=>'<div class="stamp-card"><img src="'+images[city==='paris'?'passport':'stamp']+'" alt=""><div><h3>'+c.name+'</h3><p>'+ (M.count(state,city)>=10?'✓ Stamp earned!':Math.min(M.count(state,city),10)+' / 10 orders')+'</p><p>'+c.country+'</p></div></div>').join('')+'<p class="modal-copy">Total orders: '+M.total(state)+' · Merges: '+state.merges+'</p><button class="modal-btn" id="passportMap">Explore the map</button>');$('passportMap').onclick=map}
function map(){show('Travel map','<div class="route">🇫🇷 Paris <span></span> ✈ <span></span> Rome 🇮🇹</div><div class="map-grid">'+Object.entries(M.CITIES).map(([city,c])=>{let unlocked=M.available(state,city),current=state.city===city;return '<button class="map-card '+city+' '+(current?'current':unlocked?'':'locked')+'" data-city="'+city+'"><div class="map-illustration"></div><div class="map-caption"><h3>'+c.name+'</h3><p>'+c.subtitle+'</p><span class="map-state">'+(current?'You are here':unlocked?'Travel now':'🔒 Earn Paris stamp')+'</span></div></button>'}).join('')+'</div><p class="modal-copy" id="mapHint">Each city has its own table, recipes and orders. Your wallet travels with you.</p>');modal.querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>{let r=M.travel(state,b.dataset.city);if(!r.ok){$('mapHint').textContent=r.msg;return}selected=-1;modal.close();refresh(r);$('board').scrollIntoView({block:'nearest',behavior:'smooth'})})}
$('recipes').onclick=recipes;$('passport').onclick=passport;$('map').onclick=map;$('mapHero').onclick=map;$('travelButton').onclick=map;$('tableNav').onclick=()=>$('board').scrollIntoView({behavior:'smooth',block:'center'});
$('help').onclick=()=>show('How to play','<p class="modal-copy">1. Tap a green generator to get ingredients. Each tap uses 1 energy.</p><p class="modal-copy">2. Drag identical treats together to upgrade them, or tap one and then the other.</p><p class="modal-copy">3. Complete customer orders, earn coins and gems, and collect a chest every 3 orders.</p><p class="modal-copy">4. Deliver 10 Paris orders to unlock Rome. Both tables are permanently saved.</p><p class="modal-copy">5. Claim a daily gift and refill energy with coins or gems.</p>');
function openEnergy(){let next=Math.max(0,Math.ceil((M.REGEN-(Date.now()-state.lastEnergy))/1000));show('Energy shop','<p class="modal-copy">Energy: '+state.energy+' / '+M.MAX+'. Recover 1 energy per minute, including while away.</p><p class="modal-copy">'+(state.energy>=M.MAX?'Fully charged!':'Next point in about '+next+' seconds.')+'</p><button class="modal-btn" id="refill" '+(state.energy===M.MAX||state.gems<5?'disabled':'')+'>Refill up to 50 · 5 gems</button><button class="modal-btn secondary" id="coinRefill" '+(state.energy===M.MAX||state.coins<120?'disabled':'')+'>Refill up to 25 · 120 coins</button>');$('refill').onclick=()=>{modal.close();refresh(M.refill(state))};$('coinRefill').onclick=()=>{modal.close();refresh(M.refill(state,Date.now(),'coins'))}}
$('energy').onclick=openEnergy;$('coins').onclick=openEnergy;$('gems').onclick=openEnergy;
$('daily').onclick=()=>{show('Daily gift','<div class="stamp-reward"><img src="'+images.gift+'" alt=""></div><p class="modal-copy">A little sweetness every day. Claim 60 coins and up to 30 energy.</p><button class="modal-btn" id="claimDaily" '+(state.daily===M.day()?'disabled':'')+'>'+(state.daily===M.day()?'Already claimed':'Claim gift')+'</button>');$('claimDaily').onclick=()=>{modal.close();refresh(M.daily(state))}};
$('chest').onclick=()=>{show('Order chest','<div class="stamp-reward"><img src="'+images.chest+'" alt=""></div><p class="modal-copy">Every three deliveries unlock a chest with 75 coins, 3 gems and up to 15 energy.</p><button class="modal-btn" id="openChest" '+(!M.chests(state)?'disabled':'')+'>'+(M.chests(state)?'Open chest ('+M.chests(state)+')':'Deliver '+(3-M.total(state)%3)+' more orders')+'</button>');$('openChest').onclick=()=>{modal.close();refresh(M.chest(state))}};
$('sound').onclick=()=>{state.sound=!state.sound;refresh();if(state.sound)sound('generate')};
$('sell').onclick=()=>{let i=selected;if(i>=0&&state.board[i]&&!M.ITEMS[state.board[i]].generator){let r=M.sell(state,i);selected=-1;refresh(r)}};
$('settings').onclick=()=>{show('Settings','<p class="modal-copy">'+(saveOK?'Your progress is automatically saved on this browser.':'Local storage is unavailable; progress may not survive a reload.')+'</p><button class="modal-btn secondary" id="toggleSound">Sound: '+(state.sound?'On':'Off')+'</button><button class="modal-btn secondary" id="reset">Reset progress</button><p class="modal-copy">Sweet Passport v2.1 · Paris and Rome</p>');$('toggleSound').onclick=()=>{state.sound=!state.sound;refresh();$('toggleSound').textContent='Sound: '+(state.sound?'On':'Off')};$('reset').onclick=()=>{show('Start over?','<p class="modal-copy">This permanently clears your v2 local game progress, coins, gems and stamps. Your original v1 save is not removed.</p><button class="modal-btn" id="confirmReset">Yes, reset my game</button><button class="modal-btn secondary" id="cancelReset">Cancel</button>');$('confirmReset').onclick=()=>{state=M.fresh();selected=-1;modal.close();refresh({msg:'Welcome back to Paris!'})};$('cancelReset').onclick=()=>modal.close()}};
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
setInterval(()=>{if(M.regen(state)){save();version()}},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){M.regen(state);refresh()}else save()});window.addEventListener('pagehide',save);refresh();
})();
