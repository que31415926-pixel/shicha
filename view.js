'use strict';
const one=(q,r=document)=>r.querySelector(q),all=(q,r=document)=>Array.from(r.querySelectorAll(q))
one('#print').onclick=()=>window.print()
for(const list of all('.listing')){
 const rows=all('[data-tags]',list),size=Number(list.dataset.size),q=one('input',list),filters=all('select',list)
 let page=0
 function draw(){
  const text=q.value.trim().toLowerCase(),items=rows.filter(r=>filters.every(f=>!f.value||r.dataset.tags.split('|').includes(f.value))&&r.textContent.toLowerCase().includes(text))
  const pages=Math.ceil(items.length/size)
  rows.forEach(r=>r.hidden=true)
  items.slice(page*size,(page+1)*size).forEach(r=>r.hidden=false)
  one('.pages span',list).textContent=items.length?'共 '+items.length+' 条　'+(page+1)+' / '+pages:'无匹配记录，请调整筛选条件'
  all('[data-move]',list).forEach(b=>b.disabled=Number(b.dataset.move)>0?page+1>=pages:page===0)
 }
 q.value=new URLSearchParams(location.search).get('q')||''
 if(location.search.includes('recent=1')&&filters.length===3)filters[2].value='近24h入库';for(const f of [q,...filters])f.oninput=()=>{page=0;draw()}
 all('[data-move]',list).forEach(b=>b.onclick=()=>{page+=Number(b.dataset.move);draw();list.scrollIntoView({block:'start'})})
 function openRow(){const el=document.getElementById(location.hash.slice(1));if(rows.includes(el)){q.value='';filters.forEach(f=>f.value='');page=Math.floor(rows.indexOf(el)/size);el.open=true;draw();requestAnimationFrame(()=>el.scrollIntoView({block:'center'}))}else draw()}
 openRow();window.addEventListener('hashchange',openRow)
}
for(const plot of all('.plot')){
 const s=one('select',plot),points=all('.hit',plot)
 const focus=()=>points.forEach((p,i)=>p.classList.toggle('focus',i===s.selectedIndex))
  const slider=document.createElement('input')
 slider.type='range';slider.min=0;slider.max=points.length-1;slider.value=slider.max
 slider.setAttribute('aria-label','沿曲线逐点查看')
 slider.style.cssText='width:93%;margin:4px 1% 4px 6%;padding:0;accent-color:#078775'
 one('.axis',plot).before(slider)
 const sync=()=>{slider.value=s.selectedIndex;focus()}
 slider.oninput=()=>{s.selectedIndex=Number(slider.value);focus()}
 s.onchange=sync;s.selectedIndex=points.length-1;sync()
 points.forEach((p,i)=>p.onpointerenter=p.onclick=()=>{s.selectedIndex=i;sync()})
}
const menu=one('#runs')
if(menu){
 for(const run of all('.run')){
  const buttons=all('[data-plan]',run)
  buttons.forEach((b,i)=>b.onclick=()=>{
   buttons.forEach(e=>e.setAttribute('aria-pressed',e===b?'true':'false'))
   all('.desc',run).forEach((e,j)=>e.hidden=i!==j)
   all('.line',run).forEach((e,j)=>{e.style.opacity=!j||j===i+1?1:.28;e.style.strokeWidth=j===i+1?4:2})
  })
  buttons[0].click()
 }
 function show(){
  menu.value=all('option',menu).some(o=>o.value===location.hash.slice(1))?location.hash.slice(1):'run0'
  all('.run').forEach(r=>r.hidden=r.id!==menu.value)
 }
 menu.onchange=()=>{history.replaceState(null,'','#'+menu.value);show()}
 window.addEventListener('hashchange',show);show()
}

if(one('#cut')){
 let choice=1
 function compare(){
  const i=Number(one('#cut').value)
  all('.compare').forEach(p=>p.hidden=p.id!=='p'+i+'-'+choice)
  all('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.choice)===choice))
  all('.raw span').forEach((s,j)=>s.hidden=j>i+3)
 }
 all('[data-choice]').forEach(b=>b.onclick=()=>{choice=Number(b.dataset.choice);compare()})
 one('#cut').onchange=compare
 compare()
}
if(one('#cut')&&/^#run\d+$/.test(location.hash))location.replace('replay.html'+location.hash)

function openTarget(){const el=document.getElementById(location.hash.slice(1));if(el?.matches('details.fold')){el.open=true;el.scrollIntoView()}}
openTarget();window.addEventListener('hashchange',openTarget)
