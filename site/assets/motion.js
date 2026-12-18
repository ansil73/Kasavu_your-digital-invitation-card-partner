// Pointer effects are local to the active surface. Touch movement never blocks scrolling.
(() => {
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 const scenes = document.querySelectorAll('[data-motion]');
 scenes.forEach(scene=>{
   let frame;
   scene.addEventListener('pointermove',event=>{
     if(reduce.matches || event.pointerType==='touch')return;
     cancelAnimationFrame(frame);
     frame=requestAnimationFrame(()=>{
       const rect=scene.getBoundingClientRect();
       const x=(event.clientX-rect.left)/rect.width-.5;
       const y=(event.clientY-rect.top)/rect.height-.5;
       scene.style.setProperty('--rx',(-y*15)+'deg');
       scene.style.setProperty('--ry',(x*21)+'deg');
       scene.style.setProperty('--glint',(50-x*85)+'%');
     });
   });
   scene.addEventListener('pointerleave',()=>{
     cancelAnimationFrame(frame);
     ['--rx','--ry','--glint'].forEach(key=>scene.style.removeProperty(key));
   });
 });
 if(reduce.matches)return;
 document.querySelectorAll('.dust').forEach(field=>{
   for(let i=0;i<26;i++){
     const dot=document.createElement('b');
     dot.style.cssText=`--x:${(i*37)%99}%;--y:${(i*67)%112}%;--size:${1+i%3}px;--duration:${6+i%7}s;--delay:-${i*2.7}s`;
     field.append(dot);
   }
 });
 if('IntersectionObserver' in window){
   const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
     if(!isIntersecting)return;
     target.classList.add('arrive');
     reveal.unobserve(target);
   }),{threshold:.04});
   document.querySelectorAll('[data-enter]').forEach(node=>reveal.observe(node));
 }
})();
