// 물속: 빛줄기, 떠다니는 알갱이, 손을 피해 다니는 물고기 떼. 모두 화면 좌표로 움직인다.
const TAU=Math.PI*2
export function makeLife(){
 const dust=Array.from({length:54},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.7,s:Math.random()}))
 const fish=Array.from({length:16},(_,i)=>({x:-200,y:300,vx:40,vy:0,lag:i*.13,off:[(Math.random()-.5)*170,(Math.random()-.5)*110],size:.95+Math.random()*.75,beat:Math.random()*TAU}))
 return {
  scroll(dy){for(const f of fish)f.y-=dy*.55},
  step(dt,t,size,hand,top){
   const roof=Math.max(0,top)+70,room=Math.max(120,size.h-roof)
   for(const f of fish){
    const k=t*.13-f.lag*.12,tx=size.w*(.5+.62*Math.sin(k))+f.off[0],ty=roof+room*(.52+.34*Math.sin(k*1.7+1))+f.off[1]*Math.min(1,room/600)
    let ax=(tx-f.x)*.55-f.vx*.75,ay=(ty-f.y)*.55-f.vy*.9
    const dx=f.x-hand.x,dy=f.y-hand.y,d=Math.hypot(dx,dy)||1
    if(d<170){const push=(170-d)*9/d;ax+=dx*push;ay+=dy*push}
    f.vx+=ax*dt;f.vy+=ay*dt
    const v=Math.hypot(f.vx,f.vy),max=360;if(v>max){f.vx*=max/v;f.vy*=max/v}
    f.x+=f.vx*dt;f.y+=f.vy*dt;f.beat+=dt*(5+v*.05)
   }
  },
  rays(ctx,t,size,top,depth){
   const strength=Math.max(0,1-depth/1900)
   if(!strength||top>size.h)return
   ctx.save();ctx.globalCompositeOperation='lighter'
   const from=Math.max(top,-200),beam=ctx.createLinearGradient(0,from,0,from+size.h*1.05)
   beam.addColorStop(0,'rgba(255,236,196,0)');beam.addColorStop(.16,`rgba(255,236,196,${.075*strength})`);beam.addColorStop(1,'rgba(255,236,196,0)')
   ctx.fillStyle=beam
   for(let i=0;i<5;i++){
    const x=size.w*(.12+i*.2)+Math.sin(t*.21+i*1.9)*70,w=34+26*Math.sin(t*.33+i*2.3)+i*7,lean=-size.h*.28
    ctx.globalAlpha=.55+.45*Math.sin(t*.4+i*1.3)
    // 폭이 다른 세 겹을 겹쳐 가장자리를 부드럽게 한다.
    for(let s=1;s<4;s++){const a=w*s*.36,b=w*s*.85;ctx.beginPath();ctx.moveTo(x-a,from);ctx.lineTo(x+a,from);ctx.lineTo(x+b+lean,from+size.h*1.1);ctx.lineTo(x-b+lean,from+size.h*1.1);ctx.fill()}
   }
   ctx.restore()
  },
  draw(ctx,t,size,scroll,top){
   ctx.fillStyle='#e9f5ee'
   for(const d of dust){
    const y=((d.y*size.h+t*(3+d.s*7)-scroll*(.25+d.s*.5))%size.h+size.h)%size.h
    if(y<top+24)continue
    ctx.globalAlpha=.18+.4*d.s
    ctx.beginPath();ctx.arc(((d.x*size.w+Math.sin(t*.3+d.s*30)*24)%size.w+size.w)%size.w,y,d.r,0,TAU);ctx.fill()
   }
   {
    ctx.fillStyle='#f6d9b4'
    for(const f of fish){
     if(f.y<top+30)continue
     const wag=Math.sin(f.beat)*3.2
     ctx.save();ctx.globalAlpha=(size.w>900?.82:.5)*Math.min(1,(f.y-top-30)/50);ctx.translate(f.x,f.y);ctx.rotate(Math.atan2(f.vy,f.vx));const s=f.size*(size.w>900?1:.72);ctx.scale(s,s)
     ctx.beginPath();ctx.moveTo(15,0);ctx.quadraticCurveTo(4,-6.5,-9,-wag*.25);ctx.lineTo(-18,-6+wag);ctx.quadraticCurveTo(-14,wag*.7,-18,6+wag);ctx.lineTo(-9,wag*-.25);ctx.quadraticCurveTo(4,6.5,15,0);ctx.fill()
     ctx.restore()
    }
   }
   ctx.globalAlpha=1
  },
 }
}
