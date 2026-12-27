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
const ROUTE=WORLD.order||WORLD.map(w=>w[0]), IS_VAC=k=>!!(WORLD.find(w=>w[0]===k)[6]||{}).vacation, CITY_ROUTE=ROUTE.filter(k=>!IS_VAC(k)), CRATE=9990, CUSTOMER_NAMES=['Alex','Mia','Leo','Nina','Sam','Ari','Emma','Kai','Lina','Theo','Ivy','Max'];
// v8: Gold machine jewellery chain (7 levels) shared by every city.
const GOLD_GEN=809,GOLD_IDS=[801,802,803,804,805,806,807],DIAMOND=807;
['Gold flake','Gold nugget','Gold earrings','Gold bracelet','Gold necklace','Engagement ring','Diamond ring'].forEach((n,k)=>ITEMS[801+k]={name:n,chain:'Jewellery',level:k+1,max:7,gold:true,art:'gold'+(k+1)});
ITEMS[GOLD_GEN]={name:'Gold machine',chain:'Jewellery',generator:801,gold:true,art:'goldgen'};
for(let i=0;i<WORLD.length;i++){
 const [key,name,country,flag,title,chains]=WORLD[i], existing=CITIES[key];
 const c=existing||{name,country,title,subtitle:'Discover the sweet side of '+name,chains:[],catalog:[],gens:[],bases:[]};
 c.key=key;c.slot=i;c.index=ROUTE.indexOf(key);c.vacation=IS_VAC(key);c.num=CITY_ROUTE.indexOf(key);c.flag=flag;c.goal=c.vacation?12:Math.min(90,30+Math.min(c.num,20)*2+Math.max(0,c.num-20));c.region=(WORLD[i][6]||{}).region||null;c.capital=!!(WORLD[i][6]||{}).capital;c.ids=[];c.chainIds=[];if(c.vacation)c.subtitle='Holiday getaway · generators are free until you earn the postcard';
 for(let j=0;j<3;j++){
  const [chain,family,labels,arts]=chains[j], names=labels.split('|'), base=existing&&j<2?c.bases[j]:1000+i*100+j*10, gen=existing&&j<2?c.gens[j]:base+9;
  if(!existing||j===2){c.chains.push(chain);c.bases.push(base);c.gens.push(gen)}
  for(let n=0;n<6;n++){const id=base+n;if(ITEMS[id])ITEMS[id].city=key;else ITEMS[id]={name:names[n],chain,level:n+1,city:key,art:arts?arts[n]:i>=2&&i<20&&(n===2||n===5)?'region'+Math.floor((i-2)/6)+'_'+(((i-2)%6)*6+j*2+(n===5?1:0)):'atlas'+(family*6+n)};c.ids.push(id)}
  if(!ITEMS[gen])ITEMS[gen]={name:chain+' station',chain,generator:base,art:existing?(key==='paris'?93:91):[90,91,92][j]};
  c.ids.push(gen);c.chainIds.push({name:chain,base,gen});
 }
 // Preserve the first twelve Paris/Rome orders and append a structured, varied progression.
 const patterns=[[0,2,1],[1,2,1],[2,2,1],[0,3,1],[1,3,1],[2,3,1],[0,2,2],[1,2,2],[2,2,2],[0,4,1],[1,4,1],[2,4,1],[0,5,1],[1,5,1],[2,5,1]];
 const makeOrder=(needs,n,vip)=>{let cost=needs.reduce((sum,[id,q])=>sum+2**(ITEMS[id].level-1)*q,0);return vip?{name:'VIP '+CUSTOMER_NAMES[(n+i*3)%CUSTOMER_NAMES.length],quote:'A grand order for a very special guest!',vip:true,needs,coins:Math.round((10+cost*7)*1.25),gems:Math.max(1,Math.ceil(cost/10))+3}:{name:CUSTOMER_NAMES[(n+i*3)%CUSTOMER_NAMES.length],quote:(c.vacation?['Beach snacks, please!','Something cool for the sunbeds!','A holiday treat for two.','Postcard-perfect, please!']:['A little treat for today.','Something to share, please!','My favorite local specialty.','A sweet surprise for a friend.'])[n%4],needs,coins:Math.round(10+cost*7),gems:Math.max(1,Math.ceil(cost/10))}};
 for(const [chain,tier,qty] of patterns)c.catalog.push(makeOrder([[c.bases[chain]+tier,qty]],c.catalog.length));
 while(c.catalog.length<c.goal+6){let n=c.catalog.length, a=n%3,b=(a+1)%3,l=2+n%3,m=2+(n+1)%2;if(c.num>=24&&n%5===0)l=Math.min(5,l+1);
  if(c.num>=3&&n%9===8)c.catalog.push(makeOrder([[c.bases[a]+4,1],[c.bases[b]+3,1],[c.bases[(a+2)%3]+2,1]],n,true));
  else c.catalog.push(makeOrder([[c.bases[a]+l,1],[c.bases[b]+m,1]],n))}
 c.baseLen=c.catalog.length;for(let k=0;k<6;k++){const o=makeOrder([[802+k%3,1],[c.bases[k%3]+2+(k>2?1:0),1]],c.catalog.length);o.gold=true;o.quote=['A golden gift, please!','Something sparkly for my love.','A jewel and a sweet treat!'][k%3];o.gems+=2;o.coins+=40;c.catalog.push(o)}
 CITIES[key]=c;
}
ITEMS[CRATE]={name:'Mystery crate',chain:'Crate',level:0,crate:true,art:'crate'};
const PERKS={
'amalfi-coast':{icon:'🍋',name:'Lemon charm',desc:'+10% coins from every order'},
'swiss-alps':{icon:'🔔',name:'Alpine cowbell',desc:'Energy refills 20% faster'},
santorini:{icon:'🏺',name:'Blue-dome lantern',desc:'Lucky bakes 12% of the time instead of 8%'},
maldives:{icon:'🐚',name:'Lagoon seashell',desc:'Sweet Jar fills after 20 merges instead of 25'},
bali:{icon:'🌺',name:'Frangipani garland',desc:'Speedy orders give you 1 extra minute'},
cancun:{icon:'🪅',name:'Mini piñata',desc:'45% card-pack chance per order instead of 35%'},
hawaii:{icon:'🌸',name:'Flower lei',desc:'10% chance a generator tap costs no energy'},
seychelles:{icon:'🥥',name:'Coco de mer',desc:'+1 gem on every order'},
lapland:{icon:'🦌',name:'Reindeer bell',desc:'Daily gift coins doubled'},
transylvania:{icon:'🗝️',name:'Castle key',desc:'Crates open into level-2 ingredients'}};
function hasPerk(s,k){return !!(s&&Array.isArray(s.souvenirs)&&s.souvenirs.includes(k))}
const COLS=6,ROWS=7,SIZE=COLS*ROWS;
const CRATE_CELLS=[37,40,31,34,36,41,30,35,25,28,32,39];
function crateCount(c){return c.vacation||c.num<2?0:Math.min(8,2+Math.floor(c.num/6))}
const KEY='sweet-passport-save-v2', OLD_KEY='sweet-passport-save-v1', MAX=100, REGEN=60000, RUSH=180000, LUCKY=.08;
const FACTS=WORLD.facts||root.SweetFacts||{};
function chapter(city){let c=CITIES[city],a=c.bases[0],b=c.bases[1];let d=c.bases[2],board=Array(SIZE).fill(null);[[7,c.gens[0]],[10,c.gens[1]],[8,c.gens[2]],[13,a],[14,a],[16,b],[17,b],[19,a+1],[22,b+1],[25,a],[27,b],[15,d],[18,d],[20,d+1]].forEach(([i,id])=>board[i]=id);CRATE_CELLS.filter(i=>board[i]===null).slice(0,crateCount(c)).forEach(i=>board[i]=CRATE);return {board,completed:0,orders:[0,1,2,3,4],nextOrder:5,discovered:[a,a+1,b,b+1,d,d+1,...c.gens],decor:0,pantry:[],signatureDone:[]}}
function fresh(now=Date.now()){return {...chapter('paris'),city:'paris',chapters:{},energy:100,coins:120,gems:12,lastEnergy:now,merges:0,claimedChests:0,daily:'',streak:0,tutorial:false,haptics:true,orderTimes:[now,now,now,now,now],sound:true,legacyRome:false,premium:{demo:false,boosts:0,energyPacks:0},missions:{date:'',merges:0,orders:0,claimed:[]},souvenirs:[]}}
function validChapter(s,city){let c=CITIES[city];return !!(s&&c&&Array.isArray(s.board)&&[SIZE,63].includes(s.board.length)&&(!s.pantry||(Array.isArray(s.pantry)&&s.pantry.every(x=>(c.ids.includes(x)||ITEMS[x]?.gold)&&!ITEMS[x].generator)))&&s.board.every(x=>x===null||x===CRATE||(ITEMS[x]&&(c.ids.includes(x)||ITEMS[x].gold)))&&c.gens.slice(0,2).every(g=>s.board.filter(x=>x===g).length===1)&&s.board.filter(x=>x===c.gens[2]).length<=1&&Number.isInteger(s.completed)&&s.completed>=0&&Number.isInteger(s.nextOrder)&&s.nextOrder>=3&&Array.isArray(s.orders)&&[3,5].includes(s.orders.length)&&s.orders.every(x=>Number.isInteger(x)&&c.catalog[x])&&Array.isArray(s.discovered))}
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
 for(const ch of [s,...Object.values(s.chapters)])fixOrders(ch,key0(s,ch));if(!Array.isArray(s.orderTimes)||s.orderTimes.length!==ORDER_SLOTS||!s.orderTimes.every(Number.isFinite)){const t=Date.now();s.orderTimes=(Array.isArray(s.orderTimes)?s.orderTimes:[]).filter(Number.isFinite).slice(0,ORDER_SLOTS);while(s.orderTimes.length<ORDER_SLOTS)s.orderTimes.push(t)}
 if(!Number.isInteger(s.lvlClaimed))s.lvlClaimed=level(s);
 albumSeason(s);if(!Number.isFinite(s.points)||s.points<0)s.points=0;weeklyState(s);eventState(s);if(!Number.isFinite(s.turboUntil))s.turboUntil=0;if(!Number.isFinite(s.freeGift))s.freeGift=0;
 for(const k of ['stars','starChests'])if(!Number.isInteger(s.album[k]))s.album[k]=0;if(!Array.isArray(s.album.sets))s.album.sets=[];
 if(!s.boosters||typeof s.boosters!=='object')s.boosters={star:1,twin:1};for(const k of Object.keys(BOOSTERS))if(!Number.isInteger(s.boosters[k])||s.boosters[k]<0)s.boosters[k]=0;
 if(!Number.isInteger(s.jar)||s.jar<0)s.jar=0;
 if(!Array.isArray(s.souvenirs))s.souvenirs=[];s.souvenirs=s.souvenirs.filter(k=>PERKS[k]);
 missionState(s);return s;
}
function ensureGenerator(s){let c=CITIES[s.city];if(!s.board.includes(c.gens[2])){let i=s.board.indexOf(null);if(i>=0){s.board[i]=c.gens[2];discover(s,c.gens[2]);}}}
function missionState(s,now=Date.now()){let date=day(now);if(!s.missions||s.missions.date!==date)s.missions={date,merges:0,orders:0,claimed:[]};return s.missions}
const MISSIONS=[{key:'merges',goal:20,coins:90,gems:2,label:'Merge 20 treats'},{key:'orders',goal:5,coins:120,gems:3,label:'Deliver 5 orders'}];
function claimMission(s,i){let m=missionState(s),task=MISSIONS[i];if(!task||m.claimed.includes(i)||m[task.key]<task.goal)return {ok:false,msg:'Mission not ready.'};m.claimed.push(i);s.coins+=task.coins;s.gems+=task.gems;return {ok:true,kind:'reward',msg:'Mission complete! +'+task.coins+' coins · +'+task.gems+' gems'}}
function decorate(s){let n=s.decor||0,cost=[250,650,1200][n];if(!cost||s.coins<cost)return {ok:false,msg:cost?'Not enough coins.':'Café fully decorated!'};s.coins-=cost;s.decor=n+1;return {ok:true,kind:'reward',msg:'Your café is even sweeter!'}}
function regenMs(s){return hasPerk(s,'swiss-alps')?REGEN*.8:REGEN}
function regen(s,now=Date.now()){if(s.energy>=MAX){s.lastEnergy=now;return false}const R=regenMs(s);let add=Math.max(0,Math.floor((now-s.lastEnergy)/R));if(!add)return false;s.energy=Math.min(MAX,s.energy+add);s.lastEnergy=s.energy===MAX?now:s.lastEnergy+add*R;return true}
function discover(s,id){if(!s.discovered.includes(id))s.discovered.push(id)}
function generate(s,i,now=Date.now(),rand=Math.random){regen(s,now);let it=ITEMS[s.board[i]];if(!it?.generator)return {ok:false,msg:'Choose a generator.'};const free=(CITIES[s.city].vacation&&!complete(s,s.city))||(s.turboUntil||0)>now;if(!s.energy&&!free)return {ok:false,msg:'Out of energy! Refill or wait.'};let empty=s.board.map((v,j)=>v===null?j:-1).filter(j=>j>=0).sort((a,b)=>Math.abs(a%COLS-i%COLS)+Math.abs(Math.floor(a/COLS)-Math.floor(i/COLS))-(Math.abs(b%COLS-i%COLS)+Math.abs(Math.floor(b/COLS)-Math.floor(i/COLS))));if(!empty.length)return {ok:false,msg:'Table full. Merge or sell a treat.'};let lucky=rand()<LUCKY+(hasPerk(s,'santorini')?.04:0),lei=!free&&hasPerk(s,'hawaii')&&rand()<.1;if(!free&&!lei){if(s.energy===MAX)s.lastEnergy=now;s.energy--}let id=it.generator+(lucky?1:0);s.board[empty[0]]=id;discover(s,id);const tail=lei?' · 🌸 Free bake!':'';return lucky?{ok:true,index:empty[0],id,lucky:true,free,kind:'merge',msg:'Lucky bake! A '+ITEMS[id].name+' straight from the oven!'+tail}:{ok:true,index:empty[0],id,free,kind:'generate',msg:'Fresh '+ITEMS[id].name+'!'+tail}}
function move(s,from,to){if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=SIZE||to>=SIZE||from===to||s.board[from]===null)return {ok:false};let a=s.board[from],b=s.board[to];if(a===CRATE||b===CRATE)return {ok:false,msg:'Crates stay put. Merge a treat next to one to open it!'};if(a===b&&!ITEMS[a].generator&&ITEMS[a].level<(ITEMS[a].max||6)){const before=complete(s,s.city);s.board[from]=null;s.board[to]=a+1;discover(s,a+1);s.merges++;missionState(s).merges++;ensureGenerator(s);const jar=s.jar!==undefined&&jarAdd(s),opened=openCrates(s,to),tokens=1+(ITEMS[a+1].level>=4?1:0)+(ITEMS[a+1].level===6?2:0)+opened.length*2,weekly=s.boosters?weeklyAdd(s,tokens):[],stamp=!before&&complete(s,s.city),postcard=stamp&&CITIES[s.city].vacation?claimPostcard(s,s.city):null;return {ok:true,merged:true,id:a+1,index:to,from,jar,opened,stamp,postcard,tokens,weekly,kind:'merge',msg:'Sweet! '+ITEMS[a+1].name+'!'+(opened.length?' · 📦 Crate opened!':'')+(jar?' · Sweet Jar full: +20 energy!':'')}}if(b===null||a!==b){s.board[to]=a;s.board[from]=b;return {ok:true,kind:'move'}}return {ok:false,msg:'This treat is at its maximum level.'}}
function openCrates(s,at,rand=Math.random){const c=CITIES[s.city],out=[],col=at%COLS;for(const n of [at-COLS,at+COLS,col>0?at-1:-1,col<COLS-1?at+1:-1]){if(n<0||n>=SIZE||s.board[n]!==CRATE)continue;const id=c.bases[Math.floor(rand()*3)%3]+(hasPerk(s,'transylvania')?1:0);s.board[n]=id;discover(s,id);out.push(n)}return out}
function crates(s){return s.board.filter(x=>x===CRATE).length}
function amount(s,id){return s.board.filter(x=>x===id).length}
function catalog(s){return CITIES[s.city].catalog}
function canDeliver(s,slot){let order=catalog(s)[s.orders[slot]];return !!order&&order.needs.every(([id,n])=>amount(s,id)>=n)}
function count(s,city){return s.city===city?s.completed:s.chapters[city]?.completed||0}
function total(s){return ROUTE.reduce((n,city)=>n+count(s,city),0)}
function isRush(s,slot){return !CITIES[s.city].vacation&&s.orders[slot]%4===3}
function rushLeft(s,slot,now=Date.now()){return isRush(s,slot)?Math.max(0,RUSH+(hasPerk(s,'bali')?60000:0)-(now-(s.orderTimes?.[slot]??now))):0}
function deliver(s,slot,now=Date.now(),rand=Math.random){if(!canDeliver(s,slot))return {ok:false,msg:'You still need a few treats.'};let before=complete(s,s.city),o=catalog(s)[s.orders[slot]],bonus=rushLeft(s,slot,now)>0?Math.round(o.coins*.5):0,coins=orderCoins(s,o),gems=o.gems+(hasPerk(s,'seychelles')?1:0);for(let [id,n] of o.needs)for(let k=0;k<n;k++)s.board[s.board.indexOf(id)]=null;const points=orderPoints(o);s.points=(s.points||0)+points;s.coins+=coins+bonus;s.gems+=gems;s.completed++;const weekly=s.boosters?weeklyAdd(s,4+(o.vip?6:0)):[];missionState(s).orders++;ensureGenerator(s);s.orders[slot]=s.nextOrder%CITIES[s.city].baseLen;s.nextOrder++;if(!Array.isArray(s.orderTimes))s.orderTimes=[now,now,now];s.orderTimes[slot]=now;const pack=!s.album?null:o.vip?openPack(s,'gourmet',rand):rand()<(hasPerk(s,'cancun')?.45:.35)?openPack(s,'snack',rand):null,ups=s.album?levelUps(s):[],stamp=!before&&complete(s,s.city),postcard=stamp&&CITIES[s.city].vacation?claimPostcard(s,s.city):null;return {ok:true,kind:'deliver',bonus,pack,ups,stamp,postcard,points,weekly,vip:!!o.vip,msg:'Delivered! +'+(coins+bonus)+' coins · +'+gems+' gems · +'+points+' points'+(bonus?' · ⚡ speedy bonus!':'')+(o.vip?' · 👑 VIP pack!':'')}}
function orderCoins(s,o){return hasPerk(s,'amalfi-coast')?Math.round(o.coins*1.1):o.coins}
const POSTCARD={gems:25,energy:50};
function claimPostcard(s,city){if(!Array.isArray(s.souvenirs))s.souvenirs=[];if(!PERKS[city]||s.souvenirs.includes(city))return null;s.souvenirs.push(city);s.gems+=POSTCARD.gems;addEnergy(s,POSTCARD.energy);if(s.boosters)s.boosters.star++;return {city,perk:PERKS[city]}}
function sell(s,i){let id=s.board[i];if(!id||ITEMS[id].generator||ITEMS[id].crate)return {ok:false};let coins=ITEMS[id].level*2;s.board[i]=null;ensureGenerator(s);s.coins+=coins;return {ok:true,kind:'sell',msg:'Sold for '+coins+' coins.'}}
function refill(s,now=Date.now(),currency='gems'){regen(s,now);if(s.energy===MAX)return {ok:false,msg:'Energy is already full.'};let cost=currency==='coins'?120:5,qty=currency==='coins'?25:50;if(!['coins','gems'].includes(currency)||s[currency]<cost)return {ok:false,msg:'Not enough '+currency+'.'};s[currency]-=cost;s.energy=Math.min(MAX,s.energy+qty);if(s.energy===MAX)s.lastEnergy=now;return {ok:true,kind:'reward',msg:'Energy replenished!'}}
function snapshot(s){let {board,completed,orders,nextOrder,discovered,decor,pantry,signatureDone}=s;return {board,completed,orders,nextOrder,discovered,decor,pantry,signatureDone}}
function recipesFound(s,city){const ch=s.city===city?s:s.chapters[city];return CITIES[city].ids.filter(id=>!ITEMS[id].generator&&ch?.discovered.includes(id)).length}
function complete(s,city){return count(s,city)>=CITIES[city].goal&&recipesFound(s,city)===18}
function available(s,city){let i=ROUTE.indexOf(city);return i===0||(city==='rome'&&s.legacyRome)||i>0&&ROUTE.slice(0,i).every((key)=>CITIES[key].vacation||complete(s,key)||(key==='paris'&&s.legacyRome))}
function prevCity(city){let i=ROUTE.indexOf(city)-1;while(i>=0&&CITIES[ROUTE[i]].vacation)i--;return ROUTE[i]}
function nextCity(city){return ROUTE[ROUTE.indexOf(city)+1]}
function travel(s,city){if(!CITIES[city]||!available(s,city))return {ok:false,msg:'Finish the previous destination first.'};if(s.city===city)return {ok:true};s.chapters[s.city]=snapshot(s);let next=s.chapters[city]||chapter(city);delete s.chapters[city];Object.assign(s,next,{city});const t=Date.now();fixOrders(s,city);s.orderTimes=Array(ORDER_SLOTS).fill(t);ensureGenerator(s);return {ok:true,kind:'reward',msg:'Welcome to '+CITIES[city].name+'!'}}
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
 if(!it||it.generator||it.crate||it.level>=6)return {ok:false,msg:'Select a treat below level 6.'};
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
function daily(s,now=Date.now()){if(s.daily===day(now))return {ok:false,msg:'Come back tomorrow!'};const step=streakStep(s,now);s.streak=(s.daily===day(now-864e5)?(s.streak||0):0)+1;s.daily=day(now);const r=dailyReward(step);if(hasPerk(s,'lapland'))r.coins*=2;s.coins+=r.coins;s.gems+=r.gems;const pack=s.album&&(step===7||step===4)?openPack(s,step===7?'gourmet':'snack'):null;let energyGain=Math.min(MAX-s.energy,30);s.energy+=energyGain;if(s.energy===MAX)s.lastEnergy=now;return {ok:true,kind:'reward',pack,msg:'Day '+s.streak+' streak! +'+r.coins+' coins'+(r.gems?' · +'+r.gems+' gems':'')+(energyGain?' · +'+energyGain+' energy':'')}}

