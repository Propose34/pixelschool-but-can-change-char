const looks=[
 {hair:0,tint:0,outfit:0,top:7,bottom:8,hat:1},
 {hair:7,tint:1,outfit:1,top:9,bottom:10,hat:-1,wing:3,wingHue:1,glow:2,motion:'float'},
 {hair:8,tint:1,outfit:1,top:6,bottom:9,hat:-1,race:1}
]
const field={left:18,right:198,top:84,bottom:146}
const academy=[0,2,1]
function ground(theme){
 const a=Pets.canvas(216,154),c=a.getContext('2d')
 c.imageSmoothingEnabled=false
 const sky=landscape(academy[theme])
 c.drawImage(sky,0,0,144,98,0,0,216,79)
 let seed=524
 function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
 function r(x,y,W,H,col){c.fillStyle=col;c.fillRect(x,y,W,H)}
 if(theme===1){
  r(0,79,216,76,'#68a952')
  for(let i=0;i<900;i++)r(rand(216),79+rand(76),rand(5)+1,2,['#347952','#8bbf4c','#abd955','#4b984f'][rand(4)])
  for(let i=0;i<55;i++){
   const x=rand(216),y=79+rand(75)
   r(x,y,1,3,'#2e844e');r(x-1,y,3,1,'#fff8b9');r(x,y-1,1,2,i%2?'#f6a4b4':'#fff471')
  }
  for(let x=0;x<216;x++){
   const Y=Math.round(112+6*Math.sin(x*.04))
   r(x,Y-15-rand(4),1,33+rand(4),'#c6ba63');r(x,Y-14-rand(2),1,28+rand(3),'#e7c27c')
   if(rand(3)===1)r(x,Y-12+rand(24),3,1,rand(2)?'#c89759':'#ffe29a')
  }
 }else{
  const space=theme===2
  r(0,79,216,80,space?'#121d41':'#9b5461')
  for(let i=0;i<9;i++)for(let j=-1;j<14;j++){
   const x=j*20+i%2*10,Y=80+i*10
   r(x,Y,19,9,space?['#283767','#2e4074','#2f4777'][rand(3)]:['#cb757a','#db8381','#d47c79'][rand(3)])
   r(x+1,Y,17,1,space?'#506093':'#ffb09a')
   if(rand(3)===0)r(x+2,Y+2,4,1,space?'#25325f':'#e38c84')
  }
  for(const Y of [81,149]){
   r(0,Y,216,3,space?'#192951':'#ac5966');r(0,Y,216,1,space?'#59d7fc':'#ffcd8c')
   for(let x=0;x<=216;x+=18){r(x,Y-1,3,3,space?'#8eefff':'#ffdf91');r(x+1,Y,1,1,'white')}
  }
  for(let i=0;i<260;i++){
   const t=i/260*Math.PI*2
   r(108+Math.round(Math.cos(t)*36),115+Math.round(Math.sin(t)*20),1,1,space?'#75e0ff90':'#ffda9eaa')
  }
 }
 return a
}
const cache=new Map()
function cached(k,fn){if(!cache.has(k))cache.set(k,fn());return cache.get(k)}
class Scene{
 constructor(id){
  this.id=id;this.theme=Pets.list[id].theme
  this.hero={x:90,y:115,dir:0,moving:false}
  this.pet=new PetFollower(this.hero,36,field)
  this.movetime=0;this.time=0
  this.bg=cached('bg'+this.theme,()=>ground(this.theme))
 }
 step(dx,dy,dt){
  const a=this.hero
  const x=Math.max(field.left,Math.min(field.right,a.x+dx)),y=Math.max(field.top,Math.min(field.bottom,a.y+dy))
  dx=x-a.x;dy=y-a.y
  a.moving=Math.hypot(dx,dy)>.0001
  this.movetime=a.moving?this.movetime+dt:0
  if(a.moving)a.dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy>0?0:3
  a.x=x;a.y=y
  this.time+=dt
  this.pet.update(a,dt,field)
 }
 paint(c){
  c.imageSmoothingEnabled=false
  c.drawImage(this.bg,0,0)
  const h=this.hero,p=this.pet,t=this.theme
  const frame=Math.floor(h.moving?this.movetime*10:this.time*5)%8
  const blink=this.time%3.9>3.75
  const player=cached(['H',t,h.dir,frame,h.moving,blink].join(),()=>Realms.draw(academy[t],{skin:0,face:0,...looks[t]},h.dir,frame,h.moving,blink))
  const animal=cached(['P',this.id,p.dir,p.frame,p.moving].join(),()=>Pets.draw(this.id,p.dir,p.frame,p.moving))
  for(const a of [p,h]){
   const w=a===h?10:8,x=Math.round(a.x),y=Math.round(a.y)
   c.fillStyle='#240f3959';c.fillRect(x-w,y-1,w*2,2);c.fillRect(x-w+3,y-2,w*2-6,4)
  }
  for(const a of h.y>p.y?[p,h]:[h,p])c.drawImage(a===p?animal:player,Math.round(a.x)-24,Math.round(a.y)-57)
 }
}
