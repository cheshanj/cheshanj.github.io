const theme=document.querySelector('#theme'), menu=document.querySelector('#menu'), nav=document.querySelector('nav')
function mode(dark){
 document.body.classList.toggle('dark',dark)
 theme.setAttribute('aria-pressed',dark)
 theme.textContent=dark?'☀':'☾'
}
try{mode(localStorage.theme==='dark')}catch{}
theme.onclick=()=>{
 mode(!document.body.classList.contains('dark'))
 try{localStorage.theme=document.body.className}catch{}
}
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.onkeydown=e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}}

const cv=document.querySelector('dialog'), detail=document.querySelector('#detail')
for(const trigger of document.querySelectorAll('#preview,.cvlink')){
 trigger.onclick=e=>{
  e.preventDefault()
  const frame=cv.querySelector('iframe')
  if(!frame.hasAttribute('src')) frame.src='resume.html'
  cv.showModal()
 }
}
for(const dialog of [cv,detail]){
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclick=e=>{
  if(e.target!==dialog)return
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
 }
}
for(const tile of document.querySelectorAll('.tile')){
 tile.onclick=e=>{
  if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
  e.preventDefault()
  const inside=detail.querySelector('.inside')
  inside.replaceChildren(tile.nextElementSibling.content.cloneNode(true))
  detail.setAttribute('aria-label',tile.querySelector('h3').textContent)
  detail.showModal()
  inside.scrollTop=0
 }
}
const links=[...nav.querySelectorAll('a')]
const progress=document.querySelector('#progress')
function update(){
 const distance=document.documentElement.scrollHeight-innerHeight
 progress.style.transform='scaleX('+Math.min(1,scrollY/Math.max(distance,1))+')'
 const active=scrollY>=distance-2?links.at(-1):links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.32).pop()
 for(const a of links){
  if(a===active)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
update()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observer.unobserve(target)
   if(target.tagName!=='B'){target.classList.add('entered');continue}
   const value=Number(target.textContent),start=performance.now()
   function tick(now){
    const t=Math.min(1,(now-start)/650)
    target.textContent=Math.round(value*t)
    if(t<1)requestAnimationFrame(tick)
   }
   requestAnimationFrame(tick)
  }
 })
 document.querySelectorAll('section h2,.skills>div,.stats a:not(:last-child) b').forEach(el=>observer.observe(el))
}
