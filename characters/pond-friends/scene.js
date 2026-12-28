// Pixel pond backdrop, separate from the transparent sprite assets.
function pondBackground(){
 const a=document.createElement('canvas');a.width=336;a.height=124
 const c=a.getContext('2d')
 let seed=58191
 function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(n*seed/4294967296)}
 function r(x,y,w,h,k){c.fillStyle='#'+k;c.fillRect(Math.round(x),Math.round(y),w,h)}
 function oval(x,y,w,h,k){for(let i=-h;i<=h;i++){let s=Math.round(w*Math.sqrt(1-i*i/(h+.2)**2));r(x-s,y+i,s*2+1,1,k)}}
 r(0,0,336,124,'126683')
 const hues=['103c55','10556d','126683','167895','1d90a4','1e9fac','24aeb1']
 for(let y=0;y<124;y+=2)for(let x=-14;x<336;x+=5){
  const h=Math.min(6,Math.max(0,Math.floor((Math.min(y,124-y)+rand(10)-3)/9)))
  r(x,y,8+rand(13),2+rand(3),hues[h])
 }
 for(let j=0;j<340;j++){
  let x=rand(336),y=rand(124)
  r(x,y,2+rand(10),1,rand(2)?'02517c35':'a1ffe637')
 }
 for(let x=0;x<355;x+=15){
  let y=rand(9)
  oval(x,y+6,12,6,'0e3345');oval(x,y+4,10,6,'395268');oval(x-2,y+3,7,4,'527480')
  for(let i=0;i<6;i++){
   let X=x+rand(18)-9,Y=y+rand(6)-5
   oval(X,Y,6,5,'144448');oval(X,Y-2,5,4,'277055');oval(X-1,Y-4,4,2,'60a648');r(X-2,Y-6,3,1,'b9de5b')
  }
 }
 for(let j=0;j<40;j++){
  let x=rand(336),y=rand(10)
  r(x,y,1,3,'ffd899');r(x-1,y+1,3,1,'fff5af')
 }
 function pad(x,y,w,flower){
  let h=Math.floor(w*.52)
  oval(x,y+2,w+2,h+1,'0a4259');oval(x,y,w,h,'14604d');oval(x,y-1,w-1,h-1,'52ac50');oval(x-1,y-2,w-3,h-2,'82c846')
  for(let i=0;i<w;i++)r(x+i,y-1,1,1+Math.floor(i*.25),'146451')
  r(x-4,y-h+1,5,1,'cdf27c');r(x-6,y-h+2,2,1,'cdf27c')
  if(flower){
   for(let j=-2;j<=2;j++){
    const yy=y-7+Math.abs(j)*2
    oval(x+j*2,yy,2,3,'c14573');oval(x+j*2,yy-1,2,2,'ff8abb');r(x+j*2-1,yy-3,2,2,'ffe4f7')
   }
   r(x-2,y-5,5,2,'ffdb6c');r(x-1,y-6,3,1,'fff4bb')
  }
 }
 for(let v of [[10,39,12,1],[28,29,7],[315,22,9],[335,33,12,1],[305,108,13,1],[322,95,8],[283,115,7],[42,108,10,1],[17,101,11],[72,116,7],[148,17,8],[223,111,8],[184,118,13,1]])pad(...v)
 for(let x=0;x<350;x+=3){
  let h=rand(7)+Math.floor(13*Math.pow(Math.abs(x-168)/168,6))
  for(let y=0;y<h;y++)r(x+Math.round(y*.4),123-y,3,1,y>h-3?'84bd4a':y>h/2?'277751':'164648')
 }
 return a
}
const pool=pondBackground(),cache=new Map(),{ids,names,spec}=PondFriends
function getFrame(id,act,d,f,layer='full'){
 const key=[id,act,d,f,layer].join('/')
 if(!cache.has(key))cache.set(key,PondFriends.draw(id,act,d,f,layer))
 return cache.get(key)
}
function scene(canvas,act,d,f,pick=-1,water=true,position=null){
 const c=canvas.getContext('2d'),s=spec[act],jump=act==='jump',solo=pick>=0
 c.save();c.imageSmoothingEnabled=false
 if(jump&&solo){c.scale(2,2);c.translate(-84,-32)}
 c.drawImage(pool,0,0)
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
 const phase=2*Math.PI*f/s.frames
 for(let n=0;n<32;n++){
  const X=n*67%332,Y=21+n*29%85
  rect(X+3*Math.sin(n+phase),Y,3+n%7,1,'#b0ffff66')
  if(Math.sin(n*22+phase)>.85){rect(X,Y-2,1,5,'#eaffff');rect(X-2,Y,5,1,'#eaffff')}
 }
 for(const [j,i] of [0,2,1].entries()){
  if(solo&&pick!==i)continue
  const scale=solo?(jump?1:2):1
  let x=solo?168:62+j*106,y=jump?85:65
  if(!jump){
   const v=phase+i*.8
   x+=Math.round(2*Math.sin(v)*(d==='left'?-1:d==='right'?1:.4))
   y+=Math.round(3*Math.cos(v))
   if(position&&solo){x=Math.round(position.x);y=Math.round(position.y)}
   for(let n=0;n<3;n++){
    let u=(f+4*n)%12
    const bx=x+(d==='left'?1:-1)*(16+n*2)*scale,by=y-u*2
    rect(bx,by,2,2,'#90e9eb');rect(bx,by,1,1,'#ffffff')
   }
   for(let k=-3;k<=3;k++) {
    const w=(15-k*k)*scale
    rect(x-w,y+(7+k)*scale,w*2,scale,'#10496e70')
   }
   for(let n=0;n<5;n++){
    const u=(n*7+f*2)%24
    const sign=d==='left'?1:-1
    rect(x+sign*(u+5)*scale,y+(n%2?1:-1)*(8+n)*scale,(5-n)*scale,1,'#a1fff7ab')
   }
  }else if(f>=2&&f<19){
   const pos=x+Math.round((f-10)*3)*(d==='left'?-1:1)
   rect(pos-9,86,18,2,'#09496766');rect(pos-6,85,12,4,'#09496777')
  }
  const sprite=getFrame(ids[i],act,d,f,water?'full':'body')
  c.drawImage(sprite,x-s.x*scale,y-s.y*scale,s.w*scale,s.h*scale)
  if(!jump){
   const v=Math.round(2*Math.sin(phase+j))
   rect(x-13*scale,y+(6+v)*scale,23*scale,scale,'#75f8ff60')
   rect(x-10*scale,y+(6+v)*scale,5*scale,1,'#d8ffffcb')
   rect(x+6*scale,y+(8+v)*scale,8*scale,1,'#cbffffdb')
  }
 }
 c.restore()
}
