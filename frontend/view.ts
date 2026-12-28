import type {SiteData} from './data.ts'

export const esc=(value:string)=>String(value||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const lines=(value='')=>value.split('\n').map(line=>line.trim()).filter(Boolean)

export function view({boards,form}:SiteData){
 const info=boards.info?.[0],f=info?.fields??{},name=info?.title||'심리상담센터',phone=f.phone||''
 const slots:Record<string,string>={
  name:esc(name),phone:esc(phone),tel:esc(phone.replace(/[^\d+]/g,'')),address:esc(f.address),business:esc(f.business),hours:esc(f.hours),
  notice:esc(form?.description||''),
  tips:lines(f.notice).map(line=>`<li>${esc(line)}</li>`).join(''),
  thoughts:(boards.thoughts??[]).slice(0,6).map(t=>`<button type="button" data-reply="${esc(t.excerpt)}">${esc(t.title)}</button>`).join(''),
  areas:(boards.areas??[]).map(a=>`<li><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><p class="fee"><span>${esc(a.fields.time)}</span><b>${esc(a.fields.price)}</b></p></li>`).join(''),
  people:(boards.people??[]).map(p=>`<li><p class="license">${esc(p.fields.license)}</p><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p>${p.fields.days?`<p class="days">${esc(p.fields.days)}</p>`:''}</li>`).join(''),
  steps:(boards.steps??[]).map(s=>`<li><h3>${esc(s.title)}</h3><p>${esc(s.excerpt)}</p></li>`).join(''),
  secrets:(boards.secrets??[]).map(s=>`<div><dt>${esc(s.title)}</dt><dd>${esc(s.excerpt)}</dd></div>`).join(''),
 }
 const schema={'@type':'ProfessionalService',name,telephone:phone,description:'개인, 부부·커플, 청소년 상담과 심리검사를 하는 심리상담센터입니다.',address:{'@type':'PostalAddress',streetAddress:f.address||'',addressCountry:'KR'}}
 return {slots,schema}
}
