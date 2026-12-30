const $=id=>document.getElementById(id)
const names=['Magic','Space','Enchanted Forest'],colors=['#ffc380','#89e1ff','#a6f4a1']
const defaults=[{hair:0,tint:0,outfit:0,top:7,bottom:8,hat:1},{hair:8,tint:1,outfit:1,top:6,bottom:9,hat:-1,race:1},{hair:7,tint:1,outfit:1,top:9,bottom:10,hat:-1,wing:3,wingHue:1,glow:2}]
let looks=defaults.map(o=>({...o,skin:0,face:0})),chosen=2,dir=0,moving=true,ground=true,paused=false,t=0,last=0,offset=0,alt=0,target=null
const keys=new Map(),codes={KeyS:0,ArrowDown:0,KeyA:1,ArrowLeft:1,KeyD:2,ArrowRight:2,KeyW:3,ArrowUp:3}
const cache=new Map(),backdrops=names.map((_,i)=>landscape(i))
// The fairy travels in both axes. Screen y increases downwards.
let touring=true,leg=0
const path=[[-62,47],[-62,-47],[62,-47],[62,47]]
function beginFlight(){
 touring=true;leg=0;offset=62;alt=47;dir=1;paused=false;moving=true;target=null
}
function aim(x,y){
 touring=false;target=[Math.max(-70,Math.min(70,x)),Math.max(-52,Math.min(52,y))]
 paused=false;moving=true;sync()
}
function advanceElf(dt){
 const speed=92*dt
 if(keys.size){
  offset=Math.max(-70,Math.min(70,offset+[0,-1,1,0][dir]*speed))
  alt=Math.max(-52,Math.min(52,alt+[1,0,0,-1][dir]*speed))
 }else{
  const dest=touring?path[leg]:target
  if(!dest)return
  const dx=dest[0]-offset,dy=dest[1]-alt,dist=Math.hypot(dx,dy)
  if(dist>.001)dir=Math.abs(dx)>Math.abs(dy)?(dx>0?2:1):(dy>0?0:3)
  if(dist<=speed){
   offset=dest[0];alt=dest[1]
   if(touring)leg=(leg+1)%path.length
   else target=null
  }else{offset+=speed*dx/dist;alt+=speed*dy/dist}
 }
 $('turn').querySelectorAll('button').forEach((b,i)=>press(b,i===dir))
}
function drawElf(c,f,go){
 const x=144+Math.round(chosen===2?offset:0),y=132+Math.round(chosen===2?alt:0)
 c.imageSmoothingEnabled=false
 c.drawImage(backdrops[2],0,0,288,264)
 if(dim){c.fillStyle='#080c26df';c.fillRect(0,0,288,264)}
 c.fillStyle='#10112566';c.beginPath();c.ellipse(x,y+56,19,5,0,0,7);c.fill()
 c.drawImage(sprite(2,dir,f,go,Math.floor(t)%37===32),x-72,y-120,144,192)
}
const views=names.map((name,i)=>{
 const a=document.createElement('article');a.style.setProperty('--tone',colors[i]);a.style.setProperty('--glow',colors[i]+'21')
 a.innerHTML='<canvas width="144" height="132" tabindex="0" role="button" aria-label="'+name+'"></canvas><div class="caption"><h2>'+name+'</h2><span>'+['เดิน • นักเวท','ก้าวเบา • นักบิน','บิน • เอลฟ์ป่า'][i]+'</span></div>'
 $('views').append(a)
 const canvas=a.querySelector('canvas')
 if(i===2){canvas.width=288;canvas.height=264;a.id='forestView'}
 a.onclick=()=>{choose(i)}
 a.tabIndex=0;a.setAttribute('role','button');a.setAttribute('aria-label',name);canvas.removeAttribute('tabindex');canvas.removeAttribute('role');a.onkeydown=e=>{if(e.key==='Enter'||e.code==='Space'){e.preventDefault();choose(i)}}
 canvas.onpointerdown=e=>{
  if(i!==chosen)return
  const box=canvas.getBoundingClientRect()
  if(i===2){aim((e.clientX-box.left)*288/box.width-144,(e.clientY-box.top)*264/box.height-132);return}
  let u=(e.clientX-box.left)/box.width*144-72
  target=Math.max(-24,Math.min(24,u));paused=false;sync()
 }
 return canvas.getContext('2d')
})
function press(node,v){node.setAttribute('aria-pressed',!!v)}
function options(id,list){list.forEach((x,i)=>$(id).add(new Option(x,i)));$(id).onchange=()=>{looks[chosen][id]=+$(id).value;cache.clear();sync()}}
options('hair',['แกละคู่','สั้นปัด','บ๊อบ','มวยหยก','มวยคู่','ยาวแสก','ครอป','ปัดข้าง','แสกกลาง','หยิกสั้น','คาดผม','เซอร์','เห็ด','หางม้า','เปียคู่','ลอนฟู','ฮิเมะ','มวยโบ'])
options('face',['ปกติ','ขยิบตา','โกรธ','หัวเราะ','ตกใจ','ง่วง'])
function swatches(id,field,items,n){
 items.forEach((x,i)=>{let b=document.createElement('button');b.className='swatch';b.style.setProperty('--color','#'+x.split(' ')[n]);b.setAttribute('aria-label',(n?'สีผม ':'สีผิว ')+(i+1));b.onclick=()=>{looks[chosen][field]=i;cache.clear();sync()};$(id).append(b)})
}
swatches('hairs','tint',Realms.tones,2);swatches('skins','skin',Realms.skin,0)
;['หน้า','ซ้าย','ขวา','หลัง'].forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{
  dir=i
  if(chosen===2){aim([offset,-70,70,offset][i],[52,alt,alt,-52][i]);return}
  target=null;sync()
 };$('turn').append(b)})
