// A small deterministic example. Supply elapsed milliseconds from the map clock.
// x and y refer to the ground (shadow), in map pixels. Never add lift twice.
const MerchantCycle=(()=>{
 const specs=[
  ['arrive',1800],['land',800],['greet',1200],['shop',4000],
  ['launch',800],['depart',1800],['away',800]
 ]
 function make({start=-48,stop=144,end=336,ground=144,shopMs=4000,awayMs=800}={}){
  let total=0
  const phases=specs.map(([state,ms])=>{
   if(state==='shop')ms=shopMs
   if(state==='away')ms=awayMs
   if(!Number.isFinite(ms)||ms<0)throw Error('Invalid duration')
   const begin=total;total+=ms
   return {state,begin,ms}
  })
  const ease=t=>t*t*(3-2*t)
  function sample(id,elapsed){
   const time=((elapsed%total)+total)%total
   const {state,begin,ms}=phases.find(v=>time<v.begin+v.ms)
   const local=time-begin,t=local/ms
   let x=stop,y=ground,d=0,action='idle',visible=true,alt=0
   const incoming=stop>start?2:1,outgoing=end>stop?2:1
   if(state==='arrive'||state==='depart'){
    const inbound=state==='arrive'
    const u=inbound?1-t:t
    x=stop+((inbound?start:end)-stop)*u*u
    y-=12*ease(u)
    alt=1
    action='fly';d=inbound?incoming:outgoing
   }else if(state==='land'||state==='launch'){
    const landing=state==='land'
    action=state;d=landing?incoming:outgoing;alt=landing?1-t:t
   }else if(state==='greet')action='greet'
   else if(state==='shop'){
    action=[id==='magic'?'hush':'scan','offer','idle'][Math.floor(local/1360)%3]
   }else visible=false
   let frame=Math.floor(local/100)%8
   if(state==='greet')frame=Math.floor(local/150)
   if(state==='shop')frame=Math.floor(local/170)%8
   if(state==='arrive')frame=(frame+6)%8
   return {x:Math.round(x),y:Math.round(y),d,action,frame,state,alt,visible,canTrade:state==='shop'||state==='greet'}
  }
  return {sample,phases,total}
 }
 return {make}
})()
