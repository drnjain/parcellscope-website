/* The "How easy it is" demo: four tabs that auto-advance; clicking a tab, hovering or focusing the demo pauses it. */
(function(){
 const demo=document.querySelector('[data-demo]');if(!demo)return;
 const tabs=[...demo.querySelectorAll('[role="tab"]')],DUR=4500;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let i=0,timer=null,paused=still;
 demo.style.setProperty('--dur',DUR+'ms');
 function show(n,focus){
  i=(n+tabs.length)%tabs.length;
  tabs.forEach((t,k)=>{const on=k===i,p=document.getElementById(t.getAttribute('aria-controls'));
   t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;p.hidden=!on;});
  if(focus)tabs[i].focus();
  tabs.forEach(t=>t.classList.remove('run'));void demo.offsetWidth;if(!paused)tabs[i].classList.add('run');
  schedule();
 }
 function schedule(){clearTimeout(timer);if(!paused)timer=setTimeout(()=>show(i+1),DUR);}
 function pause(){paused=true;demo.classList.remove('playing');clearTimeout(timer);}
 tabs.forEach((t,k)=>{
  t.addEventListener('click',()=>{pause();show(k);});
  t.addEventListener('keydown',e=>{
   const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
   if(d){e.preventDefault();pause();show(i+d,true);}
  });
 });
 if(!still)demo.classList.add('playing');
 // only start playing once the demo is on screen
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!paused){show(0);io.disconnect();}})},{threshold:.4});
 io.observe(demo);
})();
