// Sweet Passport v8 — illustrated postcards for the new capital cities and the Gold machine jewellery art.
// Everything is drawn on a canvas at runtime (no image files), seeded by the city key so each city always looks the same.
(function(root){
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=seed||1;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const SKIES=[['#ffcfe4','#ffe6c4','#bfe6ff'],['#7cc8ff','#bfe7ff','#fff3d1'],['#ff8f8f','#ffbe94','#ffe3a8'],['#7a6cf0','#c48af0','#ffb3c6'],['#22306f','#55409f','#b070cf'],['#6fdccc','#bff2e4','#fff8d6'],['#ffa36c','#ffd27a','#fff1c1'],['#5aa8ff','#9fd4ff','#ffe1ef']];
const PASTEL=['#ff9fbd','#ffc978','#9fd2ff','#a8e6a1','#d3b0ff','#ffe680','#ffb08a','#8fe3d6','#ff8fa3','#b9c7ff'];
const ROOF=['#e0476f','#7d4fd1','#2f86d6','#e07a2f','#2fa46b','#c23b8e'];
function pick(r,a){return a[Math.floor(r()*a.length)]}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let R=n>>16,G=n>>8&255,B=n&255;R=Math.max(0,Math.min(255,Math.round(R*k)));G=Math.max(0,Math.min(255,Math.round(G*k)));B=Math.max(0,Math.min(255,Math.round(B*k)));return '#'+((1<<24)+(R<<16)+(G<<8)+B).toString(16).slice(1)}
function lg(g,x0,y0,x1,y1,stops){const a=g.createLinearGradient(x0,y0,x1,y1);stops.forEach((c,i)=>a.addColorStop(i/(stops.length-1),c));return a}

// --- landmarks -------------------------------------------------------------
function dome(g,x,base,w,col,r){const h=w*1.1;g.fillStyle=lg(g,x-w/2,0,x+w/2,0,[shade(col,1.1),col,shade(col,.8)]);g.fillRect(x-w/2,base-h*.55,w,h*.55);
 g.fillStyle='#ffffffaa';for(let k=0;k<4;k++)g.fillRect(x-w/2+w*(.12+k*.22),base-h*.45,w*.08,h*.3);
 const dc=pick(r,['#3db38a','#f2b632','#4f8de0','#e85d8a','#b07be8']);g.fillStyle=lg(g,x-w*.45,0,x+w*.45,0,[shade(dc,1.25),dc,shade(dc,.75)]);g.beginPath();g.ellipse(x,base-h*.55,w*.45,w*.5,0,Math.PI,0);g.fill();
 g.fillStyle=dc;g.fillRect(x-w*.06,base-h*.55-w*.68,w*.12,w*.2);g.beginPath();g.arc(x,base-h*.55-w*.72,w*.07,0,7);g.fillStyle='#ffd34d';g.fill()}
function spire(g,x,base,w,h,col){g.fillStyle=lg(g,x-w/2,0,x+w/2,0,[shade(col,1.1),col,shade(col,.8)]);g.fillRect(x-w/2,base-h,w,h);g.fillStyle=shade(col,.7);g.beginPath();g.moveTo(x-w*.62,base-h);g.lineTo(x,base-h-w*2.2);g.lineTo(x+w*.62,base-h);g.fill();g.fillStyle='#fff8';g.fillRect(x-w*.15,base-h*.8,w*.3,h*.25)}
function clock(g,x,base,w,h,col){spire(g,x,base,w,h,col);g.beginPath();g.arc(x,base-h*.72,w*.32,0,7);g.fillStyle='#fffbe8';g.fill();g.strokeStyle='#5a3b2e';g.lineWidth=2;g.stroke();g.beginPath();g.moveTo(x,base-h*.72);g.lineTo(x,base-h*.72-w*.22);g.moveTo(x,base-h*.72);g.lineTo(x+w*.16,base-h*.72);g.stroke()}
function castle(g,x,base,w,col,r){const h=w*.7;g.fillStyle=col;g.fillRect(x-w/2,base-h,w,h);for(let k=0;k<5;k++)g.fillRect(x-w/2+k*w/4.5,base-h-w*.08,w/9,w*.08);[-1,1].forEach(s=>{const tx=x+s*w*.55;g.fillStyle=shade(col,.92);g.fillRect(tx-w*.13,base-h*1.35,w*.26,h*1.35);g.fillStyle=pick(r,ROOF);g.beginPath();g.moveTo(tx-w*.17,base-h*1.35);g.lineTo(tx,base-h*1.35-w*.34);g.lineTo(tx+w*.17,base-h*1.35);g.fill()});g.fillStyle='#6b3e2e';g.beginPath();g.arc(x,base-h*.25,w*.12,Math.PI,0);g.fill();g.fillRect(x-w*.12,base-h*.25,w*.24,h*.25)}
function minaret(g,x,base,w,h,col){g.fillStyle=lg(g,x-w/2,0,x+w/2,0,[shade(col,1.1),col,shade(col,.82)]);g.fillRect(x-w/2,base-h,w,h);g.fillStyle=shade(col,.8);g.fillRect(x-w*.8,base-h*.7,w*1.6,w*.35);g.fillRect(x-w*.8,base-h*.95,w*1.6,w*.3);g.beginPath();g.moveTo(x-w*.55,base-h);g.lineTo(x,base-h-w*2);g.lineTo(x+w*.55,base-h);g.fill()}
function pagoda(g,x,base,w,r){const tiers=3+Math.floor(r()*3),rc=pick(r,['#d63b3b','#2a8f6b','#3a5fc8','#b5408f']),wall=pick(r,['#fff1d6','#ffe2b8','#f7d1c4']);let y=base;for(let k=0;k<tiers;k++){const tw=w*(1-k*.16),th=w*.28;g.fillStyle=wall;g.fillRect(x-tw*.35,y-th,tw*.7,th);g.fillStyle=rc;g.beginPath();g.moveTo(x-tw*.62,y-th);g.quadraticCurveTo(x-tw*.4,y-th-w*.05,x-tw*.3,y-th-w*.16);g.lineTo(x+tw*.3,y-th-w*.16);g.quadraticCurveTo(x+tw*.4,y-th-w*.05,x+tw*.62,y-th);g.fill();y-=th+w*.16}g.fillStyle='#f2b632';g.fillRect(x-2,y-w*.3,4,w*.3)}
function stupa(g,x,base,w){g.fillStyle='#fff6e6';g.fillRect(x-w*.6,base-w*.18,w*1.2,w*.18);g.beginPath();g.arc(x,base-w*.18,w*.48,Math.PI,0);g.fill();g.fillStyle='#f2b632';g.beginPath();g.moveTo(x-w*.18,base-w*.62);g.lineTo(x,base-w*1.45);g.lineTo(x+w*.18,base-w*.62);g.fill();g.fillStyle='#e85d8a';g.fillRect(x-w*.22,base-w*.68,w*.44,w*.08)}
function tower(g,x,base,h,col){g.fillStyle=lg(g,x-8,0,x+8,0,[shade(col,1.15),col,shade(col,.75)]);g.beginPath();g.moveTo(x-9,base);g.lineTo(x-3,base-h);g.lineTo(x+3,base-h);g.lineTo(x+9,base);g.fill();g.beginPath();g.ellipse(x,base-h*.72,h*.09,h*.05,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(x-1,base-h-18,2,18)}
function capitol(g,x,base,w,r){const col='#fffaf0';g.fillStyle=col;g.fillRect(x-w*.7,base-w*.32,w*1.4,w*.32);g.fillStyle='#e8dcc8';for(let k=0;k<8;k++)g.fillRect(x-w*.62+k*w*.17,base-w*.3,w*.05,w*.28);g.fillStyle=col;g.fillRect(x-w*.22,base-w*.52,w*.44,w*.2);g.beginPath();g.ellipse(x,base-w*.52,w*.24,w*.3,0,Math.PI,0);g.fill();g.fillStyle='#e8dcc8';g.fillRect(x-2,base-w*.92,4,w*.12)}
function church(g,x,base,w,col){g.fillStyle=col;g.fillRect(x-w*.45,base-w*.55,w*.9,w*.55);g.beginPath();g.moveTo(x-w*.45,base-w*.55);g.lineTo(x,base-w*.85);g.lineTo(x+w*.45,base-w*.55);g.fill();[-1,1].forEach(s=>{const tx=x+s*w*.52;g.fillStyle=shade(col,.93);g.fillRect(tx-w*.13,base-w,w*.26,w);g.beginPath();g.arc(tx,base-w,w*.13,Math.PI,0);g.fill();g.fillStyle='#ffd34d';g.fillRect(tx-1.5,base-w*1.25,3,w*.14)});g.fillStyle='#7a4a35';g.beginPath();g.arc(x,base-w*.18,w*.12,Math.PI,0);g.fill();g.fillRect(x-w*.12,base-w*.18,w*.24,w*.18)}
function palm(g,x,base,h,lean){g.strokeStyle='#8a5a3a';g.lineWidth=5;g.beginPath();g.moveTo(x,base);g.quadraticCurveTo(x+lean*.4,base-h*.5,x+lean,base-h);g.stroke();g.fillStyle='#2fae6b';for(let k=0;k<6;k++){const a=-Math.PI/2+(k-2.5)*.55;g.beginPath();g.ellipse(x+lean+Math.cos(a)*h*.22,base-h+Math.sin(a)*h*.12+6,h*.25,h*.06,a,0,7);g.fill()}}
function baobab(g,x,base,h){g.fillStyle='#9a6b4a';g.beginPath();g.moveTo(x-h*.14,base);g.lineTo(x-h*.09,base-h*.7);g.lineTo(x+h*.09,base-h*.7);g.lineTo(x+h*.14,base);g.fill();g.fillStyle='#4fa35a';[[-.25,-.78],[0,-.9],[.25,-.78]].forEach(([dx,dy])=>{g.beginPath();g.ellipse(x+dx*h,base+dy*h,h*.2,h*.1,0,0,7);g.fill()})}
function hut(g,x,base,w){g.fillStyle='#f4d6a0';g.fillRect(x-w/2,base-w*.4,w,w*.4);g.fillStyle='#c98b4a';g.beginPath();g.moveTo(x-w*.65,base-w*.4);g.lineTo(x,base-w*.85);g.lineTo(x+w*.65,base-w*.4);g.fill()}

function cityArt(c,W=480,H=300){
 const r=rng(hash(c.key||c.name)),cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const reg=c.region||'eu',sky=SKIES[Math.floor(r()*SKIES.length)],night=sky===SKIES[4];
 g.fillStyle=lg(g,0,0,0,H,sky);g.fillRect(0,0,W,H);
 // sun / moon, stars, clouds
 const sx=W*(.15+r()*.7),sy=H*(.14+r()*.16);const sg=g.createRadialGradient(sx,sy,4,sx,sy,90);sg.addColorStop(0,night?'#fffbe6':'#fffbe0');sg.addColorStop(.25,night?'#fff5c0aa':'#fff3b0cc');sg.addColorStop(1,'#fff0');g.fillStyle=sg;g.fillRect(0,0,W,H);g.beginPath();g.arc(sx,sy,night?16:24,0,7);g.fillStyle=night?'#fff6d0':'#fff3a6';g.fill();
 if(night){g.fillStyle='#fff';for(let k=0;k<40;k++){g.globalAlpha=.4+r()*.6;g.fillRect(r()*W,r()*H*.5,2,2)}g.globalAlpha=1}
 else for(let k=0;k<3+r()*3;k++){const cx=r()*W,cy=H*(.08+r()*.25),s=18+r()*22;g.fillStyle='#ffffffd9';[[0,0,1],[s*.8,4,.8],[-s*.8,5,.75],[s*.3,-s*.4,.8]].forEach(([dx,dy,m])=>{g.beginPath();g.arc(cx+dx,cy+dy,s*m,0,7);g.fill()})}
 // hills or sea
 const horizon=H*.62;
 if(reg==='oc'||r()<.35){g.fillStyle=lg(g,0,horizon,0,H,['#5fc7e8','#2a8fc9']);g.fillRect(0,horizon,W,H-horizon);g.fillStyle='#ffffff66';for(let k=0;k<14;k++)g.fillRect(r()*W,horizon+6+r()*(H-horizon-40),18+r()*30,2);
  if(r()<.6){const bx=r()*W*.8+20;g.fillStyle='#fff';g.beginPath();g.moveTo(bx,horizon+30);g.lineTo(bx+18,horizon-8);g.lineTo(bx+18,horizon+30);g.fill();g.fillStyle='#e85d8a';g.fillRect(bx-6,horizon+30,34,6)}}
 const hc=pick(r,['#8fd19e','#a7d98b','#9ccf8a','#c2d98b','#e5c38a']);for(let k=0;k<2;k++){g.fillStyle=shade(hc,k?.9:1.05);g.beginPath();g.moveTo(0,horizon+10);for(let x=0;x<=W;x+=20)g.lineTo(x,horizon-10-k*14-Math.sin(x/60+r()*6)*14);g.lineTo(W,horizon+10);g.fill()}
 // skyline row
 const base=H*.78;for(let x=-10;x<W;){const bw=26+r()*34,bh=30+r()*70,col=pick(r,PASTEL);g.fillStyle=col;g.fillRect(x,base-bh,bw,bh);g.fillStyle=shade(col,.85);g.fillRect(x+bw-5,base-bh,5,bh);if(r()<.5){g.fillStyle=pick(r,ROOF);g.beginPath();g.moveTo(x-3,base-bh);g.lineTo(x+bw/2,base-bh-14);g.lineTo(x+bw+3,base-bh);g.fill()}g.fillStyle=night?'#ffe58a':'#ffffffb0';for(let wy=base-bh+8;wy<base-8;wy+=13)for(let wx=x+5;wx<x+bw-8;wx+=10)if(r()<.75)g.fillRect(wx,wy,5,7);x+=bw+2}
 // landmark
 const lx=W*(.35+r()*.3);
 const vk=Number.isInteger(c.num)&&c.num>=0?c.num:Math.floor(r()*12);
 if(reg==='eu'){const t=vk%4,col=pick(r,['#f6e3c6','#f3d4d4','#e3e8f6','#f7eac0']);if(t===0){spire(g,lx-26,base,30,120,col);spire(g,lx+26,base,30,120,col);g.fillStyle=col;g.fillRect(lx-12,base-80,24,80)}else if(t===1)dome(g,lx,base,90,col,r);else if(t===2)clock(g,lx,base,40,150,col);else castle(g,lx,base,110,col,r)}
 else if(reg==='me'){const col=pick(r,['#fff3dc','#f6e6cf','#e9f3ff']);dome(g,lx,base,110,col,r);minaret(g,lx-82,base,16,150,col);minaret(g,lx+82,base,16,150,col);palm(g,W*.12,H*.98,90,14);palm(g,W*.9,H*.98,80,-12)}
 else if(reg==='as'){const t=[.2,.6,.9][vk%3];if(t<.5)pagoda(g,lx,base,110,r);else if(t<.8){stupa(g,lx,base,110)}else{tower(g,lx,base,200,'#c9d6ff');pagoda(g,lx+90,base,70,r)}}
 else if(reg==='af'){tower(g,lx+60,base,150,'#b9e3ff');dome(g,lx-40,base,80,'#fff1d6',r);baobab(g,W*.12,H*.97,120);if(r()<.6)baobab(g,W*.88,H*.97,90)}
 else if(reg==='am'){if(vk%2)capitol(g,lx,base,120,r);else church(g,lx,base,90,pick(r,['#ffe8a8','#ffd1dc','#d6f0ff']));if(r()<.6){palm(g,W*.1,H*.98,95,12);palm(g,W*.93,H*.98,85,-10)}}
 else {hut(g,lx-50,base+8,70);hut(g,lx+40,base+12,55);palm(g,lx-120,base+30,110,16);palm(g,lx+120,base+30,100,-14)}
 // balloon or birds
 if(r()<.5){const bx=W*(.1+r()*.8),by=H*(.15+r()*.15),bc=pick(r,PASTEL);g.fillStyle=lg(g,bx-16,0,bx+16,0,[shade(bc,1.15),bc,shade(bc,.8)]);g.beginPath();g.ellipse(bx,by,16,20,0,0,7);g.fill();g.strokeStyle='#7a5a40';g.lineWidth=1;g.beginPath();g.moveTo(bx-8,by+16);g.lineTo(bx-4,by+30);g.moveTo(bx+8,by+16);g.lineTo(bx+4,by+30);g.stroke();g.fillStyle='#a0703e';g.fillRect(bx-5,by+30,10,7)}
 g.strokeStyle=night?'#ffffffaa':'#5a3b5a99';g.lineWidth=2;for(let k=0;k<4;k++){const bx=r()*W,by=H*(.1+r()*.3);g.beginPath();g.moveTo(bx-6,by);g.quadraticCurveTo(bx-3,by-4,bx,by);g.quadraticCurveTo(bx+3,by-4,bx+6,by);g.stroke()}
 // street + café awning + bunting
 g.fillStyle=lg(g,0,base,0,H,['#f7d9c4','#e9bfa6']);g.fillRect(0,base,W,H-base);g.fillStyle='#ffffff55';for(let x=0;x<W;x+=34)g.fillRect(x,base+(H-base)*.55,18,3);
 const aw=pick(r,['#e85d8a','#3db38a','#4f8de0','#f2a23a','#9b6ae0']);const ay=H*.86;for(let k=0;k<12;k++){g.fillStyle=k%2?'#fff':aw;g.beginPath();g.moveTo(W*.62+k*15,ay-26);g.lineTo(W*.62+k*15+15,ay-26);g.lineTo(W*.62+k*15+15,ay-4);g.arc(W*.62+k*15+7.5,ay-4,7.5,0,Math.PI);g.fill()}
 g.strokeStyle='#ffffffcc';g.lineWidth=1.5;g.beginPath();g.moveTo(0,H*.06);g.quadraticCurveTo(W/2,H*.2,W,H*.06);g.stroke();for(let k=1;k<16;k++){const t=k/16,x=W*t,y=H*.06+Math.sin(Math.PI*t)*H*.07;g.fillStyle=PASTEL[k%PASTEL.length];g.beginPath();g.moveTo(x-7,y);g.lineTo(x+7,y);g.lineTo(x,y+14);g.fill()}
 // soft vignette for depth
 const v=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.75);v.addColorStop(0,'#0000');v.addColorStop(1,'#3a184033');g.fillStyle=v;g.fillRect(0,0,W,H);
 return cv;
}

// --- Gold machine jewellery ------------------------------------------------
function goldArt(){
 const out={},S=160;const mk=()=>{const c=document.createElement('canvas');c.width=c.height=S;return [c,c.getContext('2d')]};
 const gold=(g,x0,y0,x1,y1)=>lg(g,x0,y0,x1,y1,['#fff6c2','#ffd54a','#e0a100','#a86b00','#ffe27a']);
 const shine=(g,x,y,s)=>{g.save();g.fillStyle='#fff';g.globalAlpha=.95;g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=k%2?s*.25:s;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill();g.restore()};
 const shadow=g=>{g.shadowColor='#5a3a0066';g.shadowBlur=10;g.shadowOffsetY=6};
 // 1 Gold flake
 let [c,g]=mk();shadow(g);g.fillStyle=gold(g,50,50,110,110);g.beginPath();g.moveTo(52,92);g.lineTo(78,52);g.lineTo(110,70);g.lineTo(100,104);g.lineTo(70,112);g.closePath();g.fill();g.shadowColor='transparent';g.fillStyle='#fff8';g.beginPath();g.moveTo(66,82);g.lineTo(80,62);g.lineTo(92,70);g.closePath();g.fill();shine(g,100,62,10);out.gold1=c;
 // 2 Gold nugget
 [c,g]=mk();shadow(g);g.fillStyle=gold(g,40,40,120,120);g.beginPath();g.moveTo(44,96);g.bezierCurveTo(36,60,70,38,96,46);g.bezierCurveTo(124,52,130,88,114,108);g.bezierCurveTo(96,126,56,124,44,96);g.fill();g.shadowColor='transparent';g.fillStyle='#fff7';g.beginPath();g.ellipse(76,66,16,9,-.5,0,7);g.fill();g.fillStyle='#b8800055';g.beginPath();g.arc(98,96,7,0,7);g.arc(64,100,5,0,7);g.fill();shine(g,108,56,12);out.gold2=c;
 // 3 Gold earrings
 [c,g]=mk();shadow(g);[[56,0],[104,1]].forEach(([x])=>{g.strokeStyle=gold(g,x-20,30,x+20,120);g.lineWidth=7;g.beginPath();g.arc(x,58,10,Math.PI*1.1,Math.PI*2.2);g.stroke();g.fillStyle=gold(g,x-18,70,x+18,120);g.beginPath();g.moveTo(x,66);g.bezierCurveTo(x+22,84,x+16,116,x,120);g.bezierCurveTo(x-16,116,x-22,84,x,66);g.fill()});g.shadowColor='transparent';g.fillStyle='#ff4f8b';g.beginPath();g.arc(56,100,6,0,7);g.arc(104,100,6,0,7);g.fill();shine(g,62,84,8);shine(g,110,84,8);out.gold3=c;
 // 4 Gold bracelet
 [c,g]=mk();shadow(g);g.strokeStyle=gold(g,30,40,130,120);g.lineWidth=16;g.beginPath();g.ellipse(80,86,46,30,-.15,0,7);g.stroke();g.shadowColor='transparent';g.strokeStyle='#fff8';g.lineWidth=3;g.beginPath();g.ellipse(80,86,46,30,-.15,Math.PI*1.1,Math.PI*1.6);g.stroke();['#4fc3f7','#ff4f8b','#7ee08a'].forEach((col,k)=>{g.fillStyle=col;g.beginPath();g.arc(50+k*30,112-Math.abs(k-1)*6,6,0,7);g.fill()});shine(g,116,62,10);out.gold4=c;
 // 5 Gold necklace
 [c,g]=mk();shadow(g);g.strokeStyle=gold(g,20,20,140,100);g.lineWidth=6;g.setLineDash([7,3]);g.beginPath();g.moveTo(26,34);g.quadraticCurveTo(80,128,134,34);g.stroke();g.setLineDash([]);g.fillStyle=gold(g,62,82,98,130);g.beginPath();g.moveTo(80,84);g.lineTo(100,104);g.lineTo(80,132);g.lineTo(60,104);g.closePath();g.fill();g.shadowColor='transparent';g.fillStyle='#e0245e';g.beginPath();g.moveTo(80,94);g.lineTo(91,105);g.lineTo(80,120);g.lineTo(69,105);g.closePath();g.fill();shine(g,86,98,7);out.gold5=c;
 // 6 Engagement ring (gold band with small stone)
 [c,g]=mk();shadow(g);g.strokeStyle=gold(g,36,60,124,130);g.lineWidth=13;g.beginPath();g.ellipse(80,100,36,26,0,0,7);g.stroke();g.shadowColor='transparent';g.fillStyle=gold(g,68,54,92,78);g.beginPath();g.moveTo(68,76);g.lineTo(92,76);g.lineTo(86,64);g.lineTo(74,64);g.closePath();g.fill();g.fillStyle='#bfefff';g.beginPath();g.arc(80,58,10,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(77,55,4,0,7);g.fill();shine(g,96,46,9);out.gold6=c;
 // 7 Diamond ring (big brilliant diamond, sparkles)
 [c,g]=mk();const halo=g.createRadialGradient(80,64,4,80,64,70);halo.addColorStop(0,'#fff9');halo.addColorStop(1,'#fff0');g.fillStyle=halo;g.fillRect(0,0,S,S);shadow(g);g.strokeStyle=gold(g,32,72,128,140);g.lineWidth=14;g.beginPath();g.ellipse(80,108,38,26,0,0,7);g.stroke();g.shadowColor='transparent';g.fillStyle=gold(g,64,74,96,92);g.fillRect(66,76,28,12);
 const d=[[80,18],[108,42],[80,82],[52,42]];g.fillStyle=lg(g,52,18,108,82,['#ffffff','#bdf0ff','#7fd3ff','#e9fbff','#a5e4ff']);g.beginPath();g.moveTo(58,32);g.lineTo(102,32);g.lineTo(112,44);g.lineTo(80,84);g.lineTo(48,44);g.closePath();g.fill();g.strokeStyle='#5fb8e8';g.lineWidth=1.5;g.beginPath();g.moveTo(48,44);g.lineTo(112,44);g.moveTo(58,32);g.lineTo(68,44);g.lineTo(80,32);g.lineTo(92,44);g.lineTo(102,32);g.moveTo(68,44);g.lineTo(80,84);g.lineTo(92,44);g.stroke();shine(g,112,24,12);shine(g,44,30,8);shine(g,120,70,6);out.gold7=c;
 // Gold machine (a little vault-mill with a gold spout)
 [c,g]=mk();shadow(g);g.fillStyle=lg(g,30,40,130,140,['#ffe9a3','#f2b632','#c98a00']);g.beginPath();g.roundRect(30,44,100,92,18);g.fill();g.shadowColor='transparent';g.fillStyle='#fff3c4';g.beginPath();g.roundRect(40,54,80,46,12);g.fill();g.fillStyle='#8a5a00';g.beginPath();g.arc(80,77,17,0,7);g.fill();g.fillStyle=gold(g,64,60,96,94);g.beginPath();g.arc(80,77,13,0,7);g.fill();g.strokeStyle='#8a5a00';g.lineWidth=3;for(let k=0;k<6;k++){const a=k*Math.PI/3;g.beginPath();g.moveTo(80,77);g.lineTo(80+Math.cos(a)*12,77+Math.sin(a)*12);g.stroke()}
 g.fillStyle='#b07800';g.fillRect(56,108,48,18);g.fillStyle=gold(g,64,112,96,124);for(let k=0;k<3;k++){g.beginPath();g.arc(66+k*14,118,6,0,7);g.fill()}g.fillStyle='#e0245e';g.beginPath();g.arc(118,50,9,0,7);g.fill();g.fillStyle='#4fc3f7';g.beginPath();g.arc(42,50,7,0,7);g.fill();shine(g,124,36,10);shine(g,36,120,7);out.goldgen=c;
 return out;
}
root.SweetCityArt=cityArt;root.SweetGoldArt=goldArt;
})(typeof globalThis!=='undefined'?globalThis:window);
