/*<<TTCOMMON*/
/* ---- shared helpers for the placement games (Laser Maze, Blackout!, Coaster Architect) ---- */
const ttDrag={d:null,noClick:0};
function ttDragStart(e,cfg){if(ttDrag.d||(e.button||0)>0)return;ttDrag.d=Object.assign({x0:e.clientX,y0:e.clientY,on:false,ghost:null,id:e.pointerId},cfg);}
document.addEventListener('pointermove',e=>{const d=ttDrag.d;if(!d||e.pointerId!==d.id)return;
  if(!d.on){if(Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<7)return;d.on=true;d.ghost=d.makeGhost();document.body.append(d.ghost);if(d.begin)d.begin();Snd.play('pick');}
  e.preventDefault();d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px';if(d.move)d.move(e.clientX,e.clientY);},{passive:false});
function ttDragEnd(e){const d=ttDrag.d;if(!d||e.pointerId!==d.id)return;ttDrag.d=null;if(d.ghost)d.ghost.remove();
  if(d.on){ttDrag.noClick=performance.now()+350;if(d.end)d.end();if(e.type==='pointerup'&&d.drop){Snd.play('drop');d.drop(e.clientX,e.clientY);}}
  else if(e.type==='pointerup'&&d.click)d.click(e.clientX,e.clientY);}
document.addEventListener('pointerup',ttDragEnd);document.addEventListener('pointercancel',ttDragEnd);
const svgEl=html=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild;};
/* stars saved for a level of one of the star-based games */
const lvStars=(P,g,n)=>(P[g]&&P[g][n]&&P[g][n].best)||0;
const gameStars=(P,g,count)=>{let t=0;for(let i=1;i<=count;i++)t+=lvStars(P,g,i);return t;};
function recordStars(g,lv,stars,detail){
  const P=prof(),r=lvRec(P,g,String(lv));r.plays++;const best=stars>r.best;if(best)r.best=stars;saveAll();
  cloudSubmit(g,String(lv),stars,detail);return best;}
const NEWGAMES_UNLOCK_ALL=false;   /* true = every level of the four newer games is open from the start */
/* Level picker: levels open one after another (each needs a star on the one before) */
function renderLevelPicker(box,totalBox,g,levels,packs,start,mini){
  const P=prof();let prev=true;
  totalBox.textContent=`${gameStars(P,g,levels.length)} / ${levels.length*3} stars`;
  box.replaceChildren(...levels.flatMap((L,i)=>{
    const st=lvStars(P,g,i+1),fl=freeLvLocked(g,i),open=(NEWGAMES_UNLOCK_ALL||prev)&&!fl;prev=st>0;
    const b=h('button',{class:'seplv'+(fl?' freelock':''),disabled:!open,onclick:()=>start(i)},h('small',{class:'sub'},'Level '+(i+1)),
      h('b',null,open?L.name:fl?'Full version':'Locked'),h('div',{class:'mx lvmini'},open?mini(L):h('span',{class:'lvlock'},I('lock'))),h('div',{class:'st'},starStr(st)));
    return packs[i]?[h('div',{class:'seppack'},packs[i]),b]:[b];}));
}
/* the end-of-level panel: stars land one by one (with a sound each), then the line, the fact and the buttons */
const LVR_STAR='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6l12.6 27.4 29.9 3.4-22.3 20.3 6.2 29.5L50 71.6 23.6 86.6l6.2-29.5L7.5 36.8l29.9-3.4z"/></svg>';
function levelResult(box,{stars,line,fact,next,onNext,onRetry,onLevels,retryText}){
  stars=Math.max(0,Math.min(3,stars|0));
  const kick=stars===3?'Perfect run!':'Level complete!';
  const row=h('div',{class:'lvr-stars',role:'img','aria-label':stars+' out of 3 stars'},
    ...[0,1,2].map(i=>{const s=h('span',{class:'lvr-star'+(i<stars?' on':'')+(i===1?' mid':''),style:'--i:'+i});s.innerHTML=LVR_STAR;return s;}));
  const main=next?h('button',{class:'btn good big lvr-go',onclick:onNext},'Next level ▶'):h('button',{class:'btn good big lvr-go',onclick:onLevels},'All levels done! ★');
  box.replaceChildren(h('div',{class:'lvres'},
    h('div',{class:'lvr-kick'},kick),row,
    h('p',{class:'lvr-line'},...line),
    fact?h('div',{class:'lvr-fact'},h('span',{class:'lvr-fi'},I('flask')),h('div',null,h('b',null,'Science says'),h('p',null,fact))):null,
    h('div',{class:'lvr-btns'},main,
      h('button',{class:'btn ghost',onclick:onRetry},retryText||(stars<3?'Try for 3 ★':'Keep tinkering')),
      h('button',{class:'btn ghost',onclick:onLevels},'Levels'))));
  box.hidden=false;
  const still=typeof Art!=='undefined'&&Art.reduced();
  for(let i=0;i<stars;i++)setTimeout(()=>{if(!box.isConnected||box.hidden)return;Snd.star(i);
    if(i===2&&!still){const el=row.children[2];if(el&&typeof Art!=='undefined')Art.burstAt(el,{n:22});}},still?0:220+i*280);
  if(stars===3)setTimeout(()=>{if(box.isConnected&&!box.hidden)Snd.play('win');},still?0:1120);
  setTimeout(()=>{try{main.focus({preventScroll:true});}catch(e){}},still?0:900);
}
/* the "not yet" panel: what went wrong, big and clear, and Try again first */
function levelRetry(box,{line,onRetry,onLevels,onLook}){
  box.replaceChildren(h('div',{class:'lvres lvr-no'},
    h('div',{class:'lvr-kick'},'Not yet'),
    h('div',{class:'lvr-noic'},I('bulb')),
    h('p',{class:'lvr-line'},...line),
    h('div',{class:'lvr-btns'},
      h('button',{class:'btn good big lvr-go',onclick:onRetry},'Try again'),
      onLook?h('button',{class:'btn ghost',onclick:onLook},'Look at my answers'):null,
      h('button',{class:'btn ghost',onclick:onLevels},'Levels'))));
  box.hidden=false;
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.hintfloat');if(b)b.dataset.closed='1';});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#lzHint,#boHint,#evHint,#caHint'))document.querySelectorAll('.hintfloat').forEach(x=>{x.dataset.closed='';});},true);
/*TTCOMMON>>*/
