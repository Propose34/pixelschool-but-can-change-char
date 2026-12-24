const {draw,ids,names}=ForestFriends
const $=id=>document.getElementById(id)
const canvas=$('grove'), c=canvas.getContext('2d'), bg=clearing()
const order=[3,2,0,1,4], directions=['หน้า','ซ้าย','ขวา','หลัง']
const cache=new Map(), keys=new Set()
let group=true,pick=0,dir=0,move=false,paused=false,clock=0,x=180,y=120,target=null
function sprite(i,d,f,m){
 const key=[i,d,f,m].join()
 if(!cache.has(key))cache.set(key,draw(i,d,f,m))
 return cache.get(key)
}
function sheet(i,m){
 const a=document.createElement('canvas');a.width=384;a.height=256
 for(let d=0;d<4;d++)for(let f=0;f<8;f++)a.getContext('2d').drawImage(sprite(i,d,f,m),48*f,64*d)
 return a
}
function pressed(el,state){el.setAttribute('aria-pressed',String(state))}
function sync(){
 pressed($('all'),group);pressed($('idle'),!move);pressed($('move'),move)
 $('pause').textContent=paused?'เล่นต่อ':'หยุดภาพ'
 $('move').textContent=group?'เคลื่อนที่':pick===4?'บิน':pick===2?'กระโดด':'เดิน'
 Array.from($('dirs').children).forEach((el,i)=>pressed(el,dir===i))
 Array.from($('picker').children).forEach((el,i)=>pressed(el,!group&&i===pick))
 $('detail').textContent='ดาวน์โหลด '+names[pick]+' · '+directions[dir]+' · '+(move?['เดิน','เดิน','กระโดด','เดิน','บิน'][pick]:'พัก')
}
function reset(){target=null;keys.clear();paused=false}
function select(i){
 reset();group=false;pick=i;x=180;y=120;sync()
}
names.forEach((name,i)=>{
 const b=document.createElement('button'),a=document.createElement('canvas')
 a.width=40;a.height=40;a.getContext('2d').drawImage(sprite(i,0,0,false),-4,-19)
 b.append(a,name);b.onclick=()=>select(i);$('picker').append(b)
})
directions.forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{reset();dir=i;sync()};$('dirs').append(b)
})
$('all').onclick=()=>{reset();group=true;sync()}
$('idle').onclick=()=>{reset();move=false;sync()}
$('move').onclick=()=>{reset();move=true;sync()}
$('pause').onclick=()=>{paused=!paused;sync()}
const bind={w:3,a:1,d:2,s:0,arrowup:3,arrowleft:1,arrowright:2,arrowdown:0}
onkeydown=e=>{
 const k=e.key.toLowerCase()
 if(!Object.hasOwn(bind,k)||e.ctrlKey||e.altKey||e.metaKey)return
 e.preventDefault()
 if(group)select(pick)
 target=null;paused=false;keys.add(k);dir=bind[k];move=true;sync()
}
onkeyup=e=>{if(keys.delete(e.key.toLowerCase())&&!keys.size){move=false;sync()}}
onblur=()=>{if(keys.size){keys.clear();move=false;sync()}}
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
canvas.onpointerdown=e=>{
 const box=canvas.getBoundingClientRect(),px=(e.clientX-box.left)*360/box.width,py=(e.clientY-box.top)*156/box.height
 if(group&&py>=50&&py<=121){select(order[clamp(Math.round((px-50)/65),0,4)]);return}
 if(group)select(pick)
 reset();target=[clamp(px,54,306),clamp(py,107,144)];move=true;sync()
}
function step(dt){
 if(!keys.size&&!target)return
 let dx=0,dy=0
 if(target){dx=target[0]-x;dy=target[1]-y}
 else keys.forEach(k=>{dx+=[0,-1,1,0][bind[k]];dy+=[1,0,0,-1][bind[k]]})
 const dist=Math.hypot(dx,dy),amount=dt*.075
 if(target&&dist<=amount){[x,y]=target;target=null;move=false;sync();return}
 if(!dist)return
 const d=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy>0?0:3
 if(d!==dir){dir=d;sync()}
 x=clamp(x+amount*dx/dist,54,306);y=clamp(y+amount*dy/dist,107,144)
}
function frame(i){return Math.floor(clock/(move?105:215)+(group?i*1.4:0))%8}
function paint(i,px,py,s){
 const w=s*(i===4&&move?5:8)
 c.fillStyle='#451d354a'
 for(let j=-s;j<=s;j++){const a=Math.round(w*Math.sqrt(1-(j/(s+.2))**2));c.fillRect(px-a,py+j,2*a,1)}
 c.drawImage(sprite(i,dir,frame(i),move),px-24*s,py-57*s,48*s,64*s)
}
let prev=performance.now()
function render(t){
 const dt=Math.min(60,t-prev);prev=t
 if(!paused){clock+=dt;step(dt)}
 c.imageSmoothingEnabled=false;c.drawImage(bg,0,0)
 for(let i=0;i<32;i++){
  c.fillStyle=i%3?'#ffffa4':'#fffdda88'
  c.fillRect(Math.round(i*97%357+4*Math.sin(clock/910+i)),Math.round(15+((i*19+clock*.007)%70)),i%2+1,1)
 }
 if(group)order.forEach((i,n)=>paint(i,50+65*n,110+(2-Math.abs(n-2))*7,2))
 else paint(pick,Math.round(x),Math.round(y),3)
 requestAnimationFrame(render)
}
function action(i,m){return m?['walk','walk','hop','walk','fly'][i]:'idle'}
function save(a,suffix){
 const link=document.createElement('a');link.download=ids[pick]+'-'+suffix+'.png';link.href=a.toDataURL();link.click()
}
$('save').onclick=()=>save(sheet(pick,move),action(pick,move))
$('png').onclick=()=>save(sprite(pick,dir,frame(pick),move),action(pick,move)+'-'+['front','left','right','back'][dir])
sync();requestAnimationFrame(render)
