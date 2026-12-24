function clearing(){
 const tile=document.createElement('canvas');tile.width=360;tile.height=156
 const c=tile.getContext('2d')
 let seed=84322
 const n=m=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,Math.floor(seed*m/4294967296))
 const r=(x,y,w,h,k)=>{c.fillStyle='#'+k;c.fillRect(Math.round(x),Math.round(y),w,h)}
 function oval(x,y,w,h,k){for(let j=-h;j<=h;j++){const a=Math.round(w*Math.sqrt(1-j*j/(h+.3)**2));r(x-a,y+j,a*2+1,1,k)}}
 function line(x,y,X,Y,w,k){const d=Math.max(1,Math.abs(X-x),Math.abs(Y-y));for(let i=0;i<=d;i++)r(x+(X-x)*i/d,y+(Y-y)*i/d,w,1,k)}
 function bush(x,y,w,h,dark){
  const palette=dark?['102e39','124439','17604c','23845b','6fac46']:['1b4b43','23724b','449745','89bc49','cbdf60']
  for(let t=0;t<4;t++)for(let j=0;j<20;j++){
   const a=n(w*2)-w,b=n(7)-t*h/4+a*a/w/w*h*.45
   oval(x+a,y+b,3+n(6),2+n(4),palette[t])
   if(t>1)r(x+a-2,y+b-2,2+n(3),1,palette[t+1])
  }
 }
 r(0,0,360,156,'95c991')
 for(let i=0;i<64;i++)oval(n(360),n(49),12+n(20),11+n(12),['bdd777','82c378','ffe67c','a8d679'][n(4)])
 for(let x=0;x<360;x+=13+n(20)){
  r(x,0,4+n(9),71,'5b9977');line(x,40,x-16,7,3,'5b9977')
 }
 for(let x=0;x<390;x+=21)bush(x,62+n(7),21,17,false)
 for(let [x,w,y] of [[67,14,78],[280,12,76],[4,30,93],[322,28,91]]){
  line(x+w/2,28,x-39,0,11,'49333b');line(x+3,42,x+41,3,9,'654234')
  r(x,0,w,y,'382937');r(x+3,0,w-6,y,'734336');r(x+4,0,w/3,y-4,'a0613a')
  for(let i=0;i<24;i++)r(x+2+n(w-6),n(y-25),2,n(24),['59363b','96542f','513437','b67343'][n(4)])
  for(let i of [-1,1])line(x+3,y-21,x+3+i*19,y,9,'47323a')
 }
 for(let x=-3;x<390;x+=29)bush(x,8+n(14),30,22,true)
 for(let i=0;i<6;i++){
  let x=[44,96,117,222,265,312][i],y=23+n(17)
  r(x,0,1,y,'326441')
  for(let h=6;h<y;h+=5)oval(x+(h%2?-2:2),h,2,2,'73ac41')
  oval(x,y,2,3,'f6b53b');r(x-1,y-2,2,3,'fffcc2')
 }
 r(0,75,360,83,'78af46')
 for(let i=0;i<460;i++)oval(n(360),74+n(84),5+n(10),1+n(3),['6aa24c','a9ca52','90c54b','4e9048'][n(4)])
 for(let i=0;i<220;i++)oval(30+n(308),93+n(34),4+n(15),2+n(4),['e9bd73','dfae69','f4d489','eac67d'][n(4)])
 for(let i=0;i<570;i++)r(n(360),76+n(80),1+n(4),1,['fff8ac77','67863766','fff8ac88'][n(3)])
 for(let x=0;x<375;x+=27)bush(x,75+n(9),19,14,n(2))
 for(let i=0;i<11;i++){
  let x=n(340)
  for(let y=0;y<99;y++)r(x-y*.55,y,3+n(2),1,'fffaa721')
 }
 function mushroom(x,y,size){
  oval(x,y,size+2,2,'20394377')
  r(x-2,y-size,5,size,'8c4c38');r(x-1,y-size,3,size,'ffe5a3')
  oval(x,y-size,size,Math.ceil(size*.6),'84353b');oval(x,y-size-2,size-1,Math.floor(size*.62),'e84e38')
  r(x-2,y-size-4,3,2,'fff2b8');r(x+2,y-size-2,2,2,'fff2b8')
 }
 for(let [x,y,w] of [[40,92,6],[53,96,4],[314,92,7],[298,91,4],[26,129,9],[41,133,5],[323,135,8]])mushroom(x,y,w)
 for(let x=-6;x<390;x+=29)bush(x,162+n(6),23,17,true)
 for(let x of [0,355])for(let y=90;y<=161;y+=18)bush(x,y,13,20,true)
 for(let j=0;j<60;j++){
  const x=n(360),y=n(2)?76+n(11):137+n(17)
  r(x,y,1,4,'296340');r(x-1,y-1,3,3,['ffe8be','ffa798','faef94'][n(3)]);r(x,y,1,1,'ed972d')
 }
 return tile
}
