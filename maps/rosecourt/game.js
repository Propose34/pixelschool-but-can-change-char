'use strict'
const limits=[139,178,114,143]
function free(x,y){return x>=15&&x<786&&y>=limits[Math.min(3,scene)]&&y<488&&!objs.some(a=>Math.abs(x-a.x)<a.w/2+8&&Math.abs(y-a.y)<a.d/2+3)}
function go(X,Y){
 let a=Math.round(px/4),b=Math.round(py/4),sx=a+200*b,q=[sx],seen=new Int32Array(25000),best=sx,score=Infinity;seen[sx]=-1
 for(let j=0;j<q.length;j++){let p=q[j],u=p%200,v=(p-u)/200,d=(u*4-X)**2+(v*4-Y)**2;if(d<score){score=d;best=p}if(d<6)break
 for(let k of [1,-1,200,-200]){let z=p+k;if(!seen[z]&&free(z%200*4,Math.floor(z/200)*4)){q.push(z);seen[z]=p}}}
 let arr=[];while(best!==sx){arr.push([best%200*4,Math.floor(best/200)*4]);best=seen[best]}
 route=arr.reverse()
}
let avatar=surface(54,68)
const sprites=new Map()

function character(x,y,k,frame,v=0){
 let sitting=!v&&seat, o=v?friend(v):look
 let f=frame<0?-1:Math.floor(frame)%8,blink=f===-1&&(elapsed+v*.24)%3.9>3.73,bob=f===-1&&Math.sin(elapsed*2.7+v)>.15?-1:0
 let gesture=(!v&&elapsed<until&&f<0&&k===0)?action:0,wave=gesture===8?Math.round(Math.sin(elapsed*15)):0;let key=[k,f,v,blink,bob,!!sitting,gesture,wave].join('/')
 if(!sprites.has(key))sprites.set(key,elfArt.draw({...o,dir:k,bob,sit:!!sitting,gesture,wave},f,blink))
 c=pen;pen.imageSmoothingEnabled=false
 pen.drawImage(sprites.get(key),0,30,48,32,x-42,y-52-(sitting?5:0),84,56)
}
function stand(){
 if(seat){[px,py]=seat.exit;seat=null}
 pending=null;$('stand').hidden=true
}
function sitAt(b){
 stand();pending=b;keys.clear();go(b.x,b.y)
}
function checkSeat(){
 if(!pending||route.length)return
 const b=pending;pending=null
 if(Math.abs(px-b.x)>b.w+12||Math.abs(py-b.y)>19)return
 seat={...b,exit:[px,py]};px=b.x;py=b.y+1;dir=b.dir;moving=false;until=0;$('stand').hidden=false
}
function drawBackrest(b){
 c=pen;c.save();c.translate(b.x,b.y)
 if(b.kind==='chair'){
  box(-13,-18,27,14,D,G,'844573');r(-10,-15,21,2,'ce758b');gem(0,-11,4,G,Y)
 }else if(b.kind==='bench'){
  wood(-36,-18,73,9);wood(-36,-10,73,8)
  for(let x of [-30,29])r(x,-15,2,2,Y)
 }
 c.restore()
}
function update(){$("room").textContent=rooms[scene]}
function draw(clean=false){
 c=pen;c.drawImage(ground,0,0)
 if(!clean&&debug){for(let x=0;x<M;x+=20)r(x,0,1,H,'3a234636');for(let y=0;y<H;y+=20)r(0,y,M,1,'3a234636')}
 let actors=[]
 if(!clean){
 if(crowd)for(let j=0;j<4;j++){let v=elapsed*1.3+j*1.5,X=scene===0?[310,488,203,596][j]:[164,288,532,645][j],y=scene===0?[276,271,193,343][j]:scene<3?302:306
 let u=Math.round(X+Math.sin(v)*32)
 if(scene===0&&j===3){u=641+Math.round(Math.sin(v)*30);y=338}
 if(scene>2){u=400+[-35,35,-35,35][j];y=[189,231,364,392][j]+Math.round(Math.sin(v)*26)}
 if(scene===2){u=[208,319,501,588][j];y=283+Math.round(Math.sin(v)*24)}
 if(scene===1){u=[192,314,471,598][j]+Math.round(Math.sin(v)*32);y=[293,326,292,359][j]}
 actors.push({x:u,y,k:Math.cos(v)>0?2:1,f:Math.floor(elapsed*9+j),v:j+1})}
 actors.push({x:Math.round(px),y:Math.round(py),k:dir,f:moving?step:-1,v:0})
 for(let a of actors)oval(a.x,a.y,11,3,'391a4770')
 if(route.length){let [x,y]=route[route.length-1];ring(x,y,7,4,P,Y,'ffe7a2')}
 }
 let all=objs.concat(actors).sort((a,b)=>a.y-b.y)
 for(let a of all){
 if(a.a){let fade=!clean&&a.fade&&py<a.y&&py>a.y-a.A&&Math.abs(px-a.x)<a.B*.43
 pen.globalAlpha=fade?.48:1;pen.drawImage(a.a,a.x-a.B/2,a.y-a.A);pen.globalAlpha=1}
 else {character(a.x,a.y,a.k,a.f,a.v);if(!a.v&&seat?.dir===3)drawBackrest(seat)}
 }
 if(!clean){
 ambience(elapsed);for(let p of gates)drawGate(p)
 let x=Math.round(px),y=Math.round(py)
 if(bubble.hidden&&!seat){poly(ink,x-6,y-61,x+6,y-61,x,y-54);poly(Y,x-4,y-60,x+4,y-60,x,y-56)}
 if(debug){for(let a of objs){r(a.x-a.w/2,a.y-a.d/2,a.w,a.d,'df183976');r(a.x-a.w/2,a.y,a.w,1,'fff16a')}
 r(x-25,y,51,2,'02ebfc');r(x-1,y-49,2,49,'04f2fe6f')}
 }
 const sw=Math.ceil(vw),sh=Math.ceil(vh)
 camX=Math.min(M-sw,Math.max(0,Math.round(px)-Math.floor(sw/2)))
 camY=Math.min(H-sh,Math.max(0,Math.round(py)-28-Math.floor(sh/2)))
 screen.imageSmoothingEnabled=false
 screen.drawImage(stage,camX,camY,sw,sh,0,0,sw*zoomPx,sh*zoomPx);position()
}
const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]}
function tick(dt){
 elapsed+=dt
 let dx=0,dy=0,d=dt*95
 for(let k of keys){dx+=dirs[k][0];dy+=dirs[k][1]}
 if(keys.size){stand();route=[]}
 if(route.length){dx=route[0][0]-px;dy=route[0][1]-py;let v=Math.hypot(dx,dy);if(v<=d){d=v;route.shift()}}
 let n=Math.hypot(dx,dy)||1;dx*=d/n;dy*=d/n
 let x=px,y=py
 if(dx||dy)dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy>0?0:3
 if(free(px+dx,py))px+=dx
 if(free(px,py+dy))py+=dy
 let dist=Math.hypot(px-x,py-y);moving=dist>.001;step=(step+dist/6)%8
 if(!moving&&route.length&&d>.01)route=[];checkSeat()
}


