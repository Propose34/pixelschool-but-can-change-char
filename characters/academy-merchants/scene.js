const backgrounds=[0,1,2].map(landscape),frames=new Map()
function frameFor(id,d,f,a){
 const key=[id,d,f,a].join()
 if(!frames.has(key))frames.set(key,Merchants.draw(id,d,f,a))
 return frames.get(key)
}
function stage(canvas,id,d,f,action,cart=true){
 const {c,r,p,oval,ring,box,gem,line}=Caravan.pen(canvas)
 const i=Merchants.ids.indexOf(id)
 c.drawImage(backgrounds[i],-36,-64,288,264)
 const night=i===0
 r(0,0,216,182,night?'#190c3d55':i===1?'#09113533':'#112d3233')
 const phase=2*Math.PI*f/8
 for(let j=0;j<16;j++){
  const x=j*57%218,y=j*35%116+Math.round(Math.sin(phase+j)*4)
  r(x,y,2,2,night?'#ffdc7a':i===1?'#7ceaff':'#f4ffa9')
  if((j+f)%8===0){r(x-2,y,6,2,'#ffffff');r(x,y-2,2,6,'#ffffff')}
 }
 const forest=id==='forest'&&cart
 if(forest){
  oval(108,105,91,7,'#13223a66')
  c.drawImage(Caravan.draw(2,f,false,false,'all',false),11,-32)
 }
 const scale=forest?2:3,x=forest?132:108,y=forest?165:152
 oval(x,y,scale*9,scale*2,'#120f3266');oval(x,y,scale*6,scale,'#150e3644')
 c.drawImage(frameFor(id,d,f,action),x-24*scale,y-57*scale,48*scale,64*scale)
 if(i===0){
  // A locked travelling case with potions.
  oval(194,156,24,4,'#29153c77')
  box(177,136,34,19,'#713452')
  r(178,137,32,4,'#bd6854');r(178,142,32,2,'#472642')
  for(let u of [180,204]){r(u,137,3,17,'#e29444');p(u+1,146,'#ffec85')}
  gem(194,144)
  for(const [j,k] of ['#b56fee','#fb6c8b','#6ff8bb'].entries()){
   const u=183+j*10,v=131-(j===1?4:0)
   box(u-2,v-9,5,7,'#da8e51');ring(u,v,5,5,k);r(u-2,v-3,2,3,'#fff4d8')
  }
 }else if(i===1){
  oval(24,150,21,4,'#13163855')
  box(6,125,36,23,'#495780');r(8,127,32,4,'#a8c5f7');r(11,135,26,10,'#10254b')
  for(let n=0;n<3;n++)r(14+7*n,138,4,4,n===f%3?'#a0f5ff':'#207cad')
  const v=113+Math.round(2*Math.sin(phase))
  oval(24,124,12,2,'#54c7ed')
  for(let j=0;j<7;j++){r(24-j,v-6+j,1+2*j,1,'#99faff');r(24-j,v+6-j,1+2*j,1,'#459cf8')}
  r(24,v-4,1,8,'#ecfcff')
 }
}
