// Pixel School | Academy merchants. Direction rows match Chibi Realms.
// 48 x 64 px, local ground point (24,57). Props use the same origin.
const Merchants=(()=>{
const {canvas,pen}=Caravan
const ids=['magic','space','forest'], dirs=Caravan.dirs
const acts=['idle','walk','greet','offer']
const actions=id=>id==='forest'?acts.slice(0,3):[...acts,id==='magic'?'hush':'scan','launch','fly','land']
const ink='#1c152b',black='#292338',fold='#41344e',rim='#63517a',violet='#8851aa',mauve='#ce87e3'
const brass='#a05a36',gold='#ffc15b',lemon='#fff1a0',cream='#fff9dc',rose='#fc7b8c',red='#a2324e'
const hair='#d7ccde',hairD='#9086a8',skin='#ffd39e',shade='#ce8067',brown='#5d323a'
const shell='#d8e9f7',white='#fffef9',metal='#8099c6',steel='#465682',navy='#263455',glass='#081d38'
const blue='#2887c1',teal='#32dcdf',cyan='#98ffff',green='#6cf8ab',jade='#12877e',orange='#fd7c32'
function draw(id='magic',d=0,f=0,act='idle'){
 if(!ids.includes(id)||!actions(id).includes(act)||!dirs[d])throw Error('Unknown NPC, action or direction')
 f=f&7
 if(id==='forest')return Caravan.merchant(d,f,act)
 const a=canvas(48,64),{c,r,p,line,path,poly,oval,ring,box,at,pair,gem}=pen(a)
 const hush=act==='hush',scan=act==='scan'
 const side=d===1||d===2,back=d===3,walk=act==='walk',greet=act==='greet',offer=act==='offer'
 const step=walk?[0,1,2,1,0,-1,-2,-1][f]:0,phase=[0,1,1,1,0,-1,-1,-1][f]
 const lift=offer?[0,2,5,6,6,6,5,2][f]:0,wave=greet?[0,2,5,4,5,4,3,1][f]:0
 const bob=walk?+(Math.abs(step)===2):+(phase>0),blink=f===6&&!walk
 c.translate(24,57);if(d===1)c.scale(-1,1)
 function spark(x,y,k){r(x-1,y,3,1,k);r(x,y-1,1,3,k);p(x,y,white)}
 function potion(x,y){
  at(x,y,()=>{
   box(-1,-6,3,4,brass);r(-1,-5,3,1,gold)
   ring(0,0,3,4,jade);r(-2,-2,5,2,cyan);r(-1,-3,3,1,white)
   r(-2,0,5,2,green);r(-1,2,3,1,teal);r(-1,-1,1,2,white)
   if(f===3||f===4||f===5)spark(side?0:f===3?4:-4,side?-9:-6,lemon)
  })
 }
 function basket(x,y){
  at(x,y,()=>{
   // Curved handle, folded cloth and sealed glass vials.
   path([[-5,1],[-5,-3],[-2,-6],[2,-6],[5,-3],[5,1]],ink)
   path([[-4,1],[-4,-3],[-1,-5],[1,-5],[4,-3],[4,1]],gold)
   box(-4,-4,4,6,jade);r(-3,-3,2,2,green);p(-2,-4,lemon)
   box(1,-3,4,5,violet);r(2,-3,2,1,mauve);p(3,-4,gold)
   poly([[-6,0],[6,0],[5,5],[3,6],[-3,6],[-5,5]],brass)
   r(-5,0,11,1,gold);r(-5,1,11,1,brown)
   for(let j=0;j<3;j++)for(let i=-4+(j%2);i<4;i+=3)r(i,j+2,2,1,j===0?gold:'#d8823d')
   r(-2,0,4,2,violet);p(-1,1,mauve);p(-1,2,gold)
  })
 }
 function broom(x,y){
  at(x,y,()=>{
   const lean=walk?Math.sign(step):0
   for(let j=-1;j<2;j++)line(j+2+lean,-31,j-1,-8,j===0?brass:ink)
   ring(2+lean,-31,2,2,gold);p(2+lean,-32,lemon)
   poly([[-3,-10],[1,-10],[4,-3],[3,-1],[0,-2],[-2,-1],[-7,-2],[-4,-6]],brass)
   path([[-3,-8],[-4,-4],[-5,-3]],gold);line(-1,-8,-2,-3,'#ed9540');line(0,-6,2,-3,gold)
   box(-4,-11,7,4,violet);r(-3,-10,5,1,gold);p(-2,-9,lemon)
   path([[1,-27],[4,-25],[4,-22]],violet);p(4,-22,gold)
  })
 }
 // Flight is drawn relative to the shadow on the ground. No extra altitude
 // is required from the map for transitions between idle and travel.
 const travel=act==='fly',air=travel||act==='launch'||act==='land'
 const k=travel?7:act==='launch'?f:act==='land'?7-f:0
 const up=[0,0,1,2,5,8,11,13][k]+(travel?[0,1,2,1,0,-1,-2,-1][f]:0)
 const gust=travel?phase:0
 function ride(){
  c.translate(0,-up)
  const sign=back?1:-1
  // The broom pivots up behind the rider before the knees fold.
  const tips=side?[[-12,-31],[-9,-32],[1,-30],[13,-23],[18,-14],[19,-11],[19,-10],[19,-10]]:
   [[13*sign,-31],[12*sign,-26],[8*sign,-19],[5*sign,-14],[2*sign,-9],[0,-7],[0,-6],[0,-6]]
  const [tx,ty]=tips[k]
  const bx=side?-14:sign*[15,14,12,9,6,3,0,0][k],by=side?-6+gust:-7
  if(side){
   // Bound straw, indigo sash and brass cap.
   const tip=by+(k<3?1:gust)
   poly([[bx+3,by-3],[-18,tip-5],[-22,tip-6],[-20,tip-2],[-22,tip-1],[-20,tip+1],[-22,tip+5],[-16,tip+4],[bx+3,by+2]],brass)
   line(-20,tip-4,-12,by-2,gold);line(-20,tip,-13,by,lemon);line(-18,tip+2,-13,by+1,gold)
   box(-13,by-4,4,8,violet);r(-12,by-3,1,6,gold)
   if(k>3){
    poly([[-6,-17],[-15,-13+gust],[-20,-14+gust],[-16,-10+gust],[-10,-9+gust],[-3,-9]],fold)
    path([[-18,-13+gust],[-13,-12+gust],[-6,-15]],violet)
   }
  }else if(!back){
   ring(bx,-7,5,5,brass);r(bx-3,-6,7,1,gold)
  }
  for(let j=-1;j<=1;j++)line(side?-11:bx,side?by+j:-6+j,tx,ty+j,j===0?brass:ink)
  if(k<4){ring(tx,ty,2,2,gold);p(tx,ty-1,lemon)}
  if(side){
   poly([[-7,-16],[4,-17],[7,-10],[4,-6],[-6,-5],[-12,-9]],black)
   path([[-9,-10],[-6,-8],[-2,-9]],rim)
   // Separate far and near boots straddle the shaft.
   const knee=Math.min(5,k)
   box(3,-7,5,7,ink);r(5,-3,4,2,brass)
   poly([[-4,-11],[knee,-10],[knee+2,-7],[knee-1,-1],[knee-5,-1],[knee-4,-5],[-6,-6]],violet)
   line(-4,-7,knee,-9,mauve)
   box(knee-5,-4,6,5,brown);r(knee-4,-3,4,1,gold);r(knee-1,-2,3,2,ink)
   if(k>3){
    line(6,-8,tx,ty,brass);ring(tx,ty,2,2,gold);p(tx,ty-1,lemon)
    r(15,-10,1,6,brass);gem(15,-4,green)
   }
   if(k<4){basket(4-k*3,-6+gust)}else{
    // The basket hangs on the far side of the saddle while travelling.
    path([[-6,-8],[-8,-4],[-6,-1],[0,-1],[1,-6]],brass)
    r(-7,-5,6,2,gold);r(-6,-3,5,2,brass);p(-5,-3,lemon);r(-6,-7,2,2,green);p(-4,-6,mauve)
   }
  }else{
   pair(()=>{box(2,-7,5,7,brown);r(3,-3,3,1,gold)})
   poly([[-6,-17],[6,-17],[10,-6],[5,-3],[-5,-3],[-10,-6]],black)
   path([[-8,-6],[0,-4],[8,-6]],rim)
   if(!back)poly([[0,-14],[5,-5],[-5,-5]],violet)
   basket(back?-11:11,-6+gust)
  }
 }
 function grip(hand){
  if(side){
   const x=[-13,-11,-7,0,6,9,10,10][k],y=[-12,-13,-14,-13,-10,-9,-9,-9][k]
   poly([[-2,-14],[x+1,y-2],[x,y+2],[0,-9],[-3,-9]],fold)
   line(0,-12,x,y,violet);hand(x,y)
  }else if(!back){
   const x=[-14,-11,-8,-5,-2,0,0,0][k]
   poly([[-6,-14],[x,-12],[x,-8],[-8,-10]],fold)
   hand(x,-10);hand(6,-10)
   box(x-1,-10,3,8,brass);ring(x,-4,3,3,gold);p(x,-5,lemon)
  }else{
   const x=[15,14,12,9,6,3,0,0][k]
   poly([[x-2,-8],[x+2,-8],[x+5,1],[x+2,0],[x,2],[x-5,1]],brass)
   line(x,-6,x,0,gold);line(x-1,-6,x-3,0,lemon);r(x-3,-7,7,2,violet)
  }
 }
 function witch(){
  const bx=side?-14:back?15:-15
  if(air&&k>0)ride()
  else{
  broom(bx,walk&&step>0?-1:0)
  for(const k of [-1,1]){
   const x=(side?k*(step||1):3*k)-2,y=-Math.max(k*step,0)
   box(x,y-6,5,6,brown);r(x+1,y-3,3,1,brass);p(x+2,y-3,gold)
   if(side)r(x+4,y-2,2,2,ink)
  }
  c.translate(0,-bob)
  const sway=walk?Math.sign(step):0
  poly([[-6,-17],[5,-17],[8,-11],[10+sway,-5],[7,-3],[-6,-3],[-10+sway,-5],[-8,-12]],black)
  poly([[-5,-15],[0,-12],[-3,-5],[-7+sway,-5]],fold,fold)
  if(!back){
   const m=side?4:0
   poly([[m,-14],[m+4,-5],[m-4,-5]],violet,ink)
   line(m,-12,m-3,-5,mauve);r(m-2,-5,5,1,gold)
  }else{
   path([[-5,-10],[0,-6],[5,-10]],rim);gem(0,-8,mauve)
  }
  path([[-8+sway,-6],[-5,-5],[0,-4],[6,-5],[8+sway,-6]],rim)
  }
  const hand=(x,y)=>{box(x-2,y-2,5,5,shade);r(x-1,y-1,3,2,skin);p(x,y+1,skin)}
  if(!(air&&k>0)){
  if(!back){
   const start=side?-4:-6
   poly([[start,-15],[bx+1,-13],[bx+1,-9],[start,-10]],fold)
   r(bx+2,-13,1,4,gold);hand(bx+1,-12)
  }else{box(6,-14,11,6,fold);hand(16,-12);box(-13,-14,7,6,fold);hand(-11,-12)}
  }
  // An asymmetrical hood with an embroidered moon clasp.
  poly([[-10,-15],[-12,-21],[-10,-29],[-6,-34],[0,-37],[6,-36],[10,-32],[10,-28],[12,-23],[11,-15],[6,-11],[-5,-11]],black)
  path([[-10,-24],[-8,-30],[-3,-34],[1,-35],[5,-34]],rim)
  path([[-9,-23],[-7,-29],[-3,-32],[0,-32]],fold)
  if(back){
   path([[-9,-26],[-7,-20],[0,-14],[7,-20],[9,-26]],fold)
   path([[-8,-18],[0,-12],[8,-18]],violet)
   oval(0,-24,4,4,gold);oval(2,-25,4,4,black);spark(3,-24,lemon)
  }else{
   const off=side?5:0
   at(off,-21,()=>{
    ring(0,0,9,8,ink,fold)
    ring(0,1,8,7,shade,brown);oval(0,1,7,5,skin)
    if(side){poly([[6,0],[10,2],[9,3],[6,3]],skin,brown);p(8,2,rose)}
    function curl(){
     oval(7,-1,2,5,hairD);r(6,-3,2,5,hair)
     ring(8,3,2,3,hair,hairD);r(7,2,2,1,white)
    }
    if(!side)pair(curl)
    else at(3,0,curl,true)
    poly([[-7,-4],[-3,-6],[2,-6],[6,-4],[5,-2],[2,-3],[0,-1],[-1,-3],[-5,-2]],hair,hairD)
    r(-3,-5,5,1,white);r(-6,-4,2,1,white)
    function lens(k=1){
     r(2,-1,3,1,hairD);p(5,-2,hairD)
     ring(4,2,3,2,gold,brown);r(2,1,5,3,'#ffdfb7')
     r(3+(hush?k*phase:0),blink||greet?2:1,2,blink||greet?1:2,ink);p(2,1,white)
     r(5,4,2,1,rose)
    }
    if(side)lens()
    else{pair(lens);r(-1,1,3,1,brass)}
    const m=side?5:0
    r(m,3,2,1,shade);r(m-1,5,3,1,brown);p(m+2,4,brown)
    if(greet)p(m,6,red)
   })
   const pin=side?-3:-8
   oval(pin,-27,3,3,gold);oval(pin+1,-28,3,3,black);p(pin,-27,lemon);p(pin+3,-28,gold)
   gem(side?4:0,-13,green)
  }
  if(air&&k>0){grip(hand);return}
  const x=back?-11:side?4:9,dy=walk?Math.sign(step):0
  basket(x,-7+dy)
  if(back&&(greet||offer)){
   const hx=offer?-16:-13,hy=-12-(offer?lift:wave)
   box(hx,hy,8,5,fold);hand(hx,hy)
   if(offer)potion(hx,hy-5)
  }
  if(!back){
   const xx=offer?(side?18:16):x,yy=offer?-6-lift:-12-wave+dy
   if(offer||wave)poly([[side?2:5,-13],[xx-1,yy-2],[xx+1,yy+1],[side?1:6,-9]],fold)
   if(hush&&f>0&&f<7){
    const x=side?11:1
    poly([[side?4:6,-11],[x,-13],[x,-10],[side?5:7,-8]],fold)
    hand(x,-13);r(x-1,-17,3,4,brown);r(x,-17,1,4,skin)
   }else hand(xx,yy)
   if(offer)potion(xx,yy-5)
  }
 }
 function robot(){
  const engine=air&&k>1
  const upBot=air?4+up:4+[0,1,2,2,1,0,-1,-1][f],slide=walk?phase:0
  function pod(x,y){
   const length=Math.min(9,k+2+gust)
   at(x,y,()=>{
    if(side){
     poly([[-2,-3],[-length-3,0],[-2,3]],blue,teal)
     line(-2,0,-length,0,white)
     box(-3,-4,8,9,steel);r(-2,-3,2,7,orange);r(0,-2,4,4,metal)
     r(-4,-2,1,5,cyan)
    }else{
     poly([[-2,1],[0,length+2],[2,1]],blue,teal);r(0,1,1,length,white)
     box(-3,-4,7,8,steel);r(-2,-3,5,3,shell);r(-2,0,5,2,orange)
     r(-2,3,5,1,cyan)
    }
   })
  }
  const fn=()=>{ // Engine pulse
   const h=engine?6+k+gust:walk?6+phase:4+phase
   poly([[-3,0],[3,0],[0,h]],blue,teal)
   r(-1,1,3,2,cyan);p(0,3,white)
   box(-5,-3,11,4,metal);r(-3,-2,7,1,steel)
  }
  c.translate(slide,-upBot)
  const hx=side?18:back?-16:16,hy=-7-lift
  function chip(){
   at(hx,hy-7,()=>{
    r(-4,3,9,1,blue);r(-2,2,5,1,cyan)
    const w=[2,3,4,4,4,4,3,2][f]
    box(-w,-4,w*2+1,6,teal,navy);r(-w+1,-3,w*2-1,1,cyan)
    if(w>1)r(-1,-2,3,2,navy);p(0,-2,white)
    for(let i=0;i<w*2;i+=2){p(i-w+1,-5,gold);p(i-w+1,2,gold)}
    if(f===2||f===4)spark(-3,-7,cyan)
   })
  }
  at(0,-2,fn)
  ring(0,-9,8,7,steel);box(-7,-14,15,11,shell);r(-6,-6,13,2,metal)
  if(back||side){
   const x=side?-7:0
   box(x-6,-14,13,11,steel);box(x-5,-14,11,6,orange)
   r(x-4,-13,9,1,gold);r(x-1,-11,3,3,navy);p(x,-10,cyan)
   for(let j=0;j<2;j++)r(x-4,-7+2*j,9,1,ink)
  }else{
   box(-5,-12,11,6,navy);r(-4,-11,9,3,glass)
   for(let i=0;i<3;i++){r(-4+3*i,-10,2,2,[teal,orange,mauve][i]);p(-4+3*i,-11,white)}
   r(-3,-6,5,1,steel);p(4,-6,orange)
  }
  function claw(x,y,k){
   const root=k*(side?3:7)
   for(let j=-1;j<=1;j++)line(root,-11+j,x,y+j,j?ink:metal)
   ring(x,y,3,4,metal);r(x-2,y-2,5,3,shell);r(x-2,y,5,1,orange)
   r(x-1,y+2,3,2,navy);p(x,y+2,teal)
  }
  if(engine){
   if(side){pod(-9,-9);claw(3,-10,1)}
   else pair(()=>{pod(10,-8);box(8,-13,6,4,metal);r(9,-12,4,1,white)})
  }else{
  if(!side)claw(back?10:-10,-8+slide,back?1:-1)
  if(!offer&&!greet)claw(side?1:back?-10:10,-8-slide,back?-1:1)
  }
  const ant=side?-5:0
  r(ant-1,-34,3,7,ink);r(ant,-34,1,5,metal)
  ring(ant,-34,2,2,f<4?orange:teal);p(ant,-35,white)
  // Rounded enamel shell with a recessed display and a barcode on the rear.
  box(-10,-29,21,16,metal);box(-12,-27,25,12,metal)
  r(-10,-27,21,12,shell);r(-8,-29,17,2,shell)
  r(-7,-29,11,1,white);r(-10,-26,3,1,white)
  r(-9,-15,19,2,metal);r(-6,-13,13,1,steel)
  if(back){
   box(-7,-26,15,9,steel,navy);r(-6,-25,13,7,metal)
   for(let x=-5;x<=5;x+=2)r(x,-24,1,4,navy)
   r(-5,-19,6,1,shell);r(3,-19,3,1,teal)
  }else{
   const x=side?6:0,w=side?6:10
   box(x-w,-26,w*2+1,11,navy);r(x-w+1,-25,w*2-1,9,glass)
   r(x-w+2,-25,w*2-4,1,'#234869')
   function eye(){
    if(blink)r(3,-20,3,1,teal)
    else if(greet)path([[2,-20],[4,-22],[6,-20]],cyan)
    else{r(3,-22,3,4,teal);r(3,-22,2,3,cyan);r(3,-22,2,1,white)}
    r(6,-18,2,1,orange)
   }
   if(engine){const j=side?x+2:0;path([[j-3,-19],[j,-22],[j+3,-19]],cyan);r(j-1,-19,3,1,teal)}
   else if(scan){r(x-w+2,-21,2*w-3,1,blue);r(x+phase*2-1,-23,3,6,teal);r(x+phase*2,-23,1,6,white)}
   else if(side)at(x-2,0,eye);else pair(eye)
   if(!side)path([[-1,-19],[0,-18],[1,-19]],cyan)
   r(x-3,-28,7,2,orange);r(x-2,-28,5,1,gold)
  }
  function ear(){box(10,-24,5,8,orange);r(11,-23,3,1,gold);r(11,-21,3,3,steel);p(12,-20,cyan)}
  if(!side)pair(ear);else at(8,0,ear,true)
  if(scan){r(-3,-34,7,1,teal);p(-4,-34,white);p(4,-34,white)}
  if(greet||offer){
   claw(hx,offer?hy:-8-wave*2,back?-1:1)
   if(offer)chip()
  }
 }
 if(id==='magic')witch();else robot()
 return a
}
function sheet(id,act){
 const a=canvas(384,256),c=a.getContext('2d')
 for(let d=0;d<4;d++)for(let f=0;f<8;f++)c.drawImage(draw(id,d,f,act),48*f,64*d)
 return a
}
return {ids,dirs,acts,actions,draw,sheet}
})()
