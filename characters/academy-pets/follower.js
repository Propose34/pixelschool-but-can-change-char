// World units are source pixels, y increases south. dt is in seconds.
class PetFollower {
 constructor(player, gap=36, bounds) {
  this.gap=gap
  this.reset(player,bounds)
 }
 reset({x,y,dir=0},bounds) {
  this.x=x+(dir===2?-this.gap:this.gap)
  if(bounds&&(this.x<bounds.left||this.x>bounds.right))this.x=x+(x>(bounds.left+bounds.right)/2?-this.gap:this.gap)
  this.y=y
  this.dir=dir
  this.moving=false
  this.time=0
  this.trail=[{x:this.x,y:this.y},{x,y}]
  this.turn=1
 }
 update(player,dt,bounds) {
  const {x,y}=player
  const path=this.trail,last=path[path.length-1]
  const dist=Math.hypot(x-last.x,y-last.y)
  if(dist>this.gap*4){this.reset(player,bounds);return this.update(player,0,bounds)}
  if(dist>=.5)path.push({x,y})
  let rest=this.gap,tx=x,ty=y
  for(let i=path.length-2;i>=0;i--){
   const dx=path[i].x-tx,dy=path[i].y-ty,D=Math.hypot(dx,dy)
   const r=Math.min(1,rest/(D||1))
   tx+=dx*r;ty+=dy*r;rest-=D
   if(rest<=0){path.splice(0,i);break}
  }
  // Turn around the player instead of taking a shortcut through the sprite.
  const angle=Math.atan2(this.y-y,this.x-x)
  let target=Math.atan2(ty-y,tx-x)
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
  const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
  const restrict=(X,Y)=>bounds?[clamp(X,bounds.left,bounds.right),clamp(Y,bounds.top,bounds.bottom)]:[X,Y]
  if(Math.hypot(tx-x,ty-y)<3)target=angle
  const radius=Math.max(31,Math.hypot(tx-x,ty-y))
  let delta=wrap(target-angle)
  if(Math.abs(delta)>3.08)delta=this.turn*Math.abs(delta)
  else if(Math.abs(delta)>.1)this.turn=Math.sign(delta)
  const seconds=Math.min(.1,Math.max(dt,0))
  const stride=seconds*115
  const heading=angle+clamp(delta,-seconds*4,seconds*4)
  const [gx,gy]=restrict(x+radius*Math.cos(heading),y+radius*Math.sin(heading))
  const D=Math.hypot(gx-this.x,gy-this.y)
  const s=Math.min(1,stride/(D||1))
  let [X,Y]=restrict(this.x+(gx-this.x)*s,this.y+(gy-this.y)*s)
  if(Math.hypot(X-x,Y-y)<29){
   // At a wall choose the closest free point around the player.
   let cost=Infinity
   for(let i=0;i<96;i++){
    const a=heading+i*Math.PI/48
    const [u,v]=restrict(x+30*Math.cos(a),y+30*Math.sin(a))
    if(Math.hypot(u-x,v-y)<29)continue
    const d=Math.hypot(u-this.x,v-this.y)+.6*Math.hypot(u-gx,v-gy)
    if(d<cost){cost=d;X=u;Y=v}
   }
  }
  const dx=X-this.x,dy=Y-this.y
  this.x=X;this.y=Y
  const moving=Math.hypot(dx,dy)>.01
  if(moving)this.dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:1:dy>0?0:3
  if(moving!==this.moving)this.time=0
  this.moving=moving
  this.time+=seconds
  return this
 }
 get frame(){return Math.floor(this.time*(this.moving?11:4))%8}
}
