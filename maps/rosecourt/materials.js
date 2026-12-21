// Rosecourt materials. All coordinates are native 800 × 500 map pixels.
// Independent texture noise keeps changes to the art from moving scenery.
function grain(x,y){
 let h=Math.imul(x,374761393)+Math.imul(y,668265263)
 return (Math.imul(h^(h>>>13),1274126177)>>>0)/4294967296
}
function wood(x,y,w,h){
 box(x,y,w,h,'583047','ac5548','d77b4e')
 r(x+2,y+1,w-4,1,'ffd48c')
 r(x+2,y+2,w-4,1,'f49e5d')
 r(x+2,y+h-2,w-4,1,'a54f48')
 const vertical=h>w
 for(let i=3;i<(vertical?h:w)-6;i+=9){
  let j=3+Math.floor(grain(x+i,y)*(Math.min(w,h)-5))
  let col=grain(y,i)>.5?'86374a52':'ffd58a80'
  if(vertical)r(x+j,y+i,1,6,col)
  else r(x+i,y+j,6,1,col)
 }
 if(w>=30&&h>=7)for(const a of [x+3,x+w-5]){
  r(a,y+3,2,2,'8a4244');r(a,y+3,1,1,'ffdc87')
 }
}
function grass(){
 r(0,0,M,H,'92bd67')
 for(let i=0;i<2400;i++){
  let x=rnd(M),y=rnd(H),k=pick(['accc68','9ec865','84b767','76aa65','b3d36e'])
  oval(x,y,5+rnd(13),2+rnd(5),k)
  oval(x+10,y-4,7,3,k)
 }
 for(let i=0;i<3200;i++){
  let x=rnd(M),y=rnd(H)
  r(x-1,y,5,1,'568c5888')
  line(x,y-1,x-2,y-3,'cfe879');r(x+1,y-4,1,4,'76a453');r(x+2,y-3,1,3,'dded83')
  if(i%12===0){
   let k=pick(['fff4cd','ffe072','ffbdd1'])
   r(x,y-5,5,1,k);r(x+2,y-7,1,5,k);r(x+2,y-5,1,1,'ef9648')
  }
 }
}
function paving(){
 for(let j=0;j<25;j++)for(let i=-1;i<40;i++){
  const x=i*20+(j%2)*10,y=j*20
  const k=pick(['f4b4ab','f8bfaf','f6bbaa','fac4b5','f4b6ac'])
  r(x,y,20,20,'ce858b');r(x+1,y+1,19,19,k)
  r(x+2,y+1,17,1,'ffe1c6');r(x+1,y+2,1,16,'ffd5bd')
  r(x+2,y+19,17,1,'e59a94');r(x+19,y+3,1,16,'eca599')
  r(x+2,y+2,3,1,'ffefd7');r(x+18,y+18,2,2,'d88f8e')
  for(let l=0;l<3;l++)r(x+3+rnd(12),y+4+rnd(13),1+rnd(3),1,'fff0c94a')
  if((i+j*3)%7===0)star(x+10,y+10,3,'ffe6bba6')
  if(j%2===0&&i%2===0)star(x,y,3,'fff1c6')
 }
}
function parquet(){
 r(0,0,M,H,'94514b')
 for(let j=0;j<42;j++)for(let i=-1;i<13;i++){
  let x=i*64+(j*21)%64,y=j*12
  r(x+1,y+1,63,11,pick(['de9066','e89f72','e69a6c','e4976c','eca978']))
  r(x+2,y+1,61,1,'ffc78a');r(x+1,y+2,1,9,'ffbb7c');r(x+2,y+11,62,1,'bb6657')
  for(let t=0;t<6;t++)r(x+4+rnd(44),y+3+rnd(7),3+rnd(13),1,t%2?'fff0ab42':'97434838')
  for(let u of [3,60])r(x+u,y+6,1,1,'a4574d')
  if(rnd(6)===0){let a=x+12+rnd(40);oval(a,y+6,6,2,'bf705654');r(a-3,y+6,6,1,'ae5e4d88')}
 }
}
function carpet(accent){
 box(341,143,118,357,wine,G,cream,accent)
 for(let y=150;y<500;y+=16)for(let x=368;x<450;x+=16){
  line(x,y,x+8,y+8,'fff8ce1a');line(x+8,y+8,x+16,y,'fff8ce1a')
  line(x,y,x+8,y-8,'fff8ce1a');line(x+8,y-8,x+16,y,'fff8ce1a')
  r(x,y,1,1,'ffe6b08a')
 }
 for(let x of [351,449]){
  r(x-5,146,11,354,'32183555')
  for(let u of [-6,6])r(x+u,146,1,354,'f4bf78')
  for(let y=161;y<510;y+=36){
   gem(x,y,4,G,cream);star(x,y+18,3,sand);r(x,y+7,1,5,G);r(x,y+24,1,5,G)
  }
 }
 for(let x of [179,621]){
  for(let i=0;i<3;i++){
   let u=x+i*13-20
   poly('fff6bb38',u,133,u+10,133,u-48,259,u-62,259)
   poly('ffe7a920',u-64,264,u-50,264,u-80,329,u-96,329)
  }
 }
}
function awning(y){
 for(let j=0;j<6;j++)for(let i=-1;i<52;i++){
  let x=i*16+(j%2)*8,v=y-55+j*9
  let k=pick(['814570','904973','80466d','974f73'])
  oval(x+8,v+7,8,6,'432944');oval(x+8,v+7,7,5,'ca7386')
  oval(x+8,v+6,7,5,k);r(x,v,16,7,'55304e');r(x+1,v+1,14,7,k)
  r(x+2,v+3,2,6,'e189934d');r(x+5,v+10,6,1,'ed9691')
 }
 wood(-3,y,806,8);r(0,y+8,800,6,'49213e50');r(0,y+14,800,5,'49213e24')
 for(let x=25;x<800;x+=50){box(x-4,y-1,9,10,ink,G,'a34e56');star(x,y+3,3,cream)}
}
function leaves(u,v,n,a){
 for(let i=0;i<6;i++){
  let x=u-i,y=v-i*4,w=n-i*2,h=Math.floor(n*.74)-i*2
  oval(x,y,w,h,a[i])
  for(let j=0;j<14;j++){
   let ang=Math.PI*j/7
   let dx=x+Math.round((w-2)*Math.cos(ang)),dy=y+Math.round((h-1)*Math.sin(ang))
   oval(dx,dy,3+rnd(4),2+rnd(4),a[i])
   if(i>0&&i<5&&j<7){r(dx-2,dy+3,3,2,a[i]);r(dx+1,dy+2,2,2,a[i])}
  }
 }
 for(let j=0;j<30;j++){
  let dx=rnd(n*2)-n,dy=rnd(n)-n+4
  let i=Math.max(1,Math.min(5,Math.floor((-dy-dx*.25)/6)+rnd(3)))
  r(u+dx,v+dy,3,2,a[i]);r(u+dx+3,v+dy-2,2,3,a[i])
  r(u+dx,v+dy+2,2,1,a[i-1])
 }
}
function halo(x,y,size,color){
 const light=c.createRadialGradient(x,y,0,x,y,size)
 light.addColorStop(0,'#'+color+'99');light.addColorStop(1,'#'+color+'00')
 c.fillStyle=light;c.fillRect(x-size,y-size,size*2,size*2)
}

