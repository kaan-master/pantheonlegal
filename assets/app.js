const header=document.querySelector('.site-header');
const nav=document.querySelector('.nav');
document.querySelector('.menu-toggle')?.addEventListener('click',()=>nav.classList.toggle('open'));
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>24));
document.body.classList.add('page-enter');setTimeout(()=>document.body.classList.remove('page-enter'),650);
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(a.origin!==location.origin||e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('page-leave');setTimeout(()=>location.href=a.href,380)}));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const steps=[...document.querySelectorAll('.quiz-step')];
const progress=document.querySelector('.progress');let current=0;
function showStep(i){if(!steps.length)return;current=Math.max(0,Math.min(i,steps.length-1));steps.forEach((s,n)=>s.classList.toggle('active',n===current));if(progress)progress.style.width=((current+1)/steps.length*100)+'%';document.querySelector('.step-count')&&(document.querySelector('.step-count').textContent=`Stap ${current+1} van ${steps.length}`)}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>showStep(current+1)));
document.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',()=>showStep(current-1)));
document.querySelectorAll('.choice').forEach(c=>c.addEventListener('click',()=>{c.parentElement.querySelectorAll('.choice').forEach(x=>x.classList.remove('selected'));c.classList.add('selected');setTimeout(()=>showStep(current+1),180)}));
showStep(0);