const wardrobes=[Realms.magicOutfits,Realms.spaceOutfits,Realms.outfits]
const tabs={outfit:'ชุดเซ็ต',top:'เสื้อ',bottom:'กางเกง / กระโปรง',hat:'หมวก'}
let tab='wing',rackKey='',rackStamp=''
let dim=false
const favorites=['top','race','wing']
function choose(i){
 if(i===chosen)return
 favorites[chosen]=tab
 chosen=i;tab=favorites[i];touring=false;keys.clear()
 target=null;offset=alt=0;sync()
}
const previousHats=[1,1,1]
function equip(key,index){
 const look=looks[chosen]
 if(key==='outfit'){
  look.outfit=index
  for(const field of ['top','bottom','hat'])delete look[field]
 }else look[key]=index
 cache.clear()
 sync()
}
for(const [key,title] of Object.entries({wing:'ปีก',race:'เผ่า',...tabs})){
 const btn=document.createElement('button')
 btn.textContent=title
 btn.dataset.slot=key
 btn.onclick=()=>{tab=key;sync()}
 $('tabs').append(btn)
}
$('hatToggle').onclick=()=>{
 const {hat}=Realms.parts(chosen,looks[chosen])
 if(hat>=0)previousHats[chosen]=hat
 equip('hat',hat<0?previousHats[chosen]:-1)
}
$('revert').onclick=()=>{
 if(tab!=='top'&&tab!=='bottom')return
 delete looks[chosen][tab]
 cache.clear()
 sync()
}
function dress(){
 const look=looks[chosen],sets=wardrobes[chosen],labels=Realms.labels[chosen]
 const {top,bottom,hat}=Realms.parts(chosen,look)
 const preset=top===bottom&&top<6&&Realms.parts(chosen,{outfit:top}).hat===hat?top:-1
 const current=tab==='outfit'?preset:{top,bottom,hat,wing:look.wing,race:look.race}[tab]
 // Set pieces can remain worn, but never appear in the standalone rack.
 const separate=tab==='top'||tab==='bottom'
 const first=separate?sets.length:0
 const names=tab==='wing'?Realms.wingStyles:tab==='race'?Realms.crew.map(v=>v.name):tab==='outfit'?sets.map(item=>item.name):labels[tab].slice(first)
 $('revert').hidden=!separate||current<first
 $('revert').textContent=tab==='top'?'คืนเสื้อเซ็ต':'คืนท่อนล่างเซ็ต'
 $('revert').title='คืนชิ้นจากเซ็ต'+sets[look.outfit].name
 const key=chosen+':'+tab
 const note=preset>=0?'เซ็ต'+sets[preset].name:'จับคู่เอง'
 const detail=[labels.top[top],labels.bottom[bottom],labels.hat[hat]||(chosen===1?'ในสถานี':'ไม่สวมหมวก')].join('  ·  ')
 if(rackKey!==key){
  rackKey=key
  $('closet').dataset.theme=chosen
  $('closet').dataset.slot=tab
  $('closet').querySelector('h2').textContent=['เวทมนตร์','อวกาศ','ป่าเอลฟ์'][chosen]
  const headLabel=chosen===1?'หูฟัง':'หมวก'
  $('tabs').querySelector('[data-slot="hat"]').textContent=headLabel
  $('outfits').setAttribute('aria-label','เลือก'+(tab==='hat'?headLabel:tabs[tab]))
  $('outfits').replaceChildren()
  names.forEach((name,position)=>{
   const i=first+position
   if(tab==='hat'&&chosen===1&&Realms.parts(1,{hat:i}).hat<0)return
   const b=document.createElement('button')
   b.dataset.item=i
   b.title=tab==='outfit'?sets[i].note:name
   b.innerHTML='<canvas aria-hidden="true"></canvas><span>'+name+'</span>'
   b.onclick=()=>equip(tab,i)
   $('outfits').append(b)
  })
 }
 $('tabs').querySelectorAll('button').forEach(btn=>{btn.hidden=btn.dataset.slot==='race'&&chosen!==1||btn.dataset.slot==='wing'&&chosen!==2;press(btn,btn.dataset.slot===tab)})
 $('hatToggle').textContent=chosen===1?(hat<0?'ใส่หูฟัง':'ถอดหูฟัง'):(hat<0?'ใส่หมวกคืน':'ถอดหมวก')
 $('note').textContent=tab==='race'?Realms.crew[look.race].bio:tab==='wing'?'ใช้ WASD หรือแตะฉากเพื่อบินเอง กด “บิน 4 ทิศ” เพื่อดูตัวอย่างอีกครั้ง':note+'   /   '+detail
 $('wingTools').hidden=tab!=='wing'
 $('wingColors').querySelectorAll('button').forEach((btn,i)=>press(btn,i===look.wingHue))
 $('glow').querySelectorAll('button').forEach((btn,i)=>press(btn,i===look.glow))
 const custom=typeof look.wingHue==='string'
 $('custom').classList.toggle('active',custom)
 $('tintWheel').value='#'+(custom?look.wingHue:Realms.wingHues[look.wingHue||0])
 const species=Realms.crew[look.race||0]
 $('skins').querySelector('b').textContent=look.race===3?'สีเปลือก':'สีผิว'
 $('skins').querySelectorAll('button').forEach((b,i)=>{b.style.setProperty('--color','#'+species.tones[i].split(' ')[0]);b.setAttribute('aria-label',(look.race===3?'สีเปลือก ':'สีผิว ')+(i+1))})
 press($('dim'),dim)
 const stamp=[key,look.hair,look.tint,look.skin,look.face,top,bottom,hat,look.wing,look.wingHue,look.glow,look.race].join()
 $('outfits').querySelectorAll('button').forEach(btn=>{
  const i=Number(btn.dataset.item)
  press(btn,i===current)
  if(stamp===rackStamp)return
  const candidate=tab==='outfit'?{...look,top:i,bottom:i,hat:i}:{...look,[tab]:i}
  const full=Realms.draw(chosen,tab==='race'?{...candidate,hat:-1,preview:tab}:tab==='wing'?{...candidate,preview:'wings'}:{...candidate,preview:tab})
  const cell=btn.firstChild
  // Zoom in on the garment in the picker while keeping the full look above.
  const [width,height,start]={wing:[48,36,-5],race:[40,42,-10],outfit:[48,44,-12],hat:[36,32,-12],top:[22,13,13],bottom:[18,11,19]}[tab]
  cell.width=width;cell.height=height
  cell.getContext('2d').drawImage(full,(width-48)/2,-(chosen===2?23:31)-start)
 })
 rackStamp=stamp
}
Realms.wingHues.forEach((hex,i)=>{
 const b=document.createElement('button')
 b.className='swatch'
 b.title=Realms.wingColors[i]
 b.setAttribute('aria-label',b.title)
 b.style.setProperty('--color','#'+hex)
 b.onclick=()=>equip('wingHue',i)
 $('wingColors').append(b)
})
$('tintWheel').oninput=e=>equip('wingHue',e.target.value.slice(1))
;['ปิด','เบา','กลาง','สว่าง'].forEach((v,i)=>{
 const b=document.createElement('button');b.textContent=v;b.onclick=()=>equip('glow',i)
 $('glow').append(b)
})
$('dim').onclick=()=>{dim=!dim;sync()}
$('single').onclick=()=>{
 const img=sprite(chosen,dir,Math.floor(t)%8,moving,false)
 const out=document.createElement('canvas');out.width=384;out.height=512
 const ctx=out.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(img,0,0,384,512)
 const a=document.createElement('a');a.href=out.toDataURL();a.download=names[chosen]+'-'+variant()+(inFlight(chosen)?'-air':'-ground')+'-view'+dir+'.png';a.click()
}
function variant(){
 const v=looks[chosen]
 return chosen===1?'crew'+v.race:chosen===2?'wing'+v.wing+'-hue'+v.wingHue+'-glow'+v.glow:'mage'
}
function inFlight(i){return i===2||(i===1&&!ground)}
function sync(){
 $('turn').querySelectorAll('button').forEach((b,i)=>b.textContent=(chosen===2?['↓ ลง','← ซ้าย','→ ขวา','↑ ขึ้น']:['หน้า','ซ้าย','ขวา','หลัง'])[i])
 $('idle').textContent=chosen===2?'ลอยตัว':'ยืนพัก'
 $('move').textContent=chosen===2?'บิน 4 ทิศ':'เดิน'
 $('fly').hidden=chosen!==1
 $('fly').textContent='ลอยตัว'

 dress()
 views.forEach((v,i)=>{const a=v.canvas.parentElement;a.classList.toggle('active',i===chosen);press(a,i===chosen)})
 for(let [id,n] of [['turn',dir],['hairs',looks[chosen].tint],['skins',looks[chosen].skin]])$(id).querySelectorAll('button').forEach((b,i)=>press(b,i===n))
 $('hair').value=looks[chosen].hair;$('face').value=looks[chosen].face
 press($('idle'),!moving);press($('move'),chosen===2?touring:moving&&(chosen!==1||ground));press($('fly'),moving&&!ground)
 views[2].canvas.parentElement.querySelector('.caption span').textContent=(moving||keys.size||target!==null?'บิน':'ลอยตัว')+' • เอลฟ์ป่า'
 views[1].canvas.parentElement.querySelector('.caption span').textContent=(ground?(moving?'เดิน':'พัก'):'ก้าวเบา')+' • นักบิน'
 views[0].canvas.parentElement.querySelector('.caption span').textContent=(moving?'เดิน':'พัก')+' • นักเวท'
 $('pause').textContent=paused?'▶ เล่น':'Ⅱ หยุด'
 $('save').textContent='↓ Sprite sheet'
}
$('reset').onclick=()=>{touring=false;looks[chosen]={...defaults[chosen],skin:0,face:0};previousHats[chosen]=[1,1,1][chosen];offset=alt=t=dir=0;cache.clear();target=null;sync()}
$('idle').onclick=()=>{touring=false;ground=true;moving=paused=false;target=null;offset=alt=t=0;sync()}
function playMotion(onFloor){
 ground=onFloor;moving=true;paused=false;target=null;offset=alt=t=0;sync()
}
$('move').onclick=()=>{if(chosen===2){beginFlight();sync()}else playMotion(true)}
$('fly').onclick=()=>playMotion(false)
$('pause').onclick=()=>{paused=!paused;sync()}
$('next').onclick=()=>{paused=true;t=Math.floor(t)+1;sync()}
onkeydown=e=>{
 if(e.defaultPrevented||['SELECT','INPUT'].includes(e.target.tagName))return
 if(e.code==='Space'&&e.target.tagName==='BUTTON')return
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)$('pause').click();return}
 if(!(e.code in codes))return
 e.preventDefault();touring=false;keys.set(e.code,codes[e.code]);dir=codes[e.code];paused=false;target=null;sync()
}
onkeyup=e=>{keys.delete(e.code);if(keys.size)dir=[...keys.values()].at(-1);sync()}
onblur=()=>keys.clear()
function sprite(i,d,f,go,blink){
 let k=[ground,i,d,f,go,blink].join()
 if(!cache.has(k))cache.set(k,Realms.draw(i,{...looks[i],motion:inFlight(i)?'float':'walk'},d,f,go,blink))
 return cache.get(k)
}
function render(now){
 const dt=Math.min(.05,(now-last)/1000);last=now
 if(!paused){
  t+=dt*(moving||keys.size||target!==null?9:6)
  if(chosen===2)advanceElf(dt)
  else if(keys.size){
   offset=Math.max(-24,Math.min(24,offset+[0,-1,1,0][dir]*dt*(ground?18:38)))
   alt=Math.max(-6,Math.min(6,alt+[1,0,0,-1][dir]*dt*22))
  }else if(target!==null){
   const dist=target-offset;dir=dist>0?2:1
   if(Math.abs(dist)<2){target=null;dir=0}else offset+=Math.sign(dist)*dt*(ground?18:38)
   $('turn').querySelectorAll('button').forEach((b,i)=>press(b,i===dir))
  }
 }
 const f=Math.floor(t)%8,go=moving||keys.size>0||target!==null
 $('frame').textContent='0'+(f+1)+' / 08'
 views.forEach((c,i)=>{
  if(i===2){drawElf(c,f,go);return}
  c.drawImage(backdrops[i],0,0)
  if(dim){c.fillStyle='#080c26e6';c.fillRect(0,0,144,132)}
  let x=72+Math.round(chosen===2?0:offset),y=108+Math.round(chosen===2?0:alt)
  c.fillStyle='#170f3659';c.beginPath();c.ellipse(x,y,inFlight(i)?(i===2?14:12):11,i===2?2:3,0,0,7);c.fill()
  for(let j=0;!dim&&j<17;j++){
   let a=8+(j*79+i*20)%128,b=(Math.floor(120+j*29-t*.45)%110+110)%110
   c.fillStyle=['#ffdb97','#bdeaff','#fff99c'][i];c.globalAlpha=.55+.42*Math.sin(t*.28+j)
   c.fillRect(a,b,1,1)
   if(j%5===0){c.fillRect(a-1,b,3,1);c.fillRect(a,b-1,1,3)}
  }
  c.globalAlpha=1;c.imageSmoothingEnabled=false
  c.drawImage(sprite(i,dir,f,go,Math.floor(t)%37===32),x-48,y-114,96,128)
 })
 requestAnimationFrame(render)
}
function sheet(i,go){
 const a=document.createElement('canvas');a.width=48*8;a.height=64*4
 for(let d=0;d<4;d++)for(let f=0;f<8;f++)a.getContext('2d').drawImage(sprite(i,d,f,go,!go&&f===7),f*48,d*64)
 return a
}
$('save').onclick=()=>{
 const a=document.createElement('a')
 const look=looks[chosen],{top,bottom,hat}=Realms.parts(chosen,look)
 const id=top===bottom&&top<6&&Realms.parts(chosen,{outfit:top}).hat===hat?wardrobes[chosen][top].id:
  'top'+top+'-bottom'+bottom+'-hat'+(hat<0?'off':hat)
 a.download=names[chosen]+'-'+id+'-'+variant()+'-'+(moving?(inFlight(chosen)?(chosen===2?'fly':'bound'):'walk'):'idle')+'.png'
 a.href=sheet(chosen,moving).toDataURL()
 a.click()
}
beginFlight();sync();requestAnimationFrame(render)
