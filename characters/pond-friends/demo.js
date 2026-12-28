const $=id=>document.getElementById(id)
const pos={x:168,y:64}
let target=null
let act='swim',dir='right',f=0,pick=-1,playing=true,last=0
function pressed(b,value){b.setAttribute('aria-pressed',value)}
function render(){
 scene($('pond'),act,dir,f,pick,$('fx').checked,pos)
 $('time').value=f
 $('frame').textContent=String(f+1).padStart(2,'0')+' / '+spec[act].frames
}
function refresh(){
 const s=spec[act]
 $('time').max=s.frames-1
 $('effect').hidden=act==='swim'
 $('play').textContent=playing?'หยุด':'เล่น'
 pressed($('all'),pick<0);pressed($('swim'),act==='swim');pressed($('jump'),act==='jump')
 Array.from($('cast').children).forEach(b=>pressed(b,Number(b.dataset.i)===pick))
 const labels={front:'หน้า',left:'ซ้าย',right:'ขวา',back:'หลัง'}
 $('dirs').replaceChildren()
 for(const d of s.dirs){
  const b=document.createElement('button');b.textContent=labels[d];pressed(b,dir===d)
  b.onclick=()=>{target=null;dir=d;refresh()};$('dirs').append(b)
 }
 $('detail').textContent=(pick<0?'ดาวน์โหลดทั้ง 3 ตัวในภาพเดียว เรียงจากบนลงล่างเป็นปลาคาร์ป พญานาค และปลากัด หรือเลือกตัวที่ต้องการ':names[pick])+' · '+s.w+' × '+s.h+' px ต่อเฟรม · '+s.frames+' เฟรมต่อทิศ'
 render()
}
for(const i of [0,2,1]){
 const a=document.createElement('canvas');a.width=48;a.height=36
 a.getContext('2d').drawImage(getFrame(ids[i],'swim','right',2),0,-17)
 const b=document.createElement('button');b.append(a,names[i]);b.dataset.i=i
 b.onclick=()=>{target=null;pos.x=168;pos.y=64;pick=i;refresh()};$('cast').append(b)
}
function mode(action){
 target=null;act=action;playing=true;last=performance.now()
 if(!spec[act].dirs.includes(dir))dir='right'
 f=0;refresh()
}
$('jump').onclick=()=>mode('jump')
$('swim').onclick=()=>mode('swim')
$('all').onclick=()=>{target=null;pick=-1;refresh()}
$('fx').onchange=refresh
$('play').onclick=()=>{playing=!playing;last=performance.now();refresh()}
$('time').oninput=()=>{playing=false;f=Number($('time').value);refresh()}
$('next').onclick=()=>{playing=false;f=(f+1)%spec[act].frames;refresh()}
function exportArt(full){
 const chosen=pick<0?[0,2,1]:[pick],s=spec[act],a=document.createElement('canvas')
 const layer=act==='jump'&&!$('fx').checked?'body':'full'
 const h=s.h*(full?s.dirs.length:1)
 a.width=s.w*(full?s.frames:1);a.height=h*chosen.length
 chosen.forEach((i,j)=>a.getContext('2d').drawImage(full?PondFriends.sheet(ids[i],act,layer):getFrame(ids[i],act,dir,f,layer),0,h*j))
 const link=document.createElement('a')
 link.download=[pick<0?'pond':ids[pick],act,layer,full?'sheet':dir+'-'+f].join('-')+'.png'
 link.href=a.toDataURL();link.click()
}
$('save').onclick=()=>exportArt(true)
$('png').onclick=()=>exportArt(false)
$('pond').onpointerdown=e=>{
 if(act!=='swim')return
 const b=$('pond').getBoundingClientRect(),x=(e.clientX-b.left)*336/b.width,y=(e.clientY-b.top)*124/b.height
 if(pick<0){
  const j=Math.max(0,Math.min(2,Math.round((x-62)/106)))
  pick=[0,2,1][j];pos.x=62+j*106;pos.y=64
 }
 target={x:Math.max(53,Math.min(283,x)),y:Math.max(49,Math.min(76,y))}
 playing=true;refresh()
}
let prev=performance.now()
function animate(t){
 const dt=Math.min(50,t-prev);prev=t
 if(playing&&target){
  const dx=target.x-pos.x,dy=target.y-pos.y,len=Math.hypot(dx,dy),step=dt*.065
  if(len<=step){Object.assign(pos,target);target=null}
  else{
   const next=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'back':'front')
   if(dir!==next){dir=next;refresh()}
   pos.x+=dx*step/len;pos.y+=dy*step/len
  }
  render()
 }
 const s=spec[act]
 if(playing&&t-last>=s.ms){
  const delta=Math.floor((t-last)/s.ms)
  f=(f+delta)%s.frames;last+=delta*s.ms;render()
 }
 requestAnimationFrame(animate)
}
mode('swim');requestAnimationFrame(animate)