const labels=['ยิ้ม','แลบลิ้น','หลงรัก','หัวเราะ','ร้องไห้','ตกใจ','งอน','ง่วง','โบกมือ','ยกมือ','เยี่ยม']
function hand(i){
 let a=surface(18,18),g=a.getContext('2d')
 let rows=['..b..x..x...b/...xxyxxyx.x../.b.xyxyxyxxyx./..xxyxyxyxyyx./..xyxyyyyyyx./..xyyyyyyyyx.xx/...xyyyyyyyxxyx/...xyyyyyyxxyyx/....xyyyyyyyyx/....xyyyyyyyx.b/.....xyyyyyx/.....xxxxxxx/.....xbbbbbx/.....xxxxxxx','.......x/.....xxyxx/....xyxyxyxx/...xxyxyxyxyx/...xyxyxyxyyx/...xyyyyyyyyx.xx/...xyyyyyyyyxxyx/...xyyyyyyyxyyx/...xyyyyyyyyyx/....xyyyyyyyx/.....xyyyyyx/.....xxxxxxx/.....xbbbbbx/.....xxxxxxx','.......xx/......xyyx/......xyyx/......xyyx/.....xyyyxxxxx/....xyyyyyyyyyx/xxxxxxyyyyyyyyx/xbbbxxyyyyxxxx/xbbbxyyyyyyyyyx/xbbbxyyyyyxxxx/xbbbxyyyyyyyyx/xbbbxyyyyyxxx/xxxxxxxyyyyyx/.......xxxxx'][i-8]
 rows.split('/').forEach((s,j)=>[...s].forEach((v,k)=>{if(v!=='.'){g.fillStyle={x:'#4b2341',b:'#607dea',y:'#ffcb77'}[v];g.fillRect(k,j+2,1,1)}}))
 a.setAttribute('role','img');a.setAttribute('aria-label',labels[i]);return a
}
function icon(i){if(i>=8)return hand(i);
 const a=surface(18,18),g=a.getContext('2d'),d='#472643',pink='#ff7191'
 function q(x,y,w=1,h=1,col=d){g.fillStyle=col;g.fillRect(x,y,w,h)}
 const colors=[['#ffe270','#ef9449'],['#ffbecc','#ee7193'],['#ffd781','#f59456'],['#ffe76c','#f1a542'],['#a2e8ff','#579ddc'],['#c7b5ff','#9580da'],['#ff9877','#e86468'],['#adf3db','#66b9ba']][i]
 const edges=[7,5,4,3,3,2,2,2,2,2,2,3,3,4,5,7]
 edges.forEach((x,j)=>{q(x,j+1,18-2*x);if(j&&j<15){let m=Math.max(x+1,edges[j-1],edges[j+1]);q(m,j+1,18-2*m,1,colors[1]);if(j<13)q(m,j+1,18-2*m-(j>3?1:0),1,colors[0])}})

 q(6,3,3,1,'#fffce4');q(5,4,1,1,'#fffce4')
 for(let x of [6,11]){
  q(x===6?4:12,10,2,1,'#f18a81')
  if(i===2){q(x-1,6,1,1,'#b52d55');q(x+1,6,1,1,'#b52d55');q(x-1,7,3,1,'#da3c64');q(x,8,1,1,'#da3c64')}
  else if(i===0||i===3){q(x-1,8);q(x,7);q(x+1,8)}
  else if(i===7||i===1&&x===11){q(x-1,8,3)}
  else{q(x,7,1,2);if(i===4){q(x,9,1,4,'#418dda');q(x,10,1,1,'#fff4ee')}
   if(i===6){q(x===6?5:11,6,2);q(x===6?7:10,7)}}
 }
 if(i===5||i===7)q(8,11,2,2)
 else if(i===4||i===6){q(8,11,2);q(7,12);q(10,12)}
 else if(i===3||i===1){q(7,10,4,2);q(8,12,2);q(8,11,2,i===1?3:1,pink)}
 else{q(7,10);q(10,10);q(8,11,2)}
 if(i===7){q(12,1,4);q(14,2);q(13,3);q(12,4,4)}
 a.setAttribute('role','img');a.setAttribute('aria-label',labels[i]);return a
}
$('faces').append(icon(0))
labels.forEach((s,i)=>{let b=document.createElement('button');b.title=s;b.append(icon(i));b.onclick=()=>say(icon(i));$('tray').append(b)})
let mode='',timer
function panel(m=''){
 bubble.hidden=true;if(tool)$(tool).setAttribute('aria-expanded',false);tool='';toolsPanel.hidden=true;$('query').blur();mode=m;keys.clear();$('pop').hidden=!m;$('chat').hidden=m!=='talk';$('tray').hidden=m!=='faces'
 $('title').textContent=m==='talk'?'แชทบนสนาม · เดโม':'เลือกอารมณ์และท่าทาง'
 for(let b of ['talk','faces'])$(b).setAttribute('aria-expanded',m===b)
 if(m==='talk')$('line').focus();else $('line').blur()
}
for(let id of ['talk','faces'])$(id).onclick=()=>panel(mode===id?'':id)
$('close').onclick=()=>panel()
const bubble=$('bubble'),chatInput=$('line')
let action=0,until=0
function say(msg){
 action=typeof msg==='string'?0:labels.indexOf(msg.getAttribute('aria-label'))
 if(action>=8&&!seat){pending=null;route=[];keys.clear();dir=0;until=elapsed+2.3}else until=0
 panel();clearTimeout(timer);bubble.replaceChildren(msg);bubble.className=typeof msg==='string'?'':'face';bubble.hidden=false;position()
 timer=setTimeout(()=>bubble.hidden=true,typeof msg==='string'?5200:3200)
}
chatInput.oninput=()=>document.querySelector('.send').disabled=!chatInput.value.trim()
$('chat').onsubmit=e=>{e.preventDefault();if(chatInput.value.trim()){say(chatInput.value.trim());chatInput.value='';chatInput.oninput()}}
let vw,vh,zoomPx
function resize(){
 const dpr=window.devicePixelRatio||1
 C.width=Math.round(C.clientWidth*dpr);C.height=Math.round(C.clientHeight*dpr)
 zoomPx=Math.max(Math.ceil(C.width/M),Math.ceil(C.height/H),Math.round(dpr*Math.min(2.15,C.clientWidth/205,C.clientHeight/200)))
 vw=C.width/zoomPx;vh=C.height/zoomPx
}
window.onresize=resize;resize()
function position(){
 if(bubble.hidden)return
 let x=(Math.round(px)-camX)*C.clientWidth/vw,y=(Math.round(py)-50-camY)*C.clientHeight/vh-10
 let half=bubble.offsetWidth/2,cx=Math.min(C.clientWidth-half-6,Math.max(half+6,x))
 bubble.style.left=cx+'px';bubble.style.top=Math.max(bubble.offsetHeight+6,y)+'px'

}
rooms.forEach((s,i)=>$('maps').add(new Option(s,i)))
$('maps').onchange=e=>{panel();bubble.hidden=true;loadScene(+e.target.value);C.focus()}
C.onpointerdown=e=>{
 if(mode||tool){panel();return}
 let b=C.getBoundingClientRect(),x=camX+(e.clientX-b.left)*vw/b.width,y=camY+(e.clientY-b.top)*vh/b.height
 let g=gates.find(t=>Math.abs(t.x-x)<Math.max(31,t.s.length*3.5+9)&&Math.abs(t.y-y)<14)
 let benchHit=seats.find(b=>Math.abs(x-b.x)<b.w&&y>b.y-b.h&&y<b.y+6)
 if(!g&&scene<2)g=gates.find(t=>t.y<90&&Math.abs(t.x-x)<28&&y>t.y&&y<t.y+78);if(g)loadScene(g.to);else if(benchHit)sitAt(benchHit);else {stand();go(x,y)};C.focus({preventScroll:true})}
