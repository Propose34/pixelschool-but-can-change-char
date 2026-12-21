'use strict'
const C=$('map'),screen=C.getContext('2d'),M=800,H=500,ground=surface(M,H),floor=ground.getContext('2d'),stage=surface(M,H),pen=stage.getContext('2d')
const ink='472a47',dark='664058',rose='ba707a',sand='ffcd9e',cream='fff2ca',wine='894565',lime='cae77e'
let seed=340
function rnd(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
function pick(a){return a[rnd(a.length)]}
function box(x,y,w,h,...cols){for(let col of cols){r(x++,y++,w,h,col);w-=2;h-=2}}
function ring(x,y,w,h,...cols){for(let col of cols)oval(x,y,w--,h--,col)}
function star(x,y,d,k=W){for(let i=-d;i<=d;i++){let l=Math.floor((d-Math.abs(i))**2/d);r(x-l,y+i,2*l+1,1,k)}}
function text(str,x,y,size,col=cream){c.fillStyle='#'+col;c.textAlign='center';c.font='bold '+size+'px Georgia,serif';c.fillText(str,x,y)}
function stone(x,y,w,h){box(x,y,w,h,dark,rose,'f4ac95');r(x+1,y+1,w-2,2,cream);r(x+2,y+h-3,w-4,2,'d68184');r(x+2,y+3,2,h-6,sand)}
let objs=[],gates=[],scene=0,px,py,dir=0,step=0,debug=false,closeup=false,crowd=true,route=[],elapsed=0,moving=false,camX=0,camY=0,keys=new Set()
const rooms=['สนามเวทมนตร์','ลานกลาง','สวนคริสตัล','คณิตศาสตร์','วิทยาศาสตร์','ภาษาอังกฤษ','PSHE','ห้องสมุด','ห้องพักครู','โรงอาหาร']
function add(x,y,w,d,draw,B=126,A=145,fade=false,shadow=true){
 const a=surface(B,A+26),cx=a.getContext('2d');c=cx;c.translate(B/2,A);draw();c=floor
 if(shadow){oval(x+4,y+2,Math.round(w/2)+4,Math.ceil(d/2)+2,'49224235');oval(x,y,Math.ceil(w/2),Math.ceil(d/2),'48204040')}
 objs.push({x,y,w,d,a,B,A,fade})
}
function gate(x,y,to,s){gates.push({x,y,to,s})}
function drawGate(p){let w=Math.max(58,p.s.length*7+16);w+=w%2;let x=p.x-w/2,y=p.y-10;box(x,y,w,20,ink,'ffe099','563551');text(p.s,p.x,p.y+4,11)}
function tiles(pattern,indoor=false){
 const a=surface(M,H);c=a.getContext('2d')
 if(indoor)parquet();else paving()
 if(pattern){let img=c.getImageData(0,0,M,H);for(let y=0;y<H;y++)for(let x=0;x<M;x++){let v=pattern(x,y);if(v<0){let i=(y*M+x)*4;if(v<-8||rnd(9)<-v)img.data[i+3]=0;else img.data[i+3]=135}}c.putImageData(img,0,0)}
 c=floor;c.drawImage(a,0,0)
}
function compass(x,y,u,v){
 c.save();c.translate(x,y)
 for(let j=0;j<360;j++){let a=j*Math.PI/180;for(let w of [1,.94])r(Math.round(u*w*Math.sin(a)),Math.round(v*w*Math.cos(a)),2,1,'ffe3ad')}
 for(let i=0;i<8;i++){let a=i*Math.PI/4,t=i%2?.52:.85,pts=[0,0];for(let [b,k] of [[a-.51,.17],[a,t],[a+.51,.17]])pts.push(Math.round(u*k*Math.cos(b)),Math.round(v*k*Math.sin(b)))
 poly('ffdd9f',...pts);poly('fff0c9',...pts.slice(0,6))
 if(i%2===0)star(Math.round(u*Math.cos(a)),Math.round(v*Math.sin(a)),6)}
 for(let j=0;j<32;j++){
  let a=j*Math.PI/16,dx=Math.round(u*.97*Math.cos(a)),dy=Math.round(v*.97*Math.sin(a))
  if(j%4===2)gem(dx,dy,u>80?4:2,'f8b57c',cream)
  else if(j%2===1)r(dx,dy,2,2,cream)
 }
 gem(0,0,6,G,W);c.restore()
}
function bloom(x,y,d=3){
 let b=pick(['ef5184','ffaa34','f48bae','bf81ef','f8efcb'])
 for(let [i,j] of [[-d,0],[d,0],[0,d],[0,-d]])ring(x+i,y+j,d,d,'963e62',b)
 r(x-1,y-2,3,4,Y);r(x-1,y-2,2,2,W);r(x-1,y-d-1,2,1,W)
}
function shrub(x,y,w=55){
 for(let i=0;i<w;i+=7){let h=6+rnd(6);ring(x+i,y-h,10,h+3,'375257','487259','66994f','83b354')}
 for(let i=0;i<w*2;i++){let xx=x+rnd(w),yy=y-rnd(15)-4;line(xx,yy,xx+2,yy-2,pick(['5e994c','aacd55','cddb5b','588744']))}
 for(let i=1;i<w;i+=10)bloom(x+i,y-8-rnd(12),2+rnd(2))
}
function bed(x,y,w){add(x,y,w,14,()=>{stone(-w/2,-11,w,15);shrub(-w/2+4,-6,w-7)},w+36,44)}
function tree(x,y,pink=false){
 oval(x+9,y,40,13,'43274c26');oval(x+6,y,28,9,'39264d2a')
 for(let i=0;i<26;i++){
  let u=x+Math.round(grain(i,x)*96)-48,v=y+Math.round(grain(y,i)*30)-12
  r(u,v,3,1,pink?'ffd3cb':'ecf18b');r(u+1,v+1,2,1,pink?'e68ca3':'95c455')
 }
 add(x,y,23,12,()=>{
 poly(ink,-15,2,-8,-11,-6,-45,-24,-70,-11,-64,0,-51,14,-75,20,-63,6,-40,7,-10,15,2,4,0,1,4,-5,0)
 poly('895050',-12,0,-6,-12,-4,-47,4,-51,5,-10,11,0,3,-3,0,2,-4,-3)
 line(-4,-35,-4,-10,'d48356');line(-4,-10,-9,-3,'dc8859');line(3,-15,4,-6,dark)
 let a=pink?['754362','af5079','de6992','f58caf','ffb1c2','ffdbbf']:['304955','386656','40895d','69a858','99ca5b','d1e96e']
 for(let [u,v,n] of [[-24,-46,23],[25,-47,24],[0,-45,29],[-21,-66,21],[20,-69,22],[0,-80,26]]){
 leaves(u,v,n,a)
 }for(let j=0;j<35;j++)r(rnd(78)-39,-32-rnd(52),2,2,pink?'fff1d5':'e6f288')
 },114,118,true)
}
function lamp(x,y){
 add(x,y,12,8,()=>{stone(-8,-6,17,9);box(-3,-43,7,38,ink,'975548',G);for(let yy of [-14,-40,-45])box(-5,yy,11,4,ink,G)
 ring(0,-53,9,11,ink,'b36347',G,'ffd566','fff1a2');oval(-2,-55,3,5,W);box(-6,-64,13,4,ink,G);gem(0,-67,4,G,Y);halo(0,-53,24,'ffcf58')},54,81)
}
function registerSeat(x,y,dir,kind,w,h){
 seats.push({x,y,dir,kind,w,h})
}
function bench(x,y,facing=0){registerSeat(x,y,facing,'bench',38,36)
 add(x,y,72,16,()=>{for(let k of [-31,29]){box(k,-33,6,38,I,'864651',G);gem(k+2,-35,4,ink,Y)}
 for(let j=0;j<2;j++){wood(-36,-33+j*8,73,9);for(let k of [-29,29])r(k,-29+j*8,2,2,Y)}
 wood(-37,-18,75,8);wood(-37,-12,75,6)
 for(let k of [-35,30])box(k,-8,6,14,D,'aa5a4a',G)},88,50)
}
function fence(x,y,w){
 add(x+w/2,y,w,5,()=>{for(let i=0;i<w;i+=10){let u=i-w/2;box(u,-20,4,23,D,'ae6758');gem(u+1,-21,3,D,G)}
 for(let h of [-17,-4])box(-w/2,h,w,4,D,G)},w+14,30)
}
function crystal(x,y,n){
 poly(I,x,y-n,x+n*.6|0,y,x,y+n,x-n*.6|0,y)
 let a=Math.floor(n*.6)-1
 poly('c65de2',x,y-n+2,x+a,y,x,y+n-2,x-a,y)
 poly('f6a9ff',x,y-n+2,x-3,y,x-a,y)
 poly('7a3bbc',x-3,y,x+a,y,x,y+n-2);poly('ae61ea',x-3,y,x+4,y,x,y+n-3);poly('cb76ff',x+3,y,x+a,y,x,y-n+2);line(x+3,y,x,y-n+2,'ffe6ff')
 line(x-3,y,x,y-n+2,W);line(x-a,y,x+a,y,cream);star(x+2,y-5,3)
}
function pool(x,y){
 add(x,y,108,42,()=>{
 for(let j=0;j<3;j++){
  basin(59-j*4,27-j*2,-j*5)
  ring(0,-4-j*5,59-j*4,27-j*2,dark,rose,sand,cream)
 }
 ring(0,-14,49,21,'f4b371','ffe19b','47688a')
 for(let u of [-36,0,36])gem(u,u?4:10,4,ink,Y)
 ring(0,-14,46,19,'ac6571','487b99','54b6c3','82dfda')
 for(let i=0;i<45;i++){let u=rnd(76)-38,v=rnd(28)-14;if(u*u/1600+v*v/225<1)r(u,v-14,rnd(6)+1,1,'cefff0')}
 ring(0,-16,17,7,dark,G,Y);stone(-8,-43,17,26);r(-4,-37,2,16,'fff6cc');r(5,-37,2,16,rose);box(-10,-22,21,5,dark,G,sand);ring(0,-39,26,10,ink,rose,G,Y);ring(0,-43,26,9,dark,sand,cream,'49b3cf','aaf7ed')
 for(let k of [-1,1])for(let i=0;i<3;i++){let u=k*(17+i*3);line(u,-37,u+k*4,-17,'61d6e5');line(u+1,-37,u+k*4+1,-18,'d8fff2');r(u+k*4-3,-18,7,2,W)}
 gem(0,-45,7,G,Y);crystal(0,-72,21);halo(0,-72,28,'f8afff');star(-19,-78,4);star(18,-61,3,Y)
 },136,101,true)
}

function stool(x,y,facing){registerSeat(x,y,facing,"stool",16,23);add(x,y,19,10,()=>{ring(0,0,10,5,D,rose,sand);stone(-5,-13,11,12);ring(0,-13,13,7,I,G,cream,'eb8993','bd597e');r(-6,-17,10,1,'ffb895')},32,26)}
function chess(x,y){add(x,y,58,34,()=>{
 ring(0,1,21,9,dark,rose,sand);stone(-11,-23,23,25);gem(0,-6,5,G,Y)
 c.translate(0,3);box(-33,-39,66,42,D,'b36866','e99577');box(-33,-41,66,37,D,Y,cream)
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)r(-28+i*7,-38+j*4,7,4,(i+j)%2?'75467b':'ffe9be')
 for(let k of [0,1])for(let i of [1,3,5,7]){let u=-25+i*7,v=k?-12:-32;ring(u,v,3,2,D,k?Y:'9058b5');r(u-1,v-4,3,4,k?G:P);r(u-1,v-5,2,2,k?W:'ba85d3')}
 },84,57)}
