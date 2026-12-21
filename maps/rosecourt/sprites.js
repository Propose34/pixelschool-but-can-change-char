'use strict'
const $=id=>document.getElementById(id)

function surface(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
let c,mirror=false
function r(x,y,w,h,col){c.fillStyle='#'+col;c.fillRect(Math.round(mirror?1-x-w:x),Math.round(y),w,h)}
function line(x,y,X,Y,col){let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,1,1,col)}
function poly(col,...a){let yy=a.filter((_,i)=>i%2);for(let y=Math.min(...yy);y<=Math.max(...yy);y++){
 let hits=[];for(let i=0;i<a.length;i+=2){let j=(i+2)%a.length,x=a[i],v=a[i+1],X=a[j],V=a[j+1];if((v<=y&&V>y)||(V<=y&&v>y))hits.push(x+(X-x)*(y-v)/(V-v))}
 hits.sort((a,b)=>a-b);for(let j=0;j<hits.length;j+=2){let l=Math.round(hits[j]);r(l,y,Math.round(hits[j+1])-l+1,1,col)}
}for(let j=0;j<a.length;j+=2)line(a[j],a[j+1],a[(j+2)%a.length],a[(j+3)%a.length],col)}
function oval(x,y,w,h,col){for(let i=-h;i<=h;i++){let z=Math.floor(w*Math.sqrt(1-i*i/(h+.25)**2));r(x-z,y+i,z*2+1,1,col)}}
function gem(x,y,n,a,b){poly(a,x,y-n,x+n,y,x,y+n,x-n,y);line(x-n+1,y,x,y-n+1,b);r(x-1,y-1,2,2,'fff6cb')}
const I='291b37',W='fff6db',G='efac56',Y='ffda80',P='4f345b',D='362343',L='795074'

