/* Turn-Table: Teacher Twist.
   A teacher keeps the standard game or adds their own touch before a session:
   - Live Quiz (teacher-led): their own multiple-choice questions, alone or mixed with the built-in ones.
   - Games students play on their own devices: a note to the class and warm-up questions, saved with the
     class (tt_a_set_twist) and delivered in the class info each student device already loads.
   Students' answers to warm-up questions are never sent anywhere or saved. */
(function(){
  'use strict';
  var BR=null, LIVE_MAX=30, CLASS_MAX=12, NO_CARD={'s-speed':1,'s-diner':1,'s-live':1,'s-join':1};

  function h(tag,attrs){
    var e=document.createElement(tag),i,k;
    if(attrs)for(k in attrs){if(attrs[k]==null||attrs[k]===false)continue;
      if(k==='class')e.className=attrs[k];else if(k.slice(0,2)==='on')e[k]=attrs[k];else if(k==='text')e.textContent=attrs[k];else e.setAttribute(k,attrs[k]===true?'':attrs[k]);}
    for(i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)));}
    return e;
  }
  function shuffled(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function blankQ(){return {q:'',c:['','','',''],a:0};}
  /* a question counts once it has text, at least two answers, and the marked answer is filled in */
  function cleanQs(qs){
    var out=[];(qs||[]).forEach(function(q){
      var text=String(q.q||'').replace(/\s+/g,' ').trim(),ch=[],ans=-1;
      (q.c||[]).slice(0,4).forEach(function(c,i){c=String(c||'').replace(/\s+/g,' ').trim();if(c){if(i===q.a)ans=ch.length;ch.push(c);}});
      if(text&&ch.length>=2&&ans>=0)out.push({q:text,c:ch,a:ans});
    });return out;
  }
  function fromClean(qs){return (qs||[]).map(function(q){var c=q.c.slice(0,4);while(c.length<4)c.push('');return {q:q.q,c:c,a:q.a};});}

  /* ---------- styles ---------- */
  var css=`
.tw-box{font-family:Inter,system-ui,sans-serif;color:#12283b;text-align:left}
.tw-switch{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#e9eff5;border-radius:16px;padding:6px;margin:4px 0 12px;max-width:640px}
.tw-switch button{font:inherit;text-align:left;border:0;background:transparent;border-radius:12px;padding:10px 14px;cursor:pointer;color:#42566a;transition:background .18s ease,box-shadow .18s ease,color .18s ease,transform .12s ease}
.tw-switch button b{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:750;color:inherit}
.tw-switch button small{display:block;margin-top:2px;font-size:12.5px;font-weight:500;line-height:1.3}
.tw-switch button i{flex:none;width:16px;height:16px;border-radius:50%;box-shadow:inset 0 0 0 2px #8ea0b2;background:#fff;transition:box-shadow .18s ease}
.tw-switch button[aria-checked=true]{background:#fff;color:#12283b;box-shadow:0 1px 2px rgba(18,40,59,.12),0 8px 18px -10px rgba(18,40,59,.45)}
.tw-switch button[aria-checked=true] i{box-shadow:inset 0 0 0 5px #1e8c74}
.tw-switch button.tw-t[aria-checked=true]{background:linear-gradient(135deg,#12283b,#1b4a5a);color:#fff}
.tw-switch button.tw-t[aria-checked=true] i{box-shadow:inset 0 0 0 5px #e8833a}
.tw-switch button:active{transform:scale(.985)}
.tw-switch button:focus-visible,.tw-btn:focus-visible,.tw-q input:focus-visible,.tw-q textarea:focus-visible,.tw-note:focus-visible{outline:3px solid #7fd3c0;outline-offset:2px}
.tw-panel{border-radius:16px;background:#f6f9fc;box-shadow:inset 0 0 0 1px rgba(18,40,59,.08);padding:14px 16px;margin:0 0 14px;animation:twIn .22s ease-out both}
@keyframes twIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.tw-h{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:0 0 4px;font:650 19px/1.2 Fraunces,Georgia,serif;color:#12283b}
.tw-h small{font:600 12.5px Inter,system-ui,sans-serif;color:#5c6f82}
.tw-p{margin:0 0 10px;font-size:14px;line-height:1.45;color:#42566a}
.tw-lab{display:block;font-size:13px;font-weight:700;color:#12283b;margin:10px 0 4px}
.tw-note,.tw-q textarea,.tw-q input[type=text]{font:inherit;font-size:15px;width:100%;box-sizing:border-box;border:1.5px solid #cdd8e3;border-radius:10px;padding:8px 10px;background:#fff;color:#12283b}
.tw-note,.tw-q textarea{resize:vertical;min-height:44px}
.tw-qs{display:grid;gap:10px;margin:8px 0}
.tw-q{background:#fff;border-radius:14px;padding:12px 12px 10px;box-shadow:0 1px 2px rgba(18,40,59,.08),0 0 0 1px rgba(18,40,59,.06);animation:twIn .2s ease-out both}
.tw-qtop{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.tw-qtop b{font:650 15px Fraunces,Georgia,serif;color:#1e8c74}
.tw-qtop .tw-x{margin-left:auto}
.tw-ch{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
.tw-ch label{display:flex;align-items:center;gap:6px;border-radius:10px;padding:3px 4px 3px 8px;background:#f1f5f9;transition:background .15s ease,box-shadow .15s ease}
.tw-ch label.on{background:#e3f5ef;box-shadow:inset 0 0 0 1.5px #1e8c74}
.tw-ch label span{font-size:12px;font-weight:800;color:#5c6f82;width:14px}
.tw-ch label.on span{color:#1e8c74}
.tw-ch input[type=radio]{accent-color:#1e8c74;width:17px;height:17px;flex:none;margin:0}
.tw-ch input[type=text]{border-color:transparent;background:transparent;padding:6px 6px}
.tw-hint{font-size:12.5px;color:#5c6f82;margin:6px 0 0}
.tw-row{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-top:10px}
.tw-row label{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600;color:#12283b}
.tw-row input{accent-color:#1e8c74;width:17px;height:17px;margin:0}
.tw-btn{font:inherit;font-weight:700;font-size:14.5px;border-radius:10px;padding:8px 14px;cursor:pointer;border:1.5px solid #1e8c74;background:#1e8c74;color:#fff;transition:transform .12s ease,filter .15s ease,box-shadow .15s ease;box-shadow:0 2px 0 rgba(8,60,48,.35)}
.tw-btn:hover{filter:brightness(1.06);transform:translateY(-1px)}
.tw-btn:active{transform:translateY(1px);box-shadow:none}
.tw-btn.ghost{background:#fff;color:#12283b;border-color:#cdd8e3;box-shadow:none}
.tw-btn.tw-x{padding:3px 9px;font-size:12.5px;color:#8a2a2a;border-color:#ecd3d3;background:#fff;box-shadow:none}
.tw-btn:disabled{opacity:.55;cursor:default;transform:none}
.tw-msg{font-size:13.5px;font-weight:600;min-height:18px;margin:8px 0 0;color:#1e6f5c}
.tw-msg.bad{color:#a12828}
.tw-live{display:inline-flex;align-items:center;gap:6px;font:700 12px Inter,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;border-radius:999px;padding:4px 10px;background:#e9eff5;color:#5c6f82}
.tw-live.on{background:#fdebdc;color:#a8500f}
.tw-live.on::before{content:"";width:7px;height:7px;border-radius:50%;background:#e8833a}
.tw-card{margin-top:14px}
/* student side */
.tw-menu{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 14px;border-radius:14px;background:linear-gradient(135deg,#12283b,#1b4a5a);color:#fff;font:600 15px/1.35 Inter,system-ui,sans-serif;box-shadow:0 12px 24px -16px rgba(18,40,59,.9)}
.tw-menu b{flex:none;font:800 11.5px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;background:#e8833a;border-radius:999px;padding:5px 10px}
.tw-ov{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:16px;background:rgba(10,24,38,.72);animation:twFade .2s ease-out both;font-family:Inter,system-ui,sans-serif}
@keyframes twFade{from{opacity:0}to{opacity:1}}
.tw-pop{width:min(640px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#fff;border-radius:22px;box-shadow:0 30px 70px -20px rgba(0,0,0,.6);animation:twPop .26s cubic-bezier(.2,.9,.3,1.1) both;color:#12283b}
@keyframes twPop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
.tw-pophead{display:flex;align-items:center;gap:12px;padding:14px 18px;border-radius:22px 22px 0 0;background:linear-gradient(135deg,#12283b,#1e6f6a);color:#fff}
.tw-pophead img{width:34px;height:35px;flex:none;background:#fff;border-radius:9px;padding:3px}
.tw-pophead b{font:650 21px/1.15 Fraunces,Georgia,serif}
.tw-pophead small{display:block;font-size:12.5px;opacity:.85;font-weight:500}
.tw-popbody{padding:16px 18px 18px}
.tw-quote{margin:0 0 14px;padding:12px 14px;border-radius:14px;background:#fff6e0;box-shadow:inset 4px 0 0 #e8833a;font-size:18px;line-height:1.35;font-weight:650}
.tw-ask{font-size:21px;line-height:1.3;font-weight:750;margin:0 0 12px}
.tw-kick{font:800 11.5px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#1e8c74;margin:0 0 6px}
.tw-ans{display:grid;gap:8px}
.tw-ans button{font:inherit;font-size:17px;font-weight:650;text-align:left;display:flex;align-items:center;gap:10px;border:2px solid #d5dfe9;background:#fff;color:#12283b;border-radius:14px;padding:11px 14px;cursor:pointer;transition:transform .12s ease,border-color .15s ease,background .15s ease}
.tw-ans button:not(:disabled):hover{border-color:#1e8c74;transform:translateY(-1px)}
.tw-ans button span{flex:none;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:#12283b;color:#fff;font-size:14px;font-weight:800}
.tw-ans button.ok{border-color:#1e8c74;background:#e3f5ef}.tw-ans button.ok span{background:#1e8c74}
.tw-ans button.no{border-color:#d46a6a;background:#fdeeee}.tw-ans button.no span{background:#b83b3b}
.tw-ans button:disabled{cursor:default}
.tw-res{min-height:24px;margin:12px 0 0;font-size:16.5px;font-weight:700}
.tw-res.ok{color:#17705c}.tw-res.no{color:#a12828}
.tw-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px}
.tw-foot .tw-btn{font-size:16.5px;padding:10px 20px}
.tw-skip{font:inherit;font-size:13.5px;background:none;border:0;color:#5c6f82;text-decoration:underline;cursor:pointer;padding:6px}
@media (max-width:560px){.tw-switch{grid-template-columns:1fr}.tw-ch{grid-template-columns:1fr}.tw-ask{font-size:19px}}
@media (prefers-reduced-motion:reduce){.tw-panel,.tw-q,.tw-ov,.tw-pop{animation:none}.tw-switch button,.tw-btn,.tw-ans button{transition:none}}
`;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  /* ---------- shared pieces ---------- */
  function modeSwitch(on,labels,cb){
    var a=h('button',{type:'button',role:'radio','aria-checked':String(!on)},h('b',null,h('i'),labels[0]),h('small',{text:labels[1]}));
    var b=h('button',{type:'button',role:'radio','aria-checked':String(!!on),class:'tw-t'},h('b',null,h('i'),'Teacher Twist'),h('small',{text:labels[2]}));
    var box=h('div',{class:'tw-switch',role:'radiogroup','aria-label':'Game mode'},a,b);
    function set(v,quiet){a.setAttribute('aria-checked',String(!v));b.setAttribute('aria-checked',String(!!v));if(!quiet)cb(!!v);}
    a.onclick=function(){set(false);};b.onclick=function(){set(true);};
    box.set=function(v){set(v,true);};
    return box;
  }
  function editor(S,max,changed){
    var list=h('div',{class:'tw-qs'}),count=h('small'),add=h('button',{type:'button',class:'tw-btn ghost',text:'+ Add a question'});
    function draw(focusLast){
      list.replaceChildren.apply(list,S.qs.map(function(q,qi){
        var name='twq'+Math.random().toString(36).slice(2);
        var ta=h('textarea',{rows:2,maxlength:240,placeholder:'Type your question','aria-label':'Question '+(qi+1)});ta.value=q.q;
        ta.oninput=function(){q.q=ta.value;changed();};
        var rows=q.c.map(function(c,ci){
          var rad=h('input',{type:'radio',name:name,'aria-label':'Answer '+'ABCD'[ci]+' is correct'});rad.checked=q.a===ci;
          var inp=h('input',{type:'text',maxlength:90,placeholder:ci<2?'Answer '+'ABCD'[ci]:'Answer '+'ABCD'[ci]+' (optional)','aria-label':'Answer '+'ABCD'[ci]});inp.value=c;
          var lab=h('label',{class:q.a===ci?'on':''},rad,h('span',{text:'ABCD'[ci]}),inp);
          inp.oninput=function(){q.c[ci]=inp.value;changed();};
          rad.onchange=function(){q.a=ci;Array.prototype.forEach.call(lab.parentNode.children,function(l,i){l.classList.toggle('on',i===ci);});changed();};
          return lab;
        });
        var del=h('button',{type:'button',class:'tw-btn tw-x',text:'Remove','aria-label':'Remove question '+(qi+1)});
        del.onclick=function(){S.qs.splice(qi,1);draw();changed();};
        var card=h('div',{class:'tw-q'},h('div',{class:'tw-qtop'},h('b',{text:'Question '+(qi+1)}),del),ta,h('div',{class:'tw-ch'},rows[0],rows[1],rows[2],rows[3]));
        if(focusLast&&qi===S.qs.length-1)setTimeout(function(){ta.focus();},0);
        return card;
      }));
      count.textContent=cleanQs(S.qs).length+' ready · up to '+max;
      add.disabled=S.qs.length>=max;
    }
    add.onclick=function(){if(S.qs.length<max){S.qs.push(blankQ());draw(true);changed();}};
    var box=h('div',null,h('div',{class:'tw-h'},'Your questions',count),
      h('p',{class:'tw-hint',text:'Type the answers and tap the circle next to the correct one. Two answers make a true-or-false question.'}),list,add);
    box.redraw=draw;box.tick=function(){count.textContent=cleanQs(S.qs).length+' ready · up to '+max;};
    draw();return box;
  }

  /* ================= 1. LIVE QUIZ ================= */
  var LQ={on:false,mode:'only',shuffle:true,qs:[]},lqUI=null;
  function lqKey(){var id='';try{id=BR.teacherId();}catch(e){}return 'tt_twist_live_'+id;}
  function lqLoad(){try{var o=JSON.parse(localStorage.getItem(lqKey())||'null');if(o&&Array.isArray(o.qs)){LQ.on=!!o.on;LQ.mode=o.mode==='mix'?'mix':'only';LQ.shuffle=o.shuffle!==false;LQ.qs=o.qs.slice(0,LIVE_MAX).map(function(q){return {q:String(q.q||''),c:[0,1,2,3].map(function(i){return String((q.c||[])[i]||'');}),a:+q.a||0};});return;}}catch(e){}
    LQ.on=false;LQ.mode='only';LQ.shuffle=true;LQ.qs=[];}
  function lqSave(){try{localStorage.setItem(lqKey(),JSON.stringify(LQ));}catch(e){}}
  function lqBuild(){
    var box=document.querySelector('#s-lset .livebox');if(!box||box.querySelector('.tw-box'))return;
    var wrap=h('div',{class:'tw-box'}),panel=h('div',{class:'tw-panel',hidden:true}),msg=h('p',{class:'tw-msg',role:'status'});
    var ed=null;
    var only=h('input',{type:'radio',name:'twLqMode'}),mix=h('input',{type:'radio',name:'twLqMode'}),shuf=h('input',{type:'checkbox'});
    function sync(){
      panel.hidden=!LQ.on;only.checked=LQ.mode==='only';mix.checked=LQ.mode==='mix';shuf.checked=LQ.shuffle;
      var n=document.getElementById('tlN');if(n)n.disabled=LQ.on&&LQ.mode==='only';
      msg.textContent='';msg.className='tw-msg';
    }
    function changed(){lqSave();if(ed)ed.tick();msg.textContent='';}
    only.onchange=function(){LQ.mode='only';lqSave();sync();};mix.onchange=function(){LQ.mode='mix';lqSave();sync();};
    shuf.onchange=function(){LQ.shuffle=shuf.checked;lqSave();};
    var sw=modeSwitch(false,['Standard game','The built-in questions, ready to go.','Add your own questions for this class.'],function(v){
      LQ.on=v;if(v&&!LQ.qs.length){LQ.qs.push(blankQ());if(ed)ed.redraw();}lqSave();sync();});
    function fill(){
      lqLoad();sw.set(LQ.on);
      ed=editor(LQ,LIVE_MAX,changed);
      panel.replaceChildren(ed,
        h('div',{class:'tw-row'},h('label',null,only,'Only my questions'),h('label',null,mix,'Mix mine with the built-in questions')),
        h('div',{class:'tw-row'},h('label',null,shuf,'Shuffle the question and answer order')),
        h('p',{class:'tw-hint',text:'Your questions stay on this computer, ready for your next class. Students see them marked "Your teacher\u2019s question".'}));
      sync();
    }
    wrap.append(sw,panel,msg);box.insertBefore(wrap,box.firstChild);
    lqUI={fill:fill,msg:msg};fill();
    /* refill for whoever is signed in each time the setup screen opens */
    var sec=document.getElementById('s-lset');
    new MutationObserver(function(){if(!sec.hidden)fill();}).observe(sec,{attributes:true,attributeFilter:['hidden']});
    /* a twist with no finished question cannot start */
    box.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('#tlMake');if(!b||!LQ.on)return;
      if(!cleanQs(LQ.qs).length){e.stopImmediatePropagation();e.preventDefault();
        msg.className='tw-msg bad';msg.textContent='Finish at least one question first: the question, two answers, and the correct one marked. Or switch back to Standard game.';}
    },true);
  }
  function lqQuestions(){
    return cleanQs(LQ.qs).map(function(q){
      var idx=q.c.map(function(_,i){return i;});if(LQ.shuffle)idx=shuffled(idx);
      return {type:'mc',label:'Your teacher\u2019s question',text:q.q,choices:idx.map(function(i){return q.c[i];}),answer:idx.indexOf(q.a),tw:1};
    });
  }
  function lqWrap(orig){
    return function(n,mix){
      var mine=[];try{if(LQ.on)mine=lqQuestions();}catch(e){}
      if(!mine.length)return orig(n,mix);
      if(LQ.shuffle)mine=shuffled(mine);
      if(LQ.mode==='only'||mine.length>=n)return mine.slice(0,40);
      var base=orig(n-mine.length,mix)||[];
      if(!LQ.shuffle)return mine.concat(base).slice(0,40);
      mine.forEach(function(q){base.splice(Math.floor(Math.random()*(base.length+1)),0,q);});
      return base.slice(0,40);
    };
  }

  /* ================= 2. TEACHER DASHBOARD: twist for student-played games ================= */
  var DRAFT={};
  function mountDash(node,o){
    if(!node||!o||!o.cls)return;var C=o.cls;
    var D=DRAFT[C.id];
    if(!D){var t=C.twist||{};D=DRAFT[C.id]={on:!!t.on,note:t.note||'',qs:fromClean(t.qs),dirty:false};}
    var live=h('span',{class:'tw-live'}),panel=h('div',{class:'tw-panel'}),msg=h('p',{class:'tw-msg',role:'status'});
    function liveTxt(){var on=!!(C.twist&&C.twist.on);live.className='tw-live'+(on?' on':'');live.textContent=on?'On for this class':'Standard';}
    function say(t,bad){msg.className='tw-msg'+(bad?' bad':'');msg.textContent=t;}
    async function save(on){
      var body={on:on,note:D.note,qs:cleanQs(D.qs)};
      if(on&&!body.note.trim()&&!body.qs.length){say('Add a note or at least one finished question first.',true);return false;}
      say('Saving\u2026');
      try{
        var r=await o.rpc('tt_a_set_twist',{p_class:C.id,p_twist:body},10000);
        if(r&&r.error==='expired'){say('');if(o.needWrite)o.needWrite();return false;}
        if(!r||!r.ok)throw 0;
        C.twist=r.twist;D.dirty=false;liveTxt();
        say(on?'Saved. Students see it the next time they open their menu.':'Back to the standard games. Your twist is kept for later.');
        return true;
      }catch(e){say('That did not save. Check the Wi-Fi and try again.',true);return false;}
    }
    var note=h('textarea',{class:'tw-note',rows:2,maxlength:200,id:'twNote'+C.id,placeholder:'Example: Reach level 3 in Siege Lab, then write down the launch angle that worked best.'});note.value=D.note;
    note.oninput=function(){D.note=note.value;D.dirty=true;};
    var ed=editor(D,CLASS_MAX,function(){D.dirty=true;ed.tick();});
    var saveB=h('button',{type:'button',class:'tw-btn',text:'Save twist'}),prevB=h('button',{type:'button',class:'tw-btn ghost',text:'Preview what students see'});
    saveB.onclick=async function(){saveB.disabled=true;await save(true);saveB.disabled=false;};
    prevB.onclick=function(){var qs=cleanQs(D.qs);
      if(!D.note.trim()&&!qs.length){say('Add a note or a question to preview.',true);return;}
      card({note:D.note.trim(),q:qs[0]||null,teacher:(o.teacher&&o.teacher.name)||'Your teacher',preview:true});};
    panel.append(h('label',{class:'tw-lab',for:note.id,text:'A note or challenge for this class (optional)'}),note,
      h('div',{style:'height:12px'}),ed,
      h('p',{class:'tw-hint',text:'Each student gets one of your questions as a warm-up when they open a game, until they have seen them all. Answers are not graded, saved or shared.'}),
      h('div',{class:'tw-row'},saveB,prevB));
    var sw=modeSwitch(D.on,['Standard games','Every game exactly as built.','Add a note and your own warm-up questions.'],async function(v){
      D.on=v;panel.hidden=!v;
      if(!v){if(C.twist&&C.twist.on){var ok=await save(false);if(!ok){D.on=true;sw.set(true);panel.hidden=false;}}else say('');}
      else say(C.twist&&C.twist.on?'':'Fill it in, then tap Save twist to switch it on for this class.');
    });
    panel.hidden=!D.on;liveTxt();
    node.className='card tw-card tw-box';
    node.replaceChildren(h('div',{class:'tw-h'},'Teacher Twist for '+C.name,live),
      h('p',{class:'tw-p',text:'Keep the standard games, or add your own touch for this class before students play on their own devices.'}),sw,panel,msg);
  }

  /* ================= 3. STUDENTS ================= */
  function twistNow(){try{var P=BR.prof();if(P&&P.cloud&&P.cinfo&&P.cinfo.twist)return {t:P.cinfo.twist,id:P.cloud.id,teacher:P.cinfo.teacher};}catch(e){}return null;}
  function seenGet(X){try{var o=JSON.parse(localStorage.getItem('tt_tw_'+X.id)||'null');if(o&&o.at===X.t.at)return o;}catch(e){}return {at:X.t.at,i:0,notes:{}};}
  function seenPut(X,o){try{localStorage.setItem('tt_tw_'+X.id,JSON.stringify(o));}catch(e){}}
  var open=null;
  function card(o){
    if(open)open.remove();
    var who=o.teacher&&o.teacher!=='Your teacher'?o.teacher+'\u2019s twist':'Your teacher\u2019s twist';
    var res=h('p',{class:'tw-res',role:'status'}),go=h('button',{type:'button',class:'tw-btn',text:o.q?'Start playing':'Got it'});
    var body=h('div',{class:'tw-popbody'});
    if(o.note)body.append(h('p',{class:'tw-quote',text:o.note}));
    var done=!o.q;
    if(o.q){
      var btns=o.q.c.map(function(c,i){return h('button',{type:'button'},h('span',{text:'ABCD'[i]}),c);});
      btns.forEach(function(b,i){b.onclick=function(){
        if(done)return;done=true;var ok=i===o.q.a;
        btns.forEach(function(x){x.disabled=true;});btns[o.q.a].classList.add('ok');if(!ok)b.classList.add('no');
        res.className='tw-res '+(ok?'ok':'no');res.textContent=ok?'That\u2019s right.':'Not quite. The answer is '+'ABCD'[o.q.a]+': '+o.q.c[o.q.a];
        go.hidden=false;go.focus();
      };});
      body.append(h('p',{class:'tw-kick',text:'Warm-up question'}),h('p',{class:'tw-ask',text:o.q.q}),h('div',{class:'tw-ans'},btns[0],btns[1],btns[2],btns[3]),res);
      go.hidden=true;
    }
    var skip=o.q?h('button',{type:'button',class:'tw-skip',text:'Skip'}):h('span');
    body.append(h('div',{class:'tw-foot'},skip,go));
    var pop=h('div',{class:'tw-pop',role:'dialog','aria-modal':'true','aria-label':who},
      h('div',{class:'tw-pophead'},h('img',{src:'shl-mark.webp',alt:'The Science Hook Lab'}),h('div',null,h('b',{text:who}),h('small',{text:o.preview?'Preview: this is what your students see':'Before you play'}))),body);
    var ov=h('div',{class:'tw-ov'},pop);
    function close(){ov.remove();if(open===ov)open=null;document.removeEventListener('keydown',key,true);if(o.done)o.done();}
    function key(e){if(e.key==='Escape'){e.stopPropagation();close();}else if(!pop.contains(e.target)&&e.key!=='Tab'){e.stopPropagation();}}
    go.onclick=close;if(o.q)skip.onclick=close;
    document.addEventListener('keydown',key,true);
    document.body.append(ov);open=ov;
    setTimeout(function(){var f=pop.querySelector('.tw-ans button')||go;try{f.focus();}catch(e){}},30);
  }
  function gameKey(){
    var s=document.querySelector('main .screen:not([hidden])')||document.querySelector('.screen:not([hidden])');if(!s)return null;
    if(NO_CARD[s.id])return null;return s.id+(s.dataset&&s.dataset.g?':'+s.dataset.g:'');
  }
  function onGameOpen(){
    if(open||!document.body.classList.contains('ingame'))return;
    var X=twistNow();if(!X)return;var k=gameKey();if(!k)return;
    var S=seenGet(X),qs=Array.isArray(X.t.qs)?X.t.qs:[],day=new Date().toISOString().slice(0,10);
    var q=S.i<qs.length?qs[S.i]:null,note=String(X.t.note||'').trim();
    if(!q&&(!note||S.notes[k]===day))return;
    if(q&&!(q.c&&q.c.length>=2)){S.i++;seenPut(X,S);return;}
    card({note:note,q:q,teacher:X.teacher,done:function(){if(q)S.i++;S.notes[k]=day;seenPut(X,S);}});
  }
  function menuBanner(){
    var m=document.getElementById('s-menu');if(!m)return;
    var X=m.hidden?null:twistNow(),note=X?String(X.t.note||'').trim():'',b=m.querySelector(':scope > .tw-menu');
    if(!note){if(b)b.remove();return;}
    var who=X.teacher&&X.teacher!=='Your teacher'?X.teacher+'\u2019s twist':'Teacher\u2019s twist';
    if(b&&b.dataset.k===who+note&&m.firstElementChild===b)return;
    if(b)b.remove();
    b=h('div',{class:'tw-menu'},h('b',{text:who}),h('span',{text:note}));b.dataset.k=who+note;m.insertBefore(b,m.firstChild);
  }
  function start(){
    try{lqBuild();}catch(e){console.error(e);}
    var was=document.body.classList.contains('ingame'),t=0;
    new MutationObserver(function(){
      var now=document.body.classList.contains('ingame');
      if(now&&!was){clearTimeout(t);t=setTimeout(onGameOpen,450);}
      was=now;
    }).observe(document.body,{attributes:true,attributeFilter:['class']});
    var m=document.getElementById('s-menu');
    if(m){var mo=new MutationObserver(function(){try{menuBanner();}catch(e){}});
      mo.observe(m,{attributes:true,attributeFilter:['hidden'],childList:true});
      setInterval(function(){if(!m.hidden)try{menuBanner();}catch(e){}},5000);}
  }
  window.TTTwist={mountDash:mountDash,preview:card,_clean:cleanQs,init:function(b){BR=b;try{b.wrapLive(lqWrap);}catch(e){console.error(e);}}};
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
