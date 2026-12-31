// Pixel School • Sky Guardians. Native pixel coordinates, no smoothing.
const Guardians=(()=>{
const W=96,H=80,dirs=['front','left','right','back'],ids=['phoenix','galaxy-whale']
function canvas(w=W,h=H){return Object.assign(document.createElement('canvas'),{width:w,height:h})}
const {round:R,sin,cos,PI}=Math
const colors=['23152f','782142','bb2445','eb3936','ff7127','ffb329','ffe46a','fff6ab','fffef2','33e9e0','1875a0','152253','243379','394bbb','5965e8','969aff','bf8aff','f5a6ff','65cdff','bffafe','e8ffff','225d96','a24294','693ab5','ffa0a1','451644','b1a2ff','ffcb64']
function draw(id,dir='right',frame=0,motion='move',fx=true){
 if(!ids.includes(id)||!dirs.includes(dir)||!['idle','move'].includes(motion))throw Error('Unknown animation')
 const cell=canvas(),c=cell.getContext('2d'),ink=new Int8Array(W*H).fill(-1)
 const bird=id==='phoenix',side=dir==='right'||dir==='left',back=dir==='back',moving=motion==='move'
 const t=frame*PI/8,amp=moving?1:.64,beat=sin(t),lift=R((moving?2.1:1.3)*cos(t)),blink=!moving&&frame%16===13
 let X=48,Y=40+lift,flip=1
 function dot(x,y,k){
  x=X+flip*R(x);y=Y+R(y)
  if(x>=0&&x<W&&y>=0&&y<H)ink[y*W+x]=k
 }
 function at(x,y,fn,mirror=false){
  const ox=X,oy=Y,of=flip
  X+=flip*R(x);Y+=R(y);if(mirror)flip*=-1
  fn();X=ox;Y=oy;flip=of
 }
 function both(fn){fn();at(0,0,fn,true)}
 function rect(x,y,w,h,k){for(let i=0;i<w;i++)for(let j=0;j<h;j++)dot(x+i,y+j,k)}
 function oval(x,y,rx,ry,k){
  for(let j=-ry;j<=ry;j++){
   const w=Math.floor((rx+.48)*Math.sqrt(1-j*j/(ry+.42)**2))
   rect(x-w,y+j,2*w+1,1,k)
  }
 }
 function line(k,x,y,u,v){
  const N=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))))
  for(let i=0;i<=N;i++)dot(x+(u-x)*i/N,y+(v-y)*i/N,k)
 }
 function poly(k,...coords){
  const p=coords.map(R),n=p.length
  let lo=90,hi=-90
  for(let i=0;i<n;i+=2){lo=Math.min(lo,p[i+1]);hi=Math.max(hi,p[i+1])}
  for(let y=lo;y<=hi;y++){
   const hit=[]
   for(let i=0,j=n-2;i<n;j=i,i+=2){
    const a=p[i+1],b=p[j+1]
    if((y<a)!==(y<b))hit.push(p[i]+(y-a)*(p[j]-p[i])/(b-a))
   }
   hit.sort((a,b)=>a-b)
   for(let i=0;i+1<hit.length;i+=2)for(let x=R(hit[i]);x<=R(hit[i+1]);x++)dot(x,y,k)
  }
  for(let i=0;i<n;i+=2)line(k,p[i],p[i+1],p[(i+2)%n],p[(i+3)%n])
 }
 function star(x,y,k=7,r=1){
  line(k,x-r,y,x+r,y);line(k,x,y-r,x,y+r);dot(x,y,8)
  if(r>1){dot(x-1,y-1,k);dot(x+1,y+1,k);dot(x+1,y-1,k);dot(x-1,y+1,k)}
 }
 function eye(x,y,k){
  if(blink){line(0,x-1,y,x+2,y);dot(x+3,y-1,0);return}
  oval(x,y,2,3,0);rect(x-1,y+1,3,2,k);dot(x+1,y+2,8);rect(x-1,y-2,2,2,8);dot(x+2,y-2,0)
 }
 // Curved feathers and streamers, built around a moving center line.
 function plume(x,y,u,v,bend,width,pal){
  const L=Math.hypot(u-x,v-y)||1,nx=(y-v)/L,ny=(u-x)/L,N=Math.ceil(L*1.6)
  for(let j=0;j<=N;j++){
   const q=j/N,off=bend*4*q*(1-q),a=x+(u-x)*q+nx*off,b=y+(v-y)*q+ny*off
   const w=width*Math.pow(1-q,.68)*(.67+1.01*sin(q*PI))
   for(let i=-w;i<=w+.15;i+=.4){
    const s=i/(w||1)
    dot(a+nx*i,b+ny*i,pal[s>.69?0:q>.86?4:s<-.49?3:s>.06?1:2])
   }
  }
 }
 function phoenix(){
  const wing=()=>{
   const high=amp*beat
   const rootX=side?-1:5,rootY=1
   const down=side?Math.max(0,-high):0
   const jointX=side?-11+10*down:18,jointY=-7-9*high+6*down
   const feathers=[]
   for(let i=0;i<7;i++){
    const x=side?(-31+i*3.05+4*high)*(1-down)+(-9-2.5*i)*down : 42-i*3.6-Math.abs(high)*2
    const y=((side?-13:-12)+i*(side?4.4:4.6)-18*high+i*high*.72)*(1-down)+(27-i*3.7)*down
    feathers.push([x,y])
   }
   poly(1,rootX,rootY,jointX,jointY-3,...feathers.map(([x,y])=>[x*.73,y*.72]).flat(),rootX,rootY+6)
   for(let i=6;i>=0;i--){
    const [x,y]=feathers[i]
    plume(jointX*.65+rootX*.35,jointY*.78+i*.86,x,y,side?-1.6:1.6,2.85,[1,2,3,4,6])
    const jx=jointX*.57+rootX*.43
    plume(jx,jointY*.8+i*.62,x*.79,y*.79,side?-1:1,2.5,[2,3,4,5,7])
   }
   for(let i=1;i<7;i++){
    const [x,y]=feathers[i]
    const a=jointX*.61+rootX*.39,b=jointY*.8+i*.43
    const midX=a*.42+x*.58,midY=b*.42+y*.58
    line(3,midX,midY,x*.91,y*.91)
    line(5,midX,midY-1,x*.86,y*.86-1)
    dot(x*.79,y*.79-1,7)
   }
   for(let i=4;i>=0;i--){
    const [x,y]=feathers[i+1]
    plume(rootX,rootY+1,x*.66,y*.7-2,side?-1:1,2.85,[2,4,5,6,7])
   }
   poly(3,rootX,rootY+4,rootX,rootY-3,jointX,jointY-3,jointX+(side?-4:4),jointY-2,jointX,jointY+3)
   line(6,rootX,rootY-3,jointX,jointY-3)
   line(5,rootX,rootY-2,jointX,jointY-2)
   star(jointX,jointY,7)
  }
  function tail(){
   const sway=sin(t+.9)
   for(const i of [-2,2,-1,1,0]){
    const x=side?-41+Math.abs(i)*4: i*10+4*sway
    const y=side?10+i*6+4*sin(t-i*.48):32-Math.abs(i)*5+2*sin(t-i)
    plume(side?-5:i,7,x,y,side?-4+.9*i:2*i+2*beat,i===0?4:2.6,[1,2,3,4,5])
    plume(side?-5:i,7,x*.93,y*.98,side?-4+.9*i:2*i+2*beat,i===0?2.5:1.6,[3,4,5,6,7])
    if(i===0&&fx)star(x*.82,y+1,6)
   }
  }
  function face(){
   const crest=sin(t)*1.5
   for(let i=-1;i<=1;i++){
    const tip=side?-14-i*5+crest:8*i+crest,top=-22+7*Math.abs(i)
    plume(i*3,-6,tip,top,side?2:1.4,3.6,[1,3,4,5,6])
    plume(i*3,-6,tip*.91,top+2,side?2:1.4,1.6,[4,5,6,7,8])
   }
   oval(0,0,10,9,1);oval(0,-1,10,8,3);oval(-1,-4,8,5,4)
   if(back){
    both(()=>{poly(2,0,1,10,-3,9,3,4,9,3,5,0,10);line(5,0,5,8,0)})
    star(0,-4,6);return
   }
   function cheek(){
    poly(2,2,0,13,-3,10,3,12,4,4,9,0,8)
    poly(5,0,1,11,-2,8,3,10,4,3,7,0,7)
    oval(4,2,4,4,7);oval(4,3,3,3,8)
    eye(4,1,10);line(24,6,4,7,4)
   }
   if(side){
    at(9,0,cheek,true)
    poly(1,8,2,13,3,14,5,12,7,12,5,8,5)
    poly(6,8,2,12,3,13,5,11,4,9,4)
    poly(5,-2,-2,-13,-4,-8,0,-11,1,-3,4)
    line(6,-12,-4,-4,-2)
    line(1,1,-3,7,-2)
   }else{
    both(cheek)
    poly(1,-3,3,0,1,3,3,0,8);poly(5,-2,3,0,2,2,3,0,6);line(7,-1,3,1,3)
   }
   const jewel=side?7:0
   poly(6,jewel,-8,jewel+2,-5,jewel,-2,jewel-2,-5)
   rect(jewel,-6,1,3,9);dot(jewel,-6,8)
  }
  tail()
  if(!side&&!back)both(wing)
  if(side)at(10,-2,()=>plume(-2,2,-5,-15-12*beat,3,4,[1,2,3,4,6]))
  oval(side?2:0,4,side?13:9,9,1);oval(side?2:0,3,side?12:8,8,3)
  if(!back){
   at(side?9:0,4,()=>{
    both(()=>{poly(5,0,-6,7,-4,6,0,4,5,3,3,0,8);poly(7,0,-5,6,-4,4,0,3,2,2,1,0,6)})
    poly(1,-3,0,0,-3,3,0,0,4);poly(9,-2,0,0,-2,2,0,0,3);dot(0,-1,8)
   })
   for(const x of [-4,4]){rect(x,11,2,3,5);rect(x-1,13,3,1,6);dot(x+2,14,1)}
  }
  if(side)wing()
  at(side?14:0,-7,face)
  if(back){both(wing);plume(0,-1,0,13,1,5,[1,2,3,4,6])}
 }
 function whale(){
  function flukes(){
   const a=side?2:0
   both(()=>{
    poly(11,0,0,2,-6,8,-10+a,15,-11+a,12,-5,8,0,4,2,0,2)
    poly(13,0,0,3,-5,9,-9+a,14,-10+a,10,-4,6,0,3,1)
    poly(15,2,-3,7,-8+a,14,-10+a,9,-6+a,5,-4)
    line(19,8,-8+a,14,-10+a);line(18,3,1,10,-4)
    dot(7,-5,17)
   })
  }
  function fin(){
   const v=R(amp*beat*5)
   poly(11,0,-3,6,-5,14,1+v,20,4+v,15,7+v,8,7,2,4)
   poly(13,1,-2,6,-4,14,2+v,18,4+v,14,6+v,8,6,2,3)
   poly(14,1,-2,6,-4,13,2+v,8,1,4,1)
   line(18,8,5,16,4+v);line(19,12,5+v,17,4+v)
   star(6,0,19);dot(9,2,17)
  }
  function night(){
   // Rose nebula sweeping across the back, with an inlaid constellation.
   poly(14,-15,-5,-8,-10,-1,-10,5,-13,10,-11,15,-8,7,-9,1,-6,-6,-6,-12,-2)
   poly(23,-15,-5,-10,-8,-4,-9,0,-8,5,-11,12,-10,5,-9,0,-6,-5,-5)
   line(16,-13,-6,-7,-8);line(16,-7,-8,-1,-7);line(16,-1,-7,5,-10)
   for(const [x,y] of [[-13,-2],[-9,-10],[-4,-4],[3,-5],[7,-12],[11,-7],[14,-3],[-1,-12],[-11,-5]])dot(x,y,17)
   line(15,-12,-6,-6,-3);line(15,-6,-3,1,-7);line(15,1,-7,9,-6)
   star(-12,-6,19);star(-6,-3,17);star(1,-7,19,2);star(9,-6,7)
  }
  function crescent(x,y){
   oval(x,y,4,4,27);oval(x+1,y-1,3,3,14)
   line(7,x-3,y-1,x-3,y+1);line(7,x-2,y+2,x+1,y+3);star(x+2,y-2,8)
  }
  const wave=amp*sin(t-.5)
  if(side){
   const ty=R(-5+wave*9)
   at(-29,ty,flukes)
   for(let i=0;i<=28;i++){
    const q=i/28,center=R(ty*(1-q)**2+sin(q*PI)*5),w=R(3+q*5+q*q*4)
    const x=i-29
    rect(x,center-w,1,w*2+1,11)
    rect(x,center-w+1,1,w*2-1,12);rect(x,center-w+1,1,w,13)
    dot(x,center-w+1,15);dot(x,center+w-1,18)
    if(i%5===0)dot(x,center-1,17);if(i%4===2)dot(x,center-2,18)
   }
   star(-21,ty*.6+3,19)
   at(8,6,fin)
   poly(12,-9,-7,-13,-14,-6,-13,2,-9)
   line(15,-13,-14,-6,-13)
   at(9,0,()=>{
    oval(0,0,22,15,11);oval(0,-1,21,13,12)
    oval(1,-3,20,11,13);oval(2,-7,16,7,14)
    poly(21,-19,5,-10,7,0,7,14,6,21,3,19,9,12,13,6,14,-5,14,-13,11)
    poly(18,-18,5,-10,7,2,7,14,5,21,3,18,9,11,12,5,14,-4,13,-12,10)
    poly(19,-13,6,2,6,15,4,21,3,18,8,11,10,2,12,-7,10)
    poly(20,-6,7,3,6,14,4,20,4,14,7,5,9)
    line(11,9,5,19,3);dot(9,4,11)
    for(let i=0;i<4;i++)line(18,i*4-1,8,i*4+2,11)
    night();crescent(0,-6)
    line(18,12,-11,16,-9);line(19,16,-9,18,-7);dot(19,-5,8)
    eye(10,-1,18);rect(5,3,4,1,17);dot(7,4,16)
    at(-12,4,fin,true)
   })
  }else{
   if(!back)at(0,-12+wave*5,flukes)
   both(()=>at(13,3,fin))
   oval(0,0,19,16,11);oval(0,-1,18,14,12)
   oval(0,-3,18,12,13);oval(0,-7,15,8,14)
   both(()=>{line(18,10,-12,15,-9);dot(16,-7,19)})
   night()
   if(back){
    oval(0,4,15,9,12);oval(0,2,14,8,13)
    star(0,-2,19);star(-8,3,17);star(7,1,7)
    const y=R(18+wave*5)
    poly(12,-10,4,-4,y,4,y,10,4)
    at(0,y+1,flukes)
   }else{
    oval(0,8,16,7,18);oval(0,7,15,6,19);oval(0,6,12,4,20)
    oval(0,0,17,5,13)
    both(()=>{
     eye(10,1,18);rect(12,4,3,1,17)
     line(11,0,6,5,5);dot(6,4,11)
     line(18,3,9,4,13);line(18,8,8,10,11)
    })
    crescent(0,-6)
   }
  }
  // A small arc of stardust rises from the blowhole.
  if(fx)at(side?8:0,-15,()=>{
   const burst=(frame%16)/16
   both(()=>{
    for(let i=0;i<7;i++){
     const q=(burst+i/7)%1
     const x=R(10*q*q),y=R(-10*sin(q*2.6))
     if(q<.71)dot(x,y,i%2?18:19)
     if(i===1)star(x,y,19)
    }
   })
  })
 }
 if(bird)phoenix();else whale()
 const outline=bird?0:11
 const pix=c.createImageData(W,H)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=y*W+x
  let k=ink[i]
  if(k<0){
   if(![i-1,i+1,i-W,i+W].some(n=>ink[n]>=0))continue
   k=outline
  }
  const idx=4*(y*W+(dir==='left'?W-1-x:x)),rgb=parseInt(colors[k],16)
  pix.data.set([rgb>>16,rgb>>8&255,rgb&255,255],idx)
 }
 c.putImageData(pix,0,0)
 if(fx){
  c.save();if(dir==='left'){c.translate(W,0);c.scale(-1,1)}
  for(let i=0;i<10;i++){
   const q=((frame+i*7)%16)/16
   const x=R(48+(side?-15-29*q:(i%2?1:-1)*(9+i*2.8+q*6)))
   const y=R(40+(side?5:9)+((i*13)%29)-14-(bird?1:-1)*q*11)
   c.fillStyle=bird?['#fff9a4','#ffac38','#ff633a'][i%3]:['#bffaff','#eeaeff','#8cdbff'][i%3]
   c.globalAlpha=Math.sin(q*PI)
   const r=i%3===0?1:0
   c.fillRect(x-r,y,2*r+1,1);c.fillRect(x,y-r,1,2*r+1)
  }
  c.restore()
 }
 return cell
}
function sheet(id,motion='move',fx=true){
 const a=canvas(W*16,H*4),c=a.getContext('2d')
 dirs.forEach((d,i)=>{for(let f=0;f<16;f++)c.drawImage(draw(id,d,f,motion,fx),f*W,i*H)})
 return a
}
return {canvas,draw,sheet,dirs,ids,W,H}
})()
