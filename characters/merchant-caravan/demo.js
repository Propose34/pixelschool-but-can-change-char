const $=id=>document.getElementById(id)
let kind='park',d=2,f=0,royal=false,part='all',playing=true,last=performance.now()
const isNPC=()=>!['travel','park'].includes(kind)
const pressed=(el,state)=>el.setAttribute('aria-pressed',state)
function render(){
 scene($('stage'),kind,d,f,royal,part)
 $('clock').value=f;$('counter').textContent=(f+1)+' / 8'
 $('play').textContent=playing?'หยุด':'เล่น'
}
function chat(){
 if(kind!=='park'||part!=='all')return
 $('talk').style.left=(d===1?146:d===2?206:224)/352*100+'%'
 $('talk').hidden=!$('talk').hidden
}
$('chat').onclick=chat
$('stage').onclick=chat
function refresh(){
 $('talk').hidden=true
 const npc=isNPC()
 for(const id of ['park','travel','idle','walk','drive','greet'])pressed($(id),kind===id)
 pressed($('npc'),npc);pressed($('forest'),!royal);pressed($('royal'),royal)
 $('actions').hidden=!npc;$('coach').hidden=npc
 $('layer').querySelector('[value="driver"]').disabled=kind==='park'
 if(kind==='park'&&part==='driver')part='all'
 if(part==='driver'&&d===3)d=2
 $('chat').hidden=kind!=='park'||part!=='all'
 $('layer').value=part
 Array.from($('directions').children).forEach((el,i)=>{pressed(el,d===i);el.disabled=part==='driver'&&i===3})
 $('hint').textContent=npc?'พ่อค้า · 48 × 64 px ต่อเฟรม · กดปุ่มลูกศรเพื่อเปลี่ยนทิศ':
 'รถม้า · 192 × 144 px ต่อเฟรม · '+(part==='driver'?'มุมหลังคารถบังคนขับ จึงเว้นแถวสุดท้ายไว้':kind==='park'?'ดาวน์โหลดเฉพาะรถกับม้า เลือก Merchant เพื่อเก็บพ่อค้าแยกตัว':'เลือกทั้งคันหรือแยกเลเยอร์ได้')
 render()
}
function setKind(k){
 kind=k;part='all';f=0;playing=true;last=performance.now()
 if(isNPC())d=k==='drive'?2:0
 refresh()
}
for(const id of ['travel','park','idle','walk','greet','drive'])$(id).onclick=()=>setKind(id)
$('npc').onclick=()=>setKind('greet')
$('layer').onchange=e=>{part=e.target.value;refresh()}
$('forest').onclick=()=>{royal=false;refresh()}
$('royal').onclick=()=>{royal=true;refresh()}
;['หน้า','ซ้าย','ขวา','หลัง'].forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{d=i;refresh()};$('directions').append(b)
})
onkeydown=e=>{
 if(['INPUT','SELECT'].includes(e.target.tagName))return
 if(e.code==='KeyE'&&!e.repeat)chat()
 const dir=['ArrowDown','ArrowLeft','ArrowRight','ArrowUp'].indexOf(e.key)
 if(dir>=0){e.preventDefault();d=dir;refresh()}
}
$('play').onclick=()=>{playing=!playing;last=performance.now();render()}
$('clock').oninput=e=>{playing=false;f=Number(e.target.value);render()}
$('next').onclick=()=>{playing=false;f=(f+1)%8;render()}
function save(sheet){
 const out=sheet?Caravan.sheet(kind,royal,part):sprite(kind,d,f,royal,part)
 const link=document.createElement('a')
 link.download=[isNPC()?'merchant':royal?'royal':'forest',kind,part,sheet?'sheet':Caravan.dirs[d]+'-'+f].join('-')+'.png'
 link.href=out.toDataURL();link.click()
}
$('png').onclick=()=>save(false);$('sheet').onclick=()=>save(true)
function tick(t){
 const ms=kind==='travel'||kind==='walk'?115:180
 if(playing&&t-last>=ms){const n=Math.floor((t-last)/ms);f=(f+n)%8;last+=n*ms;render()}
 requestAnimationFrame(tick)
}
refresh();requestAnimationFrame(tick)
