/* Turn-Table Live Quiz: preview the questions before starting, swap any of them, or deal a whole new set.
   index.html calls TTQPick.init({gen, launch}). Alternatives come from TTTopics.pool(). */
(function(){
  'use strict';
  var B=null,ov=null,qs=[];
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  function btn(txt,cls,fn){var b=el('button','qp-b '+(cls||''),txt);b.type='button';b.onclick=fn;return b;}
  var CSS=
  '.qp-ov{position:fixed;inset:0;z-index:60;background:rgba(10,20,40,.55);display:flex;align-items:center;justify-content:center;padding:14px}'+
  '.qp-p{background:#f3f6fb;border-radius:22px;width:min(1040px,100%);max-height:100%;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,.35);color:#12283b;overflow:hidden}'+
  '.qp-h{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;padding:14px 18px;background:#fff;border-bottom:1px solid #dde4f0}'+
  '.qp-h div{flex:1;min-width:220px}.qp-h h2{margin:0;font-size:1.3rem}.qp-h p{margin:3px 0 0;font-size:.86rem;color:#4d6378}'+
  '.qp-l{overflow:auto;padding:14px 18px;display:grid;gap:10px}'+
  '.qp-q{background:#fff;border:1.5px solid #dde4f0;border-radius:16px;padding:12px 14px}'+
  '.qp-q.new{animation:qp-new 1.1s ease}@keyframes qp-new{0%,35%{border-color:#4f46e5;box-shadow:0 0 0 4px rgba(79,70,229,.18)}100%{border-color:#dde4f0;box-shadow:none}}'+
  '.qp-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
  '.qp-n{font-weight:800;font-size:.8rem;color:#fff;background:#14213d;border-radius:999px;padding:3px 9px}'+
  '.qp-t{font-size:.78rem;font-weight:700;color:#4d6378}.qp-acts{margin-left:auto;display:flex;gap:6px}'+
  '.qp-x{font-weight:700;font-size:1.04rem;line-height:1.35;margin:8px 0}'+
  '.qp-c{display:grid;grid-template-columns:1fr 1fr;gap:6px}'+
  '.qp-c span{border:1.5px solid #e3e9f3;border-radius:10px;padding:7px 10px;font-size:.92rem;line-height:1.3;overflow-wrap:anywhere}'+
  '.qp-c span.ok{background:#dcf5ea;border-color:#0f766e;font-weight:700}.qp-c span.ok::after{content:" \\2713";color:#0f766e}'+
  '.qp-w{margin-top:8px;font-size:.88rem}.qp-w summary{cursor:pointer;font-weight:700;color:#3730a3}.qp-w p{margin:6px 0 0;line-height:1.45}.qp-w b{color:#12283b}'+
  '.qp-b{border:1.5px solid #c9d3e6;background:#fff;color:#1f3050;border-radius:999px;padding:7px 14px;font:700 .86rem Inter,system-ui,sans-serif;cursor:pointer}'+
  '.qp-b:hover{border-color:#4f46e5}.qp-b.go{background:#15803d;border-color:#15803d;color:#fff;padding:10px 20px;font-size:.95rem}.qp-b.go:hover{background:#116a32}'+
  '.qp-b:disabled{opacity:.45;cursor:default}'+
  '.qp-alts{margin-top:10px;border-top:1px solid #dde4f0;padding-top:10px;display:grid;gap:6px;max-height:280px;overflow:auto}'+
  '.qp-alt{display:flex;gap:10px;align-items:center;background:#f3f6fb;border-radius:12px;padding:8px 10px}.qp-alt div{flex:1;min-width:0;font-size:.9rem;line-height:1.3}.qp-alt small{display:block;color:#0f766e;font-weight:700;margin-top:2px}'+
  '.qp-none{font-size:.88rem;color:#4d6378}'+
  '@media(max-width:620px){.qp-ov{padding:0}.qp-p{border-radius:0;height:100%}.qp-c{grid-template-columns:1fr}.qp-h,.qp-l{padding:12px}.qp-acts{margin-left:0;width:100%}}';
  function close(){if(!ov)return;ov.remove();ov=null;document.removeEventListener('keydown',key,true);}
  function key(e){if(e.key==='Escape'){e.stopPropagation();close();}}
  function texts(){return qs.map(function(q){return q.type==='find'?'find:'+q.answer:q.text;});}
  function draw(list,flash){
    list.replaceChildren.apply(list,qs.map(function(q,i){
      var card=el('div','qp-q'+(flash===i?' new':'')),top=el('div','qp-top'),acts=el('div','qp-acts');
      var mine=!!q.tw,find=q.type==='find';
      top.append(el('span','qp-n',String(i+1)),el('span','qp-t',mine?'Your question':find?'Find it on the periodic table':q.label));
      if(!mine&&window.TTTopics.pool(q,texts()).length){
        acts.appendChild(btn('Swap',null,function(){
          var p=window.TTTopics.pool(q,texts());if(!p.length)return;
          qs[i]=p[Math.floor(Math.random()*p.length)];draw(list,i);}));
        if(!find)acts.appendChild(btn('Choose one',null,function(){
          var old=card.querySelector('.qp-alts');if(old){old.remove();return;}
          var box=el('div','qp-alts');
          window.TTTopics.pool(q,texts()).forEach(function(a){
            var row=el('div','qp-alt'),t=el('div',null,a.text);t.appendChild(el('small',null,'\u2713 '+a.choices[a.answer]));
            row.append(t,btn('Use this',null,function(){qs[i]=a;draw(list,i);}));box.appendChild(row);});
          card.appendChild(box);box.scrollIntoView({block:'nearest'});}));
      }
      top.appendChild(acts);card.appendChild(top);
      if(find){card.appendChild(el('div','qp-x',q.label+' '+(q.text||'')));}
      else{
        card.appendChild(el('div','qp-x',q.text||q.label));
        var c=el('div','qp-c');q.choices.forEach(function(x,k){c.appendChild(el('span',k===q.answer?'ok':'',x));});card.appendChild(c);
        var info=window.TTWhy&&window.TTWhy.find(q.text,q.choices,q.answer);
        if(info){var d=el('details','qp-w');d.appendChild(el('summary',null,info.mis?'See the explanation and misconception students will get':'See the explanation students will get'));
          var p1=el('p');p1.append(el('b',null,'Why it\u2019s correct: '),document.createTextNode(info.why));d.appendChild(p1);
          if(info.mis){var p2=el('p');p2.append(el('b',null,'Common misconception (\u201c'+info.mis.choice+'\u201d): '),document.createTextNode(info.mis.why));d.appendChild(p2);}
          card.appendChild(d);}
      }
      return card;}));
  }
  function openIt(){
    close();qs=B.gen()||[];if(!qs.length)return;
    var p=el('div','qp-p'),h=el('div','qp-h'),t=el('div'),list=el('div','qp-l');
    p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label','Preview your questions');
    t.append(el('h2',null,'Your questions'),el('p',null,'The answers are marked, so look these over before you put your screen up for the class.'));
    h.append(t,btn('New set',null,function(){qs=B.gen()||qs;draw(list);list.scrollTop=0;}),btn('Cancel',null,close),
      btn('Start game with these','go',function(){var set=qs.slice();close();B.launch(set);}));
    p.append(h,list);ov=el('div','qp-ov');ov.appendChild(p);
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    document.addEventListener('keydown',key,true);
    draw(list);document.body.appendChild(ov);
    if(window.TTWhy)window.TTWhy.load().then(function(){if(ov)draw(list);},function(){});
  }
  window.TTQPick={init:function(b){
    B=b;
    var make=document.getElementById('tlMake');if(!make||document.getElementById('tlPreview'))return;
    var st=el('style',null,CSS);document.head.appendChild(st);
    var pv=el('button','btn ghost','Preview & swap questions');pv.type='button';pv.id='tlPreview';
    pv.onclick=function(){if(window.TTTopics.ready())openIt();};
    make.insertAdjacentElement('afterend',pv);
    var box=document.querySelector('#s-lset .livebox'),tp=box&&box.querySelector('.tp');
    if(tp){var vis=function(){if(pv.hidden!==tp.hidden)pv.hidden=tp.hidden;};vis();
      new MutationObserver(vis).observe(tp,{attributes:true,attributeFilter:['hidden']});}
  }};
})();
