/* Turn-Table: Teacher Twist.
   A teacher keeps the standard game or adds their own touch before a session:
   - Live Quiz (teacher-led): their own multiple-choice questions, alone or mixed with the built-in ones.
   - Games students play on their own devices: a note to the class and warm-up questions, saved with the
     class (tt_a_set_twist) and delivered in the class info each student device already loads.
     A question or a challenge can be aimed at one game; students then meet it in that game only.
   Students' answers to warm-up questions are never sent anywhere or saved. */
(function(){
  'use strict';
  var BR=null, LIVE_MAX=30, CLASS_MAX=12, GN_MAX=26, NO_CARD={'s-speed':1,'s-diner':1,'s-live':1,'s-join':1};
  /* timed games: the card shows on the screen before the clock starts */
  var SETUP_CARD={'s-speed-setup':'speed','s-diner-setup':'diner'};
  function gameList(){try{var g=BR&&BR.games&&BR.games();if(Array.isArray(g))return g;}catch(e){}return [];}
  function gameName(k){var g=gameList(),i;for(i=0;i<g.length;i++)if(g[i][0]===k)return g[i][1];return '';}
  function gameSelect(val,first,label){
    var sel=h('select',{class:'tw-sel','aria-label':label},h('option',{value:'',text:first}));
    gameList().forEach(function(g){sel.append(h('option',{value:g[0],text:g[1]}));});
    sel.value=val||'';if(sel.value!==(val||''))sel.value='';return sel;
  }

  /* "Easier questions" is saved as a reserved entry beside the game challenges (the server keeps those) */
  var EASY='_easy';
  function isEasy(t){return !!(t&&t.gn&&t.gn[EASY]);}
  /* math games (tt-work.js): _work = the show work pad is required, _nof = the formula card is hidden.
     Reserved entries start with _, so they are never a game challenge. The server keeps 30 entries, so GN_MAX + 4 = 30. _nocalc hides the calculator. */
  var WORK='_work',NOF='_nof',NOCALC='_nocalc';
  function isSet(t,k){return !!(t&&t.gn&&t.gn[k]);}
  function gnRows(gn){return Object.keys(gn||{}).filter(function(k){return k.charAt(0)!=='_';}).map(function(k){return {g:k,t:gn[k]};});}
  function mathNames(){try{return (window.TTWork&&TTWork.games())||[];}catch(e){return [];}}
  /* ready-made twists a teacher can tap, then edit */
  var IDEAS={
    speed:['Get your average under 4 seconds per element.','Play 3 rounds and write down your best average.','Beat your own best average time.'],
    trivia:['Score 25 points or more.','Name 3 elements using only the first hint.','After a miss, find that element on the table and name its group.'],
    explore:['Click 5 metals and 5 nonmetals. Write one fact about each.','Find one element from Group 1, Group 17 and Group 18.','Find 3 elements you use at home and write where you use them.'],
    lab:['Score 20 points or more.','Build 5 compounds without using a hint.','Write the formula of one compound and name its atoms.'],
    atom:['Finish a round without using a hint.','Earn the shell star on 5 atoms.','Draw one atom you built. Label protons, neutrons and electrons.'],
    balance:['Balance 5 equations without a hint.','Score 20 points or more.','Copy one equation and count the atoms on both sides.'],
    diner:['Beat your own best score.','Write one dish you made as a chemical equation.','Explain why every atom has to end up on a plate.'],
    sep:['Earn 3 stars on the first 3 levels.','Name the property each machine used to separate the mixture.','Finish one level by spending as little as you can.'],
    laser:['Earn 3 stars on levels 1 to 3.','Sketch one solved maze and draw the path of the light.','Explain what a mirror does to light that black material does not.'],
    blackout:['Earn 3 stars on levels 1 to 3.','Sketch your winning circuit and label each part.','Explain how your circuit keeps lights on when a bulb burns out.'],
    evidence:['Name a sample using as few tests as you can.','Write the two clues that proved your answer.','Explain how you knew a change was a chemical reaction.'],
    coaster:['Earn 3 stars with the lowest lift hill that works.','Finish levels 1 to 3.','Write where the cart has the most potential and the most kinetic energy.'],
    cell:['Build a cell that works on your first run (3 stars).','Finish 3 job orders.','Name one organelle you added and what job it does.'],
    ripple:['Predict every arrow correctly on one food web.','Finish The Pond and Dry Meadow.','Explain one ripple: what changed first, and what changed next?'],
    pup:['Fill in a Punnett square with no mistakes.','Finish 3 levels.','Compare your litter to your prediction. Why can they be different?'],
    drift:['Predict correctly which kind becomes more common.','Finish 3 levels.','Explain why the population changed. Use the word survive.'],
    moon:['Make all 4 key phases with no mistakes.','Make a solar eclipse and sketch where the Moon is.','Explain what causes summer in New York.'],
    strata:['Build one cliff correctly on your first try.','Finish Layer Cake through The Fault.','Which layer is oldest? Write how you know.'],
    pangaea:['Check your map and get it right on the first try.','Finish Two Coasts and Fossil Trail.','Write two pieces of evidence that two continents were once joined.'],
    weather:['Forecast every city correctly on one map.','Finish 3 levels.','Write the forecast you would read on TV for our town.'],
    courier:['Stop in the docking ring with speed 0 on 3 levels.','Explain why the pod keeps moving when no thruster is on.','Finish Heavy Cargo and explain how extra mass changed your plan.'],
    frozen:['Pass a level on your first test (3 stars).','Pass a level while spending as little as you can.','Name your best insulator and explain why it worked.'],
    fields:['Predict the bend correctly on 3 launches.','Sink the ball on levels 1 to 3.','Turn on field view and sketch the field you see.'],
    waves:['Finish the Amplitude and Wavelength levels.','Measure one wave. Write its amplitude and wavelength.','Which wave carries more energy? Explain how you know.'],
    casefile:['Solve Case 1-A without picking a red herring.','Write your claim, evidence and reasoning on paper.','Pick one red herring and explain why it does not matter.'],
    water:['Match par and earn 3 stars on one trip.','Name one move powered by the Sun and one powered by gravity.','Finish Rain on the farm and Spring melt.'],
    rocks:['Match par on 3 rock orders.','Name one move powered by the Sun and one by Earth’s heat.','Draw the route your rock took through the rock cycle.'],
    sunfac:['Predict the oxygen graph correctly before you press Run.','Finish a level with no mistakes (3 stars).','Explain what happens to carbon when the lamp is off.'],
    siege:['Predict the landing spot before every shot.','Fire a pumpkin and an iron ball. Which flew farther, and why?','Explain why the catapult rolls back when it fires.'],
    gravity:['Get the probe through the ring on your first launch.','Put a satellite into orbit. Write what speed worked.','Use the data table to name the planet farthest from the Sun.'],
    crash:['Win the truck-and-car crash with no mistakes','Save the egg with the thinnest pad','Get a five-star crash rating on your first try'],
    signal:['Rebuild the smiley picture from its bits with no mistakes','Set the receiver cut-off so all 8 bits decode right','Bring the photo home from Mars on your first try'],
    matlab:['Put both supply chains in order with no mistakes','Prove the rope is a new substance','Choose the firefighter suit fabric right the first time'],
    prospect:['Hit copper ore with all 3 drills','Find oil and water with no mistakes','Make the copper mine last 50 years'],
    bones:['Find the same bones in all 4 limbs with no mistakes','Order the whale fossils right the first time','Build the whale case with 3 strong pieces of evidence'],
    hazard:['Get a 3-star forecast on the flood map','Give the town 30+ minutes of tsunami warning','Protect the hurricane coast and keep the habitat'],
    steward:['Prove where pollution comes from with two sensors.','Make the landfill last 40 years.','Keep 2100 warming under 2 °C.'],
    breeder:['Grow a plant where genes and the environment both count.','Make a silent mutation in the DNA.','Breed toward a goal with no trained parents.'],
    ecoeng:['Find the resource that limits a population.','Design a flower for one pollinator on a tight energy budget.','Restore a habitat so it meets every goal.'],
    codeblue:['Solve one case with the fewest tests.','Build a cause chain with no mistakes.','Draw the path a reflex message takes.'],
    ppen:['Predict the temperature graph correctly before you press Run.','Explain why the thermometer stays at 0 °C while ice melts.','Fill one customer order for a warm or cold pack under budget.']
  };
  var IDEAS_ANY=['Finish 2 levels or rounds.','Beat your own best score.','Write down one thing you learned.'];
  var NOTE_IDEAS=['Work with a partner: one plays, one explains. Then switch.','Read every hint before you guess again.','Be ready to share one thing you learned at the end of class.','Try your best. Mistakes help you learn.'];
  function chips(label,list,cur,pick){
    var box=h('div',{class:'tw-sugg'},h('span',{text:label}));
    list.forEach(function(t){var b=h('button',{type:'button',text:t,'aria-pressed':String(t===cur)});
      b.onclick=function(){Array.prototype.forEach.call(box.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x===b));});pick(t);};box.append(b);});
    box.mark=function(v){Array.prototype.forEach.call(box.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x.textContent===v));});};
    return box;
  }

  function h(tag,attrs){
    var e=document.createElement(tag),i,k;
    if(attrs)for(k in attrs){if(attrs[k]==null||attrs[k]===false)continue;
      if(k==='class')e.className=attrs[k];else if(k.slice(0,2)==='on')e[k]=attrs[k];else if(k==='text')e.textContent=attrs[k];else e.setAttribute(k,attrs[k]===true?'':attrs[k]);}
    for(i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)));}
    return e;
  }
  function shuffled(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function blankQ(){return {q:'',c:['','','',''],a:0,g:''};}
  /* a question counts once it has text, at least two answers, and the marked answer is filled in */
  function cleanQs(qs){
    var out=[];(qs||[]).forEach(function(q){
      var text=String(q.q||'').replace(/\s+/g,' ').trim(),ch=[],ans=-1;
      (q.c||[]).slice(0,4).forEach(function(c,i){c=String(c||'').replace(/\s+/g,' ').trim();if(c){if(i===q.a)ans=ch.length;ch.push(c);}});
      if(text&&ch.length>=2&&ans>=0){var o={q:text,c:ch,a:ans};if(q.g)o.g=String(q.g);out.push(o);}
    });return out;
  }
  function fromClean(qs){return (qs||[]).map(function(q){var c=q.c.slice(0,4);while(c.length<4)c.push('');return {q:q.q,c:c,a:q.a,g:q.g||''};});}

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
.tw-sel{font:inherit;font-size:14px;font-weight:600;border:1.5px solid #cdd8e3;border-radius:10px;padding:6px 8px;background:#fff;color:#12283b;max-width:100%}
.tw-qin{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:13px;font-weight:700;color:#42566a}
.tw-gn{display:grid;gap:8px;margin:8px 0}
.tw-gnrow{display:grid;grid-template-columns:minmax(150px,220px) 1fr auto;gap:8px;align-items:center;background:#fff;border-radius:12px;padding:8px;box-shadow:0 1px 2px rgba(18,40,59,.08),0 0 0 1px rgba(18,40,59,.06);animation:twIn .2s ease-out both}
.tw-gnrow input{font:inherit;font-size:15px;border:1.5px solid #cdd8e3;border-radius:10px;padding:8px 10px;min-width:0;color:#12283b}
.tw-sugg{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:2px}
.tw-sugg span{font-size:12.5px;font-weight:700;color:#5c6f82}
.tw-sugg button{font:inherit;font-size:13px;font-weight:600;text-align:left;line-height:1.3;border:1.5px solid #cdd8e3;background:#f6f9fc;color:#12283b;border-radius:999px;padding:5px 11px;cursor:pointer;transition:border-color .15s ease,background .15s ease,transform .12s ease}
.tw-sugg button:hover{border-color:#1e8c74;background:#e3f5ef;transform:translateY(-1px)}
.tw-sugg button[aria-pressed=true]{border-color:#1e8c74;background:#e3f5ef;box-shadow:inset 0 0 0 1px #1e8c74}
.tw-sugg button:focus-visible,.tw-lvl button:focus-visible{outline:3px solid #7fd3c0;outline-offset:2px}
.tw-diff{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;background:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 1px 2px rgba(18,40,59,.08),0 0 0 1px rgba(18,40,59,.06)}
.tw-diff>div:first-child{flex:1 1 320px}
.tw-diff b{font:650 17px Fraunces,Georgia,serif}
.tw-diff p{margin:2px 0 0;font-size:13px;line-height:1.4;color:#42566a}
.tw-math{margin-top:8px}
.tw-mrow{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;padding-top:8px;border-top:1px solid #e6ecf2}
.tw-mrow>div:first-child{flex:1 1 320px}
.tw-mlist{flex:1 1 100%;font-size:12.5px!important;color:#5b6d80!important}
.tw-lvl{display:flex;gap:4px;background:#e9eff5;border-radius:12px;padding:4px}
.tw-lvl button{font:inherit;font-weight:750;font-size:14.5px;border:0;background:transparent;color:#42566a;border-radius:9px;padding:8px 16px;cursor:pointer}
.tw-lvl button[aria-checked=true]{background:#1e8c74;color:#fff;box-shadow:0 4px 10px -6px rgba(8,60,48,.8)}
body .card.tw-home{border:3px solid #e8833a;margin-top:10px;background:linear-gradient(180deg,#fff6ec,#fff 130px);padding:14px 18px 16px;box-shadow:0 14px 30px -18px rgba(232,131,58,.8)}
.tw-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,520px);gap:8px 20px;align-items:center}
.tw-home .tw-h{align-items:center;font-size:22px;margin:0}
.tw-new{font:800 11.5px Inter,system-ui,sans-serif;letter-spacing:.09em;background:#b9530c;color:#fff;border-radius:999px;padding:4px 10px}
.tw-home .tw-p{margin:2px 0 6px;font-size:14.5px}
.tw-wip{margin:0;font-size:13px;line-height:1.45;color:#42566a}
.tw-wip b{color:#8a3f06}
.tw-wip a{color:#17705c;font-weight:700}
.tw-home .tw-switch{margin:0;max-width:none;background:#fbe6d2}
.tw-home .tw-panel:not([hidden]){margin:14px 0 0}
.tw-home .tw-msg:empty{display:none}
@media (max-width:900px){.tw-top{grid-template-columns:minmax(0,1fr)}}
.tw-sep{height:1px;background:rgba(18,40,59,.1);margin:16px 0 12px}
@media (max-width:640px){.tw-gnrow{grid-template-columns:1fr}}
/* student side */
.tw-menu{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 14px;border-radius:14px;background:linear-gradient(135deg,#12283b,#1b4a5a);color:#fff;font:600 15px/1.35 Inter,system-ui,sans-serif;box-shadow:0 12px 24px -16px rgba(18,40,59,.9)}
.tw-menu b{flex:none;font:800 11.5px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;background:#e8833a;border-radius:999px;padding:5px 10px}
.tw-menu{flex-wrap:wrap}
.tw-menu em{flex-basis:100%;font-style:normal;font-size:13.5px;font-weight:600;opacity:.92}
.mcard.tw-pick{position:relative;box-shadow:0 0 0 3px #e8833a,0 14px 26px -16px rgba(232,131,58,.9)}
.ptile.tw-pick{box-shadow:0 0 0 3px #fff,0 0 0 6px #e8833a;z-index:2}
.ptile .tw-badge{position:absolute;top:-9px;right:-9px;z-index:3;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#e8833a;color:#fff;font:800 14px/1 Inter,system-ui,sans-serif;box-shadow:0 0 0 2px #fff,0 4px 10px -4px rgba(0,0,0,.5);pointer-events:none}
.mcard .tw-badge{position:absolute;top:8px;left:8px;z-index:3;font:800 10.5px Inter,system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;background:#e8833a;color:#fff;border-radius:999px;padding:4px 9px;box-shadow:0 4px 10px -4px rgba(0,0,0,.5);pointer-events:none}
.tw-chip{font:700 13px Inter,system-ui,sans-serif;display:inline-flex;align-items:center;gap:6px;border:0;border-radius:999px;padding:6px 12px;margin-right:8px;background:#e8833a;color:#fff;cursor:pointer;box-shadow:0 6px 14px -8px rgba(232,131,58,.9);transition:transform .12s ease,filter .15s ease}
.tw-chip:hover{filter:brightness(1.07);transform:translateY(-1px)}
.tw-chip:focus-visible{outline:3px solid #ffd9b8;outline-offset:2px}
.tw-quote.tw-chal{background:#e3f5ef;box-shadow:inset 4px 0 0 #1e8c74}
.tw-quote small{display:block;font:800 11.5px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#17705c;margin-bottom:4px}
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
@media (max-width:760px){.tw-chip span{display:none}.tw-chip{padding:5px 9px;margin-right:4px}}
@media (max-width:560px){.tw-switch{grid-template-columns:1fr}.tw-ch{grid-template-columns:1fr}.tw-ask{font-size:19px}}
@media (prefers-reduced-motion:reduce){.tw-panel,.tw-q,.tw-ov,.tw-pop{animation:none}.tw-switch button,.tw-btn,.tw-ans button,.tw-chip{transition:none}.tw-gnrow{animation:none}}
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
  function editor(S,max,changed,perGame){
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
        if(perGame&&gameList().length){
          var gs=gameSelect(q.g,'Any game','Ask question '+(qi+1)+' in');
          gs.onchange=function(){q.g=gs.value;changed();};
          card.append(h('div',{class:'tw-qin'},'Ask it in',gs));
        }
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
  var LQ={on:false,mode:'only',shuffle:true,qs:[],at:0,title:'',lim:0,lib:null},lqUI=null,lqLoaded=null;
  function lqKey(){var id='';try{id=BR.teacherId();}catch(e){}return 'tt_twist_live_'+id;}
  function lqSet(o){
    LQ.on=!!o.on;LQ.mode=o.mode==='mix'?'mix':'only';LQ.shuffle=o.shuffle!==false;
    LQ.at=+o.at||0;LQ.title=String(o.title||'');LQ.lim=+o.lim||0;LQ.lib=o.lib||null;
    LQ.qs=(Array.isArray(o.qs)?o.qs:[]).slice(0,LIVE_MAX).map(function(q){return {q:String(q.q||''),c:[0,1,2,3].map(function(i){return String((q.c||[])[i]||'');}),a:+q.a||0};});
  }
  function lqLoad(){lqLoaded=lqKey();var o=null;try{o=JSON.parse(localStorage.getItem(lqKey())||'null');}catch(e){}
    lqSet(o&&Array.isArray(o.qs)?o:{});}
  function lqStore(){try{localStorage.setItem(lqKey(),JSON.stringify(LQ));}catch(e){}}
  function lqSave(){LQ.at=Date.now();lqStore();clearTimeout(lqT);lqT=setTimeout(lqSync,900);}
  /* Account copies, in the same per-teacher storage as Quiz Boards:
       kind 'livequiz'  = the quiz open in the editor right now (one row), so it follows the teacher to any computer
       kind 'livequiz2' = one row per saved quiz, listed under My saved games. LQ.lib is the row the editor is linked to.
     Syncs run one at a time. An empty quiz is never uploaded. */
  var lqT=0,lqChain=Promise.resolve();
  function lqNote(t){var e=document.getElementById('twLqSync');if(e)e.textContent=t;}
  function lqSync(){var p=lqChain.then(lqDoSync);lqChain=p.then(function(){},function(){});return p;}
  async function lqCall(f,a){var r=await BR.rpc(f,a,12000);if(!r||!r.ok)throw new Error((r&&r.error)||'failed');return r;}
  function lqLibData(){return {kind:'livequiz2',v:1,title:LQ.title,lim:LQ.lim,mode:LQ.mode,shuffle:LQ.shuffle,qs:LQ.qs};}
  function lqSig(d){return JSON.stringify([d.title||'',+d.lim||0,d.mode||'only',d.shuffle!==false,cleanQs(d.qs||[])]);}
  async function lqDoSync(){
    var key=lqKey();
    if(!BR||!BR.rpc||key==='tt_twist_live_')return false;
    if(lqLoaded!==key)lqLoad(); /* never reload over the editor: its rows are bound to LQ.qs */
    try{
      var at0=LQ.at,r=await lqCall('tt_a_jb_list',{}),rows=r.rows||[];
      if(lqKey()!==key)return false;
      var row=rows.filter(function(x){return x.data&&x.data.kind==='livequiz';})[0]||null,c=row&&row.data;
      var lib=rows.filter(function(x){return x.data&&x.data.kind==='livequiz2';});
      var mine=cleanQs(LQ.qs).length;
      if(LQ.at===at0&&c&&Array.isArray(c.qs)&&cleanQs(c.qs).length&&((+c.at||0)>LQ.at||(!mine&&!LQ.at))){
        lqSet(c);lqStore();if(lqUI)lqUI.fill(true);mine=cleanQs(LQ.qs).length;
      }
      if(LQ.lib&&!lib.some(function(x){return x.id===LQ.lib;})){
        /* this quiz was deleted from My saved games: don't bring it back */
        lqSet({at:Date.now()});lqStore();if(lqUI)lqUI.fill(true);mine=0;
        if(row)await lqCall('tt_a_jb_delete',{p_id:row.id});
      }
      if(mine){
        if(!LQ.title){var t=document.getElementById('tlTitle');LQ.title=t&&t.value&&t.value!=='Class game'?t.value:'';}
        var data=lqLibData(),hit=lib.filter(function(x){return LQ.lib?x.id===LQ.lib:lqSig(x.data)===lqSig(data);})[0];
        if(!hit||lqSig(hit.data)!==lqSig(data)){
          var s=await lqCall('tt_a_jb_save',{p_id:hit?hit.id:null,p_title:LQ.title||'Untitled quiz',p_data:data});
          LQ.lib=s.id;
        }else LQ.lib=hit.id;
        if(!LQ.at)LQ.at=Date.now();
        lqStore();
        if(!c||(+c.at||0)!==LQ.at||c.lib!==LQ.lib)
          await lqCall('tt_a_jb_save',{p_id:row?row.id:null,p_title:'Live Quiz questions',p_data:Object.assign({},LQ,{kind:'livequiz',v:1})});
      }
      lqNote(mine?'Saved to My saved games. Use it with any class, on any computer.':'This quiz saves to My saved games as you type.');
      return true;
    }catch(e){lqNote('Couldn’t reach your account. This quiz is only on this computer for now.');return false;}
  }
  /* used by My saved games on the Class Games screen */
  var lqLib={
    sync:function(){return lqSync();},
    open:async function(id,d){
      if(!(await lqSync())){if(cleanQs(LQ.qs).length)return false;}
      lqSet({on:true,mode:d.mode,shuffle:d.shuffle,title:d.title,lim:d.lim,lib:id,qs:d.qs});lqSave();
      if(lqUI)lqUI.fill(true);return true;
    },
    fresh:async function(){
      if(!(await lqSync())){if(cleanQs(LQ.qs).length)return false;}
      lqSet({on:true,qs:[blankQ()],lim:LQ.lim});lqSave();
      var t=document.getElementById('tlTitle');if(t)t.value='Class game';
      if(lqUI)lqUI.fill(true);return true;
    },
    count:function(d){return cleanQs((d&&d.qs)||[]).length;}
  };
  function lqForm(){
    var t=document.getElementById('tlTitle'),l=document.getElementById('tlLim');
    if(t&&LQ.on)t.value=LQ.title||'Class game';
    if(l&&LQ.on&&LQ.lim)l.value=String(LQ.lim);
    var n=document.getElementById('twLqName');if(n&&document.activeElement!==n)n.value=LQ.title;
  }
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
    function fill(synced){
      if(!synced)lqLoad();sw.set(LQ.on);lqForm();
      ed=editor(LQ,LIVE_MAX,changed);
      var name=h('input',{type:'text',id:'twLqName',maxlength:'40',placeholder:'Example: Chemical Reactions Review',style:'flex:1;min-width:200px'});
      name.value=LQ.title;
      name.addEventListener('input',function(){LQ.title=name.value.trim();var t=document.getElementById('tlTitle');if(t)t.value=LQ.title||'Class game';lqSave();});
      panel.replaceChildren(h('div',{class:'tw-row',style:'align-items:center'},h('label',{for:'twLqName'},h('b',null,'Quiz name')),name,
          h('button',{type:'button',class:'btn sm ghost',text:'+ New quiz',onclick:function(){lqLib.fresh().then(function(ok){if(!ok)lqNote('Couldn\u2019t save this quiz yet. Check the Wi-Fi, then try New quiz again.');});}})),ed,
        h('div',{class:'tw-row'},h('label',null,only,'Only my questions'),h('label',null,mix,'Mix mine with the built-in questions')),
        h('div',{class:'tw-row'},h('label',null,shuf,'Shuffle the question and answer order')),
        h('p',{class:'tw-hint',id:'twLqSync',text:'This quiz saves to My saved games as you type.'}),
        h('p',{class:'tw-hint',text:'Students see them marked "Your teacher\u2019s question".'}));
      sync();if(!synced&&!sec.hidden)lqSync();
    }
    wrap.append(sw,panel,msg);box.insertBefore(wrap,box.firstChild);
    var sec=document.getElementById('s-lset');
    lqUI={fill:fill,msg:msg};fill();
    /* refill for whoever is signed in each time the setup screen opens */
    ['tlTitle','tlLim'].forEach(function(id){var e=document.getElementById(id);if(e)e.addEventListener('change',function(){
      if(!LQ.on)return;LQ.title=document.getElementById('tlTitle').value;LQ.lim=+document.getElementById('tlLim').value;lqSave();});});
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
    if(!D){var t=C.twist||{};D=DRAFT[C.id]={on:!!t.on,easy:isEasy(t),work:isSet(t,WORK),nof:isSet(t,NOF),nocalc:isSet(t,NOCALC),note:t.note||'',qs:fromClean(t.qs),gn:gnRows(t.gn),dirty:false};}
    var live=h('span',{class:'tw-live'}),panel=h('div',{class:'tw-panel'}),msg=h('p',{class:'tw-msg',role:'status'});
    function liveTxt(){var on=!!(C.twist&&C.twist.on);live.className='tw-live'+(on?' on':'');live.textContent=on?'On for this class':'Standard';}
    function say(t,bad){msg.className='tw-msg'+(bad?' bad':'');msg.textContent=t;}
    async function save(on){
      var body={on:on,note:D.note,qs:cleanQs(D.qs),gn:gnClean()},goals=Object.keys(body.gn).length;
      if(D.easy)body.gn[EASY]='on';
      if(D.work)body.gn[WORK]='on';
      if(D.nof)body.gn[NOF]='on';
      if(D.nocalc)body.gn[NOCALC]='on';
      if(on&&!D.easy&&!D.work&&!D.nof&&!D.nocalc&&!body.note.trim()&&!body.qs.length&&!goals){say('Pick Easier or a math game setting, or add a note, a game challenge or a finished question first.',true);return false;}
      say('Saving\u2026');
      try{
        var r=await o.rpc('tt_a_set_twist',{p_class:C.id,p_twist:body},10000);
        if(r&&r.error==='expired'){say('');if(o.needWrite)o.needWrite();return false;}
        if(!r||!r.ok)throw 0;
        C.twist=r.twist;D.dirty=false;liveTxt();
        D.gn=gnRows(r.twist&&r.twist.gn);gnBlank();gnDraw();
        D.easy=isEasy(r.twist);lvlDraw();D.work=isSet(r.twist,WORK);D.nof=isSet(r.twist,NOF);D.nocalc=isSet(r.twist,NOCALC);mathDraw();
        say(on?'Saved. Students see it the next time they open their menu.':'Back to the standard games. Your twist is kept for later.');
        return true;
      }catch(e){say('That did not save. Check the Wi-Fi and try again.',true);return false;}
    }
    var note=h('textarea',{class:'tw-note',rows:2,maxlength:200,id:'twNote'+C.id,placeholder:'Example: Reach level 3 in Siege Lab, then write down the launch angle that worked best.'});note.value=D.note;
    var noteIdeas=chips('Quick notes:',NOTE_IDEAS,D.note,function(t){D.note=note.value=t;D.dirty=true;});
    note.oninput=function(){D.note=note.value;D.dirty=true;noteIdeas.mark(note.value);};
    /* question difficulty: this one changes how the games behave */
    var std=h('button',{type:'button',role:'radio',text:'Standard'}),eas=h('button',{type:'button',role:'radio',text:'Easier'});
    function lvlDraw(){std.setAttribute('aria-checked',String(!D.easy));eas.setAttribute('aria-checked',String(!!D.easy));}
    std.onclick=function(){D.easy=false;D.dirty=true;lvlDraw();say('');};eas.onclick=function(){D.easy=true;D.dirty=true;lvlDraw();say('');};
    lvlDraw();
    var diff=h('div',{class:'tw-diff'},h('div',null,h('b',{text:'Science question difficulty'}),
      h('p',{text:'For the typed Science Check questions in the games. Easier gives words to use and a sentence starter from the first try, and shows a model answer after 3 tries instead of 5.'})),
      h('div',{class:'tw-lvl',role:'radiogroup','aria-label':'Science question difficulty'},std,eas));
    /* math games: the show work pad and the formula card (tt-work.js) */
    var wOpt=h('button',{type:'button',role:'radio',text:'Optional'}),wReq=h('button',{type:'button',role:'radio',text:'Required'});
    var fShow=h('button',{type:'button',role:'radio',text:'Show'}),fHide=h('button',{type:'button',role:'radio',text:'Hide'});
    var cShow=h('button',{type:'button',role:'radio',text:'Show'}),cHide=h('button',{type:'button',role:'radio',text:'Hide'});
    function mathDraw(){wOpt.setAttribute('aria-checked',String(!D.work));wReq.setAttribute('aria-checked',String(!!D.work));
      fShow.setAttribute('aria-checked',String(!D.nof));fHide.setAttribute('aria-checked',String(!!D.nof));
      cShow.setAttribute('aria-checked',String(!D.nocalc));cHide.setAttribute('aria-checked',String(!!D.nocalc));}
    wOpt.onclick=function(){D.work=false;D.dirty=true;mathDraw();say('');};wReq.onclick=function(){D.work=true;D.dirty=true;mathDraw();say('');};
    fShow.onclick=function(){D.nof=false;D.dirty=true;mathDraw();say('');};fHide.onclick=function(){D.nof=true;D.dirty=true;mathDraw();say('');};
    cShow.onclick=function(){D.nocalc=false;D.dirty=true;mathDraw();say('');};cHide.onclick=function(){D.nocalc=true;D.dirty=true;mathDraw();say('');};
    mathDraw();
    var mg=mathNames();
    var math=h('div',{class:'tw-diff tw-math'},
      h('div',null,h('b',{text:'Math games: show work'}),
        h('p',{text:'Students can always open a pad and write out their math with a finger, a stylus or the mouse. Required means a student has to write some work on the pad before they can check an answer on a level that uses math. The drawings stay on the student\u2019s device. They are not saved or sent anywhere.'})),
      h('div',{class:'tw-lvl',role:'radiogroup','aria-label':'Show work pad'},wOpt,wReq),
      h('div',{class:'tw-mrow'},h('div',null,h('b',{text:'Formula card'}),
        h('p',{text:'A small Formula tab shows the formula for the level. Hide it when you want students to work out the math on their own.'})),
        h('div',{class:'tw-lvl',role:'radiogroup','aria-label':'Formula card'},fShow,fHide)),
      h('div',{class:'tw-mrow'},h('div',null,h('b',{text:'Calculator'}),
        h('p',{text:'A Calculator button opens a calculator with the keys the game needs (squares, square roots, powers, and sin in Siege Lab). Hide it when you want the arithmetic done by hand.'})),
        h('div',{class:'tw-lvl',role:'radiogroup','aria-label':'Calculator'},cShow,cHide)),
      mg.length?h('p',{class:'tw-mlist',text:'Works in '+mg.length+' games: '+mg.join(', ')+'.'}):null);
    var ed=editor(D,CLASS_MAX,function(){D.dirty=true;ed.tick();},true);
    /* a challenge for single games */
    function gnClean(){var o={};D.gn.forEach(function(r){var t=String(r.t||'').replace(/\s+/g,' ').trim();if(r.g&&t)o[r.g]=t;});return o;}
    var gnList=h('div',{class:'tw-gn'}),gnAdd=h('button',{type:'button',class:'tw-btn ghost',text:'+ Add another game'});
    /* always show one empty row, so the game list is right there */
    function gnBlank(){if(!D.gn.length)D.gn.push({g:'',t:''});}
    function gnDraw(focusLast){
      gnList.replaceChildren.apply(gnList,D.gn.map(function(r,i){
        var sel=gameSelect(r.g,'Pick a game','Game for challenge '+(i+1));
        var inp=h('input',{type:'text',maxlength:200,placeholder:'Tap an idea below, or type your own','aria-label':'Challenge '+(i+1)});inp.value=r.t||'';
        var ideas=null,row;
        function ideaDraw(){
          if(ideas)ideas.remove();
          ideas=r.g?chips('Common twists for '+gameName(r.g)+':',IDEAS[r.g]||IDEAS_ANY,r.t,function(t){r.t=inp.value=t;D.dirty=true;say('');})
            :h('div',{class:'tw-sugg'},h('span',{text:'Pick a game to see ready-made twists for it.'}));
          row.append(ideas);
        }
        var del=h('button',{type:'button',class:'tw-btn tw-x',text:'Remove','aria-label':'Remove challenge '+(i+1)});
        /* a ready-made twist belongs to its game, so it is cleared when the game changes */
        sel.onchange=function(){if((IDEAS[r.g]||IDEAS_ANY).indexOf(r.t)>=0)r.t=inp.value='';r.g=sel.value;D.dirty=true;ideaDraw();};
        inp.oninput=function(){r.t=inp.value;D.dirty=true;if(ideas&&ideas.mark)ideas.mark(inp.value);};
        del.onclick=function(){D.gn.splice(i,1);D.dirty=true;gnBlank();gnDraw();};
        if(focusLast&&i===D.gn.length-1)setTimeout(function(){sel.focus();},0);
        row=h('div',{class:'tw-gnrow'},sel,inp,del);ideaDraw();return row;
      }));
      gnAdd.disabled=D.gn.length>=GN_MAX;
    }
    gnAdd.onclick=function(){if(D.gn.length<GN_MAX){D.gn.push({g:'',t:''});D.dirty=true;gnDraw(true);}};
    gnBlank();gnDraw();
    var saveB=h('button',{type:'button',class:'tw-btn',text:'Save twist'}),prevB=h('button',{type:'button',class:'tw-btn ghost',text:'Preview what students see'});
    saveB.onclick=async function(){saveB.disabled=true;await save(true);saveB.disabled=false;};
    prevB.onclick=function(){var qs=cleanQs(D.qs);
      var gn=gnClean(),gk=qs.length?(qs[0].g||''):(Object.keys(gn)[0]||'');
      if(!D.easy&&!D.work&&!D.nof&&!D.nocalc&&!D.note.trim()&&!qs.length&&!gk){say('Add a note, a game challenge or a question to preview.',true);return;}
      var pq=null;qs.forEach(function(q){if(!pq&&(!q.g||q.g===gk))pq=q;});
      card({easy:D.easy,work:D.work,nof:D.nof,nocalc:D.nocalc,note:D.note.trim(),chal:gk?gn[gk]:'',game:gameName(gk),q:pq,teacher:(o.teacher&&o.teacher.name)||'Your teacher',preview:true});};
    panel.append(diff,math,
      h('label',{class:'tw-lab',for:note.id,text:'A note for every game (optional)'}),note,noteIdeas,
      h('div',{class:'tw-sep'}),
      h('div',{class:'tw-h'},'A challenge for one game',h('small',{text:'optional'})),
      h('p',{class:'tw-hint',text:'Pick a game and set a goal for it. Students see it when they open that game and can reread it while they play. The game does not check or score the goal.'}),
      gnList,gnAdd,
      h('div',{class:'tw-sep'}),ed,
      h('p',{class:'tw-hint',text:'Each student gets one of your questions as a warm-up when they open a game, until they have seen them all. A question set to one game is asked in that game only. In timed games it comes before the clock starts. Answers are not graded, saved or shared.'}),
      h('div',{class:'tw-row'},saveB,prevB));
    var sw=modeSwitch(D.on,['Standard games','Every game exactly as built.','Set question difficulty and show-work rules, and add your own notes, goals and questions.'],async function(v){
      D.on=v;panel.hidden=!v;
      if(!v){if(C.twist&&C.twist.on){var ok=await save(false);if(!ok){D.on=true;sw.set(true);panel.hidden=false;}}else say('');}
      else say(C.twist&&C.twist.on?'':'Fill it in, then tap Save twist to switch it on for this class.');
    });
    panel.hidden=!D.on;liveTxt();
    node.className='card tw-card tw-box tw-home';
    node.replaceChildren(h('div',{class:'tw-top'},
      h('div',{class:'tw-intro'},
        h('div',{class:'tw-h'},h('span',{class:'tw-new',text:'NEW'}),h('span',{text:'Teacher Twist for '+C.name}),live),
        h('p',{class:'tw-p',text:'Make the games yours: choose question difficulty, require shown work in the math games, then add your own notes, goals and questions.'}),
        h('p',{class:'tw-wip'},h('b',{text:'Work in progress. More to come.'}),' I want as much teacher input as possible. ',
          h('a',{href:'mailto:dennisturner@thesciencehooklab.com?subject=Teacher%20Twist%20idea',text:'Email me your idea'}),' or text me at (518) 245-6916.')),
      sw),panel,msg);
  }

  /* ================= 3. STUDENTS ================= */
  function twistNow(){try{var P=BR.prof();if(P&&P.cloud&&P.cinfo&&P.cinfo.twist)return {t:P.cinfo.twist,id:P.cloud.id,teacher:P.cinfo.teacher};}catch(e){}return null;}
  function seenGet(X){
    try{var o=JSON.parse(localStorage.getItem('tt_tw_'+X.id)||'null');
      if(o&&o.at===X.t.at){if(!o.seen){o.seen={};for(var n=0;n<(o.i||0);n++)o.seen[n]=1;}if(!o.notes)o.notes={};return o;}}catch(e){}
    return {at:X.t.at,seen:{},notes:{}};
  }
  function seenPut(X,o){try{localStorage.setItem('tt_tw_'+X.id,JSON.stringify(o));}catch(e){}}
  var open=null;
  function card(o){
    if(open)open.remove();
    var who=o.teacher&&o.teacher!=='Your teacher'?o.teacher+'\u2019s twist':'Your teacher\u2019s twist';
    var res=h('p',{class:'tw-res',role:'status'}),go=h('button',{type:'button',class:'tw-btn',text:o.q?'Start playing':'Got it'});
    var body=h('div',{class:'tw-popbody'});
    if(o.easy&&o.preview)body.append(h('p',{class:'tw-quote tw-chal'},h('small',{text:'Easier science questions are on'}),'Students get words to use and a sentence starter on every Science Check.'));
    if(o.work&&o.preview)body.append(h('p',{class:'tw-quote tw-chal'},h('small',{text:'Show work is required'}),'In the math games, students write their work on the Show work pad before they can check an answer.'));
    if(o.nof&&o.preview)body.append(h('p',{class:'tw-quote tw-chal'},h('small',{text:'The formula card is hidden'}),'Students work out the math without the Formula tab.'));
    if(o.nocalc&&o.preview)body.append(h('p',{class:'tw-quote tw-chal'},h('small',{text:'The calculator is hidden'}),'Students do the arithmetic by hand or on paper.'));
    if(o.note)body.append(h('p',{class:'tw-quote',text:o.note}));
    if(o.chal)body.append(h('p',{class:'tw-quote tw-chal'},h('small',{text:o.game?'Your challenge in '+o.game:'Your challenge in this game'}),o.chal));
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
      h('div',{class:'tw-pophead'},h('img',{src:'shl-mark.webp',alt:'The Science Hook Lab'}),h('div',null,h('b',{text:who}),h('small',{text:o.preview?'Preview: this is what your students see':(o.again?'From your teacher':'Before you play')}))),body);
    var ov=h('div',{class:'tw-ov'},pop);
    function close(){ov.remove();if(open===ov)open=null;document.removeEventListener('keydown',key,true);if(o.done)o.done();}
    function key(e){if(e.key==='Escape'){e.stopPropagation();close();}else if(!pop.contains(e.target)&&e.key!=='Tab'){e.stopPropagation();}}
    go.onclick=close;if(o.q)skip.onclick=close;
    document.addEventListener('keydown',key,true);
    document.body.append(ov);open=ov;
    setTimeout(function(){var f=pop.querySelector('.tw-ans button')||go;try{f.focus();}catch(e){}},30);
  }
  function curGame(){try{return String(BR.game()||'');}catch(e){return '';}}
  function shownScreen(){return document.querySelector('main .screen:not([hidden])')||document.querySelector('.screen:not([hidden])');}
  /* what this game has from the teacher: the class note, this game's challenge, and the next unseen question */
  function forGame(X,g,S){
    var qs=Array.isArray(X.t.qs)?X.t.qs:[],own=-1,any=-1;
    qs.forEach(function(q,i){
      if(S.seen[i]||!q||!(q.c&&q.c.length>=2))return;
      if(q.g){if(q.g===g&&own<0)own=i;}else if(any<0)any=i;
    });
    var qi=own>=0?own:any;
    return {note:String(X.t.note||'').trim(),chal:String((X.t.gn&&X.t.gn[g])||'').trim(),qi:qi,q:qi>=0?qs[qi]:null};
  }
  function onGameOpen(setup){
    if(open)return;
    var s=shownScreen();if(!s)return;
    if(setup){if(!SETUP_CARD[s.id])return;}
    else if(!document.body.classList.contains('ingame')||NO_CARD[s.id])return;
    var X=twistNow();if(!X)return;
    var g=setup?SETUP_CARD[s.id]:(curGame()||s.id),k='g:'+g;
    var S=seenGet(X),day=new Date().toISOString().slice(0,10),F=forGame(X,g,S);
    if(!F.q&&((!F.note&&!F.chal)||S.notes[k]===day))return;
    card({note:F.note,chal:F.chal,game:gameName(g),q:F.q,teacher:X.teacher,done:function(){if(F.q)S.seen[F.qi]=1;S.notes[k]=day;seenPut(X,S);}});
  }
  /* while a game is open: a button at the top that shows the teacher's note and challenge again */
  function chip(){
    var hd=document.querySelector('header'),uc=document.getElementById('userChip');if(!hd||!uc)return;
    var b=document.getElementById('twChip'),X=null,g='',F=null;
    if(document.body.classList.contains('ingame')){X=twistNow();
      if(X){g=curGame();F=forGame(X,g,{seen:{}});if(!F.note&&!F.chal)X=null;}}
    if(!X){if(b)b.remove();return;}
    if(!b){b=h('button',{type:'button',class:'tw-chip',id:'twChip','aria-label':'\u2605 Teacher\u2019s twist'},'\u2605',h('span',{text:'Teacher\u2019s twist'}));uc.insertBefore(b,uc.firstChild);}
    b.onclick=function(){card({note:F.note,chal:F.chal,game:gameName(g),q:null,teacher:X.teacher,again:true});};
  }
  /* menu: mark the games the teacher aimed something at */
  function picks(X){var o={};if(!X)return o;Object.keys(X.t.gn||{}).forEach(function(k){if(k.charAt(0)!=='_')o[k]=1;});(X.t.qs||[]).forEach(function(q){if(q&&q.g)o[q.g]=1;});return o;}
  function menuPicks(m,X){
    var P=picks(X),names={};Object.keys(P).forEach(function(k){var n=gameName(k);if(n)names[n]=1;});
    Array.prototype.forEach.call(m.querySelectorAll('.mcard,.ptile[data-k]'),function(c){
      var tile=c.classList.contains('ptile'),t=c.querySelector('.body > b'),n=t&&t.firstChild&&t.firstChild.nodeType===3?t.firstChild.nodeValue.trim():'';
      var want=(tile?!!P[c.dataset.k]:!!names[n])&&!c.classList.contains('locked'),has=c.classList.contains('tw-pick');
      if(want&&!has){c.classList.add('tw-pick');c.append(h('span',{class:'tw-badge',title:'Teacher\u2019s pick',text:tile?'\u2605':'Teacher\u2019s pick'}));}
      else if(!want&&has){c.classList.remove('tw-pick');var x=c.querySelector('.tw-badge');if(x)x.remove();}
    });
    return Object.keys(names);
  }
  function menuBanner(){
    var m=document.getElementById('s-menu');if(!m)return;
    var X=m.hidden?null:twistNow(),note=X?String(X.t.note||'').trim():'',b=m.querySelector(':scope > .tw-menu');
    var pk=menuPicks(m,X),all=Object.keys(picks(X)).map(gameName).filter(Boolean);
    if(!note&&!all.length){if(b)b.remove();return;}
    var who=X.teacher&&X.teacher!=='Your teacher'?X.teacher+'\u2019s twist':'Teacher\u2019s twist';
    var line=all.length?'Look for Teacher\u2019s pick: '+all.slice(0,6).join(', ')+(all.length>6?' and more':''):'';
    if(b&&b.dataset.k===who+note+line&&m.firstElementChild===b)return;
    if(b)b.remove();
    b=h('div',{class:'tw-menu'},h('b',{text:who}),note?h('span',{text:note}):null,line?h('em',{text:line}):null);b.dataset.k=who+note+line;m.insertBefore(b,m.firstChild);
  }
  function start(){
    try{lqBuild();}catch(e){console.error(e);}
    var was=document.body.classList.contains('ingame'),t=0;
    new MutationObserver(function(){
      var now=document.body.classList.contains('ingame');
      if(now&&!was){clearTimeout(t);t=setTimeout(function(){onGameOpen(false);},450);}
      if(now!==was)setTimeout(function(){try{chip();}catch(e){}},500);
      was=now;
    }).observe(document.body,{attributes:true,attributeFilter:['class']});
    Object.keys(SETUP_CARD).forEach(function(id){var e=document.getElementById(id);if(!e)return;
      new MutationObserver(function(){if(!e.hidden)setTimeout(function(){onGameOpen(true);},350);}).observe(e,{attributes:true,attributeFilter:['hidden']});});
    var m=document.getElementById('s-menu');
    if(m){var mo=new MutationObserver(function(){try{menuBanner();}catch(e){}});
      mo.observe(m,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true});
      setInterval(function(){if(!m.hidden)try{menuBanner();}catch(e){}},5000);}
  }
  window.TTTwist={mountDash:mountDash,preview:card,_clean:cleanQs,lq:lqLib,init:function(b){BR=b;try{b.wrapLive(lqWrap);}catch(e){console.error(e);}}};
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
