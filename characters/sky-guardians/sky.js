// Night skies for the demo only. All assets are drawn on transparent canvases.
function background(id){
 const magic=id==='phoenix',cv=Guardians.canvas(240,148),c=cv.getContext('2d')
 let seed=magic?51:901
 const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,Math.floor(n*seed/4294967296))
 function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
 function oval(x,y,a,b,col){
  for(let i=-b;i<=b;i++){const w=Math.round(a*Math.sqrt(1-i*i/(b+.2)**2));r(x-w,y+i,w*2+1,1,col)}
 }
 function stars(n,range){
  for(let j=0;j<n;j++){
   const x=rnd(240),y=rnd(range),color=['#fff3cb','#91ddff','#ffdcab','#fff7fa'][rnd(4)]
   if(j%20===0){r(x,y-2,1,5,color+'99');r(x-1,y,3,1,color)}
   r(x,y,1,1,j%3?color+'90':color)
  }
 }
 const stops=magic?['#151234','#342151','#653268','#a84b79','#eb7a78','#ffc484']:['#080b24','#141846','#242664','#4141a3','#6758b2','#bd84cc']
 const grad=c.createLinearGradient(0,0,0,148)
 stops.forEach((col,i)=>grad.addColorStop(i/5,col))
 c.fillStyle=grad;c.fillRect(0,0,240,148)
 if(magic){
  for(let j=0;j<27;j++)r(rnd(240),rnd(100)+25,14+rnd(50),1+rnd(3),'#ffb88e11')
  stars(93,97)
  oval(193,34,18,18,'#ffc27013');oval(193,34,15,15,'#f9ae9833')
  oval(193,34,13,13,'#fcbb87');oval(193,33,12,12,'#ffe9ac');oval(189,29,11,11,'#482557')
  for(let j=0;j<38;j++)r(rnd(230),90+rnd(40),13+rnd(39),1+rnd(3),'#ffda9f35')
  function castle(x,y,w,k,h){
   r(x-w,y,w*2,65,k);r(x-w-1,y,w*2+2,2,h)
   for(let i=0;i<4*w;i++){
    let d=Math.floor((i/4)**1.15*.8)
    r(x-d,y-4*w+i,1+2*d,1,k);r(x+d,y-4*w+i,1,1,h)
   }
   r(x,y-4*w-6,1,7,k);r(x+1,y-4*w-6,4,2,h)
   for(let i=0;i<4;i++)for(const off of [-2,1]){r(x+off,y+4+i*8,2,4,rnd(4)?'#ffd787':h)}
  }
  for(let j=0;j<18;j++)castle(rnd(240),122+rnd(21),2+rnd(3),'#814169','#a7506e')
  for(const [x,y,w] of [[14,100,6],[25,114,4],[3,125,4],[214,123,5],[229,96,7],[239,102,4],[37,134,3],[196,141,4]])castle(x,y,w,'#322044','#552b58')
 }else{
  for(let j=0;j<340;j++){
   const x=rnd(240),y=105-x*.43+rnd(19)+rnd(22)-20
   oval(x,y,6+rnd(9),1+rnd(4),['#7753ff10','#d978ff09','#4375ff10'][rnd(3)])
  }
  for(let j=0;j<680;j++){const x=rnd(240);r(x,105-x*.43+rnd(15)+rnd(13)-14,1,1,'#f4c8ff4c')}
  stars(315,140)
  for(const s of [-1,1]){
   if(s===1){
    oval(43,35,17,17,'#f995c7')
    for(let y=-16;y<=16;y++){
     const w=Math.round(Math.sqrt(17*17-y*y))
     r(43-w,35+y,2*w,1,y<-8?'#ffc49b':y<-3?'#fe8fa6':y<4?'#ed6d99':y<10?'#ac5095':'#673f89')
    }
   }
   for(let j=0;j<250;j++){
    const x=Math.cos(j*Math.PI/249)*31*s,y=7*Math.sin(j*Math.PI/249)*s-x*.33
    r(43+x,35+y,1,2,'#d089a8');r(43+x,34+y,1,1,'#ffddaa')
   }
  }
  oval(201,83,6,6,'#807fd0');oval(203,84,5,5,'#4a47a4')
 }
 for(let layer=0;layer<3;layer++){
  const cols=magic?[['#9a5477','#753d69'],['#6f3f70','#4b2a58'],['#462655','#271c42']]:[['#7b82f4','#5053b4'],['#6263c2','#393a91'],['#364287','#21235d']]
  for(let x=-5;x<250;x+=5){
   const y=140+layer*9-Math.pow(Math.abs(120-x)/120,2)*21-rnd(8)
   const a=7+rnd(8),b=4+rnd(8)
   oval(x,y,a,b,cols[layer][0]);oval(x,y+2,a,b,cols[layer][1]);r(x-a,y+3,a*2,30,cols[layer][1])
  }
 }
 return cv
}
