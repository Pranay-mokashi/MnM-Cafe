const q=document.getElementById('q'),btns=[...document.querySelectorAll('[data-f]')];let f='';
function run(){const s=q.value.trim().toLowerCase();let n=0;
document.querySelectorAll('.cat').forEach(c=>{const title=c.querySelector('h2').textContent.toLowerCase();let k=0;
c.querySelectorAll('li').forEach(li=>{const ok=(!f||li.dataset.k.split(" ").includes(f))&&(li.textContent.toLowerCase().includes(s)||title.includes(s));li.hidden=!ok;if(ok)k++});
c.hidden=!k;n+=k});document.getElementById('none').hidden=n>0}
q.addEventListener('input',run);btns.forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;btns.forEach(x=>x.setAttribute('aria-pressed',x===b));run()}));

fix alignment