window.onkeydown=e=>{if(e.key==='Escape')panel();if(e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='INPUT'||e.target===$('maps'))return;if(e.code in dirs){keys.add(e.code);e.preventDefault()}}
window.onkeyup=e=>keys.delete(e.code)
const pad=$('pad'),stick=pad.querySelector('b')
function movePad(e){
 if(!pad.hasPointerCapture(e.pointerId))return
 let b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,l=Math.max(1,Math.hypot(x,y)/28)
 stick.style.transform='translate('+x/l+'px,'+y/l+'px)';keys.clear()
 if(Math.abs(x)>Math.max(5,Math.abs(y)*.45))keys.add(x<0?'ArrowLeft':'ArrowRight')
 if(Math.abs(y)>Math.max(5,Math.abs(x)*.45))keys.add(y<0?'ArrowUp':'ArrowDown')
}
pad.onpointerdown=e=>{panel();pad.setPointerCapture(e.pointerId);route=[];movePad(e)}
pad.onpointermove=movePad
window.onblur=pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=()=>{keys.clear();stick.style.transform=''}


const toolsPanel=$('tools')
let tool='',previous,category='suit'
function badge(id,rows){
 let a=surface(16,16),g=a.getContext('2d')
 rows.split('/').forEach((s,y)=>[...s].forEach((k,x)=>{if(k!=='.'){g.fillStyle=({x:'#42213f',v:'#7951ab',w:'#fff4de',p:'#eb6383',b:'#6dc3dc',d:'#3a568c',y:'#ffcd4b'})[k];g.fillRect(x,y,1,1)}}))
 $(id).prepend(a)
}
badge('dress','/....xxx..xxx/..xxvvxxxxvvxx/.xpvwwwvvwwwvpx/xppvvvvwwvvvvppx/xppxvvvyyvvvxppx/xxxxpvvyyvvpxxxx/....xvvvvvvx/....xyyyyyyx/....xvvppvvx/...xvvvppvvvx/...xvvvppvvvx/..xvvppwwppvvx/..xppwwwwwwppx/..xxxxxxxxxxxx')
badge('buddy','/.......xx/......xyyx/.......xx/...xxxxxxxxxx/..xwwwwwwwwwwx/.xwwbbbbbbbbwwx/xxwxxxxxxxxxxwxx/xbwxwwxxxxwwxwbx/xbwxbbxxxxbbxwbx/xxwxxxxxxxxxxwxx/..xwppwwwwppwx/...xxxxxxxxxx/....xbbyybbx/....xxxxxxxx')
badge('who','/.....xxxx/....xyyyyx.xxx/...xyyyyyxxbbbx/...xywwwyxxbbbx/...xwwwwwxxwwwx/....xwwwx..xwx/.....xxx..xxxxx/...xxvvvxxxbbbbx/..xvvvvvvvxbbbx/..xvvvvvvvxxxxx/..xxxxxxxxx')
function portrait(o){
 let a=surface(54,68),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(elfArt.draw(o),0,30,48,32,-21,2,96,64);return a
}
function redraw(){
 $('role').textContent=look.suit>=6?'อาจารย์ · Chibi':'นักเรียน · Chibi'
 sprites.clear()
 let g=$('model').getContext('2d');g.clearRect(0,0,54,68);g.drawImage(portrait(look),0,0)
 $('choice').textContent=styleNames[category]?styleNames[category][look[category]]:category==='hair'?hairList[look.hair]:categories[category][0]+' '+(look[category]+1)+' / '+categories[category][1]
}
const categories={suit:['ชุด',8],hair:['ผม',hairList.length],shape:['แบบหน้า',3],face:['สีหน้า',6],tint:['สีผม',6],skin:['ผิว',5]}
elfArt.presets.forEach(([name],i)=>$('looks').add(new Option(name,i)))
$('looks').onchange=e=>{if(e.target.value==='')return;elfArt.usePreset(look,+e.target.value);e.target.value='';pickStyle('suit')}
function pickStyle(k,keep=false){
 category=k;let box=$('options'),top=keep?box.scrollTop:0;box.replaceChildren()
 for(let b of $('tabs').children)b.classList.toggle('chosen',b.dataset.id===k)
 let [title,count]=categories[k]
 for(let i=0;i<count;i++){
 let btn=document.createElement('button');btn.title=styleNames[k]?styleNames[k][i]:k==='hair'?hairList[i]:title+' '+(i+1);btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',i===look[k])
 if(k==='skin'||k==='tint'){let dot=document.createElement('i');dot.style.background='#'+(k==='skin'?skins[i][0]:hairs[i][1]);btn.append(dot)}
 else btn.append(portrait({...look,[k]:i,hat:false}))
 btn.onclick=()=>{look[k]=i;if(k==='hair')look.hat=false;pickStyle(k,true)}
 box.append(btn)
 }
 box.scrollTop=top;redraw()
}
for(let [k,[title]] of Object.entries(categories)){
 let b=document.createElement('button');b.textContent=title;b.dataset.id=k;b.onclick=()=>pickStyle(k);$('tabs').append(b)
}
$('undo').onclick=()=>{look={...previous};pickStyle(category)}
$('done').onclick=()=>panel()
function people(){
 let list=$('people');list.replaceChildren()
 ;['คุณ','มะลิ','นิว','พลอย','คิม'].forEach((name,i)=>{
 let row=document.createElement('div');row.className='person'
 let sub=document.createElement('small');sub.textContent=(!i&&look.suit>=6)?'อาจารย์':'นักเรียน'
 let dot=document.createElement('i');dot.className='dot'
 row.append(portrait(i?friend(i):look),name,sub,dot);list.append(row)
 })
 let note=document.createElement('small');note.textContent='ผู้เล่น 1 คน และตัวละครจำลอง 4 คน';list.append(note)
}
function friend(v){return {...base(),skin:v,hair:[0,6,8,11,14][v],shape:v%3,tint:v,suit:v}}
function openTool(id){
 let same=tool===id;panel();if(same)return
 tool=id;toolsPanel.hidden=false;toolsPanel.dataset.tool=id
 $('heading').textContent={who:rooms[scene]+' · 5 คน',dress:'ตู้เสื้อผ้า',buddy:'Study Buddy'}[id]
 $('people').hidden=id!=='who';$('ward').hidden=id!=='dress';$('help').hidden=id!=='buddy'
 if(id==='dress'){previous={...look};pickStyle(category)}
 if(id==='who')people()
 if(id==='buddy')$('query').focus({preventScroll:true})
 toolsPanel.scrollTop=0;$(id).setAttribute('aria-expanded',true)
}
for(let id of ['who','dress','buddy'])$(id).onclick=()=>openTool(id)
$('exit').onclick=()=>panel()
function respond(q){
 let reply=/ห้อง|ไป|แผนที่/.test(q)?'แตะชื่อสถานที่ด้านบน แล้วเลือกห้องที่อยากไปได้ทันที':/เดิน|ขยับ/.test(q)?'แตะพื้นหรือลากจอยซ้ายล่างเพื่อเดิน แตะม้านั่งเพื่อนั่ง แตะพื้นเพื่อลุก':/เสื้อ|ชุด|แต่ง|ผม/.test(q)?'แตะปุ่มแต่งตัวด้านขวาล่าง แล้วเลือกชิ้นที่ต้องการ เปลี่ยนแล้วเห็นผลทันที':/แชท|ข้อความ|คุย|อีโม/.test(q)?'กดแชทมุมซ้ายบนเพื่อพูดบนสนาม หรือกดหน้ายิ้มแล้วเลือกสีหน้า':'เดโมนี้ยังตอบได้เฉพาะเรื่องเดิน เปลี่ยนห้อง แต่งตัว และแชท ลองเลือกหัวข้อด้านล่างได้เลย'
 $('answer').textContent=q+'\n'+reply;$('query').value=''
}
for(let s of ['วิธีเดิน','เปลี่ยนห้อง','แต่งตัว','แชท']){
 let b=document.createElement('button');b.textContent=s;b.onclick=()=>respond(s);$('topics').append(b)
}
$('ask').onsubmit=e=>{e.preventDefault();let q=$('query').value.trim();if(q)respond(q)}

window.addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return
 if(['1','2','3'].includes(e.key))say(icon(7+Number(e.key)))
 if(e.code==='KeyT'){e.preventDefault();openTool('buddy')}
 if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();panel('talk')}
})

$('stand').onclick=stand
window.addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT'||e.repeat||mode||tool)return
 if(e.code==='KeyE'&& !seat){
 let dist=b=>Math.hypot(px-b.x,py-b.y);let b=seats.filter(b=>dist(b)<80).sort((a,b)=>dist(a)-dist(b))[0];if(b)sitAt(b)
 }else if(e.code==='KeyE'||e.key==='Escape')stand()
})
loadScene(0)
let last=0
function loop(now){let delta=Math.min(.24,(now-last)/1000);last=now;while(delta>0){let t=Math.min(delta,.02);tick(t);delta-=t}draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop)
