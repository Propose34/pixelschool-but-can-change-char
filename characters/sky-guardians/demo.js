const $=id=>document.getElementById(id),G=Guardians,stage=$('stage'),ctx=stage.getContext('2d')
const skies=G.ids.map(background),names=['Phoenix','Galaxy Whale'],keys=new Set(),cache=new Map()
let selected=0,dir='right',frame=2,motion='move',paused=false,fx=true,sky=true,x=120,y=74,goal=null,time=0,last=0,wasMoving=false
const checker=G.canvas(240,148),cc=checker.getContext('2d')
for(let i=0;i<30;i++)for(let j=0;j<19;j++){cc.fillStyle=(i+j)%2?'#253153':'#20294a';cc.fillRect(i*8,j*8,8,8)}
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
function sprite(f){
 const key=[selected,dir,motion,fx,f].join()
 if(!cache.has(key))cache.set(key,G.draw(G.ids[selected],dir,f,motion,fx))
 return cache.get(key)
}
const press=(b,v)=>b.setAttribute('aria-pressed',v)
function button(parent,title,fn){
 const b=document.createElement('button');b.textContent=title;b.onclick=fn;$(parent).append(b);return b
}
function home(){x=120;y=74;goal=null;keys.clear();wasMoving=false}
G.ids.forEach((id,i)=>{
 const b=button('choice',names[i],()=>{selected=i;home();frame=2;sync()})
 b.prepend(G.draw(id,'right',2,'move',false))
})
G.dirs.forEach((d,i)=>button('directions',['หน้า','ซ้าย','ขวา','หลัง'][i],()=>{goal=null;dir=d;sync()}))
for(let i=0;i<16;i++){
 const b=button('strip','',()=>{frame=i;paused=true;sync()});b.setAttribute('aria-label','เฟรม '+(i+1))
 b.append(G.canvas())
}
function sync(){
 document.body.style.setProperty('--tone',selected?'#8ee6ff':'#ffce80')
 document.body.style.setProperty('--tile',selected?'#193352':'#3c273b')
 $('theme').textContent=selected?'SPACE ACADEMY':'MAGIC ACADEMY'
 $('title').textContent=selected?'วาฬกาแล็กซี':'นกฟีนิกซ์'
 $('move').textContent=selected?'ว่ายในอวกาศ':'บิน'
 $('fx').textContent=selected?'ละอองดาว':'ประกายไฟ'
 $('play').textContent=paused?'เล่นต่อ':'หยุด'
 for(let id of ['idle','move'])press($(id),motion===id)
 press($('sky'),sky);press($('fx'),fx)
 Array.from($('choice').children).forEach((b,i)=>press(b,i===selected))
 Array.from($('directions').children).forEach((b,i)=>press(b,dir===G.dirs[i]))
 Array.from($('strip').children).forEach((b,i)=>{const c=b.firstChild.getContext('2d');c.clearRect(0,0,96,80);c.drawImage(sprite(i),0,0)})
 render()
}
function render(){
 ctx.drawImage(sky?skies[selected]:checker,0,0)
 ctx.drawImage(sprite(frame),Math.round(x)-48,Math.round(y)-40)
 $('count').textContent=String(frame+1).padStart(2,'0')+' / 16'
 Array.from($('strip').children).forEach((b,i)=>press(b,i===frame))
}
$('play').onclick=()=>{paused=!paused;sync()}
$('next').onclick=()=>{paused=true;frame=(frame+1)%16;sync()}
$('reset').onclick=()=>{home();dir='right';frame=2;sync()}
$('fx').onclick=()=>{fx=!fx;sync()}
$('sky').onclick=()=>{sky=!sky;sync()}
for(const id of ['idle','move'])$(id).onclick=()=>{goal=null;wasMoving=false;motion=id;paused=false;sync()}
for(const id of ['single','download'])$(id).onclick=()=>{
 const a=document.createElement('a'),one=id==='single'
 a.download=[G.ids[selected],motion,fx?'fx':'clean',one?dir+'-'+(frame+1):'sheet'].join('-')+'.png'
 a.href=(one?sprite(frame):G.sheet(G.ids[selected],motion,fx)).toDataURL();a.click()
}
function point(e){
 const r=stage.getBoundingClientRect()
 goal=[clamp((e.clientX-r.left)*240/r.width,48,192),clamp((e.clientY-r.top)*148/r.height,40,108)]
 paused=false;sync()
}
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);point(e)}
stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId)&&e.buttons)point(e)}
const controls={ArrowRight:'right',KeyD:'right',ArrowLeft:'left',KeyA:'left',ArrowUp:'back',KeyW:'back',ArrowDown:'front',KeyS:'front'}
window.onkeydown=e=>{
 if(!controls[e.code])return
 e.preventDefault();goal=null;keys.add(e.code);if(paused){paused=false;sync()}
}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>keys.clear()
function tick(now){
 const dt=Math.min(.05,(now-last)/1000);last=now
 if(!paused){
  const held=[...keys].map(k=>controls[k])
  let dx=Number(held.includes('right'))-held.includes('left'),dy=Number(held.includes('front'))-held.includes('back')
  if(goal){dx=goal[0]-x;dy=goal[1]-y;if(Math.hypot(dx,dy)<.01){goal=null;dx=dy=0}}
  const L=Math.hypot(dx,dy)
  if(L){
   const ratio=Math.min(goal?1:Infinity,dt*(selected?36:58)/L)
   x=clamp(x+dx*ratio,48,192);y=clamp(y+dy*ratio,40,108)
   const d=Math.abs(dx)>=Math.abs(dy)?dx>0?'right':'left':dy>0?'front':'back'
   if(dir!==d||motion!=='move'){dir=d;motion='move';sync()}
   wasMoving=true
  }else if(wasMoving){motion='idle';wasMoving=false;sync()}
  time+=dt
  const period=motion==='idle'?.125:selected?.1:.075
  if(time>=period){time-=period;frame=(frame+1)%16;render()}
  else if(L)render()
 }
 requestAnimationFrame(tick)
}
sync();requestAnimationFrame(tick)