function cauldron(x,y){
 add(x,y,54,28,()=>{ring(0,0,33,13,D,'c57b6b',sand,'ae6060');ring(0,-2,27,10,D,'f37c38',Y)
 for(let u of [-17,14])box(u,-13,5,17,I,G)
 ring(0,-22,25,22,I,P,'754577','613b71');oval(-3,-23,19,15,'845089')
 for(let u of [-24,24])ring(u,-27,5,7,ink,G,Y,P)
 ring(0,-36,26,11,I,G,Y,P,'9741a1','ed84e3');ring(-6,-37,6,3,'ffafff',W);star(0,-16,8,Y);star(13,-22,3,Y);star(-14,-24,3,Y)
 for(let j=0;j<5;j++)ring(rnd(24)-12,-46-j*5,3,3,'994889','ef99ff',W)
 },88,78)}
function banner(x,y){c.save();c.translate(x,y)
 poly(D,-15,0,15,0,15,44,0,57,-15,44);poly(Y,-13,1,13,1,13,43,0,54,-13,43);poly('7b4197',-11,1,11,1,11,42,0,51,-11,42);r(-10,3,3,38,'985ba9');star(0,25,9,Y);gem(0,11,3,G,W);box(-19,-2,39,5,D,G,Y);c.restore()}
