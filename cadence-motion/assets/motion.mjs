// Native browser motion helpers. No external dependencies.
export function milliseconds(input, fallback=0) {
  const match=String(input).trim().match(/^([0-9]+(?:\.[0-9]+)?|\.[0-9]+)(ms|s)$/i);
  if (!match) return fallback;
  const duration=Number(match[1])*(match[2].toLowerCase()==='s'?1000:1);
  return Number.isFinite(duration) ? duration : fallback;
}
export function boundedDelay(index, step=45, maximum=225) {
  return Math.max(0,Math.min(maximum,index*step));
}
export function flipDelta(first,last) {
  if (!first || !last || first.width<=0 || first.height<=0 || last.width<=0 || last.height<=0) return null;
  const x=first.left-last.left, y=first.top-last.top;
  return Number.isFinite(x)&&Number.isFinite(y)&&(x||y) ? {x,y} : null;
}
export function rangeFraction(value,min,max) {
  const span=max-min;
  return Number.isFinite(span)&&span>0&&Number.isFinite(value)
    ? Math.min(1,Math.max(0,(value-min)/span)) : 0;
}
const preference=()=>window.matchMedia('(prefers-reduced-motion: reduce)');
const token=(name,fallback)=>getComputedStyle(document.documentElement).getPropertyValue('--im-'+name).trim()||fallback;
const time=(name,fallback)=>milliseconds(token(name,''),fallback);
const ease=()=>token('ease-out','cubic-bezier(.23,1,.32,1)');
const active=new WeakMap();
function live(element) {
  const style=getComputedStyle(element);
  return {opacity:style.opacity,transform:style.transform};
}
function cancel(element) {
  const previous=active.get(element);
  // Superseded and destroyed bindings must never run their previous completion.
  active.delete(element);
  previous?.cancel();
}
function play(element,from,to,options,finish=()=>{}) {
  cancel(element);
  const reduced=preference();
  if (reduced.matches||typeof element.animate!=='function') { finish(); return null; }
  let animation;
  try {
    animation=element.animate([from,to],{...options,fill:'both'});
  } catch {
    // An unsupported easing or invalid host token must not block dismissal.
    finish();
    return null;
  }
  active.set(element,animation);
  const complete=()=>{
    if(active.get(element)!==animation)return;
    active.delete(element);
    finish();
    animation.cancel();
  };
  const change=()=>{if(reduced.matches)complete();};
  reduced.addEventListener('change',change);
  // If the host cancels the current animation externally, still settle its state.
  animation.finished.then(complete,complete)
    .finally(()=>reduced.removeEventListener('change',change));
  return animation;
}

/** Native dialog. Owns transform; use an untransformed dialog element. */
export function bindDialog(dialog,opener,closeButton) {
  let closing=false,returnTarget=null;
  function open() {
    if(dialog.open&&!closing)return;
    const from=dialog.open?live(dialog):{opacity:.58,transform:'scale('+token('dialog-in-scale','.986')+')'};
    cancel(dialog); closing=false; delete dialog.dataset.imClosing;
    if(!dialog.open){returnTarget=document.activeElement;dialog.showModal();}
    play(dialog,from,{opacity:1,transform:'none'},{duration:time('dialog-in',185),easing:ease()});
  }
  function close() {
    if(!dialog.open||closing)return;
    closing=true;
    const from=live(dialog);
    dialog.dataset.imClosing='';
    play(dialog,from,{opacity:0,transform:'scale('+token('dialog-out-scale','.991')+')'},
      {duration:time('dialog-out',155),easing:token('ease-in','cubic-bezier(.32,0,.65,.75)')},()=>{
        if(!closing)return;
        closing=false;delete dialog.dataset.imClosing;dialog.close();
        if(returnTarget?.isConnected) returnTarget.focus({preventScroll:true});
      });
  }
  const escape=e=>{e.preventDefault();close();};
  const nativeClose=()=>{
    if(dialog.open)return;
    cancel(dialog);closing=false;delete dialog.dataset.imClosing;
  };
  dialog.addEventListener('cancel',escape);
  dialog.addEventListener('close',nativeClose);
  opener.addEventListener('click',open);
  closeButton.addEventListener('click',close);
  return {open,close,destroy(){
    cancel(dialog);closing=false;delete dialog.dataset.imClosing;
    if(dialog.open)dialog.close();
    dialog.removeEventListener('cancel',escape);dialog.removeEventListener('close',nativeClose);
    opener.removeEventListener('click',open);closeButton.removeEventListener('click',close);
  }};
}

