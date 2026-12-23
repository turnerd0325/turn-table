/* ===================== STEP-BY-STEP DIRECTIONS =====================
   The first two times a student plays a game, a walkthrough runs before the level: one short step at a
   time, with the part of the screen it talks about lit up. After that the "How to play" button replays it.
   A step is [where, text]. where: null (middle of screen), 'board', 'side', 'btn:Button words',
   'text:words on screen', or a CSS selector. A missing target just shows the step in the middle. */
var TT_TOUR={
 speed:[[null,'**Goal:** find elements on the periodic table as fast as you can.'],['.hud .prompt','Read the **element name** shown here. It changes after every correct click.'],['#spTable','**Click that element’s square** on the table. A wrong click counts as a miss, so keep looking.'],[null,'The clock starts after the countdown. A lower average time is a better score.']],
 trivia:[[null,'**Goal:** figure out the mystery element from its clues.'],['#trHints','**Read the first clue** here.'],['#trTable','Think you know it? **Click the element** on the table, or type its name.'],['.guessrow','Then press **Guess**.'],['.side','Stuck? Press **Reveal next hint**. Each extra hint means fewer points.']],
 explore:[[null,'**Goal:** explore. There is no score and no timer.'],['#exTable','**Click any square** on the table.'],['#exInfo','Read that element’s facts here. Click another square any time.']],
 lab:[[null,'**Goal:** build the compound you are asked for out of atoms.'],['.lbmission','**Read this first:** the name of the compound to build.'],['#lbTable','**Click an element** to drop one atom into the lab. Click once for each atom you need.'],['#lbChamber','**Drag one atom onto another** to bond them. Drag an atom off the bench to remove it.'],['#lbCombine','When your molecule is ready, press **Combine!**']],
 atom:[[null,'**Goal:** build the atom you are asked for.'],['#atMission','**Read this first:** which atom or ion to build.'],['#atBins','These bins hold **protons, neutrons and electrons**. Drag one into the atom, or tap a bin.'],['#atStage','**Protons and neutrons** go in the middle. **Electrons** go on the rings.'],['.atside','Watch your **mass number** and **charge** change as you build.'],['#atCheck','When it matches, press **Check my atom**.']],
 balance:[[null,'**Goal:** make both sides have the same number of each kind of atom.'],['#bcEq','Use **+** and **−** to change the big number in front of each molecule.'],['#bcStage','Left pan is what you start with. Right pan is what you make. The scale must be **level**.'],['#bcTally','This shows which atoms do **not match** yet.'],['#bcCheck','When every atom matches, press **Check it!**']],
 diner:[[null,'**Goal:** cook the dishes each customer orders before time runs out.'],['.ticket','**Read the order:** which molecules to make and how many.'],['#dnIngr','**Click an ingredient** to smash it into single atoms.'],['#dnTray','**Click atoms** in these bowls to put them on the plate.'],['#dnPlate','Build one molecule from the order here. When it matches, it is **served**.'],[null,'The clock starts after the countdown. Faster orders earn bigger tips.']],
 sep:[[null,'**Goal:** split the mixture so each pure substance ends up in its own bin.'],['#sxGoal','**Read this first:** what is mixed and what you must get out.'],['#sxTools','These are your **machines**. Read what each one does.'],['#sxFactory','**Drag a machine onto a spot** on the belt. Machines work from left to right.'],['#sxRun','Press **Run the belt!** and watch. Fix it if something is still mixed.'],[null,'Cheaper factories earn more stars.']],
 laser:[[null,'**Goal:** bounce the laser so it lights every crystal.'],['#lzTools','**Pick a piece** from this toolbox, such as a mirror.'],['.tt-stage, #s-laser .lzgrid, #lzBoard','**Click a square** in the path of the red beam to place it. You can also drag it there.'],[null,'**Click a mirror you placed** to flip which way it leans. Drag it off the maze to take it back.'],[null,'The level is won when **every crystal is lit** and no alarm is hit. Fewer pieces earn more stars.']],
 blackout:[[null,'**Goal:** build circuits so the city gets power.'],['#boTools','**Pick the Wire tool** (or another part) here.'],['#boBoard','**Drag along the dotted lines** to lay wire. Make a full loop from the battery, through the lamp, and back.'],['#boTestList','This list shows **what has to work**.'],['#boTest','Press **Test the city!** to check your circuit.']],
 evidence:[[null,'**Goal:** find out what the mystery sample is.'],['#evSide .evclip','This **field guide** shows how each possible substance acts in each test.'],['text:Magnifier','**Drag a test tool** onto the beaker and watch what happens.'],['#evSide .evnote','Your **results** are written here.'],['btn:This one!','Find the row that matches your results, then press **This one!**'],[null,'Choose tests carefully. A wrong guess costs 2 tests.']],
 coaster:[[null,'**Goal:** build a coaster so the cart reaches the end.'],['#caBoard','**Drag a round blue handle up or down** to change a hill’s height. Start with the big start hill.'],['#caBoard','The **dashed energy line** must stay **above the track**. The cart cannot climb higher than that line.'],['#caGoalList','Every goal here must turn **green**.'],['#caToolBox','Drag these **track pieces** into the dashed slots on the track.'],['#caLaunch','Press **Launch!** to test your ride. A lower start hill earns more stars.']],
 cell:[[null,'**Goal:** build a cell that can do its job.'],['text:Job order','**Read the job order.** Each line is a clue about a part the cell needs.'],['text:PARTS SHELF','**Drag a part** from the shelf into the cell. Each part costs coins.'],['board','Parts go here. **Tap a part** in the cell to take it out again.'],['btn:Run a day','Press **Run a day**. If something fails, read why, fix it and run again.']],
 ripple:[[null,'**Goal:** predict how one change spreads through a food web.'],['board','Arrows point from the **food** to the **eater**.'],['side','**Drag the change card** from here onto the living thing it names.'],['board','**Predict:** drag each arrow to **up**, **flat** or **down** for every group.'],['side','Then run the season and compare what happens with your prediction.']],
 pup:[[null,'**Goal:** predict what the puppies will look like.'],['.ppsq','This is a **Punnett square**. One parent’s letters are on top, the other’s are on the side.'],['.ppsq','**Drag letters into every box:** one from that row and one from that column.'],['btn:Check my square','Press **Check my square**.'],['side','Next, **predict the chance**, then breed the puppies and compare.']],
 drift:[[null,'**Goal:** find out which animals survive and why the group changes.'],['board','Look at the habitat. Which animals are **easy to see**?'],['side','**Answer both predictions** here first.'],['btn:Start the hunt','Press **Start the hunt**. Then **tap every animal you can spot** before time runs out.'],[null,'Survivors have babies that look like them. After the hunts, choose **why** the group changed.']],
 moon:[[null,'**Goal:** put the Moon where it makes the shape you are asked for.'],['side','**Read the task** here.'],['board','**Drag the Moon** around Earth. The view from Earth changes as you move it.'],['btn:Lock it in','When the view matches the task, press **Lock it in**.'],[null,'Some rounds are cloudy: place the Moon first, then look.']],
 strata:[[null,'**Goal:** work out the order that this cliff formed.'],['board','**Study the cliff.** Each letter marks a layer or feature.'],['text:EVENT CARDS','**Drag each event card** into the timeline. **Oldest goes at the bottom**, youngest at the top.'],['btn:Build the cliff','Press **Build the cliff** to watch your order. If it breaks a rule, read why and fix it.']],
 pangaea:[[null,'**Goal:** fit the continents back together using evidence.'],['text:CONTINENTS TRAY','**Drag a continent** from the tray onto a spot on the map.'],['board','**Tap a placed continent to turn it.** The letters on both sides of a border must match.'],['btn:Check my map','Green rings mean a match. When all borders match, press **Check my map**.']],
 weather:[[null,'**Goal:** forecast tomorrow’s weather.'],['board','**Read the map:** look at the temperatures and wind arrows.'],['side','**Drag each card** (fronts and air masses) onto a glowing spot on the map.'],['btn:Lock in the map','Press **Lock in the map**.'],['board','Then drag a weather picture onto every city, and watch tomorrow happen.']],
 courier:[[null,'**Goal:** stop the pod inside the dock with speed 0.'],['.scplan','This is your **flight plan**. Each box is one second.'],['side','**Pick a thruster** (coast, push forward, push backward), then **tap a second** in the plan.'],['.scplan','With no push, the pod **keeps moving at the same speed**. Each box shows the speed.'],['btn:Launch','Press **Launch!** and see where the pod stops.']],
 frozen:[[null,'**Goal:** build a cooler that keeps the ice cream frozen long enough.'],['side','**Drag a material** from here into every empty spot on the cooler.'],['board','**Drag the gold marker** on the hours bar to when you predict it melts.'],['btn:Test it','Press **Test it** and watch the heat move in.']],
 fields:[[null,'**Goal:** use charges or magnets to steer the ball into the hole.'],['board','**Tap a dashed spot** to change what is there. Keep tapping to switch choices.'],['side','Remember: **opposites pull**, matching ones push away. **Predict** which way the ball will bend.'],['btn:Launch','Press **Launch!**']],
 waves:[[null,'**Goal:** shape a wave that matches the target.'],['side','**Read the task** here.'],['board','**Drag the gold knobs** to make the wave taller, shorter, longer or closer together.'],['board','Line your wave up with the **dashed white wave**.'],['btn:Send the wave','Press **Send the wave** to check it.']],
 casefile:[[null,'**Goal:** solve the science case using evidence.'],['.cfscenewrap','**Tap every numbered pin** to read its clue. Some clues do not matter.'],['side','**1. Claim:** pick what you think happened.'],['side','**2. Evidence:** check only the clues that prove your claim.'],['side','**3. Reasoning:** pick the science that connects them, then submit.']],
 water:[[null,'**Goal:** move a drop of water from the start to the goal.'],['side','Read **START** and **GOAL**. Then **tap a card** to add the first move.'],['.wjstripbox','Your trip builds here. Keep adding cards **in order**.'],['.wjstripbox','Under each card, **tag what powers it:** Sun, gravity or cooling.'],['btn:Run the trip','Press **Run the trip**. If a move cannot happen, you will see why.']],
 rocks:[[null,'**Goal:** turn your starting rock into the rock you are asked for.'],['side','Read **START** and **MAKE**. Then **tap a card** to add the first change.'],['.wjstripbox','Your route builds here. Keep adding cards **in order**.'],['.wjstripbox','Under each card, tag its energy: **Sun** (surface) or **Earth’s heat** (inside).'],['btn:Run the rock cycle','Press **Run the rock cycle**.']],
 sunfac:[[null,'**Goal:** run a sealed jar so the living things get what they need.'],['text:GOAL','**Read the goal** first.'],['side','**Set the controls** (plants, snails, lamp). Gray ones cannot change.'],['text:PREDICT','**Predict:** tap the graph shape you expect.'],['btn:Run the day','Press **Run the day** and watch the jar and graph.']],
 siege:[[null,'**Goal:** launch so you land in the target zone.'],['text:GOAL','**Read the goal** first.'],['side','**Set up your shot:** weight, pull-back and angle.'],['board','**Drag the blue flag** to where you predict it will land.'],['btn:Fire!','Press **Fire!** You get 3 shots.']],
 gravity:[[null,'**Goal:** use gravity to send the probe through the gold ring.'],['board','**Tap a glowing numbered spot** to put a planet there.'],['side','**Predict** what the probe will do.'],['btn:Launch probe','Press **Launch probe** and watch its path bend.']],
 ppen:[[null,'**Goal:** make the particles end up the way the goal says.'],['text:GOAL','**Read the goal** first.'],['side','**Set the controls**, such as heat power and minutes.'],['side','**Make every prediction** before you run it.'],['btn:Run','Press **Run** and watch the particles and graph.']],
 codeblue:[[null,'**Goal:** find which body system starts the patient’s problem.'],['text:arrives with','**Read the patient card.**'],['side','**Predict:** tap the system you think starts it.'],['side','**Run a few tests.** Using fewer tests is better.'],['.cbchbox','**Build the cause chain:** tap the cards in the order things happen.'],['btn:Check the chain','Press **Check the chain**.']],
 ecoeng:[[null,'**Goal:** figure out what limits how big a population can grow.'],['side','**Read the habitat data:** how much there is, and how much one animal needs.'],['side','**Predict** which resource runs out first and where the number levels off.'],['btn:Run 12 years','Press the **Run** button and compare.']],
 breeder:[[null,'**Goal:** find out how genes and surroundings change how things grow.'],['board','Look at what is **the same** and what is **different**.'],['side','**Predict** the result, then pick **why**.'],['btn:Grow 8 weeks','Press **Grow 8 weeks** and read the grow log.']],
 steward:[[null,'**Goal:** find a problem in the river and fix it.'],['board','Water flows from left to right. **Tap the dashed spots** to place your sensors.'],['side','**Predict** which source is causing it.'],['btn:Read the sensors','Press **Read the sensors**. A reading shows everything **upstream** of it.']],
 hazard:[[null,'**Goal:** use past records to keep people safe.'],['side','**Read the record** first.'],['side','**Predict** what will happen next.'],['board','**Tap a zone** to choose your spot.'],['side','Then press the **Run** button and see how your choice did.']],
 bones:[[null,'**Goal:** compare body parts to see how living things are related.'],['side','**Make your prediction** first.'],['board','**Tap the bone asked for** in every picture.'],['btn:Check the bones','Press **Check the bones**.']],
 prospect:[[null,'**Goal:** use geology to find what is hidden underground.'],['board','**Read the map** and its labels.'],['side','**Predict** where it should be.'],['board','**Tap numbered spots** to place your drills.'],['btn:Drill!','Press **Drill!** to see what is really there.']],
 matlab:[[null,'**Goal:** trace how a natural resource becomes a product.'],['side','**Make your prediction** first.'],['board','**Tap a step card, then tap its spot.** Put the steps in order from left to right.'],['btn:Check the order','Press **Check the order**.']],
 signal:[[null,'**Goal:** send and rebuild a message made of 1s and 0s.'],['side','**Make your prediction** first.'],['board','Read the bits **left to right, row by row**.'],['board','**Tap a square** to make it dark for 1. Tap again to make it light for 0.'],['btn:Check the picture','Press the **Check** button.']],
 crash:[[null,'**Goal:** predict the forces in a crash.'],['board','Look at the **mass** of each vehicle.'],['side','**Answer every prediction** here.'],['btn:Crash','Press **Crash** and compare with what you predicted.']]
};
var TTT=null,TT_TOUR_SEEN={};
function ttTourKey(g){return 'tt_tour_'+(typeof me!=='undefined'&&me?me:'')+'_'+g;}
function ttTourCount(g){try{return +localStorage.getItem(ttTourKey(g))||0;}catch(e){return 0;}}
/* true when this visit should start with the walkthrough: the first two visits to each game */
function ttTourDue(g){
  if(!TT_TOUR[g]||TT_TOUR_SEEN[ttTourKey(g)])return false;
  try{if(localStorage.getItem('tt_tour_off'))return false;}catch(e){}
  if((typeof TST!=='undefined'&&TST)||(typeof NGT!=='undefined'&&NGT))return false;
  return ttTourCount(g)<2;
}
function ttTourRoot(){return [...document.querySelectorAll('.screen')].find(e=>!e.hidden);}
function ttTourFind(at){
  if(!at)return null;const root=ttTourRoot();if(!root)return null;
  const ok=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>8&&r.height>8;};
  if(at==='board')return [root.querySelector('#ngMain .stg-board'),root.querySelector('#ngMain')].find(ok)||null;
  if(at==='side')return [root.querySelector('#ngMain .stg-dock'),root.querySelector('#ngSide'),root.querySelector('#ngMain [class$="right"]')].find(ok)||null;
  if(at.startsWith('btn:'))return [...root.querySelectorAll('button')].find(b=>ok(b)&&b.textContent.replace(/[▶✓]/g,'').trim().startsWith(at.slice(4)))||null;
  if(at.startsWith('text:')){const w=at.slice(5).toLowerCase();
    const hit=[...root.querySelectorAll('*')].filter(e=>!e.closest('.coach')&&ok(e)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.toLowerCase().includes(w)))[0];
    if(!hit)return null;const r=hit.getBoundingClientRect();return r.height<60&&hit.parentElement!==root?hit.parentElement:hit;}
  try{return [...root.querySelectorAll(at)].find(ok)||null;}catch(e){return null;}
}
function ttTourClose(done){
  const t=TTT;if(!t)return;TTT=null;t.ov.remove();clearInterval(t.watch);
  removeEventListener('keydown',t.keys,true);removeEventListener('resize',t.place);removeEventListener('scroll',t.place,true);
  t.res(done);
}
/* run the walkthrough. Resolves true when the student finishes, false if they left the screen. */
function ttTour(g,o){
  o=o||{};ttTourClose(false);
  const steps=(TT_TOUR[g]||[]).filter(s=>!(s[0]&&s[0][0]==='#'&&document.querySelector(s[0]+'[hidden]')));if(!steps.length)return Promise.resolve(true);
  if(o.extra)steps.splice(1,0,[null,'**New in this level:** '+o.extra]);
  const n=ttTourCount(g),replay=!!o.replay,screen=ttTourRoot();
  if(!replay){TT_TOUR_SEEN[ttTourKey(g)]=1;try{localStorage.setItem(ttTourKey(g),n+1);}catch(e){}}
  try{Guide.clear();}catch(e){}
  return new Promise(res=>{
    const hole=h('div',{class:'ttt-hole'}),card=h('div',{class:'ttt-card',role:'dialog','aria-modal':'true','aria-label':'How to play'});
    const ov=h('div',{class:'ttt'},hole,card);let i=0,el=null;
    const place=()=>{
      const W=innerWidth,H=innerHeight;el=ttTourFind(steps[i][0]);
      if(el){const r=el.getBoundingClientRect();if(r.top<0||r.bottom>H)el.scrollIntoView({block:r.height>H?'start':'nearest'});}
      const q=el&&el.getBoundingClientRect(),cw=card.offsetWidth,ch=card.offsetHeight;
      let x=(W-cw)/2,y=(H-ch)/2;
      if(q){
        const p=6,l=Math.max(2,q.left-p),t=Math.max(2,q.top-p);
        Object.assign(hole.style,{left:l+'px',top:t+'px',width:Math.min(W-2,q.right+p)-l+'px',height:Math.min(H-2,q.bottom+p)-t+'px',opacity:1});
        const cx=Math.min(W-cw-10,Math.max(10,q.left+q.width/2-cw/2)),cy=Math.min(H-ch-10,Math.max(10,q.top+q.height/2-ch/2));
        if(H-q.bottom>ch+24){x=cx;y=q.bottom+16;}
        else if(q.top>ch+24){x=cx;y=q.top-ch-16;}
        else if(q.left>cw+24){x=q.left-cw-16;y=cy;}
        else if(W-q.right>cw+24){x=q.right+16;y=cy;}
        else{x=cx;y=H-ch-10;}
      }else Object.assign(hole.style,{left:W/2+'px',top:H/2+'px',width:'0px',height:'0px',opacity:1});
      card.style.left=Math.max(10,x)+'px';card.style.top=Math.max(10,y)+'px';
    };
    const draw=()=>{
      const last=i===steps.length-1;
      const next=h('button',{type:'button',class:'btn good big',onclick:()=>{if(last)ttTourClose(true);else{i++;draw();}}},last?(replay?'Back to the game':'Start playing ▶'):'Next ▶');
      card.replaceChildren(
        h('div',{class:'ttt-n'},'How to play · Step '+(i+1)+' of '+steps.length),
        h('p',{'aria-live':'polite'},...ngRich(steps[i][1])),
        h('div',{class:'ttt-btns'},
          i?h('button',{type:'button',class:'btn ghost',onclick:()=>{i--;draw();}},'◀ Back'):null,next,
          (replay||n>0)?h('button',{type:'button',class:'ttt-skip',onclick:()=>ttTourClose(true)},replay?'Close':'Skip'):null));
      place();next.focus({preventScroll:true});
    };
    /* game keyboard shortcuts stay off while the directions are up */
    const keys=e=>{if(e.key==='Tab')return;e.stopPropagation();if((e.key==='Enter'||e.key===' ')&&card.contains(e.target))return;e.preventDefault();};
    TTT={ov,res,keys,place,watch:setInterval(()=>{if(ttTourRoot()!==screen)ttTourClose(false);else if(el!==ttTourFind(steps[i][0]))place();},250)};
    addEventListener('keydown',keys,true);addEventListener('resize',place);addEventListener('scroll',place,true);
    document.body.append(ov);draw();setTimeout(place,400);
  });
}
/* the older games: start the walkthrough when their screen opens, and keep a "How to play" button there */
function ttTourScreen(id){
  const g=id.slice(2);if(id==='s-ng'||!TT_TOUR[g])return;
  const hud=document.querySelector('#'+id+' .hud');
  if(hud&&!hud.querySelector('.ttt-again'))hud.append(h('button',{type:'button',class:'btn ghost sm ttt-again',onclick:()=>ttTour(g,{replay:true})},'How to play'));
  const b=hud&&hud.querySelector('.ttt-again');if(b)b.hidden=!!(typeof TST!=='undefined'&&TST);
  /* timed games wait for the walkthrough themselves, before their countdown */
  if(g!=='speed'&&g!=='diner')setTimeout(()=>{const s=ttTourRoot();if(s&&s.id===id&&!TTT&&ttTourDue(g))ttTour(g);},450);
}
