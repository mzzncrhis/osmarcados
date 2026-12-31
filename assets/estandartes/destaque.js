// O destaque reutiliza a ficha original, incluindo os personagens do Supabase.
(()=>{
 const grid=document.getElementById('party-grid'),mobile=matchMedia('(max-width:600px)');
 const title=document.createElement('h2'),rail=document.createElement('div');
 title.id='party-title';title.textContent='Personagens';
 rail.id='party-picks';rail.setAttribute('role','group');rail.setAttribute('aria-labelledby',title.id);
 grid.before(title);grid.after(rail);
 const items=[],eyes={'Julio Nagaita':12,Lian:26,'Derek Tesla':4,'Rannir Curie':26,'Aeryn Elaris':12,'Rico Patachoca':21,'Silas Kou':19};
 let current,gesture,blocked=false,transition,outgoing;
 function clear(){
   transition?.cancel();outgoing?.remove();outgoing=null;
 }
 const motion=()=>document.documentElement.dataset.motion==='on';
 window.addEventListener('motionchange',clear);
 function choose(next,dir=0){
   if(!next||next===current)return;
   clear();
   const animate=dir&&mobile.matches&&motion()&&next.face.animate;
   if(animate&&current&&!current.card.classList.contains('flipped')){
     const ghost=outgoing=current.face.cloneNode(true);
     ghost.inert=true;ghost.classList.add('outgoing');
     ghost.setAttribute('aria-hidden','true');grid.append(ghost);
     ghost.animate([{opacity:1},{opacity:0,transform:'translateX('+(-dir*13)+'px)'}],
       {duration:410,easing:'cubic-bezier(.33,0,.67,1)',fill:'forwards'}).onfinish=()=>ghost.remove();
   }
   if(current){
     current.card.removeAttribute('data-active');
     current.button.setAttribute('aria-pressed','false');
   }
   current=next;
   next.card.setAttribute('data-active','');
   next.button.setAttribute('aria-pressed','true');
   if(!mobile.matches)return;
   const rect=next.button.getBoundingClientRect(),bounds=rail.getBoundingClientRect();
   if(rect.left<bounds.left||rect.right>bounds.right)
     rail.scrollBy({left:rect.left-bounds.left+(rect.width-bounds.width)/2,behavior:motion()?'smooth':'instant'});
   if(animate){
     transition=next.face.animate([{opacity:.08,transform:'translateX('+dir*18+'px)'},{opacity:1,transform:'none'}],{duration:410,easing:'cubic-bezier(.33,0,.67,1)'});
   }
 }
 // A miniatura não depende da visibilidade nem do download da arte maior.
 function syncPhoto({img,thumb}){
   const src=img.getAttribute('src');
   const banner=src?.endsWith('/aeryn.png')?'assets/estandartes/aeryn-nix.webp':src;
   const fallback=img.dataset.codigo==='silas'?'assets/estandartes/silas-avatar.webp':null;
   const urls=[...new Set([img.dataset.avatarSrc,fallback,banner].filter(Boolean))];
   if(!urls.length||thumb.getAttribute('src')===urls[0])return;
   const load=()=>{
     thumb.onerror=urls.length>1?load:null;
     thumb.src=urls.shift();
   };
   load();
 }
 function add(card){
   if(!card.matches?.('.char-card-outer:not([data-oculto])')||items.some(i=>i.card===card))return;
   card.removeAttribute('data-active');
   const face=card.querySelector('.card-front'),img=face.querySelector('img'),name=face.querySelector('.char-name').textContent.trim();
   const button=document.createElement('button'),thumb=new Image();
   const item={card,button,face,img,thumb};
   button.type='button';button.setAttribute('aria-label','Destacar '+name);button.setAttribute('aria-pressed','false');
   thumb.alt='';button.append(thumb);rail.append(button);
   face.style.setProperty('--eye',(eyes[name]??22)+'%');thumb.style.setProperty('--eye',face.style.getPropertyValue('--eye'));
   button.onclick=()=>{
     if(grid.querySelector('.ruptura-layer'))grid.dispatchEvent(new Event('partychange'));
     choose(item,items.indexOf(item)>items.indexOf(current)?1:-1);
   };
   if(img.dataset.codigo==='silas'){
     const local='assets/estandartes/silas.webp';
     img.addEventListener('error',()=>{if(img.getAttribute('src')!==local)img.src=local});
   }
   items.push(item);syncPhoto(item);
   new MutationObserver(()=>syncPhoto(item)).observe(img,{attributes:true,attributeFilter:['src','data-avatar-src']});
   if(!current)choose(item);
 }
 Array.from(grid.children).forEach(add);
 new MutationObserver(batch=>batch.forEach(m=>m.addedNodes.forEach(add))).observe(grid,{childList:true});
 function step(dir){
   grid.dispatchEvent(new Event("partychange"));
   choose(items[(items.indexOf(current)+dir+items.length)%items.length],dir);
 }
 grid.addEventListener('pointerdown',e=>{
   if(!mobile.matches||!e.isPrimary||e.button!==0)return;
   blocked=false;
   if(current.face.contains(e.target))gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
 });
 window.addEventListener('pointercancel',()=>gesture=null);
 window.addEventListener('pointerup',e=>{
   if(!gesture||gesture.id!==e.pointerId)return;
   const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;
   blocked=Math.abs(dx)>10||Math.abs(dy)>12;
   if(Math.abs(dx)>36&&Math.abs(dx)>1.3*Math.abs(dy))step(dx<0?1:-1);
 },true);
 grid.addEventListener('click',e=>{
   if(blocked&&e.detail){e.preventDefault();e.stopImmediatePropagation();blocked=false}
   else clear();
 },true);
 grid.addEventListener('keydown',e=>{
   if(!mobile.matches||e.target!==current.face||!['ArrowRight','ArrowLeft'].includes(e.key))return;
   e.preventDefault();step(e.key==='ArrowRight'?1:-1);current.face.focus({preventScroll:true});
 });
 mobile.addEventListener('change',()=>{
   gesture=null;blocked=false;clear();
   const open=items.find(i=>i.card.classList.contains('flipped'));
   if(mobile.matches&&open)choose(open);
   if(!mobile.matches&&open?.card.classList.contains('hidden'))open.card.classList.remove('flipped');
 });
 grid.classList.add('spot');
})();
