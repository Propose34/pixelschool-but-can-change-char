const $=id=>document.getElementById(id)
const roster=[
 ['Magic','ยายม่านหมอก · แม่ค้าหลังเลิกเรียน','#f6b4d9',['ชู่ว… ครูเวรเดินผ่านไปหรือยังจ๊ะ','ยาหมึกล่องหนจ้ะ แต่ห้ามเอาเข้าห้องสอบนะ','ถ้าใครถาม ยายแค่มากวาดพื้นจ้ะ']],
 ['Space','KIP-07 · หุ่นขายอะไหล่','#86e9ff',['สวัสดีลูกเรือ ต้องการอะไหล่ชิ้นไหนครับ','ชิปแปลภาษารุ่นนี้ฟังเสียงดาวเคราะห์ได้ด้วยครับ','สแกนเสร็จแล้ว ใช้กับหมวกของคุณได้ครับ']],
 ['Forest','พ่อค้าเอลฟ์ · รถม้าป่าดอกไม้','#aaefbc',['แวะดูของก่อนได้นะ!','ลูกโอ๊กกับผลไม้เพิ่งเก็บมาเมื่อเช้าเลย','พรุ่งนี้เจอกันที่สะพานไม้เหมือนเดิมนะ']]
]
const labels={idle:'ยืนพัก',walk:'เดิน',greet:'ทักทาย',hush:'จุ๊ ๆ',offer:'โชว์ขวดยา',scan:'สแกน'}
const {ids,actions}=Merchants
let current=0,action='offer',frame=3,d=0,cart=true,playing=true,last=performance.now()
const progress=[1,0,0]
const pressed=(e,state)=>e.setAttribute('aria-pressed',state)
const stages=roster.map(([title,caption,accent],i)=>{
 const b=document.createElement('button'),a=Caravan.canvas(216,182)
 b.style.setProperty('--accent',accent)
 b.innerHTML='<span class="caption"><strong>'+title+'</strong><em>'+caption+'</em></span>'
 b.prepend(a);$('cast').append(b)
 b.onclick=()=>{current=i;action=i===2?'greet':'offer';progress[i]=i===2?0:1;d=0;frame=3;refresh()}
 return a
})
function render(){
 stages.forEach((a,i)=>stage(a,ids[i],i===current?d:0,frame,i===current?action:i===2?'greet':'idle',cart))
 $('frame').textContent=(frame+1)+' / 8'
 $('play').textContent=playing?'หยุด':'เล่น'
}
function refresh(){
 stages.forEach((a,i)=>pressed(a.parentNode,i===current))
 $('who').textContent=roster[current][1].split(' · ')[0]
 $('line').textContent=roster[current][3][progress[current]]
 pressed($('cart'),cart)
 $('actions').replaceChildren()
 for(const act of actions(ids[current])){
  const b=document.createElement('button')
  b.textContent=current===1?({idle:'ลอยตัว',walk:'เคลื่อนที่',offer:'โชว์ชิป'}[act]||labels[act]):labels[act]
  pressed(b,act===action);b.onclick=()=>{action=act;frame=0;refresh()};$('actions').append(b)
 }
 Array.from($('directions').children).forEach((b,i)=>pressed(b,d===i))
 render()
}
;['หน้า','ซ้าย','ขวา','หลัง'].forEach((text,i)=>{
 const b=document.createElement('button');b.textContent=text;b.onclick=()=>{d=i;refresh()};$('directions').append(b)
})
$('chat').onclick=()=>{
 const k=progress[current]=(progress[current]+1)%3
 action=[['hush','offer','greet'],['greet','offer','scan'],['greet','idle','greet']][current][k]
 d=0;frame=0;playing=true;refresh()
}
$('cart').onclick=()=>{cart=!cart;refresh()}
$('play').onclick=()=>{playing=!playing;last=performance.now();render()}
$('next').onclick=()=>{playing=false;frame=(frame+1)%8;render()}
onkeydown=e=>{
 if(e.code==='KeyE'&&!e.repeat)$('chat').click()
 const i=['ArrowDown','ArrowLeft','ArrowRight','ArrowUp'].indexOf(e.key)
 if(i!==-1){e.preventDefault();d=i;refresh()}
}
function save(sheet){
 const id=ids[current],a=sheet?Merchants.sheet(id,action):frameFor(id,d,frame,action)
 const link=document.createElement('a');link.href=a.toDataURL()
 link.download=id+'-'+action+'-'+(sheet?'sheet':Merchants.dirs[d]+'-'+frame)+'.png';link.click()
}
$('png').onclick=()=>save(false);$('sheet').onclick=()=>save(true)
function tick(t){
 const ms=action==='walk'?115:170
 if(playing&&t-last>=ms){const steps=Math.floor((t-last)/ms);frame=(frame+steps)%8;last+=steps*ms;render()}
 requestAnimationFrame(tick)
}
refresh();requestAnimationFrame(tick)
