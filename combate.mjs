const css=`
[hidden]{display:none!important}.stat b,label{overflow-wrap:anywhere}select{max-width:100%}
:host{display:block;--a:#eac389;--l:#423a3a;--p:#211f24;color:#f6ece1;font:15px/1.45 system-ui,sans-serif;text-align:left;letter-spacing:0}
*{box-sizing:border-box;min-width:0}
h2,h3,p{margin:0}h2{font:600 28px Georgia,serif}h3{font:600 21px Georgia,serif}
button,input,select,textarea{font:inherit;color:inherit;max-width:100%;border:1px solid var(--l);border-radius:7px;background:#17161b;padding:10px;color-scheme:dark}
button{font-size:14px;font-weight:550;cursor:pointer;background:#2b272b;padding:9px 12px}
button:hover:not(:disabled){border-color:var(--a);color:#ffe0a1}button:disabled{opacity:.48;cursor:default}
button.gold{background:var(--a);color:#27190f;border-color:transparent}button.gold:hover:not(:disabled){background:#ffe3b1;color:#291d11}
button.danger{color:#ffaca3}button.bare{border:0;background:none;color:var(--a);padding:6px 4px}button.icon{padding:6px 10px}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--a)}
.row,.between,.tools,.turn,.stat,.entry,.unit,.modalhead{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.between,.turn,.modalhead,.entry{justify-content:space-between}
.top{margin-bottom:16px}.top select{max-width:330px;font-weight:600}
small,.hint,label{color:#c6bdb7;font-size:13px}small{display:block}.eyebrow{color:var(--a);font-size:11px;letter-spacing:1.4px;text-transform:uppercase;font-weight:700}
#state{color:#b9cfbd;font-size:12px}#state.warn{color:#ffb298;font-size:14px;background:#421f24;padding:10px;margin:6px 0;display:block}
.turn{background:linear-gradient(110deg,#3e2227,#261c20);border:1px solid #765046;border-radius:12px;padding:17px 19px;margin:14px 0 18px}
.turn h2{margin:4px 0;overflow-wrap:anywhere}.turn small{color:#dbc6bb}
.split{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start}
.panel,.entry{background:var(--p);border:1px solid var(--l);border-radius:10px;padding:15px}
.line{margin:12px 0}.unit{flex-wrap:nowrap;border:1px solid transparent;border-top-color:#383339;padding:7px 4px;gap:6px}
.unit[draggable]{user-select:none;-webkit-user-select:none}
.unit[draggable],.unit[draggable] button.name{cursor:grab}
.unit[draggable]::before{content:"";width:10px;height:18px;flex:none;background:radial-gradient(circle,#bcab9a 1.25px,transparent 1.5px) center/5px 6px}
.unit[draggable]:hover{background-color:#332c30}
.unit.dragging{opacity:.45;cursor:grabbing}
.unit.before,.unit.after{position:relative}
.unit.before::after,.unit.after::after{content:"";position:absolute;left:0;right:0;height:3px;background:var(--a);box-shadow:0 0 8px #eac38980;border-radius:4px;pointer-events:none}
.unit.before::after{top:-2px}.unit.after::after{bottom:-2px}
@media(pointer:coarse){.unit[draggable]::before{display:none}}
.unit.selected{background:#352d2d;border-radius:6px}.unit.now{border-left:3px solid var(--a);background:#49262b}
.unit button.name{flex:1;text-align:left;background:none;border:0;padding:3px 2px;font-size:15px;overflow-wrap:anywhere}
.unit .name small{font-weight:400;font-size:12px}.score{min-width:29px;text-align:center;color:var(--a);font-weight:650}
.unit .move{display:flex;gap:3px}.unit .move button{padding:7px 9px}
.pv{font-size:13px;font-variant-numeric:tabular-nums;color:#dde9da}.muted,.out .pv,.out button.name{color:#ada5a3}.out .name{text-decoration:line-through}
.active-text{color:#f6cd8c}details{padding:10px 0;border-top:1px solid var(--l)}
summary{cursor:pointer;color:var(--a);font-weight:600}
.stat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:14px 0}
.stat div{background:#151519;border-radius:7px;text-align:center;padding:8px 2px}.stat b{font-size:18px}
.sheet h3,.sheet h2,.entry strong,.note{overflow-wrap:anywhere}
.sheet h3{margin:4px 0 8px}.sheet h4{margin:17px 0 8px;color:var(--a)}
.note{white-space:pre-wrap;margin:10px 0;color:#e1d9d2;font-size:14px}.note b{color:#f2d7aa}
.health{margin:12px 0;background:#141316;padding:11px;border-radius:7px}
.track{height:5px;background:#4a393d;border-radius:4px;overflow:hidden;margin:9px 0 13px}
.track div{height:100%;background:#9eb99b}.health input{width:68px;padding:8px}
.tools{gap:6px}.tools button{padding:9px}.tools .gold{flex:1}
.badge{color:#f5c287;background:#482b21;padding:3px 7px;border-radius:5px;font-size:13px;overflow-wrap:anywhere}
dialog{background:#1f1d22;color:#f6ece1;width:min(660px,94vw);max-width:96vw;max-height:88dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #695046;border-radius:14px;padding:20px;margin:auto}
dialog::backdrop{background:#07070adb}.modalhead{margin-bottom:16px}
dialog .entry{margin:8px 0;padding:11px;background:#28242a}dialog .entry small{margin-top:3px}
label{display:block;margin:10px 0}label :is(input,select,textarea){width:100%;display:block;margin-top:4px;font-size:16px;color:#fff}
label.pick{display:flex;align-items:center;gap:10px;font-size:15px;color:#f5e6d7;padding:7px;border-bottom:1px solid var(--l)}
label.pick input{width:20px;height:20px;accent-color:#cfa876;margin:0}
dialog .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 10px}
dialog .pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}
dialog form>.between{margin-top:15px}dialog .hint{margin:10px 0}dialog .err{color:#ffb1ac;margin:8px 0}
.empty{padding:24px 4px;text-align:center;color:#c9bdb7}.none{display:none}
.queue>h4{color:#ddd0c4;margin:16px 0 6px}.round-end{color:#e3bd84}
@media(max-width:1100px){.split{grid-template-columns:1fr}.unit .move button{padding:9px 14px}.panel{padding:12px}.sheet{scroll-margin-top:80px}}
@media(max-width:570px){.turn{padding:13px}.turn h2{font-size:24px}.top select{width:100%;max-width:100%}.top>.row{width:100%}.unit .move button{padding:8px}.unit{padding-inline:2px;gap:3px}.unit .name small{font-size:11px}.unit button.name{font-size:14px}.pv{font-size:12px}.panel{padding:10px}.score{min-width:24px}.turn .row{width:100%}.turn button.gold{flex:1}.tools button{padding:8px;font-size:13px}dialog{padding:14px}dialog .fields{grid-template-columns:repeat(2,minmax(0,1fr))}}
`
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const id=()=>crypto.randomUUID(),clone=structuredClone,sign=n=>n==null?'—':n>0?'+'+n:String(n)
const kinds={player:'Jogador',enemy:'Inimigo',object:'Objetivo'}
const button=(a,l,v='',cl='',dis=false,title='')=>'<button type="button" data-do="'+a+'" data-v="'+esc(v)+'" class="'+cl+'" '+(dis?'disabled':'')+(title?' aria-label="'+esc(title)+'" title="'+esc(title)+'"':'')+'>'+esc(l)+'</button>'
const field=(k,l,v='',type='text',attrs='')=>'<label>'+l+(type==='area'?'<textarea rows="4" name="'+k+'" '+attrs+'>'+esc(v)+'</textarea>':'<input name="'+k+'" type="'+type+'" value="'+esc(v)+'" '+attrs+'>')+'</label>'
const num=(k,l,v,min=-999,max=9999,req='')=>field(k,l,v,'number','min="'+min+'" max="'+max+'" '+req)
const nameField=v=>field('name','Nome',v,'text','required maxlength="70" pattern=".*\\S.*"')
const note=(t)=>String(t||'').split(/\n\s*\n/).filter(Boolean).map(p=>{let [h,...r]=p.split('\n');return '<p class="note">'+(r.length?'<b>'+esc(h)+'</b>\n'+esc(r.join('\n')):esc(h))+'</p>'}).join('')
const usable=u=>u.kind!=='object'&&!u.skip&&u.hp!==0
const fresh=name=>({name,units:[],active:'',round:1,done:[],history:[],notes:''})
function reset(b){
 b.round=1;b.active='';b.done=[];b.history=[]
 for(const u of b.units){u.hp=u.max;u.skip=false;u.cond='';u.score=null}
 return b
}
function advance(b){
 const list=b.units.filter(usable)
 if(!list.length){b.active='';return}
 let u=list.find(u=>!b.done.includes(u.id))
 if(!u){b.round++;b.done=[];u=list[0]}
 b.active=u.id
}
function next(b){
 if(b.active){
  b.history.push({id:b.active,round:b.round,done:b.done.slice()})
  b.history=b.history.slice(-12)
  if(!b.done.includes(b.active))b.done.push(b.active)
 }
 advance(b)
}
function back(b){
 while(b.history.length){let h=b.history.pop()
 if(b.units.some(u=>u.id===h.id&&usable(u))){b.active=h.id;b.round=h.round;b.done=h.done;return}}
 
}
export function mount(host,db,records,players){
 const root=host.attachShadow({mode:'open'})
 const all=Object.entries(records).filter(([,o])=>!o.removed),games=new Map(all.filter(([k])=>k.startsWith('combate:')).sort((a,b)=>b[1].stamp-a[1].stamp)),library=new Map(all.filter(([k])=>k.startsWith('inimigo:')))
 let key=games.keys().next().value,selected='',busy=false,undo=null,msg='Salvamento automático',conflict=false
 const game=()=>games.get(key),one=u=>game()?.units.find(t=>t.id===u)
 root.innerHTML='<style>'+css+'</style><div id="body"></div><dialog></dialog>'
 const $=s=>root.querySelector(s),dlg=$('dialog')
 const status=()=>{const el=$('#state');if(el){el.textContent=msg;el.className=conflict||msg.startsWith('Falha')?'warn':''}}
 function popup(title,html){
 dlg.innerHTML='<div class="modalhead"><h3>'+esc(title)+'</h3>'+button('close','×','','icon',false,'Fechar')+'</div><div class="err" role="alert"></div>'+html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 }
 function form(mode,title,body,send='Salvar',target=''){
 popup(title,'<form data-mode="'+mode+'" data-id="'+esc(target)+'">'+body+'<div class="between">'+button('close','Cancelar')+'<button class="gold">'+send+'</button></div></form>')
 }
 function fail(t){msg=t;status();if(dlg.open&&$('.err'))$('.err').textContent=t}
 async function save(k,data,after,remove=false){
 if(busy||conflict)return
 const collection=k.startsWith('combate:')?games:library,old=collection.get(k)
 const payload={...data,rev:(old?.rev||0)+1,stamp:Date.now()}
 if(!remove&&new TextEncoder().encode(JSON.stringify(payload)).length>57500)return fail('Falha ao salvar. Reduza as notas ou o número de participantes.')
 busy=true;msg='Salvando…';status()
 const guard=e=>{e.preventDefault();e.stopImmediatePropagation()}
 const parent=host.closest('dialog')
 parent?.addEventListener('click',guard,true);parent?.addEventListener('cancel',guard)
 dlg.addEventListener('cancel',guard)
 try{
 let table=db.from('rpg_central'),q
 if(!old)q=table.insert({chave:k,dados:payload})
 else q=table.update({dados:remove?{removed:true,rev:payload.rev}:payload}).eq('chave',k).eq('dados->>rev',String(old.rev))
 const {data:res,error}=await q.select('chave')
 if(error)throw error
 if(!res?.length){conflict=true;fail('Outro dispositivo alterou o registro. Feche a Central e entre novamente.');return}
 if(remove){collection.delete(k);delete records[k]}else{records[k]=payload;collection.set(k,payload)}
 msg='Salvo · '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})
 if(dlg.open)dlg.close()
 after?.();render()
 }catch(e){fail('Falha ao salvar. Confira a conexão e use Atualizar para confirmar o último estado.')}
 finally{busy=false;parent?.removeEventListener('click',guard,true);parent?.removeEventListener('cancel',guard);dlg.removeEventListener('cancel',guard)}
 }
 function modify(change,focus,keep=true){
 const before=game(),b=clone(before);change(b)
 if(b.active&&!b.units.some(u=>u.id===b.active&&usable(u)))advance(b)
 return save(key,b,()=>{undo=keep?before:null;selected=focus??b.active})
 }
 function add(list){
 return modify(b=>{for(const t of list)b.units.push(t)},list[0]?.id)
 }
 function sheet(u){
 if(!u)return '<div class="empty">Selecione um nome na fila para consultar a ficha sem mudar o turno.</div>'
 const alive=usable(u),v=u.id
 return (innerWidth<=1100?button('queue','↑ Voltar aos turnos','','bare'):'')+'<div class="between"><small class="eyebrow">'+kinds[u.kind]+(u.nd?' · ND '+esc(u.nd):'')+'</small>'+button('edit','Editar',v,'bare')+'</div><h3>'+esc(u.name)+'</h3>'+(u.cond?'<span class="badge">'+esc(u.cond)+'</span>':'')+
 '<div class="health"><div class="between"><b>PV　'+(u.max?u.hp+' / '+u.max:'—')+'</b>'+button('cond','Condições',v,'bare')+'</div>'+(u.max?'<div class="track"><div style="width:'+100*u.hp/u.max+'%"></div></div><div class="tools"><input type="number" min="1" max="9999" aria-label="Quantidade de PV" id="amt" value="1">'+button('damage','− Dano',v)+button('heal','+ Cura',v)+'</div>':button('edit','Definir PV',v,'bare'))+'</div>'+
 '<div class="stat">'+[['Defesa',u.def??'—'],['Iniciativa',sign(u.init)],['Movimento',u.speed||'—'],['Fortitude',sign(u.fort)],['Reflexos',sign(u.ref)],['Vontade',sign(u.will)]].map(([n,t])=>'<div><small>'+n+'</small><b>'+esc(t)+'</b></div>').join('')+'</div>'+
 (u.kind==='object'?'':'<div class="tools">'+button('now','Dar a vez',v,'',!alive||game().active===v)+button('pause',u.skip?'Reativar':'Pular na fila',v,'',u.hp===0)+'</div>')+
 (u.actions?'<h4>Ações e habilidades</h4>'+note(u.actions):'')+(u.notes?'<h4>Notas</h4>'+note(u.notes):'')+'<div class="between line">'+(u.kind==='player'?'':button('store','Salvar como modelo',v,'bare'))+button('remove','Retirar',v,'bare danger')+'</div>'
 }
 function render(){
 const b=game(),u=one(selected)||one(b?.active)||b?.units[0]
 selected=u?.id||''
 const current=one(b?.active),valid=b?.units.filter(usable)||[]
 const preview=b?clone(b):null
 if(preview)next(preview)
 function row(v,i){
 const active=current?.id===v.id,object=v.kind==='object',off=!object&&!usable(v)
 const desc=[v.hp===0?'0 PV':v.skip?'Fora da fila':active?'Em turno':b.done.includes(v.id)?'Já agiu':kinds[v.kind],v.cond].filter(Boolean).join(' · ')
 return '<div class="unit '+(active?'now ':'')+(selected===v.id?'selected ':'')+(off?'out':'')+'"'+(object?'':' draggable="true" data-pos="'+i+'" title="Arraste para mudar a ordem"')+'><span class="score">'+(object?'◆':v.score??'–')+'</span><button class="name" data-do="select" data-v="'+esc(v.id)+'">'+esc(v.name)+'<small>'+esc(desc)+'</small></button><span class="pv">'+(v.max?v.hp+'/'+v.max:'—')+'</span>'+(object?'':'<div class="move">'+button('up','↑',v.id,'',i===0,'Subir '+v.name)+button('down','↓',v.id,'',i===b.units.filter(t=>t.kind!=='object').length-1,'Descer '+v.name)+'</div>')+'</div>'
 }
 $('#body').innerHTML='<div class="between top"><h2>Combate</h2><div class="row">'+button('library','Bestiário')+button('new','+ Novo encontro','','gold')+'</div></div><div class="between"><div class="row">'+(b?'<select id="games" aria-label="Encontro">'+[...games].map(([k,o])=>'<option value="'+esc(k)+'" '+(k===key?'selected':'')+'>'+esc(o.name)+'</option>').join('')+'</select>'+button('options','Encontro •••'):'')+'</div><span role="status" id="state"></span></div>'+
 (!b?'<div class="empty">Crie um encontro para organizar os turnos.</div>':
 '<div class="turn"><div><span class="eyebrow">Rodada '+b.round+(current?' · Agora':' · Preparação')+'</span><h2>'+esc(current?.name||'Ordem de iniciativa')+'</h2><small>'+(valid.length?(preview.round>b.round?'Próxima rodada':'A seguir')+' · '+esc(one(preview.active)?.name):'Adicione ou reative participantes.')+'</small></div><div class="row">'+button('back','Anterior','','',!b.history.some(h=>valid.some(u=>u.id===h.id)))+button('next',current?'Próximo turno →':'Iniciar combate','','gold',!valid.length)+'</div></div>'+
 '<div class="split"><section class="panel queue"><div class="between"><h3>Fila de turnos</h3>'+button('undo','Desfazer','','bare',!undo)+'</div><div class="tools line">'+button('party','+ Jogadores')+button('enemy','+ Inimigo')+button('initiative','Iniciativas','','',!b.units.some(v=>v.kind!=='object'))+'</div>'+
 b.units.filter(v=>v.kind!=='object').map(row).join('')+(b.units.some(v=>v.kind==='object')?'<h4>Objetivos sem turno</h4>'+b.units.filter(v=>v.kind==='object').map(row).join(''):'')+
 '<div class="hint line">Toque no nome para ler a ficha. Arraste a linha com o mouse ou use as setas para mudar a ordem. Quem já agiu espera a próxima rodada.</div><details '+(b.notes?'open':'')+'><summary>Notas do encontro</summary>'+note(b.notes)+button('options','Editar notas','','bare')+'</details></section><section class="panel sheet">'+sheet(u)+'</section></div>')
 status()
 }
 function book(){
 popup('Bestiário','<div class="tools">'+button('newmodel','+ Nova ficha','','gold')+(game()?button('custom','Adicionar sem salvar modelo'):'')+'</div><p class="hint">Cada cópia tem PV próprios. Editar o modelo afeta apenas as próximas cópias.</p>'+field('search','Buscar por nome')+[...library].sort((a,b)=>a[1].name.localeCompare(b[1].name,'pt')).map(([k,u])=>'<div class="entry"><div><strong>'+esc(u.name)+'</strong><small>'+esc(u.nd?'ND '+u.nd:kinds[u.kind])+' · '+(u.max??'—')+' PV · Def '+(u.def??'—')+'</small></div><div class="tools">'+button('editmodel','Ver / editar',k)+button('delmodel','Excluir',k,'bare danger')+(game()?button('use','Adicionar',k,'gold'):'')+'</div></div>').join(''))
 }
 function editor(u={},model=false,k=''){
 form(model?'model':'unit',model?'Ficha do bestiário':'Ficha do encontro',nameField(u.name)+'<div class="fields"><label>Tipo<select name="kind">'+Object.entries(kinds).filter(([t])=>!model||t!=='player').map(([t,l])=>'<option value="'+t+'" '+(t===(u.kind||'enemy')?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+field('nd','ND',u.nd)+num('max','PV máximos',u.max,1,9999,model?'required':'')+(model?'':num('hp','PV atuais',u.hp,0))+num('def','Defesa',u.def)+num('init','Inic. (bônus)',u.init,-999,999)+num('fort','Fortitude',u.fort)+num('ref','Reflexos',u.ref)+num('will','Vontade',u.will)+field('speed','Movimento',u.speed)+'</div>'+(model?'':field('cond','Condições',u.cond))+field('actions','Ataques, danos, habilidades e custos',u.actions,'area')+field('notes','Notas do mestre',u.notes,'area'),'Salvar',k)
 }
 function choose(k){key=k;undo=null;selected='';render()}
 const notes=b=>nameField(b?.name)+field('notes','Notas do encontro',b?.notes,'area')
 const members=b=>b.units.filter(t=>t.kind!=='object'),objects=b=>b.units.filter(t=>t.kind==='object')
 function move(from,to){
 if(from===to||from<0||to<0||to>=members(game()).length)return
 return modify(o=>{
 const m=members(o),[unit]=m.splice(from,1)
 m.splice(to,0,unit)
 o.units=m.concat(objects(o))
 },selected)
 }
 let dragged=null
 const rowAt=e=>e.target.closest('.unit[draggable]')
 function unmark(){
 root.querySelectorAll('.unit.before,.unit.after').forEach(row=>row.classList.remove('before','after'))
 }
 function release(){
 dragged?.classList.remove('dragging')
 dragged=null
 unmark()
 }
 root.addEventListener('dragstart',e=>{
 const row=rowAt(e)
 if(!row)return
 if(busy||conflict||e.target.closest('.move'))return e.preventDefault()
 dragged=row
 e.dataTransfer.effectAllowed='move'
 e.dataTransfer.setData('text/plain',row.dataset.pos)
 requestAnimationFrame(()=>{if(dragged===row)row.classList.add('dragging')})
 })
 root.addEventListener('dragover',e=>{
 if(!dragged)return
 const row=rowAt(e)
 unmark()
 if(!row||row===dragged)return
 e.preventDefault()
 e.dataTransfer.dropEffect='move'
 row.classList.add(+row.dataset.pos<+dragged.dataset.pos?'before':'after')
 })
 root.addEventListener('dragleave',e=>{
 const row=rowAt(e)
 if(dragged&&row&&!row.contains(e.relatedTarget))row.classList.remove('before','after')
 })
 root.addEventListener('drop',e=>{
 if(!dragged)return
 e.preventDefault()
 const row=rowAt(e),from=+dragged.dataset.pos
 release()
 if(row&&!busy&&!conflict)move(from,+row.dataset.pos)
 })
 root.addEventListener('dragend',release)
 root.addEventListener('input',e=>{
 if(e.target.name==='search')root.querySelectorAll('.entry').forEach(el=>el.hidden=!el.querySelector('strong').textContent.toLowerCase().includes(e.target.value.trim().toLowerCase()))
 })
 root.addEventListener('change',e=>{if(e.target.id==='games'){if(!busy)choose(e.target.value);else e.target.value=key}})
 root.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]')
 if(!el||busy)return
 const {do:a,v}=el.dataset,b=game(),u=one(v)
 if(a==='queue')return $('.turn').scrollIntoView({block:'center'})
 if(a==='close')return dlg.close()
 if(a==='select'){selected=v;render();if(innerWidth<=1100) $('.sheet').scrollIntoView({block:'start'});return}
 if(conflict)return fail('Alteração em outro dispositivo. Feche a Central e entre novamente.')
 switch(a){
 case 'new':return form('new','Novo encontro',notes(),'Criar')
 case 'options':return form('options','Configurar encontro',notes(b)+'<div class="tools">'+button('copy','Duplicar')+button('reset','Reiniciar')+button('delete','Excluir','','danger')+'</div>')
 case 'copy':return form('copy','Duplicar com PV cheios e nova iniciativa',notes({...b,name:(b.name+' (cópia)').slice(0,70)}),'Duplicar')
 case 'reset':return form(a,'Reiniciar combate?','Volta à preparação da primeira rodada, restaura os PV e limpa condições e iniciativas.','Reiniciar')
 case 'delete':case 'remove':case 'delmodel':return form(a,a==='remove'?'Retirar da fila?':'Excluir definitivamente?',esc((u||library.get(v)||b).name),a==='remove'?'Retirar':'Excluir',v)
 case 'library':case 'enemy':return book()
 case 'editmodel':return editor(library.get(v),true,v)
 case 'newmodel':case 'store':return editor(u,true)
 case 'custom':case 'edit':return editor(u,false,v)
 case 'use':{
 let t=clone(library.get(v)),i=2,n=t.name
 while(b.units.some(x=>x.name===t.name))t.name=n.slice(0,65)+' '+i++
 t.id=id();return add([t])}
 case 'party':return form(a,'Adicionar jogadores','<p class="hint">PV máximos, Defesa e iniciativa vêm do resumo disponível. Ajustes aqui ficam só neste encontro.</p>'+players.map(({name,hp},i)=>{
 let has=b.units.some(t=>t.source===name||t.name===name)
 return '<label class="pick"><input type="checkbox" name="pick" value="'+i+'" '+(has?'disabled':'')+'>'+esc(name)+' <small>'+(has?'Já está na fila':hp?hp+' PV':'Sem resumo')+'</small></label>'}).join('')+button('custom','Ficha avulsa'),'Adicionar')
 case 'initiative':return form(a,'Iniciativas','<p class="hint">Digite o total de cada rolagem. Campos vazios vão para o fim. Empates mantêm a ordem atual.</p>'+button('roll','Rolar vazios · d20 + bônus')+'<div class="pair">'+members(b).map((t,i)=>num('s'+i,esc(t.name)+' ('+sign(t.init??0)+')',t.score)).join('')+'</div>','Ordenar')
 case 'roll':return members(b).forEach((t,i)=>{let x=$('[name=s'+i+']');if(!x.value)x.value=1+Math.floor(Math.random()*20)+(t.init??0)})
 case 'next':return modify(next)
 case 'back':return modify(back)
 case 'undo':return save(key,undo,()=>{selected=undo.active;undo=null})
 case 'up':case 'down':{
 const i=members(b).findIndex(x=>x.id===v)
 return move(i,i+(a==='up'?-1:1))}
 case 'now':return modify(o=>{o.active=v;o.done=o.done.filter(t=>t!==v)})
 case 'pause':return modify(o=>{o.units.find(t=>t.id===v).skip=!u.skip},v)
 case 'cond':return form(a,u.name,field('cond','Condições e duração',u.cond),'Salvar',v)
 case 'damage':case 'heal':{
 const x=$('#amt');if(!x.reportValidity()||!x.value)return
 return modify(o=>{o.units.find(t=>t.id===v).hp=Math.min(u.max,Math.max(0,u.hp+Number(x.value)*(a==='damage'?-1:1)))},v)}
 }
 })
 root.addEventListener('submit',e=>{
 e.preventDefault();e.stopPropagation();if(busy||conflict)return
 const {mode:a,id:v}=e.target.dataset,f=new FormData(e.target),b=game(),d=Object.fromEntries([...f].map(([k,val])=>[k,val.trim()]))
 switch(a){
 case 'new':case 'copy':{
 const k='combate:'+id();return save(k,{...(a==='new'?fresh(d.name):reset(clone(b))),...d},()=>choose(k))}
 case 'options':return modify(o=>Object.assign(o,d),selected)
 case 'delete':return save(key,b,()=>choose(games.keys().next().value),true)
 case 'reset':return modify(reset)
 case 'delmodel':return save(v,library.get(v),null,true)
 case 'remove':return modify(o=>{o.units=o.units.filter(t=>t.id!==v);o.done=o.done.filter(i=>i!==v)})
 case 'cond':return modify(o=>{o.units.find(t=>t.id===v).cond=d.cond},v)
 case 'party':{
 const list=f.getAll('pick').map(i=>{
 const {name,hp,ini,def,role,level}=players[i]
 return {id:id(),source:name,name,hp:hp||null,max:hp||null,def:def??null,init:ini??null,kind:'player',notes:[role,level?'Nível '+level:''].filter(Boolean).join(' · ')}
 })
 if(!list.length)return $('.err').textContent='Selecione pelo menos um jogador.'
 return add(list)}
 case 'initiative':return modify(o=>{
 let m=members(o);m.forEach((t,i)=>t.score=d['s'+i]===''?null:Number(d['s'+i]))
 o.units=m.sort((x,y)=>(y.score??-Infinity)-(x.score??-Infinity)).concat(objects(o))
 },selected)
 case 'model':case 'unit':{
 for(const k of ['max','hp','def','init','fort','ref','will'])d[k]=d[k]?Number(d[k]):null
 d.hp??=d.max
 if(d.hp!==null&&(!d.max||d.hp>d.max))return $('.err').textContent='Confira os PV atuais e máximos.'
 if(a==='model'){let uid=library.get(v)?.id||id();return save(v||'inimigo:'+uid,{...d,id:uid})}
 if(!v)return add([{...d,id:id()}])
 return modify(o=>Object.assign(o.units.find(t=>t.id===v),d),v)}
 }
 })
 render()
}