// ---- v4 reward engine: levels, card album, packs, boosters, sweet jar ----
const JAR=25;
function addEnergy(s,n){const before=s.energy;s.energy=Math.min(MAX*3,s.energy+n);if(s.energy>=MAX)s.lastEnergy=Date.now();return s.energy-before}
function levelNeed(l){return 3+Math.floor(l/2)}
function levelInfo(s){let t=total(s),l=1;while(t>=levelNeed(l)){t-=levelNeed(l);l++}return {level:l,have:t,need:levelNeed(l)}}
function level(s){return levelInfo(s).level}
function levelReward(l){return {coins:60+l*10,gems:3+Math.floor(l/10),energy:40,pack:'gourmet',booster:l%10===0?(l>=20?'rainbow':'twin'):l%5===0?(l>=10?'spoon':'star'):(l>=21&&l%7===0)?'turbo':null}}
const SET_NAMES=['Café Classics','Sweet South','Spice Routes','Eastern Lights','Big-City Treats','New World Bakes','Island Rhythms','Harbour Sweets','Old Town Treasures','Grand Finale'];
const CARDS=[],SETS=[];
CITY_ROUTE.slice(0,40).forEach((city,ci)=>{const c=CITIES[city],p=Math.floor(ci/4),k=ci%4;if(!SETS[p])SETS[p]={name:SET_NAMES[p]||'Page '+(p+1),cards:[],coins:200+p*60,gems:15+p*3,energy:60};
 const add=card=>{card.set=p;card.city=city;CARDS.push(card);SETS[p].cards.push(card.key)};
 add({key:city+'-view',kind:'place',stars:k<2?1:2,name:c.name});
 const t=c.bases[0]+5;add({key:city+'-treat',kind:'treat',item:t,stars:k===3?4:k<2?2:3,name:ITEMS[t].name});
 if(k===p%4){const g=c.bases[1]+5;add({key:city+'-gold',kind:'treat',gold:true,item:g,stars:5,name:ITEMS[g].name})}});
