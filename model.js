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
const KEY='sweet-passport-save-v2', OLD_KEY='sweet-passport-save-v1', MAX=100, REGEN=60000;
function chapter(city){let c=CITIES[city],a=c.bases[0],b=c.bases[1];let board=Array(63).fill(null);[[8,c.gens[0]],[12,c.gens[1]],[15,a],[16,a],[19,b],[20,b],[23,a+1],[26,b+1],[30,a],[32,b]].forEach(([i,id])=>board[i]=id);return {board,completed:0,orders:[0,1,2],nextOrder:3,discovered:[a,a+1,b,b+1,...c.gens]}}
function fresh(now=Date.now()){return {...chapter('paris'),city:'paris',chapters:{},energy:100,coins:120,gems:12,lastEnergy:now,merges:0,claimedChests:0,daily:'',sound:true}}
function validChapter(s,city){let c=CITIES[city];return !!(s&&c&&Array.isArray(s.board)&&s.board.length===63&&s.board.every(x=>x===null||(ITEMS[x]&&c.chains.includes(ITEMS[x].chain)))&&c.gens.every(g=>s.board.filter(x=>x===g).length===1)&&Number.isInteger(s.completed)&&s.completed>=0&&Number.isInteger(s.nextOrder)&&s.nextOrder>=3&&Array.isArray(s.orders)&&s.orders.length===3&&s.orders.every(x=>Number.isInteger(x)&&c.catalog[x])&&Array.isArray(s.discovered))}
function valid(s){return !!(s&&validChapter(s,s.city)&&s.chapters&&Object.entries(s.chapters).every(([city,ch])=>city!==s.city&&validChapter(ch,city))&&['energy','coins','gems','lastEnergy','merges','claimedChests'].every(k=>Number.isFinite(s[k])&&s[k]>=0)&&s.energy<=MAX&&typeof s.sound==='boolean'&&typeof s.daily==='string')}
function migrate(old,now=Date.now()){let s=fresh(now);if(!validChapter(old,'paris'))return s;for(let key of ['board','completed','orders','nextOrder','discovered','energy','coins','gems','lastEnergy'])if(old[key]!==undefined)s[key]=old[key];return valid(s)?s:fresh(now)}
function regen(s,now=Date.now()){if(s.energy>=MAX){s.lastEnergy=now;return false}let add=Math.max(0,Math.floor((now-s.lastEnergy)/REGEN));if(!add)return false;s.energy=Math.min(MAX,s.energy+add);s.lastEnergy=s.energy===MAX?now:s.lastEnergy+add*REGEN;return true}
function discover(s,id){if(!s.discovered.includes(id))s.discovered.push(id)}
function generate(s,i,now=Date.now()){regen(s,now);let it=ITEMS[s.board[i]];if(!it?.generator)return {ok:false,msg:'Choose a generator.'};if(!s.energy)return {ok:false,msg:'Out of energy! Refill or wait.'};let empty=s.board.map((v,j)=>v===null?j:-1).filter(j=>j>=0).sort((a,b)=>Math.abs(a%7-i%7)+Math.abs(Math.floor(a/7)-Math.floor(i/7))-(Math.abs(b%7-i%7)+Math.abs(Math.floor(b/7)-Math.floor(i/7))));if(!empty.length)return {ok:false,msg:'Table full. Merge or sell a treat.'};if(s.energy===MAX)s.lastEnergy=now;s.energy--;s.board[empty[0]]=it.generator;discover(s,it.generator);return {ok:true,index:empty[0],id:it.generator,kind:'generate',msg:'Fresh '+ITEMS[it.generator].name+'!'}}
function move(s,from,to){if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=63||to>=63||from===to||s.board[from]===null)return {ok:false};let a=s.board[from],b=s.board[to];if(a===b&&!ITEMS[a].generator&&ITEMS[a].level<6){s.board[from]=null;s.board[to]=a+1;discover(s,a+1);s.merges++;return {ok:true,merged:true,id:a+1,index:to,kind:'merge',msg:'Sweet! '+ITEMS[a+1].name+'!'}}if(b===null||a!==b){s.board[to]=a;s.board[from]=b;return {ok:true,kind:'move'}}return {ok:false,msg:'This treat is at its maximum level.'}}
function amount(s,id){return s.board.filter(x=>x===id).length}
function catalog(s){return CITIES[s.city].catalog}
function canDeliver(s,slot){let order=catalog(s)[s.orders[slot]];return !!order&&order.needs.every(([id,n])=>amount(s,id)>=n)}
function count(s,city){return s.city===city?s.completed:s.chapters[city]?.completed||0}
function total(s){return count(s,'paris')+count(s,'rome')}
function deliver(s,slot){if(!canDeliver(s,slot))return {ok:false,msg:'You still need a few treats.'};let o=catalog(s)[s.orders[slot]];for(let [id,n] of o.needs)for(let k=0;k<n;k++)s.board[s.board.indexOf(id)]=null;s.coins+=o.coins;s.gems+=o.gems;s.completed++;s.orders[slot]=s.nextOrder%catalog(s).length;s.nextOrder++;return {ok:true,kind:'deliver',stamp:s.completed===10,msg:'Delivered! +'+o.coins+' coins · +'+o.gems+' gems'}}
function sell(s,i){let id=s.board[i];if(!id||ITEMS[id].generator)return {ok:false};let coins=ITEMS[id].level*2;s.board[i]=null;s.coins+=coins;return {ok:true,kind:'sell',msg:'Sold for '+coins+' coins.'}}
function refill(s,now=Date.now(),currency='gems'){regen(s,now);if(s.energy===MAX)return {ok:false,msg:'Energy is already full.'};let cost=currency==='coins'?120:5,qty=currency==='coins'?25:50;if(!['coins','gems'].includes(currency)||s[currency]<cost)return {ok:false,msg:'Not enough '+currency+'.'};s[currency]-=cost;s.energy=Math.min(MAX,s.energy+qty);if(s.energy===MAX)s.lastEnergy=now;return {ok:true,kind:'reward',msg:'Energy replenished!'}}
function snapshot(s){let {board,completed,orders,nextOrder,discovered}=s;return {board,completed,orders,nextOrder,discovered}}
function available(s,city){return city==='paris'||(city==='rome'&&count(s,'paris')>=10)}
function travel(s,city){if(!CITIES[city]||!available(s,city))return {ok:false,msg:'Earn the Paris stamp first.'};if(s.city===city)return {ok:true};s.chapters[s.city]=snapshot(s);let next=s.chapters[city]||chapter(city);delete s.chapters[city];Object.assign(s,next,{city});return {ok:true,kind:'reward',msg:'Welcome to '+CITIES[city].name+'!'}}
function chests(s){return Math.max(0,Math.floor(total(s)/3)-s.claimedChests)}
function chest(s){if(!chests(s))return {ok:false,msg:'Deliver three orders to earn a chest.'};s.claimedChests++;s.coins+=75;s.gems+=3;let energyGain=Math.min(MAX-s.energy,15);s.energy+=energyGain;if(s.energy===MAX)s.lastEnergy=Date.now();return {ok:true,kind:'reward',msg:'Chest opened! +75 coins, +3 gems'+(energyGain?' · +'+energyGain+' energy':'')}}
function day(now=Date.now()){return new Date(now).toISOString().slice(0,10)}
function daily(s,now=Date.now()){if(s.daily===day(now))return {ok:false,msg:'Come back tomorrow!'};s.daily=day(now);s.coins+=60;let energyGain=Math.min(MAX-s.energy,30);s.energy+=energyGain;if(s.energy===MAX)s.lastEnergy=now;return {ok:true,kind:'reward',msg:'Daily gift! +60 coins'+(energyGain?' · +'+energyGain+' energy':'')}}
root.SweetModel={ITEMS,ORDERS,ROME,CITIES,KEY,OLD_KEY,MAX,REGEN,fresh,valid,migrate,regen,generate,move,amount,catalog,canDeliver,deliver,sell,refill,count,total,available,travel,chests,chest,day,daily};
if(typeof module!=='undefined')module.exports=root.SweetModel;
})(typeof globalThis!=='undefined'?globalThis:window);