/** Disclosure with ordinary focusable controls, not role=menu. Position an outer wrapper. */
export function bindPanel(trigger,panel) {
  let open=!panel.hidden;
  panel.inert=!open;
  trigger.setAttribute('aria-expanded',String(open));
  const rest={opacity:1,transform:'none'};
  const dismissed={opacity:0,transform:'translateY(5px) scale(.97)'};
  function set(next,{restoreFocus=false}={}) {
    if(open===next)return;
    const from=panel.hidden?dismissed:live(panel);
    open=next;trigger.setAttribute('aria-expanded',String(next));
    if(next){panel.hidden=false;panel.inert=false;}
    else {
      if(restoreFocus||panel.contains(document.activeElement))trigger.focus({preventScroll:true});
      panel.inert=true;
    }
    play(panel,from,next?rest:dismissed,{duration:next?170:120,easing:ease()},()=>{
      panel.hidden=!open;panel.inert=!open;
    });
  }
  const outside=e=>{if(open&&!panel.contains(e.target)&&!trigger.contains(e.target))set(false);};
  const key=e=>{if(open&&e.key==='Escape'&&(panel.contains(e.target)||trigger.contains(e.target))){
    e.preventDefault();set(false,{restoreFocus:true});
  }};
  const toggle=()=>set(!open);
  trigger.addEventListener('click',toggle);
  document.addEventListener('pointerdown',outside);
  document.addEventListener('focusin',outside);
  document.addEventListener('keydown',key);
  return {set,destroy(){cancel(panel);panel.hidden=!open;panel.inert=!open;
    trigger.removeEventListener('click',toggle);
    document.removeEventListener('pointerdown',outside);document.removeEventListener('focusin',outside);
    document.removeEventListener('keydown',key);
  }};
}

/** Translation-only FLIP. mutate() must synchronously apply layout changes. */
export function animateLayout(elements,mutate) {
  const nodes=Array.from(elements);
  const first=new Map(nodes.map(node=>[node,node.getBoundingClientRect()]));
  for(const node of nodes)cancel(node);
  mutate();
  const moves=nodes.filter(node=>node.isConnected).map(node=>[node,flipDelta(first.get(node),node.getBoundingClientRect())]);
  for(const [node,delta] of moves)if(delta)play(node,{
    transform:'translate('+delta.x+'px,'+delta.y+'px)'
  },{transform:'none'},{duration:380,easing:'cubic-bezier(.2,.75,.25,1)'});
}

/** Keep real range values and visible labels in sync; no network or persistence. */
export function bindRange(input,output,labels=[]) {
  const update=()=>{
    const value=input.valueAsNumber;
    const min=Number(input.min||0), step=Number(input.step||1);
    const index=(value-min)/step;
    const stop=Math.round(index);
    // Account for decimal step arithmetic without rounding continuous input.
    const text=step>0&&Math.abs(index-stop)<1e-8 ? labels[stop]??input.value : input.value;
    input.setAttribute('aria-valuetext',String(text));
    output.textContent=text;
    input.parentElement.style.setProperty('--im-progress',100*rangeFraction(value,min,Number(input.max||100))+'%');
  };
  input.addEventListener('input',update);update();
  return {update,destroy(){input.removeEventListener('input',update);}};
}
