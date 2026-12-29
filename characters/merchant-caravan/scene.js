// Backdrop and shadows are only used in the preview.
const {canvas,pen}=Caravan
function glade(){
 const a=canvas(352,168),{r,p,line,oval,poly,flower}=pen(a)
 let seed=173
 function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 function bush(x,y,w,h,dark=false){
  const shades=dark?['#102e34','#124339','#195743','#27764b','#58a450']:['#174b40','#29744a','#549a40','#93c348','#cce764']
  for(let j=0;j<4;j++){
   for(let i=0;i<15;i++){
    const dx=rand(2*w)-w,X=x+dx,Y=y+rand(6)-Math.floor(j*h/4)+Math.floor(dx*dx*h*.42/w/w)
    oval(X,Y,4+rand(5),3+rand(3),shades[j])
    if(j>=2)for(let z=0;z<4;z++)r(X+rand(9)-4,Y-rand(5),1+rand(3),1,shades[j+1])
   }
  }
 }
 r(0,0,352,168,'#89c481')
 for(let i=0;i<110;i++)oval(rand(352),rand(77),10+rand(15),10+rand(12),['#acd77b','#72b680','#ffe98c','#529d79'][rand(4)])
 for(let x=-5;x<352;x+=12+rand(18)){
  const k=rand(2)?'#478c75':'#649f78'
  r(x,0,5+rand(7),85,k)
  for(let j=0;j<5;j++)line(x+j,45,x-23+j,9,k)
 }
 for(let x=0;x<373;x+=18)bush(x,77+rand(8),18,24)
 for(let [x,w,y] of [[290,16,89],[104,14,88],[36,28,105],[330,34,97]]){
  for(const s of [-1,1])for(let j=0;j<w-2;j++)line(x+j,51,x+j+56*s,0,'#523c39')
  r(x,0,w,y,'#3e3034');r(x+3,0,w-7,y,'#784531')
  for(let i=0;i<38;i++)r(x+rand(w-5)+2,rand(y-15),1+rand(3),6+rand(16),['#573438','#a26439','#653b35'][rand(3)])
  for(let s of [-1,1]){
   const z=x+w/2
   poly([[z-6,y-38],[z+6,y-40],[z+s*11,y-13],[z+s*33,y],[z+s*10,y-3],[z,y]],'#674232','#46333a')
   line(z,y-28,z+s*12,y-9,'#a1693b')
  }
 }
 for(let x=-10;x<380;x+=23)bush(x,rand(16)+8,22,25,true)
 for(let x of [2,58,325,353,88,288])bush(x,30+rand(14),26,27,true)
 for(let x of [14,70,110,144,235,280,308,339]){
  const h=rand(29)+23
  r(x,0,1,h,'#174935')
  for(let y=10;y<h;y+=5)oval(x+(y%2?-2:2),y,2,3,'#62a837')
  oval(x,h,3,4,'#f4a837');oval(x,h,2,3,'#fff189');r(x-1,h-1,2,2,'#ffffff')
 }
 r(0,89,352,88,'#69ad52')
 for(let i=0;i<560;i++)oval(rand(352),87+rand(86),4+rand(10),1+rand(3),['#49924d','#80b548','#a5c94c','#588f39'][rand(4)])
 for(let i=0;i<520;i++)oval(rand(370)-9,115+rand(31),6+rand(17),2+rand(4),['#f3ce87','#e9b875','#f8d891','#d9a26b'][rand(4)])
 for(let i=0;i<660;i++)r(rand(352),93+rand(75),1+rand(4),1,rand(2)?'#fffabb66':'#906f4633')
 for(let x=-5;x<380;x+=20)bush(x,91+rand(9),20,16,rand(4)===0)
 for(let x of [3,349])for(let y of [91,106,121,156,169])bush(x,y,22,22,true)
 for(let x=0;x<376;x+=25)bush(x,177+rand(6),23,19,true)
 for(let i=0;i<85;i++){
  const x=rand(352),y=rand(2)?89+rand(20):152+rand(18)
  r(x,y,1,5,'#297045');flower(x,y,['#eeacfb','#fff5df','#f59698','#d4bcfa'][i%4])
 }
 for(let [x,y] of [[31,139],[42,142],[313,115],[324,121],[269,163],[63,104]]){
  oval(x,y,8,2,'#53354977');r(x-2,y-8,5,8,'#ffe6a8');oval(x,y-8,7,5,'#903142')
  oval(x,y-10,6,4,'#e55942');r(x-3,y-13,3,2,'#fff4cb');r(x+2,y-10,2,2,'#fff4cb')
 }
 for(let x of [87,95,195,218,230,253,280,320])for(let y=0;y<124;y++)r(x-y*.73,y,6+qWidth(x),'#fff9b518')
 function qWidth(x){return x%14}
 return a
}
const bg=glade(),cache=new Map()
function sprite(kind,d,f,royal,part='all'){
 const key=[kind,d,f,royal,part].join('/')
 if(!cache.has(key))cache.set(key,kind==='travel'||kind==='park'?Caravan.draw(d,f,kind==='travel',royal,part,kind==='travel'):Caravan.merchant(d,f,kind))
 return cache.get(key)
}
function scene(a,kind,d,f,royal=false,part='all'){
 const {c,r,box,oval,ring,gem,flower}=pen(a),side=d===1||d===2
 const car=kind==='travel'||kind==='park',moving=kind==='travel'
 c.drawImage(bg,0,0)
 for(let j=0;j<24;j++){
  const x=Math.round(14+j*151%324+3*Math.sin(f*Math.PI/4+j)),y=Math.round(22+j*61%83+3*Math.cos(f*Math.PI/4+j))
  r(x,y,2,1,'#fff7a7');if((j+f)%8<2)r(x,y-1,1,3,'#ffffd1')
 }
 if(moving&&part==='all'){
  for(let j=0;j<26;j++){
   const xx=side?((f*(d===2?-3:3)+j*43)%24+24)%24:0
   const yy=side?0:((f*(d===0?-2:2)+j*13)%16+16)%16
   r(63+j*17%206+xx,side?118+j*13%29:114+yy,3,1,j%2?'#915a4155':'#fffca599')
  }
 }
 const img=sprite(kind,d,f,royal,part)
 function shadow(x,y,w,h){oval(x,y,w,h,'#4b344247');oval(x,y,w-3,h-2,'#44283633')}
 if(!car){
  shadow(176,144,34,7);c.drawImage(img,104,-27,144,192)
  return
 }
 const yy=side?132:145
 if(part==='all'){
  shadow(176,yy,side?89:36,7)
  if(!side)shadow(176,yy-35,32,7)
  else shadow(d===2?231:121,yy,18,4)
 }
 c.drawImage(img,80,yy-136)
 if(part==='all'){
  const lights=side?[d===2?88:264]:[145,207]
  for(const xx of lights){
   const y=side?82:d===0?64:99
   for(let j=0;j<5;j++)oval(xx,y,6+j*2,6+j*2,'#ffb52c0d')
   r(xx-1,y-2,3,5,'#fffad1')
  }
 }
 if(kind==='park'&&part==='all'){
  const px=d===1?146:d===2?206:224
  shadow(px,149,14,4);c.drawImage(sprite('greet',0,f,false),px-24,92)
  const sx=side?(d===1?112:240):258
  shadow(sx,152,16,4)
  box(sx-12,142,25,10,'#884330')
  r(sx-11,143,23,1,'#ffc671');r(sx-11,147,23,1,'#d88944')
  for(let j=-2;j<3;j++){
   ring(sx+j*4,141-Math.abs(j%2)*2,3,3,j%2?'#ed5a45':'#9fc749');r(sx+j*4-1,140-Math.abs(j%2)*2,1,1,'#ffeaae')
  }
  gem(sx,147)
 }
}
