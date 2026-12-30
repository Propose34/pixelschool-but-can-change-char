const backgrounds=[landscape(0),landscape(1)],sprites=new Map()
const characters=['magic','space']
function sprite(id,d,f,act){
 const key=[id,d,f,act].join()
 if(!sprites.has(key))sprites.set(key,Merchants.draw(id,d,f,act))
 return sprites.get(key)
}
function scene(a,id,pose,clock){
 const {c,r,p,ring,box,oval,gem}=Caravan.pen(a),magic=id==='magic'
 c.drawImage(backgrounds[magic?0:1],0,-76,288,264)
 r(0,0,288,168,magic?'#210f3655':'#0c18412b')
 for(let i=0;i<14;i++){
  const y=12+i*37%94,x=14+i*79%253
  if((Math.floor(clock/200)+i)%5===0){r(x-2,y,5,1,'#fffddd');r(x,y-2,1,5,'#fffddd')}
 }
 const {x,y,d,action,frame,visible,alt}=pose
 if(!visible)return
 const w=Math.round(21-6*alt)
 oval(x,y,w,4,'#100d2c66');oval(x,y,w-5,2,'#100c274d')
 if(action==='fly'||alt>.45){
  const dir=d===2?-1:d===1?1:0
  for(let j=0;j<10;j++){
   const u=(frame+3*j)%8
   const X=x+(dir?dir*((magic?41:32)+u*4+j%4):j%2?16:-16)
   const Y=y-2*Math.round(13*alt)-(magic?11:17)+((j*7)%15)-7+Math.floor(u*u/5)
   if(magic){
    r(X,Y,2,2,j%2?'#f6acff':'#ffdb71')
    if(u===2){r(X-2,Y,6,2,'#fff894');r(X,Y-2,2,6,'#fff894')}
   }else if(j%2)r(X,Y,6,1,'#a1faff')
  }
 }
 if(pose.canTrade){
  if(magic){
   box(199,123,30,18,'#92513b');r(200,125,28,2,'#ffc061');r(200,130,28,2,'#482638');gem(214,131)
   for(let j=0;j<3;j++){box(202+j*9,114,5,6,'#ffe4a9');ring(204+j*9,119,5,5,['#d283f9','#ff7f73','#5af9ce'][j]);r(202+j*9,117,2,2,'#fff9ff')}
  }else{
   box(199,119,30,20,'#5876a8');r(200,121,28,3,'#bddeff');box(202,127,24,10,'#15264d')
   for(let j=0;j<3;j++)r(205+j*7,130,4,4,j===frame%3?'#ffffff':'#51deff')
   oval(214,118,10,2,'#78edff');const u=106+Math.round(Math.sin(frame*Math.PI/4)*2)
   for(let j=0;j<7;j++){r(214-j,u-6+j,1+j*2,1,'#aaffff');r(214-j,u+6-j,1+j*2,1,'#48acff')}
  }
 }
 c.drawImage(sprite(id,d,frame,action),x-48,y-114,96,128)
}
