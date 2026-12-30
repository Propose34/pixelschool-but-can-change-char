const $=id=>document.getElementById(id),press=(b,v)=>b.setAttribute('aria-pressed',v)
let route=MerchantCycle.make(),time=2200,paused=false,manual=false,d=2,x=144,y=135,prev=performance.now()
const keys=new Set()
function render(){
 const show=id=>manual?{x:Math.round(x),y:Math.round(y),d,action:'fly',frame:Math.floor(time/100)%8,visible:true,alt:1}:route.sample(id,time)
 for(const id of characters)scene($(id),id,show(id),time)
 const now=show('magic')
 $('pause').textContent=paused?'เล่น':'หยุด'
 $('time').value=Math.floor(time)
 $('stamp').textContent=(time/1000).toFixed(1)+' / '+(route.total/1000).toFixed(1)+' s'
 Array.from($('phases').children).forEach((v,i)=>press(v,route.phases[i].state===now.state))
 Array.from($('manual').children).forEach((v,i)=>press(v,i===d))
}
function mode(m){
 manual=m;paused=false;keys.clear();$('manual').hidden=!m;$('schedule').hidden=m
 press($('cycle'),!m);press($('fly'),m)
 x=144;y=135;render()
}
$('cycle').onclick=()=>mode(false)
$('fly').onclick=()=>mode(true)
$('pause').onclick=()=>{paused=!paused;render()}
$('restart').onclick=()=>{time=0;mode(false)}
$('step').onclick=()=>{paused=true;time=(time+100)%route.total;render()}
$('stay').onchange=()=>{
 route=MerchantCycle.make({shopMs:Number($('stay').value)*1000})
 $('time').max=route.total-1;time=route.phases[3].begin;mode(false)
}
$('time').oninput=()=>{time=Number($('time').value);paused=true;render()}
;['บินเข้า','ลงจอด','ทักทาย','เปิดร้าน','ขึ้นบิน','บินออก','พักรอบ'].forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=name
 b.onclick=()=>{time=route.phases[i].begin;paused=false;render()};$('phases').append(b)
})
;['หน้า ↓','ซ้าย ←','ขวา →','หลัง ↑'].forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>{d=i;render()};$('manual').append(b)
})
const codes={KeyS:0,KeyA:1,KeyD:2,KeyW:3,ArrowDown:0,ArrowLeft:1,ArrowRight:2,ArrowUp:3}
onkeydown=e=>{
 if(e.target.matches('select,input')||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.code in codes){e.preventDefault();if(!manual)mode(true);keys.add(e.code);d=codes[e.code];paused=false}
}
onkeyup=e=>{keys.delete(e.code);if(keys.size)d=codes[Array.from(keys).pop()]}
onblur=()=>keys.clear()
$('save').onclick=()=>{
 const a=document.createElement('a'),id=$('who').value,act=$('act').value
 a.download=id+'-'+act+'.png';a.href=Merchants.sheet(id,act).toDataURL();a.click()
}
function tick(t){
 const dt=Math.min(80,t-prev);prev=t
 if(!paused){
  time=(time+dt)%route.total
  if(manual&&keys.size){
   x=Math.max(48,Math.min(240,x+[0,-1,1,0][d]*dt*.09))
   y=Math.max(110,Math.min(158,y+[1,0,0,-1][d]*dt*.09))
  }
  render()
 }
 requestAnimationFrame(tick)
}
mode(false);requestAnimationFrame(tick)
