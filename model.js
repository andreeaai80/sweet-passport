(function(root){
const ITEMS={1:{name:'Butter',chain:'Bakery',level:1},2:{name:'Pastry dough',chain:'Bakery',level:2},3:{name:'Croissant',chain:'Bakery',level:3},4:{name:'Pain au chocolat',chain:'Bakery',level:4},5:{name:'Éclair',chain:'Bakery',level:5},6:{name:'Mille-feuille',chain:'Bakery',level:6},11:{name:'Almonds',chain:'Confectionery',level:1},12:{name:'Almond flour',chain:'Confectionery',level:2},13:{name:'Macaron',chain:'Confectionery',level:3},14:{name:'Macaron tower',chain:'Confectionery',level:4},15:{name:'Berry tart',chain:'Confectionery',level:5},16:{name:'Paris gateau',chain:'Confectionery',level:6},90:{name:'Bakery basket',chain:'Bakery',generator:1},91:{name:'Sweet pantry',chain:'Confectionery',generator:11}};
const ORDERS=[
{name:'Camille',face:'👩🏻',quote:'A little breakfast, please!',needs:[[3,1]],coins:35,gems:1},
{name:'Louis',face:'👨🏻',quote:'Something for my afternoon tea.',needs:[[13,1]],coins:35,gems:1},
{name:'Amélie',face:'👩🏼',quote:'Two treats for my friends.',needs:[[2,1],[12,1]],coins:27,gems:1},
{name:'Jules',face:'👨🏽',quote:'A chocolate delight, s’il vous plaît.',needs:[[4,1]],coins:65,gems:2},
{name:'Chloé',face:'👩🏽',quote:'Macarons for a celebration!',needs:[[13,2]],coins:70,gems:2},
{name:'Margot',face:'👩🏻',quote:'A sweet little pick-me-up.',needs:[[3,1],[13,1]],coins:75,gems:2},
{name:'Noah',face:'👨🏼',quote:'The finest éclair in Paris.',needs:[[5,1]],coins:125,gems:3},
{name:'Sofia',face:'👩🏼',quote:'A tower for the birthday table.',needs:[[14,1]],coins:65,gems:2},
{name:'Émile',face:'👨🏻',quote:'Fresh pastries for my café.',needs:[[3,2],[4,1]],coins:125,gems:3},
{name:'Inès',face:'👩🏽',quote:'Something beautiful with berries.',needs:[[15,1]],coins:125,gems:3},
{name:'Gabriel',face:'👨🏽',quote:'The signature pastry, please!',needs:[[6,1]],coins:250,gems:5},
{name:'Léa',face:'👩🏻',quote:'A showstopper for the party.',needs:[[16,1]],coins:250,gems:5}];
const romeItems={21:{name:'Fresh milk',chain:'Gelateria',level:1},22:{name:'Vanilla cream',chain:'Gelateria',level:2},23:{name:'Gelato cone',chain:'Gelateria',level:3},24:{name:'Pistachio gelato',chain:'Gelateria',level:4},25:{name:'Affogato',chain:'Gelateria',level:5},26:{name:'Gelato sundae',chain:'Gelateria',level:6},31:{name:'Ricotta',chain:'Dolceria',level:1},32:{name:'Sweet pastry shell',chain:'Dolceria',level:2},33:{name:'Cannoli',chain:'Dolceria',level:3},34:{name:'Maritozzo',chain:'Dolceria',level:4},35:{name:'Tiramisu',chain:'Dolceria',level:5},36:{name:'Festive torta',chain:'Dolceria',level:6},92:{name:'Gelato cart',chain:'Gelateria',generator:21},93:{name:'Italian pantry',chain:'Dolceria',generator:31}};
Object.assign(ITEMS,romeItems);
const ROME=[
{name:'Giulia',quote:'A scoop of happiness!',needs:[[23,1]],coins:35,gems:1},
{name:'Marco',quote:'My favorite cannoli, please.',needs:[[33,1]],coins:35,gems:1},
{name:'Sofia',quote:'Two little ingredients.',needs:[[22,1],[32,1]],coins:27,gems:1},
{name:'Luca',quote:'Pistachio is my weakness.',needs:[[24,1]],coins:65,gems:2},
{name:'Elena',quote:'Cannoli for my family.',needs:[[33,2]],coins:70,gems:2},
{name:'Matteo',quote:'A sweet Roman afternoon.',needs:[[23,1],[33,1]],coins:75,gems:2},
{name:'Bianca',quote:'An affogato after lunch.',needs:[[25,1]],coins:125,gems:3},
{name:'Dario',quote:'A fluffy maritozzo!',needs:[[34,1]],coins:65,gems:2},
{name:'Lucia',quote:'Treats for our picnic.',needs:[[23,2],[24,1]],coins:125,gems:3},
{name:'Paolo',quote:'Tiramisu for two.',needs:[[35,1]],coins:125,gems:3},
{name:'Alessia',quote:'A splendid sundae.',needs:[[26,1]],coins:250,gems:5},
{name:'Antonio',quote:'A beautiful birthday torta.',needs:[[36,1]],coins:250,gems:5}];
const CITIES={paris:{name:'Paris',country:'France',title:'Bonjour, Paris!',subtitle:'The art of French pastry',chains:['Bakery','Confectionery'],catalog:ORDERS,gens:[90,91],bases:[1,11]},rome:{name:'Rome',country:'Italy',title:'Ciao, Roma!',subtitle:'A taste of la dolce vita',chains:['Gelateria','Dolceria'],catalog:ROME,gens:[92,93],bases:[21,31]}};
const WORLD=typeof require==='function'?require('./world.js'):root.SweetWorld;
const ROUTE=WORLD.map(w=>w[0]), CUSTOMER_NAMES=['Alex','Mia','Leo','Nina','Sam','Ari','Emma','Kai','Lina','Theo','Ivy','Max'];
for(let i=0;i<WORLD.length;i++){
 const [key,name,country,flag,title,chains]=WORLD[i], existing=CITIES[key];
 const c=existing||{name,country,title,subtitle:'Discover the sweet side of '+name,chains:[],catalog:[],gens:[],bases:[]};
 c.index=i;c.flag=flag;c.goal=30+i*2;c.ids=[];c.chainIds=[];
 for(let j=0;j<3;j++){
  const [chain,family,labels,arts]=chains[j], names=labels.split('|'), base=existing&&j<2?c.bases[j]:1000+i*100+j*10, gen=existing&&j<2?c.gens[j]:base+9;
  if(!existing||j===2){c.chains.push(chain);c.bases.push(base);c.gens.push(gen)}
  for(let n=0;n<6;n++){const id=base+n;if(ITEMS[id])ITEMS[id].city=key;else ITEMS[id]={name:names[n],chain,level:n+1,city:key,art:arts?arts[n]:i>=2&&i<20&&(n===2||n===5)?'region'+Math.floor((i-2)/6)+'_'+(((i-2)%6)*6+j*2+(n===5?1:0)):'atlas'+(family*6+n)};c.ids.push(id)}
  if(!ITEMS[gen])ITEMS[gen]={name:chain+' station',chain,generator:base,art:existing?(key==='paris'?93:91):[90,91,92][j]};
  c.ids.push(gen);c.chainIds.push({name:chain,base,gen});
 }
 // Preserve the first twelve Paris/Rome orders and append a structured, varied progression.
 const patterns=[[0,2,1],[1,2,1],[2,2,1],[0,3,1],[1,3,1],[2,3,1],[0,2,2],[1,2,2],[2,2,2],[0,4,1],[1,4,1],[2,4,1],[0,5,1],[1,5,1],[2,5,1]];
 const makeOrder=(needs,n)=>{let cost=needs.reduce((sum,[id,q])=>sum+2**(ITEMS[id].level-1)*q,0);return {name:CUSTOMER_NAMES[(n+i*3)%CUSTOMER_NAMES.length],quote:['A little treat for today.','Something to share, please!','My favorite local specialty.','A sweet surprise for a friend.'][n%4],needs,coins:Math.round(10+cost*7),gems:Math.max(1,Math.ceil(cost/10))}};
 for(const [chain,tier,qty] of patterns)c.catalog.push(makeOrder([[c.bases[chain]+tier,qty]],c.catalog.length));
 while(c.catalog.length<c.goal+6){let n=c.catalog.length, a=n%3,b=(a+1)%3,l=2+n%3,m=2+(n+1)%2;c.catalog.push(makeOrder([[c.bases[a]+l,1],[c.bases[b]+m,1]],n))}
 CITIES[key]=c;
}
const COLS=6,ROWS=7,SIZE=COLS*ROWS;
const KEY='sweet-passport-save-v2', OLD_KEY='sweet-passport-save-v1', MAX=100, REGEN=60000, RUSH=180000, LUCKY=.08;
const FACTS=WORLD.facts||root.SweetFacts||{};
function chapter(city){let c=CITIES[city],a=c.bases[0],b=c.bases[1];let d=c.bases[2],board=Array(SIZE).fill(null);[[7,c.gens[0]],[10,c.gens[1]],[8,c.gens[2]],[13,a],[14,a],[16,b],[17,b],[19,a+1],[22,b+1],[25,a],[27,b],[15,d],[18,d],[20,d+1]].forEach(([i,id])=>board[i]=id);return {board,completed:0,orders:[0,1,2],nextOrder:3,discovered:[a,a+1,b,b+1,d,d+1,...c.gens],decor:0,pantry:[],signatureDone:[]}}
function fresh(now=Date.now()){return {...chapter('paris'),city:'paris',chapters:{},energy:100,coins:120,gems:12,lastEnergy:now,merges:0,claimedChests:0,daily:'',streak:0,tutorial:false,haptics:true,orderTimes:[now,now,now],sound:true,legacyRome:false,premium:{demo:false,boosts:0,energyPacks:0},missions:{date:'',merges:0,orders:0,claimed:[]}}}
function validChapter(s,city){let c=CITIES[city];return !!(s&&c&&Array.isArray(s.board)&&[SIZE,63].includes(s.board.length)&&(!s.pantry||(Array.isArray(s.pantry)&&s.pantry.every(x=>c.ids.includes(x)&&!ITEMS[x].generator)))&&s.board.every(x=>x===null||(ITEMS[x]&&c.ids.includes(x)))&&c.gens.slice(0,2).every(g=>s.board.filter(x=>x===g).length===1)&&s.board.filter(x=>x===c.gens[2]).length<=1&&Number.isInteger(s.completed)&&s.completed>=0&&Number.isInteger(s.nextOrder)&&s.nextOrder>=3&&Array.isArray(s.orders)&&s.orders.length===3&&s.orders.every(x=>Number.isInteger(x)&&c.catalog[x])&&Array.isArray(s.discovered))}
function valid(s){return !!(s&&validChapter(s,s.city)&&s.chapters&&Object.entries(s.chapters).every(([city,ch])=>city!==s.city&&validChapter(ch,city))&&['energy','coins','gems','lastEnergy','merges','claimedChests'].every(k=>Number.isFinite(s[k])&&s[k]>=0)&&s.energy<=MAX*3&&typeof s.sound==='boolean'&&typeof s.daily==='string')}
function migrate(old,now=Date.now()){let s=fresh(now);if(!validChapter(old,'paris'))return s;for(let key of ['board','completed','orders','nextOrder','discovered','energy','coins','gems','lastEnergy','pantry'])if(old[key]!==undefined)s[key]=old[key];return valid(s)?upgrade(s):fresh(now)}
function upgrade(s){
 if(s.legacyRome===undefined)s.legacyRome=s.city==='rome'||!!s.chapters.rome||count(s,'paris')>=10;
 for(const [key,ch] of [[s.city,s],...Object.entries(s.chapters)]){const c=CITIES[key];ch.pantry=Array.isArray(ch.pantry)?ch.pantry:[];ch.signatureDone=Array.isArray(ch.signatureDone)?ch.signatureDone.filter(i=>Number.isInteger(i)&&i>=0&&i<3):[];
  if(ch.board.length===63){
   const oldItems=ch.board.filter(x=>x!==null),generators=oldItems.filter(x=>ITEMS[x].generator),items=oldItems.filter(x=>!ITEMS[x].generator),all=[...generators,...items];
   ch.board=all.slice(0,SIZE);while(ch.board.length<SIZE)ch.board.push(null);
   ch.pantry.push(...all.slice(SIZE));
  }
  ch.decor=Number.isInteger(ch.decor)?Math.max(0,Math.min(ch.decor,3)):0;
  if(!ch.board.includes(c.gens[2])){let pos=ch.board.indexOf(null);if(pos!==-1){ch.board[pos]=c.gens[2];discover(ch,c.gens[2]);}}
 }
 if(!s.premium||typeof s.premium.demo!=='boolean')s.premium={demo:false,boosts:0,energyPacks:0};
 for(const field of ['boosts','energyPacks'])s.premium[field]=Number.isInteger(s.premium[field])?Math.max(0,Math.min(99,s.premium[field])):0;
 if(typeof s.tutorial!=='boolean')s.tutorial=s.merges>0||total(s)>0;
 if(typeof s.haptics!=='boolean')s.haptics=true;
 if(!Number.isInteger(s.streak)||s.streak<0)s.streak=s.daily?1:0;
 if(!Array.isArray(s.orderTimes)||s.orderTimes.length!==3||!s.orderTimes.every(Number.isFinite))s.orderTimes=[Date.now(),Date.now(),Date.now()];
 if(!Number.isInteger(s.lvlClaimed))s.lvlClaimed=level(s);
 if(!s.album||typeof s.album!=='object'||!s.album.cards)s.album={cards:{},stars:0,sets:[],done:false,starChests:0};
 for(const k of ['stars','starChests'])if(!Number.isInteger(s.album[k]))s.album[k]=0;if(!Array.isArray(s.album.sets))s.album.sets=[];
 if(!s.boosters||typeof s.boosters!=='object')s.boosters={star:1,twin:1};for(const k of ['star','twin'])if(!Number.isInteger(s.boosters[k])||s.boosters[k]<0)s.boosters[k]=0;
 if(!Number.isInteger(s.jar)||s.jar<0)s.jar=0;
 missionState(s);return s;
}
function ensureGenerator(s){let c=CITIES[s.city];if(!s.board.includes(c.gens[2])){let i=s.board.indexOf(null);if(i>=0){s.board[i]=c.gens[2];discover(s,c.gens[2]);}}}
function missionState(s,now=Date.now()){let date=day(now);if(!s.missions||s.missions.date!==date)s.missions={date,merges:0,orders:0,claimed:[]};return s.missions}
const MISSIONS=[{key:'merges',goal:20,coins:90,gems:2,label:'Merge 20 treats'},{key:'orders',goal:5,coins:120,gems:3,label:'Deliver 5 orders'}];
function claimMission(s,i){let m=missionState(s),task=MISSIONS[i];if(!task||m.claimed.includes(i)||m[task.key]<task.goal)return {ok:false,msg:'Mission not ready.'};m.claimed.push(i);s.coins+=task.coins;s.gems+=task.gems;return {ok:true,kind:'reward',msg:'Mission complete! +'+task.coins+' coins · +'+task.gems+' gems'}}
function decorate(s){let n=s.decor||0,cost=[250,650,1200][n];if(!cost||s.coins<cost)return {ok:false,msg:cost?'Not enough coins.':'Café fully decorated!'};s.coins-=cost;s.decor=n+1;return {ok:true,kind:'reward',msg:'Your café is even sweeter!'}}
function regen(s,now=Date.now()){if(s.energy>=MAX){s.lastEnergy=now;return false}let add=Math.max(0,Math.floor((now-s.lastEnergy)/REGEN));if(!add)return false;s.energy=Math.min(MAX,s.energy+add);s.lastEnergy=s.energy===MAX?now:s.lastEnergy+add*REGEN;return true}
function discover(s,id){if(!s.discovered.includes(id))s.discovered.push(id)}
function generate(s,i,now=Date.now(),rand=Math.random){regen(s,now);let it=ITEMS[s.board[i]];if(!it?.generator)return {ok:false,msg:'Choose a generator.'};if(!s.energy)return {ok:false,msg:'Out of energy! Refill or wait.'};let empty=s.board.map((v,j)=>v===null?j:-1).filter(j=>j>=0).sort((a,b)=>Math.abs(a%COLS-i%COLS)+Math.abs(Math.floor(a/COLS)-Math.floor(i/COLS))-(Math.abs(b%COLS-i%COLS)+Math.abs(Math.floor(b/COLS)-Math.floor(i/COLS))));if(!empty.length)return {ok:false,msg:'Table full. Merge or sell a treat.'};if(s.energy===MAX)s.lastEnergy=now;s.energy--;let lucky=rand()<LUCKY,id=it.generator+(lucky?1:0);s.board[empty[0]]=id;discover(s,id);return lucky?{ok:true,index:empty[0],id,lucky:true,kind:'merge',msg:'Lucky bake! A '+ITEMS[id].name+' straight from the oven!'}:{ok:true,index:empty[0],id,kind:'generate',msg:'Fresh '+ITEMS[id].name+'!'}}
function move(s,from,to){if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=SIZE||to>=SIZE||from===to||s.board[from]===null)return {ok:false};let a=s.board[from],b=s.board[to];if(a===b&&!ITEMS[a].generator&&ITEMS[a].level<6){s.board[from]=null;s.board[to]=a+1;discover(s,a+1);s.merges++;missionState(s).merges++;ensureGenerator(s);const jar=s.jar!==undefined&&jarAdd(s);return {ok:true,merged:true,id:a+1,index:to,from,jar,kind:'merge',msg:'Sweet! '+ITEMS[a+1].name+'!'+(jar?' · Sweet Jar full: +20 energy!':'')}}if(b===null||a!==b){s.board[to]=a;s.board[from]=b;return {ok:true,kind:'move'}}return {ok:false,msg:'This treat is at its maximum level.'}}
function amount(s,id){return s.board.filter(x=>x===id).length}
function catalog(s){return CITIES[s.city].catalog}
function canDeliver(s,slot){let order=catalog(s)[s.orders[slot]];return !!order&&order.needs.every(([id,n])=>amount(s,id)>=n)}
function count(s,city){return s.city===city?s.completed:s.chapters[city]?.completed||0}
function total(s){return ROUTE.reduce((n,city)=>n+count(s,city),0)}
function isRush(s,slot){return s.orders[slot]%4===3}
function rushLeft(s,slot,now=Date.now()){return isRush(s,slot)?Math.max(0,RUSH-(now-(s.orderTimes?.[slot]??now))):0}
function deliver(s,slot,now=Date.now(),rand=Math.random){if(!canDeliver(s,slot))return {ok:false,msg:'You still need a few treats.'};let before=complete(s,s.city),o=catalog(s)[s.orders[slot]],bonus=rushLeft(s,slot,now)>0?Math.round(o.coins*.5):0;for(let [id,n] of o.needs)for(let k=0;k<n;k++)s.board[s.board.indexOf(id)]=null;s.coins+=o.coins+bonus;s.gems+=o.gems;s.completed++;missionState(s).orders++;ensureGenerator(s);s.orders[slot]=s.nextOrder%catalog(s).length;s.nextOrder++;if(!Array.isArray(s.orderTimes))s.orderTimes=[now,now,now];s.orderTimes[slot]=now;const pack=s.album&&rand()<.35?openPack(s,'snack',rand):null,ups=s.album?levelUps(s):[];return {ok:true,kind:'deliver',bonus,pack,ups,stamp:!before&&complete(s,s.city),msg:'Delivered! +'+(o.coins+bonus)+' coins · +'+o.gems+' gems'+(bonus?' · ⚡ speedy bonus!':'')}}
function sell(s,i){let id=s.board[i];if(!id||ITEMS[id].generator)return {ok:false};let coins=ITEMS[id].level*2;s.board[i]=null;ensureGenerator(s);s.coins+=coins;return {ok:true,kind:'sell',msg:'Sold for '+coins+' coins.'}}
function refill(s,now=Date.now(),currency='gems'){regen(s,now);if(s.energy===MAX)return {ok:false,msg:'Energy is already full.'};let cost=currency==='coins'?120:5,qty=currency==='coins'?25:50;if(!['coins','gems'].includes(currency)||s[currency]<cost)return {ok:false,msg:'Not enough '+currency+'.'};s[currency]-=cost;s.energy=Math.min(MAX,s.energy+qty);if(s.energy===MAX)s.lastEnergy=now;return {ok:true,kind:'reward',msg:'Energy replenished!'}}
function snapshot(s){let {board,completed,orders,nextOrder,discovered,decor,pantry,signatureDone}=s;return {board,completed,orders,nextOrder,discovered,decor,pantry,signatureDone}}
function recipesFound(s,city){const ch=s.city===city?s:s.chapters[city];return CITIES[city].ids.filter(id=>!ITEMS[id].generator&&ch?.discovered.includes(id)).length}
function complete(s,city){return count(s,city)>=CITIES[city].goal&&recipesFound(s,city)===18}
function available(s,city){let i=ROUTE.indexOf(city);return i===0||(i===1&&s.legacyRome)||i>0&&ROUTE.slice(0,i).every((key)=>complete(s,key)||(key==='paris'&&s.legacyRome))}
function nextCity(city){return ROUTE[ROUTE.indexOf(city)+1]}
function travel(s,city){if(!CITIES[city]||!available(s,city))return {ok:false,msg:'Finish the previous destination first.'};if(s.city===city)return {ok:true};s.chapters[s.city]=snapshot(s);let next=s.chapters[city]||chapter(city);delete s.chapters[city];Object.assign(s,next,{city});const t=Date.now();s.orderTimes=[t,t,t];ensureGenerator(s);return {ok:true,kind:'reward',msg:'Welcome to '+CITIES[city].name+'!'}}
const PREMIUM_PRODUCTS=[
 {id:'energy-pack',name:'Energy Express',price:'€1.99',description:'3 instant full energy refills',icon:'⚡'},
 {id:'upgrade-pack',name:'Magic Whisk',price:'€2.99',description:'5 instant one-tier upgrades for selected treats',icon:'✧'},
 {id:'chef-book',name:'Signature Chef Book',price:'€4.99',description:'60 exclusive bonus dessert commissions, 3 per city',icon:'♛'}
];
function enablePremiumDemo(s){
 if(s.premium.demo)return {ok:false,msg:'Premium demo is already active.'};
 s.premium={demo:true,boosts:5,energyPacks:3};return {ok:true,kind:'reward',msg:'Premium demo enabled · no payment taken.'};
}
function expressEnergy(s,now=Date.now()){
 if(!s.premium?.demo||!s.premium.energyPacks)return {ok:false,msg:'No demo energy refills left.'};
 if(s.energy===MAX)return {ok:false,msg:'Energy is already full.'};
 s.premium.energyPacks--;s.energy=MAX;s.lastEnergy=now;return {ok:true,kind:'reward',msg:'Energy Express · fully charged!'};
}
function magicWhisk(s,i){
 const id=s.board[i],it=ITEMS[id];
 if(!s.premium?.demo||!s.premium.boosts)return {ok:false,msg:'No demo Magic Whisks left.'};
 if(!it||it.generator||it.level>=6)return {ok:false,msg:'Select a treat below level 6.'};
 s.premium.boosts--;s.board[i]=id+1;discover(s,id+1);return {ok:true,kind:'merge',index:i,msg:'Magic Whisk! '+ITEMS[id+1].name};
}
function signatureOrders(s){
 const [a,b,c]=CITIES[s.city].bases;
 return [{name:'Celebration Trio',needs:[[a+4,1],[b+4,1],[c+4,1]],coins:420,gems:8},
 {name:'Grand Dessert Tower',needs:[[a+5,1],[b+5,1]],coins:550,gems:10},
 {name:'Royal Tasting Menu',needs:[[a+3,2],[b+3,2],[c+5,1]],coins:650,gems:12}];
}
function canSignature(s,i){
 const o=signatureOrders(s)[i];return !!(s.premium?.demo&&o&&!s.signatureDone.includes(i)&&o.needs.every(([id,n])=>amount(s,id)>=n));
}
function deliverSignature(s,i){
 if(!canSignature(s,i))return {ok:false,msg:'Signature order not ready.'};
 const o=signatureOrders(s)[i];for(const [id,n] of o.needs)for(let k=0;k<n;k++)s.board[s.board.indexOf(id)]=null;
 s.signatureDone.push(i);s.coins+=o.coins;s.gems+=o.gems;ensureGenerator(s);
 return {ok:true,kind:'deliver',msg:'Signature commission complete! +'+o.coins+' coins · +'+o.gems+' gems'};
}
function restorePantry(s,i){
 if(!Number.isInteger(i)||i<0||i>=s.pantry.length)return {ok:false,msg:'No such stored item.'};
 const p=s.board.indexOf(null);if(p<0)return {ok:false,msg:'Make room on your table first.'};
 const id=s.pantry.splice(i,1)[0];s.board[p]=id;return {ok:true,kind:'generate',index:p,msg:ITEMS[id].name+' restored.'};
}
function chests(s){return Math.max(0,Math.floor(total(s)/3)-s.claimedChests)}
function chest(s){if(!chests(s))return {ok:false,msg:'Deliver three orders to earn a chest.'};s.claimedChests++;s.coins+=75;s.gems+=3;const pack=s.album?openPack(s,'snack'):null;let energyGain=Math.min(MAX-s.energy,15);s.energy+=energyGain;if(s.energy===MAX)s.lastEnergy=Date.now();return {ok:true,kind:'reward',pack,msg:'Chest opened! +75 coins, +3 gems'+(energyGain?' · +'+energyGain+' energy':'')}}
function day(now=Date.now()){return new Date(now).toISOString().slice(0,10)}
function dailyReward(step){return {coins:50+step*10,gems:step===7?5:step===4?2:0}}
function streakStep(s,now=Date.now()){const today=day(now),alive=s.daily===today||s.daily===day(now-864e5),n=alive?(s.streak||0):0;return s.daily===today?(n-1)%7+1:n%7+1}
function daily(s,now=Date.now()){if(s.daily===day(now))return {ok:false,msg:'Come back tomorrow!'};const step=streakStep(s,now);s.streak=(s.daily===day(now-864e5)?(s.streak||0):0)+1;s.daily=day(now);const r=dailyReward(step);s.coins+=r.coins;s.gems+=r.gems;const pack=s.album&&(step===7||step===4)?openPack(s,step===7?'gourmet':'snack'):null;let energyGain=Math.min(MAX-s.energy,30);s.energy+=energyGain;if(s.energy===MAX)s.lastEnergy=now;return {ok:true,kind:'reward',pack,msg:'Day '+s.streak+' streak! +'+r.coins+' coins'+(r.gems?' · +'+r.gems+' gems':'')+(energyGain?' · +'+energyGain+' energy':'')}}

// ---- v4 reward engine: levels, card album, packs, boosters, sweet jar ----
const JAR=25;
function addEnergy(s,n){const before=s.energy;s.energy=Math.min(MAX*3,s.energy+n);if(s.energy>=MAX)s.lastEnergy=Date.now();return s.energy-before}
function levelNeed(l){return 3+Math.floor(l/2)}
function levelInfo(s){let t=total(s),l=1;while(t>=levelNeed(l)){t-=levelNeed(l);l++}return {level:l,have:t,need:levelNeed(l)}}
function level(s){return levelInfo(s).level}
function levelReward(l){return {coins:60+l*10,gems:3+Math.floor(l/10),energy:40,pack:'gourmet',booster:l%10===0?'twin':l%5===0?'star':null}}
const SET_NAMES=['Mediterranean Mornings','Café Capitals','Honey & Spice','Golden East','Pacific to Plaza','New World Bakes','Southern Sun','Northern Lights'];
const CARDS=[],SETS=[];
ROUTE.forEach((city,ci)=>{const c=CITIES[city],set=Math.floor(ci/4);if(!SETS[set])SETS[set]={name:SET_NAMES[set]||'Collection '+(set+1),cards:[],coins:150+set*60,gems:6+set*3,energy:50};
 [[0,5],[1,5],[2,4]].forEach(([chain,tier],k)=>{const id=c.bases[chain]+tier,stars=Math.min(5,1+Math.floor(ci/7)+(k===1?1:0));const card={key:city+'-'+k,item:id,city,set,stars,name:ITEMS[id].name};CARDS.push(card);SETS[set].cards.push(card.key)})});
const CARD={};CARDS.forEach(c=>CARD[c.key]=c);
const ALBUM_PRIZE={coins:3000,gems:150,energy:200};
const STAR_CHEST=100;
function pick(rand,list){return list[Math.floor(rand()*list.length)%list.length]}
function drawCard(rand,minStars=1){const w=[0,46,28,15,8,3];let r=rand()*w.slice(minStars).reduce((a,b)=>a+b,0),st=minStars;for(;st<5;st++){r-=w[st];if(r<0)break}const pool=CARDS.filter(c=>c.stars===st);return pick(rand,pool.length?pool:CARDS)}
function openPack(s,type='snack',rand=Math.random){
 const a=s.album,n=type==='gourmet'?4:2,cards=[],out={type,cards,sets:[],album:false,starChest:0};
 for(let i=0;i<n;i++){const c=drawCard(rand,type==='gourmet'&&i===n-1?3:1),had=a.cards[c.key]||0;a.cards[c.key]=had+1;if(had)a.stars+=c.stars;cards.push({key:c.key,isNew:!had,stars:c.stars})}
 SETS.forEach((set,i)=>{if(!a.sets.includes(i)&&set.cards.every(k=>a.cards[k])){a.sets.push(i);s.coins+=set.coins;s.gems+=set.gems;addEnergy(s,set.energy);s.boosters.star++;out.sets.push(i)}});
 if(!a.done&&a.sets.length===SETS.length){a.done=true;s.coins+=ALBUM_PRIZE.coins;s.gems+=ALBUM_PRIZE.gems;addEnergy(s,ALBUM_PRIZE.energy);out.album=true}
 while(a.stars>=STAR_CHEST){a.stars-=STAR_CHEST;a.starChests++;out.starChest++;addEnergy(s,40);s.gems+=5;s.boosters.twin++}
 return out}
function levelUps(s){const out=[];while(level(s)>s.lvlClaimed){s.lvlClaimed++;const r=levelReward(s.lvlClaimed);s.coins+=r.coins;s.gems+=r.gems;addEnergy(s,r.energy);if(r.booster)s.boosters[r.booster]++;out.push({level:s.lvlClaimed,reward:r,pack:openPack(s,r.pack)})}return out}
function jarAdd(s){s.jar=(s.jar||0)+1;if(s.jar>=JAR){s.jar=0;addEnergy(s,20);return true}return false}
function useStar(s,i){const id=s.board[i],it=ITEMS[id];if(!s.boosters.star)return {ok:false,msg:'No Sugar Stars left. Earn them from levels and album sets.'};if(!it||it.generator||it.level>=6)return {ok:false,msg:'Select a treat below level 6.'};s.boosters.star--;s.board[i]=id+1;discover(s,id+1);return {ok:true,kind:'merge',index:i,msg:'Sugar Star! '+ITEMS[id+1].name}}
function useTwin(s,i){const id=s.board[i],it=ITEMS[id];if(!s.boosters.twin)return {ok:false,msg:'No Twin Whisks left. Earn them from levels and star chests.'};if(!it||it.generator)return {ok:false,msg:'Select a treat to copy.'};const e=s.board.indexOf(null);if(e<0)return {ok:false,msg:'Make room on your table first.'};s.boosters.twin--;s.board[e]=id;return {ok:true,kind:'generate',index:e,from:i,msg:'Twin Whisk! Another '+it.name}}
root.SweetModel={levelInfo,levelNeed,JAR,addEnergy,level,levelReward,CARDS,CARD,SETS,ALBUM_PRIZE,STAR_CHEST,openPack,levelUps,jarAdd,useStar,useTwin,FACTS,RUSH,LUCKY,isRush,rushLeft,dailyReward,streakStep,COLS,ROWS,SIZE,PREMIUM_PRODUCTS,enablePremiumDemo,expressEnergy,magicWhisk,signatureOrders,canSignature,deliverSignature,restorePantry,ITEMS,ORDERS,ROME,CITIES,ROUTE,recipesFound,complete,nextCity,upgrade,missionState,MISSIONS,claimMission,decorate,KEY,OLD_KEY,MAX,REGEN,fresh,valid,migrate,regen,generate,move,amount,catalog,canDeliver,deliver,sell,refill,count,total,available,travel,chests,chest,day,daily};
if(typeof module!=='undefined')module.exports=root.SweetModel;
})(typeof globalThis!=='undefined'?globalThis:window);
