// Academy Pets — draw(id, direction, frame, moving) returns a 48 × 64 transparent canvas.
// Direction rows follow Chibi Realms: front, left, right, back. Ground anchor (24,57).
const Pets=(()=>{
const themes=['Magic','Enchanted Forest','Space']
const list=[
 ['Baby Dragon','มังกรน้อย','fly','186074 22b99c 81f5bd fff2af'],
 ['Astral Cat','แมวเวทมนตร์','walk','3b2a69 63509d b998ff fdd7ff'],
 ['Mini Griffin','กริฟฟินจิ๋ว','fly','88492d e89747 ffda83 fff5de'],
 ['Crystal Unicorn','ยูนิคอร์นคริสตัล','walk','9361b1 d9c3f7 fff2ff ffffff'],
 ['Baby Phoenix','ลูกนกฟีนิกซ์','fly','a82d48 ff602d ffb72e ffff9d'],
 ['Leaf Fox','จิ้งจอกใบไม้','walk','875025 f78030 ffd45a fff6cd'],
 ['Mushroom Bunny','กระต่ายหมวกเห็ด','hop','be7790 fdd1ae fff7de fffdf5'],
 ['Flower Deer','กวางเขาดอกไม้','walk','854235 c87541 f4b967 fff5cd'],
 ['Moss Turtle','เต่าที่มีสวนบนกระดอง','walk','22655b 67b754 b9e36d fff5b0'],
 ['Acorn Squirrel','กระรอกลูกโอ๊ก','hop','833638 c36033 f39c45 ffe7a1'],
 ['Blossom Axolotl','แอกโซลอเติลดอกไม้','hop','b44d90 f898b3 ffdce0 fff4ea'],
 ['Galaxy Whale','วาฬกาแล็กซี','float','33368b 5e62ce 949afa bcfbff'],
 ['Moon Bunny','กระต่ายดวงจันทร์','hop','6662b6 b2c2fc eaf6ff fffef1'],
 ['Saturn Cat','แมววงแหวนดาวเสาร์','float','963e70 fc8668 ffc38b fff3ca'],
 ['Star Jellyfish','แมงกะพรุนดวงดาว','float','5334a0 9d62f9 e291ff 8bf6ff'],
 ['Comet Penguin','เพนกวินดาวหาง','walk','22396e 236391 58c9f3 e6ffff'],
 ['Alien Slime','สไลม์เอเลี่ยน','bounce','147167 19c790 a2f757 e7ff9e']
].map(([name,th,motion,dye],i)=>({id:name.toLowerCase().replaceAll(' ','-'),name,th,motion,dye,theme:i<5?0:i<11?1:2}))
const dirs=['front','left','right','back']
function canvas(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h})}
function draw(id,d=0,f=0,move=false){
 const n=typeof id==='number'?id:list.findIndex(t=>t.id===id),item=list[n]
 if(!item||!dirs[d])throw Error('Unknown pet or direction')
 f=f&7
 const a=canvas(48,64),c=a.getContext('2d')
 c.translate(24,57);if(d===1)c.scale(-1,1)
 const side=d===1||d===2,back=d===3
 const [S,M,H,B]=item.dye.split(' ').map(v=>'#'+v)
 const k='#251b34',w='#ffffef',y='#ffcf49',l='#fff592',o='#fc822d',b='#8e4432',r='#e93751',p='#ff92ad',j='#f45f99',t='#52e8e4',u='#a6ffff',v='#9355da',z='#422d86',g='#278357',m='#73c840',h='#cbf769'
 const phase=[0,1,2,1,0,-1,-2,-1][f],step=move?phase:0,wave=Math.sign(phase)
 const hop=item.motion==='hop'||n===16
 const float=['float','fly'].includes(item.motion)
 const lift=float?5+phase:move&&hop?[0,1,3,4,3,1,0,0][f]:0
 const bob=float||hop&&move?0:move?+(Math.abs(step)===2):+(phase>0)
 const blink=!move&&f===6
 function rect(x,Y,W,A,color){c.fillStyle=color;c.fillRect(x,Y,W,A)}
 const dot=(x,Y,col)=>rect(x,Y,1,1,col)
 function at(x,Y,fn,flip=false){c.save();c.translate(x,Y);if(flip)c.scale(-1,1);fn();c.restore()}
 function pair(fn){fn(1);at(1,0,()=>fn(-1),true)}
 function oval(x,Y,rx,ry,col){
  for(let i=-ry;i<=ry;i++){
   const span=Math.round(rx*Math.sqrt(1-i*i/(ry+.25)**2));rect(x-span,Y+i,span*2+1,1,col)
  }
 }
 function ring(x,Y,rx,ry,col,edge=k){oval(x,Y,rx,ry,edge);oval(x,Y,rx-1,ry-1,col)}
 const pal={k,S,M,H,B,w,y,l,o,b,r,p,j,t,u,v,z,g,m,h}
 function art(x,Y,s){s.split(' ').forEach((row,i)=>{for(let q=0;q<row.length;q++){if(pal[row[q]])dot(x+q,Y+i,pal[row[q]])}})}
 function star(x,Y,col=l){rect(x-1,Y,3,1,col);rect(x,Y-1,1,3,col);dot(x,Y,w)}
 function flower(x,Y,col=p){
  oval(x,Y,2,2,j);rect(x-2,Y,5,1,col);rect(x,Y-2,1,5,col);dot(x,Y,l);dot(x-1,Y-1,w)
 }
 function leaf(x,Y,rev=false){at(x,Y,()=>art(0,-4,'...gg .gmhg gmhmg ghmg. gg...'),rev)}
 function moon(x,Y,col){oval(x,Y,2,2,y);oval(x+1,Y-1,1,2,col);dot(x-1,Y-1,l);dot(x+2,Y+1,l)}
 function eye(x,Y){
  if(blink){rect(x-1,Y+1,3,1,k);return}
  rect(x,Y-1,2,3,k);dot(x,Y-1,w)
 }
 function face(x,Y,gap=3,mouth='smile'){
  if(back)return
  at(x,Y,()=>{
   if(side){eye(0,0);rect(-2,2,2,1,p)}
   else pair(()=>{eye(gap,0);rect(gap+1,2,gap===2?1:2,1,p)})
   const X=side?3:0
   if(mouth==='beak')art(X-1,1,'yyy .o.')
   if(mouth==='snout')art(X-1,2,'S.S')
   if(mouth==='cat')art(X-1,1,'.k. k.k')
   if(mouth==='smile')art(X-1,1,'k.k .k.')
   if(mouth==='nose')art(X-1,1,'kkk .k.')
  })
 }
 const tailX=side?-9:-6
 const longLegs=n===3||n===7
 const rise=longLegs?2:1
 function paws(){
  if(float)return
  const toes=longLegs?S:B
  function leg(x,offset,up,far){
   const foot=-2-up
   for(let i=-6;i<=foot;i++){
    const X=x+Math.round(offset*(i+6)/(foot+6))
    rect(X-1,i,3,1,k);dot(X,i,far?S:M)
   }
   const X=x+offset
   rect(X-1,foot,side?4:3,1,k)
   rect(X,foot,side?2:1,1,far?S:toes)
   rect(X-1,foot+1,side?4:3,1,k)
  }
  if(side){
   for(const far of [true,false])for(const sign of [-1,1]){
    const q=(f+(far?4:0)+(sign>0?0:4))%8
    const off=hop?(lift>1?-sign:0):move?[0,1,2,1,0,-1,-2,-1][q]:0
    const up=hop?+(lift>1):move?[0,0,0,0,1,1,1,0][q]:0
    leg(-2+sign*3,off+(far?-sign:0),up+(far&&!move?1:0),far)
   }
  }else pair(s=>leg(2,0,hop?+(lift>1):+(step*s>0),false))
 }
 function torso(){
  if(side){
   ring(-2,-6,6,3,S);oval(-2,-7,5,1,M)
   oval(1,-8,2,3,M);oval(2,-6,1,2,B)
   if(longLegs)rect(1,-11,3,4,M)
   if(float)art(-4,-4,'kk..kk kykkyk .kk.kk')
  }else{
   art(-4,-11,'..kkkkk.. .kMMMMMk. .kSMMMSk. kMMHHHMMk kMMHHHMMk kSMMMMMSk kSMMMMMSk .kSSSSSk. ..kkkkk..')
   if(!back)art(-2,-8,'BBBBB HBBBH .BBB. .HBH. ..H..')
   if(float)pair(()=>art(1,-4,'kkk kyy kkk'))
  }
 }
 function wings(){
  const wing=()=>{
   const high=move?phase:wave
   for(let i=0;i<10;i++){
    const yy=-9-Math.round(i*(2+high*1.6)/4),len=8-Math.floor(i*.43)-(i%3===2?1:0)
    rect(4+i,yy,1,len,k);rect(4+i,yy+1,1,len-2,n===0?v:n===4?o:B)
    dot(4+i,yy+1,n===0?H:n===4?l:y)
    if(i%3===1){dot(4+i,yy+len-2,S);dot(4+i,yy+len-3,n===0?M:n===4?y:H)}
   }
  }
  if(side)at(1,0,wing,true);else pair(wing)
 }
 function tail(){
  if(n===0){
   art(tailX-2,-8+wave,'..kk.... .kHHk... kMkMk... .kMMk..k ..kMMkkM ...kHMMM ....kkkk')
   star(tailX,-8+wave)
  }else if(n===1||n===13){
   ring(tailX,-6,2,4,M);rect(tailX-1,-5,5,3,k);rect(tailX,-5,5,1,M)
   ring(tailX+1,-10+wave,3,3,S);oval(tailX+1,-10+wave,1,1,H);star(tailX,-11+wave)
  }else if(n===2){
   rect(-10,-4,7,2,k);rect(-9,-4,7,1,H)
   art(-11,-10+wave,'kkk kHk .Mk .kk .kM .kM .kMk ..kkk');star(-10,-10+wave)
  }else if(n===3){
   ring(tailX+3,-5,3,2,t)
   art(tailX-2,-8+wave,'...kkk. .kkvvkk kppuvvk kvpuvzk kvtuvzk .ktuzk. .kuzk.. .kkk...')
  }else if(n===4){
   art(tailX-4,-14+wave,'.kk..... kMk..... kHk.kk.. kHMkMk.. kHHoHMk. .kHlyHk. .kMyyHMk ..kHyHHk ...kHHMMk ....kkMMMk ......kkk')
  }else if(n===5){
   art(tailX-4,-10+wave,'ggg...... ghmgg.... .ghhmg... .ghhmmg.. .gmhmmgg. ..gmgmMMk ...gMMHHMk ....kMMMMM .....kkkkk')
  }else if(n===9){
   const tx=back?0:tailX
   ring(tx,-10+wave,4,6,S);oval(tx-1,-11+wave,3,4,M);oval(tx-1,-12+wave,2,3,H)
   oval(tx,-11+wave,2,2,M);dot(tx,-11+wave,S)
   rect(tx-1,-6,5,3,M)
  }else if(n===10){
   art(tailX-3,-7+wave,'..ppp... .pjHHpp. pjHHHHHp .pjMMMHH ..ppjjMM ....pppp')
  }
 }
 function head(){
  const cat=n===1||n===13,fox=n===5,pony=n===3,deer=n===7,dragon=n===0,bird=n===2||n===4,bun=n===6||n===12
  const R=n===10?7:6
  function ear(){
   if(cat||fox)art(1,-9,'...kk ..kMk .kHpk kHppk kHMHk kMMMk')
   if(pony||deer||n===9)art(3,-6,'...kkk .kkHHk kMHpMk kHppk. kMkk..')
   if(deer)art(2,-14,'....kk kk.kHk kHkkHk kHHHk. .kHMk. ..kHk. ..kMk. ..kMk. ..kkk.')
   if(bun){
    const shift=move&&lift>2?1:f===3?1:0
    art(1+shift,n===6?-15:-12,'.kkk. kHHHk kHpHk kHpHk kHpHk kHpHk kHHHk .kHk.')
   }
   if(dragon){
    art(2,-9,'..kk. .kyk. .klyk kyylk kMMkk')
    art(5,-5,'...kk .kkHk kHHMk kMMk. kSk..')
   }
   if(n===10){
    art(5,-4,'..jjpp. .jpjj.. jpj.... jj.jjp. jjpppjj jj..... .jjjp.. ..jppj.')
   }
  }
  if(side){
   at(-2,0,ear);at(1,0,ear,true)
  }else pair(ear)
  ring(0,0,R,6,S)
  oval(0,-1,R-1,4,bun||bird&&n===2?B:n===10?H:M)
  oval(-1,-3,3,2,bun?H:n===2?B:H)
  if(!back){
   if(cat||fox||n===9){
    if(side)oval(4,2,2,2,B)
    else pair(()=>{oval(2,2,2,2,B);rect(0,2,3,2,B)})
   }
   if(pony||dragon||deer){
    if(side){ring(5,2,3,3,B);oval(3,1,2,2,B)}else oval(0,2,3,2,B)
   }
   if(bird){
    if(!side)pair(()=>oval(2,1,2,3,B));else oval(3,0,2,3,B)
   }
   face(side?2:0,0,n===10?3:2,bird?'beak':cat||n===9||bun?'cat':fox||deer?'nose':pony||dragon?'snout':'smile')
  }else{rect(-4,-2,2,1,H);dot(-1,-1,H);rect(2,-2,2,1,H)}
  if(n===0){art(-2,-7,'..y.. .yly. yylyy .yty. ..g..');dot(-4,-3,H)}
  if(n===1){
   if(!back)moon(side?1:0,-4,M)
   else{star(0,0);dot(3,2,u)}
   star(-5,-4,t)
  }
  if(n===2){art(-4,-8,'..kk... .kBk.kk kHBkkBk .kBHBBk ..BBB..');if(!back)art(-1,-5,'.y. yly .y.')}
  if(pony){
   const hx=side?4:0
   if(side||back)art(-7,-6,'..vvvtt ..vpuuv .vpvvv. vpuvv.. vtvv... vuvv... vuv.... .vv....')
   else art(-5,-5,'..ppvvvt. .puuuvvt. .ttvv.vv. .vvv.....')
   if(!back)art(hx-2,-12,'..z.. .zuz. .zuz. .ztz. zvutz zvuvz .vvv.')
   star(hx,-10,u)
  }
  if(n===4)art(-3,-10,'...r... ..ror.r .royror .rylyor rolyyr. .oyyo.. ..yo...')
  if(n===5){leaf(-1,-5);leaf(-1,-4,true);dot(0,-5,l)}
  if(n===6){
   ring(0,-6,7,5,"#aa2950");oval(0,-7,6,3,r)
   rect(-6,-6,13,1,'#ff6b49');rect(-6,-4,13,1,'#ffe0a5');rect(-5,-3,11,1,'#ffe0a5')
   for(let x of [-4,0,4])oval(x,x===0?-8:-6,1,1,w)
  }
  if(n===7){
   if(!side)pair(()=>{leaf(4,-6);flower(5,-7);dot(2,-3,B)})
   else{leaf(-4,-5,true);flower(-4,-6);flower(2,-8,l)}
   if(!back)art(-1,-4,'.B. B.B')
  }
  if(n===9)art(-3,-6,'..SSS.. .HMMMHM .HBMBH. ..H.H..')
  if(n===10){flower(-6,-4,w);dot(-4,-2,w);dot(-2,-3,w)}
  if(n===12){moon(0,-5,H);star(-5,-5,t)}
  if(n===13)art(-5,-5,'...yy.. ..yly.. ...y...')
 }

 function turtle(){
  paws()
  at(side?-3:0,-bob,()=>{
   ring(0,-8,7,6,S);oval(0,-9,6,4,g)
   oval(-2,-10,3,3,M);oval(3,-10,2,2,m)
   rect(-6,-6,13,2,H);rect(-4,-4,9,1,M)
   for(const i of [-3,0,3]){leaf(i,-12);leaf(i,-12,true)}
   flower(-4,-14);flower(0,-16,w);flower(4,-13,l)
   if(!back){const X=side?9:0;ring(X,-7,5,5,M);oval(X,-8,4,3,H);oval(X,-5,3,2,B);face(X+(side?2:0),-7,2)}
   else{art(-2,-12,'..h.. .hgh. hgmgh .hgh. ..h..');art(-2,-4,'kMMMk .kMk. ..k..')}
  })
 }
 function whale(){
  at(side?-9:0,back?-5:-13+wave,()=>{
   art(-7,-5,'kkk.........kkk kHMkk.....kkMHk .kHHMkk.kkMHHk. .kMMHHMkMHHMMk. ..kkMMHHHMMkk.. ....kkMMMkk.... ......kMk...... ......kMk......')
  })
  ring(0,-9,side?11:8,8,S)
  oval(0,-10,side?10:7,6,M);oval(-2,-13,4,3,H)
  oval(1,-5,side?8:6,3,B)
  if(side)ring(-4,-5+wave,4,2,H)
  else pair(()=>{ring(8,-6+wave,2,2,M);dot(8,-7+wave,B)})
  if(back)art(-6,-7,'kkk.......kkk kHMkk...kkMHk .kHHMkkkMHHk. ..kkMMHMMkk.. ....kkkkk....')
  else face(side?6:0,-8,4)
  star(-5,-12);star(1,-14,p);dot(4,-12,w);dot(-1,-10,u);dot(5,-14,l)
  art(-4,-20,'..tt....t .t..t..tu ut..t.t.. ....tt... ....t....')
  star(-4,-19-wave,u);star(4,-20+wave,u)
 }
 function jelly(){
  for(let i=-2;i<=2;i++)for(let q=0;q<8-Math.abs(i);q++){
   const x=i*3+Math.round(1.4*Math.sin((f+q+i)*Math.PI/4))
   rect(x-1,-8+q,3,2,z);rect(x,-8+q,1,1,i%2?H:t)
   if(q===7-Math.abs(i))star(x,-7+q,i%2?u:l)
  }
  ring(0,-11,7,8,S);oval(0,-12,6,6,M);oval(-1,-15,4,3,H)
  for(let i=-2;i<=2;i++)oval(i*3,-7,2,2,S)
  for(let i=-2;i<=2;i++)oval(i*3,-8,2,2,i%2?B:H)
  face(side?3:0,-12,3)
  art(-3,-21,'...o... ..oyo.. ooylyoo .yllly. ..yyy.. .yy.yy. .o...o.')
  star(-5,-14);dot(5,-15,w)
 }
 function penguin(){
  for(const s of [-1,1]){
   const X=s*2+(side?Math.sign(step)*s:0)
   ring(X,-1-+(s*step>0),2,1,o)
  }
  at(0,-bob,()=>{
   at(side?-2:-4,-5+wave,()=>art(-12,-6,'oor...... ...ooor..... .oyyyoooorr. ...oylllyyoor ooooyyylllyyr ....oooyyyyy. ......ooooo..'))
   star(-13,-11+wave);star(-10,-6-wave,u)
   ring(0,-6,4,4,S);if(!back)oval(side?1:0,-6,3,3,B)
   if(side)ring(-2,-5,2,3,M);else pair(sign=>ring(4,-6+sign*step,1,3,M))
   ring(0,-13,6,6,S);oval(0,-14,5,4,M)
   art(-3,-21,'..ktk.k .kHHkkk ..kHHk.')
   if(!back){
    if(!side)pair(()=>oval(2,-12,2,3,B));else oval(3,-12,2,3,B)
    oval(side?3:0,-10,2,1,B);face(side?3:0,-12,2,'beak')
   }else star(0,-14,u)
   rect(-4,-9,9,2,r);rect(-3,-9,7,1,o);star(-4,-8)
  })
 }
 function slime(){
  const sq=move?lift>1?1:-1:wave
  at(0,-8-sq,()=>{
   pair(()=>{art(2,-12,'..kk. .kHlk .kHMk ..kk. .Sk.. Sk...')})
   ring(0,0,7-sq,7+sq,S)
   oval(0,-1,6-sq,5+sq,M);oval(-1,-3,4-sq,3+sq,H)
   for(let i=-1;i<=1;i++){ring(i*4,5+sq,2,2,M);rect(i*4-1,3+sq,3,2,M)}
   rect(-4,-5-sq,3,1,w);dot(-5,-4-sq,w)
   if(!back){face(side?3:0,0,3);eye(side?1:0,-3)}else{star(0,-2);dot(3,0,B)}
  })
 }
 function orbit(front){
  for(let x=-12;x<=12;x++){
   const yy=-8+Math.round(-x*.26+(front?1:-1)*4*Math.sqrt(1-x*x/144))
   rect(x,yy-1,1,4,b);rect(x,yy,1,2,y);dot(x,yy,l)
  }
  if(front){star(-9+phase,-3);star(9,-9,u)}
 }
 c.translate(0,-lift)
 if(n===8)turtle()
 else if(n===11)whale()
 else if(n===14)jelly()
 else if(n===15)penguin()
 else if(n===16)slime()
 else{
  paws()
  c.translate(0,-bob-(float?0:1))
  if(n===13)orbit(false)
  if(!back||n!==9)tail()
  torso()
  if([0,2,4].includes(n))wings()
  at(side?3:0,-12-rise,head)
  if(n===9&&back)tail()
  if(!back&&!side&&[1,3,5,6,7,12].includes(n)){

   if(n===5)art(-3,-8,'BHBwBHB .BBBBB. ..BBB.. ...B...')
   if(n===1||n===3||n===7){rect(-3,-7,7,1,n===7?g:v);star(0,-6,n===3?t:y)}
  }
  if(!back&&n===0){art(side?0:-2,-6,'SSSSS .yyy. .BlB. ..y..')}
  if(n===2&&!back)art(side?0:-3,-6,'BBBBBBB .HHBHH. ..HBH.. ...H...')
  if(n===4&&!back)art(side?0:-3,-7,'ooooyoo .yllyy. .oylyo. ..oyo..')
  if(n===2||n===4){
   if(side)art(8,-13,'oyy. ylyo .oo.')
   else if(!back)art(-1,-12,'oyo .o.')
  }

  if(n===6||n===12){
   if(side)ring(-7,-7,2,2,B)
   else if(back)ring(0,-4,2,2,B)
  }
  if(n===9&&!back)art(side?2:-2,-9,'...g. ..g.. kkkkk kbobk .kHk. .kMk. ..k..')
  if(n===12){rect(-4,-7,9,2,v);star(2,-6)}
  if(n===13)orbit(true)
 }
 return a
}
function sheet(id,moving=false){
 const a=canvas(384,256),c=a.getContext('2d')
 for(let d=0;d<4;d++)for(let f=0;f<8;f++)c.drawImage(draw(id,d,f,moving),48*f,64*d)
 return a
}
return {list,themes,dirs,draw,canvas,sheet}
})()
