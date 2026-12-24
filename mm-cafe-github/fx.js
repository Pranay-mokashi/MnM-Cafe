(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// food circling the mascot: nearer items are bigger and pass in front
const scene=document.querySelector('.scene');
if(scene){const orbs=[...scene.querySelectorAll('.orb')];let a=0.6,last=0,seen=true;
  const draw=()=>{const r=scene.clientWidth*.38;orbs.forEach((o,i)=>{const t=a+i*Math.PI*2/orbs.length,d=Math.sin(t);
    o.style.transform=`translate(-50%,-50%) translate(${Math.cos(t)*r}px,${d*r*.42}px) scale(${1+d*.3}) rotate(${Math.cos(t)*9}deg)`;
    o.style.zIndex=d>0?3:1})};
  new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(scene);
  const loop=now=>{if(seen&&!calm.matches){a+=Math.min(now-last,50)*.0002;draw()}last=now;requestAnimationFrame(loop)};
  draw();addEventListener('resize',draw);requestAnimationFrame(loop)}
// cards tilt in 3D toward the finger or mouse
document.querySelectorAll('.card,.cat').forEach(c=>{const max=c.classList.contains('cat')?3:12;
  c.addEventListener('pointermove',e=>{if(calm.matches)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
    c.style.transform=`perspective(700px) rotateX(${-y*max}deg) rotateY(${x*max}deg)`});
  ['pointerleave','pointercancel','pointerup'].forEach(n=>c.addEventListener(n,()=>c.style.transform=''))});
})();