function wall(y){
 for(let j=0;j<10;j++)for(let i=-1;i<21;i++){let x=i*40+(j%2)*20;let v=y-j*15-15;r(x,v,40,15,'be767c');r(x+1,v+1,39,14,pick(['e99689','f0a697','ee9e91','f3af9a']));r(x+2,v+1,37,1,sand)}
 for(let j=0;j<9;j++)for(let i=0;i<20;i++){
  let x=i*40+(j%2)*20,v=y-j*15-15
  r(x+2,v+13,36,2,'993d5e30');r(x+4,v+2,12,1,'ffe4bf6b')
  r(x+2,v+3,1,9,'ffe4bf70')
 }
 for(let h of [y-12,y-83]){stone(-2,h,804,12);r(0,h+12,800,3,'79365a44')}
}
function arch(x,y,w,h,k){let d=Math.floor(w/2);oval(x,y-h+d,d,d,k);r(x-d,y-h+d,w+1,h-d+1,k)}
function windowArt(x,y){
 for(let [w,h,k] of [[44,70,dark],[40,68,sand],[36,66,cream],[32,63,P],[28,60,'6e5294']])arch(x,y,w,h,k)
 for(let j=0;j<4;j++)r(x-14,y-45+j*11,29,11,['9e77bb','cd8ab7','ffbab2','ffe2b7'][j])
 for(let j=0;j<3;j++)for(let i=-13;i<14;i+=14){
  line(x+i,y-44+j*14,x+i+13,y-31+j*14,'734c8860')
  line(x+i+13,y-44+j*14,x+i,y-31+j*14,'734c8860')
 }
 halo(x,y-27,30,'ffcf84')
 for(let i of [-6,5])r(x+i,y-48,2,49,P)
 for(let i of [-17,-40])r(x-14,y+i,29,2,P)
 gem(x,y-49,6,G,Y);stone(x-24,y-3,49,7)
}
function door(x,y,w=54){
 for(let i=0;i<6;i++)arch(x,y,w+12-i*2,89-i*2,[D,'cb7960',G,cream,'b8625a',D][i])
 arch(x,y,w-2,76,'915052')
 let j=(w-4)/2
 for(let k=0;k<2;k++){let u=x-j+k*j;wood(u,y-53,j,53);box(u+3,y-46,j-6,39,dark,'f3a564','b36250');box(u+5,y-40,j-10,32,'90434a','c8794d');gem(u+j/2|0,y-33,6,'8d4743',Y);ring(x+(k?5:-5),y-22,3,3,I,G,Y)}
 for(let i=-2;i<=2;i++)line(x,y-53,x+i*9,y-73+Math.abs(i)*4,G)
 star(x,y-65,5,cream);stone(x-w/2-9,y-1,w+18,6)
}
function garland(x,y,w){for(let i=0;i<=w;i++){let v=Math.round(y+17*Math.sin(i*Math.PI/w));r(x+i,v,1,2,D)
 if(i%16===8){poly(D,x+i-7,v,x+i+7,v,x+i,v+15);poly(i%32===8?'904caa':'de7394',x+i-5,v+1,x+i+5,v+1,x+i,v+12);r(x+i-1,v+4,3,3,Y)}}}
