// Pixel School · Forest Friends. Frame size 48 × 64, anchor (24,57).
const ForestFriends=(()=>{
const ids=['monkey','fox','rabbit','fawn','owl']
const names=['ลิงน้อย','จิ้งจอก','กระต่าย','กวางน้อย','นกฮูก']
const colors=[
 '623035 995032 c5783e efaa59 ffd59a','762e32 c04b21 f87a28 ffad44 fff0c6',
 '99728d dda6a1 ffe5d9 fffbf1 fffef4','6a373a a45b36 d0834a f5bc70 ffe5ab',
 '342749 47416d 62619c 9b98cc ffdfab'
]
function draw(which=0,dir=0,frame=0,move=false){
 const id=typeof which==='string'?ids.indexOf(which):which
 if(!ids.includes(ids[id])||![0,1,2,3].includes(dir))throw Error('Unknown animal or direction')
 const [D,S,M,H,B]=colors[id].split(' ')
 const pal={k:'2a1b2b',D,S,M,H,B,p:'f48b77',P:'c15253',c:'fff1c9',w:'fffdf4',u:'f5b569',g:'ffda50',a:'ef9b26',v:'2b6047',l:'6dbd42',L:'c8ed59',t:'1e9682',T:'74efd0',R:'922341',r:'e44145',h:'ff8360',x:'442d3c',b:'6f4145'}
 const canvas=document.createElement('canvas')
 canvas.width=48;canvas.height=64
 const ctx=canvas.getContext('2d')
 ctx.translate(24,57);if(dir===1)ctx.scale(-1,1)
 const f=frame&7,side=dir===1||dir===2,back=dir===3,blink=!move&&f===6
 const mon=id===0,fox=id===1,bun=id===2,deer=id===3,owl=id===4
 const phase=[0,1,2,1,0,-1,-2,-1][f],stride=move?phase:0
 const lift=owl?(move?7+[0,1,2,2,1,0,-1,-1][f]:0):bun&&move?[0,1,3,4,3,1,0,0][f]:0
 const bob=move?(bun||owl?0:[0,0,1,0,0,0,1,0][f]):[0,0,1,1,1,0,0,0][f]
 const approaching=move&&dir===0&&!owl
 const crouch=approaching&&bun?[1,0,0,0,0,0,1,2][f]:0
 const y=-lift-bob-(mon||owl?2:3)+crouch
 function r(x,y,w,h,c){ctx.fillStyle='#'+pal[c];ctx.fillRect(x,y,w,h)}
 function bit(x,y,rows){rows.split(' ').forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]!=='.')r(x+i,y+j,1,1,row[i])})}
 function pair(fn){ctx.save();fn(1);ctx.scale(-1,1);fn(-1);ctx.restore()}
 function disk(x,y,rx,ry,col){for(let j=-ry;j<=ry;j++){let a=Math.round(rx*Math.sqrt(1-j*j/(ry+.2)**2));r(x-a,y+j,2*a+1,1,col)}}
 function round(x,y,rx,ry,outline,fill){disk(x,y,rx,ry,outline);disk(x,y,rx-1,ry-1,fill)}
 function eye(x,y){
  if(blink){r(x,y+1,2,1,'k');return}
  bit(x,y,owl?'kkk kwk kkk .a.':'kk wk kk')
 }
 function leaf(x,y){
  bit(x,y,'......vv vv..vvLl vLvvLLlv .vlvllv. ..vvvv.. ...v....')
 }
 function tail(){
  const sway=move?stride:Math.sign(phase)
  if(mon){
   // Curled tip, anchored at the lower back.
   const tx=side?-16:-15
   bit(tx,y-12+sway,'.kkkkk.. kHMMMkk. kMSkSMk. kMk.kMk. kMSkkSk. .kSSSk.. ..kkk...')
   bit(tx+5,y-9+sway,'..kk .kMk .kMk')
   r(tx+6,y-7+sway,3,5-sway,'k');r(tx+7,y-7+sway,1,5-sway,'M')
   bit(tx+6,y-4,'kMMkkkkk kSMMMMMk .kSSSSSk ..kkkkkk')
  }else if(fox&&!back){
   bit(side?-17:-14,y-11+sway,'kk........ kck....... kcckk..... kcccMkk... kccMHHMk.. .kMMHHMMk. .kSMMMMMMk ..kSMMMMMk ...kSSSSSk ....kkkkk.')
   bit(-9,y-5,'..kkkkkk .kMMMMMk kSMMMMMk .kSSSSk. ..kkkk..')
  }else if(side&&bun)round(-7,y-5,3,3,'k','H')
  else if(side&&deer)bit(-10,y-8,'kkk.. kBHkk .kMMk ..kSS')
 }
 // Front walk. The far pair lands higher in the image, behind the chest.
 function hindLegs(){
  if(mon)return
  if(bun){
   pair(()=>{
    const tucked=lift>=3
    bit(3,-lift-(tucked?9:7),tucked?
     'kkk.. kMMk. kHHk. kMHk. .kk..':
     'kkk.. kMMk. kHHk. kHHk. kMHk. kMMMk .kkk.')
   })
   return
  }
  pair(sign=>{
   const t=(f+(sign===1?0:4))%8
   const foot=-[3,2,2,2,3,4,4,4][t]
   const x=[3,4,4,4,3,2,2,2][t]
   r(x,-8,3,foot+8,'k')
   r(x+1,-7,1,foot+6,'D')
   bit(x,foot-3,'kSk kDk kkk')
  })
 }
 function foreLegs(){
  if(bun){
   pair(()=>{
    const reach=[0,1,2,2,1,0,0,0][f]
    bit(1,-lift-5-reach,'HHHH kHHk kBHk kHHk .kk.')
   })
   return
  }
  pair(sign=>{
   const t=(f+(sign===1?0:4))%8
   const rise=[0,2,3,1,0,0,0,0][t]
   const swing=t>0&&t<4
   if(mon){
    // The leading shoe crosses the belly outline, the trailing one is in shade.
    const shoe=t===0||t>5?'kSk. kSSk kkkk':'kMk. kBBk kkkk'
    bit(1,-rise-3,shoe)
    return
   }
   const x=swing?1:2
   const end=-rise
   const shoulder=y-3
   r(x,shoulder,3,end-shoulder,'k')
   r(x+1,shoulder,1,end-shoulder-1,'M')
   r(x+2,shoulder,1,2,'M')
   bit(x,end-3,swing?'kMk kSk kkk':'kMk kDk kkk')
  })
 }
 function legs(){
  if(owl){
   pair(()=>bit(1,-lift-3,'kkk. kaak .kkk'));return
  }
  const shoe=mon?'kSk. kBBk kkkk':bun?'kMk. kHHk kkkk':deer?'kSk kDk kkk':'kMk kDk kkk'
  if(side){
   const length=mon?1:4
   for(let j of [-1,1]){
    const yy=-lift-(move&&j*stride>0&&!bun?1:0)
    for(let i of mon?[0]:[-1,1]){
     const x=i*length-2+(mon&&!stride?j:0)+(bun?(lift>=2?j:-i):stride*j*(i||1))
     r(x,yy-7,3,6,'k');r(x+1,yy-7,1,6,j===1?'M':'D');bit(x,yy-3,shoe)
    }
   }
  }else{
   pair(k=>{
    const yy=-lift-(move&&!bun&&stride*k>0?Math.abs(stride):0)
    r(1,yy-7,3,6,'k');r(2,yy-6,1,4,'S');bit(1,yy-3,shoe)
   })
  }
 }
 function body(){
  const bx=side&&!mon&&!owl?-1:0
  round(bx,y-6,side&&!mon&&!owl?7:5,mon||owl?6:5,'k','M')
  if(!back){
   if(side){disk(mon?2:3,y-6,2,3,'B')}
   else {disk(0,y-6,3,3,'B');r(-2,y-7,4,1,'c')}
  }
  if(mon){
   const arm=(x,ay)=>bit(x,ay,'kkk. kHMk kMMk kMSk kBBk .kk.')
   if(approaching)pair(sign=>{
    const t=(f+(sign===1?0:4))%8
    const ahead=t>=5
    if(ahead)bit(3,y-9,'kkk. kHMk kMMk kBBk .kk.')
    else arm(4,y-9+(t===2?1:0))
   })
   else if(!side)pair(k=>arm(3,y-9+k*Math.sign(stride)))
   else arm(-2-stride,y-9)
  }
  if(back){
   if(bun)round(0,y-4,2,2,'D','H')
   if(fox)bit(-3,y-7,'.kkk... kHHMk.. kHMMMk. .kSMMkk ..kMMck ...kcck ....kk.')
   if(deer)bit(-3,y-8,'w....w ..HB.. .HBBH. ..BB..')
  }else if(side&&deer)bit(-6,y-7,'c.c. .c.c')
  if(!owl){
   const a=side&&!mon?2:0
   const scarf=mon?'RrrhhrrrR':fox?'vttTTtttv':bun?'vllLLlllv':'DDSSHHSSD'
   bit(a-4,y-10,'kkkkkkkkk '+scarf+' .kkkkkkk.')
   if(mon)bit(side?-7:-5,y-9,'RrR. RhrR RrR. RR..')
   if(!back)bit(a+(side?1:-1),y-9,'.g. aga .a.')
  }
 }
 function wings(){
  const beat=move?[-2,-4,-5,-2,1,3,3,0][f]:1
  function half(){
   if(move){
    for(let i=0;i<9;i++){
     const v=y-8+Math.round(i*beat/5),h=9-Math.floor(i*.66)
     r(4+i,v,1,h,'k');r(4+i,v+1,1,h-2,i%3===1?'S':'M')
     r(4+i,v+1,1,1,'H')
    }
   }else bit(3,y-9,'kkk. kHMk kMMk kSMk kSMk .kSk ..kk')
  }
  if(side){ctx.save();ctx.scale(-1,1);half();ctx.restore()}else pair(half)
 }
 tail()
 if(approaching)hindLegs()
 else legs()
 body()
 if(approaching)foreLegs()
 if(owl)wings()
 const hx=side?(mon||owl?2:4):0,hy=y-(mon?17:owl?14:16)
 ctx.translate(hx,hy)
 function ears(){
  const half=()=>{
   if(mon){
    round(9,0,4,4,'k','M');round(9,0,3,3,'D','p');r(9,-1,2,1,'P')
   }else if(fox){
    bit(3,-11,'.....kk ....kDk ...kDDk ..kMHBk .kMBBBk kHMBpBk kMMMSSk kMMSkk.')
   }else if(bun){
    const lean=(move&&lift>1?1:0)+(!move&&f===3?1:0)
    bit(2+lean,-14,'.kkk. kHHHk kHpHk kHpHk kHpHk kHpHk kHpHk kHMMk kHMMk .kHMk')
   }else if(deer){
    bit(2,-13,'.kkk... .kak.kk .kuk.ka .kakkak ..kaak. ..kak.. ..kak.. ..kSk.. ..kSk..')
    bit(6,-7,'...kkkk .kkHHMk kHBBpSk kHppSk. kSSkk..')
   }else bit(4,-8,'...kk. ..kHk. .kHMk. kHMMk. kMMMk.')
  }
  if(!side)pair(half)
  else if(!mon){ctx.save();ctx.scale(-1,1);half();ctx.restore();ctx.save();ctx.translate(-4,1);half();ctx.restore()}
 }
 ears()
 const rx=mon?9:owl?9:8
 round(0,0,rx,7,'k','S')
 disk(0,-1,rx-1,5,'M')
 disk(-1,-3,rx-3,2,'H')
 r(-4,-5,4,1,'H');r(-4,-4,2,1,'B')
 if(mon){
  bit(-4,-10,'..kk... ..kHk.k .kkHHMk kHHMMMk kMMMSM. .MMM...')
  if(!side&&!back){
   pair(()=>bit(0,-4,'..SSSS.. .SBBBBS. SBBBcBBS BBBBBBBB BBBBBBBB BBBBBBBB BBBBBBBB BBBBBBBS .BBBBBS. ..BBBS..'))
   disk(0,3,6,3,'B')
  }
  if(side){
   bit(1,-4,'.SSSS.. SBBBBB. BBBccBB BBBBBBB BBBBBBB BBBBBBB BBBBBBB BBBBBBB BBBBBBS .BBBBS.')
   round(6,3,4,3,'k','B');disk(4,2,3,3,'B')
   round(-5,1,4,4,'k','M');round(-5,1,3,3,'D','p');bit(-6,0,'PP .P')
  }
  if(back)bit(-4,1,'S.H...H.S .S..H..S. ..MSSSM..')
 }else if(owl){
  if(!back){
   if(!side)pair(()=>round(4,1,4,5,'D','B'))
   else round(4,1,4,5,'D','B')
   if(!side)bit(-1,-5,'H.H MHM .g.')
  }else bit(-5,-3,'H...H...H .H.H.H.H. ..M...M.. S...S...S')
 }else if(!back){
  if(bun){
   disk(0,1,7,5,'H')
   if(!side)pair(()=>bit(6,0,'MMH MHH .MH'))
  }else if(fox){
   if(side)bit(0,1,'...BBBBkk ..BBccBBk .BBBBBBk. BBBBBBk.. .BBBBk...')
   else pair(()=>bit(0,0,'.......MMkk .....MMBBk. ...BBBBBck. BBBcccBBk.. BBBBBBkk... BBBBBk..... BBBkk......'))
  }else{
   if(!side)pair(()=>bit(2,-4,'.B.B. ..B..'))
   else bit(0,-4,'B.B. .B.B')
   disk(side?5:0,3,3,2,'B')
  }
 }
 if(!back){
  if(!side)pair(()=>{eye(3,owl?-1:0);if(!owl)r(5,3,2,1,'p')})
  else {eye(4,owl?-1:0);if(!owl)r(2,3,2,1,'p')}
  const mx=side?(mon?7:8):0
  if(mon){if(side)bit(6,2,'.D. ... k.k .k.');else bit(-2,2,'.D.D. ..... k...k .kkk.')}
  else if(owl)bit(mx-1,2,'ggg .a.')
  else {bit(mx-1,2,bun?'PPP .P.':'kkk .k.');if(!side)bit(-2,4,'.k.k.')}
 }
 if(mon)leaf(side?-5:-1,-12)
 if(bun)bit(side?-6:3,-7,'.pp. pwwp pgwp .pp.')
 if(owl)bit(-2,-7,'..g.. .gwg. ..a..')
 return canvas
}
return {draw,ids,names}
})()
