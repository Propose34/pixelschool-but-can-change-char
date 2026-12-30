const $=s=>document.querySelector(s),stage=$('#stage'),ctx=stage.getContext('2d')
const keys=new Set(),choices=[0,5,11],tour=[[177,115],[177,90],[50,90],[50,139],[172,139],[90,115]]
let scene,auto=false,target,index=0,last=0
function travel(on){
 auto=on;index=0;target=null
 $('#auto').textContent=on?'Ⅱ หยุดเดิน':'▶ เดินอัตโนมัติ'
}
function setName(pet){
 $('#name').textContent=pet.name
 $('#desc').textContent=pet.th+' · '+({fly:'บิน',float:'ลอย',walk:'เดิน',bounce:'เด้ง',hop:'กระโดด'})[pet.motion]
}
function choose(i){
 const pet=Pets.list[i],t=pet.theme
 choices[t]=i
 if(scene?.theme===t)scene.id=i
 else{scene=new Scene(i);target=null;index=0}
 document.body.style.setProperty('--hi',['#ffcc84','#9bf3b7','#92ddff'][t])
 document.body.style.setProperty('--tint',['#37283b','#143533','#163251'][t])
 setName(pet)
 document.querySelectorAll('nav button').forEach((el,j)=>el.setAttribute('aria-pressed',j===t))
 $('#pets').replaceChildren()
 Pets.list.forEach((item,j)=>{
  if(item.theme!==t)return
  const el=document.createElement('button'),art=Pets.canvas(48,40)
  el.className='option';el.setAttribute('aria-pressed',j===i)
  art.getContext('2d').drawImage(Pets.draw(j),0,-21)
  el.append(art,item.name,Object.assign(document.createElement('small'),{textContent:item.th}))
  el.onclick=()=>{scene.id=j;choices[t]=j;$('#pets [aria-pressed=true]').setAttribute('aria-pressed',false);el.setAttribute('aria-pressed',true);setName(item)}
  $('#pets').append(el)
 })
 scene.paint(ctx)
}
Pets.themes.forEach((s,t)=>{
 const b=document.createElement('button')
 b.append(s,Object.assign(document.createElement('span'),{textContent:Pets.list.filter(item=>item.theme===t).length}))
 b.onclick=()=>choose(choices[t]);$('nav').append(b)
})
$('#auto').onclick=()=>travel(!auto)
function download(mode){
 const a=document.createElement('a')
 a.download=Pets.list[scene.id].id+'-'+mode+'.png'
 a.href=(mode==='front'?Pets.draw(scene.id):Pets.sheet(scene.id,mode==='move')).toDataURL()
 a.click()
}
$('#snap').onclick=()=>download('front')
$('#idle').onclick=()=>download('idle')
$('#move').onclick=()=>download('move')
window.addEventListener('keydown',e=>{
 if(!['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].includes(e.code))return
 e.preventDefault();keys.add(e.code);travel(false)
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>keys.clear())
function point(e){
 const r=stage.getBoundingClientRect()
 travel(false)
 target=[Math.max(18,Math.min(198,(e.clientX-r.left)*216/r.width)),Math.max(84,Math.min(146,(e.clientY-r.top)*154/r.height))]
}
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);point(e)}
stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId)&&e.buttons)point(e)}
function tick(now){
 const dt=Math.min(.05,(now-last)/1000);last=now
 const down=(a,b)=>Number(keys.has(a)||keys.has(b))
 let x=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),y=down('KeyS','ArrowDown')-down('KeyW','ArrowUp')
 const g=auto?tour[index]:target
 if(g){
  x=g[0]-scene.hero.x;y=g[1]-scene.hero.y
  if(Math.hypot(x,y)<.1){target=null;if(auto)index=(index+1)%tour.length}
 }
 const scale=Math.min(g?1:Infinity,(auto?42:56)*dt/(Math.hypot(x,y)||1))
 scene.step(x*scale,y*scale,dt)
 scene.paint(ctx)
 requestAnimationFrame(tick)
}
choose(0);requestAnimationFrame(tick)
