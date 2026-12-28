const $=(s,root=document)=>root.querySelector(s)
const $$=(s,root=document)=>[...root.querySelectorAll(s)]
const site=(()=>{try{return JSON.parse($('#site-data').textContent)}catch(error){console.error(error);return {boards:{},form:null}}})()

function el(tag,props={},...children){
 const node=document.createElement(tag)
 for(const [key,value] of Object.entries(props)){
  if(key in node)node[key]=value
  else node.setAttribute(key,value)
 }
 node.append(...children.filter(child=>child!=null))
 return node
}

// 신청 양식: 항목은 관리자에서 바꾼 그대로 그린다.
const choose=(()=>{
 const form=$('#form'),notice=$('#notice'),result=$('#result'),data=site.form
 if(!data){notice.textContent='지금은 온라인 신청을 받지 않습니다. 전화로 문의해 주세요.';return ()=>{}}
 const name=field=>field.label+(field.required?'':' (선택)')
 const pickers=new Map()
 const picker=field=>{
  const hidden=el('input',{type:'hidden',name:field.key})
  const buttons=field.options.map(option=>el('button',{type:'button','aria-pressed':'false',textContent:option,onclick:()=>set(hidden.value===option&&!field.required?'':option)}))
  const set=value=>{hidden.value=value;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===value)));form.dispatchEvent(new Event('input'))}
  pickers.set(field.key,value=>{if(field.options.includes(value))set(value)})
  return el('div',{className:'pick',role:'group','aria-label':field.label},el('span',{textContent:name(field)}),el('div',{},...buttons),hidden)
 }
 const text=field=>{
  const input=el(field.type==='textarea'?'textarea':'input',{name:field.key,required:field.required})
  if(field.type==='textarea')input.rows=3
  else input.type=field.type
  return el('label',{className:field.type==='textarea'?'write wide':'write'},el('span',{textContent:name(field)}),input)
 }
 $('#fields').replaceChildren(...data.fields.map(field=>field.type==='select'?picker(field):text(field)))
 $('#consent+span').textContent=data.consentText
 form.hidden=false
 let key=crypto.randomUUID()
 form.addEventListener('input',()=>{key=crypto.randomUUID();result.textContent=''})
 form.addEventListener('submit',async event=>{
  event.preventDefault()
  const values=Object.fromEntries(new FormData(form))
  const missing=data.fields.find(field=>field.type==='select'&&field.required&&!values[field.key])
  if(missing){result.textContent=`'${missing.label}'에서 하나를 골라 주세요.`;return}
  const button=$('button[type=submit]',form)
  button.disabled=true
  result.textContent='보내는 중입니다.'
  try{
   const res=await fetch('/api/cms/v1/forms/consultation/submissions',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify({version:data.version,consent:$('#consent').checked,values})})
   if(!res.ok||!(await res.json()).ok)throw Error('submit '+res.status)
   form.reset()
   $$('.pick input',form).forEach(input=>{input.value=''})
   $$('.pick button',form).forEach(b=>b.setAttribute('aria-pressed','false'))
   key=crypto.randomUUID()
   result.textContent=form.dataset.done
  }catch(error){
   console.error(error)
   result.textContent='접수됐는지 확인하지 못했습니다. 내용을 확인하고 다시 보내 주세요.'
  }finally{button.disabled=false}
 })
 return (field,value)=>pickers.get(field)?.(value)
})()

// 물 위의 말을 누르거나 직접 적으면 답이 나오고, 글자는 scene이 가라앉힌다. 적은 말은 서버로 보내지 않는다.
const say=$('#say'),word=$('#word'),reply=$('#reply'),floats=$$('#afloat button')
const LEFT='여기에 두고 가셔도 됩니다. 누군가와 함께 들여다보고 싶어지면 그때 말을 걸어 주세요.'
const URGENT=/죽고|죽을|죽었으면|자살|자해|사라지고|살기\s*싫|끝내고\s*싶/
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('live')
$('script[src^="/scene.js"]')?.addEventListener('error',()=>document.documentElement.classList.remove('live'))
function answer(text,urgent=false){
 reply.hidden=true
 $('p',reply).textContent=text
 const link=$('a',reply)
 link.href=urgent?'tel:109':'#apply';link.textContent=urgent?'109로 전화하기':'상담 신청하기'
 requestAnimationFrame(()=>{reply.hidden=false})
}
floats.forEach((button,index)=>button.addEventListener('click',()=>{
 answer(button.dataset.reply)
 dispatchEvent(new CustomEvent('letgo',{detail:{index}}))
}))
say.addEventListener('submit',event=>{
 event.preventDefault()
 const text=word.value.trim()
 if(!text)return
 const urgent=URGENT.test(text)
 answer(urgent?'그만큼 힘드셨군요. 혼자 견디지 않으셔도 됩니다. 지금 바로 이야기할 수 있는 곳이 24시간 열려 있습니다.':LEFT,urgent)
 dispatchEvent(new CustomEvent('letgo',{detail:{text}}))
 word.value='';word.blur()
})