const elfArt=(()=>{
let c,mirror=false
function r(x,y,w,h,col){c.fillStyle='#'+col;c.fillRect(Math.round(mirror?1-x-w:x),Math.round(y),w,h)}
function line(x,y,X,Y,col){let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,1,1,col)}
function poly(col,...a){let yy=a.filter((_,i)=>i%2);for(let y=Math.min(...yy);y<=Math.max(...yy);y++){
 let hits=[];for(let i=0;i<a.length;i+=2){let j=(i+2)%a.length,x=a[i],v=a[i+1],X=a[j],V=a[j+1];if((v<=y&&V>y)||(V<=y&&v>y))hits.push(x+(X-x)*(y-v)/(V-v))}
 hits.sort((a,b)=>a-b);for(let j=0;j<hits.length;j+=2){let l=Math.round(hits[j]);r(l,y,Math.round(hits[j+1])-l+1,1,col)}
}for(let j=0;j<a.length;j+=2)line(a[j],a[j+1],a[(j+2)%a.length],a[(j+3)%a.length],col)}
function oval(x,y,w,h,col){for(let i=-h;i<=h;i++){let z=Math.floor(w*Math.sqrt(1-i*i/(h+.25)**2));r(x-z,y+i,z*2+1,1,col)}}
const K='1d1921',H='302d31',M='403b3b',L='575253',V='71686a',R='671e33',B='a22d43',F='d55660',T='866e5d',U='bcae97',C='e4dcc8',W='fff7e5',G='c28843',Y='ffdb81'
const skin=['ffe4d0 bd8051','ffceae d58475','eba275 b46a52','bc7156 874044','884d42 552935']
const tones=['455e6c 8a97c6 dbe2ff ffffff','211c2b 42354d 655168 937789','572738 b6566c f7979a ffd6a9','714435 cd824c ffcd72 fff0ba','244557 32898b 77d3bb c4fdea','352947 6e4fa2 b18ddd fdd8ff']
const uniforms=['975b24 daa727 ffffff c4c4c4','6b3423 e5ad48 3b4b81 252841','632539 d98349 c44559 8b2d48','764332 e99f43 359883 1a585d','523462 f2b954 8567bb 503578','214961 51a9ba fff8df c3dce1']
// Small model: 24 x 26 design on the same 48 x 64 export cell. Feet at y=59.
function chibi(ctx,o,frame=-1,blink=false){
 c=ctx;c.save();c.translate(24,34)
 const side=o.dir===1||o.dir===2,back=o.dir===3,n=o.hair,j=o.suit,e=o.face
 if(o.dir===1)c.scale(-1,1)
 const [s,p]=o.skin===0?['fff4ea','fac597']:skin[o.skin].split(' ')
 const [x,m,h,l]=o.tint===0?['514955','756e7b','c5c1ce','f2eafa']:tones[o.tint].split(' ')
 const teacher=j>=6
 const [b,g,w,v]=j===6?['4d273b','ffc45b','812f50','532540']:j===7?['16384c','f6c66c','246068','193947']:j===0?['8f6b53','bea570','fffaf1','dbd8d7']:uniforms[j].split(' ')
 const ink='51414b',gold='b49b66'
 const col={x,m,h,l,s,p,b,g,w,v,d:ink,k:'83604e',u:'664b40',q:'aba5af',i:'68a496',a:'a44f5a',r:'d97770',z:'d9e3ee',t:'f7cb8d'}
 function paint(X,Y,rows,k=1){rows.forEach((row,y)=>{for(let i=0;i<row.length;i++){let t=col[row[i]];if(t)r(X+i*k,Y+y,1,1,t)}})}
 function pair(y,rows){paint(0,y,rows);paint(-1,y,rows,-1)}
 const walk=frame>=0,f=walk?frame%8:0,step=walk?[-2,-1,0,1,2,1,0,-1][f]:0
 const bounce=walk?[0,0,-1,0,0,0,-1,0][f]:0
 const wind=walk?Math.sign(step):0
 for(let k of [-1,1]){
 const i=(f+(k<0?4:0))%8,z=walk?[0,1,2,1,0,0,0,0][i]:0
 let u=side?(walk?step*k:k):k*2
 if(o.sit)continue;paint(u-2,22-z,['.ddd.','.kud.','dkud.','.uud.'])
 }
 c.translate(0,bounce+(o.bob||0))
 // Hair in back
 if(n===0||n===4){
 for(let k of [-1,1]){
 if(side&&k===1)continue
 c.save();if(k<0)c.scale(-1,1)
 paint(5,0,[
 '..xxx..','.mhhhx.','xhlhhm.','xhlhhm.','xmhhlhm','xmhhlhm','xmhhlhm','xmhhmhm','xmhhmhm'])
 if(n===0)paint(6+wind,7,[
 '.xmhmm','.xmhhm','.xmhhm','.xmhhm','.xmhhm','.xmhhm','.xmhhm','.xmhhm','mmhhhm','mhhhhm','mhhhhh','.mhhhh','.mhhhm','..mhhm','...mh.','...m..'])
 else{stack(8,5,4,5,x,m,h);r(7,2,2,1,l);r(6,8,5,1,g)}
 c.restore()
 }
 }
 function stack(X,Y,a,b,...colors){for(let t of colors)oval(X,Y,a--,b--,t)}
 if(n===2||n===5){let len=n===2?8:14;r(-9,7,side?12:18,len,x);r(-8,7,side?10:16,len-1,h);r(-8,9,2,len-2,m);if(!side)r(6,9,2,len-2,m)}
 // Each row is one pixel high. Front and back use mirrored half patterns.
 Object.assign(col,{W:'fff7de',N:'323049',R:'bd354f',B:'425584',G:'ffcf63',A:'9f6242',T:'517872',Y:'eaa378',C:'93efef'})
 const outfits=[
  {front:['ppgd','RgWgd','bwwwd','wwvwd','bgggb','wwwvwd','wwvwwd','ggggggd'],back:['ppgd','ggggd','wwwwd','wvwwd','bgggb','wwwvwd','wwvwwd','ggggggd'],side:['.dppd..','dgWWgd.','dvwwwd.','dvwwwd.','dbggbd.','dvwwwvd','dwwwvwd','dggggggd'],arm:['dgd','dwwd','dwwd','dggd','sp']},
  {front:['ppWd','RWgwd','Rgwvd','gwwvd','gwwvd','bbggd','vvdv','Nvdv'],back:['ppWd','vvvvd','wwwwd','wwwwd','wvwwd','bbbbd','vvdv','Nvdv'],side:['.dppd.','dvWWwd','dvwwwd','dvwwwd','dvwwgd','dbbbbd','dvvvvd','dNNvvd'],arm:['dvd','dwd','dwd','dgd','dsp']},
  {front:['ppWd','RWWwd','Grrwd','Rwwvd','ggggd','wwvwwd','wwvwwwd','WgWWgWWd'],back:['ppWd','WWWWd','wwwwd','wwwwd','Rrrrd','wRrwwd','wwRwwwd','WgWWgWWd'],side:['.dppd..','dWWWWd.','dwwwRd.','dvwwwd.','dRgggd.','dvwwwvd','dwwvwwwd','dWWgWWWd'],arm:['dWWd','dWwWd','drrd','sp','pp']},
  {front:['ppgd','ggggd','gwTwbd','wwbwd','wbwwd','bgggb','TbdT','NbdN'],back:['ppgd','ggggd','bbbbd','AAAgd','AbbAd','AAAAd','bbdb','NbdN'],side:['.dppd..','dggggd.','dbwwwd.','AAwwwd.','Abwwbd.','dbgggd.','dTTTbd.','dNNbbd.'],arm:['dgd','dwd','dgd','sp','pp']},
  {front:['ppvd','Cggwd','gwwvwd','gvwvwd','gwvwvd','gvwwvwd','gvwwvwd','gggggggd'],back:['ppvd','ggwwd','wwwwwd','Gwwwvd','GGwwvd','Gwwwvwd','vwwwwvd','gggggggd'],side:['.dppd..','dggggd.','dvwwgd.','dvwwgd.','dvwwgd.','dvvwwgd','dvvwwgd','dggggggd'],arm:['dvd','dvwd','dvwwd','dvwwwd','dggggd','sp']},
  {front:['ppbd','WBBbd','Rwbwd','Rwwwd','bbbbd','BvBBd','BvBBbd','WbWWbd'],back:['ppbd','bbbbd','WWWWd','bbbbd','wwwvd','BvBBd','BvBBbd','WbWWbd'],side:['.dppd..','dbbbbd.','dWwwRd.','dwwwwd.','dbbbbd.','dBBBbd.','dBbBBbd','dWWbbWd'],arm:['dWwd','dWWd','dBBd','sp','pp']}
 ]
 const cut=teacher?
 {front:['ppgd','Wggwd','Gwgwwd','gwwvwd','gwwgvd','gvwwvwd','gwvwvwd','gwwwvvwd','gggggggd'],back:['ppgd','ggggd','gwwgwv','wwgvvd','Gwwvwd','GGwvwwd','Gwwvvwd','wwvwwwvd','gggggggd'],side:['.dppd..','dggggd.','dgwwWd.','dvwwgd.','dvwwgd.','dvvwwgd','dvvwwgd','dvvwwgd','dgggggd'],arm:['dggd','dvwd','dvwwd','dvwwd','dgggd','sp']}
 :outfits[j]
 const shape=o.shape||0
 const short=[1,6,7,8,9,10,11,12].includes(n)
 function braid(u,y,k){
  for(let z=0;z<5;z++)paint(u+k*(z>>1)+wind,y+z*2,z%2?['xmhhx','xhhmx']:['xhhmx','xmhhx'])
  paint(u+k*2+wind,y+10,['.aaa.','.rgr.','.hmh.','..m..'])
 }
 if(n===13||n===17){
  let u=side?-10:-3
  if(back||side){stack(u+2,4,4,4,x,m,h);paint(u-1,4,['.xhlhhx','xlhhhhm','xhhhhmx']);paint(u,6,['.aaaa','rgggr'])}
  if(n===13&&!back)paint(-4,-3,['..xxxx..','.xlhhhx.','xlhhhhxx','xhhhhhmm','xmmmmmxx'])
  if(side)paint(-13+wind,7,['.xhlhx','xlhhhx','xhhhmx','xhhhmx','xhhhmx','xhhmx.','xhhmx.','xhmx..','xmx...','.x....'])
 }
 if(n===14)for(let k of side?[-1]:[-1,1])braid(k===1?6:-10,10,k)
 if(n===15)for(let k of side?[-1]:[-1,1])for(let z of [0,1,2,3])stack(k*(7+z%2),8+z*3,4,4,x,m,h)
 if(n===16){r(-9,6,side?11:18,13,x);r(-8,6,side?10:16,12,h);r(-8,16,side?9:16,2,m)}
 if(n===17&&!side)paint(-4,-2,['..xxxx..','.xhlhhx.','xhhhhhhx','xmmmmmmx'])
 function arm(k){
  c.save()
  if(!side&&k<0)c.scale(-1,1)
  const swing=side?-k*step:0,dy=walk&&!side?Math.sign(step)*k:0
  const start=side?-2:3
  cut.arm.forEach((row,i)=>paint(start+Math.round(swing*i/(cut.arm.length-1)),17+i+dy,[row]))
  c.restore()
 }
 if(side)arm(-1)
 if(side)paint(-3,16,cut.side)
 else pair(16,back?cut.back:cut.front)
 if(j===3&&!back)paint(side?1:2,20,['dbbbd','dAGAd','dbbbd'])
 if(!side)arm(-1)
 if(!o.gesture)arm(1)
 if(teacher){
  if(!back){
   if(!side)paint(-2,17,['gWWg','gCCg','.gg.'])
   if(!side||o.dir===1)paint(side?-2:-9,18,['dggggd','dWbbbd','dWbGbd','dWbbbd','dWgggd','dppddd'])
  }
  if(back)paint(-2,18,['.gg.','gCCg','.gg.'])
 }
 c.translate(0,walk?0:o.bob||0)
 if(n===3){stack(0,1,4,4,x,m,h);r(-5,1,10,1,'567c68');gem(0,1,1,g,'90ffb9')}
 pair(0,[
 'xxx.....','hhhxx...','hhhhhm..','hhhhhhlm','hhhhhhlm','hhhhhlhm','hhhhhlhm','llllllmx','mmmllhmx','ssshmhmx','ssssmhmx','ssssmhmx','ssssmhmx','ssssmhmx','sssmmxmx','xxxxxmmx'])
 // Hairline and crown, in the same coordinates for all directions.
 if(short||n>=13){
  pair(0,['xxxx','hhhhxx','hhhhhhx','hhhhhhmx','hhhhhhhm','hhhhhhhm','hhhhhhhm','hhhhhhmm','mmmmmmmx'])
  if(short){
   const peaks={
    1:['.......xx.....','....xxxhhx.xx.','...xlhhhhhhx..','.xxlhhhhhhhhmx','xhhhhhhhhhhmx.'],
    6:['..............','..............','....xxxxxx....','..xhhhhhhhxx..','.xhhhhhhhhhhx.'],
    7:['..............','......xxx.....','...xxxhhhxx...','.xxlhhhhhhhxx.','xlhhhhhhhhhhxx'],
    8:['..............','...xxx...xx...','.xxhhmxxxhhxx.','xlhhhhmmhlhhmx','xhhhhhmmhhhhmx'],
    9:['..............','..xx..xxx.xx..','.xlhxxhlhxhhx.','xhhhlhhhhhhhmx','xhmhhhmmhhmhmx'],
    10:['..............','..............','.....xxxxx....','...xxhhhhhxx..','..xhhllllhhmx.'],
    11:['......xxx.....','..xx.xhhx.xx..','.xhhxhlhhxhhx.','xhhhlhhhhhhhmx','xhhhmhhhhhmhhx'],
    12:['..............','....xxxxxxx...','..xxlhhhhhhx..','.xlhhhhhhhhhx.','xhhhhhhhhhhhmx']
   }
   paint(-7,-3,peaks[n])
   if(n===9||n===11)for(let k of [-1,1]){stack(6*k,4,3,3,x,m,h);stack(7*k,7,3,3,x,m,h)}
   if(n===6)paint(-6,3,['..ll...ll...','.lhhllhhlhh.','hhhhhhhhhhhh'])
   if(n===10||n===6)pair(5,['hhhhhhmx','lllllmmx','hhhhmmmx','mmmmmmxx'])
   else paint(-6,4,['.llhhl...ll.','lhhhl...lhhh'])
  }
 }
 if(!side&&(n===0||n===4)){pair(3,['hhhhhlmhlh','hhhhllmhlh','hhhhhlmhlm','hhhlhhmhlm','llllllmhlm','mmmhlhmhmx'])}
 if(back){
 const end=short?13:n===16?19:n===5?21:n===2?17:15
 r(-7,7,14,end-7,m);r(-6,7,12,end-8,h);r(-5,7,10,1,l)
 for(let i=-5;i<=5;i+=3)r(i,10,1,end-11,'69606e77')
 if(short){r(-6,12,12,2,x);r(-4,13,8,1,m);if(n===10)r(-8,6,16,2,'435580')}
 if(n===13||n===17){stack(0,5,4,4,x,m,h);paint(-3,6,['aaGGaa','rraarr']);if(n===13)paint(-3+wind,8,['xlhhhmx','xlhhhmx','xhhhmxx','xhhhmx.','xhhhmx.','xhhhmx.','xhhhmx.','.xhhmx.','.xhmx..','.xmx...'])}
 }else{
 if(short||n>=13){
  // Expose the brow line instead of painting a solid band across the eyes.
  r(-5,8,10,6,s);r(-4,14,8,1,s)
  const bangs={
   1:['hhmhhhhhhhhh','hmmhhhmmhhhm','mmhhmmshhmmx','mshmsssmsssm','ssmsssssssss'],
   6:['hhhhhhhhhhhh','mhmmhhmmhhmm','mmssmmssmmss','msssssssssss'],
   7:['hhhhhhhhhhhm','hhhhhhhhhmhm','hhhhhhmmssmm','hhhhmmsssssm','mhmmssssssss','mmssssssssss'],
   8:['hhhhhmmhhhhh','hhhhmssmhhhh','hhhmssssmhhh','hhmssssssmhh','hmssssssssmh'],
   9:['hhmhhhmhhmhh','mmhhmmmhmmhh','smhmmshhmshm','ssmmssmmsssm'],
   10:['hhhhhllllhhh','hhhhhmmmmhhh','mmmmmssssmmm','mssssssssssm'],
   11:['hmhhhhhmhhhh','hhmhhhmhhmhh','mmhhmmshhhmm','smhmssshmmss','ssmssssmssss'],
   12:['hhhhhhhhhhhh','llllllllllll','hhhhhhhhhhhh','hmmhmmhmmhmh','mssmssmssmsm'],
   13:['hhhmhhhhhhhh','mmhhmhhhhhhm','smhhmmhhhmmm','ssmhmssmmssm'],
   14:['hhhhhmmhhhhh','llhhmssmhhll','hhhmssssmhhh','mhmmssssmmhm'],
   15:['hhmhhhmhhmhh','mhhlhmhhhmhh','hmhhmmshhmhm','msmmsssmmsmm'],
   16:['hhhhhhhhhhhh','hhhhhhhhhhhh','llllllllllll','mmmmmmmmmmmm'],
   17:['hhhhhhhhhhhh','hhhmhhhhhmhh','hhmshhhmmshh','hmssmmmsssmh']
  }
  paint(-6,6,bangs[n])
  if(n===10){r(-8,5,16,2,'435580');r(-8,5,16,1,'749acc');r(3,5,2,2,col.W)}
  if(n===12||n===16)paint(4,5,['.gg.','gWWg','.gg.'])
  if(n===17)paint(-8,4,['aa..aa','arGgra','aa..aa'])
 }
 if(n===2||n===4)pair(7,['lllhhm','hhhmmm','hmhmhm'])
 if(side){c.translate(2,0);r(-10,7,9,8,m);r(-9,7,7,7,h);r(-4,9,2,6,m);r(-7,10,3,2,p);r(-6,12,1,2,'b55a61')}
 else pair(9,['.......mpp','.......mst','.......md','.......ma','.......ma'])
 if(shape===1){
  r(-5,13,10,2,s);r(-4,15,8,1,ink)
  r(-5,15,1,1,x);r(4,15,1,1,x)
 }else if(shape===2){r(-4,13,8,2,s);r(-2,15,4,1,p)}
 for(let k of side?[1]:[-1,1]){
  const a=k===1?2:-4
  const wink=e===1&&(side||k<0)
  if(shape===1&&!teacher&&e!==2&&!wink)r(a-(k<0?1:0),10,3,1,x)
  if(e===3)paint(a-1,11,['.dd.','d..d','....','rr..'])
  else if(wink)paint(a-1,11,['.dd.','d..d'])
  else if((blink&&e!==1)||e===5)paint(a-1,12,['ddd.','..r.'])
  else if(e===4)paint(a,10,['dd','WW','dd','WW'])
  else{
   if(shape===1)paint(a,11,['dd','xi'])
   else if(shape===2)paint(a,11,['dd','db','bb'])
   else paint(a,11,['dd','dz','ii'])
   if(e===2)line(a-1, k===1?10:9,a+1,k===1?9:10,ink)
  }
 }
 const mouth=side?2:-1
 if(e===3)paint(mouth,13,['aa','rr'])
 else if(e===4)paint(mouth,13,['dd','ad'])
 else if(e===1){r(mouth,14,2,1,'a64259');if(!side)r(mouth+2,13,1,1,'a64259');if(!side&&shape!==1)r(-5,13,2,1,'ed918c')}
 else if(e===2)r(mouth,14,2,1,ink)
 else r(mouth,14,2,1,shape===1?ink:p)
 if(e===4)paint(5,7,['.C','CC','CC'])
 if(e===5)paint(4,5,['GGG','..G','.G.','GGG'])
 if(teacher){
  for(let u of side?[1]:[-5,1])paint(u,10,['.bbb.','b...b','g...b','.ggg.'])
  r(side?-2: -1,11,side?4:2,1,b)
 }
 }
 if(o.sit){
 if(side){paint(-3,21,['gggggggg','wwwwwwvg','ddddppdd','....kkud','....kuuud','....ddddd'])}
 else if(back){pair(21,['wwwvg','vvvvb','ggggb','ddddd']);paint(-2,17,['gggg','gwwg','gggg'])}
 else for(let u of [-5,1])paint(u,21,['.gg.','gwwg','dppd','dkkd','kuud','dddd'])
 }
 if(o.gesture){
 let wave=o.gesture===8?o.wave:0
 paint(4,16,['.ddd','dggw','dwww','.ddd'])
 if(o.gesture===10)paint(7,14,['.ds..','.dsdd','dsssp','dsssp','.ddd.'])
 else {paint(7,14,['.dd.','dppd','dwwd']);paint(7+wave,11,['.d.d.','dsdsd','dsssd','.dppd','..dd.'])}
 }
 c.restore()
}
function hero(ctx,o,frame=-1,blink=false){
 c=ctx;c.save();c.translate(24,5)
 const side=o.dir===1||o.dir===2,back=o.dir===3,walk=frame>=0,f=walk?frame%8:0,n=o.hair,j=o.suit,e=o.face
 if(o.dir===1)c.scale(-1,1)
 const [d,m,h,l]=tones[o.tint].split(' '),[b,g,w,v]=uniforms[j].split(' '),[s,p]=skin[o.skin].split(' ')
 const x='100d15',u='965b29',a='b87b4e',t='535055',r1='990323',red='f50737'
 const pal={x,d,m,h,l,b,g,w,v,s,p,u,a,t,r:r1,R:red,W:'ffffff',i:'008e87',k:'043b3e',q:'a5a2a3',y:'ffe599',z:'39353d'}
 const both=fn=>{fn(-1);fn(1)}
 function stamp(X,Y,rows,flip=1){
 rows.forEach((row,y)=>{for(let i=0;i<row.length;i++){
 const col=pal[row[i]];if(col)r(X+i*flip,Y+y,1,1,col)
 }})
 }
 function pair(Y,rows){both(k=>stamp(0,Y,rows,k))}
 function stack(X,Y,w,h,...colors){for(let col of colors)oval(X,Y,w--,h--,col)}
 const lift=walk?[0,0,-1,0,0,0,-1,0][f]:0
 const wind=walk?[0,1,1,1,0,-1,-1,-1][f]:o.bob||0
 const swing=walk?[5,3,0,-3,-5,-3,0,3][f]:0
 function leg(k){
 const j=walk?(f+(k===1?0:4))%8:0
 const stride=walk?[-5,-3,0,3,5,3,0,-3][j]:0
 let X=side?(walk?stride:k):k*5,Y=54-(walk?[0,1,3,2,0,0,0,0][j]:0)
 if(!side&&walk)Y-=Math.max(0,-Math.round(stride*.5))
 let root=side?0:k*5
 poly(x,root-3,40,root+3,40,X+3,Y-7,X+2,Y-4,X-2,Y-4,X-3,Y-7)
 poly(t,root-2,41,root+2,41,X+2,Y-6,X-2,Y-6)
 line(root-2,42,X-2,Y-7,'39353d')
 stamp(X-3,Y-8,side?['xuuuaux','xaaaaux','xuuuuux','.xauux.','.xauux.','.xaauux','xaaaaaux','xaaaauux','xxxxxxxx']:['xuaaaux','xaaaaux','xuuuuux','.xaaax.','.xuuux.','xuaaaux','xaaaaux','xaaaaux','xxxxxxx'])
 if(side&&k<0)r(X-2,Y-8,5,8,'251c2f55')
 }
 leg(-1);leg(1)
 c.translate(0,lift)
 function pony(k){
 c.save();c.scale(k,1)
 if(n===0){
 stamp(4,0,['...xxxx','..xhhhhx','.xhmhhhhx','xxmmmhhhx','dmmmmhhhx','.dmmmmhhhx','..dmmdhhhx','...dmmdhhx','....dmdhhx','....dmdhhx','....dmddhx','....dmdmmx'])
 }else{stack(10,10,5,5,x,d,m,h);r(9,6,3,1,l)}
 if(!side&&!back){c.restore();return}
 c.translate(wind*k,0)
 stamp(6,16,['....dmmx','...dmhhx','..dmmhhxx','..dmhhhhx','..dmhhhhx','.dmmhhhhx','.dmhhhmdx','dmhhhhmdx','dmhhhhmdx','dmhhhmdd.','dmhhhmx..','.dhhhmd..','.dmhhd...','..dmd....','...d.....'])
 c.restore()
 }
 if(n===0||n===4){pony(-1);if(!side)pony(1)}
 if(n===5||n===2){
 let end=n===5?30:20
 let v=side?-3:0
 poly(x,v-10,10,v+9,10,v+11,end-2,v+5,end-1,v,end,v-6,end-1,v-11,end-1)
 poly(m,v-9,11,v+8,11,v+10,end-3,v,end-1,v-10,end-2)
 for(let i=-8;i<=7;i+=4)r(v+i,15,2,end-17,h)
 }
 // Sleeves attach to the shoulders, the arm on the far side is drawn first.
 function arm(k){
 const E=side?0:8*k,X=side?k*swing:10*k,Y=37+(side?-Math.floor(Math.abs(swing)*.5):Math.round(-k*swing*.3))
 poly(x,E-2,26,E+2,26,X+2,Y-2,X+2,Y,X-2,Y,X-2,Y-3)
 poly(v,E-1,27,E+1,27,X+1,Y-2,X-1,Y-2)
 line(E,27,X,Y-3,w)
 stamp(X-2,Y-3,['xgggx','xbwbx','xpssx','xsssx','.xxx.'])
 }
 if(side)arm(-1);else both(arm)
 // A shared neck, then the neckline, then the trims on top of the garment.
 const neck=side?1:0
 r(neck-2,17,5,8,x);r(neck-1,18,3,6,p);r(neck,20,2,3,s);r(neck-2,22,5,1,b)
 if(!side){
 pair(23,['gggbx','wwwgvx','wwwvvwx','bwwwwwvx','bwwwwwwx','bwwwwwwx','bwwwwwvx','bwwwwwvx','bwwwwwvx','bwwwwwvx','bwwwwwvx','bgggggbx','bxbbbbbxx','qwwwwwvvx','wwwwwwvvx','wwwwwvwvx','vwwwvvwvx','gbbbbbggx','xxxxxxxxx'])
 if(back){
 r(-3,22,7,1,b);r(-3,23,7,1,g)
 poly(b,-5,25,5,25,5,33,0,35,-5,33)
 poly(w,-4,26,4,26,4,32,0,34,-4,32)
 gem(0,30,2,g,'ffffff')
 }else{
 if(j===0){stamp(-3,23,['bgggggb','bWWRWWb','bgggggb','bbbWbbb','gbbWbbg','gbxxxbg','gbWWWbg','gbWWWbg','gbxxxbg','gbWWWbg','gbxxxbg','gbWWWbg','bbxqxbb','bxxqxxb'])}
 if(j===1||j===3){poly('ffffff',-5,24,5,24,0,31);poly(r1,-1,24,1,24,0,26,1,30,0,31,-1,30,0,26);gem(5,29,1,g,'ffffff')}
 if(j===2||j===5){poly('ffffff',-5,24,5,24,0,31);both(k=>{poly(r1,k,26,4*k,24,4*k,28);line(k,27,k*3,30,red)});gem(0,26,1,g,'ffffff')}
 if(j===4){both(k=>line(k*5,26,k*2,33,g));gem(0,27,3,g,'72efdc')}
 if(j===3){line(-5,25,6,35,u);rect(2,33,6,6,x,u,a)}
 }
 }else{
 poly(x,-4,26,-2,23,3,23,5,27,4,34,5,42,3,43,-5,43,-5,41,-4,32)
 poly(w,-3,26,-2,24,2,24,4,27,3,34,4,41,3,42,-4,42,-3,32)
 r(-4,35,9,2,b);r(-4,35,9,1,g);r(-4,41,9,1,g);line(3,25,3,33,b);r(-2,23,5,1,g)
 arm(1)
 }
 if(!side&&!back&&(n===0||n===4||n===5)){
 both(k=>{
 c.save();c.scale(k,1);c.translate(wind*k,0)
 stamp(6,17,[
 '....dmmx',
 '...dmhhx',
 '..dmmhhxx',
 '..dmhhhhx',
 '.dmhhhhhx',
 '.dmhhhmdx',
 'dmhhhmmdx',
 'dhhhhmmdx',
 'dhhhhmdd.',
 'dhhhmd...',
 'dhhhmd...',
 '.dhhmd...',
 '..dmd....',
 '...d.....'
 ])
 c.restore()
 })
 }

 c.translate(0,walk?0:o.bob||0)
 if(n===3){stack(0,2,4,3,x,m,h)}
 if(n===1){poly(x,-11,6,-6,0,-5,2,2,-2,1,1,7,0,10,6);poly(h,-10,6,-6,2,-5,4,0,0,-1,3,6,1,9,6)}
 // Main crown and ears
 pair(0,[
 'xxxx',
 'hhhhx',
 'hhhhhx',
 'hhhmhhx',
 'hhhhmhdx',
 'mhllhhhdx',
 'dhhmlhhmdx',
 'ddhhmlhhmdx',
 'hhdhhmlhmdx',
 'hhhdhmhhmdx',
 'hhhhmhhhmdx',
 'hhhhhhhmmdx',
 'hhhhhhhmmdx',
 'hhhhhhhmmdx',
 'hhhhhhhmmdx',
 'hhhhhhhmmdx',
 'hhhhhhhmddx'
 ])
 if(n===3){stack(-1,0,5,3,x,m,h);r(-7,2,13,1,'289f7b');gem(-1,2,1,'118375','7df4ca')}
 function ear(k){
 stamp(k*9,11,['..xxxxxx','.xsssssx','xssuapx.','dspaux..','dmpsx...','dduxx...','.xrx....','rRRrx...','.rrx....','..r.....'],k)
 }
 if(side)ear(-1);else both(ear)
 if(back){
 let length=19
 for(let y=6;y<length;y++){let w=9-(y>length-3?2:0);r(-w,y,w*2+1,1,m);r(1-w,y,w*2-1,1,h)}
 for(let i=-7;i<8;i+=4)line(i,10,i+1,length-2,m)
 r(-6,length,13,1,d);if(n===5)both(k=>{r(6*k-2,16,5,11,d);r(6*k-1,16,3,10,h);r(6*k,17,1,9,m)});r(-5,6,3,1,l);r(2,7,3,1,l)
 c.restore();return
 }
 c.save()
 if(side)c.translate(2,0)
 pair(6,[
 'sdlhmhhmd',
 'ssdhlmhmd',
 'sssdhmhhd',
 'ssssdhhhd',
 'ssmmmmdhhm',
 'ssssssphhm',
 'ssssssshhm',
 'ssssssshhm',
 'ssssssshhm',
 'ssssssshmm',
 'sssssssmhd',
 'ssssssdmd',
 'ssssspx',
 'sssssx',
 'uuxxx'
 ])
 if(n===1||n===2||n===4){
 for(let i=-6;i<=6;i+=3){
 let z=n===1?8+((i+6)%2):10
 r(i-1,6,3,z-5,d);r(i-1,6,2,z-6,h);r(i,6,1,2,l)
 }
 }
 for(let k of side?[1]:[-1,1]){
 let x0=side?4:3
 if(e===5&&k<0){stack(-4,14,3,3,x,t);line(-7,10,5,14,x);continue}
 if(e===2){line(k,12,5*k,10,x);r(2*k,12,1,1,x)}
 if(e===3||blink||e===1){
 r(x0*k-1,14,3,1,x);r((x0+2)*k,13,1,1,x)
 if(e===3)r(k*x0-1,16,3,1,p)
 }else if(e===4){stack(k*4,14,2,3,x,'ffffff');r(k*4,13,1,3,x)}
 else stamp(k*(x0-1),12,['.xxx.','xxWxx','kxkWx','ikiW.','ii.W.'],k)
 }
 r(side?6:0,18,1,1,u)
 if(e===3||e===4)r(side?5:-1,18,3,1,r1)
 if(e===1)r(side?7:1,17,1,1,u)
 if(side){
 poly(d,-12,6,-5,3,1,5,3,8,-1,13,-4,19,-11,17)
 poly(m,-11,6,-5,3,0,5,2,8,-2,12,-5,17,-10,16)
 poly(h,-10,6,-5,3,1,8,-6,14,-9,13);line(-7,7,-4,5,l)
 stamp(-11,11,['xxxxxx.','xsssssxx','.xpaussx','..xuapsx','...xppx.','....xux.','....xRx.','...xrRrx','....xrx.'])
 }
 if(e===4)gem(8,7,2,'2270c5','9beaff')
 c.restore();c.restore()
}
function surface(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
function rect(x,y,w,h,...colors){for(let k of colors){r(x++,y++,w,h,k);w-=2;h-=2}}
function sparkle(x,y,n,color){r(x-n,y,n*2+1,1,color);r(x,y-n,1,n*2+1,color);r(x-1,y-1,3,3,color)}
const presets=[
 ['นักเรียน',0,0,0,0],['เบลเซอร์',6,1,1,1],['ออกสำรวจ',7,3,3,1],
 ['ชมรม',10,5,5,2],['ครูเวท',8,1,6,1],['ครูวิชา',3,0,7,0]
]
function usePreset(o,i){
 const [,hair,tint,suit,shape]=presets[i]
 Object.assign(o,{hair,tint,suit,shape,face:0,mini:true})
}
const base=()=>({mini:true,shape:0,skin:0,hair:0,tint:0,face:0,suit:0,dir:0,bob:0})

return {skin,tones,base,presets,usePreset,draw(o,frame=-1,blink=false){
 let a=surface(48,64);(o.mini?chibi:hero)(a.getContext('2d'),o,frame,blink);return a
}}
})()
const base=elfArt.base,skins=elfArt.skin.map(s=>s.split(' ')),hairs=elfArt.tones.map(s=>s.split(' '))
let look=base(),seats=[],seat=null,pending=null
const styleNames={shape:['ละมุน','คิ้วเข้ม','ตากลม'],suit:['เดรสทอง','เบลเซอร์','เดรสโบ','นักสำรวจ','คลุมเวท','กะลาสี','ครูเวท','ครูวิชา'],face:['ปกติ','ขยิบตา','โกรธ','หัวเราะ','ตกใจ','ง่วง']}
const hairList=['แกละคู่','สั้นปัด','บ๊อบ','มวยหยก','มวยคู่','ยาวแสก','ครอป','ปัดข้าง','แสกกลาง','หยิกสั้น','คาดผม','เซอร์','เห็ด','หางม้า','เปียคู่','ลอนฟู','ฮิเมะ','มวยโบ']