// Thin enamel bands around carved fountain bowls.
function basin(rx,ry,y){
 for(let j=0;j<5;j++){
  oval(0,y-j,rx,ry,['673652','ad5966','db857b','efa787','ffcba1'][j])
 }
 for(let i=-4;i<=4;i++){
  let a=i*.32,x=Math.round(rx*Math.sin(a)),v=y+Math.floor(ry*Math.cos(a))
  r(x,v-4,1,4,'af5561');r(x-1,v-4,1,3,'ffe5ac')
 }
}
function chalkFrame(n){
 for(let x of [289,501])for(let y of [34,101])gem(x+4,y+4,4,'c7844c',cream)
 for(let i=0;i<120;i++)r(300+grain(n,i)*190,38+grain(i,n)*68,3,1,'fff4d00d')
 for(let x of [310,490]){
  star(x,52,4,'ffecb2');star(x-7,57,2,'ffe6ad')
  if(n===4){
   for(let j of [-1,1])for(let i=0;i<64;i++){
    let t=i*Math.PI/32
    r(x+10*Math.cos(t),78+j*7*Math.cos(t)+4*Math.sin(t),1,1,'93ece1')
   }
   oval(x,78,2,2,cream)
  }else if(n===3){
   line(x-9,86,x+6,68,cream);line(x+6,68,x+6,86,cream);line(x+6,86,x-9,86,cream)
   box(x+2,82,4,4,cream,'436364')
  }else if(n===6){
   for(let k of [-1,1])oval(x+4*k,75,5,5,'feb69e')
   poly('feb69e',x-9,76,x,86,x+9,76)
  }else if(n===9||n===8){
   ring(x+6,79,5,4,cream,cream,n===9?'843c45':'36455d')
   box(x-7,75,14,9,cream,'ffc97b');r(x-9,85,19,1,cream)
   for(let k of [-3,2])line(x+k,72,x+k+1,68,cream)
  }else{
   for(let k of [-1,1]){let u=x+k*9;line(x,74,u,71,cream);line(u,71,u,82,cream);line(u,82,x,85,cream)}
   line(x,74,x,85,cream)
  }
 }
 for(let i=0;i<3;i++)r(320+i*10,111,8,2,[cream,'f4a8b2','70d1ca'][i])
 box(460,106,22,7,dark,'d5926b','9a5348')
}
function deskDetail(x,y,n){
 if(n===9)return
 if(n===4){
  box(7,-49,9,23,ink,cream,'b8dede')
  r(9,-35,5,7,'359fa9');r(10,-44,1,13,W)
  for(let j=0;j<4;j++)r(13,-44+j*4,2,1,dark)
  box(5,-28,13,4,ink,G)
  return
 }
 if((x+y)%3===0||n===7||n===8){
  for(let j=0;j<2;j++){
   let u=-40+j*3,v=-30-j*6
   box(u,v,20,8,ink,j?'628398':'a35565',cream)
   r(u+1,v+1,18,3,j?'507989':'ac5062');r(u+4,v+1,2,3,Y)
  }
 }else{
  line(-35,-20,-29,-35,ink);line(-34,-20,-28,-35,Y);r(-30,-36,3,3,'e58582')
 }
}
const quiet=matchMedia('(prefers-reduced-motion: reduce)')
function ambience(t){
 if(scene>2||quiet.matches)return
 if(scene===0){
  for(let side of [-1,1])for(let i=0;i<3;i++){
   let v=(Math.floor(t*28)+i*7)%19
   r(400+side*(17+i*3+Math.round(v*.21)),232+v,1,3,'f4ffff')
   r(400+side*(29+i*3),253+Math.round(Math.sin(t*4+i)*4),4,1,'e0ffff')
  }
 }
 if(scene!==1){
  let y=scene===0?197:219
  for(let i=0;i<5;i++){
   let a=i*1.257+t*.6,k=Math.floor(3*Math.sin(t*3+i))
   if(k>0)star(Math.round(400+Math.cos(a)*27),Math.round(y+Math.sin(a)*19),k,cream)
  }
 }
 for(let j=0;j<18;j++){
  let v=(t*(14+j%6)+j*91)%164
  let x=(j%2?700:10)+grain(scene,j)*90+Math.sin(v*.07+j)*10
  let y=(j%3===0?295:65)+v
  r(x,y,3,2,'f391a6');r(x+1,y-1,2,2,'ffe1d2')
 }
}
