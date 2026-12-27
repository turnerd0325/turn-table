/* Turn-Table: Show work pad and formula card (the games that use math).
   - A "Show work" pad students write on with a finger, a stylus or the mouse: pen colors, eraser, undo, clear,
     see-through paper, bigger/smaller, and a hide button. One page per level (per question in Atom Builder and
     Balance It). Drawings stay in this browser tab's memory only: never saved, never sent anywhere.
   - A small "Formula" tab that opens the formula for the level being played.
   - Teacher Twist settings for a class (saved with the twist, delivered in the class info students already load):
       gn._work = 'on'  the pad is required: on a math level a student must write some work before each check
                        until there is work on the page for that level (or question)
       gn._nof  = 'on'  the formula card is hidden
   Teachers turn these on in Teacher Twist (tt-twist.js) before students start. */
(function(){
  'use strict';
  var BR=null;
  /* ---------------- formulas: game -> level index -> {f:[lines], m:1 if the level needs math} ----------------
     '*' = every level. Lines use **bold**. Keep each line short: the card is small. */
  var SIN=[['angle','45°','40° 50°','35° 55°','30° 60°','25° 65°','20° 70°'],['sin(2 × angle)','1','0.98','0.94','0.87','0.77','0.64']];
  var SG_E='**Stored energy** = counterweight × pull-back × 1,000 J (100 kg = 1, each dot = 1)',
      SG_K='**Energy in the projectile** = stored energy × mass ÷ (mass + 10)',
      SG_V='**Speed** = √(2 × energy in the projectile ÷ mass)',
      SG_R='**Distance** = speed² × sin(2 × angle) ÷ 9.8',
      SG_R45='At 45°: **distance** = speed² ÷ 9.8',
      SG_HIT='**Energy when it hits** = energy in the projectile − mass × 9.8 × height of the hit';
  var NG_ORB=['**Gravity’s pull** grows with mass and shrinks with distance²','Twice as far away = ¼ of the pull'];
  var WORK={
    siege:{n:'Siege Lab',lv:{0:{f:[SG_E,SG_K,SG_V,SG_R45],m:1},1:{f:[SG_E,SG_K,SG_V,SG_R45],m:1},
      2:{f:[SG_R,SIN,'Speed here: 3 × 2 × 1,000 = 6,000 J stored, 3,000 J in the stone, so √(2 × 3,000 ÷ 10) ≈ 24.5 m/s'],m:1},
      3:{f:[SG_E,SG_K,'A heavier projectile takes more of the energy. A lighter one keeps more of it in the arm.'],m:1},
      4:{f:[SG_K,SG_V,SG_R45],m:1},5:{f:[SG_E,SG_K,SG_V,SG_R,SIN],m:1},
      6:{f:['**Momentum** = mass × speed','The catapult gets the same push backward. More momentum = a longer roll back.',SG_K,SG_V,SG_R],m:1},
      7:{f:['Force of the ball on the wall = force of the wall on the ball (same size, opposite way)',SG_R,SIN],m:1},
      8:{f:['**Force** = energy ÷ stopping distance','A softer facing = a longer stopping distance = a smaller force'],m:1},
      9:{f:[SG_E,SG_K,SG_HIT,'A crate breaks with **2,000 J** or more'],m:1},
      10:{f:[SG_E,SG_K,SG_HIT,SG_R,'A stone block breaks with **4,200 J** or more'],m:1}}},
    courier:{n:'Space Courier',lv:{'*':{f:['**Change in speed** = push ÷ mass. A small push = 1 ÷ mass, a big push = 2 ÷ mass','Empty pod: mass 1 · with 2 crates: mass 2','Each second the pod moves its speed: **distance** = add up the speed of every second','Dock = right distance **and** speed 0'],m:1}}},
    crash:{n:'Crash Lab',lv:{0:{f:['Forces come in pairs: A pushes B = B pushes A, the same size','**Change in speed** = force ÷ mass. Less mass = a bigger change'],m:1},
      1:{f:['**Momentum** = mass × speed','Total momentum before = total momentum after','Equal masses that bounce: the moving cart stops and the other one takes its speed'],m:1},
      2:{f:['**Speed after** = (mass A × speed A) ÷ (mass A + mass B)'],m:1},
      3:{f:['**Force** = 0.3 ÷ stopping time','A thicker, softer pad = a longer stop = a smaller force'],m:1},
      4:{f:['**Stopping time** = 2 × crumple length ÷ 15 m/s','**Force on the 70 kg dummy** = 70 × 15 ÷ stopping time','Crumple length + 0.6 m engine must fit in 1.4 m'],m:1}}},
    gravity:{n:'Gravity & Scale',lv:{0:{f:NG_ORB},1:{f:NG_ORB},2:{f:NG_ORB},
      3:{f:['An orbit = moving sideways fast enough to keep missing the star','**Orbit speed** grows with √(star’s mass ÷ distance)'],m:1},
      4:{f:['**Orbit speed** grows with √(star’s mass ÷ distance)','Twice the mass, same distance = about 1.4 × the speed (√2)'],m:1},
      5:{f:['**Orbit speed** grows with √(star’s mass ÷ distance)','¼ of the distance, same star = 2 × the speed (√4)'],m:1},
      6:{f:['**AU** = distance in km ÷ 150 million km','Example: Mars 228 ÷ 150 ≈ 1.5 AU'],m:1},
      7:{f:['**Planet circle** = Earth’s circle × the planet’s width compared with Earth','2 = twice as wide as Earth · 0.5 = half as wide'],m:1},
      8:{f:['**Model size** = real size ÷ the Sun’s real width × 1 m','Use the same rule for every size and distance'],m:1}}},
    ppen:{n:'Particle Pen',lv:{0:{f:['**Energy** = power (kJ per minute) × minutes','Melt all 100 g of ice: 33.4 kJ','Warm water 10 °C: 4.2 kJ · Boil it all away: 226 kJ'],m:1},
      1:{f:['**Energy** = power (kJ per minute) × minutes','Warm ice 10 °C: 2.1 kJ · Melt it all: 33.4 kJ · Warm water 10 °C: 4.2 kJ','Add the steps in order: warm the ice to 0 °C, melt it, warm the water'],m:1},
      2:{f:['**Energy removed** = freezer power (kJ per minute) × minutes','Cool water 10 °C: 4.2 kJ · Freeze it all: 33.4 kJ · Cool ice 10 °C: 2.1 kJ','Add the steps in order: cool to 0 °C, freeze, cool the ice'],m:1},
      3:{f:['**Kelvin** = °C + 273','**New height** = old height × new kelvin ÷ old kelvin (same weight on top)'],m:1},
      4:{f:['From the notebook: 40 °C more ≈ 1 mark higher','**Kelvin** = °C + 273 · height grows with kelvin temperature'],m:1},
      5:{f:['**Kelvin** = °C + 273','**New pressure** = old pressure × new kelvin ÷ old kelvin','Pumping in air: pressure × new particles ÷ old particles'],m:1}}},
    waves:{n:'Wave Tuner',lv:{0:{f:['**Amplitude** = squares from the middle line up to the top of a crest'],m:1},
      1:{f:['**Wavelength** = distance from one crest to the next crest'],m:1},
      2:{f:['**Amplitude**: middle line up to a crest','**Wavelength**: crest to the next crest'],m:1},
      3:{f:['A taller wave (bigger amplitude) carries more energy']},
      4:{f:['**Energy** grows with amplitude²','2 × the amplitude = 4 × the energy (2 × 2 = 4)'],m:1},
      5:{f:['Volume = amplitude · Pitch = frequency','**Wave speed** = frequency × wavelength']},
      6:{f:['**Wavelength** = wave speed ÷ frequency','Here: 40 cm per second ÷ waves per second'],m:1},
      7:{f:['**Wavelength** = window width ÷ number of complete waves'],m:1},
      8:{f:['Amplitude: middle to crest · Wavelength: crest to crest','**Wavelength** = wave speed ÷ frequency'],m:1}}},
    coaster:{n:'Coaster Architect',lv:{'*':{f:['**Potential energy** = mass × 10 × height','**Kinetic energy** = ½ × mass × speed²','The cart can’t climb higher than it started: the start must beat the tallest hill (friction takes a little)','**Loop**: start height ≥ 2.5 × loop radius'],m:1}}},
    signal:{n:'Signal Station',lv:{0:{f:['**Bits** = squares across × squares down','1 = dark · 0 = light'],m:1},
      1:{f:['The 5 bits are worth 16, 8, 4, 2 and 1','**Letter number** = add the values of the bits that are on'],m:1},
      3:{f:['**Cut-off** = (high pulse + low pulse) ÷ 2'],m:1},
      4:{f:['Both pieces must be 60 km or less:','repeater spot ≤ 60 **and** 100 − spot ≤ 60'],m:1},
      5:{f:['Count the 1s in each byte, gold bit too','Even = OK · Odd = noise flipped a bit'],m:1},
      6:{f:['**Bits** = pixels across × pixels down × bits per pixel','2 colors = 1 bit per pixel · 256 colors = 8 bits','**Time** = bits ÷ 2,000 bits per second'],m:1}}},
    pup:{n:'Pup Predictor',lv:{'*':{f:['Each box of the Punnett square = 1 of 4 = 25%','**Chance** = boxes with the trait ÷ 4 × 100%','A recessive trait shows only with two small letters (bb)'],m:1},
      8:{f:['Seeds: two parents, so use the Punnett square','A runner: one parent, an exact copy (100% the same)'],m:1}}},
    ecoeng:{n:'Ecosystem Engineer',lv:{0:{f:['**Animals a resource can support** = supply ÷ what one animal needs','The smallest answer is the limit'],m:1},
      1:{f:['**Animals a resource can support** = supply ÷ what one animal needs','A fix adds to that resource’s supply. Only the smallest answer matters'],m:1},
      2:{f:['**Animals a resource can support** = supply ÷ what one animal needs','Work out the limit before the drought and again after it'],m:1}}},
    breeder:{n:'Breeder’s Choice',lv:{6:{f:['**Average** = add up the values ÷ how many there are','Offspring tend to land near their parents’ average'],m:1},
      7:{f:['**Average** = add up the scores ÷ how many there are','Puppies get genes, not training'],m:1}}},
    hazard:{n:'Hazard HQ',lv:{3:{f:['**Warning minutes** = sensor’s distance from town ÷ 700 km/h × 60'],m:1},
      5:{f:['**Time** = distance ÷ speed','S waves reach the city: 70 ÷ 3.5 = 20 seconds','P waves reach the sensor: sensor’s distance ÷ 6','**Warning** = S wave time − P wave time − 5 seconds to send the alert'],m:1}}},
    steward:{n:'Planet Steward',lv:{1:{f:['**New level** = starting level − what each fix cuts','Total cost ≤ $8,000'],m:1},
      2:{f:['**New level** = starting level − what each fix cuts','Total cost ≤ $8,000'],m:1},
      3:{f:['**Trash each year (kg)** = people × 1.8 kg × 365 days','Tons = kg ÷ 1,000','Next year’s people = people × 1.03'],m:1},
      4:{f:['Cuts multiply: 0.75 × 0.8 = 0.6 of the trash','**Trash per person** = 1.8 kg × the cuts multiplied','Total cost ≤ $5 million'],m:1},
      5:{f:['**Total use** = people × use per person'],m:1},
      7:{f:['**New total** = 100 thousand tons − all the cuts','Goal: 55 thousand tons or less · total cost ≤ $10 million'],m:1},
      8:{f:['**Warming in 2100** = 1.2 °C + (CO₂ added ÷ 1,000) × 0.45 °C','CO₂ added is in billions of tons'],m:1}}},
    prospect:{n:'Prospector',lv:{6:{f:['**Water lost each year** = pumped − refilled by rain','**Years until dry** = water stored ÷ water lost each year','It never runs dry when pumping ≤ refilling'],m:1},
      7:{f:['**Copper mined each year** = copper used − copper recycled','**Years** = copper in the mine ÷ copper mined each year'],m:1}}},
    atom:{n:'Atom Builder',lv:{'*':{f:['**Protons** = atomic number (it decides the element)','**Mass number** = protons + neutrons, so neutrons = mass number − protons','**Charge** = protons − electrons','Shells fill 2, then 8, then 8'],m:1}}},
    balance:{n:'Balance It',lv:{'*':{f:['**Atoms** = coefficient × subscript (2 H₂O has 2 × 2 = 4 H)','A number outside ( ) multiplies everything inside','Balanced = the same count of every atom on both sides'],m:1}}}
  };
  function entry(u){var g=u&&WORK[u.g];if(!g)return null;return g.lv[u.lv]||g.lv['*']||null;}
  var MIN_INK=160,MIN_STROKES=2;   /* "some work": at least 2 lines and about 160 px of writing */

  /* ---------------- teacher settings ---------------- */
  function twist(){try{var P=BR&&BR.prof();return (P&&P.cinfo&&P.cinfo.twist)||null;}catch(e){return null;}}
  function required(){var t=twist();return !!(t&&t.gn&&t.gn._work);}
  function noFormula(){var t=twist();return !!(t&&t.gn&&t.gn._nof);}
  function noCalc(){var t=twist();return !!(t&&t.gn&&t.gn._nocalc);}
  function unit(){try{return BR&&BR.unit();}catch(e){return null;}}

  /* ---------------- tiny DOM helper ---------------- */
  function el(tag,attrs){var e=document.createElement(tag),i;attrs=attrs||{};
    Object.keys(attrs).forEach(function(k){var v=attrs[k];if(v==null||v===false)return;
      if(k==='text')e.textContent=v;else if(k==='class')e.className=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v);});
    for(i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;e.appendChild(typeof c==='string'?document.createTextNode(c):c);}
    return e;}
  function rich(s){var out=document.createDocumentFragment();String(s).split(/(\*\*[^*]+\*\*)/).forEach(function(p){if(!p)return;
    if(/^\*\*.*\*\*$/.test(p))out.appendChild(el('b',{text:p.slice(2,-2)}));else out.appendChild(document.createTextNode(p));});return out;}
  var ICON={pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',fx:'<path d="M10 4c-2 0-3 1-3.4 3L5 20"/><path d="M4 10h6"/><path d="M14 11l6 7M20 11l-6 7"/>',
    era:'<path d="M8 20h12"/><path d="M3.5 14.5 13 5l6 6-8.5 8.5H7z"/><path d="M9 9l6 6"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    trash:'<path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13"/>',big:'<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',small:'<path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/>',
    calc:'<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5"/>',
    see:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',min:'<path d="M5 12h14"/>'};
  function icon(k){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('class','tw2-ic');s.innerHTML=ICON[k];return s;}

  /* ---------------- pages (memory only) ---------------- */
  var PAGES={};         /* unit id -> {strokes:[{c,w,pts:[[x,y],...]}]} */
  function page(id){if(!PAGES[id])PAGES[id]={strokes:[]};return PAGES[id];}
  function inkOf(p){var len=0,n=0;p.strokes.forEach(function(s){if(s.er)return;n++;for(var i=1;i<s.pts.length;i++)len+=Math.hypot(s.pts[i][0]-s.pts[i-1][0],s.pts[i][1]-s.pts[i-1][1]);if(s.pts.length===1)len+=4;});return {len:len,n:n};}
  function hasWork(id){var k=inkOf(page(id));return k.n>=MIN_STROKES&&k.len>=MIN_INK;}

  /* ---------------- UI ---------------- */
  var ui=null,cur=null,open=false,fopen=false,tool={c:'#1b2a4a',er:false},big=false,see=false,pos=null;
  var COLORS=[['#1b2a4a','Dark pen'],['#2563eb','Blue pen'],['#d6336c','Red pen']];
  function build(){
    if(ui)return ui;
    var tabs=el('div',{class:'tw2-tabs',role:'toolbar','aria-label':'Show work and formula'});
    var workTab=el('button',{type:'button',class:'tw2-tab tw2-worktab','aria-expanded':'false',onclick:function(){setOpen(!open);}},icon('pen'),el('span',{class:'tw2-tabtxt',text:'Show work'}),el('span',{class:'tw2-req',text:'Required'}));
    var fTab=el('button',{type:'button',class:'tw2-tab tw2-ftab','aria-expanded':'false',onclick:function(){setF(!fopen);}},icon('fx'),el('span',{class:'tw2-tabtxt',text:'Formula'}));
    var cTab=el('button',{type:'button',class:'tw2-tab tw2-ctab','aria-expanded':'false',onclick:function(){setC(!copen);}},icon('calc'),el('span',{class:'tw2-tabtxt',text:'Calculator'}));
    tabs.append(workTab,fTab,cTab);
    var calc=calcBuild();
    var fCard=el('div',{class:'tw2-fcard',role:'dialog','aria-label':'Formula',hidden:true});
    /* the pad */
    var canvas=el('canvas',{class:'tw2-cv','aria-label':'Show work pad. Write or draw with a finger, a stylus or the mouse.'});
    var note=el('p',{class:'tw2-note',role:'status'});
    var colorBtns=COLORS.map(function(c){return el('button',{type:'button',class:'tw2-tool tw2-color','aria-label':c[1],title:c[1],style:'--c:'+c[0],onclick:function(){tool.er=false;tool.c=c[0];toolsDraw();}});});
    var eraB=el('button',{type:'button',class:'tw2-tool','aria-label':'Eraser: touch a line to erase it',title:'Eraser',onclick:function(){tool.er=!tool.er;toolsDraw();}},icon('era'));
    var undoB=el('button',{type:'button',class:'tw2-tool','aria-label':'Undo the last line',title:'Undo',onclick:function(){if(!cur)return;var p=page(cur.u);if(p.strokes.length){p.strokes.pop();redraw();check();}}},icon('undo'));
    var clrB=el('button',{type:'button',class:'tw2-tool','aria-label':'Clear the page',title:'Clear the page',onclick:function(){if(!cur)return;var p=page(cur.u);if(!p.strokes.length)return;
      if(clrB.dataset.sure!=='1'){clrB.dataset.sure='1';clrB.classList.add('sure');clrB.title='Tap again to clear';setTimeout(function(){clrB.dataset.sure='';clrB.classList.remove('sure');clrB.title='Clear the page';},2200);return;}
      clrB.dataset.sure='';clrB.classList.remove('sure');p.strokes=[];redraw();check();}},icon('trash'));
    var seeB=el('button',{type:'button',class:'tw2-tool','aria-label':'See-through paper','aria-pressed':'false',title:'See-through paper',onclick:function(){see=!see;place();toolsDraw();}},icon('see'));
    var bigB=el('button',{type:'button',class:'tw2-tool','aria-label':'Bigger pad',title:'Bigger pad',onclick:function(){big=!big;pos=null;place();toolsDraw();setTimeout(fit,30);}},icon('big'));
    var hideB=el('button',{type:'button',class:'tw2-tool tw2-hide','aria-label':'Hide the pad (your work is kept)',title:'Hide (your work is kept)',onclick:function(){setOpen(false);}},icon('min'),el('span',{text:'Hide'}));
    var head=el('div',{class:'tw2-head'},el('b',{class:'tw2-title',text:'Show your work'}),el('span',{class:'tw2-sub',text:'Drag here to move'}));
    var tools=el('div',{class:'tw2-tools'},colorBtns[0],colorBtns[1],colorBtns[2],eraB,undoB,clrB,el('span',{class:'tw2-gap'}),seeB,bigB,hideB);
    var pad=el('div',{class:'tw2-pad',role:'dialog','aria-label':'Show your work',hidden:true},head,tools,el('div',{class:'tw2-paper'},canvas),note);
    document.body.append(tabs,fCard,pad,calc.box);
    ui={tabs:tabs,workTab:workTab,fTab:fTab,cTab:cTab,calc:calc,fCard:fCard,pad:pad,canvas:canvas,note:note,head:head,colorBtns:colorBtns,eraB:eraB,seeB:seeB,bigB:bigB,clrB:clrB};
    drawSetup();dragSetup();toolsDraw();
    return ui;
  }
  function toolsDraw(){
    ui.colorBtns.forEach(function(b,i){var on=!tool.er&&tool.c===COLORS[i][0];b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
    ui.eraB.classList.toggle('on',tool.er);ui.eraB.setAttribute('aria-pressed',String(tool.er));
    ui.seeB.classList.toggle('on',see);ui.seeB.setAttribute('aria-pressed',String(see));
    ui.bigB.replaceChildren(icon(big?'small':'big'));ui.bigB.title=big?'Smaller pad':'Bigger pad';ui.bigB.setAttribute('aria-label',ui.bigB.title);
    ui.canvas.classList.toggle('erasing',tool.er);
  }
  function phone(){return innerWidth<700;}
  function place(){
    var p=ui.pad;p.classList.toggle('big',big);p.classList.toggle('see',see);p.classList.toggle('phone',phone());
    if(phone()||!pos){p.style.left=p.style.top='';p.classList.toggle('docked',true);}
    else{p.classList.remove('docked');
      var r=p.getBoundingClientRect(),x=Math.max(4,Math.min(innerWidth-r.width-4,pos[0])),y=Math.max(4,Math.min(innerHeight-r.height-4,pos[1]));
      p.style.left=x+'px';p.style.top=y+'px';}
    placeF();
  }
  /* the two buttons sit in the game's own top bar, next to How to play, so they never cover the board */
  function mount(){
    var host=null,before=null,ng=document.getElementById('s-ng'),uc=document.getElementById('userChip'),t=ui.tabs;
    /* computers and Chromebooks: the dark top bar has room; phones: the game's own button row */
    if(!phone()&&uc&&!uc.hidden){host=uc;before=uc.firstElementChild===t?t.nextElementSibling:uc.firstElementChild;}
    else if(ng&&!ng.hidden){before=document.getElementById('ngHint');host=before&&before.parentNode;}
    else{var s=document.querySelector('#s-atom:not([hidden]),#s-balance:not([hidden]),#s-coaster:not([hidden])');host=s&&s.querySelector('.hud');}
    t.classList.toggle('hdr',host===uc);
    if(!host){if(t.parentNode!==document.body)document.body.appendChild(t);t.classList.add('float');return;}
    t.classList.remove('float');
    if(before){if(t.parentNode!==host||t.nextElementSibling!==before)host.insertBefore(t,before);}
    else if(t.parentNode!==host)host.appendChild(t);
  }
  /* the formula card opens under its button, or beside the open pad so both can be read at once */
  function placeF(){
    if(!ui)return;var f=ui.fCard;f.style.left=f.style.bottom=f.style.top='';
    if(phone())return;
    if(ui.pad.hidden){if(ui.tabs.classList.contains('float'))return;var b=ui.fTab.getBoundingClientRect(),cw=Math.min(380,innerWidth-20),right=b.right;
      if(copen&&!ui.calc.box.hidden)right=Math.min(right,ui.calc.box.getBoundingClientRect().left-10);
      f.style.top=Math.round(b.bottom+8)+'px';f.style.bottom='auto';f.style.left=Math.round(Math.max(10,Math.min(right-cw,innerWidth-cw-10)))+'px';return;}
    var r=ui.pad.getBoundingClientRect(),w=Math.min(380,innerWidth-20);
    if(innerWidth-r.right-10>=Math.min(w,300)){f.style.left=(r.right+10)+'px';f.style.top='auto';f.style.bottom=Math.max(10,innerHeight-r.bottom)+'px';}
    else{f.style.left=Math.max(10,r.left)+'px';f.style.bottom=(innerHeight-r.top+8)+'px';}
  }
  function setOpen(v){
    build();open=!!v;ui.pad.hidden=!open;ui.workTab.setAttribute('aria-expanded',String(open));ui.workTab.classList.toggle('on',open);
    if(open){if(phone()){if(fopen)setF(false);if(copen)setC(false);}place();setTimeout(fit,20);}else placeF();
    try{if(window.Snd)Snd.play('tap');}catch(e){}
  }
  function setF(v){
    build();fopen=!!v;ui.fCard.hidden=!fopen;ui.fTab.setAttribute('aria-expanded',String(fopen));ui.fTab.classList.toggle('on',fopen);
    if(fopen){if(phone()){if(open)setOpen(false);if(copen)setC(false);}fillF();placeF();}
    try{if(window.Snd)Snd.play('tap');}catch(e){}
  }
  function fillF(){
    var E=cur&&entry(cur);if(!E)return;
    ui.fCard.replaceChildren(el('div',{class:'tw2-fhead'},icon('fx'),el('b',{text:'Formula'}),el('button',{type:'button',class:'tw2-x','aria-label':'Close the formula',onclick:function(){setF(false);}},icon('x'))),
      el('ul',null,...E.f.map(function(t){
        /* a line can be a small table: [[header cells], [value cells]] */
        if(Array.isArray(t))return el('li',{class:'tw2-tli'},el('table',{class:'tw2-tab2'},...t.map(function(r,i){return el('tr',null,...r.map(function(c,j){return el(i===0||j===0?'th':'td',{text:c});}));})));
        return el('li',null,rich(t));})));
  }
  function say(t,bad){ui.note.textContent=t||'';ui.note.className='tw2-note'+(bad?' bad':'');}
  function check(){if(!ui||!cur)return;var need=cur.req&&cur.math;
    if(need&&!hasWork(cur.u)){if(ui.note.classList.contains('bad'))return;say('Your teacher wants to see your work. Write your math here before you check.',false);}
    else if(need)say('Work shown. You can check your answer now.',false);
    else say('');
    ui.workTab.classList.toggle('done',!!(need&&hasWork(cur.u)));}

  /* ---------------- drawing ---------------- */
  var ctx=null,live=null,dpr=1;
  function fit(){
    if(!ui||ui.pad.hidden)return;var c=ui.canvas,r=c.parentNode.getBoundingClientRect();
    dpr=Math.min(2,window.devicePixelRatio||1);var w=Math.max(10,Math.round(r.width)),h=Math.max(10,Math.round(r.height));
    if(c.width!==w*dpr||c.height!==h*dpr){c.width=w*dpr;c.height=h*dpr;c.style.width=w+'px';c.style.height=h+'px';}
    ctx=c.getContext('2d');redraw();
  }
  function strokeDraw(s){if(s.er||!s.pts.length)return;ctx.strokeStyle=s.c;ctx.fillStyle=s.c;ctx.lineWidth=s.w;ctx.lineCap='round';ctx.lineJoin='round';
    if(s.pts.length===1){ctx.beginPath();ctx.arc(s.pts[0][0],s.pts[0][1],s.w/2,0,7);ctx.fill();return;}
    ctx.beginPath();ctx.moveTo(s.pts[0][0],s.pts[0][1]);
    for(var i=1;i<s.pts.length-1;i++){var mx=(s.pts[i][0]+s.pts[i+1][0])/2,my=(s.pts[i][1]+s.pts[i+1][1])/2;ctx.quadraticCurveTo(s.pts[i][0],s.pts[i][1],mx,my);}
    var l=s.pts[s.pts.length-1];ctx.lineTo(l[0],l[1]);ctx.stroke();}
  function redraw(){if(!ctx||!cur)return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,ui.canvas.width,ui.canvas.height);page(cur.u).strokes.forEach(strokeDraw);}
  function ptOf(e){var r=ui.canvas.getBoundingClientRect();return [Math.round((e.clientX-r.left)*10)/10,Math.round((e.clientY-r.top)*10)/10];}
  function eraseAt(p){var pg=page(cur.u),hit=false;
    pg.strokes=pg.strokes.filter(function(s){for(var i=0;i<s.pts.length;i++)if(Math.hypot(s.pts[i][0]-p[0],s.pts[i][1]-p[1])<14+s.w/2){hit=true;return false;}return true;});
    if(hit){redraw();check();}}
  function drawSetup(){
    var c=ui.canvas;
    c.addEventListener('pointerdown',function(e){if(!cur||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();try{c.setPointerCapture(e.pointerId);}catch(x){}
      var p=ptOf(e);if(tool.er){live={er:1,id:e.pointerId};eraseAt(p);return;}
      live={id:e.pointerId,s:{c:tool.c,w:e.pointerType==='pen'?2.6:3.2,pts:[p]}};page(cur.u).strokes.push(live.s);redraw();});
    c.addEventListener('pointermove',function(e){if(!live||live.id!==e.pointerId)return;e.preventDefault();var p=ptOf(e);
      if(live.er){eraseAt(p);return;}var a=live.s.pts[live.s.pts.length-1];if(Math.hypot(p[0]-a[0],p[1]-a[1])<1.2)return;
      live.s.pts.push(p);ctx.setTransform(dpr,0,0,dpr,0,0);ctx.strokeStyle=live.s.c;ctx.lineWidth=live.s.w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();});
    function end(e){if(!live||live.id!==e.pointerId)return;var was=live;live=null;if(!was.er)redraw();check();if(cur&&cur.req&&cur.math&&hasWork(cur.u)&&ui.note.classList.contains('bad'))say('Work shown. Press check again when you are ready.',false);}
    c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
    /* the pad keeps the keyboard: game shortcuts don't fire while the pen is down */
    c.addEventListener('touchstart',function(e){e.preventDefault();},{passive:false});
    ['keydown','keyup'].forEach(function(k){ui.pad.addEventListener(k,function(e){if(e.key!=='Tab'&&e.key!=='Enter'&&e.key!==' ')e.stopPropagation();});});
  }
  function dragSetup(){
    var h=ui.head,d=null;
    h.addEventListener('pointerdown',function(e){if(phone())return;var r=ui.pad.getBoundingClientRect();d={id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top};try{h.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();});
    h.addEventListener('pointermove',function(e){if(!d||d.id!==e.pointerId)return;pos=[e.clientX-d.dx,e.clientY-d.dy];place();});
    function up(e){if(d&&d.id===e.pointerId)d=null;}
    h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
    addEventListener('resize',function(){if(!ui)return;place();fit();});
  }

  /* ---------------- calculator ----------------
     Keys a 7th grader needs for these games: + − × ÷, ( ), x², √, xʸ, and sin (degrees) in Siege Lab or % elsewhere.
     The display shows the whole expression and a live answer. Parsed here (no eval). Nothing is saved. */
  var copen=false,cpos=null;
  function setC(v){
    build();copen=!!v;ui.calc.box.hidden=!copen;ui.cTab.setAttribute('aria-expanded',String(copen));ui.cTab.classList.toggle('on',copen);
    if(copen){if(phone()){if(open)setOpen(false);if(fopen)setF(false);}placeC();setTimeout(function(){try{ui.calc.box.focus({preventScroll:true});}catch(e){}},20);}
    if(fopen)placeF();
    try{if(window.Snd)Snd.play('tap');}catch(e){}
  }
  function placeC(){
    var c=ui.calc.box;c.style.left=c.style.top=c.style.right=c.style.bottom='';
    if(phone())return;
    if(cpos){var r=c.getBoundingClientRect();c.style.left=Math.max(4,Math.min(innerWidth-r.width-4,cpos[0]))+'px';c.style.top=Math.max(4,Math.min(innerHeight-r.height-4,cpos[1]))+'px';return;}
    var b=ui.cTab.getBoundingClientRect(),top=ui.tabs.classList.contains('float')?null:b.bottom+8,right=10;
    /* the game's directions and controls panel stays in view: the calculator opens just left of it, over the board */
    var side=document.querySelector('.screen:not([hidden]) .tt-lane:not([hidden]),.screen:not([hidden]) .ngside,.screen:not([hidden]) .oside,.screen:not([hidden]) .caside');
    if(side){var q=side.getBoundingClientRect();if(q.width>40&&q.height>40&&q.left>innerWidth*.5&&q.left-300>10){right=innerWidth-q.left+10;top=Math.max(top||0,q.top);}}
    if(top!=null&&top<innerHeight-200){c.style.top=Math.round(top)+'px';}else{c.style.bottom='10px';}
    c.style.right=Math.round(right)+'px';
  }
  /* evaluate an expression made of the calculator's own symbols */
  function calcEval(src){
    var t=[],i=0,m;
    while(i<src.length){var ch=src[i];
      if(/[0-9.]/.test(ch)){m=/^[0-9]*\.?[0-9]*/.exec(src.slice(i))[0];if(m==='.')throw 0;t.push({n:parseFloat(m)});i+=m.length;continue;}
      if(src.slice(i,i+4)==='sin('){t.push({f:'sin'});t.push('(');i+=4;continue;}
      if(ch==='√'){t.push({f:'sqrt'});if(src[i+1]==='('){t.push('(');i++;}i++;continue;}
      if('+−×÷^()²%'.indexOf(ch)>=0){t.push(ch);i++;continue;}
      throw 0;}
    /* close what is still open */
    var open_=0;t.forEach(function(x){if(x==='(')open_++;else if(x===')')open_--;});if(open_<0)throw 0;while(open_-->0)t.push(')');
    var p=0;
    function peek(){return t[p];}
    function starts(x){return x&&(x.n!=null||x.f||x==='(');}
    function expr(){var v=term();while(peek()==='+'||peek()==='−'){var o=t[p++],w=term();v=o==='+'?v+w:v-w;}return v;}
    function term(){var v=pow();for(;;){var o=peek();
        if(o==='×'||o==='÷'){p++;var w=pow();v=o==='×'?v*w:v/w;}
        else if(starts(o)){v=v*pow();}   /* 2(3+4) and 2√9 mean multiply */
        else return v;}}
    function pow(){var v=unary();if(peek()==='^'){p++;var e=powR();v=Math.pow(v,e);}return v;}
    function powR(){if(peek()==='−'){p++;return -powR();}var v=post();if(peek()==='^'){p++;v=Math.pow(v,powR());}return v;}
    function unary(){if(peek()==='−'){p++;return -unary();}if(peek()==='+'){p++;return unary();}return post();}
    function post(){var v=prim();for(;;){if(peek()==='²'){p++;v=v*v;}else if(peek()==='%'){p++;v=v/100;}else return v;}}
    function prim(){var x=t[p++];if(x==null)throw 0;
      if(x.n!=null)return x.n;
      if(x==='('){var v=expr();if(t[p++]!==')')throw 0;return v;}
      if(x.f){var a=post();if(x.f==='sqrt'){if(a<0)throw 'neg';return Math.sqrt(a);}return Math.sin(a*Math.PI/180);}
      throw 0;}
    var v=expr();if(p!==t.length)throw 0;if(!isFinite(v))throw 'inf';return v;
  }
  function calcFmt(v){
    if(Math.abs(v)>=1e12||(Math.abs(v)<1e-6&&v!==0))return v.toExponential(4).replace('e+','×10^').replace('e-','×10^-');
    var r=Math.round(v*1e6)/1e6,parts=String(Math.abs(r)).split('.');
    parts[0]=parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return (r<0?'−':'')+parts.join('.');
  }
  function calcBuild(){
    var S={e:'',done:false};
    var exprEl=el('div',{class:'tw2-cexpr','aria-live':'polite'}),ansEl=el('div',{class:'tw2-cans','aria-live':'polite'});
    function show(){exprEl.textContent=S.e||'0';ansEl.classList.remove('bad');
      if(!S.e){ansEl.textContent='';return;}
      try{var v=calcEval(S.e);ansEl.textContent=(S.done?'':'= ')+calcFmt(v);}catch(x){ansEl.textContent=x==='neg'?'No square root of a negative':x==='inf'?'Can’t divide by 0':'';}}
    function last(){return S.e.slice(-1);}
    function put(k){
      var ops='+−×÷^',L=last();
      if(S.done){S.done=false;if(/[0-9.√(]/.test(k)||k==='sin(')S.e='';}
      if(ops.indexOf(k)>=0){
        if(S.e===''||L==='('){if(k!=='−')return;}                 /* only a minus sign can start a number */
        else if(ops.indexOf(L)>=0){if(!(k==='−'&&'×÷^'.indexOf(L)>=0))S.e=S.e.slice(0,-1);}   /* 3×−2 is fine; ×+ swaps the sign */
      }
      if(k==='.'){var seg=/[0-9.]*$/.exec(S.e)[0];if(seg.indexOf('.')>=0)return;if(!seg)k='0.';}
      if((k==='²'||k==='%')&&(S.e===''||/[+−×÷^(]$/.test(S.e)))return;
      S.e+=k;show();}
    function eq(){if(!S.e)return;try{var v=calcEval(S.e);S.e=String(Math.round(v*1e10)/1e10).replace('-','−');S.done=true;show();}
      catch(x){ansEl.textContent=x==='neg'?'No square root of a negative':x==='inf'?'Can’t divide by 0':'Check the brackets and signs';ansEl.classList.add('bad');}}
    function back(){if(S.done){S.e='';S.done=false;}else if(/sin\($/.test(S.e))S.e=S.e.slice(0,-4);else if(/√\($/.test(S.e))S.e=S.e.slice(0,-2);else S.e=S.e.slice(0,-1);show();}
    function clr(){S.e='';S.done=false;show();}
    var KEYS=[[['x²','²','Square'],['√','√(','Square root'],['xʸ','^','Power'],['(','('],[')',')']],
      [['7','7'],['8','8'],['9','9'],['÷','÷','Divide'],['⌫','back','Delete']],
      [['4','4'],['5','5'],['6','6'],['×','×','Times'],['C','clear','Clear']],
      [['1','1'],['2','2'],['3','3'],['−','−','Minus'],['x','extra']],
      [['0','0'],['.','.','Point'],['=','=','Equals'],['+','+','Plus']]];
    var extraB=null;
    var grid=el('div',{class:'tw2-ckeys'});
    KEYS.forEach(function(row){row.forEach(function(k){
      var b=el('button',{type:'button',class:'tw2-key'+(/^[0-9.]$/.test(k[1])?' num':'')+(k[1]==='='?' eq':'')+(k[1]==='clear'||k[1]==='back'?' fn':''),'aria-label':k[2]||k[0],text:k[0]});
      if(k[1]==='extra'){extraB=b;}
      b.addEventListener('click',function(){var v=b.dataset.k||k[1];
        if(v==='='||v==='eq')eq();else if(v==='back')back();else if(v==='clear')clr();else put(v);
        try{if(window.Snd)Snd.play('tap');}catch(e){}});
      grid.appendChild(b);});});
    var head=el('div',{class:'tw2-chead'},icon('calc'),el('b',{text:'Calculator'}),el('span',{class:'tw2-sub',text:'Drag to move'}),
      el('button',{type:'button',class:'tw2-x','aria-label':'Close the calculator',onclick:function(){setC(false);}},icon('x')));
    var box=el('div',{class:'tw2-calc',role:'dialog','aria-label':'Calculator',tabindex:'-1',hidden:true},head,el('div',{class:'tw2-cdisp'},exprEl,ansEl),grid);
    /* typing works while the calculator has focus; game shortcuts stay quiet */
    box.addEventListener('keydown',function(e){var k=e.key,map={'*':'×','x':'×','/':'÷','-':'−','+':'+','^':'^','(':'(',')':')','.':'.','%':'%'};
      if(e.target.closest&&e.target.closest('.tw2-x'))return;
      if(/^[0-9]$/.test(k)){put(k);}else if(map[k]){put(map[k]);}else if(k==='Enter'||k==='='){eq();}else if(k==='Backspace'){back();}else if(k==='Escape'){if(S.e)clr();else setC(false);}
      else if(k==='Tab')return;else{e.stopPropagation();return;}
      e.preventDefault();e.stopPropagation();});
    box.addEventListener('keyup',function(e){if(e.key!=='Tab')e.stopPropagation();});
    /* drag by the title bar */
    var d=null;
    head.addEventListener('pointerdown',function(e){if(phone()||e.target.closest('.tw2-x'))return;var r=box.getBoundingClientRect();d={id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top};try{head.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();});
    head.addEventListener('pointermove',function(e){if(!d||d.id!==e.pointerId)return;cpos=[e.clientX-d.dx,e.clientY-d.dy];placeC();if(fopen)placeF();});
    function up(e){if(d&&d.id===e.pointerId)d=null;}
    head.addEventListener('pointerup',up);head.addEventListener('pointercancel',up);
    addEventListener('resize',function(){if(copen)placeC();});
    show();
    return {box:box,extras:function(g){var sin=g==='siege';extraB.textContent=sin?'sin':'%';extraB.dataset.k=sin?'sin(':'%';extraB.setAttribute('aria-label',sin?'Sine of an angle in degrees':'Percent');},_put:put,_eq:eq,_state:S};
  }

  /* ---------------- which game is on screen ---------------- */
  function sync(){
    var u=unit(),E=u&&WORK[u.g]?entry(u):null,inGame=!!(u&&WORK[u.g]),brief=!!document.querySelector('.ngbrief,.ttt,.tw-ov');
    if(!inGame){if(ui){ui.tabs.hidden=true;if(open){ui.pad.hidden=true;}ui.fCard.hidden=true;ui.calc.box.hidden=true;}cur=null;return;}
    build();mount();
    /* Pre-Tests and Post-Tests give no hints, so they show no formula either */
    var next={u:u.u,g:u.g,lv:u.lv,math:!!(E&&E.m),req:required(),f:!!(E&&E.f&&E.f.length)&&!noFormula()&&!u.test};
    var changed=!cur||cur.u!==next.u,fchanged=!cur||cur.g!==next.g||cur.lv!==next.lv;cur=next;
    ui.tabs.hidden=brief;ui.pad.hidden=!open||brief;ui.fTab.hidden=!cur.f;
    if(!cur.f&&fopen){fopen=false;ui.fTab.setAttribute('aria-expanded','false');ui.fTab.classList.remove('on');}
    ui.fCard.hidden=!fopen||brief||!cur.f;
    var cOn=!noCalc();ui.cTab.hidden=!cOn;if(!cOn&&copen)setC(false);
    ui.calc.box.hidden=!copen||brief||!cOn;
    if(fchanged)ui.calc.extras(cur.g);
    ui.workTab.classList.toggle('need',cur.req&&cur.math);
    ui.workTab.title=cur.req&&cur.math?'Your teacher wants you to show your work on this level':'Write out your math';
    if(changed){say('');if(open)fit();else redraw();}
    if(fchanged&&fopen)fillF();
    if(fopen)placeF();
    check();
  }

  /* ---------------- required work: hold the check until the page has some work ---------------- */
  var CHECKS={'s-coaster':'#caLaunch','s-atom':'#atCheck','s-balance':'#bcCheck'};
  function isCheck(b){
    if(!b||b.disabled)return false;
    var s=b.closest('.screen');if(!s)return false;
    if(s.id==='s-ng')return b.classList.contains('good')&&b.classList.contains('btn')&&!b.closest('#ngResult,#ngHintBox,.ngbrief')&&!/^(Next|Finish)\b/.test(b.textContent.trim());
    return !!(CHECKS[s.id]&&b.matches(CHECKS[s.id]));
  }
  function gate(e){
    var b=e.target&&e.target.closest&&e.target.closest('button');if(!b||!isCheck(b))return;
    var u=unit();if(!u||!WORK[u.g])return;var E=entry(u);
    /* the check goes ahead: fold the pad away (the work is kept) so the student can watch what happens */
    if(!E||!E.m||!required()||hasWork(u.u)){if(open&&!phone())setTimeout(function(){if(open)setOpen(false);},0);return;}
    e.stopImmediatePropagation();e.preventDefault();
    sync();if(!open)setOpen(true);
    say('Show your work first: write your math on this pad, then press '+(b.textContent.trim().replace(/…$/,'')||'check')+' again.',true);
    ui.pad.classList.remove('shake');void ui.pad.offsetWidth;ui.pad.classList.add('shake');
  }
  function start(){
    document.addEventListener('click',gate,true);
    setInterval(sync,400);
    var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(sync,60);}).observe(document.body,{attributes:true,attributeFilter:['class']});
  }
  window.TTWork={_eval:function(x){return calcEval(x);},_fmt:function(v){return calcFmt(v);},init:function(b){BR=b;},games:function(){return Object.keys(WORK).map(function(k){return WORK[k].n;});},_work:WORK,_pages:PAGES};
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