const CARD={};CARDS.forEach(c=>CARD[c.key]=c);
const ALBUM_PRIZE={coins:5000,gems:300,energy:300},GRAND_CHEST={energy:250,gems:150,star:3,twin:3};
const STAR_CHEST=100,SEASON_DAYS=10,SEASON_MS=SEASON_DAYS*864e5;
function newAlbum(now,season=1){return {v:2,season,start:now,cards:{},stars:0,sets:[],done:false,starChests:0}}
function albumSeason(s,now=Date.now()){const a=s.album;if(!a||a.v!==2||!a.cards||typeof a.cards!=='object'){s.album=newAlbum(now);return null}if(!Number.isFinite(a.start)||a.start>now)a.start=now;if(now-a.start>=SEASON_MS){const n=Math.floor((now-a.start)/SEASON_MS),prev={season:a.season,owned:Object.keys(a.cards).length,done:a.done};s.album=newAlbum(a.start+n*SEASON_MS,(a.season||1)+n);return prev}return null}
function seasonLeft(s,now=Date.now()){return Math.max(0,(s.album.start||now)+SEASON_MS-now)}
function pick(rand,list){return list[Math.floor(rand()*list.length)%list.length]}
function drawCard(rand,minStars=1){const w=[0,40,28,17,10,5];let r=rand()*w.slice(minStars).reduce((a,b)=>a+b,0),st=minStars;for(;st<5;st++){r-=w[st];if(r<0)break}const pool=CARDS.filter(c=>c.stars===st);return pick(rand,pool.length?pool:CARDS)}
function openPack(s,type='snack',rand=Math.random){
 albumSeason(s);const a=s.album,n=type==='gourmet'?4:2,cards=[],out={type,cards,sets:[],album:false,starChest:0};
 for(let i=0;i<n;i++){const c=drawCard(rand,type==='gourmet'&&i===n-1?3:1),had=a.cards[c.key]||0;a.cards[c.key]=had+1;if(had)a.stars+=c.stars;cards.push({key:c.key,isNew:!had,stars:c.stars})}
 SETS.forEach((set,i)=>{if(!a.sets.includes(i)&&set.cards.every(k=>a.cards[k])){a.sets.push(i);s.coins+=set.coins;s.gems+=set.gems;addEnergy(s,set.energy);s.boosters.star++;out.sets.push(i)}});
 if(!a.done&&a.sets.length===SETS.length){a.done=true;s.coins+=ALBUM_PRIZE.coins;s.gems+=ALBUM_PRIZE.gems;addEnergy(s,ALBUM_PRIZE.energy+GRAND_CHEST.energy);s.gems+=GRAND_CHEST.gems;s.boosters.star+=GRAND_CHEST.star;s.boosters.twin+=GRAND_CHEST.twin;out.album=true}
 while(a.stars>=STAR_CHEST){a.stars-=STAR_CHEST;a.starChests++;out.starChest++;addEnergy(s,40);s.gems+=5;s.boosters.twin++}
 return out}
