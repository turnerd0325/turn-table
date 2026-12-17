/* Turn-Table: "why" boxes for the built-in quiz questions.
   After an answer is revealed, show a large Correct answer box and, when a wrong choice is a common
   misconception, a smaller Common misconception box beside it. Text lives in tt-quizwhy.js, loaded on demand.
   Nothing here runs before a reveal, and explanations are never put into question data sent to students. */
(function(){
  'use strict';
  var loading=null;
  function load(){
    if(window.TT_QW)return Promise.resolve();
    if(loading)return loading;
    loading=new Promise(function(res,rej){
      var s=document.createElement('script');s.src='tt-quizwhy.js?v=1';
      s.onload=function(){res();};s.onerror=function(){loading=null;s.remove();rej(new Error('why'));};
      document.head.appendChild(s);});
    return loading;
  }
  function find(text,choices,ans){
    var M=window.TT_QW;if(!M||!text||!choices||choices[ans]==null)return null;
    var k=text+'|'+choices[ans],wr=choices.filter(function(c,i){return i!==ans;}).sort();
    var e=M[k+'|'+wr.join('|')]||M[k];if(!e)return null;
    var mi=e.length>1?choices.indexOf(e[1]):-1;
    return {answer:String(choices[ans]),why:e[0],mis:mi>=0&&mi!==ans?{choice:e[1],i:mi,why:e[2]}:null};
  }
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  var CSS=
  '.wy{container-type:inline-size;width:100%;text-align:left}'+
  '.wy-row{display:grid;gap:12px;grid-template-columns:1fr;align-items:stretch}'+
  '.wy-box{border-radius:18px;padding:14px 16px;background:#fff;color:#12283b;border:3px solid;box-shadow:0 10px 26px rgba(8,20,40,.18);animation:wy-in .45s cubic-bezier(.2,.9,.3,1.2) both}'+
  '.wy-ok{border-color:#15915b;background:#f0fbf5}'+
  '.wy-mis{border-color:#e39b12;background:#fffaeb;animation-delay:.22s}'+
  '.wy-tag{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:5px 12px;color:#fff;font-weight:800;font-size:.74rem;letter-spacing:.07em;text-transform:uppercase}'+
  '.wy-ok .wy-tag{background:#117a4c;font-size:.82rem}.wy-mis .wy-tag{background:#9a6200}'+
  '.wy-tag i{font-style:normal;display:grid;place-items:center;width:1.45em;height:1.45em;border-radius:50%;background:rgba(255,255,255,.22);letter-spacing:0}'+
  '.wy-a{font-weight:800;line-height:1.25;margin:10px 0 0;overflow-wrap:anywhere}'+
  '.wy-ok .wy-a{font-size:1.4rem;color:#0c5134}.wy-mis .wy-a{font-size:1rem;color:#714800}'+
  '.wy-k{display:block;margin:10px 0 3px;font-size:.72rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase}'+
  '.wy-ok .wy-k{color:#117a4c}.wy-mis .wy-k{color:#9a6200}'+
  '.wy-t{margin:0;line-height:1.45;font-weight:500}.wy-ok .wy-t{font-size:1.14rem}.wy-mis .wy-t{font-size:.95rem}'+
  '@container (min-width:640px){.wy-row.two{grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);align-items:start}.wy-ok{min-height:100%;padding:18px 22px}}'+
  '@keyframes wy-in{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:none}}'+
  '@media(prefers-reduced-motion:reduce){.wy-box{animation:none}}'+
  /* student live screen */
  '.lg-res.has-wy{width:min(1040px,100%);gap:10px}.lg-res.has-wy .lg-resico{width:64px;height:64px}.lg-res.has-wy .lg-resico svg{width:38px;height:38px}'+
  /* projector pop-up */
  '.wyp{position:fixed;z-index:40;left:0;right:0;display:flex;align-items:center;justify-content:center;padding:10px 3vw;background:rgba(7,12,32,.72);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}.wyp[hidden]{display:none}'+
  '.wyp-in{width:min(1500px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:14px}'+
  '.wyp-q{color:#fff;font-weight:800;text-align:center;line-height:1.25;font-size:clamp(1.15rem,2.3vw,2.1rem);text-wrap:balance}'+
  '.wyp .wy-row{gap:1.4vw}.wyp .wy-box{padding:clamp(14px,1.6vw,26px);border-width:4px;border-radius:24px}'+
  '.wyp .wy-ok .wy-tag{font-size:clamp(.9rem,1.35vw,1.3rem)}.wyp .wy-mis .wy-tag{font-size:clamp(.78rem,1.05vw,1rem)}'+
  '.wyp .wy-ok .wy-a{font-size:clamp(1.5rem,2.8vw,2.7rem)}.wyp .wy-mis .wy-a{font-size:clamp(1.05rem,1.6vw,1.5rem)}'+
  '.wyp .wy-ok .wy-t{font-size:clamp(1.15rem,2vw,1.95rem)}.wyp .wy-mis .wy-t{font-size:clamp(.98rem,1.45vw,1.38rem)}'+
  '.wyp .wy-k{font-size:clamp(.72rem,.95vw,.95rem)}'+
  '.wyp-btn,.wyp-open{align-self:center;border:0;border-radius:999px;background:#fff;color:#14213d;font:800 1rem Inter,system-ui,sans-serif;padding:11px 22px;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.25)}'+
  '.wyp-open{position:fixed;z-index:39;background:#ffd35a}.wyp-open[hidden]{display:none}'+
  /* assigned quiz */
  '.asg-p.narrow.has-wy{max-width:940px}.asg-why{margin-top:12px}';
  var st=el('style',null,CSS);document.head.appendChild(st);
  function part(kind,tag,icon,head,kicker,body){
    var b=el('section','wy-box wy-'+kind),t=el('span','wy-tag');t.append(el('i',null,icon),document.createTextNode(tag));
    b.append(t,el('div','wy-a',head),el('span','wy-k',kicker),el('p','wy-t',body));return b;
  }
  function boxes(info,letters){
    var w=el('div','wy'),r=el('div','wy-row'+(info.mis?' two':''));
    r.appendChild(part('ok','Correct answer','\u2713',info.answer,'Why it\u2019s correct',info.why));
    if(info.mis)r.appendChild(part('mis','Common misconception','!','\u201c'+info.mis.choice+'\u201d','Why that\u2019s not it',info.mis.why));
    w.appendChild(r);return w;
  }

  /* projector: pops up over the reveal, with a way back to the chart and leaderboard */
  var pop=null,open=null,token=0,timer=0;
  function place(){
    if(!pop)return;
    var f=document.getElementById('tlFull'),m=document.getElementById('tlMain'),
      fr=f&&f.getBoundingClientRect(),mr=m&&!m.hidden&&m.getBoundingClientRect(),
      top=fr&&fr.height?fr.bottom+8:64,bot=mr&&mr.height?mr.top-8:innerHeight;
    pop.style.top=top+'px';pop.style.height=Math.max(120,bot-top)+'px';
    open.style.right='16px';open.style.top=top+'px';
  }
  function clear(){token++;clearTimeout(timer);if(pop){pop.remove();open.remove();pop=open=null;}}
  function teacher(q,ans){
    clear();if(!q||q.type!=='mc')return;
    var my=token;
    load().then(function(){
      if(my!==token)return;
      var info=find(q.text,q.choices,ans);if(!info)return;
      pop=el('div','wyp');pop.hidden=true;
      var inn=el('div','wyp-in'),b=el('button','wyp-btn','See scores');b.type='button';
      inn.append(el('div','wyp-q',q.text),boxes(info),b);pop.appendChild(inn);
      open=el('button','wyp-open','Show explanation');open.type='button';open.hidden=true;
      var set=function(on){pop.hidden=!on;open.hidden=on;place();setTimeout(place,400);};
      b.onclick=function(){set(false);b.blur();};open.onclick=function(){clearTimeout(timer);set(true);open.blur();};
      var scr=document.getElementById('s-livet');document.body.append(pop,open);
      if(!scr.__wy){scr.__wy=1;new MutationObserver(function(){if(scr.hidden)clear();}).observe(scr,{attributes:true,attributeFilter:['hidden']});}
      place();open.hidden=false;
      timer=setTimeout(function(){if(my===token)set(true);},2600);
    }).catch(function(){});
  }
  addEventListener('resize',place);

  function student(root,q,ans){
    if(!root||!q||q.type!=='mc')return;
    load().then(function(){
      if(!root.isConnected)return;
      var info=find(q.text,q.choices,ans);if(!info)return;
      var a=root.querySelector('.lg-resans');if(!a)return;
      root.classList.add('has-wy');a.replaceWith(boxes(info));
    }).catch(function(){});
  }
  function assigned(panelBody,after,text,choices,ans){
    load().then(function(){
      if(!after.isConnected)return;
      var info=find(text,choices,ans);if(!info)return;
      var p=panelBody.closest('.asg-p');if(p)p.classList.add('has-wy');
      var w=boxes(info);w.classList.add('asg-why');after.insertAdjacentElement('afterend',w);
    }).catch(function(){});
  }
  window.TTWhy={load:load,find:find,boxes:boxes,teacher:teacher,clear:clear,student:student,assigned:assigned};
})();
