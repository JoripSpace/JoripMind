// 심리상담 화면 뒤의 물. 해가 떠 있는 물 위에서 시작해 모래 바닥까지 이어진다.
import {makeWater} from './water.js'
import {makeLife} from './life.js'
import {makeLetters} from './letters.js'

const MAX_PIXELS=4e6,REST=16 // REST: 손대지 않으면 멈추는 시간(초)
const INK='#12343a',FOAM='#f4efe2',SHALLOW='#93c4b9'
const root=document.documentElement,clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const font=size=>`500 ${size}px Hahmlet, serif`

async function start(){
 const canvas=document.querySelector('#scene'),ctx=canvas.getContext('2d'),hero=document.querySelector('#hero'),line=document.querySelector('.water')
 const crest=document.querySelector('#crest'),shore=document.querySelector('#apply'),rope=[...document.querySelectorAll('#rope li')]
 const buttons=[...document.querySelectorAll('#afloat button')]
 await Promise.race([document.fonts.load(font(26),buttons.map(b=>b.textContent).join('')),new Promise(done=>setTimeout(done,1500))]).catch(error=>console.error(error))
 const water=makeWater(),life=makeLife()
 let size={w:1,h:1},sea=0,heroEnd=0,sand={top:1e5,height:120,line:[]},knots=[],ratio=1,detail=1
 const ground=x=>{const at=clamp(x/size.w*48,0,47.99),i=at|0,l=sand.line;return sand.top+(l[i]+(l[i+1]-l[i])*(at-i))*sand.height/120}
 const letters=makeLetters(water,ground)
 {let j=0;const n=600,total=crest.getTotalLength(),points=[];for(let i=0;i<=n;i++){const p=crest.getPointAtLength(total*i/n);if(points.length&&p.x<points.at(-1).x)break;points.push(p)}
  for(let i=0;i<=48;i++){while(j<points.length-1&&points[j].x<i*30)j++;sand.line.push(points[j].y)}}

 let clock=0,touched=0,last=0,running=false,scroll=scrollY,drift=0,nudge=0,frames=[]
 const hand={x:-999,y:-999}
 let phrases=[],round=1
 const page=node=>node.getBoundingClientRect().top+scrollY

 function measure(){
  size={w:canvas.clientWidth||1,h:canvas.clientHeight||1}
  ratio=Math.max(Math.min(devicePixelRatio,1),Math.min(devicePixelRatio,2,Math.sqrt(MAX_PIXELS/(size.w*size.h)))*detail) // 글자가 흐려지지 않게 화면 픽셀보다 낮추지 않는다
  canvas.width=Math.round(size.w*ratio);canvas.height=Math.round(size.h*ratio)
  sea=page(line);heroEnd=page(hero)+hero.offsetHeight
  water.resize(size.w,sea)
  const box=crest.ownerSVGElement.getBoundingClientRect();sand={...sand,top:box.top+scrollY,height:box.height}
  knots=rope.map(li=>({x:li.parentElement.getBoundingClientRect().left+1,y:page(li)+20}))
  const big=size.w>900?27:23
  ctx.font=font(big)
  let at=0
  phrases=buttons.map((button,i)=>{
   const chars=[];let dx=0
   for(const ch of button.textContent){const w=ctx.measureText(ch).width-big*.04;chars.push({ch,dx:dx+w/2});dx+=w}
   button.style.width=dx+'px'
   const phrase={chars,width:dx,at,big,shown:phrases[i]?.shown??1,back:phrases[i]?.back??0};at+=dx+big*2.6
   return phrase
  })
  round=Math.max(at,size.w+260)
  if(round>at)phrases.forEach((p,i)=>{p.at+=(round-at)/phrases.length*i})
  wake()
 }
 const place=p=>((p.at+drift)%round+round)%round-200
 function wake(){touched=clock;if(!running&&!document.hidden){running=true;last=performance.now();requestAnimationFrame(frame)}}

 function letgo({index,text}){
  if(text!==undefined){
   const big=size.w>900?34:27
   document.fonts.load(font(big),text).catch(error=>console.error(error)).then(()=>{
    ctx.font=font(big)
    const wide=[...text].map(ch=>ctx.measureText(ch).width-1.5),total=wide.reduce((a,b)=>a+b,0),fit=Math.min(1,(size.w-40)/total)
    let x=size.w/2-total*fit/2
    // 떨어질 자리에 떠 있던 말은 잠시 비켜 준다.
    for(const p of phrases){const left=place(p);if(left<x+total*fit+30&&left+p.width>x-30)p.back=clock+5.5}
    letters.add([...text].map((ch,i)=>{const at=x+wide[i]*fit/2;x+=wide[i]*fit;return {ch,x:at,y:sea-Math.min(260,sea*.6),size:big*Math.max(.62,fit),mode:'fall',wait:i*.055+Math.random()*.05}}).filter(l=>l.ch.trim()))
    wake()
   })
  }else{
   const p=phrases[index];if(!p||p.shown<.5)return
   const x=place(p)
   letters.add(p.chars.filter(c=>c.ch.trim()).map(c=>({ch:c.ch,x:x+c.dx,y:sea,size:p.big,wait:.1+Math.random()*1.3})))
   water.push(x+p.width/2,3.4,5)
   p.shown=0;p.back=clock+7
  }
  wake()
 }

 function advance(dt){
  water.step(dt)
  const near=buttons.some(b=>b.matches(':hover'))
  drift+=(near?0:13)*dt+nudge*Math.min(1,dt*5);nudge*=1-Math.min(1,dt*5)
  for(const p of phrases)p.shown=clamp(p.shown+(clock>p.back?.6:-3)*dt,0,1)
  letters.step(dt,clock,size,scroll)
  life.step(dt,clock,size,hand,sea-scroll)
 }

 function surface(fn,color,bottom){
  ctx.beginPath();ctx.moveTo(-10,bottom)
  for(let x=-10;x<=size.w+18;x+=9)ctx.lineTo(x,fn(x)-scroll)
  ctx.lineTo(size.w+20,bottom);ctx.closePath();ctx.fillStyle=color;ctx.fill()
 }
 function draw(){
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,size.w,size.h)
  const top=sea-scroll
  if(top>-60&&top<size.h+40){
   ctx.globalAlpha=.55;surface(water.behind,'#a9cfc3',top+24);ctx.globalAlpha=1
   surface(water.at.bind(water),SHALLOW,top+40)
   ctx.beginPath();for(let x=-10;x<=size.w+18;x+=9)ctx.lineTo(x,water.at(x)-scroll+1)
   ctx.strokeStyle='rgba(255,249,235,.85)';ctx.lineWidth=2;ctx.stroke()
   // 물에 비친 해
   const sun=size.w>900?size.w*.87-Math.min(size.w*.13,size.h*.22):size.w-113
   ctx.fillStyle='#fbd3ae'
   for(let i=0;i<7;i++){const w=(92-i*11)*(1+.25*Math.sin(clock*1.5+i*2)),y=top+20+i*13;ctx.globalAlpha=.75-i*.09;ctx.beginPath();ctx.ellipse(sun+Math.sin(clock*1.1+i*1.7)*9,y,w,2.4,0,0,7);ctx.fill()}
   ctx.globalAlpha=1
  }
  life.rays(ctx,clock,size,top+14,Math.max(0,scroll-heroEnd*.4))
  life.draw(ctx,clock,size,scroll,top)
  if(top>-60&&top<size.h+60){
   ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillStyle=INK
   phrases.forEach((p,i)=>{
    const x=place(p),mid=water.at(x+p.width/2)
    buttons[i].style.transform=`translate(${x}px,${mid-42}px)`
    if(x>size.w||x+p.width<0||p.shown<=0)return
    ctx.font=font(p.big);ctx.globalAlpha=p.shown
    for(const c of p.chars){const cx=x+c.dx;ctx.save();ctx.translate(cx,water.at(cx)-6-scroll);ctx.rotate(Math.atan(water.slope(cx)));ctx.fillText(c.ch,0,0);ctx.restore()}
   })
   ctx.globalAlpha=1
  }
  if(knots.length&&knots[0].y-scroll<size.h+200&&knots.at(-1).y-scroll>-200){
   const sway=y=>Math.sin(clock*.6+y*.006)*13,first=knots[0].y-150,end=knots.at(-1).y+90,x=knots[0].x
   ctx.beginPath();for(let y=first;y<=end;y+=14)ctx.lineTo(x+sway(y),y-scroll)
   ctx.strokeStyle='#e6d6b8';ctx.lineWidth=3;ctx.stroke()
   ctx.fillStyle='#e6d6b8';for(const k of knots){ctx.beginPath();ctx.ellipse(x+sway(k.y),k.y-scroll,10,8,Math.sin(clock*.6+k.y)*.3,0,7);ctx.fill()}
  }
  if(scroll>heroEnd&&hand.x>-900){
   const lamp=ctx.createRadialGradient(hand.x,hand.y,0,hand.x,hand.y,280)
   lamp.addColorStop(0,'rgba(196,236,226,.15)');lamp.addColorStop(1,'rgba(196,236,226,0)');ctx.fillStyle=lamp;ctx.fillRect(hand.x-280,hand.y-280,560,560)
  }
  letters.draw(ctx,font,scroll,size,INK,FOAM)
 }
 function frame(time){
  if(document.hidden){running=false;return}
  const dt=clamp((time-last)/1000,.001,.05);last=time;clock+=dt
  tune(dt);advance(dt);draw()
  if(clock-touched>REST&&!letters.busy()){running=false;return}
  requestAnimationFrame(frame)
 }
 // 느린 기기에서는 해상도를 낮춘다.
 function tune(dt){
  if(!frames)return
  frames.push(dt)
  if(frames.length<60)return
  const usual=frames.slice(15).sort((a,b)=>a-b)[(frames.length-15)>>1]
  if(usual<.024||detail<.6){frames=null;return}
  detail*=.72;frames=[];measure()
 }

 addEventListener('letgo',event=>letgo(event.detail))
 addEventListener('scroll',()=>{life.scroll(scrollY-scroll);scroll=scrollY;wake()},{passive:true})
 addEventListener('pointermove',event=>{
  const y=event.clientY+scroll,before=hand.y+scroll,x=event.clientX,line=water.at(x)
  if(event.pointerType==='mouse'){
   if((before-line)*(y-line)<0||Math.abs(y-line)<26)water.push(x,clamp((y-before)*.09+Math.abs(x-hand.x)*.012,-3,3),2)
   hand.x=x;hand.y=event.clientY
  }
  wake()
 },{passive:true})
 addEventListener('pointerdown',event=>{const y=event.clientY+scroll;if(Math.abs(y-water.at(event.clientX))<60)water.push(event.clientX,4,3);wake()},{passive:true})
 buttons.forEach((button,i)=>button.addEventListener('focus',()=>{
  if(!button.matches(':focus-visible'))return
  nudge=size.w/2-phrases[i].width/2-place(phrases[i]);wake()
 }))
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()})
 new ResizeObserver(measure).observe(document.body);addEventListener('resize',measure)
 measure()
}
if(root.classList.contains('live'))start().catch(error=>{console.error(error);root.classList.remove('live')})