// ---- v6: points, stamp shop, weekly challenge, ready cells ----
const PACK_PRICES={snack:60,gourmet:150},TOKEN_BUY={cost:80,tokens:25};
function orderPoints(o){return 10+o.needs.reduce((n,[id,q])=>n+q*(ITEMS[id].level||1)*2,0)+(o.vip?25:0)}
function buyPack(s,type){const cost=PACK_PRICES[type];if(!cost)return {ok:false};if((s.points||0)<cost)return {ok:false,msg:'You need '+cost+' points. Every delivered order earns points.'};s.points-=cost;return {ok:true,kind:'reward',pack:openPack(s,type),msg:'Stamp pack opened! −'+cost+' points'}}
const WEEKLY=[{need:30,energy:30,gems:5},{need:70,energy:40,gems:8},{need:120,pack:'snack',gems:5},{need:180,energy:60,gems:12},{need:250,gems:20,star:1},{need:340,energy:80,gems:25},{need:440,pack:'gourmet',gems:20},{need:560,energy:100,gems:30},{need:700,energy:120,gems:40,twin:1},{need:850,energy:250,gems:100,star:2,twin:2,spoon:1,chest:true}];
function weekStart(now=Date.now()){const d=new Date(now);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()}
function weekKey(now=Date.now()){const d=new Date(weekStart(now));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function weekLeft(now=Date.now()){const d=new Date(weekStart(now));d.setDate(d.getDate()+7);return Math.max(0,d.getTime()-now)}
function weeklyState(s,now=Date.now()){const w=weekKey(now);if(!s.weekly||s.weekly.week!==w||!Number.isInteger(s.weekly.tokens))s.weekly={week:w,tokens:0,claimed:0};return s.weekly}
function weeklyAdd(s,n,now=Date.now()){const w=weeklyState(s,now),got=[];w.tokens+=n;while(w.claimed<WEEKLY.length&&w.tokens>=WEEKLY[w.claimed].need){const r=WEEKLY[w.claimed];if(r.energy)addEnergy(s,r.energy);if(r.gems)s.gems+=r.gems;grantBoosters(s,r);got.push({i:w.claimed,r,pack:r.pack&&s.album?openPack(s,r.pack):null});w.claimed++}return got}
function buyTokens(s){if((s.points||0)<TOKEN_BUY.cost)return {ok:false,msg:'You need '+TOKEN_BUY.cost+' points.'};s.points-=TOKEN_BUY.cost;const weekly=weeklyAdd(s,TOKEN_BUY.tokens);return {ok:true,kind:'reward',weekly,msg:'+'+TOKEN_BUY.tokens+' festival sweets for the weekly challenge!'}}
function readyCells(s){const out=[];(s.orders||[]).forEach((_,slot)=>{if(!canDeliver(s,slot))return;const used=new Set();for(const [id,n] of catalog(s)[s.orders[slot]].needs){let k=0;s.board.forEach((x,i)=>{if(x===id&&k<n&&!used.has(i)){used.add(i);k++}})}used.forEach(i=>{if(!out.includes(i))out.push(i)})});return out}
function levelUps(s){const out=[];while(level(s)>s.lvlClaimed){s.lvlClaimed++;const r=levelReward(s.lvlClaimed);s.coins+=r.coins;s.gems+=r.gems;addEnergy(s,r.energy);if(r.booster)s.boosters[r.booster]=(s.boosters[r.booster]||0)+1;out.push({level:s.lvlClaimed,reward:r,pack:openPack(s,r.pack)})}return out}
function jarNeed(s){return hasPerk(s,'maldives')?20:JAR}
function jarAdd(s){s.jar=(s.jar||0)+1;if(s.jar>=jarNeed(s)){s.jar=0;addEnergy(s,20);return true}return false}
function useStar(s,i){const id=s.board[i],it=ITEMS[id];if(!s.boosters.star)return {ok:false,msg:'No Sugar Stars left. Earn them from levels and album sets.'};if(!it||it.generator||it.crate||it.level>=6)return {ok:false,msg:'Select a treat below level 6.'};s.boosters.star--;s.board[i]=id+1;discover(s,id+1);return {ok:true,kind:'merge',index:i,msg:'Sugar Star! '+ITEMS[id+1].name}}
function useTwin(s,i){const id=s.board[i],it=ITEMS[id];if(!s.boosters.twin)return {ok:false,msg:'No Twin Whisks left. Earn them from levels and star chests.'};if(!it||it.generator||it.crate)return {ok:false,msg:'Select a treat to copy.'};const e=s.board.indexOf(null);if(e<0)return {ok:false,msg:'Make room on your table first.'};s.boosters.twin--;s.board[e]=id;return {ok:true,kind:'generate',index:e,from:i,msg:'Twin Whisk! Another '+it.name}}

// ---- v7: power boosters, shop, seasonal events ----
const BOOSTERS={star:{icon:'★',name:'Sugar Star',desc:'Upgrade the selected treat +1 level',unlock:1,gems:20},twin:{icon:'♊\uFE0F',name:'Twin Whisk',desc:'Copy the selected treat',unlock:1,gems:25},spoon:{icon:'🥄',name:'Golden Spoon',desc:'Upgrade the selected treat +2 levels',unlock:8,gems:45},rainbow:{icon:'🌈',name:'Rainbow Sprinkles',desc:'Upgrade EVERY copy of the selected treat on the table +1 level',unlock:15,gems:80},turbo:{icon:'🔥',name:'Turbo Oven',desc:'All generator taps are free for 10 minutes',unlock:22,gems:120}};
const TURBO_MS=10*60*1000;
function grantBoosters(s,r){for(const k of Object.keys(BOOSTERS))if(r[k])s.boosters[k]=(s.boosters[k]||0)+r[k]}
function boosterLocked(s,k){return level(s)<BOOSTERS[k].unlock}
function useBooster(s,k,i,now=Date.now()){const b=BOOSTERS[k];if(!b)return {ok:false};if(k==='star')return useStar(s,i);if(k==='twin')return useTwin(s,i);if(boosterLocked(s,k))return {ok:false,msg:b.name+' unlocks at level '+b.unlock+'.'};if(!s.boosters[k])return {ok:false,msg:'No '+b.name+' left. Win more in events, the weekly challenge, level-ups or the shop.'};
 if(k==='turbo'){s.boosters.turbo--;s.turboUntil=Math.max(now,s.turboUntil||0)+TURBO_MS;return {ok:true,kind:'reward',msg:'🔥 Turbo Oven! Free generator taps for 10 minutes.'}}
 const id=s.board[i],it=ITEMS[id];if(!it||it.generator||it.crate||it.level>=6)return {ok:false,msg:'Select a treat below level 6.'};
 if(k==='spoon'){s.boosters.spoon--;const to=Math.min(id+2,id+(6-it.level));for(let x=id+1;x<=to;x++)discover(s,x);s.board[i]=to;return {ok:true,kind:'merge',index:i,msg:'🥄 Golden Spoon! '+ITEMS[to].name}}
 if(k==='rainbow'){s.boosters.rainbow--;const cells=[];s.board.forEach((x,j)=>{if(x===id){s.board[j]=id+1;cells.push(j)}});discover(s,id+1);return {ok:true,kind:'merge',index:i,cells,msg:'🌈 Rainbow Sprinkles! '+cells.length+' × '+ITEMS[id+1].name}}
 return {ok:false}}
function turboLeft(s,now=Date.now()){return Math.max(0,(s.turboUntil||0)-now)}
// Shop: everything is bought with in-game currencies (no real money).
const SHOP={energy:[{id:'e25',energy:25,coins:120},{id:'e50',energy:50,gems:5},{id:'e100',energy:100,gems:9},{id:'e250',energy:250,gems:20}],
 coins:[{id:'c500',coins:500,gems:20},{id:'c1500',coins:1500,gems:50},{id:'c4000',coins:4000,gems:120}],
 gems:[{id:'g10',gems:10,coins:600},{id:'g30',gems:30,coins:1600},{id:'g80',gems:80,coins:4000}],
 envelopes:[{id:'p1',pack:'snack',gems:15},{id:'p2',pack:'gourmet',gems:40},{id:'p3',pack:'snack',points:60},{id:'p4',pack:'gourmet',points:150},{id:'p5',pack:'snack',coins:900}],
 boosters:Object.keys(BOOSTERS).map(k=>({id:'b'+k,booster:k,gems:BOOSTERS[k].gems}))};
const FREE_GIFT_MS=4*3600*1000,FREE_GIFT={gems:3,coins:60,energy:15};
function shopCost(sec,o){if(sec==='gems')return ['coins',o.coins];if(sec==='coins')return ['gems',o.gems];if(o.points)return ['points',o.points];if(o.coins&&sec!=='coins')return ['coins',o.coins];return ['gems',o.gems]}
function buy(s,sec,id,now=Date.now()){const o=(SHOP[sec]||[]).find(x=>x.id===id);if(!o)return {ok:false};const [cur,cost]=shopCost(sec,o);if((s[cur]||0)<cost)return {ok:false,msg:'Not enough '+cur+'.'};
 if(o.booster&&boosterLocked(s,o.booster))return {ok:false,msg:BOOSTERS[o.booster].name+' unlocks at level '+BOOSTERS[o.booster].unlock+'.'};
 s[cur]-=cost;const out={ok:true,kind:'reward'};
 if(sec==='energy'){addEnergy(s,o.energy);out.msg='+'+o.energy+' energy!'}
 else if(sec==='coins'){s.coins+=o.coins;out.msg='+'+o.coins+' coins!'}
 else if(sec==='gems'){s.gems+=o.gems;out.msg='+'+o.gems+' gems!'}
 else if(o.pack){out.pack=openPack(s,o.pack);out.msg='Stamp envelope opened!'}
 else if(o.booster){s.boosters[o.booster]=(s.boosters[o.booster]||0)+1;out.msg='+1 '+BOOSTERS[o.booster].name+'!'}
 return out}
function freeGiftLeft(s,now=Date.now()){return Math.max(0,(s.freeGift||0)+FREE_GIFT_MS-now)}
function claimFreeGift(s,now=Date.now()){if(freeGiftLeft(s,now))return {ok:false,msg:'Your next free gift is not ready yet.'};s.freeGift=now;s.gems+=FREE_GIFT.gems;s.coins+=FREE_GIFT.coins;addEnergy(s,FREE_GIFT.energy);return {ok:true,kind:'reward',msg:'Free gift! +'+FREE_GIFT.gems+' gems · +'+FREE_GIFT.coins+' coins · +'+FREE_GIFT.energy+' energy'}}
// Seasonal events (local dates). Easter covers both Western and Orthodox Easter.
function westernEaster(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;return new Date(y,mo-1,da)}
function orthodoxEaster(y){const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,mo=Math.floor((d+e+114)/31),da=(d+e+114)%31+1;return new Date(y,mo-1,da+13)}
const DAY=864e5;
const EVENTS=[
 {id:'christmas',name:'Christmas Celebration',icon:'🎄',token:'🍪',tokens:'gingerbread cookies',deco:'❄',greet:'Merry Christmas!',win:y=>[new Date(y,11,1),new Date(y+1,0,8)]},
 {id:'valentine',name:"Valentine's Sweethearts",icon:'💝',token:'💖',tokens:'sweet hearts',deco:'💗',greet:'Happy Valentine’s Day!',win:y=>[new Date(y,1,7),new Date(y,1,16)]},
 {id:'martisor',name:'Mărțișor Spring Festival',icon:'🌸',token:'🎀',tokens:'Mărțișor ribbons',deco:'🌸',greet:'Happy spring!',win:y=>[new Date(y,2,1),new Date(y,2,10)]},
 {id:'easter',name:'Easter Egg Hunt',icon:'🐣',token:'🥚',tokens:'painted eggs',deco:'🥚',greet:'Happy Easter!',win:y=>{const w=westernEaster(y),o=orthodoxEaster(y);return [new Date(Math.min(w,o)-7*DAY),new Date(Math.max(w,o)+3*DAY)]}},
 {id:'summer',name:'Summer Ice-Cream Party',icon:'🏖',token:'🍦',tokens:'ice creams',deco:'☀',greet:'Happy summer!',win:y=>[new Date(y,6,15),new Date(y,7,16)]},
 {id:'halloween',name:'Halloween Treats',icon:'🎃',token:'🍭',tokens:'spooky lollipops',deco:'🦇',greet:'Happy Halloween!',win:y=>[new Date(y,9,20),new Date(y,10,3)]}];
const EVENT_TRACK=[{need:20,energy:40,gems:5},{need:50,coins:300,gems:8},{need:90,pack:'snack',star:1},{need:140,energy:80,gems:15},{need:200,spoon:1,gems:20},{need:270,pack:'gourmet',energy:100,twin:1},{need:350,rainbow:1,gems:40},{need:450,energy:300,gems:150,turbo:1,spoon:2,chest:true}];
let eventOverride=null;
function setEventOverride(id){eventOverride=EVENTS.find(e=>e.id===id)?id:null}
function currentEvent(now=Date.now()){const d=new Date(now),y=d.getFullYear();if(eventOverride){const e=EVENTS.find(x=>x.id===eventOverride);return {...e,key:e.id+'-preview',ends:now+7*DAY}}for(const e of EVENTS)for(const yy of [y-1,y]){const [a,b]=e.win(yy);if(now>=+a&&now<+b)return {...e,key:e.id+'-'+yy,ends:+b}}return null}
function nextEvent(now=Date.now()){const y=new Date(now).getFullYear();let best=null;for(const e of EVENTS)for(const yy of [y,y+1]){const [a]=e.win(yy);if(+a>now&&(!best||+a<best.starts))best={...e,starts:+a}}return best}
function eventState(s,now=Date.now()){const e=currentEvent(now);if(!e)return null;if(!s.event||s.event.key!==e.key||!Number.isInteger(s.event.tokens))s.event={key:e.key,tokens:0,claimed:0};return s.event}
function eventAdd(s,n,now=Date.now()){const ev=eventState(s,now);if(!ev||!s.boosters)return [];const got=[];ev.tokens+=n;while(ev.claimed<EVENT_TRACK.length&&ev.tokens>=EVENT_TRACK[ev.claimed].need){const r=EVENT_TRACK[ev.claimed];if(r.energy)addEnergy(s,r.energy);if(r.gems)s.gems+=r.gems;if(r.coins)s.coins+=r.coins;grantBoosters(s,r);got.push({i:ev.claimed,r,pack:r.pack&&s.album?openPack(s,r.pack):null});ev.claimed++}return got}
const moveV6=move,deliverV6=deliver;
move=function(s,from,to){const r=moveV6(s,from,to);if(r.ok&&r.merged)r.event=eventAdd(s,r.tokens||1);return r};
deliver=function(s,slot,now=Date.now(),rand=Math.random){const vip=s.orders&&catalog(s)[s.orders[slot]]?.vip;const r=deliverV6(s,slot,now,rand);if(r.ok)r.event=eventAdd(s,6+(vip?6:0),now);return r};

// ---- v8: 5 orders, Gold machine, item discoveries, machine eras, mystery destinations ----
const ORDER_SLOTS=5;
function key0(s,ch){return ch===s?s.city:Object.keys(s.chapters).find(k=>s.chapters[k]===ch)}
function fixOrders(ch,city){const c=CITIES[city];if(!c||!Array.isArray(ch.orders))return;while(ch.orders.length<ORDER_SLOTS){ch.orders.push(ch.nextOrder%c.baseLen);ch.nextOrder++}}
const GOLD_LEVEL=5,GOLD_EVERY=30*60*1000,GOLD_BATCH=4,GOLD_CAP=8,DIAMOND_ENERGY=100;
function goldUnlocked(s){return level(s)>=GOLD_LEVEL}
function goldRegen(s,now=Date.now()){const g=s.gold;if(!g)return;if(g.pieces>=GOLD_CAP){g.last=now;return}const n=Math.floor((now-g.last)/GOLD_EVERY);if(n>0){g.pieces=Math.min(GOLD_CAP,g.pieces+n*GOLD_BATCH);g.last=g.pieces>=GOLD_CAP?now:g.last+n*GOLD_EVERY}}
function goldLeft(s,now=Date.now()){const g=s.gold;if(!g)return 0;goldRegen(s,now);return g.pieces>=GOLD_CAP?0:Math.max(0,g.last+GOLD_EVERY-now)}
function ensureGold(s,now=Date.now()){if(!goldUnlocked(s))return false;let fresh=false;if(!s.gold||!Number.isFinite(s.gold.pieces)){s.gold={pieces:GOLD_BATCH,last:now,rings:0};fresh=true}if(!s.board.includes(GOLD_GEN)){const i=s.board.indexOf(null);if(i>=0){s.board[i]=GOLD_GEN;return true}}return fresh}
function goldTap(s,i,now=Date.now(),rand=Math.random){goldRegen(s,now);const g=s.gold;if(!g||!g.pieces)return {ok:false,gold:true,msg:'The Gold machine is recharging. +'+GOLD_BATCH+' gold every 30 minutes.'};
 const empty=s.board.map((v,j)=>v===null?j:-1).filter(j=>j>=0).sort((a,b)=>Math.abs(a%COLS-i%COLS)+Math.abs(Math.floor(a/COLS)-Math.floor(i/COLS))-(Math.abs(b%COLS-i%COLS)+Math.abs(Math.floor(b/COLS)-Math.floor(i/COLS))));if(!empty.length)return {ok:false,msg:'Table full. Merge or sell a treat.'};
 const r=rand(),id=r<.08?803:r<.3?802:801;if(g.pieces>=GOLD_CAP)g.last=now;g.pieces--;s.board[empty[0]]=id;discover(s,id);return {ok:true,index:empty[0],id,kind:id>801?'merge':'generate',gold:true,msg:'✨ '+ITEMS[id].name+'! ('+g.pieces+' left)'}}
const generateV7=generate;generate=function(s,i,now=Date.now(),rand=Math.random){if(s.board[i]===GOLD_GEN)return goldTap(s,i,now,rand);return generateV7(s,i,now,rand)};
const sellV7=sell;sell=function(s,i){const id=s.board[i],it=ITEMS[id];if(id===GOLD_GEN)return {ok:false,msg:'The Gold machine stays with you.'};if(it?.gold){s.board[i]=null;if(id===DIAMOND){addEnergy(s,DIAMOND_ENERGY);s.gold.rings=(s.gold.rings||0)+1;return {ok:true,kind:'reward',energy:DIAMOND_ENERGY,msg:'💍 Diamond ring sold for '+DIAMOND_ENERGY+' energy!'}}const coins=it.level*15;s.coins+=coins;return {ok:true,kind:'sell',msg:'Sold for '+coins+' coins.'}}return sellV7(s,i)};
function goldGuard(f){return function(s,k,i,...rest){const idx=typeof k==='number'?k:i;if(ITEMS[s.board[idx]]?.gold)return {ok:false,msg:'Jewellery is made only by the Gold machine. Merge it to reach the diamond ring!'};return f(s,k,i,...rest)}}
useStar=goldGuard(useStar);useTwin=goldGuard(useTwin);magicWhisk=goldGuard(magicWhisk);useBooster=goldGuard(useBooster);
// Item discoveries: every item found anywhere gives 1 gem, claimed once.
const COLLECTIBLE=Object.keys(ITEMS).map(Number).filter(id=>!ITEMS[id].generator&&!ITEMS[id].crate);
let NEWLY=[];
const discoverV7=discover;discover=function(s,id){discoverV7(s,id);if(s.found&&ITEMS[id]&&!ITEMS[id].generator&&!ITEMS[id].crate&&!(id in s.found)){s.found[id]=0;NEWLY.push(id)}};
function takeNewDiscoveries(){const a=NEWLY;NEWLY=[];return a}
function initFound(s){if(s.found&&typeof s.found==='object')return;s.found={};for(const ch of [s,...Object.values(s.chapters||{})])for(const id of ch.discovered||[])if(ITEMS[id]&&!ITEMS[id].generator&&!ITEMS[id].crate)s.found[id]=0;for(const x of s.board)if(ITEMS[x]?.gold&&!ITEMS[x].generator)s.found[x]=0}
function discoveryStats(s){const f=s.found||{},ids=Object.keys(f);return {total:COLLECTIBLE.length,found:ids.length,undiscovered:COLLECTIBLE.length-ids.length,rewards:ids.filter(k=>f[k]===0).length}}
function claimDiscovery(s,id){if(!s.found||s.found[id]!==0)return {ok:false,msg:'Nothing to claim.'};s.found[id]=1;s.gems+=1;return {ok:true,kind:'reward',msg:'+1 gem for discovering '+ITEMS[id].name+'!'}}
function claimAllDiscoveries(s){if(!s.found)return {ok:false};let n=0;for(const k in s.found)if(s.found[k]===0){s.found[k]=1;n++}if(!n)return {ok:false,msg:'No discovery rewards waiting.'};s.gems+=n;return {ok:true,kind:'reward',msg:'+'+n+' gems from Item Discoveries!'}}
// Machine eras: every 10 cities the machines change (3 city machines + the Gold machine at most).
const ERA_MACHINES=[['Sweet machine','Candy cart','Treat jar'],['Pastry oven','Dough mixer','Pastry press'],['Gelato machine','Cream churner','Sundae station'],['Chocolate press','Cocoa grinder','Truffle maker'],['Waffle iron','Crêpe griddle','Pancake stacker'],['Cake mixer','Frosting gun','Layer oven'],['Cookie press','Biscuit oven','Sprinkle shaker'],['Candy-floss machine','Lollipop twister','Fudge kettle']];
function eraOf(city){const c=CITIES[city];if(!c)return 0;let k=city;if(c.vacation){k=prevCity(city)||city}const n=CITIES[k].num;return Math.max(0,Math.floor(n/10))}
function eraMachines(era){const m=ERA_MACHINES[era%ERA_MACHINES.length];return era>=ERA_MACHINES.length?m.map(x=>'Golden '+x.toLowerCase()):m}
for(const key of ROUTE){const c=CITIES[key],e=eraOf(key);c.era=e;eraMachines(e).forEach((n,j)=>{if(ITEMS[c.gens[j]])ITEMS[c.gens[j]].name=n})}
function visited(s,city){return s.city===city||!!s.chapters[city]||complete(s,city)}
const freshV7=fresh;fresh=function(now=Date.now()){const s=freshV7(now);initFound(s);s.eraSeen=0;return s};
const upgradeV7=upgrade;upgrade=function(s){upgradeV7(s);initFound(s);if(!Number.isInteger(s.eraSeen))s.eraSeen=eraOf(s.city);if(!Number.isInteger(s.goldOrderN))s.goldOrderN=0;ensureGold(s);if(s.gold)goldRegen(s);return s};
const travelV7=travel;travel=function(s,city){const r=travelV7(s,city);if(r.ok&&r.kind){ensureGold(s);const e=eraOf(city);if(e>(s.eraSeen||0)){r.newEra={era:e,old:eraMachines(e-1),now:eraMachines(e)};s.eraSeen=e}}return r};
const deliverV7=deliver;deliver=function(s,slot,now=Date.now(),rand=Math.random){const r=deliverV7(s,slot,now,rand);if(!r.ok)return r;const placed=ensureGold(s,now);if(placed&&s.board.includes(GOLD_GEN))r.goldUnlocked=true;const c=CITIES[s.city];if(s.gold&&!s.orders.some(x=>x>=c.baseLen)&&rand()<.25){s.orders[slot]=c.baseLen+(s.goldOrderN++%(c.catalog.length-c.baseLen))}return r};
const moveV7=move;move=function(s,from,to){const r=moveV7(s,from,to);if(r.ok&&r.merged&&r.id===DIAMOND)r.diamond=true;return r};
root.SweetModel={ORDER_SLOTS,GOLD_GEN,GOLD_IDS,DIAMOND,GOLD_LEVEL,GOLD_EVERY,GOLD_BATCH,GOLD_CAP,DIAMOND_ENERGY,goldUnlocked,goldRegen,goldLeft,ensureGold,COLLECTIBLE,takeNewDiscoveries,discoveryStats,claimDiscovery,claimAllDiscoveries,ERA_MACHINES,eraOf,eraMachines,visited,BOOSTERS,TURBO_MS,grantBoosters,boosterLocked,useBooster,turboLeft,SHOP,shopCost,buy,FREE_GIFT,FREE_GIFT_MS,freeGiftLeft,claimFreeGift,westernEaster,orthodoxEaster,EVENTS,EVENT_TRACK,setEventOverride,currentEvent,nextEvent,eventState,eventAdd,GRAND_CHEST,SEASON_DAYS,SEASON_MS,albumSeason,seasonLeft,PACK_PRICES,TOKEN_BUY,orderPoints,buyPack,WEEKLY,weekKey,weekLeft,weeklyState,weeklyAdd,buyTokens,readyCells,CITY_ROUTE,CRATE,PERKS,POSTCARD,hasPerk,regenMs,jarNeed,prevCity,openCrates,crates,orderCoins,claimPostcard,levelInfo,levelNeed,JAR,addEnergy,level,levelReward,CARDS,CARD,SETS,ALBUM_PRIZE,STAR_CHEST,openPack,levelUps,jarAdd,useStar,useTwin,FACTS,RUSH,LUCKY,isRush,rushLeft,dailyReward,streakStep,COLS,ROWS,SIZE,PREMIUM_PRODUCTS,enablePremiumDemo,expressEnergy,magicWhisk,signatureOrders,canSignature,deliverSignature,restorePantry,ITEMS,ORDERS,ROME,CITIES,ROUTE,recipesFound,complete,nextCity,upgrade,missionState,MISSIONS,claimMission,decorate,KEY,OLD_KEY,MAX,REGEN,fresh,valid,migrate,regen,generate,move,amount,catalog,canDeliver,deliver,sell,refill,count,total,available,travel,chests,chest,day,daily};
if(typeof module!=='undefined')module.exports=root.SweetModel;
})(typeof globalThis!=='undefined'?globalThis:window);
