// Academic research portfolio: intersection-controlled, silent looping video playback.
(()=>{'use strict';
 const menu=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav-links');
 if(menu&&nav){
   const close=()=>{nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')};
   menu.addEventListener('click',()=>{const opened=!nav.classList.contains('is-open');nav.classList.toggle('is-open',opened);menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Close navigation':'Open navigation')});
   nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
   document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
   document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close()});
 }
 const year=document.querySelector('#copyright-year');if(year)year.textContent=String(new Date().getFullYear());
 const videos=[...document.querySelectorAll('video[data-scroll-autoplay]')];
 let current=null;
 const ratios=new Map(videos.map(v=>[v,0]));
 // Muted inline playback is required by Safari, Chrome and most other browsers for hands-free autoplay.
 videos.forEach(v=>{
   v.muted=true; v.defaultMuted=true; v.loop=true; v.playsInline=true;v.controls=false;
   v.setAttribute('controlslist','nodownload nofullscreen noremoteplayback');
   v.setAttribute('disablepictureinpicture','');
   v.setAttribute('disableremoteplayback','');
 });
 function resetVideo(v){
   v.pause();
   try{if(v.readyState>0 || v.currentTime>0)v.currentTime=0}catch(_e){}
 }
 function syncPlayback(){
   let next=null,max=0;
   if(!document.hidden){
     for(const [video,ratio] of ratios){if(ratio>max){max=ratio;next=video}}
     // The recording starts only once a meaningful part of it occupies the viewport.
     if(max<0.32)next=null;
   }
   if(current && current!==next){resetVideo(current)}
   // Only one of the five recordings can run at a time.
   for(const v of videos){if(v!==next && v!==current && (!v.paused || v.currentTime>0))resetVideo(v)}
   if(next && next!==current){
     // On re-entry, start from the beginning. Looping is handled by the media element.
     try{next.currentTime=0}catch(_e){}
     const attempt=next.play();
     if(attempt && typeof attempt.catch==='function')attempt.catch(()=>{});
   }
   current=next;
 }
 function recalculateRatios(){
   const viewportH=window.innerHeight || document.documentElement.clientHeight;
   for(const video of videos){
     const r=video.getBoundingClientRect();
     const visible=Math.max(0,Math.min(viewportH,r.bottom)-Math.max(0,r.top));
     ratios.set(video,r.height>0?visible/r.height:0);
   }
   syncPlayback();
 }
 if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{
     for(const entry of entries)ratios.set(entry.target,entry.intersectionRatio);
     syncPlayback();
   },{threshold:[0,.1,.2,.3,.32,.4,.5,.6,.75,.9,1]});
   videos.forEach(v=>observer.observe(v));
 }else{
   // Legacy browsers: simple, throttled scroll fallback.
   let scheduled=false;
   const update=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;recalculateRatios()})};
   window.addEventListener('scroll',update,{passive:true});
   window.addEventListener('resize',update,{passive:true});
   update();
 }
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){for(const video of videos)resetVideo(video);current=null}
   else recalculateRatios();
 });
 window.addEventListener('pageshow',recalculateRatios);
 // Prevent casual saving of research media; public GitHub media remains technically accessible.
 const protectedTarget=target=>target instanceof Element && !!target.closest('.story-media .media-frame, .portrait');
 document.addEventListener('contextmenu',e=>{if(protectedTarget(e.target))e.preventDefault()},true);
 document.addEventListener('dragstart',e=>{if(e.target instanceof Element && e.target.matches('img,video') && protectedTarget(e.target))e.preventDefault()},true);
 // Animation is purely visual; core playback does not depend on animation preference.
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
   const els=[...document.querySelectorAll('.story-copy-inner,.chapter-heading,.discovery-tile')];
   const reveal=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('is-visible');reveal.unobserve(e.target)}},{rootMargin:'0px 0px -15px 0px',threshold:.08});
   requestAnimationFrame(()=>{els.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight+40)el.classList.add('is-visible')});document.body.classList.add('reveal-ready');els.forEach(el=>reveal.observe(el))});
 }
})();
