// 글자: 물 위에 떠 있다가 하나씩 풀려 가라앉는다. 문서 좌표로 움직여서 내려가는 화면을 따라오고, 모래에 닿으면 쉰다.
const LIMIT=260,clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
export function makeLetters(water,ground){
 let list=[],drops=[]
 const splash=(x,force)=>{
  water.push(x,force,2)
  const y=water.at(x)
  for(let i=0;i<7;i++)drops.push({x:x+(Math.random()-.5)*12,y,vx:(Math.random()-.5)*150,vy:-90-Math.random()*190,r:1.2+Math.random()*2})
 }
 return {
  busy:()=>drops.length>0||list.some(l=>l.mode!=='rest'&&!l.waiting),
  add(items){
   list=[...list,...items.map(item=>({rot:0,vx:0,vy:0,vr:0,seed:Math.random()*40,to:Math.random(),mode:'float',wait:0,waiting:false,...item}))]
   if(list.length>LIMIT)list=list.slice(-LIMIT)
  },
  step(dt,t,size,scroll){
   for(const d of drops){d.vy+=620*dt;d.x+=d.vx*dt;d.y+=d.vy*dt}
   drops=drops.filter(d=>d.vy<0||d.y<water.at(d.x))
   for(const l of list){
    if(l.mode==='fall'){
     if((l.wait-=dt)>0)continue
     l.vy+=900*dt;l.y+=l.vy*dt
     if(l.y>=water.at(l.x)-5){splash(l.x,l.vy*.0042);l.mode='float';l.wait=1.5+Math.random()*1.4}
    }else if(l.mode==='float'){
     l.y=water.at(l.x)-5;l.rot=Math.atan(water.slope(l.x))
     if((l.wait-=dt)<=0){l.mode='sink';l.vy=6;l.vr=(Math.random()-.5)*1.4;water.push(l.x,1.4,1)}
    }else if(l.mode==='sink'){
     const above=scroll+size.h*(.1+l.seed*.013)-l.y,ahead=l.y-(scroll+size.h*1.02),floor=ground(l.x)-l.size*.42,deep=l.y>water.at(l.x)+260
     l.waiting=ahead>0&&l.y<floor-4
     if(l.waiting)continue
     const goal=(30+l.seed*.6)+(above>0?above*2.2:0)
     l.vy+=(goal-l.vy)*Math.min(1,dt*2.4)
     l.x+=(Math.sin(t*.9+l.seed)*17+(deep?clamp((size.w*(.04+.92*l.to)-l.x)*.5,-70,70):0))*dt;l.y+=l.vy*dt
     l.rot+=(Math.sin(t*.7+l.seed*2)*.5+l.vr*.4)*dt
     l.x=clamp(l.x,12,size.w-12)
     if(l.y>=floor){l.y=floor;l.mode='rest';l.waiting=false}
    }else{l.y=ground(l.x)-l.size*.42;l.rot*=1-Math.min(1,dt*.5)}
   }
  },
  draw(ctx,font,scroll,size,ink,foam){
   ctx.textAlign='center';ctx.textBaseline='alphabetic'
   for(const l of list){
    const y=l.y-scroll
    if(y<-40||y>size.h+40||l.mode==='fall'&&l.wait>0)continue
    const dry=l.mode==='fall'||l.mode==='float',deep=Math.min(1,Math.max(0,(l.y-water.at(l.x))/200))
    ctx.save();ctx.translate(l.x,y);ctx.rotate(l.rot)
    ctx.font=font(l.size);ctx.fillStyle=dry?ink:foam;ctx.globalAlpha=dry?1:l.mode==='rest'?.95:.95-.55*deep
    ctx.fillText(l.ch,0,0);ctx.restore()
   }
   ctx.fillStyle=foam;ctx.globalAlpha=.9
   for(const d of drops){ctx.beginPath();ctx.arc(d.x,d.y-scroll,d.r,0,7);ctx.fill()}
   ctx.globalAlpha=1
  },
 }
}
