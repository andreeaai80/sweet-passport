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
const KEY='sweet-passport-save-v1', MAX=100, REGEN=60000;
function fresh(now=Date.now()){let board=Array(63).fill(null);[[8,90],[12,91],[15,1],[16,1],[19,11],[20,11],[23,2],[26,12],[30,1],[32,11]].forEach(([i,id])=>board[i]=id);return {board,energy:100,coins:120,gems:12,completed:0,orders:[0,1,2],nextOrder:3,discovered:[1,2,11,12,90,91],lastEnergy:now};}
function valid(s){return s&&Array.isArray(s.board)&&s.board.length===63&&s.board.every(x=>x===null||Object.hasOwn(ITEMS,x))&&s.board.filter(x=>x===90).length===1&&s.board.filter(x=>x===91).length===1&&['energy','coins','gems','completed','nextOrder','lastEnergy'].every(k=>Number.isFinite(s[k])&&s[k]>=0)&&s.energy<=MAX&&Array.isArray(s.orders)&&s.orders.length===3&&s.orders.every(x=>Number.isInteger(x)&&ORDERS[x])&&Array.isArray(s.discovered);}
function regen(s,now=Date.now()){if(s.energy>=MAX){s.lastEnergy=now;return false}let add=Math.max(0,Math.floor((now-s.lastEnergy)/REGEN));if(!add)return false;s.energy=Math.min(MAX,s.energy+add);s.lastEnergy=s.energy===MAX?now:s.lastEnergy+add*REGEN;return true;}
function discover(s,id){if(!s.discovered.includes(id))s.discovered.push(id)}
function generate(s,i,now=Date.now()){regen(s,now);let id=s.board[i],item=ITEMS[id];if(!item?.generator)return {ok:false,msg:'Choose a generator.'};if(!s.energy)return {ok:false,msg:'Out of energy! Refill or wait.'};let empty=s.board.map((v,j)=>v===null?j:-1).filter(j=>j>=0).sort((a,b)=>Math.abs(a%7-i%7)+Math.abs(Math.floor(a/7)-Math.floor(i/7))-(Math.abs(b%7-i%7)+Math.abs(Math.floor(b/7)-Math.floor(i/7))));if(!empty.length)return {ok:false,msg:'Your table is full. Merge or sell a treat.'};if(s.energy===MAX)s.lastEnergy=now;s.energy--;s.board[empty[0]]=item.generator;discover(s,item.generator);return {ok:true,index:empty[0],id:item.generator,msg:item.name+' · −1 energy'};}
function move(s,from,to){if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=63||to>=63||from===to||s.board[from]===null)return {ok:false};let a=s.board[from],b=s.board[to];if(a===b&&!ITEMS[a].generator&&ITEMS[a].level<6){s.board[from]=null;s.board[to]=a+1;discover(s,a+1);return {ok:true,merged:true,id:a+1,msg:'New '+ITEMS[a+1].name+'!'};}if(b===null||a!==b){s.board[to]=a;s.board[from]=b;return {ok:true};}return {ok:false,msg:'This treat is already at its maximum level.'};}
function amount(s,id){return s.board.filter(x=>x===id).length}
function canDeliver(s,slot){let order=ORDERS[s.orders[slot]];return !!order&&order.needs.every(([id,n])=>amount(s,id)>=n)}
function deliver(s,slot){if(!canDeliver(s,slot))return {ok:false,msg:'You still need a few treats.'};let order=ORDERS[s.orders[slot]];for(let [id,n] of order.needs)for(let k=0;k<n;k++)s.board[s.board.indexOf(id)]=null;s.coins+=order.coins;s.gems+=order.gems;s.completed++;s.orders[slot]=s.nextOrder%ORDERS.length;s.nextOrder++;return {ok:true,msg:'Order delivered! +'+order.coins+' coins · +'+order.gems+' gems'};}
function sell(s,i){let id=s.board[i];if(!id||ITEMS[id].generator)return {ok:false};let coins=ITEMS[id].level*2;s.board[i]=null;s.coins+=coins;return {ok:true,msg:'Sold for '+coins+' coins.'}}
function refill(s,now=Date.now()){regen(s,now);if(s.energy===MAX)return {ok:false,msg:'Energy is already full.'};if(s.gems<5)return {ok:false,msg:'You need 5 gems.'};s.gems-=5;s.energy=Math.min(MAX,s.energy+50);if(s.energy===MAX)s.lastEnergy=now;return {ok:true,msg:'+50 energy'}}
root.SweetModel={ITEMS,ORDERS,KEY,MAX,REGEN,fresh,valid,regen,generate,move,amount,canDeliver,deliver,sell,refill};
if(typeof module!=='undefined')module.exports=root.SweetModel;
})(typeof globalThis!=='undefined'?globalThis:window);
