// 물결: 잔잔한 파도에 용수철 기둥을 더해, 건드린 자리가 옆으로 퍼진다.
const GAP=14
export function makeWater(){
 let height=new Float32Array(2),speed=new Float32Array(2),level=0,clock=0
 const swell=(x,t)=>Math.sin(x*.0052+t*.8)*8+Math.sin(x*.0125-t*1.15)*4+Math.sin(x*.031+t*1.7)*1.4
 const spring=x=>{const at=Math.min(height.length-1.001,Math.max(0,x/GAP)),i=at|0;return height[i]+(height[i+1]-height[i])*(at-i)}
 return {
  resize(width,line){level=line;const n=Math.ceil(width/GAP)+2;if(n!==height.length){height=new Float32Array(n);speed=new Float32Array(n)}},
  push(x,force,radius=2){
   const mid=Math.round(x/GAP)
   for(let i=mid-radius*2;i<=mid+radius*2;i++)if(i>=0&&i<speed.length)speed[i]+=force*Math.exp(-(((i-mid)/radius)**2))
  },
  step(dt){
   clock+=dt
   const k=dt*60
   for(let pass=0;pass<2;pass++){
    for(let i=0;i<height.length;i++){
     const left=height[Math.max(0,i-1)],right=height[Math.min(height.length-1,i+1)]
     speed[i]=(speed[i]+((left+right-2*height[i])*.16-height[i]*.006)*k*.5)*(1-.011*k)
    }
    for(let i=0;i<height.length;i++)height[i]+=speed[i]*k*.5
   }
  },
  at:x=>level+swell(x,clock)+spring(x),
  behind:x=>level-9+Math.sin(x*.0068-clock*.55+2)*8+Math.sin(x*.017+clock*.8)*3+spring(x)*.35,
  slope(x){return (this.at(x+7)-this.at(x-7))/14},
 }
}
