// 144 × 132 pixel dioramas. Rendered once per academy.
function landscape(id){
 const cv=document.createElement('canvas');cv.width=144;cv.height=132
 const c=cv.getContext('2d')
 let seed=540
 const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,Math.floor(seed*n/4294967296))
 const r=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)}
 function oval(x,y,a,b,k){
  for(let j=-b;j<=b;j++){let w=Math.round(Math.sqrt(1-j*j/(b+.35)**2)*a);r(x-w,y+j,2*w+1,1,k)}
 }
 function line(x,y,X,Y,k){
  let d=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
  for(let i=0;i<=d;i++)r(x+(X-x)*i/d,y+(Y-y)*i/d,1,1,k)
 }
 function sky(cols){let g=c.createLinearGradient(0,0,0,108);cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));r(0,0,144,132,g)}
 function star(x,y,k){r(x-1,y,3,1,k);r(x,y-2,1,5,k)}
 function lamp(x,y){
  r(x-1,y,3,35,'#241934');r(x,y,1,30,'#bc7353')
  r(x-4,y-7,9,10,'#391e39');r(x-3,y-6,7,7,'#ec9958');r(x-2,y-6,5,6,'#ffe88e');r(x-1,y-6,2,5,'#fffce6')
  r(x-5,y-8,11,2,'#311f47');r(x-3,y-10,7,2,'#713652');r(x,y-13,1,3,'#ffe5a8')
 }
 function castle(x,y,a,color){
  r(x-a,y,2*a,87,color)
  for(let j=0;j<a*3;j++){let u=Math.floor(j*.43);r(x-u,y-a*3+j,u*2+1,1,color)}
  r(x,y-a*3-6,1,7,color);r(x,y-a*3-6,5,2,color)
  for(let j=0;j<4;j++)for(let d of [-3,2])r(x+d,j*10+y+4,2,5,rand(3)?'#fac786':color)
 }
 function foliage(x,y,a){
  for(let i=0;i<47;i++){
   let dx=rand(a*2)-a,dy=rand(a)
   let u=x+dx,v=y+dy*.8+Math.abs(dx)*.31
   let k=['#a4d24a','#5bab49','#258352','#126457','#0f4047'][Math.min(4,Math.floor(dy/a*5))]
   oval(u,v,rand(7)+3,rand(4)+2,k);r(u-3,v-2,2,2,'#e7ffaf72')
  }
 }
 if(id===0){
  sky(['#351f69','#a95695','#ffb57f','#ffd9a0'])
  oval(98,25,14,14,'#ffcf9b');oval(100,22,13,13,'#fff1be');oval(104,18,12,12,'#925094')
  for(let j=0;j<38;j++)r(rand(144),rand(66),rand(15)+3,1+rand(3),'#ffb8bd35')
  for(let i=0;i<12;i++)castle(rand(144),65+rand(27),3+rand(5),'#8e5889')
  castle(21,54,8,'#533765');castle(124,57,9,'#523464');castle(137,44,5,'#674577')
  for(let j=0;j<100;j++)r(rand(144),rand(50),1,1,'#fff4ccad')
  for(let x=0;x<150;x+=6)r(x,86,2,22,'#4a274d')
  r(0,85,144,3,'#6e3d64');r(0,85,144,1,'#f5a570')
  r(0,99,144,35,'#6c435d')
  for(let j=0;j<6;j++)for(let i=-1;i<11;i++){
   let x=i*17+j%2*8,y=99+j*6
   r(x,y,16,5,['#cd767b','#dc8c82','#da817f'][rand(3)])
   r(x+1,y,14,1,'#ffb690')
  }
  for(let x of [12,132])lamp(x,80)
  for(let i=0;i<100;i++){
   let x=rand(28);if(rand(2))x=143-x
   oval(x,99+rand(8),4,3,['#964374','#e27299','#ffb5ad'][rand(3)])
  }
  for(let x of [9,133]){
   r(x-4,0,8,50,'#312052');r(x-2,0,2,49,'#71396b')
   for(let j=0;j<46;j++)oval(x+rand(31)-15,rand(17),6,4,['#943662','#e06793','#fa8e9f'][rand(3)])
  }
 }else if(id===1){
  sky(['#090d2d','#202465','#405bb0','#ef89ba'])
  for(let i=0;i<170;i++)r(rand(144),rand(90),1,1,'#c6faff98')
  for(let i=0;i<15;i++)star(rand(144),rand(66),'#94bcff')
  for(let j=-1;j<=1;j+=2){
   if(j===1){
    oval(103,30,18,18,'#8d72d9')
    for(let y=-17;y<17;y++){let a=Math.round(Math.sqrt(301-y*y));r(103-a,30+y,a*2,1,y<-7?'#ffa198':y<-2?'#e9739c':y<5?'#bd5ca3':'#794c9f')}
   }
   for(let a=0;a<3.14;a+=.02){
    let u=j*Math.round(32*Math.cos(a)),v=j*Math.round(7*Math.sin(a))
    r(103+u,30+v-u*.34,2,2,'#ffca8a')
   }
  }
  for(let j=0;j<32;j++){
   let x=rand(144),y=72+rand(23)
   r(x,y,9,30,'#273468');r(x,y,1,28,'#74bbf1')
   r(x+2,y+4,4,2,'#a0dbff')
  }
  for(let x of [0,132]){
   r(x,0,12,105,'#172040');r(x+4,0,5,100,'#415383')
   r(x+5,18,2,27,'#92eeff');r(x+5,62,2,21,'#92eeff')
   for(let j=0;j<6;j++)r(x-2,j*21,17,3,'#192248')
  }
  for(let i=0;i<16;i++){r(i,0,20-i,23-i,'#223057');r(124,0,i+4,23-i,'#223057')}
  r(0,95,144,37,'#101d41')
  for(let i=0;i<10;i++){
   r(i*15,96,13,7,'#415783');r(i*15,97,11,1,'#78edff')
   line(72,80,i*28-50,132,'#304274')
  }
  r(0,122,144,2,'#6386bd');r(0,127,144,1,'#85cce7')
 }else{
  sky(['#184844','#588f6b','#b5db82','#fff4ac'])
  for(let i=0;i<14;i++){
   let x=rand(144)
   r(x,0,4+rand(9),100,'#1a594766')
   line(x,45,x+24,9,'#2f665055')
  }
  for(let i=0;i<6;i++){let x=rand(135);for(let j=0;j<11;j++)line(x+j,0,x-40+j,101,'#ffe89516')}
  for(let x of [0,141]){
   r(x-12,0,24,110,'#332335');r(x-6,0,12,110,'#5f3837')
   for(let i=0;i<50;i++)r(x-13+rand(27),rand(92),2,rand(18)+4,'#a677484a')
   foliage(x,64,32);foliage(x,-18,57)
  }
  foliage(72,-34,63)
  for(let x of [24,32,115,127]){
   let b=16+rand(21);r(x,0,1,b,'#20422e')
   for(let y=7;y<b;y+=4)oval(x+(y%8?1:-1),y,2,1,'#82c645')
   oval(x,b,2,3,'#ffe672')
  }
  for(let i=0;i<100;i++)oval(rand(144),92+rand(14),9,3,['#68a74b','#87be4c','#347952'][rand(3)])
  r(0,103,144,29,'#489455')
  for(let i=0;i<300;i++)r(rand(144),105+rand(30),rand(8)+1,2,['#c4de72','#84bd50','#296f4b'][rand(3)])
  for(let x of [14,126,133,23]){
   let y=101+rand(13)
   r(x-2,y-8,5,10,'#ffe5bc');oval(x,y-9,7,4,'#9e3440');oval(x,y-11,6,4,'#f36948')
   for(let i=0;i<4;i++)r(x-4+rand(8),y-12+rand(3),2,2,'#fff7ce')
  }
  for(let i=0;i<32;i++)star(rand(144),rand(90),'#fffb94')
 }
 const [a,b,d,e]=[['#482842','#af5364','#ffb570','#ffdc91'],['#162045','#466192','#80defe','#bdfeff'],['#16453c','#627f49','#a9cd67','#ffef99']][id]
 oval(72,116,47,11,'#180d304d');oval(72,113,43,11,a);oval(72,110,43,11,b)
 oval(72,108,43,11,d);oval(72,108,41,10,a);oval(72,108,39,9,b)
 oval(72,108,35,8,d);oval(72,108,34,7,b)
 for(let i=0;i<12;i++){let t=i*Math.PI/6;r(71+Math.cos(t)*38,108+Math.sin(t)*9,2,1,e)}
 star(72,121,e)
 return cv
}