function stair(x,y,w){
 for(let j=0;j<5;j++){stone(x-w/2-j,y+j*7,w+2*j,9);r(x-w/2-j+2,y+j*7+5,w+2*j-4,2,'b56b70')}
 for(let k of [-1,1])stone(x+k*(w/2+6)-7,y,15,36)
}
function gardenPath(x,y){return Math.max(52-Math.abs(x-400),37-Math.abs(y-288),122-Math.hypot((x-400)*.82,(y-265)*1.08),91-Math.hypot(x-162,(y-281)*1.15),80-Math.hypot(x-644,(y-273)*1.15),y<192?Math.min(192-y,345-Math.abs(x-400)):-30)}
function playground(){
 grass();tiles(gardenPath)
 wall(98);awning(12)
 for(let x of [102,245,555,698])windowArt(x,85)
 for(let x of [168,631])banner(x,23)
 door(400,96,68);gate(400,21,1,'Courtyard');stair(400,99,128)
 garland(185,12,160);garland(455,12,160)
 for(let x of [324,476])lamp(x,136)
 bed(186,113,212);bed(614,113,212)
 for(let x of [39,761])tree(x,151,true)
 for(let x of [62,738])tree(x,229)
 for(let x of [272,528]){bench(x,164);bed(x,206,74)}
 for(let x of [113,687])lamp(x,208)
 compass(400,268,125,86);pool(400,269)
 chess(159,278);stool(111,277,2);stool(207,277,1);stool(159,319,3)
 cauldron(643,280);stool(599,299,2);stool(691,299,1)
 for(let x of [272,528]){bed(x,361,74);bench(x,406)}
 for(let x of [90,710]){tree(x,407,true);bed(x,432,80)}
 for(let x of [329,471])lamp(x,431)
 for(let x of [0,450])fence(x,485,350)
 for(let x of [22,181,618,779])tree(x,503)
 for(let x of [338,462])bed(x,479,52)
 gate(753,287,2,'Garden >')
 return [337,340]
}
function court(){
 grass();tiles((x,y)=>Math.max(60-Math.abs(x-400),46-Math.abs(y-300),122-Math.hypot((x-400)*.7,y-295),Math.min(232-y,353-Math.abs(x-400)),Math.min(80-Math.abs(y-255),47-Math.abs(x-123)),Math.min(80-Math.abs(y-255),47-Math.abs(x-677))))
 wall(142);awning(51)
 for(let i=0;i<5;i++){let x=100+i*150
 door(x,139);gate(x,65,[3,4,8,5,6][i],['Math','Science','Staff','English','PSHE'][i]);stair(x,141,84)
 if(i<4){windowArt(x+75,129);bed(x+75,155,62);banner(x+75,16)}}
 for(let x of [41,759]){tree(x,212,true);tree(x,397);lamp(x===41?91:709,370)}
 for(let x of [226,574]){bed(x,235,112);bench(x,395);tree(x+(x<400?-56:56),461,true)}
 compass(400,302,109,69);for(let x of [303,497])lamp(x,401)
 fence(0,477,330);fence(470,477,330)
 gate(49,294,7,'< Library');gate(747,294,9,'Canteen >');gate(400,470,0,'Playground')
 return [400,395]
}
function pond(x,y,w,h){
 ring(x,y,w,h,'6f9e51','afd469','5b8f68','396477','4c9ba9','56bdc1','79d6cd')
 for(let j=0;j<220;j++){let u=rnd(w*2)-w,v=rnd(h*2)-h;if((u/w)**2+(v/h)**2<.87)r(x+u-3,y+v,rnd(9)+1,1,pick(['91ebd2','bdfbe1','5bb5bc']))}
 for(let k of [-1,1]){
 for(let j=0;j<10;j++){let u=x+k*(45+rnd(51)),v=y+rnd(49)-24;ring(u,v,8,4,'437676','7bb648','a5da56');if(j%3===1)bloom(u,v-4,3)}
 for(let i=0;i<6;i++){let u=x+k*(47+i*14);add(u,y,18,Math.round(2*h*Math.sqrt(1-((47+i*14)/w)**2)),()=>{},2,2,false,false)}
 }
 for(let j=-6;j<=6;j++)wood(x-38,y+j*9,77,10)
 for(let k of [-1,1])for(let j=-1;j<=1;j++){let u=x+38*k,v=y+j*48;add(u,v,7,44,()=>{wood(-4,-26,9,30);gem(0,-27,6,ink,Y);r(-3,-23,7,3,G);box(-2,-38,5,48,ink,'bc7355',G)},25,42)}
}
function garden(){
 grass();tiles((x,y)=>Math.max(40-Math.abs(y-283),42-Math.abs(x-400),45-Math.abs(Math.hypot(x-400,(y-265)*1.34)-212)))
 pond(401,151,124,48);pond(401,417,123,49);
 const treeLine=[107,114,101,107,112,108,99,109,98,107,104,101,102,100,103,104]
 treeLine.forEach((y,i)=>tree(i*54,y,i%3!==0))
 for(let x of [40,105,695,760])for(let y of [185,420,493])tree(x,y,x%2===1)
 for(let x of [177,623]){lamp(x,195);bench(x,379);bed(x,427,96)}
 for(let x of [285,515]){tree(x,235,true);bed(x,250,91);tree(x,386);bed(x,405,94)}
 compass(400,279,87,57);add(400,270,52,25,()=>{for(let j=0;j<3;j++){basin(36-6*j,15-2*j,4-j*6);ring(0,-j*6,36-6*j,15-2*j,D,rose,sand,W)}ring(0,-13,18,7,G,'9667ae','deafff');oval(0,-13,9,3,'815287');crystal(0,-51,31);halo(0,-51,37,'ffadff');star(-22,-65,5);star(24,-42,4)})
 gate(60,284,0,'< Playground');return [180,289]
}

