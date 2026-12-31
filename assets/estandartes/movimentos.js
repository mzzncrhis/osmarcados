(()=>{
 const root=document.documentElement,media=matchMedia('(prefers-reduced-motion: reduce)');
 const key='osmarcados.movimento',allowed=['on','reduced','off'];
 function preference(){
   try{
     const saved=localStorage.getItem(key);
     if(allowed.includes(saved))return saved;
     if(localStorage.getItem('osmarcados.ruptura')==='off')return 'off';
   }catch{}
   return media.matches?'reduced':'on';
 }
 const control=document.getElementById('rupturaMode');
 let lastPanel,track,entries=[],view,guide,lastStep,frame,stats=new Map();
 function set(mode){
   root.dataset.motion=mode;
   if(control)control.value=mode;
   document.querySelectorAll('.metal').forEach(reset);
   window.dispatchEvent(new Event('motionchange'));
   paint();
 }
 function sync(){set(preference())}
 control?.addEventListener('change',()=>{
   try{localStorage.setItem(key,control.value)}catch{}
   set(control.value);
 });
 media.addEventListener?.('change',sync);
 window.addEventListener('storage',e=>{if(e.key===key||!e.key)sync()});
 const full=()=>root.dataset.motion==='on';
 const clamp=x=>Math.max(0,Math.min(1,x));
 function paint(){
   frame=0;
   if(!track||!full())return;
   const y=innerHeight*.82;
   const box=track.getBoundingClientRect();
   const rows=entries.map(n=>n.getBoundingClientRect().top);
   track.style.setProperty('--thread',clamp((y-box.top)/Math.max(1,box.height)));
   entries.forEach((entry,i)=>{
     if(rows[i]<y+60)entry.classList.add('readied');
     entry.classList.toggle('lit',rows[i]+26<y);
   });
 }
 function request(){if(!frame&&full())frame=requestAnimationFrame(paint)}
 let pending,moveFrame;
 function reset(card){
   if(pending?.card===card){cancelAnimationFrame(moveFrame);pending=null}
   for(const key of ['--shine','--glint','--rx','--ry'])card.style.removeProperty(key);
 }
 document.addEventListener('pointermove',e=>{
   if(!full()||e.pointerType==='touch')return;
   const card=e.target.closest('.metal');
   if(!card)return;
   if(!pending)moveFrame=requestAnimationFrame(follow);
   pending={card,cx:e.clientX,cy:e.clientY};
 },{passive:true});
 function follow(){
   const {card,cx,cy}=pending;
   pending=null;
   if(!full()||!card.isConnected)return;
   const r=card.getBoundingClientRect();
   if(!r.width||!r.height)return;
   const x=clamp((cx-r.left)/r.width),y=clamp((cy-r.top)/r.height);
   card.style.setProperty('--rx',(0.5-y)*5+'deg');
   card.style.setProperty('--ry',(x-.5)*8+'deg');
   card.style.setProperty('--shine',(x-.5)*125+'%');
   card.style.setProperty('--glint','.57');
 }
 document.addEventListener('pointerout',e=>{
   const card=e.target.closest('.metal');
   if(card&&!card.contains(e.relatedTarget))reset(card);
 });
 function review(){
   const g=document.querySelector('#t20g .ggrid');
   if(!g){guide=null;lastStep=null;stats.clear();return}
   if(g===guide)return;
   guide=g;
   if(g.dataset.etapa!==lastStep){
     lastStep=g.dataset.etapa;
     if(root.dataset.motion!=='off')g.querySelector('.gmain')?.classList.add('enterStep');
   }
   g.querySelectorAll('.gnums b,.gmods b').forEach((b,i)=>{
     const value=b.textContent.trim(),prev=stats.get(i);
     stats.set(i,value);
     if(!full()||!/^[-+]?\d+$/.test(value)||!prev||!/^[-+]?\d+$/.test(prev)||prev===value)return;
     b.classList.add('gain');
     // Apenas a camada visual interpola. O valor da ficha já está atualizado.
     const start=performance.now();
     function tick(now){
       if(!b.isConnected)return;
       const k=clamp((now-start)/260);
       if(!full()||k>=1){b.classList.remove('counting');b.removeAttribute('data-count');return}
       const n=Math.round(+prev+(value-prev)*(1-(1-k)**3));
       b.dataset.count=(value.startsWith('+')&&n>=0?'+':'')+n;
       b.classList.add('counting');requestAnimationFrame(tick);
     }
     requestAnimationFrame(tick);
   });
 }
 function init(){
   track=document.querySelector('.timeline');
   if(track){
     function collect(){entries=[...track.querySelectorAll('.tl-entry')];paint()}
     collect();new MutationObserver(collect).observe(track,{childList:true});
     addEventListener('scroll',request,{passive:true});addEventListener('resize',request);
     if(window.ResizeObserver)new ResizeObserver(request).observe(track);
   }
   view=document.getElementById('view');
   if(view){
     let shown=false;
     new MutationObserver(()=>{
       const card=view.querySelector('.metal');
       if(card&&!shown){
         shown=true;
         const paper=view.closest('main');
         paper.classList.add('unseal');
         setTimeout(()=>paper.classList.remove('unseal'),1700);
       }
     }).observe(view,{childList:true});
   }
   const hub=document.querySelector('#dest');
   if(hub)new MutationObserver(()=>{
     const panel=hub.querySelector('.hmain');
     const label=panel?.querySelector('.hbar')?.textContent;
     if(panel&&lastPanel!==label)panel.classList.add('enterStep');
     lastPanel=label;
   }).observe(hub,{childList:true});
   new MutationObserver(batch=>{
     if(batch.some(m=>m.target===document.body||m.target.closest?.('#t20g')))review();
   }).observe(document.body,{subtree:true,childList:true});
   review();paint();
 }
 sync();
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
