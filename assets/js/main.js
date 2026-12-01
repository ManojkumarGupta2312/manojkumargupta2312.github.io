// Progressive enhancement: site remains readable if JS is disabled.
(()=>{'use strict';
 const menu=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav-links');
 if(menu&&nav){const close=()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')};menu.addEventListener('click',()=>{let isOpen=!nav.classList.contains('is-open');nav.classList.toggle('is-open',isOpen);menu.setAttribute('aria-expanded',String(isOpen));menu.setAttribute('aria-label',isOpen?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close()})}
 const year=document.querySelector('#copyright-year');if(year)year.textContent=String(new Date().getFullYear());
 const videos=[...document.querySelectorAll('video')];videos.forEach(v=>v.addEventListener('play',()=>{for(const other of videos)if(other!==v&&!other.paused)other.pause()}));
 const dlg=document.querySelector('#image-viewer');if(dlg&&typeof dlg.showModal==='function'){const target=dlg.querySelector('img'),caption=dlg.querySelector('.viewer-caption');document.querySelectorAll('.image-media .media-frame img').forEach(img=>{img.setAttribute('tabindex','0');img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge '+img.alt);function open(){target.src=img.currentSrc||img.src;target.alt=img.alt;caption.textContent=img.closest('figure').querySelector('figcaption')?.textContent||img.alt;dlg.showModal()}img.addEventListener('click',open);img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});dlg.querySelector('.viewer-close').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}
 if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const els=[...document.querySelectorAll('.story-copy-inner,.chapter-heading,.discovery-tile')];const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}},{rootMargin:'0px 0px -15px 0px',threshold:.08});requestAnimationFrame(()=>{els.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight+40)el.classList.add('is-visible')});document.body.classList.add('reveal-ready');els.forEach(e=>observer.observe(e))})}

 // Remove native download affordances where supported; this does not secure publicly served files.
 videos.forEach(video=>{
   video.setAttribute('controlslist','nodownload');
   if(video.controlsList && typeof video.controlsList.add==='function'){
     video.controlsList.add('nodownload');
   }
 });
 const protectedTarget=(target)=>target instanceof Element && !!target.closest('.story-media .media-frame, .portrait, .image-viewer img');
 document.addEventListener('contextmenu',event=>{
   if(protectedTarget(event.target)) event.preventDefault();
 },true);
 document.addEventListener('dragstart',event=>{
   if((event.target instanceof Element) && event.target.matches('img, video') && protectedTarget(event.target)) event.preventDefault();
 },true);

})();