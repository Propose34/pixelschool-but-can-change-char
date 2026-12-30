// Pixel School | Merchant Caravan. All shapes are drawn at native resolution.
const Caravan=(()=>{
const dirs=['front','left','right','back']
const K='#291c30',D='#4a2832',B='#854335',C='#bf7140',O='#e99c48',G='#ffcd62',Y='#fff5b6',I='#fffae0',W='#fffdf2',
 P='#4c2754',V='#824384',L='#c373bd',F='#ffaacf',A='#17504a',T='#228064',M='#5fb454',N='#c3df58',R='#de4750',S='#ffaf80',U='#ffdaab',X='#63414c'
function canvas(w,h){const a=document.createElement('canvas');a.width=w;a.height=h;return a}
const q=Math.round
function pen(a){
 const c=a.getContext('2d')
 c.imageSmoothingEnabled=false
 const r=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(q(x),q(y),w,h)}
 const p=(x,y,k)=>r(x,y,1,1,k)
 function line(x,y,u,v,k){
  const n=Math.max(Math.abs(u-x),Math.abs(v-y),1)
  for(let j=0;j<=n;j++)p(x+(u-x)*j/n,y+(v-y)*j/n,k)
 }
 function path(points,k){for(let j=1;j<points.length;j++)line(...points[j-1],...points[j],k)}
 function poly(points,k,b=K){
  const ys=points.map(a=>a[1])
  for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
   const xx=[]
   points.forEach(([x1,y1],j)=>{
    const [x2,y2]=points[(j+1)%points.length]
    if((y1>y)!==(y2>y))xx.push(q(x1+(x2-x1)*(y-y1)/(y2-y1)))
   })
   xx.sort((a,b)=>a-b)
   for(let j=1;j<xx.length;j+=2)r(xx[j-1],y,xx[j]-xx[j-1]+1,1,k)
  }
  path([...points,points[0]],b)
 }
 function oval(x,y,w,h,k){
  for(let j=-h;j<=h;j++){let l=q(w*Math.sqrt(1-j*j/(h+.18)**2));r(x-l,y+j,l*2+1,1,k)}
 }
 function ring(x,y,w,h,k,b=K){oval(x,y,w,h,b);oval(x,y,w-1,h-1,k)}
 function box(x,y,w,h,k,b=K){r(x,y,w,h,b);r(x+1,y+1,w-2,h-2,k)}
 function at(x,y,fn,flip=false){c.save();c.translate(x,y);if(flip)c.scale(-1,1);fn();c.restore()}
 function pair(fn){fn(1);at(1,0,()=>fn(-1),true)}
 function gem(x,y,k=G){oval(x,y,2,2,B);r(x-1,y,3,1,k);r(x,y-1,1,3,k);p(x,y-1,Y)}
 function flower(x,y,k){oval(x,y,2,2,P);r(x-2,y,5,1,k);r(x,y-2,1,5,k);r(x-1,y-1,3,3,k);p(x,y,G);p(x-1,y-1,I)}
 return {c,r,p,line,path,poly,oval,ring,box,at,pair,gem,flower}
}
function merchant(d=0,f=0,action='idle'){
 const a=canvas(48,64),{c,r,p,line,path,poly,oval,ring,box,at,pair,gem,flower}=pen(a)
 const side=d===1||d===2,back=d===3,walk=action==='walk',wave=action==='greet',sit=action==='drive'
 const step=walk?[0,1,2,1,0,-1,-2,-1][f]:0,bob=walk?+(Math.abs(step)===2):sit?0:+(f===2||f===3)
 c.translate(24,57);if(d===1)c.scale(-1,1)
 for(const s of [-1,1]){
  const x=side?(sit?3:s*(step||1))-2:s*3-2,y=-(step*s>0?Math.abs(step):0)
  box(x,y-7,5,7,X);r(x+1,y-4,3,2,B);r(x+1,y-3,2,1,O)
  if(side)r(x+3,y-2,3,2,K)
 }
 c.translate(0,-bob)
 poly([[-6,-15],[5,-15],[8,-5],[5,-4],[-6,-4],[-9,-6]],A)
 line(-7,-6,6,-6,G)
 box(-5,-15,11,11,back?T:B)
 if(!back){
  r(-4,-13,9,4,O);r(-2,-14,5,7,I);r(-1,-13,3,5,G)
  r(-5,-8,11,2,D);r(-1,-8,3,2,G)
  line(-4,-13,3,-7,B)
 }else{box(-4,-13,9,8,B);r(-3,-12,7,3,C);gem(0,-9)}
 const arm=(x,y)=>{box(x,y,4,6,T);r(x+1,y+3,2,1,G);r(x+1,y+4,2,1,U)}
 if(side){
  box(-8,-12,7,8,B);r(-7,-11,5,3,C);p(-5,-8,G)
  if(sit){box(0,-11,10,5,A);r(2,-10,6,2,T);r(7,-10,2,3,U)}
  else arm(-1-step,-11)
 }else{
  if(wave){
   const x=-10-(f%4<2?1:0)
   line(-5,-9,x,-11,A);box(x,-15,5,7,A);r(x+1,-14,3,3,U);r(x+1,-11,3,1,G)
  }else arm(-8,-11+Math.sign(step))
  arm(5,-11-Math.sign(step));if(!back){box(3,-9,6,5,B);r(4,-8,4,2,C);p(6,-7,G)}
 }
 r(-6,-15,13,3,P);r(-5,-13,10,2,V);gem(side?4:0,-12)
 if(sit)c.translate(0,2)
 ring(0,-21,10,8,D)
 pair(()=>{oval(7,-18,3,4,K);oval(7,-19,2,4,B);r(7,-18,2,1,C)})
 if(!back){
  const x=side?4:0
  ring(x,-19,7,6,S,D);oval(x,-19,6,5,U)
  at(x,-19,()=>{
   function eye(){
    if((!walk&&f===6)||wave)path([[2,0],[3,-1],[4,-1],[5,0]],D)
    else{r(3,-2,2,4,K);p(3,-2,W);p(4,1,T)}
    r(4,2,2,1,'#f68b6c')
   }
   if(side)eye();else pair(eye)
   if(side)r(5,3,2,1,D);else if(wave)r(-1,2,3,2,R);else r(-1,3,2,1,B)
  })
  if(side){oval(-3,-20,5,5,B);line(-6,-21,-5,-18,C)}
  poly([[-7,-25],[7,-25],[5,-22],[3,-23],[0,-20],[0,-22],[-4,-20],[-4,-22],[-7,-20]],B,D)
  r(-3,-24,6,1,C)
 }else{
  oval(0,-20,8,5,B);pair(()=>{r(4,-21,1,4,C);r(3,-17,1,2,D)})
 }
 const ear=()=>{poly([[7,-20],[12,-22],[11,-19],[8,-17]],U,D);p(9,-19,S);r(9,-17,1,2,G)}
 if(!side)pair(ear);else at(4,0,ear,true)
 // Folded travelling cap and a feather pin.
 poly([[-11,-24],[-11,-27],[-7,-30],[-4,-30],[-2,-32],[4,-31],[8,-28],[10,-24]],T)
 line(-8,-28,-3,-30,M);r(-8,-27,5,1,M)
 box(-10,-26,21,4,D);r(-9,-25,19,1,O);r(-7,-24,16,1,G)
 poly([[-9,-32],[-12,-36],[-8,-35],[-4,-31],[-5,-27]],I,B)
 line(-10,-34,-6,-29,G);flower(-7,-26,G);p(-7,-26,R)
 if(!back)gem(3,-25,'#51e9c6')
 return a
}
const stride=[0,2,4,3,0,-2,-4,-3]
function horse(b,d,f,move,royal){
 const {r,p,path,poly,line,oval,ring,box,at,pair,gem}=b
 const side=d===1||d===2,back=d===3,cloth=royal?V:T,body='#ffe5ae',shade='#d99a60',mane=royal?'#b3a1cb':C,edge=royal?P:D
 const nod=move?+(f%4===1):+(f===2||f===3)
 function tail(x,y){
  const s=[0,1,2,1,0,-1,-2,-1][f]
  poly([[x,y],[x-6,y+1],[x-10,y+6],[x-11+s,y+14],[x-15+s,y+16],[x-11+s,y+18],[x-6+s,y+16],[x-3,y+8],[x+1,y+5]],edge)
  path([[x-1,y+2],[x-6,y+4],[x-8+s,y+13],[x-11+s,y+15]],mane)
  line(x-4,y+4,x-7+s,y+12,mane)
 }
 function hoof(x,y,far){
  box(x-2,y-5,6,5,far?D:X);r(x-1,y-4,4,1,far?B:G)
 }
 function leg(x,front,far){
  const j=(f+(far?4:0)+(front?0:2))%8
  const end=x+(move?stride[j]:(far?2:-2)*(front?1:-1)),lift=move?[0,0,0,2,4,3,1,0][j]:0
  const mid=x+q((end-x)/2)+(front?1:-1)*(lift?3:1),h=-8-lift
  poly([[x-3,-20],[x+3,-20],[mid+2,h],[end+2,-2-lift],[end-2,-2-lift],[mid-2,h]],far?shade:body)
  line(mid-1,h,end-1,-4-lift,far?B:shade)
  hoof(end,-lift,far)
 }
 function face(){
  const closed=!move&&f===6
  ring(0,0,10,10,shade);oval(1,-1,9,8,body)
  pair(()=>{poly([[3,-7],[7,-14],[8,-10],[7,-6]],body);r(6,-10,1,3,S)})
  if(side){
   ring(7,4,7,6,shade);oval(7,5,6,4,'#f6bd8c')
   oval(5,0,4,4,body);r(11,4,2,1,D);r(9,8,3,1,B)
   if(!closed){box(3,-3,4,5,D);p(4,-2,W)}else r(3,0,4,1,K)
   line(-5,-6,0,5,D);line(0,5,6,8,B);line(7,2,5,8,B);gem(0,5)
  }else{
   ring(0,6,7,5,'#f6bd8c',D)
   pair(()=>{r(5,-2,3,closed?1:4,K);if(!closed)p(6,-2,W);r(3,6,2,1,B);line(9,-2,7,5,D);gem(7,4)})
   r(-5,3,11,1,B);r(-1,8,3,1,D)
  }
  poly([[-9,-4],[-6,-10],[-1,-12],[5,-9],[7,-5],[2,-6],[-1,-3],[0,-6],[-5,-3],[-4,-6]],mane,edge)
  line(-5,-8,0,-10,royal?W:G);gem(0,-6)
 }
 if(side){
  tail(-10,-26);leg(-7,false,true);leg(12,true,true)
  leg(-11,false,false);leg(8,true,false)
  at(0,-nod,()=>{
   ring(0,-20,16,10,shade);oval(-1,-22,14,7,body)
   poly([[3,-24],[7,-33],[14,-37],[19,-31],[16,-18],[12,-14],[8,-14]],body)
   oval(8,-20,6,6,body)
   poly([[3,-27],[4,-34],[10,-39],[17,-39],[12,-30],[7,-25],[7,-29]],mane,edge)
   line(5,-30,9,-36,royal?W:G)
   poly([[-11,-28],[-7,-31],[4,-30],[6,-19],[-2,-15],[-10,-19]],cloth)
   path([[-9,-21],[-2,-17],[5,-20]],G);gem(-2,-22)
   line(-6,-26,2,-26,royal?F:N);p(0,-20,Y);r(-9,-30,13,3,D);r(-8,-30,11,1,O)
   line(9,-26,14,-17,B);gem(11,-21)
   at(15,-33,face)
  })
 }else{
  for(const far of [true,false])pair(s=>{
   const rise=move?Math.max(0,stride[(f+(s>0?0:4)+(far?4:0))%8]):0
   const x=far?9:5,y=(far?-6:0)-rise
   box(x-2,-20,5,20+y,far?shade:body);hoof(x,y,far)
  })
  at(0,-nod,()=>{
   ring(0,-24,12,14,shade);oval(0,-22,10,10,body)
   pair(()=>{box(9,-30,4,13,cloth);gem(10,-21)})
   if(back){
    pair(()=>poly([[2,-34],[7,-42],[8,-32]],body))
    ring(0,-32,9,7,mane);r(-3,-35,6,12,edge)
    ring(0,-19,12,10,body);r(-9,-28,19,3,cloth)
    at(4,-22,()=>tail(0,0))
   }else{
    path([[-10,-20],[0,-15],[10,-20]],B);gem(0,-15)
    at(0,-31,face)
   }
  })
 }
}
function coach(b,d,f,move,royal){
 const {r,p,line,path,poly,oval,ring,box,at,pair,gem,flower}=b
 const side=d===1||d===2,back=d===3,wall=royal?'#fff0c5':'#ac5b34',beam=royal?O:D,trim=royal?G:C,shine=royal?Y:O,cloth=royal?V:I,shade=royal?P:'#e0a477'
 let seed=8611
 const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,Math.floor(n*seed/4294967296))
 function wheel(x,y,w){
  at(x,y,()=>{
   oval(-1,0,w+1,w,K);oval(0,0,w,w,B);oval(0,0,w-1,w-1,royal?G:O)
   oval(0,0,w-2,w-2,D);oval(0,0,w-3,w-3,'#382432')
   for(let yy=1;yy<w;yy++){
    const span=q(Math.sqrt(Math.max(0,(w-3)**2-yy*yy)))
    if(span>0)b.c.clearRect(-span,yy,span*2+1,1)
   }
   for(let i=0;i<8;i++){
    const t=(i+(move?f/8:0))*Math.PI/4
    const u=q(Math.cos(t)*(w-3)),v=q(Math.sin(t)*(w-3))
    line(0,1,u,v+1,B);line(0,0,u,v,trim);line(0,-1,u,v-1,shine)
   }
   ring(0,0,5,5,B);ring(0,0,3,3,G,O);p(-1,-1,I);p(0,0,D)
   path([[-w+2,-q(w*.4)],[-q(w*.5),-w+3],[-3,-w+1]],Y)
  })
 }
 function lamp(x,y){
  box(x-1,y-6,3,7,B)
  ring(x,y+3,5,7,G);box(x-5,y,11,8,O);r(x-3,y+1,7,6,Y)
  r(x-1,y+1,3,6,f<4?W:I)
  poly([[x-6,y],[x-2,y-4],[x+2,y-4],[x+6,y]],B);r(x-4,y-1,9,1,G)
  r(x-3,y+9,7,1,G);p(x,y+11,Y)
 }
 function windowPane(x,y,w,h){
  at(x,y,()=>{
   for(let j=-w;j<=w;j++){
    const top=q(Math.sqrt(w*w-j*j))
    r(j,-top,1,top+h,K)
    if(Math.abs(j)<w)r(j,2-top,1,top+h-3,trim)
    if(Math.abs(j)<w-2)r(j,4-top,1,top+h-6,B)
    if(Math.abs(j)<w-3)r(j,6-top,1,top+h-9,O)
   }
   r(-w+4,1,2*w-7,h-5,G);r(-w+5,3,4,h-8,Y);r(2,2,3,h-6,Y)
   line(-w+5,6,-2,0,I);line(2,4,w-4,0,I)
   pair(()=>{
    poly([[w-1,-2],[w-3,-5],[w-6,-5],[w-4,3],[w-2,6],[w-4,h-3],[w-1,h-3]],royal?L:I,royal?P:B)
    p(w-4,-2,royal?F:Y);r(w-4,5,3,1,G)
   })
   r(-1,5-w,2,h+w-7,D);r(0,5-w,1,h+w-7,C)
   r(-w+2,5,2*w-3,2,D)
   box(-w-1,h-2,w*2+3,4,B);r(-w,h-1,2*w+1,1,G)
   gem(0,2-w)
  })
 }
 function vines(x,y,w,n){
  for(let k=0;k<n;k++){
   const X=x+rand(w),Y=y+rand(6)-2
   oval(X,Y,4,3,A);oval(X-1,Y-1,3,2,'#498339');r(X-3,Y-2,3,2,'#87bb3e')
   if(k%2===0)r(X-2,Y-3,2,1,N)
   if(k%4===0){
    let l=rand(9)+4
    for(let i=0;i<l;i++){p(X,Y+i,A);if(i%3===1)r(X+(i%2?-2:0),Y+i,3,2,i%2?M:'#418742')}
   }
  }
  for(let i=0;i<n/4;i++)flower(x+rand(w),y+rand(6)-4,[F,I,'#d79aff'][i%3])
 }
 function crest(x,y){
  at(x,y,()=>{
   pair(()=>{path([[1,1],[5,-4],[9,-5],[12,-3],[11,0],[9,0],[8,-2]],O)
    path([[1,0],[5,-5],[9,-6],[11,-5]],Y)
    poly([[2,0],[3,-7],[6,-10],[6,-6]],G,B)})
   poly([[-3,-5],[0,-13],[3,-5],[0,1]],G,B)
   ring(0,-4,4,5,G,B);ring(0,-4,2,3,V,P);p(-1,-5,I)
  })
 }
 function clothEdge(x,y,w){
  for(let i=0;i<w-3;i+=7){
   poly([[x+i,y],[x+i+7,y],[x+i+7,y+3],[x+i+4,y+6],[x+i,y+3]],i%2?shade:cloth,beam)
   r(x+i+2,y+4,4,1,G)
  }
 }
 function boards(x,y,w,h){
  box(x,y,w,h,wall)
  if(!royal){
   for(let j=2;j<h-1;j+=6){r(x+1,y+j,w-2,1,B);r(x+1,y+j+1,w-2,1,C)}
   for(let j=0;j<w;j++)r(x+1+rand(w-4),y+1+rand(h-2),2,1,rand(2)?B:C)
  }
  for(const i of [x,x+w-5]){
   box(i,y,5,h,beam);r(i+1,y+2,1,h-4,trim);gem(i+2,y+h-5)
  }
  box(x-1,y+h-4,w+2,5,trim);r(x,y+h-3,w,1,shine)
 }
 if(side){
  // Shaded axle and step behind the two near wheels.
  box(-39,-20,88,10,D);r(-35,-17,80,2,B)
  box(-4,-16,22,13,D)
  for(let i=0;i<2;i++){box(-4-i,-15+i*6,23,5,C);r(-3-i,-14+i*6,21,1,G)}
  at(0,move&&f%4===2?-1:0,()=>{
   boards(-40,-63,63,46);boards(20,-61,15,42)
   box(20,-57,14,26,D);box(20,-38,27,15,wall)
   box(21,-42,25,7,V);r(22,-41,23,2,L);r(22,-37,23,1,P)
   poly([[21,-60],[30,-61],[28,-54],[24,-47],[26,-41],[20,-41]],I,B)
   r(21,-49,5,2,G)
   for(let j=0;j<4;j++){
    r(24+j*5,-35,1,11,royal?G:B)
    r(25+j*5,-34,1,9,royal?Y:C)
   }
   box(24,-34,13,8,royal?V:B);r(25,-33,11,2,trim);gem(30,-30)
   box(-41,-24,92,8,beam);r(-40,-23,90,2,shine);r(-38,-18,86,1,trim)
   windowPane(-24,-49,10,16);windowPane(1,-49,11,16)
   box(-12,-54,4,30,beam);r(-11,-52,1,26,trim)
   r(-37,-30,56,2,beam);r(-36,-30,54,1,shine)
   gem(-10,-27);gem(14,-27);r(-6,-28,15,1,trim);r(-6,-27,15,1,beam);gem(3,-27)
   poly([[-45,-59],[-43,-68],[-37,-75],[-29,-78],[17,-78],[27,-74],[32,-69],[37,-60],[32,-58],[-41,-58]],shade)
   poly([[-43,-62],[-38,-71],[-30,-76],[11,-76],[17,-70],[20,-62]],cloth,trim)
   for(let x=-34;x<=7;x+=13){line(x,-74,x-4,-63,shade);line(x+1,-74,x-3,-63,royal?L:Y)}
   path([[7,-77],[17,-73],[23,-65],[24,-58]],B)
   path([[8,-76],[16,-72],[22,-65],[23,-58]],G)
   r(-42,-61,65,2,trim);r(-42,-60,65,1,Y)
   for(let j=-34;j<8;j+=13){r(j,-72,6,1,royal?L:Y);r(j-3,-65,8,1,royal?P:shade)}
   if(royal){
    clothEdge(-41,-61,63);crest(-11,-77);pairPins()
    for(let j=-34;j<13;j+=11)gem(j,-27)
   }else{
    vines(-40,-72,25,15);vines(-33,-78,51,20);vines(9,-68,19,13)
    vines(-39,-59,10,5);vines(14,-57,4,4)
    vines(-34,-32,17,6);vines(10,-32,9,5);vines(-34,-62,14,5);vines(-7,-75,19,10)
   }
   function pairPins(){gem(-39,-61);gem(16,-61)}
   path([[-38,-61],[-47,-65],[-51,-63],[-51,-57]],K)
   path([[-38,-60],[-47,-64],[-50,-62],[-50,-57]],G)
   lamp(-50,-53)
  })
  wheel(-24,-16,16);wheel(33,-13,13)
 }else{
  pair(()=>{box(22,-30,8,31,D);r(24,-29,3,28,trim);r(25,-25,1,23,G);for(let j=-25;j<0;j+=9){r(23,j,6,2,B);r(23,j,6,1,shine)}})
  at(0,move&&f%4===2?-1:0,()=>{
   boards(-23,-60,47,44)
   if(back){
    windowPane(0,-45,13,14)
    box(-14,-26,29,10,B);r(-13,-25,27,3,trim);gem(0,-21)
    pair(()=>box(7,-18,4,13,B));for(let i=0;i<2;i++){box(-11,-15+i*6,23,5,C);r(-10,-14+i*6,21,1,G)}
   }else{
    box(-18,-56,37,28,D);r(-15,-52,31,22,B);windowPane(0,-47,10,13)
    box(-20,-31,41,7,V);r(-19,-30,39,2,L);box(-19,-18,39,4,beam);r(-17,-17,35,1,trim)
   }
   pair(()=>{
    if(!back){
     poly([[3,-59],[19,-60],[19,-29],[13,-29],[15,-40],[9,-46]],I,B)
     line(10,-50,17,-43,O);r(14,-42,6,2,G)
    }
    box(19,-62,5,41,beam);r(20,-60,1,38,trim);gem(21,-30)
    line(22,-53,31,-55,B);line(22,-54,31,-56,G);lamp(31,-49)
   })
   poly([[-27,-53],[-26,-70],[-19,-78],[-10,-82],[10,-82],[19,-78],[26,-70],[27,-53]],shade)
   poly([[-25,-59],[-22,-72],[-15,-78],[-9,-80],[9,-80],[16,-78],[22,-72],[25,-59],[11,-64],[-10,-64]],cloth,trim)
   pair(()=>{
    line(9,-79,12,-66,shade);line(10,-79,13,-66,royal?L:Y)
    path([[0,-67],[12,-65],[21,-60],[26,-53]],beam)
    path([[0,-66],[12,-64],[21,-59],[26,-52]],G)
   })
   for(let j=0;j<3;j++){
    r(-9,-77+j*4,16,1,royal?L:Y)
    r(5,-76+j*4,4,1,royal?P:shade)
   }
   if(!royal){pair(()=>{poly([[1,-57],[4,-61],[10,-61],[7,-57]],A,B);line(3,-58,8,-60,N)});gem(0,-57)}
   if(royal){crest(0,-80);clothEdge(-24,-61,49)}
   else{vines(-19,-79,39,18);vines(-24,-65,10,7);vines(15,-65,10,8)}
  })
 }
}
const parts=['wagon','driver','horse','tack']
function draw(d=2,f=0,move=true,royal=false,part='all',driver=true){
 const a=canvas(192,144),b=pen(a),{c,at,r,p,line,path,box,gem,pair}=b
 const side=d===1||d===2,back=d===3
 const has=k=>part==='all'||part===k
 if(d===1){c.translate(192,0);c.scale(-1,1)}
 const cx=side?58:96,cy=side?136:back?136:101
 const horseY=back?63:136
 if(back&&has('horse'))at(96,horseY,()=>{
  pair(()=>{line(10,-24,16,10,D);line(11,-24,17,10,O);gem(12,-16)})
  horse(b,d,f,move,royal)
 })
 if(has('wagon'))at(cx,cy,()=>coach(b,d,f,move,royal))
 if(driver&&has('driver')&&!back){
  const dy=cy-(side?31:20)-(move&&f%4===2?1:0)
  c.drawImage(merchant(side?2:0,f,'drive'),cx+(side?42:0)-24,dy-57)
 }
 if(driver&&side&&has('driver')){
  const y=cy-36-(move&&f%4===2?1:0)
  b.poly([[cx+38,y],[cx+45,y],[cx+48,y+2],[cx+48,y+9],[cx+43,y+9],[cx+43,y+4],[cx+38,y+3]],X)
  b.box(cx+43,y+6,8,5,D);r(cx+44,y+7,6,1,C)
 }
 if(!back&&has('horse'))at(side?151:96,horseY,()=>horse(b,d,f,move,royal))
 if(has('tack')){
  if(side){
   path([[106,110],[130,114],[152,113]],K)
   path([[106,109],[130,113],[152,112]],C)
   path([[106,108],[130,112],[151,111]],B)
   const start=driver?108:105,y=driver?96:102
   path([[start,y],[126,102],[147,106],[166,107]],D)
   path([[start,y+1],[126,103],[147,107],[166,108]],O)
   gem(151,112)
  }else if(!back)at(96,101,()=>pair(()=>{
   path([[15,-17],[16,-4],[12,15]],D)
   path([[16,-17],[17,-4],[13,15]],C)
   path([[17,-17],[18,-4],[14,15]],D)
   if(driver)path([[5,-28],[8,-16],[10,-10],[10,2]],B)
   gem(13,13)
  }))
 }
 return a
}
function sheet(kind,royal=false,part='all'){
 const npc=['idle','walk','greet','drive'].includes(kind),w=npc?48:192,h=npc?64:144
 const a=canvas(w*8,h*4),ctx=a.getContext('2d')
 for(let d=0;d<4;d++)for(let f=0;f<8;f++){
  ctx.drawImage(npc?merchant(d,f,kind):draw(d,f,kind==='travel',royal,part,kind==='travel'),w*f,h*d)
 }
 return a
}
return {draw,merchant,sheet,dirs,parts,canvas,pen}
})()
