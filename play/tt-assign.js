/* Turn-Table™ Assignments: a teacher assigns a game, a self-paced quiz or a Quiz Board to a class;
   students see "Assigned to you" on their menu. Backend: tt_a_asg_*, tt_a_levels, tt_a_set_level (teachers)
   and tt_asg_* (students). Quiz answers are graded on the server. */
(function(){
  'use strict';
  var B=null;
  function el(tag,a){
    var e=document.createElement(tag),k;
    if(a)for(k in a){var v=a[k];if(v==null||v===false)continue;
      if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);
      else if(k==='class')e.className=v;else if(k==='value')e.value=v;
      else e.setAttribute(k,v===true?'':v);}
    (function add(xs){for(var i=0;i<xs.length;i++){var c=xs[i];if(c==null||c===false)continue;if(Array.isArray(c))add(c);else e.append(c);}})([].slice.call(arguments,2));
    return e;
  }
  function btn(t,c,f){return el('button',{type:'button',class:'asg-b '+(c||''),onclick:f},t);}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function str(x){return String(x==null?'':x).replace(/\s+/g,' ').trim();}
  function day(d){if(!d)return '';var p=String(d).split('-');return new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(undefined,{month:'short',day:'numeric'});}
  function late(d){if(!d)return false;var p=String(d).split('-');return new Date(+p[0],+p[1]-1,+p[2],23,59,59)<new Date();}
  var KIND={game:'Game',quiz:'Quiz',board:'Quiz Board'};
  var LV=[['std','Standard'],['easy','More basic'],['mod','Modified']];
  /* the 4 hidden levels (tt-levels.js). Quizzes: Challenge takes the Standard questions */
  var LV4=[['mod','Extra support'],['easy','Building'],['std','Standard'],['chal','Challenge']];

  var css=`
.asg-ov{position:fixed;inset:0;z-index:9000;background:rgba(9,20,34,.55);display:flex;align-items:center;justify-content:center;padding:14px;font-family:Inter,system-ui,sans-serif}
.asg-p{background:#fff;color:#12283b;border-radius:20px;width:100%;max-width:860px;max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,.3);text-align:left}
.asg-p.narrow{max-width:560px}
.asg-h{display:flex;align-items:center;gap:10px;padding:14px 18px 10px;border-bottom:1px solid #e6edf4}
.asg-h h2{margin:0;font-size:1.25rem;flex:1;min-width:0;color:#12283b}
.asg-x{border:0;background:#eef3f8;border-radius:999px;width:38px;height:38px;font-size:1.1rem;cursor:pointer;color:#12283b}
.asg-c{padding:14px 18px 18px;overflow-y:auto}
.asg-f{display:flex;gap:8px;justify-content:flex-end;align-items:center;padding:12px 18px;border-top:1px solid #e6edf4;flex-wrap:wrap}
.asg-f .asg-err{margin-right:auto}
.asg-b{border:0;border-radius:999px;padding:9px 16px;font:700 .95rem Inter,system-ui,sans-serif;cursor:pointer;background:#e9eff5;color:#12283b}
.asg-b:hover{filter:brightness(.96)}
.asg-b:disabled{opacity:.5;cursor:default}
.asg-b.go{background:#0f766e;color:#fff}
.asg-b.pri{background:#4f46e5;color:#fff}
.asg-b.warn{background:#fde8e8;color:#a11}
.asg-b.sm{padding:6px 11px;font-size:.84rem}
.asg-err{color:#a11;font-size:.9rem;font-weight:600}
.asg-sub{color:#4d6378;font-size:.92rem;margin:0 0 12px}
.asg-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.asg-chip{border:2px solid #dbe5ee;background:#fff;border-radius:999px;padding:6px 13px;font:600 .9rem Inter,system-ui,sans-serif;cursor:pointer;color:#12283b}
.asg-chip.on{border-color:#4f46e5;background:#eef0ff}
.asg-row{display:flex;align-items:center;gap:10px;border:1px solid #e1eaf2;border-radius:14px;padding:10px 12px;margin-bottom:8px;flex-wrap:wrap}
.asg-row.closed{opacity:.6}
.asg-row .nm{flex:1;min-width:180px}
.asg-row .nm b{display:block}
.asg-row .nm span{font-size:.85rem;color:#4d6378}
.asg-row .btns{display:flex;gap:6px;flex-wrap:wrap}
.asg-kind{font-size:.72rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;border-radius:999px;padding:4px 9px;background:#e6f6f4;color:#0f5f59;white-space:nowrap}
.asg-kind.quiz{background:#eef0ff;color:#3730a3}
.asg-kind.board{background:#fff1dc;color:#8a5200}
.asg-bar{height:7px;background:#e9eff5;border-radius:99px;overflow:hidden;width:110px}
.asg-bar i{display:block;height:100%;background:#0f766e}
.asg-empty{border:2px dashed #dbe5ee;border-radius:14px;padding:22px;text-align:center;color:#4d6378}
.asg-lab{display:block;font-weight:700;margin:16px 0 7px}
.asg-lab:first-child{margin-top:0}
.asg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px}
.asg-ck{display:flex;gap:9px;align-items:flex-start;border:2px solid #e1eaf2;border-radius:12px;padding:8px 10px;cursor:pointer;font-size:.92rem}
.asg-ck:has(input:checked){border-color:#4f46e5;background:#f5f6ff}
.asg-ck input{margin-top:3px;accent-color:#4f46e5}
.asg-ck small{display:block;color:#4d6378;font-size:.76rem}
.asg-in{border:2px solid #dbe5ee;border-radius:12px;padding:9px 11px;font:500 1rem Inter,system-ui,sans-serif;color:#12283b;background:#fff;box-sizing:border-box}
.asg-in.w{width:100%}
.asg-two{display:flex;gap:14px;flex-wrap:wrap}
.asg-tbl{width:100%;border-collapse:collapse;font-size:.93rem}
.asg-tbl th,.asg-tbl td{padding:7px 8px;border-bottom:1px solid #e9eff5;text-align:left}
.asg-tbl th{font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:#4d6378}
.asg-tbl td small{display:block;color:#4d6378}
.asg-no{color:#9aabbc}
.asg-miss{margin:6px 0 0;padding:0;list-style:none}
.asg-miss li{padding:9px 0;border-bottom:1px solid #e9eff5;font-size:.93rem}
.asg-miss b{color:#a11}
.asg-miss span{display:block;color:#0f5f59;font-size:.86rem;margin-top:2px}
.asg-seg{display:inline-flex;background:#e9eff5;border-radius:999px;padding:3px;gap:2px}
.asg-seg button{border:0;background:transparent;border-radius:999px;padding:6px 11px;font:600 .82rem Inter,system-ui,sans-serif;cursor:pointer;color:#12283b}
.asg-seg button.on{background:#4f46e5;color:#fff}
/* student strip */
#asgStrip{display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:#fff7e6;border:2px solid #f3c969;border-radius:16px;padding:6px 12px;margin:0 auto 8px;max-width:1200px;text-align:left}
#asgStrip[hidden]{display:none}
/* the strip takes the key's place, so the menu doesn't get any taller */
#asgStrip:not([hidden])~#menuGrid .ptkey{display:none}
#asgStrip .t{font-weight:800;color:#6b4300;font-size:.95rem}
.asg-job{border:0;background:#fff;border-radius:999px;padding:7px 13px;font:700 .88rem Inter,system-ui,sans-serif;color:#12283b;cursor:pointer;box-shadow:0 1px 0 rgba(0,0,0,.08);display:inline-flex;gap:7px;align-items:center}
.asg-job:hover{outline:2px solid #4f46e5}
.asg-job em{font-style:normal;font-weight:600;font-size:.78rem;color:#6b4300}
.asg-job.done{background:#e6f6f4}
.asg-job.done em{color:#0f5f59}
.asg-job.late em{color:#a11}
.asg-more{background:transparent;box-shadow:none;text-decoration:underline}
/* student quiz */
.asg-prog{height:9px;background:#e9eff5;border-radius:99px;overflow:hidden;margin-bottom:6px}
.asg-prog i{display:block;height:100%;background:#4f46e5;transition:width .25s}
.asg-n{font-size:.82rem;color:#4d6378;font-weight:600}
.asg-q{font-size:1.35rem;font-weight:700;line-height:1.35;margin:10px 0 16px}
.asg-chs{display:grid;gap:10px}
.asg-ch{border:2px solid #dbe5ee;background:#fff;border-radius:14px;padding:13px 14px;font:600 1.05rem Inter,system-ui,sans-serif;color:#12283b;text-align:left;cursor:pointer}
.asg-ch:hover:not(:disabled){border-color:#4f46e5}
.asg-ch:disabled{cursor:default}
.asg-ch.ok{background:#dcf5ea;border-color:#0f766e}
.asg-ch.ok::after{content:' \\2713';color:#0f766e}
.asg-ch.bad{background:#fde8e8;border-color:#c33}
.asg-ch.bad::after{content:' \\2717';color:#c33}
.asg-fb{min-height:1.4em;margin-top:12px;font-weight:700}
.asg-end{text-align:center;padding:10px 0}
.asg-end .big{font-size:4rem;font-weight:800;color:#4f46e5;line-height:1}
.asg-end p{margin:10px 0 0;color:#4d6378}
/* student small-group board */
.asg-board{display:grid;gap:6px}
.asg-cat{background:#1c2f6b;color:#fff;border-radius:10px;padding:7px 5px;font-size:.78rem;font-weight:700;text-align:center;display:flex;align-items:center;justify-content:center;min-height:42px;overflow-wrap:anywhere}
.asg-tile{border:0;border-radius:10px;background:#2b46b0;color:#ffd35a;font:800 1.15rem Inter,system-ui,sans-serif;min-height:46px;cursor:pointer}
.asg-tile:hover:not(:disabled){background:#3a5ad6}
.asg-tile:disabled{background:#e9eff5;color:transparent;cursor:default}
.asg-teams{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.asg-team{flex:1;min-width:110px;border:2px solid #dbe5ee;border-radius:12px;padding:6px 8px;text-align:center}
.asg-team b{display:block;font-size:.9rem}
.asg-team span{font-size:1.2rem;font-weight:800}
.asg-team.turn{border-color:#f0a500;background:#fff7e6}
.asg-clue{text-align:center;padding:8px 0}
.asg-clue .v{font-weight:800;color:#2b46b0}
.asg-clue .q{font-size:1.45rem;font-weight:700;line-height:1.35;margin:12px 0 18px}
.asg-clue .a{font-size:1.25rem;background:#dcf5ea;border-radius:14px;padding:12px;margin-bottom:16px}
.asg-clue .row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
@media (max-width:600px){.asg-ov{padding:8px}.asg-q{font-size:1.15rem}.asg-cat{font-size:.66rem}.asg-tile{font-size:.95rem}}
`;

  var ov=null,onKey=null;
  function close(){if(!ov)return;ov.remove();ov=null;document.removeEventListener('keydown',onKey,true);if(B&&B.onMenu())refresh(true);}
  function panel(title,opts){
    opts=opts||{};
    if(ov){ov.remove();document.removeEventListener('keydown',onKey,true);}
    var body=el('div',{class:'asg-c'}),foot=el('div',{class:'asg-f'});foot.hidden=true;
    var p=el('div',{class:'asg-p'+(opts.narrow?' narrow':''),role:'dialog','aria-modal':'true','aria-label':title},
      el('div',{class:'asg-h'},opts.back?btn('\u2190 Back','sm',opts.back):null,el('h2',null,title),el('button',{type:'button',class:'asg-x','aria-label':'Close',onclick:close},'\u2715')),body,foot);
    ov=el('div',{class:'asg-ov'},p);
    onKey=function(e){e.stopPropagation();if(e.key==='Escape')close();};
    document.addEventListener('keydown',onKey,true);
    document.body.append(ov);
    return {body:body,foot:foot,show:function(){foot.hidden=false;foot.replaceChildren.apply(foot,[].slice.call(arguments).filter(Boolean));}};
  }
  function call(fn,args){return B.rpc(fn,args,15000).then(function(r){return r||{ok:false,error:'net'};},function(e){return {ok:false,error:/noauth/.test(e&&e.message)?'auth':'net'};});}
  function say(r){
    var m={expired:'Your trial or membership has ended, so new assignments are off for now.',auth:'You are signed out. Sign in again and try once more.',
      net:'That didn\u2019t go through. Check the Wi-Fi and try again.',gone:'This assignment isn\u2019t open anymore. Ask your teacher.',
      many:'That\u2019s the most this can hold. Delete some old ones first.',big:'That game is too big to assign. Try one with fewer questions.'};
    return m[r&&r.error]||'That didn\u2019t work. Try again.';
  }

  /* ================= TEACHER ================= */
  function classes(){return ((B.TA.me&&B.TA.me.classes)||[]).filter(function(c){return !c.archived;});}
  function curId(){var K=classes(),c=B.curClass();if(c&&K.some(function(k){return k.id===c.id;}))return c.id;return K.length?K[0].id:null;}

  function openHome(cid){
    var K=classes();cid=cid||curId();
    var P=panel('Assignments');
    if(!K.length){P.body.append(el('div',{class:'asg-empty'},'Make a class on your dashboard first, then you can assign work to it.'));return;}
    P.body.append(el('div',{class:'asg-chips'},K.map(function(c){return el('button',{type:'button',class:'asg-chip'+(c.id===cid?' on':''),onclick:function(){openHome(c.id);}},c.name);})));
    var list=el('div',null,el('p',{class:'asg-sub'},'Loading\u2026'));P.body.append(list);
    P.show(btn('Student levels','',function(){openLevels(cid);}),btn('+ Assign something','go',function(){openNew({classId:cid});}));
    call('tt_a_asg_list',{p_class:cid}).then(function(r){
      if(!r.ok){list.replaceChildren(el('div',{class:'asg-empty'},say(r)));return;}
      if(!r.rows.length){list.replaceChildren(el('div',{class:'asg-empty'},'Nothing assigned to this class yet. Tap \u201cAssign something\u201d and it will show up at the top of your students\u2019 screen.'));return;}
      list.replaceChildren.apply(list,r.rows.map(function(a){
        var pct=a.assigned?Math.round(100*a.done/a.assigned):0;
        return el('div',{class:'asg-row'+(a.closed?' closed':'')},el('span',{class:'asg-kind '+a.kind},KIND[a.kind]),
          el('div',{class:'nm'},el('b',null,a.title),el('span',null,a.done+' of '+a.assigned+' done'+(a.due?' \u00b7 due '+day(a.due):'')+(a.closed?' \u00b7 closed':''))),
          el('div',{class:'asg-bar'},el('i',{style:'width:'+pct+'%'})),
          el('div',{class:'btns'},btn('Results','sm pri',function(){openResults(a.id,cid);}),
            btn(a.closed?'Reopen':'Close','sm',function(){var b=this;b.disabled=true;call('tt_a_asg_update',{p_asg:a.id,p_closed:!a.closed,p_due:a.due||null}).then(function(x){if(x.ok)openHome(cid);else{b.disabled=false;b.textContent='Try again';}});}),
            btn('Delete','sm warn',function(){var b=this;if(!b.dataset.sure){b.dataset.sure='1';b.textContent='Delete it and its scores?';setTimeout(function(){delete b.dataset.sure;b.textContent='Delete';},4000);return;}
              b.disabled=true;call('tt_a_asg_delete',{p_asg:a.id}).then(function(x){if(x.ok)openHome(cid);else{b.disabled=false;b.textContent='Try again';}});})));
      }));
    });
  }

  function openResults(id,cid){
    var P=panel('Results',{back:function(){openHome(cid);}});
    P.body.append(el('p',{class:'asg-sub'},'Loading\u2026'));
    call('tt_a_asg_results',{p_asg:id}).then(function(r){
      if(!r.ok){P.body.replaceChildren(el('div',{class:'asg-empty'},say(r)));return;}
      var game=r.kind==='game',S=r.students||[],done=S.filter(function(s){return s.tries>0;}).length;
      var pc=function(x){return x==null?el('span',{class:'asg-no'},'\u2013'):x+'%';};
      var rows=S.map(function(s){
        return el('tr',null,el('td',null,s.name,s.group?el('small',null,'Small group: '+s.group):null),
          el('td',null,s.tries>0?'\u2713 Done':el('span',{class:'asg-no'},'Not yet')),
          el('td',null,String(s.tries||0)),game?null:el('td',null,pc(s.first)),game?null:el('td',null,pc(s.best)));
      });
      P.body.replaceChildren(el('p',{class:'asg-sub'},r.title+' \u00b7 '+done+' of '+S.length+' done'+(r.due?' \u00b7 due '+day(r.due):'')+(game?'. A student counts as done once they finish a level or round of the game after you assigned it. Their scores are in Roster & scores.':'')),
        el('table',{class:'asg-tbl'},el('thead',null,el('tr',null,el('th',null,'Student'),el('th',null,'Status'),el('th',null,game?'Plays':'Tries'),game?null:el('th',null,'First try'),game?null:el('th',null,'Best'))),el('tbody',null,rows)));
      if(!game){
        var M=r.missed||[];
        P.body.append(el('span',{class:'asg-lab'},'Questions this class missed most'));
        P.body.append(M.length?el('ul',{class:'asg-miss'},M.map(function(m){return el('li',null,m.t+' ',el('b',null,'missed '+m.missed+' of '+m.seen),el('span',null,'Correct answer: '+m.c));}))
          :el('p',{class:'asg-sub'},'Nothing missed yet. This fills in as students take it.'));
      }
    });
  }

  function openLevels(cid){
    var K=classes(),c=K.filter(function(k){return k.id===cid;})[0];
    var P=panel('Student levels'+(c?': '+c.name:''),{back:function(){openHome(cid);}});
    P.body.append(el('p',{class:'asg-sub'},'Set this once. It applies to every game, and when you assign a quiz each student gets the version at their level (Challenge gets the Standard quiz). To set one game only, open that game from Play games. Students never see their level or anyone else\u2019s.'));
    var box=el('div',null,el('p',{class:'asg-sub'},'Loading\u2026'));P.body.append(box);
    call('tt_a_levels',{p_class:cid}).then(function(r){
      if(!r.ok){box.replaceChildren(el('div',{class:'asg-empty'},say(r)));return;}
      if(!r.students.length){box.replaceChildren(el('div',{class:'asg-empty'},'No students have joined this class yet.'));return;}
      var err=el('p',{class:'asg-err'});
      box.replaceChildren(el('table',{class:'asg-tbl'},el('tbody',null,r.students.map(function(s){
        var seg=el('div',{class:'asg-seg',role:'group','aria-label':'Level for '+s.name});
        var draw=function(){seg.replaceChildren.apply(seg,LV4.map(function(l){return el('button',{type:'button',class:s.level===l[0]?'on':'','aria-pressed':s.level===l[0]?'true':'false',onclick:function(){
          var was=s.level;s.level=l[0];draw();err.textContent='';
          call('tt_a_set_level',{p_student:s.id,p_level:l[0]}).then(function(x){if(!x.ok){s.level=was;draw();err.textContent=say(x);}});}},l[1]);}));};
        draw();
        return el('tr',null,el('td',null,s.name),el('td',null,seg));
      }))),err);
    });
  }

  /* ---- turning things into quiz questions: {t: question, c: correct, w: [wrong...]} ---- */
  function fewer(qs){return qs.map(function(q){return q.w.length>2?{t:q.t,c:q.c,w:shuf(q.w).slice(0,2)}:q;});}
  function fromTopics(ids){
    var out={std:[],easy:[],mod:[]},QB=window.TT_QB,per=Math.max(8,Math.floor(200/ids.length));
    ids.forEach(function(id){LV.forEach(function(l){
      var src=(QB.q[id]&&QB.q[id][l[0]])||[];
      shuf(src).slice(0,per).forEach(function(q){if(Array.isArray(q)&&q.length>=3)out[l[0]].push({t:q[0],c:q[1],w:q.slice(2)});});
    });});
    return out;
  }
  function fromLive(data){
    var qs=window.TTTwist._clean(data.qs||[]).map(function(q){
      var c=q.c[q.a],seen={},w=[];seen[c]=1;
      q.c.forEach(function(x){if(!seen[x]){seen[x]=1;w.push(x);}});
      return {t:q.q,c:c,w:w};
    }).filter(function(q){return q.w.length;});
    return {std:qs,easy:qs,mod:fewer(qs)};
  }
  function fromBoard(b){
    var all=[];b.cols.forEach(function(col,ci){col.k.forEach(function(k){if(k.q&&k.a)all.push({ci:ci,n:col.n,q:k.q,a:k.a});});});
    var qs=all.map(function(k){
      var seen={},w=[];seen[k.a.toLowerCase()]=1;
      var add=function(list){shuf(list).forEach(function(o){var key=o.a.toLowerCase();if(w.length<3&&!seen[key]){seen[key]=1;w.push(o.a);}});};
      add(all.filter(function(o){return o.ci===k.ci;}));add(all);
      return {t:k.n+': '+k.q,c:k.a,w:w};
    }).filter(function(q){return q.w.length;});
    return {std:qs,easy:qs,mod:fewer(qs)};
  }

  /* opts: {classId} | {game:key} | {saved:row} */
  function openNew(opts){
    opts=opts||{};
    if(!B.needWrite())return;
    var K=classes();
    var P=panel('Assign to students',opts.classId?{back:function(){openHome(opts.classId);}}:{});
    if(!K.length){P.body.append(el('div',{class:'asg-empty'},'Make a class on your dashboard first, then you can assign work to it.'));return;}
    var S={tab:opts.saved?'saved':'game',game:opts.game||null,topics:{},saved:opts.saved||null,rows:null,n:15,
      classes:{},who:'all',pick:{},roster:{},due:'',title:''};
    S.classes[opts.classId||curId()]=1;
    var what=el('div'),who=el('div'),err=el('span',{class:'asg-err'}),goB=btn('Assign','go',submit);
    var titleIn=el('input',{class:'asg-in w',type:'text',maxlength:'80','aria-label':'Name students will see',placeholder:'Name students will see'});
    titleIn.addEventListener('input',function(){S.title=titleIn.value;});
    var dueIn=el('input',{class:'asg-in',type:'date','aria-label':'Due date (optional)'});
    dueIn.addEventListener('change',function(){S.due=dueIn.value;});
    function autoTitle(){
      var t='';
      if(S.tab==='game'&&S.game)t=gameName(S.game);
      else if(S.tab==='saved'&&S.saved)t=S.saved.title||(S.saved.data&&S.saved.data.title)||'';
      else if(S.tab==='topics'){var ids=Object.keys(S.topics);if(ids.length===1)t=window.TT_QB.topics.filter(function(x){return x.id===ids[0];})[0].name+' quiz';else if(ids.length)t='Science review quiz';}
      S.title=String(t).slice(0,80);titleIn.value=S.title;
    }
    function drawWhat(){
      var tabs=[['game','A game'],['topics','A quiz from science topics'],['saved','One of my saved games']];
      var kids=[el('span',{class:'asg-lab'},'1. What are you assigning?'),el('div',{class:'asg-chips'},tabs.map(function(t){return el('button',{type:'button',class:'asg-chip'+(S.tab===t[0]?' on':''),onclick:function(){S.tab=t[0];autoTitle();drawWhat();}},t[1]);}))];
      if(S.tab==='game'){
        var sel=el('select',{class:'asg-in w','aria-label':'Game'},el('option',{value:''},'Pick a game\u2026'),B.games().map(function(g){return el('option',{value:g[0]},g[1]);}));
        sel.value=S.game||'';sel.addEventListener('change',function(){S.game=sel.value||null;autoTitle();});
        kids.push(sel,el('p',{class:'asg-sub',style:'margin:8px 0 0'},'Students play it like normal and it opens for them even if it\u2019s locked for the class.'));
      }else if(S.tab==='topics'){
        kids.push(el('div',{class:'asg-grid'},window.TT_QB.topics.map(function(t){
          var c=el('input',{type:'checkbox'});c.checked=!!S.topics[t.id];
          c.addEventListener('change',function(){if(c.checked)S.topics[t.id]=1;else delete S.topics[t.id];autoTitle();});
          return el('label',{class:'asg-ck'},c,el('span',null,t.name,el('small',null,t.std)));
        })));
        kids.push(nPick(),el('p',{class:'asg-sub',style:'margin:8px 0 0'},'Includes Standard, More basic and Modified versions. Each student gets the one that matches their level, and a new mix of questions on every retake.'));
      }else{
        var box=el('div',null);kids.push(box);
        var draw=function(){
          if(!S.rows){box.replaceChildren(el('p',{class:'asg-sub'},'Loading your saved games\u2026'));return;}
          if(!S.rows.length){box.replaceChildren(el('div',{class:'asg-empty'},'No saved games yet. Any Live Quiz or Quiz Board you make in Class Games will show up here.'));return;}
          var sel=el('select',{class:'asg-in w','aria-label':'Saved game'},el('option',{value:''},'Pick a saved game\u2026'),S.rows.map(function(x){return el('option',{value:String(x.id)},(x.data.kind==='livequiz2'?'Live Quiz: ':'Quiz Board: ')+x.title);}));
          sel.value=S.saved?String(S.saved.id):'';
          sel.addEventListener('change',function(){S.saved=S.rows.filter(function(x){return String(x.id)===sel.value;})[0]||null;autoTitle();draw();});
          var note=null;
          if(S.saved)note=S.saved.data.kind==='livequiz2'
            ?el('p',{class:'asg-sub',style:'margin:8px 0 0'},'Students take it on their own with no timer, as many times as they want. Students set to Modified get your questions with 3 answer choices.')
            :el('p',{class:'asg-sub',style:'margin:8px 0 0'},'Students choose to play by themselves (clues become multiple choice and grade themselves) or with a small group on one Chromebook.');
          box.replaceChildren.apply(box,[sel,note].filter(Boolean));
        };
        draw();
        if(!S.rows)call('tt_a_jb_list',{}).then(function(r){
          if(!r.ok){box.replaceChildren(el('div',{class:'asg-empty'},say(r)));return;}
          S.rows=(r.rows||[]).filter(function(x){return x.data&&(x.data.kind==='livequiz2'||(x.data.kind!=='livequiz'&&B.jpClean(x.data)));});
          draw();
        });
      }
      what.replaceChildren.apply(what,kids);
    }
    function nPick(){
      var s=el('select',{class:'asg-in','aria-label':'How many questions',style:'margin-top:10px'},[10,15,20].map(function(n){return el('option',{value:n},n+' questions');}));
      s.value=String(S.n);s.addEventListener('change',function(){S.n=+s.value;});return s;
    }
    function ids(){return Object.keys(S.classes);}
    function drawWho(){
      var kids=[el('span',{class:'asg-lab'},'2. Who gets it?'),el('div',{class:'asg-grid'},K.map(function(c){
        var x=el('input',{type:'checkbox'});x.checked=!!S.classes[c.id];
        x.addEventListener('change',function(){if(x.checked)S.classes[c.id]=1;else delete S.classes[c.id];S.who='all';S.pick={};drawWho();});
        return el('label',{class:'asg-ck'},x,el('span',null,c.name));
      }))];
      if(ids().length===1){
        var cid=ids()[0];
        kids.push(el('div',{class:'asg-chips',style:'margin-top:10px'},[['all','The whole class'],['some','Only certain students']].map(function(o){return el('button',{type:'button',class:'asg-chip'+(S.who===o[0]?' on':''),onclick:function(){S.who=o[0];drawWho();}},o[1]);})));
        if(S.who==='some'){
          var R=S.roster[cid];
          if(!R){kids.push(el('p',{class:'asg-sub'},'Loading students\u2026'));call('tt_a_levels',{p_class:cid}).then(function(r){S.roster[cid]=r.ok?r.students:[];drawWho();});}
          else if(!R.length)kids.push(el('p',{class:'asg-sub'},'No students have joined this class yet.'));
          else kids.push(el('div',{class:'asg-grid'},R.map(function(s){
            var x=el('input',{type:'checkbox'});x.checked=!!S.pick[s.id];
            x.addEventListener('change',function(){if(x.checked)S.pick[s.id]=1;else delete S.pick[s.id];});
            return el('label',{class:'asg-ck'},x,el('span',null,s.name));
          })));
        }
      }
      who.replaceChildren.apply(who,kids);
    }
    function submit(){
      err.textContent='';
      var a={p_classes:ids(),p_kind:null,p_title:str(S.title),p_game:null,p_content:null,p_students:null,p_due:S.due||null},qs;
      if(S.tab==='game'){if(!S.game){err.textContent='Pick a game first.';return;}a.p_kind='game';a.p_game=S.game;}
      else if(S.tab==='topics'){
        var t=Object.keys(S.topics);if(!t.length){err.textContent='Pick at least one topic.';return;}
        a.p_kind='quiz';a.p_content={qs:fromTopics(t),n:S.n};
      }else{
        if(!S.saved){err.textContent='Pick a saved game first.';return;}
        if(S.saved.data.kind==='livequiz2'){qs=fromLive(S.saved.data);a.p_kind='quiz';a.p_content={qs:qs,n:60};}
        else{var b=B.jpClean(S.saved.data);qs=fromBoard(b);a.p_kind='board';a.p_content={qs:qs,n:60,board:b};}
        if(!qs.std.length){err.textContent='That one doesn\u2019t have any finished questions yet.';return;}
      }
      if(!a.p_classes.length){err.textContent='Check at least one class.';return;}
      if(a.p_classes.length===1&&S.who==='some'){a.p_students=Object.keys(S.pick);if(!a.p_students.length){err.textContent='Check at least one student.';return;}}
      if(!a.p_title){err.textContent='Give it a name.';titleIn.focus();return;}
      goB.disabled=true;
      call('tt_a_asg_create',a).then(function(r){
        goB.disabled=false;
        if(!r.ok){err.textContent=say(r);return;}
        openHome(a.p_classes[0]);
      });
    }
    drawWhat();drawWho();autoTitle();
    P.body.append(what,who,el('span',{class:'asg-lab'},'3. Name and due date'),el('div',{class:'asg-two'},el('div',{style:'flex:1;min-width:220px'},titleIn),el('div',null,dueIn)),el('p',{class:'asg-sub',style:'margin:6px 0 0'},'The due date is optional.'));
    P.show(err,btn('Cancel','',close),goB);
  }
  function gameName(k){var g=B.games().filter(function(x){return x[0]===k;})[0];return g?g[1]:k;}

  /* ================= STUDENT ================= */
  var items=[],forId=null,at=0,busy=false,all=false;
  function cloud(){var P=B.prof();return P&&P.cloud&&!P.preview?P.cloud:null;}
  function scall(fn,args){var c=cloud();if(!c)return Promise.resolve({ok:false,error:'auth'});
    var a={p_id:c.id,p_token:c.token},k;for(k in args)a[k]=args[k];return call(fn,a);}
  function refresh(force){
    var c=cloud();
    if(!c){items=[];forId=null;drawStrip();return;}
    if(forId!==c.id){items=[];forId=c.id;at=0;all=false;}
    drawStrip();
    if(busy||(!force&&Date.now()-at<20000))return;
    busy=true;
    scall('tt_asg_mine',{}).then(function(r){
      busy=false;
      var now=cloud();if(!now||now.id!==c.id)return;
      if(!r.ok)return;
      at=Date.now();items=r.items||[];
      var keys=items.filter(function(x){return x.kind==='game';}).map(function(x){return x.game;}).sort();
      var P=B.prof();
      if(JSON.stringify(P.asg||[])!==JSON.stringify(keys)){P.asg=keys;B.saveAll();if(B.onMenu())B.renderMenu();}
      drawStrip();
    });
  }
  function drawStrip(){
    var host=document.getElementById('asgStrip');if(!host)return;
    if(!cloud()||!items.length||!B.subjHome()){host.hidden=true;host.replaceChildren();return;}
    var sorted=items.slice().sort(function(a,b){return (a.tries>0)-(b.tries>0);}),show=all?sorted:sorted.slice(0,4);
    var kids=[el('span',{class:'t'},'\ud83d\udccc Assigned to you')].concat(show.map(function(a){
      var done=a.tries>0,info;
      if(done)info=a.kind==='game'||a.best==null?'\u2713 Done':'\u2713 Best '+a.best+'%';
      else info=a.due?(late(a.due)?'Was due ':'Due ')+day(a.due):KIND[a.kind];
      return el('button',{type:'button',class:'asg-job'+(done?' done':late(a.due)?' late':''),onclick:function(){start(a);}},a.title,el('em',null,info));
    }));
    if(sorted.length>4)kids.push(el('button',{type:'button',class:'asg-job asg-more',onclick:function(){all=!all;drawStrip();}},all?'Show fewer':'+'+(sorted.length-4)+' more'));
    host.replaceChildren.apply(host,kids);host.hidden=false;
  }
  function start(a){
    if(a.kind==='game'){at=0;B.openGame(a.game);return;}
    if(a.kind==='quiz'){quiz(a);return;}
    var P=panel(a.title,{narrow:true});
    P.body.append(el('p',{class:'asg-sub'},'How do you want to play?'),el('div',{class:'asg-chs'},
      el('button',{type:'button',class:'asg-ch',onclick:function(){quiz(a);}},'By myself',el('small',{style:'display:block;font-weight:500;color:#4d6378;margin-top:3px'},'Answer every clue as multiple choice and get a score.')),
      el('button',{type:'button',class:'asg-ch',onclick:function(){group(a);}},'With a small group',el('small',{style:'display:block;font-weight:500;color:#4d6378;margin-top:3px'},'2 to 4 players, one Chromebook. Take turns on the board.'))));
  }

  function quiz(a){
    var P=panel(a.title,{narrow:true});
    P.body.append(el('p',{class:'asg-sub'},'Getting your questions\u2026'));
    scall('tt_asg_start',{p_asg:a.id}).then(function(r){
      if(!r.ok){P.body.replaceChildren(el('div',{class:'asg-empty'},say(r)));return;}
      var i=r.at,qs=r.qs,correct=r.correct;
      step();
      function step(){
        var q=qs[i],fb=el('div',{class:'asg-fb','aria-live':'polite'}),sent=false;
        var pp=P.body.closest('.asg-p');if(pp)pp.classList.remove('has-wy');
        var chs=el('div',{class:'asg-chs'},q.ch.map(function(t,k){return el('button',{type:'button',class:'asg-ch',onclick:function(){pick(k);}},t);}));
        P.body.replaceChildren(el('div',{class:'asg-prog'},el('i',{style:'width:'+Math.round(100*i/qs.length)+'%'})),
          el('div',{class:'asg-n'},'Question '+(i+1)+' of '+qs.length),el('div',{class:'asg-q'},q.t),chs,fb);
        P.foot.hidden=true;
        function pick(k){
          if(sent)return;sent=true;
          var bs=[].slice.call(chs.children);bs.forEach(function(b){b.disabled=true;});
          fb.textContent='';
          scall('tt_asg_answer',{p_try:r['try'],p_i:i,p_choice:k}).then(function(x){
            if(!x.ok){
              if(x.error==='net'){sent=false;bs.forEach(function(b){b.disabled=false;});fb.textContent='That didn\u2019t save. Check the Wi-Fi and tap your answer again.';}
              else fb.textContent=say(x);
              return;}
            correct=x.correct;
            bs[x.answer].classList.add('ok');if(!x.right&&bs[k]&&k!==x.answer)bs[k].classList.add('bad');
            fb.textContent=x.right?'Correct!':'Not quite. The right answer is in green.';
            fb.style.color=x.right?'#0f766e':'#a11';
            if(window.TTWhy)TTWhy.assigned(P.body,fb,q.t,q.ch,x.answer);
            var nb=btn(x.done?'See my score':'Next question','pri',function(){if(x.done)end();else{i++;step();}});
            P.show(nb);nb.focus();
          });
        }
      }
      function end(){
        var pct=Math.round(100*correct/qs.length);
        P.body.replaceChildren(el('div',{class:'asg-end'},el('div',{class:'big'},pct+'%'),
          el('p',null,'You got '+correct+' out of '+qs.length+' right.'),
          el('p',null,pct>=90?'Excellent work!':pct>=70?'Nice job. Want to try to beat it?':'Every try helps it stick. Give it another go.')));
        P.show(btn('Try again','pri',function(){quiz(a);}),btn('Done','go',close));
      }
    });
  }

  function group(a){
    var P=panel(a.title);
    P.body.append(el('p',{class:'asg-sub'},'Getting the board\u2026'));
    scall('tt_asg_board',{p_asg:a.id}).then(function(r){
      var b=r.ok&&B.jpClean(r.board);
      if(!b){P.body.replaceChildren(el('div',{class:'asg-empty'},say(r)));return;}
      var names=['',''];
      setup();
      function setup(){
        var P2=panel(a.title,{narrow:true}),err=el('span',{class:'asg-err'}),box=el('div',{class:'asg-chs'});
        var draw=function(){box.replaceChildren.apply(box,names.map(function(n,j){
          var x=el('input',{class:'asg-in w',type:'text',maxlength:'20',placeholder:'Player '+(j+1)+' first name','aria-label':'Player '+(j+1)+' first name',value:n});
          x.addEventListener('input',function(){names[j]=x.value;});return x;}));};
        draw();
        P2.body.append(el('p',{class:'asg-sub'},'Who\u2019s playing? You\u2019ll take turns. Read the clue, say your answer out loud, then check it together.'),box);
        var add=btn('+ Add a player','',function(){if(names.length<4){names.push('');draw();add.hidden=names.length>=4;}});
        add.hidden=names.length>=4;
        P2.show(err,add,btn('Start','go',function(){
          var L=names.map(str).filter(Boolean);
          if(L.length<2){err.textContent='Type at least two names.';return;}
          play(L);
        }));
      }
      function play(L){
        var T=L.map(function(n){return {n:n,s:0};}),turn=0,used={},left=0,P3=panel(b.title);
        b.cols.forEach(function(c,ci){c.k.forEach(function(k,ri){if(k.q&&k.a)left++;else used[ci+'-'+ri]=1;});});
        board();
        function board(){
          var g=el('div',{class:'asg-board',style:'grid-template-columns:repeat('+b.cols.length+',minmax(0,1fr))'},b.cols.map(function(c){return el('div',{class:'asg-cat'},c.n);}));
          for(var ri=0;ri<5;ri++)b.cols.forEach(function(c,ci){
            var key=ci+'-'+ri,t=el('button',{type:'button',class:'asg-tile','aria-label':c.n+' for '+(ri+1)*100,onclick:(function(ci,ri){return function(){clue(ci,ri);};})(ci,ri)},String((ri+1)*100));
            t.disabled=!!used[key];g.append(t);});
          P3.body.replaceChildren(g,teams());
          P3.show(btn('End game','',end));
        }
        function teams(){return el('div',{class:'asg-teams'},T.map(function(p,j){return el('div',{class:'asg-team'+(j===turn?' turn':'')},el('b',null,p.n+(j===turn?'\u2019s turn':'')),el('span',null,String(p.s)));}));}
        function clue(ci,ri){
          var k=b.cols[ci].k[ri],v=(ri+1)*100,ans=el('div',{class:'asg-clue'});
          var row=el('div',{class:'row'},btn('Show the answer','pri',function(){
            row.replaceChildren(btn('\u2713 '+T[turn].n+' got it (+'+v+')','go',function(){done(true);}),btn('\u2717 Missed it','warn',function(){done(false);}));
            row.before(el('div',{class:'a'},k.a));}));
          ans.append(el('div',{class:'v'},b.cols[ci].n+' \u00b7 '+v),el('div',{class:'q'},k.q),row);
          P3.body.replaceChildren(ans,teams());P3.foot.hidden=true;
          function done(ok){if(ok)T[turn].s+=v;used[ci+'-'+ri]=1;left--;turn=(turn+1)%T.length;if(left<=0)end();else board();}
        }
        function end(){
          var best=Math.max.apply(null,T.map(function(p){return p.s;})),win=T.filter(function(p){return p.s===best;});
          var fb=el('p',null,'Saving\u2026'),again=btn('Try saving again','',save);
          P3.body.replaceChildren(el('div',{class:'asg-end'},el('div',{class:'big'},'\ud83c\udfc6'),
            el('p',{style:'font-size:1.3rem;font-weight:800;color:#12283b'},best<=0?'Good game!':win.length>1?'It\u2019s a tie!':win[0].n+' wins!'),fb),
            el('div',{class:'asg-teams'},T.map(function(p){return el('div',{class:'asg-team'},el('b',null,p.n),el('span',null,String(p.s)));})));
          function save(){
            P3.show(btn('Done','go',close));fb.textContent='Saving\u2026';
            scall('tt_asg_group_done',{p_asg:a.id,p_note:T.map(function(p){return p.n+' '+p.s;}).join(', ')}).then(function(x){
              if(x.ok)fb.textContent='Your teacher will see that you played.';
              else{fb.textContent=say(x);if(x.error==='net')P3.show(again,btn('Done','',close));}
            });
          }
          save();
        }
      }
    });
  }

  window.TTAssign={
    init:function(b){
      B=b;
      var s=document.createElement('style');s.textContent=css;document.head.append(s);
      var g=document.getElementById('menuGrid');
      if(g&&!document.getElementById('asgStrip'))g.before(el('div',{id:'asgStrip',hidden:true}));
      if(B.onMenu())refresh();
    },
    menu:function(){if(B)refresh();},
    teacher:function(){openHome();},
    assignGame:function(k){openNew({game:k});},
    assignSaved:function(row){openNew({saved:row});},
    _test:{fromTopics:fromTopics,fromLive:fromLive,fromBoard:fromBoard}
  };
})();
