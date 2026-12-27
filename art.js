(function(){
const colors={cream:'#fff0c9',gold:'#edad57',brown:'#ab613f',pink:'#e9a1a8',dark:'#75443e',green:'#93b49c'};
function image(id){let c=document.createElement('canvas');c.width=c.height=128;let g=c.getContext('2d');g.scale(1.28,1.28);
function ellipse(x,y,rx,ry,c1,c2,stroke){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);let p=g.createLinearGradient(0,y-ry,0,y+ry);p.addColorStop(0,c1);p.addColorStop(1,c2||c1);g.fillStyle=p;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1.5;g.stroke()}}
function round(x,y,w,h,r,c1,c2,stroke){let p=g.createLinearGradient(x,y,x,y+h);p.addColorStop(0,c1);p.addColorStop(1,c2||c1);g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=p;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1.4;g.stroke()}}
function line(points,color,width=2){g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.stroke()}
function mac(x,y,k=1,top='#f3a5b3',bot='#c86c88'){g.save();g.translate(x,y);g.scale(k,k);ellipse(0,12,27,11,bot,'#a85b70');round(-27,1,54,10,5,'#fff0ce','#d7b490');ellipse(0,0,29,13,top,bot);ellipse(-7,-5,13,3,'#ffffff70','#ffffff10');for(let i=-22;i<24;i+=7)ellipse(i,5,1.7,1.2,'#9b5360');g.restore()}
function berry(x,y,r=7){ellipse(x,y,r,r,'#f28a92','#b9365a');ellipse(x-2,y-2,r*.35,r*.25,'#ffc4c7')}
ellipse(50,84,38,7,'#8a534b32','#8a534b10');
switch(id){
case 1:round(17,35,65,41,7,'#eeb75c','#c68c47','#bd874b');round(15,26,65,34,8,'#fff6bc','#f9d681','#dab26c');line([[22,30],[66,30]],'#fffbe0',3);round(20,54,60,8,2,'#f7ca78','#e6ac50');break;
case 2:ellipse(50,58,35,22,'#d99b58','#b97843');ellipse(49,50,37,26,'#fff0c6','#e8c08a','#c69b6b');line([[24,43],[34,36],[47,34]],'#fff9da',3);line([[42,60],[55,66],[67,61]],'#d6a36e',2);break;
case 3:g.save();g.translate(50,54);for(let i=-3;i<=3;i++){g.save();g.rotate(i*.23);let x=i*9;ellipse(x,Math.abs(i)*3,15-Math.abs(i)*2,25-Math.abs(i)*3,'#ffd57b','#c77c36','#ad672f');g.restore()}ellipse(0,-11,15,12,'#ffe0a0','#eca752');g.restore();break;
case 4:round(16,35,68,43,12,'#e8a755','#b87539','#a86c3b');round(20,27,60,36,11,'#ffdb8d','#d49346');line([[24,40],[76,40]],'#aa5b32',3);line([[25,50],[75,50]],'#bc733d',2);ellipse(26,64,7,5,'#613a35');ellipse(72,64,7,5,'#613a35');break;
case 5:g.save();g.translate(50,48);g.rotate(-.27);round(-36,-12,72,37,18,'#facc86','#b9783f');round(-38,-21,76,25,12,'#8e5350','#57322e');line([[-27,-15],[17,-16],[29,-10]],'#b97865',3);g.restore();break;
case 6:for(let y of [65,49,33]){round(18,y,64,15,3,'#d99e58','#a76938');round(21,y-8,58,10,3,'#fff2c9','#e9c796')}round(16,23,68,13,5,'#fff8ed','#e6d9cd');for(let x=23;x<80;x+=12)line([[x,24],[x+5,35]],'#86564c',2);break;
case 11:for(let [x,y,a] of [[29,47,-.6],[52,37,.4],[71,52,.7],[48,65,-.3],[29,68,.4]]){g.save();g.translate(x,y);g.rotate(a);ellipse(0,0,10,19,'#e1ab72','#9d5a3e','#845035');line([[0,-12],[2,9]],'#ad6b49',1.3);g.restore()}break;
case 12:round(24,22,52,61,7,'#fff5da','#d9b690','#bd9c7d');round(20,18,60,15,4,'#e9c79e','#c5a17e');round(26,39,48,27,4,'#f6dfc5','#f1cda8');g.fillStyle='#956b4b';g.font='bold 11px Georgia';g.textAlign='center';g.fillText('ALMOND',50,50);g.fillText('FLOUR',50,61);break;
case 13:mac(50,47,1.15);break;
case 14:mac(50,69,1.06,'#cada9a','#92b673');mac(50,48,.94,'#f5c27e','#d2a266');mac(50,29,.8);break;
case 15:ellipse(50,59,35,22,'#deb578','#a96b3d');ellipse(50,51,33,17,'#ffdf9c','#c88b42');ellipse(50,45,28,12,'#f2d89e','#e7b46e');for(let [x,y] of [[33,45],[46,38],[60,42],[70,48],[51,51],[38,55],[61,55]])berry(x,y,7);break;
case 16:round(18,38,64,43,14,'#eab3b1','#c47887');round(17,41,66,9,5,'#fff1c9','#dec39a');round(17,62,66,8,4,'#fff0d6','#e6c6a9');ellipse(50,36,33,13,'#fff1e0','#e8c3c0');for(let [x,y] of [[33,33],[50,29],[66,33]])berry(x,y,8);line([[50,25],[53,20]],'#6d9876',3);break;
case 90:round(13,40,74,40,11,'#e1ae77','#b87947','#9b6b4c');for(let y=47;y<76;y+=8)line([[17,y],[83,y]],'#9c613e',1.6);for(let x=23;x<83;x+=11)line([[x,44],[x-3,77]],'#f7d29d',2);g.beginPath();g.arc(50,42,26,Math.PI,0);g.strokeStyle='#9f7047';g.lineWidth=7;g.stroke();ellipse(32,40,11,16,'#ffe1a3','#e5af71');ellipse(54,34,11,20,'#fff1c2','#d8a169');ellipse(70,43,10,13,'#f7d89a','#d69b60');break;
case 91:round(20,18,60,66,11,'#b3c9b3','#69967a','#5d8369');round(15,16,70,15,6,'#f6d2d7','#bc8590');round(22,35,56,30,7,'#fff4d8','#edd5a6');g.font='bold 12px Georgia';g.textAlign='center';g.fillStyle='#87685f';g.fillText('SWEET',50,47);g.fillText('PANTRY',50,60);break;
}
return c}
window.sweetArt={};for(let id of Object.keys(SweetModel.ITEMS))window.sweetArt[id]=image(+id);
const c=document.getElementById('paris'),g=c.getContext('2d');let sky=g.createLinearGradient(0,0,0,230);sky.addColorStop(0,'#f5cbcc');sky.addColorStop(1,'#fbe4cb');g.fillStyle=sky;g.fillRect(0,0,650,230);g.fillStyle='#ffedc8';g.beginPath();g.arc(360,64,35,0,Math.PI*2);g.fill();
function building(x,y,w,h,body,roof){g.fillStyle=body;g.fillRect(x,y,w,h);g.fillStyle=roof;g.beginPath();g.moveTo(x-3,y);g.lineTo(x+w/2,y-20);g.lineTo(x+w+3,y);g.closePath();g.fill();for(let i=x+9;i<x+w-6;i+=18)for(let j=y+10;j<y+h-9;j+=23){g.fillStyle='#8c6b7b';g.fillRect(i,j,10,14);g.fillStyle='#ffe2c3';g.fillRect(i+4,j,2,14)}}
for(let [x,y,w,h,col,roof] of [[30,145,62,85,'#d9b8aa','#a48b91'],[105,125,70,105,'#f4d0b1','#be9897'],[182,165,75,65,'#d9a8a4','#ac8691'],[410,135,72,95,'#d8b7b2','#aa8494'],[490,112,70,118,'#e6bca9','#b68e91'],[567,146,69,84,'#ebc8b3','#aa8494']])building(x,y,w,h,col,roof);
g.strokeStyle='#9e7180';g.lineWidth=5;g.beginPath();g.moveTo(280,224);g.quadraticCurveTo(322,145,343,39);g.quadraticCurveTo(365,145,408,224);g.stroke();g.lineWidth=3;for(let y of [66,100,130,165,194]){let w=(y-35)*.33;g.beginPath();g.moveTo(343-w,y);g.lineTo(343+w,y);g.stroke();g.beginPath();g.moveTo(343-w,y);g.lineTo(343+w*.75,y-20);g.stroke();g.beginPath();g.moveTo(343+w,y);g.lineTo(343-w*.75,y-20);g.stroke()}g.beginPath();g.moveTo(343,39);g.lineTo(343,19);g.stroke();g.beginPath();g.arc(343,227,31,Math.PI,0);g.stroke();g.fillStyle='#c69c90';g.fillRect(0,217,650,13);
})();
