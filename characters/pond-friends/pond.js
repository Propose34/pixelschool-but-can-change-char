// Pond Friends | draw(id, action, direction, frame, layer) returns a transparent canvas.
const PondFriends=(()=>{
const ids=['koi','betta','naga'], names=['ปลาคาร์ป','ปลากัด','พญานาค']
const spec={
 swim:{w:48,h:64,x:24,y:36,frames:12,ms:100,dirs:['front','left','right','back']},
 jump:{w:96,h:80,x:48,y:61,frames:24,ms:75,dirs:['left','right']}
}
const TAU=Math.PI*2,round=Math.round,sin=Math.sin,cos=Math.cos
function canvas(w,h){
 const a=document.createElement('canvas'); a.width=w; a.height=h;return a
}
function draw(id='koi',action='swim',dir='right',frame=0,layer='full'){
 const s=spec[action],i=ids.indexOf(id),jump=action==='jump',side=dir==='left'||dir==='right',back=dir==='back'
 if(i<0||!s||!s.dirs.includes(dir))throw Error('Invalid animal, action or direction')
 const a=canvas(s.w,s.h);let c=a.getContext('2d')
 const f=frame%s.frames,t=TAU*f/12,naga=i===2,koi=i===0
 const ink='#221c39',deep='#12465a',jade='#08876a',mint='#23c682',ice='#9dfba4',gold='#ffb338',light='#fff597',bronze='#a94929',red='#ec4040',peach='#ff9571',cream='#fff1c9',white='#fffdf2',aqua='#88f5f2',blue='#158ae0',indigo='#3d399e',lilac='#d5aeff',pink='#ff75ab'
 c.translate(s.x,s.y);if(dir==='left')c.scale(-1,1)
 const r=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(round(x),round(y),w,h)}
 const dot=(x,y,k)=>r(x,y,1,1,k)
 function oval(x,y,w,h,k){
  for(let v=-h;v<=h;v++){let z=round(w*Math.sqrt(1-v*v/(h+.22)**2));r(x-z,y+v,z*2+1,1,k)}
 }
 function ring(x,y,w,h,k,b=ink){oval(x,y,w,h,b);oval(x,y,w-1,h-1,k)}
 function line(x,y,X,Y,k){
  let steps=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))))
  for(let u=0;u<=steps;u++)dot(x+(X-x)*u/steps,y+(Y-y)*u/steps,k)
 }
 function poly(p,k,b=ink){
  const ys=p.map(v=>v[1])
  for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
   const cuts=[]
   p.forEach(([x1,y1],j)=>{
    const [x2,y2]=p[(j+1)%p.length]
    if((y1>y)!==(y2>y))cuts.push(round(x1+(x2-x1)*(y-y1)/(y2-y1)))
   })
   cuts.sort((a,b)=>a-b)
   for(let j=1;j<cuts.length;j+=2)r(cuts[j-1],y,cuts[j]-cuts[j-1]+1,1,k)
  }
  p.forEach(([x,y],j)=>line(x,y,...p[(j+1)%p.length],b))
 }
 function mirror(fn){fn();c.save();c.translate(1,0);c.scale(-1,1);fn();c.restore()}
 function eye(x,y){
  r(x-1,y-2,3,5,ink);r(x-2,y-1,5,3,ink);r(x-1,y-1,2,2,white)
  r(x,y+1,2,1,koi?bronze:naga?jade:indigo);dot(x,y+2,ink)
 }
 function jewel(x,y){
  oval(x,y,2,2,bronze);oval(x,y,1,2,light);r(x-1,y,3,1,gold);dot(x,y,red);dot(x,y-1,white)
 }
 // Fins are drawn behind the body, with their tips lagging the tail.
 function fish(){
  const sway=round(2.3*sin(t)),fan=round(1.5*cos(t)),base=koi?cream:blue,shade=koi?'#efb985':indigo
  function tail(){
   if(koi){
    poly([[-5,0],[-10,sway-4],[-15,sway-6],[-14,sway-2],[-12,sway],[-15,sway+5],[-10,sway+4]],gold)
    line(-9,0,-13,sway-4,light);line(-9,1,-13,sway+3,peach)
    r(-10,sway-1,3,3,red)
   }else{
    poly([[-4,0],[-10,sway-7],[-15,sway-8],[-18,sway-6],[-17,sway-3],[-20,sway],[-18,sway+3],[-18,sway+6],[-14,sway+8],[-10,sway+7]],indigo)
    for(let j of [-1,1]){
     line(-7,0,-15,sway+6*j,lilac);line(-9,0,-17,sway+3*j,blue)
     r(-16,sway+6*j,3,1,pink);dot(-17,sway+5*j,lilac)
    }
    line(-8,0,-18,sway,aqua)
   }
  }
  if(side){
   tail()
   poly([[-7,-3],[-8,-7+fan],[0,-9],[5,-5],[2,-2]],koi?gold:indigo)
   line(-5,-6,0,-8,koi?light:lilac)
   if(!koi){
    poly([[-6,1],[-12,8+fan],[-6,10+fan],[3,5]],indigo)
    line(-3,4,-9,8+fan,lilac);line(-1,5,-5,8+fan,pink)
   }
   ring(0,0,9,6,shade);ring(6,0,7,7,shade)
   oval(0,-1,8,4,base);oval(6,-1,6,5,base)
   oval(6,3,5,2,koi?white:aqua)
   if(koi){
    oval(-4,-1,3,3,red);r(-5,-4,4,2,peach)
    oval(5,-4,4,2,red);r(2,-5,4,1,peach);r(1,-4,2,2,red)
   }else{
    oval(5,-3,5,2,'#30d5e9');line(-6,-2,1,-4,aqua)
    for(let x=-5;x<3;x+=3){dot(x,0,aqua);dot(x+1,1,lilac)}
   }
   r(3,-5,3,1,white);dot(2,-4,white)
   poly([[2,1],[-1,2+fan],[-4,5+fan],[0,6+fan],[3,3]],koi?gold:lilac)
   line(1,3,-2,4+fan,koi?light:pink)
   eye(8,0);r(4,2,3,1,koi?peach:pink);r(11,2,2,1,ink);dot(10,1,ink)
  }else{
   c.save();c.translate(sway,back?6:-5);c.rotate(back?-Math.PI/2:Math.PI/2);c.translate(8,0);tail();c.restore()
   mirror(()=>{
    poly([[4,0],[11,-2+fan],[12,2+fan],[8,5+fan],[4,3]],koi?gold:indigo)
    line(6,1,10,fan,koi?light:aqua);line(7,2,9,3+fan,koi?peach:lilac)
   })
   ring(0,0,8,7,shade);oval(0,-1,7,5,base)
   if(koi)oval(0,-4,4,2,red)
   else oval(0,-4,4,2,aqua)
   r(-3,-5,3,1,white)
   if(back){
    oval(sway,2,3,4,koi?red:indigo);line(0,-2,sway,3,koi?gold:aqua)
   }else{
    oval(0,3,5,2,koi?white:aqua);mirror(()=>{eye(4,0);r(4,3,2,1,koi?peach:pink)})
    dot(-1,2,ink);dot(1,2,ink);dot(0,3,ink)
   }
  }
 }
 function crown(){
  if(side){
   poly([[-4,-6],[-9,-12],[-5,-11],[-7,-16],[-4,-15],[0,-11],[2,-8],[5,-6]],gold)
   line(-5,-14,-2,-10,light);line(-6,-10,-2,-8,bronze)
   r(-3,-9,3,2,red)
   poly([[-5,-3],[-8,-6],[-13,-7],[-11,-3],[-13,-2],[-7,1]],gold)
   line(-10,-5,-6,-2,light);line(-10,-2,-7,-1,bronze)
   line(-6,-5,1,-7,gold);line(1,-7,5,-5,light);jewel(2,-6)
  }else{
   mirror(()=>{
    poly([[3,-4],[6,-9],[9,-10],[9,-6],[11,-6],[9,-2],[6,0]],gold)
    line(6,-3,8,-7,light);dot(8,-4,bronze)
   })
   poly([[-4,-6],[-4,-10],[-2,-9],[0,-16],[2,-9],[4,-10],[4,-6]],gold)
   r(0,-13,1,5,light);line(-5,-5,0,-7,gold);line(0,-7,5,-5,gold);jewel(0,-7)
  }
 }
 function head(){
  ring(0,0,8,8,deep);oval(0,-1,7,6,jade);oval(-1,-3,5,3,mint)
  if(side){
   ring(5,4,6,4,cream);oval(3,3,5,3,cream)
   r(3,1,8,2,mint);r(7,1,4,1,ice);dot(9,2,ink)
   line(3,4,5,5,bronze);r(5,5,6,1,bronze);dot(5,6,white)
   eye(3,0);r(-2,2,3,1,peach);r(-4,-4,3,1,ice);dot(-5,-3,ice)
   line(0,-3,3,-4,gold);r(4,-4,2,1,light)
   line(1,4,-4,6,gold);line(-4,6,-7,4,light);dot(-7,3,light)
  }else if(!back){
   oval(0,4,6,3,cream);oval(0,3,4,1,ice)
   mirror(()=>{eye(4,0);r(5,3,2,1,peach);dot(2,3,deep)
    line(4,5,8,7,gold);line(8,7,11,5,light);dot(11,4,light)
    r(3,-4,3,1,gold);dot(2,-3,light)})
   line(-2,5,0,6,bronze);line(0,6,2,5,bronze)
  }else{
   for(let j=-3;j<5;j+=3){line(-4,j,0,j+2,deep);line(0,j+2,4,j,deep);dot(0,j+1,ice)}
  }
  crown()
 }
 // A path sampled at equal distances keeps the scales together at the apex.
 function trajectory(u){return [-26+52*u,14-188*u*(1-u)]}
 function jumpPath(){
  let u=(f-1)/17
  const points=[]
  for(let j=0;j<=32;j++){
   points.push(trajectory(u).map(round))
   u-=1/Math.hypot(52,188*(2*u-1))
  }
  return points
 }
 function spine(path){
  function width(j){return j<14?5:j<21?4:j<26?3:2}
  const [tx,ty]=path[29]
  const tilt=jump?Math.atan2(path[23][1]-ty,path[23][0]-tx):side?0:back?-Math.PI/2:Math.PI/2
  const tailAngle=round(tilt/(Math.PI/2))*Math.PI/2
  c.save();c.translate(tx,ty);c.rotate(tailAngle)
  poly([[2,0],[-1,-3],[-4,-4],[-3,-1],[-4,2],[-2,3]],gold)
  line(-3,1,0,0,light);c.restore()

  for(let j=27;j>=0;j--){const [x,y]=path[j],w=width(j);oval(x,y,w,w,ink)}
  for(let j=27;j>=0;j--){
   const [x,y]=path[j],w=width(j)-1
   oval(x,y,w,w,jade)
   if(w>1)oval(x,y-1,w-1,w-1,mint)
  }
  let lastBelly
  for(let j=26;j>=5;j--){
   const [x,y]=path[j],w=width(j)-1
   const [ax,ay]=path[j-3],[bx,by]=path[j+3]
   const len=Math.hypot(ax-bx,ay-by)||1
   const dx=(ax-bx)/len,dy=(ay-by)/len
   function point(u,v){return [round(x+dx*u-dy*v),round(y+dy*u+dx*v)]}
   if(side){
    if(j%5===1&&j<=21&&j>=11){
     poly([point(-2,-w+1),point(-1,-w-2),point(2,-w+1)],gold)
     dot(...point(-1,-w),light)
    }
    if(w>=2){
     if(lastBelly)line(...point(0,w-1),...lastBelly,cream)
     lastBelly=point(0,w-1)
     if(j%4===0)line(...point(0,w-1),...point(0,w),gold)
    }
   }
   if(j%4===0){
    dot(...point(-1,-1),ice);dot(x,y,deep);dot(...point(1,-1),deep)
    if(w>2)dot(...point(-1,1),jade)
   }
  }
 }
 function splash(x,age,power){
  if(age<0||age>8)return
  const w=5+age*2
  for(let j=-w;j<=w;j++){
   const h=round(Math.sqrt(1-(j/w)**2)*(2+age*.32))
   if((j+age)%6!==0){dot(x+j,h,age<5?white:aqua);dot(x+j,-h,aqua)}
  }
  if(age>5)return
  const u=age/6
  for(let sign of [-1,1]){
   const height=round((1-u)*power)
   for(let n=0;n<4;n++){
    const dx=sign*round(4+n*2+u*(8+n)),dy=-round((n%2?10:18)*4*u*(1-u))
    oval(x+dx,dy,age<4?1:0,1,aqua);dot(x+dx,dy-1,white)
   }
   for(let j=0;j<height;j++){
    const offset=round(j*j/height*.72)
    const pos=x+sign*(4+offset+age)
    r(pos-2,-j,5,1,'#46d2e9')
    dot(pos+sign*2,-j,white);dot(pos-sign*2,-j,aqua)
   }
  }
  r(x-5,0,11,1,white)
 }
 // Rotate only the local pixel grid, keeping the final frame on integer pixels.
 function pose(fn,x,y,angle){
  if(!angle){c.save();c.translate(x,y);fn();c.restore();return}
  const tile=canvas(48,48),b=tile.getContext('2d')
  const orig=c;c=b;c.translate(24,24);fn();c=orig
  const pixels=b.getImageData(0,0,48,48).data,rot=b.createImageData(48,48)
  const C=cos(angle),S=sin(angle)
  for(let v=-24;v<24;v++)for(let u=-24;u<24;u++){
   const sx=round(u*C+v*S)+24,sy=round(-u*S+v*C)+24
   if(sx<0||sx>=48||sy<0||sy>=48)continue
   const src=4*(sy*48+sx),dest=4*((v+24)*48+u+24)
   rot.data.set(pixels.subarray(src,src+4),dest)
  }
  b.putImageData(rot,0,0);c.drawImage(tile,x-24,y-24)
 }
 if(layer!=='water'){
  if(jump){
   c.save();c.beginPath();c.rect(-48,-61,96,62);c.clip()
   const path=jumpPath(),[x,y]=path[0],ang=Math.atan2(188*(2*(f-1)/17-1),52)
   if(naga)spine(path)
   pose(naga?head:fish,x,y,ang*(naga ? .68 : .86))
   c.restore()
  }else if(naga){
   const points=Array.from({length:30},(_,j)=>side?
    [11-j,round(2+sin(t-j*.32)*(1+j*.14))]:
    [round(sin(t-j*.29)*j*.29),round((back?-1:1)*(6-j*.73))])
   spine(points);pose(head,...points[0],0)
  }else pose(fish,koi?0:2,round(sin(t)),0)
 }
 if(jump&&layer!=='body'){
  splash(-21,f-1,8);splash(21,f-15,11)
  for(const [x,age] of [[-21,f-1],[21,f-15]]){
   if(age<0||age>5)continue
   for(let j=-10;j<=10;j++){
    const h=round((1+cos(j*1.7+age))*1.2)
    r(x+j,-h,1,h+2,aqua);dot(x+j,-h,white)
   }
  }
 }
 return a
}
function sheet(id,action,layer='full'){
 const s=spec[action],a=canvas(s.w*s.frames,s.h*s.dirs.length),c=a.getContext('2d')
 s.dirs.forEach((d,j)=>{for(let f=0;f<s.frames;f++)c.drawImage(draw(id,action,d,f,layer),f*s.w,j*s.h)})
 return a
}
return {draw,sheet,ids,names,spec}
})()
