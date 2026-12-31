// A ficha real continua no catálogo. O efeito usa apenas o retrato público.
(() => {
  const grid = document.getElementById('party-grid');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:600px)');
  const mark = document.querySelector('.campanha .marca');
  const clamp = n => Math.max(0, Math.min(1,n));
  const smooth = n => clamp(n)**2*(3-2*clamp(n));
  const box = node => node.getBoundingClientRect();
  let active;
  const control=document.getElementById('rupturaMode') || document.createElement('select');
  if (!control.options.length) control.add(new Option('Sistema','auto'));
  const key='osmarcados.ruptura';
  control.value='on';
  try {
    const saved=localStorage.getItem(key);
    if(['on','off','auto'].includes(saved))control.value=saved;
  } catch {}
  const enabled=()=>control.value==='on'||(control.value==='auto'&&!reduce.matches);
  function sync(){
    control.options[0].textContent=reduce.matches?'Sistema (desativada)':'Sistema (ativada)';
    stop();
  }
  control.addEventListener('change',()=>{
    try {localStorage.setItem(key,control.value)} catch {}
    sync();
  });
  sync();
  function stop() {
    if (!active) return;
    cancelAnimationFrame(active.frame);
    active.animations.forEach(a => a.cancel());
    active.layer.remove();
    active = null;
  }
  // A barra de endereço móvel pode mudar a altura durante scrollIntoView.
  let layoutWidth=innerWidth;
  window.addEventListener('resize',()=>{
    if(layoutWidth!==innerWidth) stop();
    layoutWidth=innerWidth;
  });
  window.addEventListener('pagehide',stop);
  reduce.addEventListener?.('change',sync);
  grid.addEventListener('pointermove',()=>{if(grid.classList.contains('dragging')) stop()});
  document.querySelectorAll('.carousel-wrap .arrow-btn,#pagination').forEach(n=>n.addEventListener('click',stop,true));
  grid.addEventListener('partychange',stop);
  grid.classList.add('ruptura');

  // Triângulos vizinhos têm os mesmos vértices para não deixar frestas antes da ruptura.
  function fracture(w,h) {
    let state=17;
    const random=()=> (state=state*16807%2147483647)/2147483647;
    const mesh=Array.from({length:10},(_,j)=>Array.from({length:6},(_,i)=>[
      w*(i+(i&&i<5?(random()-.5)*.78:0))/5,h*(j+(j&&j<9?(random()-.5)*.74:0))/9
    ]));
    const pieces=[];
    function add(a,b,c){
      const x=(a[0]+b[0]+c[0])/3,y=(a[1]+b[1]+c[1])/3;
      const path=new Path2D();
      path.moveTo(...a);path.lineTo(...b);path.lineTo(...c);path.closePath();
      pieces.push({path,x,y,r:random(),distance:Math.hypot(x/w-.5,y/h-.56)});
    }
    for(let j=0;j<9;j++)for(let i=0;i<5;i++){
      const [a,b]=mesh[j].slice(i),[d,c]=mesh[j+1].slice(i);
      if(random()>.5){add(a,b,c);add(c,d,a)}else{add(a,b,d);add(b,c,d)}
    }
    const sparks=Array.from({length:165},()=>[random(),random(),random(),random()]);
    return {pieces,sparks};
  }
  function effects(layer,front,w,h,img) {
    const dpr=Math.min(devicePixelRatio||1,2);
    function surface(width,height){
      const canvas=document.createElement('canvas');
      canvas.width=Math.ceil(width*dpr);canvas.height=Math.ceil(height*dpr);
      canvas.style.cssText='width:'+width+'px;height:'+height+'px';
      const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);return ctx;
    }
    const pad=mobile.matches?h*.35:w*.62, ctx=surface(w+2*pad,h+2*pad);
    ctx.canvas.style.position='absolute';ctx.canvas.style.left=ctx.canvas.style.top=-pad+'px';
    layer.append(ctx.canvas);ctx.translate(pad,pad);
    const photo=surface(w,h);
    const wide=mobile.matches&&grid.classList.contains('spot');
    if(wide){
      const alt=document.querySelector('#party-picks [aria-pressed=true] img');
      if(alt?.naturalWidth&&(!img.naturalWidth||img.src.endsWith('/aeryn.png')))img=alt;
    }
    const align=parseFloat(getComputedStyle(img).objectPosition)/100;
    if(wide){
      photo.fillStyle='#210e12';photo.fillRect(0,0,w,h);
      if(img.naturalWidth){
        const ratio=Math.max(w*.61/img.naturalWidth,h/img.naturalHeight);
        const eye=parseFloat(img.style.getPropertyValue('--eye'))||22;
        const iw=img.naturalWidth*ratio,ih=img.naturalHeight*ratio;
        photo.drawImage(img,w*.39+(w*.61-iw)/2,(h-ih)*eye/100,iw,ih);
        const shade=photo.createLinearGradient(w*.39,0,w*.634,0);
        shade.addColorStop(0,'#210e12');shade.addColorStop(1,'#210e1200');
        photo.fillStyle=shade;photo.fillRect(0,0,w,h);
      }
    }else{
    photo.beginPath();photo.moveTo(0,0);photo.lineTo(w,0);photo.lineTo(w,.94*h);
    photo.lineTo(w*.5,h);photo.lineTo(0,.94*h);photo.closePath();photo.clip();
    photo.fillStyle='#461a1a';photo.fillRect(0,0,w,h);
    if(img.naturalWidth && img.naturalHeight){
      const ratio=Math.max(w/img.naturalWidth,h/img.naturalHeight);
      photo.drawImage(img,(w-img.naturalWidth*ratio)*(Number.isFinite(align)?align:.5),0,img.naturalWidth*ratio,img.naturalHeight*ratio);
    }
    const shade=photo.createLinearGradient(0,h*.45,0,h);
    shade.addColorStop(0,'#11070820');shade.addColorStop(.65,'#110708f5');shade.addColorStop(1,'#26090b');
    photo.fillStyle=shade;photo.fillRect(0,0,w,h);
    }
    const {pieces,sparks}=fracture(w,h);
    const glow=ctx.createRadialGradient(w*.5,h*.56,0,w*.5,h*.56,w*.7);
    glow.addColorStop(0,'#ff4000aa');glow.addColorStop(1,'#ff210000');
    return t=>{
      const part=(a,b)=>smooth((t-a)/(b-a));
      ctx.clearRect(-pad,-pad,w+2*pad,h+2*pad);
      const lit=part(.02,.2)*(1-part(.39,.7));
      front.style.opacity=1-part(.29,.42);
      front.style.filter='brightness('+(1-.50*lit)+')';
      const fade=part(.29,.38)*(1-part(.7,.96));
      if(t>.29&&t<.96)for(const {path,x,y,r,distance} of pieces){
        const k=part(.29+distance*.28+r*.09,.75+r*.20);
        if(k>=1)continue;
        ctx.save();ctx.globalAlpha=fade*(1-k*k);
        ctx.translate(x+(x-w/2)*k*.94,y+(y-h*.56)*k*.53-h*.21*k*k);
        ctx.rotate((r-.5)*k*4.54);ctx.scale(1-k*.96,1-k*.96);ctx.translate(-x,-y);
        ctx.clip(path);ctx.drawImage(photo.canvas,0,0,w,h);ctx.restore();
      }
      if(t<.56){
        ctx.strokeStyle='#ffd87d';ctx.lineWidth=.85;ctx.shadowColor='#ff4600';ctx.shadowBlur=6;
        for(const {path,distance} of pieces){
          ctx.globalAlpha=part(.12+distance*.3,.24+distance*.3)*(1-part(.36,.56));
          if(ctx.globalAlpha>.01)ctx.stroke(path);
        }
        ctx.shadowBlur=0;
      }
      if(lit>0){
        ctx.globalAlpha=lit;ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
        if(mark?.naturalWidth){
          ctx.save();const size=Math.min(w*1.13,h*.69);
          ctx.beginPath();const length=size*part(.02,.22);
          ctx.rect(0,h*.56-length/2,w,length);ctx.clip();ctx.globalCompositeOperation='screen';
          ctx.drawImage(mark,(w-size)/2,h*.56-size/2,size,size);ctx.restore();
        }
      }
      const burst=part(.31,.95);ctx.globalAlpha=Math.sin(Math.PI*burst);
      for(const [u,v,s,z] of sparks){
        ctx.fillStyle=v>.5?'#ffa22f':'#fff0b6';
        ctx.fillRect(w*(.5+(u-.5)*(.8+1.5*burst)),h*(.56+(v-.5)*.96-burst*s*.4),z*3,2+z*3)
      }
    };
  }

  window.ruptureCard = (card,change) => {
    stop();
    const closing=card.classList.contains('flipped');
    const face=card.querySelector('.card-front'),back=card.querySelector('.card-back');
    const first=box(closing?back:face);


    const oldHeight=box(grid).height;
    const img=face.querySelector('img');
    const still=(mobile.matches&&reduce.matches)||!enabled()||!first.width;
    const others=Array.from(grid.querySelectorAll('.char-card-outer')).filter(c=>c!==card&&c.offsetWidth);
    const old=others.map(c=>box(c.querySelector(".char-card-inner")));
    const paper=closing&&!still?back.cloneNode(true):back;
    change();
    const target=closing?face:back;
    if(mobile.matches){
      const rect=box(target);
      if(rect.top<0||rect.bottom>innerHeight||Math.abs(rect.top-first.top)>60)
        card.scrollIntoView({block:'start',behavior:'instant'});
    }
    if(still)return;
    const last=box(target);
    if(!last.width)return;
    // A segunda coluna passa para uma linha própria. Mantenha o efeito
    // visível mesmo quando a mudança de linha deslocar a janela inteira.
    if(mobile.matches&&!grid.classList.contains("spot")){
      first.y=Math.max(0, Math.min(innerHeight-first.height, last.top+(last.height-first.height)/2));

    }
    const start=closing?last:first,end=closing?first:last;
    const origin=box(grid),layer=document.createElement('div');
    const state=active={layer,animations:[]};
    try{
      layer.setAttribute('aria-hidden','true');layer.inert=true;
      layer.className='ruptura-layer';
      grid.append(layer);
      const place=(node,r)=>{
        Object.assign(node.style,{position:'absolute',inset:'auto',left:r.left-origin.left+'px',top:r.top-origin.top+'px',width:r.width+'px',height:r.height+'px'});
      };
      const portrait=face.cloneNode(true);
      portrait.querySelectorAll('.char-desc,.click-hint').forEach(n=>n.remove());
      const group=document.createElement('div');place(group,start);
      if(closing){place(paper,end);layer.append(paper);paper.scrollTop=back.scrollTop}
      layer.append(group);group.append(portrait);
      const draw=effects(group,portrait,start.width,start.height,img);
      const animate=(node,frames,options={})=>{
        const a=node.animate(frames,{duration:1000,fill:'both',direction:closing?'reverse':'normal',...options});
        state.animations.push(a);
      };
      if(closing)animate(face,[{opacity:0},{opacity:0}]);
      const dx=start.left+start.width/2-end.left-end.width/2;
      const dy=start.top+start.height/2-end.top-end.height/2;
      const initial='translate('+dx+'px,'+dy+'px) scale(.58,.86)';
      animate(paper,[{opacity:0,transform:initial},{offset:.26,opacity:0,transform:initial,easing:'ease-out'},
        {offset:.73,opacity:1,transform:'translate(0,0) scale(.98)'},{opacity:1,transform:'none'}]);
      [...paper.children].forEach((child,i)=>animate(child,[{opacity:0,offset:.39+i*.04},{opacity:1,offset:.73+i*.04}]));
      const settings={direction:'normal',easing:'ease-in-out'};
      if(!mobile.matches||grid.classList.contains("spot")){
        animate(grid,[{height:oldHeight+'px'},{height:origin.height+'px'}],settings);
      }
      const neighbors=others.map(c=>c.querySelector('.char-card-inner'));
      const finalRects=neighbors.map(box);
      neighbors.forEach((node,i)=>{
        const a=old[i],b=finalRects[i];
        if(!b.width||!b.height)return;
        if(mobile.matches){
          animate(node,[{opacity:.65},{opacity:1}],settings);
          return;
        }
        const from={transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)',opacity:1};
        const to={transform:'translate(0,0)',opacity:1};
        if(!mobile.matches){
          Object.assign(from,{width:a.width+'px',height:a.height+'px',minHeight:'0px'});
          Object.assign(to,{width:b.width+'px',height:origin.height+'px',minHeight:'0px'});
        }
        animate(node,[from,{offset:.52,opacity:.47},to],settings);
      });
      const began=performance.now();

      function frame(){
        if(active!==state)return;
        const v=clamp((performance.now()-began)/1000),t=closing?1-v:v;
        if(v>=1||!card.isConnected||(!mobile.matches&&card.classList.contains('hidden')))return stop();
        const shift=smooth((t-.06)/.59);
        group.style.transform='translate('+(-dx*shift)+'px,'+(-dy*shift)+'px)';
        draw(t);state.frame=requestAnimationFrame(frame);
      }
      frame();
    }catch(error){stop();console.warn('Ruptura indisponível',error)}
  };
})();
