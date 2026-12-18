/* Turn-Table™ hidden levels: a teacher quietly sets each student's difficulty (1 Extra support, 2 Building,
   3 Standard, 4 Challenge) for all games or one game. Backend: tt_a_pace / tt_a_set_pace (teachers);
   students only get numbers, under class info "pace" ({game or '*': 1..4}).
   HARD RULE: a student is never told their level. Nothing here draws a name, badge, colour or message
   for the student. Hints that open by themselves look exactly like hints the student opened.
   Levels never apply in Pre-/Post-Tests, Rush rounds or live class games. */
(function(){
  'use strict';
  var B=null,PV=3;
  var NAMES=['','Extra support','Building','Standard','Challenge'];
  var DESC=['','Easier words, more hints, extra time','Fewer steps alone, a hint after a miss','The normal game','Fewer hints, less time'];
  var NOFIT={explore:1};

  /* ---------- the student's level (numbers only) ---------- */
  function level(g){
    if(!B)return 3;
    try{
      if(B.isPreview())return PV;
      var P=B.prof(),p=P&&P.cinfo&&P.cinfo.pace;if(!p||typeof p!=='object')return 3;
      var v=p[g]!=null?p[g]:p['*'];v=+v;return v>=1&&v<=4?v:3;
    }catch(e){return 3;}
  }
  /* rules per level. auto(m): how many hints should be open after m misses (opened as if tapped) */
  var R={
    1:{start:1,auto:function(m){return Math.min(3,1+m);},free:true,lock:0,max:3,time:1.5,sc:{bank:true,starter:true,model:2}},
    2:{start:0,auto:function(m){return m>=1?1:0;},free:false,lock:0,max:3,time:1.25,sc:{bank:true,starter:true,model:3}},
    4:{start:0,auto:null,free:false,lock:2,max:2,time:0.8,sc:{bank:false,starter:false,model:6}}
  };
  function rules(g){if(NOFIT[g])return null;return R[level(g)]||null;}

  /* ---------- hooks the games call ---------- */
  /* a round or level started. open() opens the next hint exactly like a tap */
  function begin(g,open){var r=rules(g);if(r&&r.start)setTimeout(function(){try{open(true);}catch(e){}},450);}
  /* a miss happened; n = misses so far in this round, have = hints open now */
  function missed(g,n,have,open){
    var r=rules(g);if(!r||!r.auto||g==='ripple')return; /* Ripple counts misses only at the end */
    if(have<Math.min(r.max,r.auto(n)))setTimeout(function(){try{open(true);}catch(e){}},700);
  }
  /* should a tapped hint wait? (Challenge: after 2 misses, at most 2 hints). Says so in neutral words. */
  function hold(g,n,have,at){
    var r=rules(g);if(!r)return false;
    if(have>=r.max){return true;}
    if(r.lock&&n<r.lock){if(B&&B.pop)B.pop('Give it one more try first!',at);return true;}
    return false;
  }
  function most(g,std){var r=rules(g);return r?Math.min(std,r.max):std;}
  function free(g){var r=rules(g);return !!(r&&r.free);}
  function time(g){var r=rules(g);return r?r.time:1;}
  /* Science Check help: null = leave it as it is (Standard, or Teacher Twist decides) */
  function sc(g){var r=rules(g);return r?r.sc:null;}

  /* ================= TEACHER POP-UP ================= */
  function el(tag,a){
    var e=document.createElement(tag),k;
    if(a)for(k in a){var v=a[k];if(v==null||v===false)continue;
      if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);
      else if(k==='class')e.className=v;else e.setAttribute(k,v===true?'':v);}
    (function add(xs){for(var i=0;i<xs.length;i++){var c=xs[i];if(c==null||c===false)continue;if(Array.isArray(c))add(c);else e.append(c);}})([].slice.call(arguments,2));
    return e;
  }
  var css=`
.tlv-ov{position:fixed;inset:0;z-index:9100;background:rgba(9,20,34,.55);display:flex;align-items:center;justify-content:center;padding:12px;font-family:Inter,system-ui,sans-serif}
.tlv-p{background:#fff;color:#12283b;border-radius:20px;width:100%;max-width:760px;max-height:calc(100dvh - 24px);display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,.3);text-align:left;overflow:hidden}
.tlv-h{display:flex;align-items:center;gap:8px;padding:12px 16px 8px;border-bottom:1px solid #e6edf4}
.tlv-h h2{margin:0;font-size:1.15rem;flex:1;min-width:0}
.tlv-h small{display:block;font-weight:500;color:#4d6378;font-size:.82rem}
.tlv-ic{border:0;background:#eef3f8;border-radius:999px;height:36px;min-width:36px;padding:0 11px;font:700 .85rem Inter,system-ui,sans-serif;cursor:pointer;color:#12283b}
.tlv-ic.on{background:#12283b;color:#fff}
.tlv-c{padding:10px 16px;display:flex;flex-direction:column;gap:9px;overflow:hidden}
.tlv-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.tlv-lab{font-weight:700;font-size:.8rem;color:#4d6378;text-transform:uppercase;letter-spacing:.04em;margin-right:4px}
.tlv-chip{border:2px solid #dbe5ee;background:#fff;border-radius:999px;padding:5px 12px;font:600 .88rem Inter,system-ui,sans-serif;cursor:pointer;color:#12283b}
.tlv-chip.on{border-color:#4f46e5;background:#eef0ff}
.tlv-seg{display:inline-flex;background:#e9eff5;border-radius:999px;padding:3px;gap:2px}
.tlv-seg button{border:0;background:transparent;border-radius:999px;padding:6px 13px;font:600 .86rem Inter,system-ui,sans-serif;cursor:pointer;color:#12283b}
.tlv-seg button.on{background:#4f46e5;color:#fff}
.tlv-kids{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:4px}
.tlv-kid{border:2px solid #e1eaf2;background:#fff;border-radius:10px;padding:4px 7px;font:600 .8rem Inter,system-ui,sans-serif;cursor:pointer;color:#12283b;text-align:left;display:flex;gap:5px;align-items:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlv-kid.on{border-color:#4f46e5;background:#f1f2ff}
.tlv-kid i{font-style:normal;font-size:.7rem;font-weight:800;border-radius:6px;padding:1px 5px;background:#e9eff5;flex:none}
.tlv-kid span{overflow:hidden;text-overflow:ellipsis}
.tlv-l1{background:#dff3ff!important}.tlv-l2{background:#e3f7ea!important}.tlv-l4{background:#fff0d9!important}
.tlv-lvs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tlv-lv{border:2px solid #dbe5ee;background:#fff;border-radius:14px;padding:9px 8px;cursor:pointer;text-align:left;color:#12283b;font-family:Inter,system-ui,sans-serif}
.tlv-lv b{display:block;font-size:.95rem}
.tlv-lv small{display:block;font-size:.74rem;color:#4d6378;margin-top:2px;line-height:1.25}
.tlv-lv.on{border-color:#0f766e;background:#e6f6f4}
.tlv-note{font-size:.8rem;color:#4d6378;margin:0}
.tlv-f{display:flex;gap:8px;justify-content:flex-end;align-items:center;padding:10px 16px;border-top:1px solid #e6edf4;flex-wrap:wrap}
.tlv-msg{margin-right:auto;font-size:.86rem;font-weight:600;color:#0f5f59}
.tlv-msg.bad{color:#a11}
.tlv-b{border:0;border-radius:999px;padding:9px 16px;font:700 .92rem Inter,system-ui,sans-serif;cursor:pointer;background:#e9eff5;color:#12283b}
.tlv-b.go{background:#0f766e;color:#fff}.tlv-b.pri{background:#4f46e5;color:#fff}
.tlv-b:disabled{opacity:.5;cursor:default}
@media (max-width:620px){.tlv-lvs{grid-template-columns:repeat(2,1fr)}.tlv-kids{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))}}
`;
  var ov=null,onKey=null;
  function close(){if(!ov)return;ov.remove();ov=null;document.removeEventListener('keydown',onKey,true);}
  function call(fn,args){return B.rpc(fn,args,15000).then(function(r){return r||{ok:false,error:'net'};},function(e){return {ok:false,error:/noauth/.test(e&&e.message)?'auth':'net'};});}
  function say(r){
    var m={auth:'You are signed out. Sign in again and try once more.',net:'That didn\u2019t save. Check the Wi-Fi and try again.',
      expired:'Your trial or membership has ended, so changes are off for now.',who:'One of those students isn\u2019t in this class anymore.'};
    return m[r&&r.error]||'That didn\u2019t save. Try again.';
  }
  function classes(){return ((B.TA.me&&B.TA.me.classes)||[]).filter(function(c){return !c.archived;});}

  /* the level a student gets in game g, from the teacher's rows (same order as tt_pace_json) */
  function eff(rows,sid,g){
    var f=function(s,gg){for(var i=0;i<rows.length;i++){var x=rows[i];if((x.s||null)===s&&x.g===gg)return x.l;}return null;};
    var own=f(sid,g);if(own!=null)return own;own=f(sid,'*');if(own!=null)return own;
    var c=f(null,g);if(c!=null)return c;c=f(null,'*');return c!=null?c:3;
  }

  /* open the pop-up before a game. Returns true when it opened (teacher preview only). */
  function gate(g,go){
    if(!B||NOFIT[g])return false;
    try{if(!B.isPreview()||!B.TA.me||!B.TA.me.teacher)return false;}catch(e){return false;}
    open(g,go);return true;
  }
  function open(g,go){
    var K=classes(),cur=B.curClass(),S={cid:(cur&&K.some(function(k){return k.id===cur.id;}))?cur.id:(K[0]&&K[0].id),
      who:'all',picked:new Set(),game:'*',lv:null,eye:false,data:{}};
    var name=B.gameName(g);
    if(ov)close();
    var body=el('div',{class:'tlv-c'}),msg=el('span',{class:'tlv-msg','aria-live':'polite'});
    var eyeB=el('button',{type:'button',class:'tlv-ic','aria-pressed':'false',title:'Show the levels you have set',onclick:function(){S.eye=!S.eye;draw();}},'\ud83d\udc41 Show levels');
    var saveB=el('button',{type:'button',class:'tlv-b pri',onclick:save},'Save');
    var playB=el('button',{type:'button',class:'tlv-b go',onclick:function(){PV=S.lv||3;close();go();}},'Play \u25b6');
    var p=el('div',{class:'tlv-p',role:'dialog','aria-modal':'true','aria-label':'Modifications for '+name},
      el('div',{class:'tlv-h'},el('h2',null,'Modifications: '+name,el('small',null,'Students never see their level, or anyone else\u2019s.')),eyeB,
        el('button',{type:'button',class:'tlv-ic','aria-label':'Close',onclick:close},'\u2715')),
      body,el('div',{class:'tlv-f'},msg,saveB,playB));
    ov=el('div',{class:'tlv-ov'},p);
    onKey=function(e){e.stopPropagation();if(e.key==='Escape')close();};
    document.addEventListener('keydown',onKey,true);
    document.body.append(ov);
    function load(){
      if(!S.cid||S.data[S.cid])return draw();
      S.data[S.cid]={loading:true};draw();
      call('tt_a_pace',{p_class:S.cid}).then(function(r){S.data[S.cid]=r.ok?{students:r.students||[],rows:r.rows||[]}:{err:r};draw();});
    }
    function draw(){
      eyeB.classList.toggle('on',S.eye);eyeB.setAttribute('aria-pressed',S.eye?'true':'false');eyeB.textContent=S.eye?'\ud83d\udc41 Hide levels':'\ud83d\udc41 Show levels';
      var D=S.cid&&S.data[S.cid],kids=[];
      if(K.length>1)kids.push(el('div',{class:'tlv-row'},el('span',{class:'tlv-lab'},'Class'),K.map(function(c){
        return el('button',{type:'button',class:'tlv-chip'+(c.id===S.cid?' on':''),onclick:function(){S.cid=c.id;S.picked=new Set();msg.textContent='';load();}},c.name);})));
      if(!K.length)kids.push(el('p',{class:'tlv-note'},'Make a class on your dashboard to set levels for students. You can still try each level yourself.'));
      else{
        kids.push(el('div',{class:'tlv-row'},el('span',{class:'tlv-lab'},'Who'),seg([['all','Whole class'],['pick','Pick students']],S.who,function(v){S.who=v;draw();}),
          el('span',{class:'tlv-lab',style:'margin-left:10px'},'Games'),seg([['*','All games'],[g,'This game only']],S.game,function(v){S.game=v;draw();})));
        if(D&&D.loading)kids.push(el('p',{class:'tlv-note'},'Loading students\u2026'));
        else if(D&&D.err)kids.push(el('p',{class:'tlv-note'},D.err.error==='net'||D.err.error==='auth'?say(D.err):'Student levels aren\u2019t switched on for this class yet.'));
        else if(D&&S.who==='pick'){
          if(!D.students.length)kids.push(el('p',{class:'tlv-note'},'No students have joined this class yet.'));
          else kids.push(el('div',{class:'tlv-kids'},D.students.map(function(s){
            var on=S.picked.has(s.id),L=eff(D.rows,s.id,g);
            return el('button',{type:'button',class:'tlv-kid'+(on?' on':''),'aria-pressed':on?'true':'false',title:s.name,onclick:function(){if(S.picked.has(s.id))S.picked.delete(s.id);else S.picked.add(s.id);draw();}},
              S.eye?el('i',{class:L!==3?'tlv-l'+L:'',title:NAMES[L]},String(L)):null,el('span',null,s.name));})));
        }
        else if(D&&S.eye){
          var n=[0,0,0,0,0];D.students.forEach(function(s){n[eff(D.rows,s.id,g)]++;});
          kids.push(el('p',{class:'tlv-note'},'In '+name+': '+[1,2,3,4].map(function(i){return NAMES[i]+' '+n[i];}).join(' \u00b7 ')));
        }
      }
      kids.push(el('div',{class:'tlv-lvs',role:'group','aria-label':'Level'},[1,2,3,4].map(function(i){
        return el('button',{type:'button',class:'tlv-lv'+(S.lv===i?' on':''),'aria-pressed':S.lv===i?'true':'false',onclick:function(){S.lv=i;msg.textContent='';draw();}},
          el('b',null,i+'. '+NAMES[i]),el('small',null,DESC[i]));})));
      body.replaceChildren.apply(body,kids);
      saveB.disabled=!K.length||!S.lv||!(D&&D.students)||(S.who==='pick'&&!S.picked.size);
      playB.textContent=S.lv&&S.lv!==3?'Try '+NAMES[S.lv]+' \u25b6':'Play \u25b6';
    }
    function seg(opts,val,pick){return el('div',{class:'tlv-seg'},opts.map(function(o){return el('button',{type:'button',class:o[0]===val?'on':'','aria-pressed':o[0]===val?'true':'false',onclick:function(){pick(o[0]);}},o[1]);}));}
    function save(){
      if(!S.lv||!B.needWrite())return;
      var ids=S.who==='pick'?Array.from(S.picked):[],cid=S.cid;
      saveB.disabled=true;msg.className='tlv-msg';msg.textContent='Saving\u2026';
      call('tt_a_set_pace',{p_class:cid,p_students:ids,p_game:S.game,p_level:S.lv}).then(function(r){
        if(!r.ok){msg.className='tlv-msg bad';msg.textContent=say(r);draw();return;}
        var who=ids.length?(ids.length===1?'1 student':ids.length+' students'):'the whole class';
        msg.textContent='Saved: '+who+' on '+NAMES[S.lv]+(S.game==='*'?' in all games.':' in '+name+'.');
        delete S.data[cid];S.picked=new Set();load();
      });
    }
    load();
  }

  window.TTLevels={
    init:function(b){B=b;var s=document.createElement('style');s.textContent=css;document.head.append(s);},
    level:level,rules:rules,begin:begin,missed:missed,hold:hold,most:most,free:free,time:time,sc:sc,
    gate:gate,open:open,_eff:eff
  };
})();