function shelf(x,y){
 for(let j=0;j<4;j++){let v=y-j*21;box(x-42,v-24,85,25,D,'693445')
 for(let i=0;i<15;i++){let h=11+rnd(8),u=x-37+i*5;box(u,v-h-4,5,h,D,pick(['b44f6a','629884','955687','e7844e','426585']));r(u+1,v-h,3,1,Y);r(u+1,v-8,3,1,sand)}
 wood(x-43,v-5,87,7)}
 for(let u of [-45,40])wood(x+u,y-90,7,93)
 wood(x-48,y-94,97,8)
}
function chair(x,y,facing=3){registerSeat(x,y,facing,'chair',16,34)
 add(x,y,24,12,()=>{for(let u of [-12,9])box(u,-29,5,36,D,'b86b50',G);box(-13,-19,27,12,D,G,'a95275');box(-12,-34,25,23,D,G,'844573');r(-9,-31,19,2,'ce758b');gem(0,-23,5,G,Y);r(-10,-14,21,1,Y)},42,45)
}
function flask(x,y,col){
 ring(x,y,6,6,D,cream,col);box(x-3,y-12,7,8,D,cream,col);r(x-3,y-6,8,3,col);r(x-4,y-1,2,3,W);box(x-4,y-15,9,5,D,G);r(x-2,y-12,4,1,W)
}
function table(x,y,w,kind){
 add(x,y,w,28,()=>{
 for(let u of [-w/2+4,w/2-10])box(u,-22,7,29,D,'ae5a45',G)
 wood(-w/2,-21,w,15);box(-w/2+13,-19,w-26,11,'834146','bf6b4d');gem(0,-13,4,G,Y)
 for(let j=0;j<4;j++)wood(-w/2,-39+j*7,w,9)
 if(kind===4){flask(-26,-32,'b083ee');flask(-12,-29,'54d4b4');flask(28,-30,(x+y)%3?'f993ac':'eb619a')}
 else if(kind===9){for(let u of [-26,24]){ring(u,-26,14,8,D,sand,W);ring(u,-27,9,5,'a05e49',G,'f49147');r(u-4,-29,5,2,lime);r(u,-26,4,2,'d14a48');r(u-6,-27,3,2,cream);line(u+16,-31,u+16,-21,sand);oval(u+16,-32,2,3,cream)}}
 else{for(let i=0;i<2;i++){box(-14+i*15,-32,16,14,dark,cream,W);for(let j=0;j<3;j++)r(-11+i*15,-29+3*j,10,1,'d09274')}
 if(kind===3){poly(Y,22,-19,32,-34,42,-19);poly('b66449',28,-22,32,-28,36,-22)}
 else if(kind===6)bloom(30,-32,5)
 else{box(25,-34,14,11,P,'628880');line(32,-30,38,-45,D);line(38,-45,41,-40,G)}}
 deskDetail(x,y,kind)
 },w+20,61)
}
function inside(n){
 tiles(null,true);wall(132);awning(17)
 for(let x of [179,621])windowArt(x,111)
 for(let x of [65,735])shelf(x,125)
 for(let x of [250,550])banner(x,38)
 let accent=['','', '', '436364','365368','66486c','49634b','643e67','36455d','843c45'][n]
 box(286,30,228,85,D,G,cream,'935646',accent);box(278,113,244,8,P,G,sand)
 chalkFrame(n);text(['','','','MATHEMATICS','SCIENCE','ENGLISH','PSHE','LIBRARY','STAFF ROOM','CANTEEN'][n],400,64,17)
 text(['','','','3 × 4 = 12','✧    H₂O    ✧','Once upon a time…','★    Kindness    ★','✦   READ   ✦','Faculty lounge','Daily menu'][n],400,90,13)
 for(let x of [42,758]){lamp(x,195);bed(x,231,58);bed(x,417,58)}
 carpet(accent)
 compass(400,303,40,31)
 if(n===7){for(let x of [148,263,537,652]){add(x,244,94,18,()=>shelf(0,0),106,101,true);table(x,357,92,n);chair(x,395)}}
 else if(n===8){for(let x of [197,603]){table(x,278,192,n);for(let k of [-64,0,64]){chair(x+k,319);chair(x+k,238,0)}bed(x,390,104)}}
 else if(n===9){for(let x of [195,605])for(let y of [216,357]){table(x,y,160,n);bench(x,y+42,3);bench(x,y-39)}}
 else{for(let x of [141,281,519,659])for(let y of [228,368]){table(x,y,94,n);chair(x,y+37)}}
 gate(400,479,1,'Courtyard');return [400,422]
}
function loadScene(n){
 stand();seats=[];scene=n;seed=113+n;objs=[];gates=[];floor.clearRect(0,0,M,H);c=floor
 ;[px,py]=n===0?playground():n===1?court():n===2?garden():inside(n)
 floor.save();floor.globalCompositeOperation='multiply'
let edge=floor.createRadialGradient(395,218,202,410,260,463);edge.addColorStop(0,'#fff');edge.addColorStop(1,'#c5a6cd');floor.fillStyle=edge;floor.fillRect(0,0,800,500);floor.restore()
dir=0;step=0;route=[];keys.clear();moving=false;$('maps').value=n;update()
}
