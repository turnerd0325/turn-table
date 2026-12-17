/* Turn-Table Live Quiz: pick NGSS topics and a difficulty for the built-in questions.
   Questions live in tt-quizbank.js (window.TT_QB). index.html calls TTTopics.wrap(genLiveQs) before Teacher Twist wraps it,
   so "Mix mine with the built-in questions" draws from the same topics. */
(function(){
  'use strict';
  var QB=window.TT_QB,KEY='tt_live_topics';if(!QB)return;
  var FIND={id:'find',g:'phys',name:'Find it on the periodic table',std:'PS1-1'};
  var GROUPS=[['phys','Physical Science','#2563eb'],['life','Life Science','#15803d'],['earth','Earth & Space','#b45309'],['eng','Engineering & Practices','#7c3aed']];
  /* Modified level: the periodic table game only asks for common elements, by name and symbol */
  var EASY_EL=[[1,'Hydrogen','H'],[2,'Helium','He'],[6,'Carbon','C'],[7,'Nitrogen','N'],[8,'Oxygen','O'],[10,'Neon','Ne'],[11,'Sodium','Na'],[12,'Magnesium','Mg'],[13,'Aluminum','Al'],[14,'Silicon','Si'],[16,'Sulfur','S'],[17,'Chlorine','Cl'],[19,'Potassium','K'],[20,'Calcium','Ca'],[26,'Iron','Fe'],[28,'Nickel','Ni'],[29,'Copper','Cu'],[30,'Zinc','Zn'],[47,'Silver','Ag'],[79,'Gold','Au']],elPool=[];
  var ALL=QB.topics.concat([FIND]),sel=['matter','rxn'],lv='std';
  try{var s=JSON.parse(localStorage.getItem(KEY)||'null');
    if(s){if(Array.isArray(s.t))sel=s.t.filter(function(id){return ALL.some(function(t){return t.id===id;});});if(s.lv==='easy'||s.lv==='mod')lv=s.lv;}}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify({t:sel,lv:lv}));}catch(e){}}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  function make(n,g0){
    var picked=shuf(sel.length?sel:['matter']),pools={},out=[],seen={},guard=0,i=0;
    function next(id){
      if(id==='find'&&lv==='mod'){if(!elPool.length)elPool=shuf(EASY_EL);var e=elPool.pop();return {type:'find',label:'Find this element:',text:e[1]+' ('+e[2]+')',answer:e[0]};}
      if(id==='find'){var f=g0(1,'find');return f&&f[0];}
      if(!pools[id]||!pools[id].length)pools[id]=shuf(QB.q[id][lv]);
      var q=pools[id].pop(),ch=shuf(q.slice(1)),t=ALL.filter(function(t){return t.id===id;})[0];
      return {type:'mc',label:t.name,text:q[0],choices:ch,answer:ch.indexOf(q[1])};
    }
    while(out.length<n&&guard++<n*30){
      var q=next(picked[i++%picked.length]);if(!q)continue;
      var k=q.type+'|'+q.text+'|'+q.label+'|'+q.answer*(q.type==='find');
      if(seen[k]&&guard<n*20)continue;
      seen[k]=1;out.push(q);
    }
    return shuf(out);
  }
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
  var CSS='#s-lset .card{max-width:1220px;margin-left:auto;margin-right:auto;padding-top:14px;padding-bottom:12px}#s-lset .card .setupart,#s-lset .card>.sub{display:none}#s-lset .card>h2{margin:0}#s-lset .livebox{margin:8px 0 6px}#s-lset .card>p:last-child{margin-top:6px!important}'+
  '.tp{margin-top:10px;border-top:1px solid #dde4f0;padding-top:10px}.tp[hidden]{display:none}'+
  '.tp-top{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap}.tp-top b{color:#12283b}'+
  '.tp-lv{display:inline-flex;background:#e4eaf5;border-radius:999px;padding:3px;gap:3px}.tp-lv button{border:0;background:transparent;border-radius:999px;padding:6px 14px;font:inherit;font-weight:700;font-size:14px;color:#33465c;cursor:pointer}.tp-lv button[aria-pressed=true]{background:#14213d;color:#fff}.tp-lv small{font-weight:500;opacity:.85}'+
  '.tp-n{margin-left:auto;font-size:14px;color:#4a5b70}.tp-all{border:1px solid #c9d3e6;background:#fff;border-radius:999px;padding:5px 12px;font:inherit;font-size:13.5px;font-weight:600;color:#33465c;cursor:pointer}'+
  '.tp-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:8px}'+
  '.tp-col{display:flex;flex-direction:column;gap:5px}.tp-col h4{margin:0 0 1px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--tc)}'+
  '.tp-chip{display:flex;gap:8px;align-items:center;text-align:left;background:#fff;border:1.5px solid #dbe2ef;border-radius:11px;padding:5px 8px;font:inherit;cursor:pointer;color:#12283b;min-height:43px}'+
  '.tp-chip:hover{border-color:var(--tc)}.tp-chip i{flex:none;width:18px;height:18px;border-radius:6px;border:2px solid #b9c4d8;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:800;color:#fff}'+
  '.tp-chip[aria-pressed=true]{border-color:var(--tc);background:color-mix(in srgb,var(--tc) 9%,#fff)}.tp-chip[aria-pressed=true] i{background:var(--tc);border-color:var(--tc)}'+
  '.tp-chip span{display:block;min-width:0}.tp-chip b{display:block;font-size:13.5px;line-height:1.15}.tp-chip small{display:block;font-size:11px;color:#5a6b80;margin-top:1px}'+
  '.tp-msg{color:#b42318;font-weight:600;font-size:14px;margin:6px 0 0}.tp-msg:empty{display:none}'+
  '@media(max-width:1000px){.tp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:560px){.tp-grid{grid-template-columns:1fr}.tp-n{margin-left:0}}';
  function build(){
    var box=document.querySelector('#s-lset .livebox');if(!box||box.querySelector('.tp'))return;
    var st=el('style');st.textContent=CSS;document.head.appendChild(st);
    var mixEl=document.getElementById('tlMix');if(mixEl)mixEl.parentElement.hidden=true,mixEl.parentElement.style.display='none';
    var tp=el('div','tp'),top=el('div','tp-top'),seg=el('div','tp-lv'),n=el('span','tp-n'),grid=el('div','tp-grid'),msg=el('p','tp-msg');
    msg.setAttribute('role','alert');seg.setAttribute('role','group');seg.setAttribute('aria-label','Difficulty');
    [['std','Standard','grades 7–8'],['easy','More basic','grade 6'],['mod','Modified','grade 3–4 reading']].forEach(function(d){
      var b=el('button');b.type='button';b.dataset.lv=d[0];b.append(d[1]+' ');b.appendChild(el('small',null,'('+d[2]+')'));
      b.onclick=function(){lv=d[0];save();draw();};seg.appendChild(b);});
    var all=el('button','tp-all','All topics'),none=el('button','tp-all','Clear');all.type=none.type='button';
    all.onclick=function(){sel=QB.topics.map(function(t){return t.id;});save();draw();};
    none.onclick=function(){sel=[];save();draw();};
    top.append(el('b',null,'Difficulty'),seg,n,all,none);
    GROUPS.forEach(function(g){
      var col=el('div','tp-col');col.style.setProperty('--tc',g[2]);col.appendChild(el('h4',null,g[1]));
      ALL.filter(function(t){return t.g===g[0];}).forEach(function(t){
        var b=el('button','tp-chip');b.type='button';b.dataset.t=t.id;
        var tx=el('span');tx.append(el('b',null,t.name),el('small',null,t.std==='SEPs'?'Science & Engineering Practices':'NGSS MS-'+t.std.replace(/ · /g,', ')));
        b.append(el('i'),tx);
        b.onclick=function(){var i=sel.indexOf(t.id);if(i<0)sel.push(t.id);else sel.splice(i,1);save();draw();};
        col.appendChild(b);});
      grid.appendChild(col);});
    tp.append(top,msg,grid);
    var row=box.querySelector('#tlMake').parentElement;row.insertAdjacentElement('afterend',tp);
    function twist(){return box.querySelector('.tw-box input[name=twLqMode]');}
    function onlyMine(){var p=box.querySelector('.tw-panel'),r=twist();return !!(p&&!p.hidden&&r&&r.checked);}
    function draw(){
      msg.textContent='';
      seg.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.lv===lv));});
      grid.querySelectorAll('.tp-chip').forEach(function(b){var on=sel.indexOf(b.dataset.t)>=0;b.setAttribute('aria-pressed',String(on));b.querySelector('i').textContent=on?'✓':'';});
      n.textContent=sel.length?(sel.length===1?'1 topic':sel.length+' topics combined'):'Pick one or more topics';
    }
    function vis(){var h=onlyMine();if(tp.hidden!==h)tp.hidden=h;}
    draw();vis();
    new MutationObserver(vis).observe(box,{subtree:true,attributes:true,attributeFilter:['hidden']});
    box.addEventListener('change',function(e){if(e.target.name==='twLqMode')vis();});
    var sec=document.getElementById('s-lset');
    new MutationObserver(function(){if(!sec.hidden)setTimeout(vis,0);}).observe(sec,{attributes:true,attributeFilter:['hidden']});
    box.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('#tlMake');if(!b)return;
      vis();
      if(!tp.hidden&&!sel.length){e.stopImmediatePropagation();e.preventDefault();msg.textContent='Pick at least one topic first.';}
    },true);
  }
  /* for the preview screen: other questions that could take q's place (same topic, current difficulty, not already in the set) */
  var G0=null;
  function pool(q,used){
    if(q.type==='find'){
      for(var k=0;k<40;k++){var f=lv==='mod'?null:G0&&(G0(1,'find')||[])[0];
        if(lv==='mod'){var e=shuf(EASY_EL)[0];f={type:'find',label:'Find this element:',text:e[1]+' ('+e[2]+')',answer:e[0]};}
        if(f&&used.indexOf('find:'+f.answer)<0)return [f];}
      return [];
    }
    var t=QB.topics.filter(function(t){return t.name===q.label;})[0];if(!t)return [];
    return QB.q[t.id][lv].filter(function(x){return used.indexOf(x[0])<0;}).map(function(x){
      var ch=shuf(x.slice(1));return {type:'mc',label:t.name,text:x[0],choices:ch,answer:ch.indexOf(x[1])};});
  }
  function ready(){
    var tp=document.querySelector('#s-lset .tp');if(!tp||sel.length)return true;
    tp.querySelector('.tp-msg').textContent='Pick at least one topic first.';return false;
  }
  window.TTTopics={pool:pool,ready:ready,wrap:function(g0){G0=g0;try{build();}catch(e){console.error(e);return g0;}
    return function(n,mix){return make(n,g0);};}};
})();
