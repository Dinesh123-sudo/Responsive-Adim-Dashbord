const nav=document.querySelector('nav')
const sidebar=document.querySelector('.sidebar-toggle')

sidebar.addEventListener('click',()=>{
    nav.classList.toggle("close")
})