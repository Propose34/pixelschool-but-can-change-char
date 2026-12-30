// Chibi rig adapted from the local Pixel School 48 × 64 sprite.
// Public API: Realms.draw(theme, look, direction, frame, moving, blink).
const Realms=(()=>{
const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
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

// Elf clothes use the same 48 x 64 rig as the original. Rows start under
// the chin at y=16. Only the clothes, sleeves, footwear and blossom dye vary.
// Half rows read from the centre out. Side rows are drawn facing right.
const outfits=[
 {name:'เอลฟ์ป่า',id:'forest',note:'ชุดเดิม · ใบไม้อ่อนและพวงดอกไม้'},
 {name:'นักเรียนใบแก้ว',id:'laurel',note:'ชุดนักเรียน · ปกใบคู่ เข็มกลัดอำพัน และกระโปรงจีบ',
  palette:'1e2932 15534d 388963 ace476 fff4ce c39a69 f7a63c fff2ab',
  front:['ppVb','VLLVb','gVMWb','GWWHb','VVVVb','VMVMb','VMVMVb','gVgVggb'],
  back:['MMVVb','VMHLb','WHMWb','WWWWb','ggggb','VMVMb','VMVMVb','gVgVggb'],
  side:['.bppVb','bMLLVHb','bVWWHb','bWWWWb','bggggb','bVMVMb','bVMVMVb','bgVgVggb'],
  arm:['VMHb','WWHb','WHb','Vgb','spb'],boot:['bHb','bWb','bWb','bgb','.bb']},
 {name:'นักเรียนโอ๊ก',id:'acorn',note:'ชุดนักเรียน · เสื้อกั๊กเปลือกไม้ กางเกงขาสั้น และกระเป๋าเมล็ดโอ๊ก',
  palette:'302535 754734 b37a44 8bc960 fff4cf deb079 e78635 ffea89',
  front:['ppMb','WLVWb','LMMVb','WVMVb','WVMVb','ggggb','bTTTb','bVTTb'],
  back:['VMMMb','MLLLb','VMVMb','VMMVb','VMVMb','ggggb','bTTTb','bVTTb'],
  side:['.bppMb','bMLLWb','bVMMVb','bVMWVb','bVVWVb','bggggb','bTTTTb','bVTTTb'],
  arm:['WHb','WWb','WHb','Mgb','spb'],boot:['bTb','bWb','bWb','bMb','.bb'],
  detail(view){
   if(view==='side')return [-4,19,['bM.','bMV','bHHb','bMgb','bVVb','.bb']]
   return view==='front'?[-6,17,['.........V','........V','......VV','....VV','.bbbV','bMMMb','bVgVb','.bbb']]:[-4,17,['V','..V','...V','....VV','......VV','.......bMMb','.......bVgb','.......bVVb']]
  }},
 {name:'ชมรมเห็ดแดง',id:'morel',note:'ชุดสำรวจ · ผ้าคลุมเห็ดลายจุด ผ้าพันคอ และรองเท้าหนัง',
  palette:'372336 9f3440 e45543 fe9163 fff1c2 99583d ea4e42 fff5c7',
  front:['ppVb','gLMMb','gMWMLb','VMLMMHb','WHWVWb','WHWWWb','ggggb','bTTTb'],
  back:['VMMb','LMMWb','MMWMMb','WLMMLMb','MVVVMb','gWWWgb','HHHHb','bTTTb'],
  side:['.bppVb','bLLMMb','bMWMMMgb','bVMMWMMb','bWHWWWb','bWWWgb','bHHHHb','bTTTHb'],
  arm:['LMVb','MWMVb','VVVb','WHb','spb'],boot:['bTb','bgb','bWb','bHb','.bb']},
 {name:'ระบำกลีบบัว',id:'lotus',note:'ชุดงานเทศกาล · กระโปรงกลีบซ้อน แขนดอกตูม และสายคาดใบไม้',
  palette:'432441 ad4769 f47f95 ffb5af fff3ce d99067 f55a93 ffe3b2',
  front:['ppVb','gWLLb','WMLMb','MLWMb','gvvvb','WLLMMb','LMWLMMLb','VbMVbVb'],
  back:['pvVb','vLvMb','gLLMb','LMLMb','vvvvb','LLMLMb','LMWLMMLb','VbMVbVb'],
  side:['.bppVb','bLLLMb','bMWLLb','bMLLMb','bvvvgb','bMLWLMb','bMLLMLMb','bVMbVMVb'],
  arm:['WLb','LMMb','Vgb','spb','pb'],boot:['bVb','bpb','bWb','bMb','.bb']},
 {name:'ผู้ดูแลหิ่งห้อย',id:'firefly',note:'ชุดเวรยามค่ำ · เสื้อคลุมแยกชาย ปักลายหิ่งห้อยและหยดน้ำค้าง',
  palette:'262443 37396b 63539a a188df d2ffdf 69557b 8cf3d2 e9fff3',
  front:['ppVb','WCMLb','CVMMb','gVMMb','gVVVb','HVMMVb','HVMLMb','HbVMCVb','b.bVLVb','....Vb'],
  back:['MMVb','VVMLb','CMVMMb','WCVVMb','CVVVb','VMMMVb','MVVVMb','VVCVMVb','bVMLLVb','....Vb'],
  side:['.bppVb','bLMMCg','bMMVCb','bMMVVb','bVVVgb','bMMMVb','bMCVMVb','bMVVMVb','bLMbHVb','bVb..bb'],
  arm:['MLVb','MVb','VVb','CCb','spb'],boot:['bVb','bVb','bWb','bCb','.bb']}
]


// Space shares the same 48 x 64 anchor, moving cycle and face layers.
// Half-rows describe the torso from its centre. Boots and cuffs move with the rig.
const spaceOutfits=[
 {id:'pilot',name:'นักบินอวกาศ',note:'ชุดเดิม · ชุดแรงดันสีขาว'},
 {id:'cadet',name:'นักเรียนดาวเหนือ',note:'ชุดนักเรียน · แจ็กเก็ตกรมท่าและหูฟังปีกดาว',
  colors:'202340 304a84 527cce f7fbff fbb24e ffe891',
  front:['ppVb','gWVMb','gVWMb','WVVMb','gVVVb','GGVVb','bVVMb','bVVVb'],
  back:['ppVb','WWWWb','VMWMb','GVMVb','VVVVb','ggggb','bVVMb','bVVVb'],
  side:['.bppVb','bWWWVb','bMVMWb','bMVVVb','bMVVgb','bggggb','bVMVVb','bVVVVb'],
  arm:['gggb','VMb','VWb','ggb','spb'],boot:['.bVVb.','.bVMb.','bVggMb','bbbbbb']},
 {id:'orbit',name:'นักเรียนวงแหวน',note:'ชุดนักเรียน · ปกดาวเสาร์ กระโปรงจีบ และหูฟังวงโคจร',
  colors:'362857 664caa a984f4 fff6fe fb86bc ffdc87',
  front:['ppVb','gVMWb','ggWVb','WWWMb','VVVVb','MVMVMb','VMVMVMb','WWWWWWb'],
  back:['ppVb','MMVMb','VMVWb','WVWVb','VVVVb','MVMVMb','VMVMVMb','WWWWWWb'],
  side:['.bppVb','bVMWgb','bWMWWb','bWMWMb','bVVVVb','bMVMVb','bVMVMVb','bWWWWWWb'],
  arm:['WMVb','WWb','Wgb','VVb','spb'],boot:['.bVVb.','.bWWb.','.bVMb.','bbbbbb']},
 {id:'rover',name:'ช่างสำรวจดวงจันทร์',note:'ชมรมวิศวกรรม · ชุดเอี๊ยมสีส้ม',
  colors:'302638 a34131 f58332 fff1ca 587395 ffd45b',shell:true,
  front:['VVVb','WgMMb','WMgMb','gggMb','CCgMb','bbbbb','bMVMb','bMVMb'],
  back:['VVVb','WgMMb','WMgMb','gggMb','CCgMb','bbbbb','bMVMb','bMVMb'],
  side:['.bVVVb','bMggMb','bMMgWb','bMMggb','bMMMMb','bbbbbb','bMMVMb','bMMVMb'],
  arm:['MMVb','GMVb','WMMb','gggb','bggb'],boot:['.bMMb.','.bggb.','bggggb','bbbbbb']},
 {id:'sprout',name:'นักพฤกษ์อวกาศ',note:'ห้องทดลอง · เสื้อกาวน์สีมิ้นต์และเป้เพาะต้นกล้า',
  colors:'12344c 176974 41d6b0 f4fff1 9be656 e5ff81',shell:true,
  front:['VVVb','gMMWb','VVWWb','MVWWb','MVWMb','VVWWb','bVWWMb','bVWWMb','...VVb'],
  back:['VVVb','gMMWb','VVWWb','MVWWb','MVWMb','VVWWb','bVWWMb','bVWWMb','...VVb'],
  side:['.bVVVb','bMMMVb','bWWWMb','bWMWWb','bWWWMb','bWVWWb','bWWWWMb','bWWWWMb','bVVVVVb'],
  arm:['WMVb','WMMb','WWMb','MVVb','bMgb'],boot:['.bVVb.','.bMMb.','bMVVMb','bbbbbb']},
 {id:'comet',name:'กู้ภัยดาวหาง',note:'หน่วยกู้ภัย · เกราะแดงและไอพ่นคู่',
  colors:'271d3b 982544 ee4252 fff5dc f99b3c ffdf7b',shell:true,
  front:['VVVb','GMMWb','gWMMb','MgWMb','MVVMb','ggbbb','bMVVb','bMMVb'],
  back:['VVVb','GMMWb','gWMMb','MgWMb','MVVMb','ggbbb','bMVVb','bMMVb'],
  side:['.bVVVb','bMWMGb','bMMWWb','bMWMMb','bMVVVb','bbgggb','bVVMMb','bVVMMb'],
  arm:['WMMb','MMVb','VWVb','VMVb','bggb'],boot:['.bVVb.','.bMMb.','bMWWMb','bbbbbb']}
]


// The face is mirrored between columns -1 and 0. Each number is a
// half-width in pixels, top to bottom, starting at y = -3.
const shellRows=[
 [4, 6, 8, 9,10,10,11,11,11,11,11,11,11,11,11,11,10, 9, 8, 7, 6,4],
 [0, 4, 6, 8, 9, 9,10,10,10,10,10,10,10,10,10,10, 9, 8, 7, 6, 4,0],
 [0, 0, 4, 6, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 7, 6, 4, 0,0],
 [0, 0, 0, 4, 6, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 7, 6, 4, 0, 0,0]
]
function helmetRim(palette,glass){
 for(let row=0;row<shellRows[0].length;row++){
  const y=row-3
  for(let layer=0;layer<3;layer++){
   const w=shellRows[layer][row], inner=shellRows[layer+1][row]
   if(w>inner){
    r(-w,y,w-inner,1,palette[layer])
    r(inner,y,w-inner,1,palette[layer])
   }
  }
  const inset=shellRows[3][row]
  if(inset)r(-inset,y,2*inset,1,glass)
 }
}
function visorLining(color){
 shellRows[3].forEach((w,i)=>{if(w)r(-w,i-3,2*w,1,color)})
}


// Magic costumes share the original head, hair, shoulder and foot anchors.
// Rows for front/back are half-patterns, painted from the centre outwards.
const magicOutfits=[
 {id:'luna',name:'นักเวทจันทร์เสี้ยว',note:'ชุดนักเวท · หมวกห้อยดาวและเสื้อคลุมม่วงขลิบทอง',
  colors:'321e48 513082 8550c6 b88af0 fff1d6 e99540 70eff7',
  front:['ppVb','GWWMb','CHWMb','gMHVb','gVMVb','GgVVb','gVHMVb','gVMMgVb','.VggVb'],
  back:['VVVb','gggMb','GHHMVb','WGHMVb','GMHMVb','MMHMVb','VMHMVb','GVMMgVb','.VggVb'],
  side:['.bpMVb','bMMggb','bHMVgb','bHMVgb','bHMVgb','bMVggb','bMMVMgb','bgVVMgb','.bggVb'],
  arm:['gMMb','VMHb','VMHb','gggb','spb'],boot:['.bVb.','.bVb.','.bgb.','.bkb.','bgkub','.bbb.']},
 {id:'ruby',name:'นักเรียนทับทิม',note:'ชุดนักเรียน · เบเรต์ขนนก เสื้อกั๊ก และกางเกงขาสั้น',
  colors:'361d33 78233c bd3851 f26a63 fff1d3 e79842 9cdcfb',
  front:['ppVb','MWWVb','VMWWb','MWVgb','MWVVb','ggggb','bNNNb','bVNNb'],
  back:['VVVb','WMMVb','VVWgb','VMVVb','VMVVb','ggggb','bNNNb','bVNNb'],
  side:['.bpVVb','bVMWWb','bVMWWb','bVMWVb','bVMWVb','bggggb','bNNNNb','bNNVNb'],
  arm:['gWb','WWb','WWb','Vgb','spb'],boot:['.bNb.','.bWb.','.bWb.','.bub.','bkkub','.bbb.']},
 {id:'sapphire',name:'นักเรียนไพลิน',note:'ชุดนักเรียน · ปกกะลาสี โบฟ้า และกระโปรงจีบ',
  colors:'172044 23417b 426cc5 83c8fa fffaf1 d59042 6ae4ed',
  front:['ppVb','WWMMb','CMMWb','gWWWb','WWHWb','VVVVb','MVMVMb','VMVMVMb','WWWWWWb'],
  back:['MMMb','WMMMb','MWMMb','MMWWb','WWWWb','VVVVb','MVMVMb','VMVMVMb','WWWWWWb'],
  side:['.bpMVb','bMMWWb','bMMWCb','bWWWWb','bWHWWb','bVVVVb','bVMVMVb','bMVMVMVb','bWWWWWWb'],
  arm:['MWHb','WWb','WHb','VMb','spb'],boot:['.bVb.','.bWb.','.bWb.','.bWb.','bVMVb','.bbb.']},
 {id:'elixir',name:'นักปรุงยา',note:'ชมรมปรุงยา · แว่นทองแดง ผ้ากันเปื้อน และขวดยา',
  colors:'1f2533 145058 258383 65ceba ffe1aa b86938 76f5dd',
  front:['ppVb','MMgVb','gMWMb','WWWMb','ggkkb','WWWMb','kkWWMb','WWWMMb','gggVVb'],
  back:['VVVb','MMVgb','MMgMb','MgMMb','MMgMb','ggggb','VMVMb','HMVMVb','VVVVVb'],
  side:['.bpMVb','bMMVgb','bMMgWb','bHMVWb','bggggb','bMMMWb','bVMVMWb','bVMMMWb','bVVVggb'],
  arm:['gMMb','MHb','WHb','Vgb','spb'],boot:['.bVb.','.bVb.','.bub.','.bgb.','bkukb','.bbb.']},
 {id:'lyre',name:'นักดนตรีมนตรา',note:'ชมรมดนตรี · มงกุฎปีกหงส์และกระโปรงระบาย',
  colors:'532743 993d67 df6182 ffadad fff4eb e5904b ffd65a',
  front:['ppVb','gWMVb','GWWMb','WHMWb','WMMMb','ggggb','HWWMMb','WMHMWMb','VMWWMMb'],
  back:['VVVb','HWWMb','WMMMb','MMHMVb','MHMMb','ggggb','HWWMMb','WMHMWMb','VMWWMMb'],
  side:['.bpMVb','bHMWWb','bMWHgb','bMHWWb','bVMMMb','bggggb','bWMHMHb','bMMHWMHb','bVMWWMVb'],
  arm:['WHMb','HMWb','Vgb','WWb','spb'],boot:['.bVb.','.bVb.','.bWb.','.bWb.','bMgMb','.bbb.']},
 {id:'clock',name:'ผู้รักษาเวลา',note:'หอนาฬิกา · หมวกทรงสูง เสื้อหางยาว และสายนาฬิกา',
  colors:'211a2d 36283e 624056 a86765 fff4d7 c47b36 7ae0db',
  front:['ppVb','gWMMb','CMWVb','WgMVb','WgMVb','gVggb','bNVVMb','bNVVMb','..bVMgb','...bMVb','....Vb'],
  back:['VMVb','gggMb','MMVVb','MVMVb','VMVVb','ggggb','VMMVVb','MVHMVb','VMHVMb','bVMMgb','.bggVb'],
  side:['.bpMVb','bMVWgb','bHMVWb','bHMVWb','bMMVgb','bggggb','bMMVNb','bMMVNb','bMVbNb','gVb.b','Vb'],
  arm:['gVMb','VMb','VMb','ggb','WWb'],boot:['.bNb.','.bNb.','.bub.','.bgb.','bVkkb','.bbb.']}
]


const originals=[null,
 {front:['bbbd','ggggd','wvvwd','bCCbd','bbvwd','ggbbd','vwdvd','bwdvd'],back:['bbbd','wwwvd','bvvvd','bCCbd','bvvbd','bggbd','vwdvd','bwdvd'],side:['.dbbbd','dggggd','dvwwwd','dbvvwd','dvwwwd','dbggbd','dvvvvd','dbbbbd'],arm:['dbbd','dwwd','dvwd','dggd','dbbd']},
 {front:['ppvd','GLLwd','gwvwd','wvwvd','ggggd','wwvwvd','LwLwvwd','dvddvd'],back:['ppgd','gwwvd','gwvwd','vwvwd','ggggd','wLwwvd','LwLwvwd','dvddvd'],side:['.dppd..','dLLgwd.','dvwwwd.','dvwwwd.','dggggd.','dwwvwwd','dLwLwLd','ddvddvd'],arm:['dLd','dwd','dgd','dsd','dpd']}
]
const sets=[magicOutfits,spaceOutfits,outfits]
const labels=[
 {top:['เสื้อคลุมจันทร์','กั๊กทับทิม','เสื้อกะลาสี','เสื้อนักปรุงยา','เสื้อนักดนตรี','เสื้อช่างนาฬิกา'],
  bottom:['ชายคลุมจันทร์','ขาสั้นทับทิม','กระโปรงไพลิน','ผ้ากันเปื้อน','กระโปรงระบาย','ชายเสื้อหางยาว','ขายาวราตรี','ขาพองอำพัน'],
  hat:['หมวกจันทร์เสี้ยว','เบเรต์ขนนก','หมวกโบไพลิน','หมวกแว่นทองแดง','มงกุฎปีกหงส์','หมวกนาฬิกา']},
 {top:['เสื้อแรงดัน','แจ็กเก็ตดาวเหนือ','เสื้อวงแหวน','เอี๊ยมช่างสำรวจ','กาวน์เพาะกล้า','เกราะไอพ่น'],
  bottom:['กางเกงแรงดัน','กางเกงกรมท่า','กระโปรงวงแหวน','กางเกงช่าง','ชายกาวน์มิ้นต์','กางเกงกู้ภัย','ขายาววงโคจร','คาร์โก้ดาวอังคาร'],
  hat:['หมวกใส','หูฟังปีกดาว','หูฟังวงโคจร','หมวกไฟฉาย','หมวกต้นกล้า','หมวกดาวหาง']},
 {top:['เสื้อใบอ่อน','ปกใบแก้ว','กั๊กโอ๊ก','ผ้าคลุมเห็ด','แขนกลีบบัว','เสื้อหิ่งห้อย'],
  bottom:['กระโปรงใบอ่อน','กระโปรงใบแก้ว','ขาสั้นโอ๊ก','ชายคลุมเห็ด','กระโปรงกลีบบัว','ชายคลุมหิ่งห้อย','ขายาวเฟิร์น','ขาพองเกาลัด'],
  hat:['พวงดอกไม้','มงกุฎใบแก้ว','หมวกโอ๊ก','หมวกเห็ดแดง','รัดเกล้าบัว','กิ่งหิ่งห้อย']}
]
// The six set IDs remain 0..5. Standalone patterns have their own IDs, starting at 6.
// Pixel key: b outline, V shadow, M base, H light, W fabric, g accent, C contrast.
// Front and back run from midline to cuff. Side is a full right-facing profile.
const rows = pattern => pattern.split(' ')
function fabric(code) {
 const [b,V,M,H,W,g,C]=rows(code)
 return {b,V,M,H,W,g,C}
}
function blouse(name, dye, front, back, side, arm, trim=null) {
 return {name, dye:fabric(dye),front:rows(front),back:rows(back),side:rows(side),arm:rows(arm),trim}
}
const separates = [
 [
  // Magic • heraldry, potion glass, clouds and ink.
  blouse('คลุมดาวตก','27183f 492377 794eda b183ff ffe6ff ffd258 73efee',
   'ppVb gVMMb WCgHb gVMVb VgMMb','MMVb HHMMb gHHVb WgVMb gVMVb','bVppVb bMHggb bMVMWb bVMVgb bVMVVb','HHMVb MMgMVb VVMMVb ggggb spb','stardust'),
  blouse('เสื้อเมฆฟู','253456 4161a9 81c3ec b3edff fff9eb ff9b70 a7465a',
   'ppMb WgWWb gCgWb WWWHb MMHMb','MHHb WHWWb HWWMb MMHHb VMMVb','bMppMb bHWWWb bWMHgb bHWWHb bVMMVb','WWWb WHWHb HWMb VMb spb'),
  blouse('กั๊กนักจารึก','322135 593144 98494e e47753 ffe7b8 e9ac46 74c5bf',
   'ppVb CWVVb gMWVb gMMgb gMMVb','VVVb VggVb VMVMb gMVgb VMMVb','bVppVb bMVWWb bVMMgb bMggMb bVMMgb','WHb WWb MWb Vgb spb','scroll'),
  blouse('เสื้อเกล็ดมังกร','1c2443 153d51 147970 56d9ae d9ffef f69947 e84059',
   'CCVb gMMgb HVMHb VMHVb gVMVb','CCVb VgMMb MHVHb HMHVb VMHVb','bVCCVb bHMgMb bVHVMb bHMVHb bMVVgb','gHHgb MHMVb VMVb gVb spb','scale'),
  blouse('แขนระฆัง','392146 832f70 d34c90 fc91c5 fff2e9 f8c653 8059d2',
   'ppVb WWMMb gWHMb WMMVb gggVb','MMVb MHHMb WMMWb ggMMb VggVb','bMppVb bHMWWb bMMHgb bMHWWb bVgggb','MMb HHMb MWHMb WgWWgb spb'),
  blouse('เสื้อคอไขว้','221f42 3a3857 58577d 8b91be fffde4 80f6e1 e85054',
   'ppVb VWWMb WHVMb MVMMb CCggb','VVVb WWWMb MMHHb MVMMb gCCgb','bVppMb bMMWWb bMHWMb bVMMWb bVCggb','VMMb MVb HMb ggb spb','sash')
 ],[
  // Space • crew uniform, life support and track club.
  blouse('บอมเบอร์นีออน','1b2045 353473 6047bf 9a84ee f0faff 30f7d3 ff6099',
   'VVgb gVWVb VMMgb WHMMb VVVVb','ggVb HHMMb WggMb gVVMb VVVVb','bVggVb bHMVgb bMMVgb bWMMWb bVVVVb','HHMVb MMMVb Wggb MVb spb','badge'),
  blouse('เสื้อช่างโซลาร์','302841 614139 d88122 ffc544 fff6cf 4d4264 52f2ff',
   'ppgb HHgMb WgHHb gHHMb MMgMb','VVgb gHHgb HggHb gMMgb MMgMb','bVppgb bMHggb bHHMWb bMMggb bVHHMb','HHgb MMgb gCgb VVb bVb','tool'),
  blouse('เกราะน้ำแข็ง','192b4a 285480 429acc 9beeff f7feff 4ffbf1 6459eb',
   'VVgb WWWHb gHMMb CHWVb gVVMb','ggVb MWWHb VggVb MVVMb VVggb','bVVggb bHWWWb bMHHMb bVMWgb bVVCCb','WWHHb HMMVb VMb ggb bVb','shield'),
  blouse('เสื้อทีมวงโคจร','251930 752049 d82953 ff6e51 fff5d7 ffd155 363363',
   'ppVb gWMMb MMWWb WWMMb CCCVb','VCVb gMMMb WMWMb WWWMb CCCVb','bCppVb bMMMWb bWWMMb bMMWWb bVCCCb','WHMb WMb ggb spb pb'),
  blouse('แจ็กเก็ตนักวิจัย','203041 136375 39b7b3 7af4ce f2fff1 b3fd6a d93869',
   'ppVb MWWMb gMVWb gWWHb MMWVb','MMVb HHMMb WWHWb MWWMb VMMVb','bMppVb bHHWWb bMWVMb bWWWgb bMWMMb','HMWb WWb WWb VMb spb','med'),
  blouse('เสื้อสื่อสาร','271d3f 38295e 544688 9284d2 fbedf7 fc7e99 52dfff',
   'ggVb gVVgb VCCVb MCMMb VVHVb','VVVb gVggb CMCCb CVVMb VHHVb','bVVggb bVMVgb bCCCVb bMVMMb bVHVVb','gVMb VHMVb CCVb Vgb bVb','radio')
 ],[
  // Forest • woodland plants and insects.
  blouse('กลีบทานตะวัน','46262a 834427 e58327 ffc839 fff8ad a1d941 477449',
   'ppVb WWHHb VgWHb gCVMb CMCCb','CCVb HHWWb MWWHb gMVgb CCCVb','bVppCb bHWWHb bMWgHb bCVMMb bVCCCb','WHWHb HMWHb MVb gCb spb','sun'),
  blouse('คลุมปีกผีเสื้อ','291f47 423376 6b50b6 ab7ff6 ffead9 6cfbda e554a3',
   'ppVb gVHHb WgMVb CVMMb gVHVb','VVMb HMMHb CVgMb VMHCb HVMVb','bVppVb bHMMgb bMVMWb bCVVCb bVHggb','HMMVb MgVMVb VHMVb gMVb spb','moth'),
  blouse('เสื้อถักลูกสน','38213b 753528 b7622c e89141 ffe5b2 7dca72 309379',
   'ppCb gCCgb WMHMb MHWMb VVVMb','gCCb CggCb MWHMb WHMMb VVVVb','bCppCb bCggCb bHMMWb bMWHMb bVVVVb','HHMb MWMb WMb Vgb spb','scarf'),
  blouse('เสื้อเฟิร์นไขว้','153336 145440 359864 8bd861 ecffbd e5ae49 87502e',
   'ppVb VWHMb HgVHb MVgMb ggCCb','VMVb WMVHb MWHVb HMVHb CCggb','bVppVb bMHHWb bVHMWb bMVHgb bVCCgb','HWVb MHVb Vgb spb pb','vine'),
  blouse('เสื้อหยดน้ำค้าง','183752 135d7b 32b6c1 97f6eb fcfffa ffd6a1 978bf8',
   'ppMb HHWWb gWHMb VWMVb HHHVb','MMVb WWHHb HMMWb MVMMb VHHVb','bMppVb bWWWHb bHMWWb bMVHMb bVHHHb','WWHb HWMHb MWMMb HVb spb','drops'),
  blouse('เสื้อผลเบอร์รี','3b213b 843060 df446d ff8997 fff7cc 80d272 208567',
   'ppCb ggCCb WMMWb MWMMb VggVb','CCVb CggCb MMWMb WHMMb VVgVb','bCppCb bMggCb bWMWHb bMHWVb bVVggb','gCCb HMMb WWb gCb spb','berries')
 ]
]
// Belt and hem stay with the body. Each leg moves independently below them.
function legwear(name,dye,front,back,side,boot) {
 return {name,dye:fabric(dye),front:rows(front),back:rows(back),side:rows(side),boot:rows(boot)}
}
const bottoms = [
 [
  legwear('กางเกงลายดาว','241a42 37205e 64419f 9d76e5 eedbff ffc84b 7aebff',
   'gVVVb bMHVb','VVVVb bVMMb','bVVVgb bMMVVb','.bMMb. .bHMb. .bMgb. .bVVb. bgVVVb .bbbb.'),
  legwear('กระโปรงม่านเมฆ','2a365b 415294 609de6 99d5ff fffcef ffc37c 826bdb',
   'gMMMb WHHHMb HWWWHHb MWbMWMb .b..b','MMMMb MHHHMb HHWWMHb WHbMWHb .b..b','bMMMMgb bHHHMHb bWHHWHWb bMWWbMHb .b...b','.bVVb. .bWWb. .bWWb. .bHMb. bMMVgb .bbbb.'),
  legwear('ขาสั้นหมากรุก','321a33 6b2037 c44258 f98575 fff0db ffc052 43374f',
   'gVVVb bMWMb bWMVb','VVVVb bVMWb bMWMb','bVVVgb bMWMWb bWMWMb','.bMMb. .bWMb. .bVVb. .bWWb. bCVVgb .bbbb.'),
  legwear('กางเกงขาบาน','1e293d 164761 148287 4be5c7 f4ffea e7b658 99446c',
   'ggCVb bVMVb','CVVCb bVVMb','bVCCgb bVMMVb','.bMVb. .bHMb. .bMMb. bMHMVb bggggb .bVVb.'),
  legwear('กระโปรงแสงเทียน','4b2139 923248 dd5b46 ff9c3d fff8c8 ffdd57 773771',
   'gVVVb WHMMMb HMMHMMb gVHgVMb .Vb.Vb','VVVVb MHHMMb MHMVMHb gHMgMMb .b..Vb','bVVVgb bMMHMHb bHMHMHMb bgVMgVgb .b...Vb','.bVVb. .bVVb. .bVVb. .bMMb. bVVggb .bbbb.'),
  legwear('กางเกงนักมายากล','2a1d3d 472b60 803989 cb62a6 ffe0d3 fcc04b e33269',
   'CggCb VHMVMb bMWHMb bVMVb','gCCgb MHMVMb bVHMVb bVMVb','bVCCgb bMVHMVb bMHVMVb bVMMVb','.bMMb. .bMMb. .bVMb. .bggb. bVCCVb .bbbb.'),
  legwear('กระโปรงผนึก','231f39 373756 50517d 9391c2 fff9dc 9aefe6 f85667',
   'CCggb WHMMVb WCVMVb gWVMMVb ggggggb','ggggb MHMVMb HHVMVb MHVMVMb ggggggb','bVCCggb bMVHMWb bVMVMWb bMHVMWWb bggggggb','.bVVb. .bMVb. .bVVb. .bWWb. bVCVVb .bbbb.'),
  legwear('ขาสั้นคาดสาย','382138 724143 b66f3d e49c47 fff6c9 fbd169 1d887a',
   'gCCCb bMHMMb bVVMgb','CggCb bVVMVb bMVVgb','bCCggb bHMMMgb bVMMVgb','.bMVb. .bMVb. .bCCb. .bWHb. bkggVb .bbbb.')
 ],[
  legwear('จ็อกเกอร์นีออน','151b40 23275b 423d89 755ccc effeef 37ffe6 f876bb',
   'gVVVb bVMgb','VVVVb bMVgb','bVVVgb bMVVgb','.bVMb. .bMVb. bgVVgb bbbbbb'),
  legwear('กระโปรงโฮโล','21204b 503181 8651ce bb81ff fff1ff 35edfb fa68b1',
   'ggVVb HCMHMb CMHCMHb ggggggb','VVVVb HHMMHb MCMMHCb ggggggb','bVVVgb bHMMHCb bCHMHCgb bggggggb','.bMVb. .bMMb. bMWWMb bbbbbb'),
  legwear('คาร์โก้ทรายแดง','39253a 7b3431 c8623f ff9e55 fff0cc fbd253 67567d',
   'gCCCb bMMHHb bMVVCb','CCCCb bVHHMb bVCCVb','bCCCgb bMHWHMb bVCCVVb','.bMMb. .bMVb. bVggVb bbbbbb'),
  legwear('เกราะเข่าพลาสมา','1b2a47 243d75 348dcd 6edbff f0ffff 72ffe1 536393',
   'gVVVb bHWMb','VVVVb bVMVb','bVVVgb bHVWWb','.bHHb. bHWWMb bVggVb bbbbbb'),
  legwear('กระโปรงวงแสง','402140 852454 d33c72 ff97b8 ffffe9 ffe97a 575adb',
   'CCCVb HMWHMb gggggggb .bVVMb','VVCCb MHHHMb gggggggb .bMMVb','bCCCgb bMHHMWb bgggggggb .bMMVb','.bVVb. .bWWb. bVMWVb bbbbbb'),
  legwear('ขาสั้นสนามบิน','1a303c 0d5c60 13a584 7ee7aa fff9d1 ffc65e f46237',
   'ggCCb bHMWb bWWVb','CCCCb bMMWb bWWVb','bCCCgb bHMMWb bWWWVb','.bMMb. .bVgb. bWWMVb bbbbbb'),
  legwear('กางเกงสายฟ้า','28233e 383960 545785 949cd2 ffecca ffea36 ff742d',
   'gVVVb bVMgb','VVVVb bMVMb','bVVVgb bMVVgb','.bMgb. .bgVb. bVVCgb bbbbbb'),
  legwear('กระโปรงพับแผง','192042 284c73 3a86a1 86dadf ecfaf8 d5fa57 486cdf',
   'gVVVb VWHWHb VWMWMMb bVMbVb','VVVVb WHVHWb WHMHVb bVMbVb','bVVVgb bMWHWHb bMHMWMgb bMVbVb','.bVMb. .bVVb. bVggMb bbbbbb')
 ],[
  legwear('ขาสามส่วนไผ่','243d36 3f6332 7aa73b bbec61 fdf8cc eba046 864126',
   'gCCCb bMHHb bVVVb','CCCCb bMVMb bVVVb','bCCCgb bHHMMb bVVVVb','.bMMb. .bMHb. .bsgb. bCCMVb .bbbb.'),
  legwear('กระโปรงรวงผึ้ง','41243a 63342b d9892e ffd94f fff7b2 d06735 874626',
   'gVVVb HWHHHb VVVVVVb HWHHWHb .VMVVb','VVVVb HHHWHb VVVVVVb WMHHMHb .VVVMb','bVVVgb bHHHWHb bVVVVVVb bHHWHHMb .bMVVb','.bVgb. .bVMb. .bHHb. bMVVgb .bbbb.'),
  legwear('ขาพองลูกโอ๊ก','362335 712f2f a74726 e87d35 ffe5af 95dc54 3e9352',
   'gCCgb MHWHMb bMHMMb bVCVb','CCCCb HMMHMb bVHMVb bVCVb','bCCCCb bMHHMVMb bVMHMVb bVCCVb','.bVMb. .bMVb. .bVVb. bCCVgb .bbbb.'),
  legwear('กระโปรงใบเมเปิล','401f39 952638 d64a32 ff803d ffe9b0 ffd548 9f482a',
   'gVVVb HMMHHb VgMHMMb MMbMVHMb Vb..bVb','VVVVb MMHHMb VMgMMHb VMbHVMMb Vb..bVb','bVVVgb bMHMMHb bMMHMMMb bVVMbVHMb .b...Vb','.bMVb. .bVMb. .bVVb. bgCCVb .bbbb.'),
  legwear('ขายาวเถาวัลย์','1d293b 154d47 14815c 7cc649 e8f58d f4d344 9d5f34',
   'gCCCb bVMHb','CCCCb bMHVb','bCCCgb bMHVVb','.bHMb. .bMHb. .bHMb. bVCCgb .bbbb.'),
  legwear('กระโปรงระฆัง','272344 4361b0 7e8de5 bbcaff f3fff6 80e7cf c26dd4',
   'gVVVb HMMHMb WHMMHMb WWHWWWHb .Vbb.Vb','VVVVb MMHHMb HMMHMMb HWWWHWHb .Vbb.Vb','bVVVgb bMHMHHb bHMMMHMb bWHWWWHb .bV..Vb','.bMMb. .bHHb. .bWWb. bVMVgb .bbbb.'),
  legwear('ขาสั้นลายกวาง','422436 803436 b45330 e78946 fff1c8 f6c566 33876b',
   'gCCCb bWMMb bMMWb','CCCCb bMWMb bHMMb','bCCCgb bMWMMb bMMWMb','.bMHb. .bVMb. .bWWb. bVggVb .bbbb.'),
  legwear('กระโปรงดอกหญ้า','47304a 34614e 60934a b1d65e fff8df ffc235 ff8994',
   'gVVVb CHMWHb WgWMWgb HWHMWMb','VVVVb WWMMHb WgWWHgb HWMHWMb','bVVVgb bMHHMWb bWgWMWgb bHWMHMb','.bVMb. .bMHb. .bWWb. bVMMgb .bbbb.')
 ]
]
for(const [theme,list] of labels.entries()){
 list.top=[...list.top,...separates[theme].map(item=>item.name)]
 list.bottom=[...list.bottom.slice(0,6),...bottoms[theme].map(item=>item.name)]
}


function parts(theme,o){
 const valid=(n,count,min=0)=>Number.isInteger(n)&&n>=min&&n<count
 const preset=valid(o.outfit,6)?o.outfit:0
 const worn=Object.fromEntries(['top','bottom','hat'].map(key=>[key,
  valid(o[key],labels[theme][key].length,key==='hat'?-1:0)?o[key]:preset]))
 // A saved EVA helmet stays in the loadout, but only renders outside the station.
 if(theme===1 && !o.outsideStation && (worn.hat===0 || spaceOutfits[worn.hat]?.shell))worn.hat=-1
 return worn
}
// Wardrobe extensions. All coordinates below use the existing 48 x 64 rig.
const wingStyles=['ปีกใบแก้ว','ผีเสื้อราชา','แมลงปอ','เหยี่ยวราตรี','ผลึกน้ำแข็ง','มังกรเงา']
const wingHues=['52f4ce','36c8ff','826cff','fa6cba','ffb22e','ff454a','a4ed36','e7f6ff']
const wingColors=['มิ้นต์','ฟ้าคราม','ม่วง','ชมพู','อำพัน','แดง','เขียวมะนาว','ขาวมุก']
const crew=[
 {name:'มนุษย์',bio:'นักเรียนจากโลก ใช้สีผิวและหน้าตาเดิม',tones:skin},
 {name:'นีรี',bio:'ชาวดาวมหาสมุทร มีครีบข้างแก้มและจุดสะท้อนแสงใต้ตา',tones:['6ee5e2 2876a1','a2f2db 319785','68c4ff 37579a','84a4ea 524991','4289b8 24416c']},
 {name:'เวสปา',bio:'ชาวดาวทะเลทราย มีหนวดรับแรงสั่นและตาคู่โต',tones:['b9ea70 599345','ffcc6a c4753f','ff9978 c75555','d6a7fc 915bc2','77c68b 25625c']},
 {name:'ยูนิต 07',bio:'หุ่นยนต์นักเรียนสื่อสารด้วยสีหน้าบนจอ LED เปลี่ยนสีเปลือกนอกได้',tones:['c7e1ed 5b7798','ffbd5e bb5b25','fb8778 94294d','77e0c7 247584','8792b1 41425f']}
]
function blend(hex,to,t){
 return [0,2,4].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*(1-t)+parseInt(to.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
}
function wingDye(value){
 const color=wingHues[value]||(/^[0-9a-f]{6}$/i.test(value)?value:wingHues[0])
 return [blend(color,'15172e',.84),blend(color,'263257',.58),blend(color,'263257',.28),color,blend(color,'ffffff',.5),blend(color,'ffffff',.85)]
}


function draw(theme,o,dir=0,f=0,moving=false,blink=false){
 const cell=surface(48,64)
 c=cell.getContext('2d')
 const magic=theme===0,space=theme===1,fairy=theme===2,side=dir===1||dir===2,back=dir===3
 const n=o.hair??0,j=[4,5,3][theme],e=o.face||0,teacher=false
 const race=space&&crew[o.race]?Number(o.race):0
 const [s,p]=race?crew[race].tones[o.skin??0].split(' '):(o.skin??0)===0?['fff4ea','fac597']:skin[o.skin].split(' ')
 const [x,m,h,l]=tones[o.tint??0].split(' ')
 const [b,g,w,v,eye]=[
  ['51315c','ffbd56','8863cf','4e368d','a56196'],
  ['34466b','ff8848','f3faff','91aaca','348dc2'],
  ['175047','e9be52','69d68a','268574','188172']
 ][theme]
 const ink='362941',gold='ffd76a'
 const baseColors={x,m,h,l,s,p,b,g,w,v,d:ink,k:'85513e',u:'623d43',q:'aba5af',i:eye,a:'a44f5a',r:'eb8789',z:'d9e3ee',t:'f7cb8d',
  W:'fff6d9',N:'252541',R:'cf375c',B:'435997',G:'ffde77',A:'9f6242',T:'517872',Y:'eaa378',C:'6bf2f6',J:'ffcbd2',F:'fc7193',L:'cfff95',U:'92baff'}
 const {top,bottom,hat}=parts(theme,o)
 function palette(i){
  const colors={...baseColors}
  if(i<0)return colors
  const item=sets[theme][i]
  if(magic){
   const [b,V,M,H,W,g,C]=item.colors.split(' ')
   return {...colors,b,V,M,H,W,g,C}
  }
  if(space&&i){
   const [b,V,M,W,g,G]=item.colors.split(' ')
   return {...colors,b,V,M,W,g,G}
  }
  if(fairy&&i){
   const [b,V,M,L,W,H,F,J]=item.palette.split(' ')
   return {...colors,b,V,M,L,W,H,F,J}
  }
  return colors
 }
 const presetCut=i=>sets[theme][i].front?sets[theme][i]:originals[theme]
 const cut=top<6?presetCut(top):separates[theme][top-6]
 const lower=bottom<6?presetCut(bottom):bottoms[theme][bottom-6]
 const robe=magic?cut:null,suit=space&&top?cut:null,outfit=fairy&&top?cut:null
 const helmet=space&&hat>=0?spaceOutfits[hat]:null
 const sealed=!!helmet&&(helmet.shell||hat===0)
 const shirt=cut.dye?{...baseColors,...cut.dye}:palette(top)
 const pants=lower.dye?{...baseColors,...lower.dye}:palette(bottom)
 const headwear=palette(hat)
 let col=baseColors
 function paint(X,Y,rows,k=1){rows.forEach((row,y)=>{for(let i=0;i<row.length;i++){let t=col[row[i]];if(t)r(X+i*k,Y+y,1,1,t)}})}
 function pair(y,rows){paint(0,y,rows);paint(-1,y,rows,-1)}
 function gem(X,Y,a,k,t){poly(k,X-a,Y,X,Y-a,X+a,Y,X,Y+a);r(X,Y-1,1,2,t)}
 function stack(X,Y,a,b,...colors){for(let t of colors)oval(X,Y,a--,b--,t)}
 f=f%8
 const ground=o.motion==='walk',airborne=fairy&&!ground
 const walk=moving&&!airborne,step=walk?[-2,-1,0,1,2,1,0,-1][f]:0
 const rise=airborne?[8,9,10,9,8,7,6,7][f]:space&&!ground&&moving?[0,2,4,2,0,2,4,2][f]:0
 const bounce=walk&&(ground||!space)?[0,0,-1,0,0,0,-1,0][f]:0
 const wind=airborne?([0,1,1,0,0,-1,-1,0][f]):Math.sign(step)
 // Align the sole of every boot with y=57, regardless of the shoe height.
 const bootHeight=lower.boot?.length??(fairy?5:4)
 c.translate(24,31-rise+(ground?5-bootHeight:0))
 if(dir===1)c.scale(-1,1)
 if(airborne&&moving&&side)c.translate(1,0)
 // A separate, transparent pass keeps the light behind the sprite. Folding is
 // measured from a fixed shoulder joint and the tips move farther than the roots.
 function wings(){
  const style=wingStyles[o.wing]?+o.wing:0
  const [edge,deep,shade,base,light,ice]=wingDye(o.wingHue)
  const strength=[0,1,2,3].includes(o.glow)?o.glow:0
  const original=style===0&&(!o.wingHue||o.wingHue===wingHues[0])
  const host=c,layer=surface(48,64)
  c=layer.getContext('2d')
  c.setTransform(host.getTransform())
  const fold=ground?[.08,.12,.15,.12,.08,.12,.15,.12][f]:[0,.07,.22,.37,.44,.32,.17,.04][f]
  const pulse=[.82,.94,1,.94,.82,.70,.62,.70][f]
  for(const sign of side?[-1]:[-1,1]){
   c.save()
   if(sign<0)c.scale(-1,1)
   const point=(u,v)=>{
    const depth=side ? .52 : 1
    const drag=fold*(v>0 ? .59 : .88)
    return [Math.round((side?2:1)+u*(1-drag*depth)),Math.round(18+v+fold*u*(v>0?.34:1.15)+(moving&&side?u*.08:0))]
   }
   const P=(col,...xy)=>poly(col,...xy.flatMap(([u,v])=>point(u,v)))
   const V=(col,x,y,X,Y)=>line(...point(x,y),...point(X,Y),col)
   const D=(col,x,y)=>r(...point(x,y),1,1,col)
   let tip=[17,-10]
   if(style===0){
    P(original?'295666':edge,[1,0],[8,-1],[16,1],[16,6],[14,9],[10,8],[4,4])
    P(original?'60c5bc':shade,[2,0],[8,0],[15,2],[15,6],[13,8],[9,6])
    P(original?'c5ffe9':light,[3,0],[13,2],[14,6],[12,7])
    V(original?'7db8c4':deep,3,0,12,4)
    P(original?'27526b':edge,[0,0],[6,-9],[13,-14],[19,-15],[21,-14],[20,-7],[16,-2],[9,1])
    P(original?'70e7c7':base,[1,0],[8,-10],[15,-14],[20,-14],[19,-8],[15,-3],[9,0])
    P(original?'cefdea':ice,[3,-1],[10,-10],[19,-13],[17,-7],[13,-3])
    P(original?'8adbdc':light,[7,-2],[16,-7],[14,-4])
    V(original?'6bb9c6':shade,4,-1,16,-10);V(original?'82c7c5':shade,9,-5,15,-4)
    V(ice,10,-11,18,-14);D(ice,12,-8);D(ice,13,5)
   }else if(style===1){
    // Monarch. Dark borders, three cells and white eyespots.
    P(edge,[0,0],[11,-3],[19,1],[19,6],[16,9],[14,9],[12,12],[11,8],[7,8])
    P(base,[4,0],[11,-1],[17,2],[15,6],[10,6])
    P(light,[6,1],[12,2],[10,5])
    V(deep,8,0,14,6);D(ice,17,5);D(ice,15,7);D(ice,12,8)
    P(edge,[0,0],[7,-12],[15,-18],[20,-18],[21,-16],[21,-11],[19,-5],[16,-1],[11,1])
    P(base,[3,0],[10,-12],[16,-16],[19,-15],[18,-8],[14,-3])
    P(light,[6,-2],[12,-12],[16,-14],[14,-10])
    V(edge,6,0,18,-11);V(edge,10,-4,19,-5);V(edge,14,-8,15,-15)
    P(edge,[14,-9],[16,-14],[19,-13],[18,-9],[16,-8])
    V(ice,16,-11,17,-12);D(ice,20,-14);D(ice,19,-9);D(ice,16,-4);D(ice,14,-2)
    tip=[17,-12]
   }else if(style===2){
    // Two independent pairs of long transparent vanes.
    P(edge,[1,0],[8,-2],[20,2],[21,4],[19,6],[15,6])
    P(base,[4,0],[8,-1],[19,3],[18,5],[15,5])
    V(ice,10,0,19,3);V(shade,9,1,17,5)
    P(edge,[0,0],[6,-8],[17,-17],[21,-17],[21,-14],[18,-10],[8,-1])
    P(shade,[3,-1],[9,-9],[17,-16],[20,-16],[19,-13],[8,-2])
    P(light,[6,-3],[11,-10],[19,-15],[17,-11])
    V(ice,10,-10,17,-16);V(deep,8,-5,17,-12)
    V(base,14,-13,15,-10);V(base,17,-15,18,-12)
    V(base,8,-1,17,-5);D(ice,19,-6);tip=[19,-15]
   }else if(style===3){
    // Swept pinions, inky inner plates and bright cutting edges.
    P(edge,[0,1],[12,-8],[18,-6],[14,0],[10,1],[16,1],[10,6],[8,8],[7,5])
    P(shade,[4,1],[14,-4],[10,0],[7,1],[13,2],[8,5])
    V(base,10,4,14,2)
    P(edge,[0,0],[8,-11],[13,-10],[21,-20],[20,-12],[17,-9],[21,-11],[18,-5],[9,0])
    P(deep,[3,0],[9,-9],[13,-8],[20,-17],[18,-11],[13,-6],[18,-8],[16,-5])
    P(base,[6,-4],[9,-10],[13,-9],[21,-19],[18,-13],[13,-8],[9,-7])
    V(ice,14,-11,20,-18);V(light,11,-3,19,-9)
    V(shade,7,-2,12,-6);D(ice,10,-7);D(base,14,0);tip=[17,-15]
   }else if(style===4){
    // Separated shards catch light on opposite facets.
    for(const [u,v,rim] of [[14,10,3],[20,4,3],[21,-7,4],[17,-19,4]]){
     const bx=Math.round(u*.65),by=Math.round(v*.59)
     P(edge,[2,0],[bx-1,by-rim],[u,v],[bx+1,by+rim])
     P(shade,[5,0],[bx,by-rim+1],[u-1,v],[bx+1,by+rim-1])
     P(light,[bx,by-rim+1],[u-1,v],[bx,by+1])
     V(ice,bx,by-rim+1,u-1,v);V(base,7,Math.round(v*.25),bx,by+1)
    }
    D(ice,19,-13);D(base,18,8);tip=[16,-17]
   }else{
    // A pointed leading bone and scalloped membrane.
    P(edge,[1,0],[9,-13],[11,-18],[13,-12],[19,-10],[21,-4],[21,4],[17,0],[14,1],[13,7],[10,4],[7,5])
    P(deep,[4,0],[11,-11],[17,-9],[20,0],[16,-2],[13,0],[12,4],[9,2])
    P(shade,[10,-8],[17,-8],[19,-3],[16,-5],[12,-3])
    P(base,[2,0],[10,-12],[11,-15],[12,-11],[18,-9],[20,-5],[17,-7],[11,-9])
    V(edge,11,-9,13,3);V(edge,12,-9,19,-1)
    V(light,12,-10,18,-8);V(base,10,-7,12,1);V(base,9,4,12,7)
    D(ice,11,-12);D(base,18,4);tip=[18,-8]
   }
   D(ice,...tip)
   if(strength>0){
    const [a,b]=tip
    if(((f+(sign>0?0:4))%8)<3){
     V(ice,a-1,b,a+1,b);V(ice,a,b-1,a,b+1);D('ffffff',a,b)
    }
    if(strength>1){
     const tick=(f+(sign>0?0:4))%8
     D(light,15-Math.floor(tick/3),-14-tick)
     D(ice,18,9-Math.floor(tick/2))
    }
   }
   c.restore()
  }
  c=host
  host.save()
  host.resetTransform()
  if(strength>0){
   const bloom=surface(48,64),g=bloom.getContext('2d')
   g.shadowColor='#'+base
   g.shadowBlur=[0,2,4,6][strength]
   g.globalAlpha=pulse*[0,.53,.8,1][strength]
   for(let n=0;n<strength;n++)g.drawImage(layer,0,0)
   // Taper light at each cell edge without dimming the actual pixel art.
   g.globalAlpha=1
   g.globalCompositeOperation='destination-in'
   const fade=g.createLinearGradient(0,0,48,0)
   fade.addColorStop(0,'transparent');fade.addColorStop(.11,'white')
   fade.addColorStop(.89,'white');fade.addColorStop(1,'transparent')
   g.fillStyle=fade;g.fillRect(0,0,48,64)
   host.drawImage(bloom,0,0)
  }
  host.shadowBlur=0;host.shadowColor='transparent';host.globalAlpha=1
  host.drawImage(layer,0,0);host.restore()
 }

 // Place the life support unit behind the pilot. On the back it covers the jacket.
 function modulePack(){
  if(!suit?.shell)return
  if(suit.id==='comet'){
   for(let k of side?[-1]:[-1,1]){
    const a=side?-7:k===1?5:-9
    paint(a,14,['.bb.','bMMb','bWMb','bMMb','bVVb','bMMb','bggb','bbbb'])
    if(moving&&!ground)paint(a,22,['.CC.','.WW.',rise>=2?'.CC.':'....',rise===4?'.C..':'....'])
   }
   if(back)paint(-4,16,['bMMMMMMb','bVWWWWVb','bMVWWVMb','bMMggMMb','bVVVVVVb','bMMbbMMb','bbbbbbbb'])
  }else if(suit.id==='sprout'){
   if(side)paint(-7,15,['.bb.','bMMb','bWWb','bggb','bGVb','bMMb','bVVb','.bb.'])
   else if(back)paint(-4,15,['.bbbbbb.','bMMMMMMb','bVWWWWVb','bWgWWgWb','bWggggWb','bVWWgWVb','bVggggVb','bMMMMMMb','.bbbbbb.'])
  }else{
   if(side)paint(-7,14,['.bb.','bggb','bWgb','bMMb','bMMb','bGGb','bggb','bVVb','.bb.'])
   else if(back)paint(-5,15,['.bbbbbbbb.','bggggggggb','bgWCCggWgb','bgWCCggWgb','bgVVVVVVgb','bMMMMMMMMb','bGGGMMGGGb','bVVVVVVVVb','.bbbbbbbb.'])
  }
 }
 function spaceGear(suit){
  if(!suit.shell){
   // Lightweight comms for the academy uniforms leave the hair exposed.
   for(let k of side?[-1]:[-1,1]){
    c.save();if(k<0)c.scale(-1,1)
    const u=side?5:7
    if(suit.id==='cadet'){
     paint(u,3,['.......bb','.....bbWb','...bbWWb.','.bbWWWb..','bMMWbbWb.','bVVWWbb..','bVGGVb...','bVggVb...','.bVVb....','..bb.....'])
    }else{
     paint(u,1,['..b..','.bGb.','..b..','..V..','.bbb.','bWWWb','bWMVb','bMgMb','bVMVb','.bbb.'])
    }
    c.restore()
   }
   if(suit.id==='cadet'){
    if(!back){
     paint(side?1:-7,2,['..G..','.GWG.','..G..'])
     if(side)paint(-5,12,['b......','.bb....','...bCCb'])
     else paint(4,12,['.....b','..bbb.','bCC...'])
    }
   }else{
    // Tilted planet brooch on the headband.
    const u=side?-4:3
    paint(u,1,['...bbb..','..bMMMb.','.bWMggbG','.bMgGGG.','GGGGVb..','..bbb...'])

   }
   return
  }
  if(back){
   helmetRim([col.b,col.V,col.M],col.M)
   pair(10,['.......V','......VV','......V','.....VV','...VVV','VVVV'])
   paint(-6,1,['..WWW','.WW..','W....'])
  }
  else{
   helmetRim([col.b,col.V,col.M],'69bdff22')
   paint(-7,2,['...WW','..W..','.W...','.W...'])
   r(6,10,1,2,'abfaff')
  }
  for(let k of side?[-1]:[-1,1]){
   const u=side?-9:(k<0?-12:7)
   paint(u,5,['.bbb.','bMMVb','bWWMb','bWgMb','bWgMb','bVVVb','.bbb.'])
  }
  if(suit.id==='rover'){
   // Ridged work helmet and a rectangular inspection light.
   pair(-5,['bbbb','gMMMbb','gMMMMMbb','gGGMMMMMb','gMMMMMMMMb','gMMMMMMMMVb','VVVVVVVVVVb','bbbbbbbbbbb'])
   if(!back)paint(side?4:-4,-3,['.bbbbbb.','bgWWWWgb','bGWWWWGb','bgCCCCgb','.bbbbbb.'])
   else paint(-4,4,['gggggggg','bbbbbbbb','gggggggg','bbCCbbbb'])
  }else if(suit.id==='sprout'){
   paint(-6,-10,['.........bbbb','..bbb..bbGGgb','bbGGgb.bgggb.','.bggggbggbb..','..bbbbgbb....','......gb.....','.....bgb.....','....bMMMb....'])
   if(back)paint(-3,3,['....ggg','gg.gGGg','gGgggg.','.ggg...','...g...'])
   else paint(side?3:4,1,['.GG.','GWWG','.GG.'])
  }else{
   pair(-4,['bbbbb','WMMMMbbb','WMMMMMMMb','WMMgMMMMMb','gMgMMMVVVb','VgMMVbb','bVVbb'])
   for(let k of side?[-1]:[-1,1]){
    c.save();if(k<0)c.scale(-1,1)
    paint(side?7:9,-2,['....bb','...bMb','..bWMb','.bWMVb','.bMMVb','bMMVb.','bVVb..','bbb...'])
    c.restore()
   }
   if(back)paint(-4,4,['WW....WW','.WW..WW.','..WggW..','...gg...'])
   else paint(-2,-2,['..G..','.GWG.','..G..'])
  }

 }


 // The picker uses the same pixels as the full character, without other layers.
 const topOnly=o.preview==='top',bottomOnly=o.preview==='bottom'
 if(fairy&&o.preview==='wings'){wings();return cell}
 if(fairy&&!back&&!topOnly&&!bottomOnly)wings()
 col=shirt
 if(space&&!back){
  if(suit)modulePack()
  else paint(side?-9:-6,15,['dbbbbd','dUUUbd','dCCUbd','dwwvbd','dbbbbd','dgvgvd','dvvvvd','dbbbbd'])
 }
 if(sealed)visorLining(hat===0?'244266':headwear.b)
 if(bottomOnly)c.clearRect(-24,-31,48,74)
 col=pants
 for(let k of [-1,1]){
  const i=(f+(k<0?4:0))%8,z=walk?[0,1,2,1,0,0,0,0][i]:0
  let u=side?(walk?step*k:k):k*2
  if(bottom>=6){
   const drop=airborne?(k<0?-1:0):-z
   paint(u-3-(airborne&&moving&&side?1:0),22+drop,lower.boot)
  }else if(fairy){
   const bend=side&&moving&&airborne? (k<0?2:1):0
   if(bottom)paint(u-1-bend,22+(airborne?(k<0?-1:0):-z),lower.boot)
   else paint(u-2-bend,22+(airborne?(k<0?-1:0):-z),['.dvd.','.dsd.','.dgd.','.dvd.','..dd.'])
  }else if(space)paint(u-3,22-z,lower.boot||['.dbbd.','.dwvd.','dwwvvd','dbbbbd'])
  else {const boot=side?[...lower.boot.slice(0,5),'.bbbb']:lower.boot;paint(u-2,22-z,boot)}
 }
 const view=side?'side':back?'back':'front'
 function garment(y,rows){if(side)paint(-3,y,rows);else pair(y,rows)}
 function waist(){garment(21,bottom<6?lower[view].slice(5):lower[view])}
 if(bottomOnly){waist();return cell}
 c.translate(0,bounce+(!moving&&!airborne&&f>=2&&f<=4?-1:0))
 col=baseColors
 // Tuck long hair inside a closed shell. Open headwear keeps the silhouette.
 if(!sealed){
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
 if(n===2||n===5){let len=n===2?8:14;r(-9,7,side?12:18,len,x);r(-8,7,side?10:16,len-1,h);r(-8,9,2,len-2,m);if(!side)r(6,9,2,len-2,m)}

 }
 const shape=o.shape||0
 const short=[1,6,7,8,9,10,11,12].includes(n)
 function braid(u,y,k){
  for(let z=0;z<5;z++)paint(u+k*(z>>1)+wind,y+z*2,z%2?['xmhhx','xhhmx']:['xhhmx','xmhhx'])
  paint(u+k*2+wind,y+10,['.aaa.','.rgr.','.hmh.','..m..'])
 }
 if(!sealed){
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
 }
 col=shirt
 function arm(k){
  c.save()
  if(!side&&k<0)c.scale(-1,1)
  const swing=side?-k*step:0,dy=walk&&!side?Math.sign(step)*k:0
  const start=side?-2:(cut.dye||outfit||robe?4:3)
  cut.arm.forEach((row,i)=>paint(start+(fairy&&!side&&!cut.dye?(outfit?Math.floor(i/3):Math.floor(i/2)):0)+Math.round(swing*i/(cut.arm.length-1)),17+i+dy,[row]))
  c.restore()
 }
 if(topOnly){
  c.clearRect(-24,-31,48,74)
  col={...shirt,p:shirt.b,s:shirt.b}
  r(-4,21,8,1,col.b)
 }
 if(side)arm(-1)
 garment(16,cut[view].slice(0,5))
 if(side&&fairy&&!outfit)paint(-3,15,['dxpppd','dvwwwd'])
 if(!topOnly){
  col=pants
  waist()
  col=shirt
 }
 if(!side)arm(-1)
 arm(1)
 if(suit?.id==='cadet'&&back)paint(-2,18,['..G..','.GWG.','..G..'])
 if(suit?.id==='orbit'&&!side&&!back)paint(-2,18,['.gg.','gggg','.gg.'])
 if(suit?.id==='rover'&&!side&&!back)paint(-6,20,['bbbb','bgGb','bVVb','bbbb'])
 if(outfit?.detail)paint(...outfit.detail(side?'side':back?'back':'front'))
 if(robe){
  if(robe.id==='elixir'){
   const a=side?-5:back?3:-7
   paint(a,19,['.gg.','.WC.','bWWb','bHCb','bMMb','.bb.'])
  }else if(robe.id==='clock'&&!back){
   paint(side?-4:1,19,['...G','G.G.','.G..','gGg.','gWg.','.g..'])
  }else if(robe.id==='lyre'&&back)paint(-3,18,['HM..MH','MHggHM','VMggMV','..MM..','.M..M.'])
 }
 // Small details are attached to the shirt, never to the belt or legs.
 if(cut.trim){
  const accent=(a,y,drawing)=>paint(a,y,rows(drawing))
  const edge=side?-4:back?3:-7
  switch(cut.trim){
   case 'stardust':
    accent(side?-4:-6,19,'..g. .gWg ..g. ...C');break
   case 'scroll':
    if(!side)accent(back?-4:0,17,back?'C. .C. ..C. ...C.':'...C ..C .C C')
    accent(edge,19,'bggb bWHb bMMb bggb .bb.');break
   case 'scale':
    if(!side)pair(15,['....g.b','....gVb','....gHHb'])
    else accent(-4,15,'...g ...gb ..gHb')
    break
   case 'sash':
    accent(side?-4:back?-5:2,20,'gCCg .CV. .CVC ..VC ..g.');break
   case 'badge':
    accent(side?-2:back?0:2,18,'gg CC');break
   case 'tool':
    accent(edge,19,'VggV bHVb bMMb .bb.');break
   case 'shield':
    if(!side)pair(16,['....bWWb','....HHHHb','....MVVb'])
    else accent(-4,16,'bWWb HHHHb MVVb')
    break
   case 'med':accent(side?-2:back?-2:1,17,'.C. CCC .C.');break
   case 'radio':
    accent(edge,15,'.b.. .b.. bbbb bCCb bVVb bggb .bb.');break
   case 'sun':
    if(!side)pair(16,['...WH.W','...HWWb'])
    else accent(-4,16,'W.WH WHHb')
    break
   case 'moth':
    if(!side)pair(20,['.....VHVb','.....gMVb','......Vb'])
    else accent(-5,20,'VHVb gMVb .Vb')
    break
   case 'scarf':
    accent(side?-5:back?-6:3,17,'gCC .gC .Cg ..g ..C ..g');break
   case 'vine':accent(edge,19,'.H. HMH .V. .g.');break
   case 'drops':accent(side?-3:-6,20,'.W. .H. .g.');break
   case 'berries':
    accent(edge,19,'gCg. .V.. WHWH VMVM');break
  }
 }
 if(topOnly)return cell
 if(fairy&&back)wings()
 col=baseColors
 c.save()
 if(sealed){
  c.beginPath()
  shellRows[3].forEach((w,i)=>{if(w)c.rect(-w,i-3,2*w,1)})
  c.clip()
 }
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
 }
 if(!back){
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
 }
 // Non-human features follow the head transform. Inside sealed helmets the
 // clip keeps the silhouette and face markings inside the visor.
 if(race){
  col={...col,E:'18283e',A:'ffe99a',X:'92fff9',P:'3e557c',J:'ff926a',N:'f4ffff'}
  if(side)c.translate(-2,0)
  for(const k of side?[-1]:[-1,1]){
   c.save()
   if(k<0)c.scale(-1,1)
   if(race===1){
    if(!sealed){
     paint(side?2:6,6,['.......EE','.....EsPE','...EsspE.','.EssXssE.','EssppE...','EspXspE..','.EppEE...','..EE.....'])
     paint(side?5:8,12,['.spE','EpE.','.E..'])
    }else{
     paint(5,6,['..X','.Xp','ssp','pX.'])
    }
   }else if(race===2){
    const u=side?4:3,tilt=wind*(k>0?1:-1)
    if(!sealed){
     const tip=u+3+tilt
     line(u,2,tip,-4,col.E);line(u-1,2,tip-1,-4,col.p)
     paint(tip-2,-7,['.EEE.','ENAsE','EsspE','.ppE.'])
     paint(side?3:7,8,['.EE.','EspE','EppE','.EE.'])
    }else paint(2,2,['.EE.','ENsE','.ppE','..p.'])
   }else if(race===3){
    if(!sealed)paint(side?3:7,6,['.EEE.','ENssE','EsppE','EPXPE','EPXPE','.EPE.'])
    else paint(5,5,['Np','pP','X.'])
    if(back)paint(1,7,['...pE','pEXXE','...EE'])
   }
   c.restore()
  }
  if(side)c.translate(2,0)
  if(!back){
   if(race===1){
    paint(side?-2:-5,13,['XN','p.'])
    if(!side)paint(3,13,['NX','.p'])
    if(side)paint(4,13,['X','p'])
    else paint(-1,10,['XX','pp'])
   }
   if(race===2){
    for(const a of side?[0]:[-5,3])paint(a,13,['Ap','p.'])
    if(!side)paint(-1,9,['pp','AA'])
   }
   if(race===3){
    paint(side?-3:-6,9,side?['.EEEEEEEE','EPPPPPPPE','EEEEEEEEE','EEEEEEEEE','EEEEEEEEE','.EEEEEEE.']:['.EEEEEEEEEE.','EPPPPPPPPPPE','EEEEEEEEEEEE','EEEEEEEEEEEE','EEEEEEEEEEEE','.EEEEEEEEEE.'])
    col={...col,d:'91fffb',i:'5ce5ff',z:'ecffff',r:'ffbe77',a:'70cffe'}
   }
  }
 }


 if(!back){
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
   if(race===1)paint(a,10,['EE','NE','EP','XX'])
   else if(race===2)paint(a-(k<0?1:0),10,['.EE','ENE','EPE','.AE'])
   else if(race===3)paint(a,11,['XX','NN','XX'])
   else if(shape===1)paint(a,11,['dd','xi'])
   else if(shape===2)paint(a,11,['dd','db','bb'])
   else paint(a,11,['dd','dz','ii'])
   if(e===2)line(a-1, k===1?10:9,a+1,k===1?9:10,ink)
  }
 }
 if(!race&&e===0){if(!side)r(-5,13,2,1,'f3817766');r(4,13,1,1,'f3817766')}
 const mouth=side?2:-1
 if(e===3)paint(mouth,13,['aa','rr'])
 else if(e===4)paint(mouth,13,['dd','ad'])
 else if(e===1){r(mouth,14,2,1,'a64259');if(!side)r(mouth+2,13,1,1,'a64259');if(!side&&shape!==1)r(-5,13,2,1,'ed918c')}
 else if(e===2)r(mouth,14,2,1,ink)
 else r(mouth,14,2,1,race===3?col.X:race?col.E:shape===1?ink:p)
 if(e===4)paint(5,7,['.C','CC','CC'])
 if(e===5)paint(4,5,['GGG','..G','.G.','GGG'])
 }

 c.restore()
 col=headwear
 if(fairy){
  // Ears and wings belong to the elf, not the circlet.
  for(let k of side?[-1]:[-1,1]){
   c.save();if(k<0)c.scale(-1,1)
   paint(side?3:7,9,['....ddd','..dsspd','dsspdd.','sppd...','pdd....','G......'])
   c.restore()
  }
  forestHat()

 }
 function forestHat(){
  if(hat<0)return
  function temples(fn){
   for(let k of side?[-1]:[-1,1]){
    c.save();if(k<0)c.scale(-1,1);fn(side?4:6);c.restore()
   }
  }
  if(hat===0){
   temples(u=>{
    if(!side)paint(4,3,['..v.Lv','..wLv.','.LLv..','.gv...'])
    paint(side?4:5,5,['.FJ.','JGWF','.JF.'])
   })
   if(!side&&!back){
    pair(4,['...vg','..g..','gg...'])
    paint(-2,0,['..L..','.vLg.','..v..'])
    paint(-2,4,['.FJ.','JGWF','.JF.'])
   }
  }else if(hat===1){
   temples(u=>{
    paint(u-3,-4,['......V','.....LV','....LMV','..V.LMV','..LMVV.','V.LMVLL','VLMVLMV','.MVVVV.','.gV....'])
    paint(u,3,['.g.','gWg','.F.'])
   })
   if(side)line(-5,4,5,2,col.g)
   else pair(2,['....ggV','..ggV','ggV'])
   paint(side?3:-2,1,['..V..','.gFg.','gFJFg','.gFg.','..g..'])
  }else if(hat===2){
   paint(-3,-9,['..bb...','..bHb.b','...bHLV','.bLLVV.','..VVb..'])
   pair(-5,['bb','MMbbb','HMHMMbb','MMMHMHMbb','HMHMMHMMMb','VMVMMVMVMb','VVVVVVVVVVb','ggggggggggb','bbbbbbbbbb'])
   paint(side?-7:back?3:-8,-1,['...VL','..VLL','bVLMV','bVVV.','.g...','.G...'])
  }else if(hat===3){
   pair(-6,['bbbb','MMMMbb','LLMMMMbb','LWWMMMMMb','MWWMMWWMMb','MMMMMWWMMMb','MMWMMMMMMMVb','MMWMMVMMVVVb','VVVVVVVVVVVb','WHWHWHWHWHb','bbbbbbbbbb'])
   paint(side?-8:back?3:-8,3,['.bb.','bWWb','bHHb','.bb.'])
  }else if(hat===4){
   temples(u=>paint(u-3,-2,['.....V','....LMV','V..LWMV','VL.LMMV','.MLMMV.','.VVVg..','...g...','...W...']))
   paint(side?-7:back?-4:-5,-6,['....V....','...VLV...','.V.VWV.V.','VLVMWVMLV','VWLMLMLWV','.MLMWMLM.','..VMMMV..','...ggg...','....W....'])
   if(!side)pair(1,['.....Vg','...ggV.','ggg....'])
  }else{
   temples(u=>{
    paint(u-2,-6,['......g.','.....gWg','......g.','...V.M..','...MLV..','....MV.V','..V.MVLM','..LMVVV.','...VV...','...g....','...C....'])
   })
   if(!side)pair(2,['....ggV','gggg...'])
   else line(-5,3,5,2,col.g)
   paint(side?3:-2,1,['..C..','.VFV.','CFWFC','.VFV.','..C..'])
  }
 }
 if(space&&hat>0){
  spaceGear(helmet)
 }else if(space&&hat===0){
  paint(-9,-7,['CC','CW','.b','.b','.b','.b','.b','.b','.b','.b','.b','.b'])
  if(back){
   helmetRim(['223453','7184a8','effbff'],'bacfe4')
   paint(-5,5,['bbbbbbbbbb','bvvvvvvvwb','bwggggggwb','bwwwwwwwub','bbbbbbbbbb'])

  }else{
   // Layered glass rim leaves the eye row readable.
   helmetRim(['273756','8db3d4','e1fbff'],'62c9fb26')
   paint(-7,1,['...WWW','..WW..','.WW...','.W....'])
   r(7,9,1,2,'abfaff')
  }
  for(let k of side?[-1]:[-1,1])paint(side?-9:(k<0?-12:7),5,['.bbb.','bwwvb','bwggb','bwgGb','bvvvb','.bbb.'])


 }
 if(space){
  col=shirt
  if(back){
   if(suit)modulePack()
   else paint(-4,16,['dbbbbbbd','dvwwwwvd','dbbbbbbd','dbCCbgbd','dbbbbbbd','dvgwwgvd','dbbbbbbd'])
  }
  if(!suit&&side&&moving&&rise>=2)paint(-9,21,['.CC.','CC..','U...'])
 }
 // Draw a right profile. The rig mirrors the completed frame for left.
 // x=0 is the seam between the centre pixels, not a pixel centre.
 function magicHat(){
  const {id}=magicOutfits[hat]
  const {b,V,M,H,g,G,W}=col
  function brim(half){
   for(const [i,width] of [half-5,half-2,half,half,half-2,half-6].entries()){
    r(-width,i,2*width,1,b)
    if(i<5)r(-width+1,i,2*width-2,1,[M,M,H,V,b][i])
   }
   if(side)r(half-5,2,4,1,G)
  }
  function band(){
   r(-8,-1,16,3,b);r(-7,0,14,1,g);r(-6,0,12,1,G)
   if(back)paint(-3,-1,['gb..bg','gMggMg','VMggMV','.b..b.'])
   else paint(side?4:-2,-1,['.GG.','GCCG','GggG','.bb.'])
  }
  function star(x,y){paint(x,y,['.G.','GWG','.G.'])}
  if(id==='luna'||id==='sapphire'||id==='elixir'){
   c.save()
   // The point sweeps behind the head in profile. The buckle faces forward.
   if(back||side)c.scale(-1,1)
   if(id==='luna'){
    poly(b,-8,1,-6,-4,-2,-8,3,-10,8,-9,10,-6,6,-7,4,-5,8,1)
    poly(V,-7,0,-5,-4,0,-8,4,-9,8,-8,5,-8,3,-5,7,0)
    poly(M,-6,-1,-4,-5,1,-8,4,-8,0,-5,-1,-2)
    line(-5,-4,-2,-7,H)
    star(-3,-6);r(3,-4,1,1,W)
    const tip=side?wind:0
    line(9,-6,9+tip,-5,G)
    star(8+tip,-5)
   }else if(id==='sapphire'){
    poly(b,-8,1,-5,-4,-2,-6,0,-10,2,-9,4,-5,8,1)
    poly(M,-7,0,-4,-4,-1,-6,1,-8,3,-4,6,0)
    poly(V,1,-7,3,-4,6,0,2,0)
    line(-5,-3,0,-7,H);line(-4,-2,4,-4,W)
    star(0,-7)
   }else{
    poly(b,-8,1,-6,-5,-3,-7,2,-7,7,-3,7,0)
    poly(V,-7,0,-5,-4,-3,-6,1,-6,6,-3,6,0)
    poly(M,-6,-2,-4,-5,0,-6,-2,-3)
    line(-4,-5,0,-6,H)
   }
   c.restore()
   brim(id==='luna'?12:11)
   band()
   if(id==='sapphire'){
    paint(side?-10:back?-4:-8,0,['WH....HW','HMH..HMH','VMHGGHMV','..VMMV..','.MV..VM.','.V....V.'])
   }else if(id==='elixir'){
    r(-8,-2,16,2,'84462f')
    const lens=['.ggg.','gWCHg','gCHVg','.ggg.']
    if(!back){paint(side?1:-5,-3,lens);paint(side?6:0,-3,lens)}
    else paint(-2,-3,['GGGG','gVVg','gggg'])
   }
  }else if(id==='ruby'){
   c.save()
   if(back||side)c.scale(-1,1)
   poly(b,-10,2,-9,-2,-5,-4,3,-4,8,-2,10,1,7,4,-7,4)
   poly(V,-9,2,-8,-2,-5,-3,3,-3,8,-1,9,1,6,3,-7,3)
   poly(M,-8,1,-7,-2,-3,-3,3,-3,6,-1,6,1)
   line(-6,-1,-3,-2,H)
   paint(-2,-6,['.bbb.','.bMb.','..V..'])
   r(-8,2,16,2,b);r(-7,2,14,1,g)
   if(side)paint(-11,2,['bbbb','bVMM','.bb.'])
   if(!back){
    paint(5,-7,['.....bb','...bbWb','..bWWGb','.bWGWb.','.bGWb..','bGbb...','g......'])
    star(4,0)
   }else paint(-2,1,['.GG.','gVVg','.gg.'])
   c.restore()
  }else if(id==='lyre'){
   for(let k of side?[-1]:[-1,1]){
    c.save();if(k<0)c.scale(-1,1)
    paint(side?4:6,-3,['.....bb','....bWb','..bbWWb','.bWWGbb','bGWGbWb','bWGWbb.','bGGbb..','.bb....'])
    c.restore()
   }
   if(back)paint(-4,1,['VM....MV','MHM..MHM','VMMggMMV','..VMMV..','..M..M..'])
   else if(side){line(-5,3,6,1,G);star(4,0)}
   else {pair(1,['.....gG','...gG..','.gG....','g......']);paint(-2,1,['.GG.','GMMG','GHHG','.GG.'])}
  }else{
   pair(-9,['bbbbbbb','HHHMMVb','MMMVVb','MMMVVb','HMMVVb','MMMVVb','VMVVVb','gggggb','GGGGGb','VVVVVb'])
   brim(10)
   if(!back)paint(side?1:-3,-5,['.gggg.','gGWWGg','gWVWWg','gWVVWg','gGWWGg','.gggg.'])
   else paint(-3,-3,['bV..Vb','MHggHM','VMggMV'])
  }
 }
 if(magic&&hat>=0){
  magicHat()
 }


 return cell
}
return {draw,skin,tones,labels,parts,wingStyles,wingHues,wingColors,crew,magicOutfits:magicOutfits.map(({id,name,note})=>({id,name,note})),spaceOutfits:spaceOutfits.map(({name,note,id})=>({name,note,id})),outfits:outfits.map(({name,note,id})=>({name,note,id}))}
})()
