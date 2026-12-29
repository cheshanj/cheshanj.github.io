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
const choices=document.querySelectorAll('.choices button')
choices.forEach((btn,i)=>btn.onclick=()=>{
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 document.querySelectorAll('article').forEach((a,j)=>a.hidden=i!==j)
})

const cv=document.querySelector('dialog')
document.querySelector('#preview').onclick=e=>{
 e.preventDefault()
 const frame=cv.querySelector('iframe')
 if(!frame.hasAttribute('src')) frame.src='resume.html'
 cv.showModal()
}
cv.querySelector('button').onclick=()=>cv.close()
cv.onclick=e=>{
 if(e.target!==cv)return
 const r=cv.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cv.close()
}
