/* ================= LIFE 8: ECOSYSTEM ENGINEER (MS-LS2-1, LS1-4, LS2-5) =================
   "Run the habitat." One living landscape, three kinds of level:

   POP (LS2-1): a habitat with a resource table (supply, and what one animal needs). Students PREDICT
     which resource runs out first and where the population levels off (a slider on the graph), then
     run 12 years. Goal levels add a budget: buy fixes (logs, pools, shade, stocking more fish) and the
     only fixes that work are the ones that raise the limiting resource. A drought level changes the
     limit partway through, so the graph drops.
   FLOWER / SEED (LS1-4): design a flower on an energy budget (color, shape, scent, when it opens,
     nectar guides, extra nectar) for one pollinator, or a fruit that gets seeds across a river.
     PREDICT who will visit (or carry) and why, then grow a season: pollinators fly in, try the flower,
     and stay or leave for a reason the game says out loud.
   DESIGN (LS2-5): restore a riverbank, a farm's native bees, a green lake. Pick actions within a
     budget; every goal (species, clean water, flood safety, harvest) has a bar to clear. PREDICT the
     species count, run 5 years, and see which action helped or hurt each goal. The last level
     compares two real-style plans: predict which one meets every goal, and which goal the other misses.

   Pre/Post-Test (levels 2, 5, 8): one try, scored on the design and the predictions. No timers. */

SUBJ_GAMES.life.push('ecoeng');SUBJ_OF.ecoeng='life';
Object.assign(ART.P,{sprout:'<path d="M12 21v-8"/><path d="M12 13C12 8.5 9 5.5 4 5.5c0 4.5 3 7.5 8 7.5z"/><path d="M12 15c0-4.5 3-7.5 8-7.5 0 4.5-3 7.5-8 7.5z"/>'});

const EE_W=760,EE_H=420;
const eeR=(id,label,sup,need,unit,ic,tag)=>({id,label,sup,need,unit,ic,tag:tag||label.split(' (')[0]});
const eeMoney=n=>'$'+n.toLocaleString('en-US');

/* ---------------- pollinators and flower traits (LS1-4) ---------------- */
const EE_POL={
  bee:{n:'Bumblebee',time:'day',sees:{yellow:4,blue:4,white:3,red:0,green:0},shape:{bowl:4,tube:0},scent:{none:0,sweet:2,strong:2},guides:2,nectar:1,
    why:{red:'Bees can’t see red well. To a bee, a red flower looks dark, like a leaf.',green:'Plain green petals blend in with the leaves.',tube:'A bumblebee’s tongue is too short to reach nectar at the bottom of a long tube.',night:'Bees fly in the daytime. The flower was closed when they came by.'}},
  hum:{n:'Hummingbird',time:'day',sees:{red:4,yellow:1,blue:1,white:1,green:0},shape:{tube:4,bowl:1},scent:{none:0,sweet:0,strong:0},guides:0,nectar:2,
    why:{yellow:'Hummingbirds see red best. Other colors don’t stand out to them as much.',blue:'Hummingbirds see red best. Other colors don’t stand out to them as much.',white:'Hummingbirds see red best. Other colors don’t stand out to them as much.',green:'Plain green petals blend in with the leaves.',bowl:'In an open bowl the pollen doesn’t touch the bird’s head, so it carries none away. A long tube fits its long beak.',night:'Hummingbirds feed in the daytime. The flower was closed.',scent:'Birds have a weak sense of smell, so energy spent on scent did nothing for them.'}},
  moth:{n:'Hawk moth',time:'night',sees:{white:4,yellow:2,blue:1,red:0,green:0},shape:{tube:4,bowl:1},scent:{none:0,sweet:1,strong:4},guides:0,nectar:1,
    why:{red:'In the dark, red looks almost black. Pale white petals are the easiest to see by moonlight.',yellow:'Pale white petals show up best in moonlight.',blue:'Blue is hard to see at night. Pale white petals show up best.',green:'Green petals blend in, even more at night.',day:'Hawk moths fly at night. By then this flower had already closed.',bowl:'A hawk moth hovers and sips with a very long tongue. A long tube fits it, and the pollen rubs on its face.',scent:'At night, moths follow a strong smell to find flowers.'}}
};
const EE_TR=[
  {k:'color',n:'Petal color',o:[['red','Red',1],['yellow','Yellow',1],['blue','Blue',1],['white','White',1],['green','Green',0]]},
  {k:'shape',n:'Shape',o:[['bowl','Open bowl',0],['tube','Long tube',1]]},
  {k:'scent',n:'Scent',o:[['none','None',0],['sweet','Sweet',1],['strong','Strong',2]]},
  {k:'open',n:'Opens',o:[['day','Day',0],['night','Night',0]]},
  {k:'guides',n:'Nectar guides',o:[['no','No',0],['yes','Yes',1]]},
  {k:'nectar',n:'Nectar',o:[['norm','Normal',0],['extra','Extra',1]]}
];
const EE_COL={red:'#e23b4a',yellow:'#ffcc2e',blue:'#4a7dff',white:'#f6f6ff',green:'#6fae4a'};
function eeCost(d){return EE_TR.reduce((a,t)=>a+(t.o.find(o=>o[0]===d[t.k])||[0,0,0])[2],0);}
function eeVisits(p,d){
  const P=EE_POL[p];if(P.time!==d.open)return 0;
  let v=P.sees[d.color]+P.shape[d.shape]+P.scent[d.scent]+(d.guides==='yes'?P.guides:0)+(d.nectar==='extra'?P.nectar:0);
  if(p==='bee'&&d.shape==='tube')v=Math.round(v*.25);
  return Math.max(0,v);
}
function eeFlower(L,d){
  const vis={};Object.keys(EE_POL).forEach(p=>vis[p]=eeVisits(p,d));
  const top=Object.keys(vis).reduce((a,b)=>vis[b]>vis[a]?b:a,'bee');
  return {vis,top:vis[top]?top:'none',cost:eeCost(d),seeds:vis[L.goal.p]*14,ok:vis[L.goal.p]>=L.goal.n};
}
/* why the target pollinator did not come (one line per trait that let it down) */
function eeWhy(L,d){
  const p=L.goal.p,P=EE_POL[p],out=[];
  if(P.time!==d.open){out.push(P.why[d.open]||P.why.night);return out;}
  if(P.sees[d.color]<4)out.push(P.why[d.color]);
  if(P.shape[d.shape]<4)out.push(P.why[d.shape]);
  if(p==='moth'&&d.scent!=='strong')out.push(P.why.scent);
  if(p==='hum'&&d.scent!=='none')out.push(P.why.scent);
  return out.filter(Boolean);
}

/* ---------------- seeds (LS1-4) ---------------- */
const EE_FRUIT={wings:['Winged seeds',1,'wind'],hooks:['Hooked burrs',1,'deer'],berry:['Juicy berry',2,'bird'],nut:['Hard nut',2,'squirrel']};
const EE_CARRY={wind:['The wind',150,'Wind carried the winged seeds about 150 m. They landed in the meadow, short of the river.'],
  deer:['A deer',400,'The burrs hooked onto a deer’s fur. The deer walked to the river and the burrs fell off on this side. Deer don’t cross the deep river.'],
  bird:['A songbird',1100,'Birds ate the bright berries, flew across the river and dropped the seeds on the burned hillside.'],
  squirrel:['A squirrel',40,'A squirrel buried the nuts near the tree to eat in winter. The ones it forgot sprouted right there.']};
function eeSeed(L,d){
  let c=EE_FRUIT[d.fruit][2];const cost=EE_FRUIT[d.fruit][1]+(d.fcol==='red'?1:0);
  let dist=EE_CARRY[c][1],note=EE_CARRY[c][2];
  if(c==='bird'&&d.fcol!=='red'){c='bird';dist=60;note='Most birds didn’t notice the dull green berries. A few fell under the tree and rotted.';}
  return {carry:c,dist,note,cost,ok:dist>=L.goal.dist};
}

/* ---------------- populations (LS2-1) ---------------- */
function eeCaps(L,acts,res){
  const add={};(acts||[]).forEach(a=>{const A=L.acts[a];if(A.res)add[A.res]=(add[A.res]||0)+A.add;});
  const caps={};(res||L.res).forEach(r=>{caps[r.id]=Math.floor((r.sup+(add[r.id]||0))/r.need);});
  const lim=Object.keys(caps).reduce((a,b)=>caps[b]<caps[a]?b:a);
  return {caps,lim,K:caps[lim],add};
}
function eePop(L,acts){
  const c1=eeCaps(L,acts);let c2=null;
  if(L.event)c2=eeCaps(L,acts,L.res.map(r=>r.id===L.event.res?Object.assign({},r,{sup:L.event.sup}):r));
  const stock=(acts||[]).reduce((a,k)=>a+(L.acts[k].stock||0),0);
  let N=L.n0;const ser=[N];
  for(let y=1;y<=L.yrs;y++){
    const K=c2&&y>=L.event.yr?c2.K:c1.K;
    if(y===1&&stock){N+=stock;ser.push(N);continue;}
    N=N+L.r*N*(1-N/K);N=Math.max(0,N);ser.push(N);
  }
  const fin=Math.round(ser[ser.length-1]);
  return {ser,c1,c2,fin,stock,K:c1.K,lim:c1.lim};
}
const eeTol=v=>Math.max(4,Math.round(v*.1));

/* ---------------- restoration designs (LS2-5) ---------------- */
function eeDesign(L,acts){
  const v=Object.assign({},L.base),by={};L.met.forEach(m=>by[m.k]=[]);
  let cost=0;acts.forEach(a=>{const A=L.acts[a];cost+=A.cost;Object.keys(A.fx).forEach(k=>{v[k]+=A.fx[k];by[k].push([A.short,A.fx[k]]);});
    if(A.combo&&A.combo.with.some(w=>acts.includes(w)))Object.keys(A.combo.fx).forEach(k=>{v[k]+=A.combo.fx[k];by[k].push([A.short+' with '+L.acts[A.combo.with.find(w=>acts.includes(w))].short,A.combo.fx[k]]);});});
  const ok={};L.met.forEach(m=>ok[m.k]=v[m.k]>=m.goal);
  return {v,by,cost,ok,all:L.met.every(m=>ok[m.k])&&cost<=L.budget};
}
function eeSubsets(keys){const out=[];for(let m=0;m<(1<<keys.length);m++)out.push(keys.filter((k,i)=>m&(1<<i)));return out;}
/* cheapest working answer, for hint 3 */
function eeSolve(L){
  if(L.kind==='pop'&&L.goal){let best=null;eeSubsets(Object.keys(L.acts)).forEach(s=>{const c=s.reduce((a,k)=>a+L.acts[k].cost,0);if(c>L.budget)return;const r=eePop(L,s);
    if(r.fin>=L.goal.n&&(!best||c<best.c))best={s,c,fin:r.fin};});return best;}
  if(L.kind==='flower'){let best=null;const keys=EE_TR.map(t=>t.k);const rec=(i,d)=>{if(i===keys.length){const r=eeFlower(L,d);if(r.cost<=L.budget&&r.ok&&(!best||r.cost<best.cost||(r.cost===best.cost&&r.vis[L.goal.p]>best.v)))best={d:Object.assign({},d),cost:r.cost,v:r.vis[L.goal.p]};return;}
    EE_TR[i].o.forEach(o=>{d[keys[i]]=o[0];rec(i+1,d);});};rec(0,{});return best;}
  if(L.kind==='seed'){let best=null;Object.keys(EE_FRUIT).forEach(f=>['red','green'].forEach(c=>{const r=eeSeed(L,{fruit:f,fcol:c});if(r.ok&&r.cost<=L.budget&&!best)best={fruit:f,fcol:c};}));return best;}
  if(L.kind==='design'&&!L.plans){let best=null;eeSubsets(Object.keys(L.acts)).forEach(s=>{const r=eeDesign(L,s);if(r.all&&(!best||r.cost<best.cost))best={s,cost:r.cost,sp:r.v[L.met[0].k]};});return best;}
  return null;
}

/* ---------------- levels ---------------- */
const EE_LEVELS=[
  /* Pack 1: Limits to growth (LS2-1) */
  {name:'Rabbit meadow',kind:'pop',scene:'meadow',sp:'rabbit',who:'rabbits',n0:6,r:.7,yrs:12,per:3,ymax:120,
   res:[eeR('food','Clover and grass',600,10,'kg a week','leaf'),eeR('water','Stream water',1000,5,'liters a week','drop'),eeR('shelter','Burrow spots',80,1,'spots','paw')],
   ask:{lim:true,K:true},
   mis:{water:'Water has the biggest number (1,000), but each rabbit drinks 5 liters, so it is enough for 200 rabbits. Compare each supply with what one rabbit needs.',
        shelter:'80 burrows is enough for 80 rabbits, but the food runs out first, at 60.'},
   story:'Six rabbits move into a meadow. Read the habitat data. Where will the population stop growing?',
   clue:'A population can only grow until one resource runs out. That one sets the limit.',
   fact:'The largest population a habitat can support is called its carrying capacity. It is set by whatever resource runs out first.'},
  {name:'Trout stream',kind:'pop',scene:'pond',sp:'trout',who:'trout',n0:20,r:.6,yrs:12,per:3,ymax:120,
   res:[eeR('food','Insects to eat',1500,15,'a week','leaf'),eeR('water','Cool, oxygen-rich water',70,1,'trout it can keep cool','drop','Cool water'),eeR('shelter','Hiding spots (logs, pools)',30,1,'spots','paw')],
   goal:{n:60,txt:'at least 60 trout'},budget:500,
   acts:{logs:{n:'Sink 4 log piles',d:'Logs on the stream bed give trout places to hide.',cost:200,res:'shelter',add:20},
     pool:{n:'Dig 2 deep pools',d:'Deep, still pools are where big trout rest.',cost:250,res:'shelter',add:15},
     shade:{n:'Plant shade trees',d:'Shade keeps the water cool, so it holds more oxygen.',cost:150,res:'water',add:20},
     stock:{n:'Release 40 hatchery trout',d:'Truck in 40 trout from a fish farm.',cost:100,stock:40},
     feed:{n:'Add fish food pellets',d:'Pellets add food, like 600 more insects a week.',cost:120,res:'food',add:600}},
   story:'The stream has 20 trout. The town wants at least 60 for its fishing derby. You have $500. Pick fixes, then predict the population.',
   clue:'Find the resource that runs out first. Only a fix for that resource raises the limit.',
   fact:'Trout need cool water, food and places to hide from herons and bigger fish. Stream crews add logs and boulders to give them cover.'},
  {name:'Drought year',kind:'pop',scene:'meadow',sp:'deer',who:'deer',n0:24,r:.8,yrs:12,per:5,ymax:160,
   res:[eeR('food','Shrubs to browse',900,10,'kg a week','leaf'),eeR('water','Creek water',2400,20,'liters a week','drop'),eeR('shelter','Forest cover',150,1,'deer','paw')],
   event:{yr:7,res:'water',sup:1000,txt:'Year 7: a drought shrinks the creek to 1,000 liters a week.'},
   ask:{shape:true,limAfter:true},
   shapes:[['drop','Grows, levels off, then drops after the drought'],['level','Grows, then levels off and stays there'],['forever','Keeps growing every year'],['zero','Grows, then falls to zero in the drought']],
   mis:{level:'The limit changed. In the drought, water is enough for only 50 deer, so the herd has to shrink.',forever:'Populations can’t grow forever. Food runs out at 90 deer.',zero:'The creek still has some water: enough for 50 deer. The herd shrinks to that, it doesn’t vanish.'},
   story:'A deer herd grows in a valley. In year 7 a drought hits. Predict the shape of the graph.',
   clue:'Work out the limit before the drought and after it. When a resource shrinks, the limit can move to a new resource.',
   fact:'In droughts, wildlife managers watch for herds crowding the last water holes. A limiting factor can change from year to year.'},
  /* Pack 2: Pollinator Garden (LS1-4) */
  {name:'Hummingbird garden',kind:'flower',scene:'orchard',goal:{p:'hum',n:8},budget:3,
   whyq:[['fit','Red and a long tube match how hummingbirds see and feed'],['pretty','Hummingbirds like pretty flowers, like people do'],['smell','A strong smell leads the bird to it'],['luck','Birds visit flowers at random']],
   wmis:{pretty:'Flowers aren’t pretty for people. Their colors and shapes match what their pollinator can see and reach.',smell:'Birds have a weak sense of smell. Hummingbirds find flowers by sight.',luck:'Visits aren’t random. Pollinators come back to flowers that match how they see and feed.'},
   story:'Design a flower that hummingbirds will pollinate. Your plant has only 3 energy points to spend.',
   clue:'Think about what a hummingbird can see well, and the shape of its beak.',
   fact:'Many red, tube-shaped flowers, like cardinal flower and trumpet honeysuckle, are pollinated mostly by hummingbirds.'},
  {name:'Night bloomer',kind:'flower',scene:'orchard',goal:{p:'moth',n:10},budget:5,
   whyq:[['fit','White, strong-smelling and open at night, when moths fly'],['red','Moths see red best at night'],['day','Moths visit any flower in the day'],['choose','The flower chooses its visitor']],
   wmis:{red:'In the dark, red looks almost black. Pale colors show up best by moonlight.',day:'Hawk moths fly at night. Flowers that open at night are ready when moths are flying.',choose:'Flowers can’t choose. Over many generations, flowers with traits that attract a pollinator make more seeds.'},
   story:'Hawk moths fly at night. Design a flower they will pollinate with 5 energy points.',
   clue:'At night, color is hard to see and smell travels far. When does the moth fly?',
   fact:'Evening primrose and moonflower open at dusk, glow white and smell strongly to bring in night-flying moths.'},
  {name:'Seeds across the river',kind:'seed',scene:'meadow',goal:{dist:900},budget:3,
   whyq:[['eat','Birds eat the sweet fruit and drop the seeds far away'],['walk','Seeds move to a sunny spot on their own'],['wind','Wind carries heavy fruit across rivers'],['throw','The tree throws its seeds as far as it can']],
   wmis:{walk:'Seeds can’t move by themselves. Wind, water or animals carry them.',wind:'Wind carries light seeds with wings or fluff, and not across a wide river.',throw:'Most trees can’t throw seeds. They depend on wind, water or animals.'},
   story:'A fire burned the hillside across the river, 1 km away. Design a fruit so your tree’s seeds reach it. 3 energy points.',
   clue:'Which carrier can cross a river and travel 1 km? What would make it want your fruit?',
   fact:'A single robin can carry cherry seeds more than a kilometer. Many trees on burned land are planted by birds this way.'},
  /* Pack 3: Restore the habitat (LS2-5) */
  {name:'Save the riverbank',kind:'design',scene:'park',budget:10000,
   met:[{k:'sp',n:'Species living here',goal:12,max:22},{k:'water',n:'Clean water score',goal:70,max:100},{k:'flood',n:'Flood safety score',goal:60,max:100}],
   base:{sp:6,water:45,flood:30},
   acts:{will:{n:'Plant native willows and shrubs',short:'Willows',d:'Roots hold the soil. Shade cools the water. Birds and insects move in.',cost:3000,fx:{sp:4,water:20,flood:20},spr:'willow'},
     knot:{n:'Pull out invasive knotweed',short:'Pulling knotweed',d:'An invasive plant that crowds out native plants along the bank.',cost:2000,fx:{sp:2,water:5},combo:{with:['will'],fx:{sp:2}},spr:'shrub'},
     wet:{n:'Dig a small wetland pocket',short:'Wetland',d:'Slows floodwater and filters it. Frogs, ducks and insects move in.',cost:3000,fx:{sp:3,water:25,flood:20},spr:'frog'},
     rip:{n:'Armor the bank with rocks',short:'Rocks',d:'Big rocks stop the bank from washing away. Some fish hide between them.',cost:3000,fx:{water:5,flood:25}},
     wall:{n:'Pour a concrete wall',short:'Concrete wall',d:'Holds the bank in place at that spot. Nothing can live on it.',cost:6000,fx:{sp:-2,flood:40}},
     lawn:{n:'Mow a lawn to the edge',short:'Lawn',d:'Cheap and neat. Grass roots are short, and lawn fertilizer washes into the river.',cost:1000,fx:{sp:-1,water:-10,flood:-5}}},
   story:'A town park’s riverbank is washing away. Meet all three goals with $10,000. Then predict how many species will live here.',
   clue:'Some fixes only stop erosion. Others stop erosion and give plants and animals a home.',
   fact:'Engineers call plant-based fixes “living shorelines.” They often cost less than walls and keep working as the plants grow.'},
  {name:'Farm bees',kind:'design',scene:'orchard',budget:8000,
   met:[{k:'sp',n:'Native bee species',goal:8,max:16},{k:'yield',n:'Crop harvest (% of normal)',goal:80,max:110}],
   base:{sp:4,yield:60},
   acts:{hedge:{n:'Plant a native flower hedgerow',short:'Hedgerow',d:'Flowers bloom from spring to fall. Native bees nest and feed in it.',cost:3000,fx:{sp:3,yield:10},spr:'flower'},
     strip:{n:'Sow wildflower strips',short:'Wildflower strips',d:'Strips of wildflowers between the crop rows.',cost:2000,fx:{sp:2,yield:8},spr:'flower'},
     hive:{n:'Bring in honeybee hives',short:'Honeybee hives',d:'Honeybees pollinate crops, but they compete with native bees for nectar.',cost:2000,fx:{sp:-1,yield:15}},
     spray:{n:'Spray only at night',short:'Night spraying',d:'Spray pests after dark, when bees aren’t flying. A few more pests survive.',cost:1000,fx:{sp:2,yield:-2}},
     nest:{n:'Add bee nest boxes',short:'Nest boxes',d:'Hollow stems and bare soil where native bees lay eggs.',cost:1000,fx:{sp:1,yield:2},combo:{with:['hedge','strip'],fx:{sp:1}}},
     mono:{n:'Plant crops wall to wall',short:'Wall-to-wall crops',d:'More room for crops. No wild edges left.',cost:0,fx:{sp:-2,yield:6}}},
   story:'An apple farm is losing its native bees, and the harvest is down. Meet both goals with $8,000.',
   clue:'Bees need food (flowers) all season and a place to nest. Crops also need pollinating.',
   fact:'About 1 in every 3 bites of food you eat depends on pollinators. North America has about 4,000 kinds of native bees.'},
  {name:'Green lake',kind:'design',scene:'pond',budget:15000,
   met:[{k:'sp',n:'Fish species',goal:8,max:14},{k:'water',n:'Clear water score',goal:70,max:100}],
   base:{sp:5,water:35},
   acts:{chem:{n:'Algae-killing chemical each summer',short:'Algae chemical',d:'Kills the algae fast. Dead algae rot and use up oxygen.',cost:6000,fx:{sp:-2,water:35}},
     bass:{n:'Stock bass for anglers',short:'Stocking bass',d:'Adds one kind of fish.',cost:3000,fx:{sp:1}},
     buff:{n:'Grass buffer strips on farms',short:'Buffer strips',d:'Grass along fields catches fertilizer before it washes in. Fertilizer feeds algae.',cost:5000,fx:{sp:2,water:20}},
     inlet:{n:'Restore the wetland at the inlet',short:'Inlet wetland',d:'Wetland plants soak up fertilizer from the stream.',cost:6000,fx:{sp:2,water:20}},
     sept:{n:'Fix leaky septic tanks',short:'Septic repairs',d:'Leaky tanks leak nutrients into the lake.',cost:3000,fx:{water:10}}},
   plans:{A:{n:'Plan A: Quick fix',acts:['chem','bass']},B:{n:'Plan B: Fix the cause',acts:['buff','inlet','sept']}},
   ans:{plan:'B',miss:'sp'},
   missq:[['sp','Fish species'],['water','Clear water'],['cost','The budget'],['none','None. It meets every goal']],
   story:'Fertilizer runoff turned a lake green. Two groups proposed plans. Predict which plan meets every goal, and what the other one misses.',
   clue:'Algae grow when there are too many nutrients, like fertilizer. Does each plan treat the algae, or what feeds the algae?',
   fact:'Algae blooms happen when fertilizer and sewage add nutrients to water. Fixing the source works longer than killing the algae.'}
];
const EE_PACKS={0:'Limits to growth · LS2-1',3:'Pollinator garden · LS1-4',6:'Restore the habitat · LS2-5'};

/* ---------------- the board ---------------- */
function eeSpr(sp,x,y,s,flip,cls,extra){return `<g class="${cls||''}" transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})" ${extra||''}><use href="#rpS-${sp}" x="-50" y="-90" width="100" height="100"/></g>`;}
function eeSpots(n,seed,y0,y1,x0,x1){let s=seed,out=[];const r=()=>(s=(s*9301+49297)%233280)/233280;
  for(let i=0;i<n;i++){const cx=x0+((i*0.618034+r()*.25)%1)*(x1-x0),cy=y0+r()*(y1-y0);out.push([cx,cy]);}return out.sort((a,b)=>a[1]-b[1]);}
function eeBuild(G){
  rpDefs();const S=G.st,L=G.L,svg=ngSvg(EE_W,EE_H,'','ngsvg eesvg','Habitat');S.svg=svg;
  const wrap=h('div',{class:'eeboard'+(S.dry?' dry':'')+(S.night?' night':'')},svg);S.wrap=wrap;
  let t=rpScene(L.scene);
  if(L.kind==='pop'){
    const water=L.scene==='pond';
    const spots=water?eeSpots(30,7,215,395,40,720):eeSpots(30,11,228,392,30,730);
    t+=`<g class="eeres">${eeResArt(L)}</g><g class="eepop">${spots.map(([x,y],i)=>eeSpr(L.sp,x,y,(water?.42:.36)+(y-220)/900,i%3===0,'eean',`data-i="${i}" style="animation-delay:${(i*137%900)}ms"`)).join('')}</g>`;
    if(L.acts)t+=`<g class="eeacts"></g>`;
    t+=`<g class="eetags">${eeTags(L)}</g>`;
  }else if(L.kind==='flower')t+=`<g class="eenight"><rect width="${EE_W}" height="${EE_H}" fill="#0b1640" opacity=".72"/><circle cx="640" cy="60" r="24" fill="#f6f2d0"/><circle cx="650" cy="54" r="22" fill="#0b1640" opacity=".72"/>${[[90,40],[200,80],[320,30],[470,70],[560,110],[700,140],[40,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}</g><g class="eeflw"></g><g class="eefly"></g>`;
  else if(L.kind==='seed')t+=eeSeedArt()+`<g class="eeseed"></g>`;
  else t+=`<g class="eeplan"></g><g class="eeback"></g>`;
  t+=`<g class="eehud"></g>`;
  svg.innerHTML=t;eeStatic(G);return wrap;
}
function eeTags(L){
  const y=L.scene==='pond'?140:150;return L.res.map((R,i)=>{const x=[140,380,620][i],t=R.tag,w=Math.max(96,t.length*7.4+26);
    return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-15" width="${w}" height="30" rx="15" fill="#fff" opacity=".94" stroke="#cfd9ea" stroke-width="1.5"/><text x="0" y="5" text-anchor="middle" font-size="13" font-weight="800" fill="#24324e">${ngEsc(t)}</text></g>`;}).join('');
}
function eeResArt(L){
  if(L.scene==='pond')return `${eeSpr('willow',70,205,.8)}${eeSpr('shrub',690,205,.6)}<g fill="#7a5a3a" stroke="#4a3220" stroke-width="2"><rect x="300" y="350" width="70" height="12" rx="6" transform="rotate(-8 335 356)"/><ellipse cx="560" cy="380" rx="26" ry="12" fill="#6d6d66"/></g>`;
  if(L.sp==='deer')return `${eeSpr('shrub',90,230,.75)}${eeSpr('shrub',650,240,.7)}${eeSpr('tree',720,210,.9)}${eeSpr('tree',30,215,.8)}<path class="eecreek" d="M0 300q120-20 260 10t250-10 250 20" stroke="#4fa6d8" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>`;
  return `${eeSpr('grass',80,240,.6)}${eeSpr('grass',690,250,.6)}<path d="M0 330q140-14 300 6t260-12 200 10" stroke="#5ab0e0" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/><g fill="#5a3e22">${[[600,280],[200,300],[420,270]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="6"/>`).join('')}</g>`;
}
function eeSeedArt(){
  return `<path d="M360 200q30 60 10 120t20 100h70q-20-60 0-110t-20-110z" fill="#3a8ed0" opacity=".9"/><path d="M372 210q24 56 6 110t18 96" stroke="#bfe8ff" stroke-width="3" fill="none" stroke-dasharray="10 14" opacity=".7"/>
  <path d="M470 190q120-30 290 0V420H470q-20-60 0-110t0-120z" fill="#6b5a4a"/><g fill="#3a2e26">${[[540,240],[610,300],[690,250],[650,370],[560,360]].map(([x,y])=>`<rect x="${x}" y="${y-26}" width="6" height="26" rx="2"/><path d="M${x+3} ${y-20}l-8-8M${x+3} ${y-14}l9-7" stroke="#3a2e26" stroke-width="2"/>`).join('')}</g>
  <text x="615" y="214" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" stroke="#3a2e26" stroke-width="3" paint-order="stroke">Burned hillside · 1 km</text>
  ${eeSpr('oak',90,330,1.5)}<text x="90" y="350" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" stroke="#2f5a22" stroke-width="3" paint-order="stroke">Your tree</text>
  <g font-size="11" font-weight="800" fill="#24324e" opacity=".75"><text x="200" y="410">150 m</text><text x="350" y="410">river</text></g>`;
}
function eeFlowerArt(d,glow){
  const c=EE_COL[d.color]||'#f6f6ff',dark=Art.shade(c,-.35),x=500,y=250;let p='';
  p+=`<path d="M${x} ${y+20}q-6 80 4 150" stroke="#3f8a3a" stroke-width="7" fill="none"/><path d="M${x+2} ${y+90}c30-20 56-14 70 0-26 10-48 12-70 0zM${x} ${y+120}c-30-18-56-12-68 2 26 10 48 10 68-2z" fill="#58a848" stroke="#2f6a2a" stroke-width="2"/>`;
  if(d.shape==='tube'){
    p+=`<path d="M${x-10} ${y+24}q-6-50 -38-82 30-14 48 6 18-20 48-6-32 32-38 82z" fill="${c}" stroke="${dark}" stroke-width="2.5"/>`;
    p+=`<path d="M${x-48} ${y-58}q48-24 96 0" fill="none" stroke="${dark}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y-58}" rx="48" ry="12" fill="${Art.shade(c,.15)}" stroke="${dark}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y-58}" rx="14" ry="5" fill="${Art.shade(c,-.55)}"/>`;
    if(d.guides==='yes')p+=`<g stroke="${Art.shade(c,-.6)}" stroke-width="2" opacity=".7"><path d="M${x-30} ${y-58}l20 2M${x+30} ${y-58}l-20 2M${x} ${y-68}v6"/></g>`;
    p+=`<g stroke="#f2d04a" stroke-width="2"><path d="M${x} ${y-58}l-4-30M${x} ${y-58}l6-28"/></g><circle cx="${x-4}" cy="${y-90}" r="4" fill="#ffd84a"/><circle cx="${x+6}" cy="${y-88}" r="4" fill="#ffd84a"/>`;
  }else{
    for(let i=0;i<6;i++){const a=i*60;p+=`<ellipse cx="${x}" cy="${y-62}" rx="20" ry="38" fill="${c}" stroke="${dark}" stroke-width="2.5" transform="rotate(${a} ${x} ${y-20})"/>`;
      if(d.guides==='yes')p+=`<path d="M${x} ${y-80}v40" stroke="${Art.shade(c,-.6)}" stroke-width="2.4" opacity=".7" transform="rotate(${a} ${x} ${y-20})"/>`;}
    p+=`<circle cx="${x}" cy="${y-20}" r="18" fill="#ffb21f" stroke="#a86a0a" stroke-width="2.5"/><g fill="#7a4a0a">${[0,1,2,3,4,5].map(i=>`<circle cx="${x+Math.cos(i)*9}" cy="${y-20+Math.sin(i)*9}" r="2"/>`).join('')}</g>`;
  }
  if(d.nectar==='extra')p+=`<circle class="eedrip" cx="${x+14}" cy="${d.shape==='tube'?y-52:y-8}" r="5" fill="#bfe8ff" stroke="#5aa8d8" stroke-width="1.5"/>`;
  if(d.scent!=='none')p+=`<g class="eescent" stroke="${d.scent==='strong'?'#c27adf':'#e0a8f0'}" stroke-width="${d.scent==='strong'?3.5:2.5}" fill="none" opacity=".8" stroke-linecap="round">${[-40,0,40].map(o=>`<path d="M${x+o} ${y-110}q-10-14 0-28t0-28"/>`).join('')}${d.scent==='strong'?[-70,70].map(o=>`<path d="M${x+o} ${y-100}q-10-14 0-28t0-28"/>`).join(''):''}</g>`;
  return `<g class="eefl${glow?' glow':''}">${p}</g>`;
}
function eeBird(){return `<g><path d="M-26 0c10-10 30-12 42-4l18 2-18 4c-12 8-32 8-42-2z" fill="#3fae6a" stroke="#1f5a3a" stroke-width="2"/><path d="M-4 -6c-6-14-20-18-30-14 8 6 18 12 30 14z" fill="#2f8a5a" class="eewing"/><path d="M-26 0l-14-6 4 8-4 6z" fill="#1f5a3a"/><circle cx="10" cy="-4" r="2.4" fill="#111"/><path d="M-10 6c8 4 18 2 22-2" stroke="#e23b4a" stroke-width="4" fill="none"/></g>`;}
function eeMoth(){return `<g><path d="M0 0c-20-24-46-22-44-6 2 12 22 14 44 6zM0 0c-16 14-36 22-38 10-2-10 18-14 38-10z" fill="#c9b49a" stroke="#6a5a48" stroke-width="2" class="eewing"/><ellipse cx="6" cy="0" rx="14" ry="6" fill="#8a7a64" stroke="#4a3a2a" stroke-width="2"/><path d="M18 -2q14-10 16-18M18 2q16 2 20-6" stroke="#4a3a2a" stroke-width="1.6" fill="none"/></g>`;}
function eeSongbird(){return `<g><ellipse cx="0" cy="0" rx="18" ry="11" fill="#c0503a" stroke="#6a2a1a" stroke-width="2"/><path d="M-4 -4c-6-14-18-18-26-12 6 6 14 10 26 12z" fill="#8a3a2a" class="eewing"/><circle cx="14" cy="-6" r="9" fill="#7a5a4a" stroke="#4a2a1a" stroke-width="2"/><path d="M22 -6l8 2-8 3z" fill="#f2b03a"/><circle cx="16" cy="-8" r="1.8" fill="#111"/><path d="M-18 0l-12-4 2 8z" fill="#6a2a1a"/></g>`;}
const EE_FLY={bee:{x0:-40,y0:120,sp:'bee'},hum:{x0:800,y0:90},moth:{x0:800,y0:200}};
function eeStatic(G){
  const S=G.st,L=G.L,svg=S.svg;if(!svg)return;const q=s=>svg.querySelector(s);
  if(S.wrap){S.wrap.classList.toggle('dry',!!S.dry);S.wrap.classList.toggle('night',!!S.night);}
  let hud='';
  if(L.kind==='pop'){
    const N=S.res?S.res.ser[Math.min(S.yr,L.yrs)]:L.n0,k=Math.min(30,Math.round(N/L.per));
    svg.querySelectorAll('.eean').forEach((g,i)=>g.classList.toggle('out',i>=k));
    hud=`<g transform="translate(14 14)"><rect width="230" height="38" rx="10" fill="#0f1d3a" opacity=".82"/><text x="12" y="25" font-size="16" font-weight="900" fill="#fff">Year ${S.res?Math.min(S.yr,L.yrs):0}</text><text x="218" y="25" text-anchor="end" font-size="16" font-weight="900" fill="#ffe066">${Math.round(N)} ${ngEsc(L.who)}</text></g>
      <g transform="translate(${EE_W-14} 14)"><rect x="-150" width="150" height="24" rx="8" fill="#fff" opacity=".85"/><text x="-75" y="17" text-anchor="middle" font-size="12" font-weight="800" fill="#3a4660">1 icon = ${L.per} ${ngEsc(L.who)}</text></g>`;
    if(S.dry)hud+=`<g transform="translate(${EE_W/2} 74)"><rect x="-170" y="-16" width="340" height="32" rx="16" fill="#b8641a" opacity=".92"/><text y="6" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">Drought! The creek is shrinking.</text></g>`;
    const A=q('.eeacts');if(A){let a='';(S.acts||[]).forEach(k=>{
      if(k==='logs')a+=`<g fill="#6a4a2a" stroke="#3a2614" stroke-width="2">${[[160,300],[260,360],[480,320],[620,370]].map(([x,y])=>`<rect x="${x}" y="${y}" width="60" height="12" rx="6" transform="rotate(${x%3*6-6} ${x+30} ${y+6})"/>`).join('')}</g>`;
      if(k==='pool')a+=`<g fill="#0d4a6a" opacity=".55">${[[330,280],[560,250]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="54" ry="16"/>`).join('')}</g>`;
      if(k==='shade')a+=eeSpr('tree',180,205,.8)+eeSpr('tree',520,205,.8);
      if(k==='feed')a+=`<g fill="#c9a06a">${[...Array(14)].map((_,i)=>`<circle cx="${200+i*28}" cy="${240+(i*37)%60}" r="3"/>`).join('')}</g>`;
      if(k==='stock')a+=`<g transform="translate(700 380)"><rect x="-40" y="-18" width="80" height="36" rx="6" fill="#e8eef7" stroke="#6a7a94" stroke-width="2"/><text y="5" text-anchor="middle" font-size="11" font-weight="900" fill="#3a4660">HATCHERY</text></g>`;});
      A.innerHTML=a;}
  }else if(L.kind==='flower'){
    q('.eeflw').innerHTML=eeFlowerArt(S.d,!!S.fly);
    let f='';if(S.fly){Object.keys(EE_FLY).forEach(p=>{const F=EE_FLY[p],st=S.fly[p];if(!st||st.t<=0)return;
      const t=Math.min(1,st.t),stay=st.stay,tx=stay?500+(p==='moth'?-10:p==='hum'?40:20):(p==='bee'?820:-60),ty=stay?(S.d.shape==='tube'?185:205):(p==='bee'?40:60);
      const mid=t<.6?t/.6:1,x=F.x0+(500-F.x0+(stay?tx-500:0))*Math.min(1,mid),y=F.y0+((stay?ty:150)-F.y0)*Math.min(1,mid);
      const lx=t<.6?x:(stay?tx:500+(tx-500)*(t-.6)/.4),ly=t<.6?y:(stay?ty+Math.sin(t*30)*3:150+(ty-150)*(t-.6)/.4);
      const fl=(F.x0>500)!==(t>=.6&&!stay&&tx<500);
      f+=`<g transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) scale(${fl?-1:1} 1)">${p==='bee'?`<g transform="scale(.55) translate(-50 -60)"><use href="#rpS-bee" width="100" height="100"/></g>`:p==='hum'?eeBird():eeMoth()}</g>`;
      if(stay&&t>=1)f+=`<g fill="#ffd84a">${[0,1,2,3,4].map(i=>`<circle cx="${lx+Math.cos(i*1.3+st.t*5)*18}" cy="${ly+Math.sin(i*1.3+st.t*5)*12}" r="2.2"/>`).join('')}</g>`;});}
    q('.eefly').innerHTML=f;
    hud=`<g transform="translate(14 14)"><rect width="200" height="34" rx="10" fill="#0f1d3a" opacity=".82"/><text x="12" y="23" font-size="15" font-weight="900" fill="#fff">${S.night?'Night':'Day'}${S.res&&!S.fly?' · season over':''}</text></g>`;
  }else if(L.kind==='seed'){
    let s='';const d=S.d,R=S.res;
    s+=`<g transform="translate(118 232)">${eeFruitArt(d)}</g>`;
    if(S.anim!=null&&R){const t=S.anim,c=R.carry,end=c==='bird'?[610,330]:c==='deer'?[340,330]:c==='wind'?[230,320]:c==='squirrel'?[150,380]:[150,380];
      if(c==='wind')s+=[0,1,2,3,4].map(i=>`<g transform="translate(${110+(end[0]-110+i*8)*t} ${230+(end[1]-230+i*6)*t-Math.sin(t*3.14)*60})">${eeFruitArt({fruit:'wings',fcol:d.fcol},.5)}</g>`).join('');
      else{const ax=110+(end[0]-110)*t,ay=300+(end[1]-300)*t-(c==='bird'?Math.sin(t*3.14)*190:0);
        s+=c==='bird'?`<g transform="translate(${ax} ${ay})">${eeSongbird()}</g>`:eeSpr(c,ax,ay+20,c==='deer'?.8:.5,false);}
      if(t>=1)s+=[0,1,2].map(i=>eeSpr('grass',end[0]+i*26-26,end[1]+30+i%2*8,.32)).join('');}
    q('.eeseed').innerHTML=s;
  }else{
    const P=q('.eeplan');let a='';const sh=L.plans&&S.run?Object.values(L.plans).flatMap(p=>p.acts):(S.acts||[]);
    const zone={will:[[150,300],[230,330],[90,340]],knot:[[300,320]],wet:[[560,330]],rip:[[400,350],[440,360]],wall:[[480,320]],lawn:[[640,280]],hedge:[[120,260],[200,260],[280,260]],strip:[[420,330],[520,330],[620,330]],hive:[[660,250]],spray:[[380,230]],nest:[[80,330]],mono:[[400,380]],chem:[[300,300]],bass:[[480,330]],buff:[[100,210],[660,210]],inlet:[[600,240]],sept:[[200,200]]};
    sh.forEach(k=>{const A=L.acts[k];(zone[k]||[]).forEach(([x,y])=>{
      if(k==='wall')a+=`<rect x="${x-60}" y="${y-10}" width="120" height="26" rx="3" fill="#a9adb5" stroke="#6a6e76" stroke-width="2"/>`;
      else if(k==='rip')a+=`<g fill="#8a8a82" stroke="#5a5a52" stroke-width="2"><ellipse cx="${x}" cy="${y}" rx="18" ry="10"/><ellipse cx="${x+14}" cy="${y-8}" rx="12" ry="8"/></g>`;
      else if(k==='lawn')a+=`<rect x="${x-60}" y="${y-14}" width="120" height="40" rx="6" fill="#9ad66a" stroke="#6aa84a" stroke-width="2"/><path d="M${x-50} ${y-14}v40M${x-20} ${y-14}v40M${x+10} ${y-14}v40M${x+40} ${y-14}v40" stroke="#b6e68a" stroke-width="6"/>`;
      else if(k==='hive')a+=`<g transform="translate(${x} ${y})"><rect x="-18" y="-24" width="36" height="34" rx="3" fill="#f2d48a" stroke="#a8823a" stroke-width="2"/><path d="M-18 -12h36M-18 0h36" stroke="#a8823a" stroke-width="2"/></g>`;
      else if(k==='chem')a+=`<g transform="translate(${x} ${y})"><rect x="-14" y="-20" width="28" height="36" rx="4" fill="#e8eef7" stroke="#6a7a94" stroke-width="2"/><path d="M-8 -6h16" stroke="#e23b4a" stroke-width="4"/></g>`;
      else if(k==='sept')a+=`<g transform="translate(${x} ${y})"><rect x="-22" y="-10" width="44" height="20" rx="10" fill="#9aa2ae" stroke="#5a6270" stroke-width="2"/><path d="M-6 -18l6 6 10-12" stroke="#1f9d55" stroke-width="4" fill="none"/></g>`;
      else if(k==='spray')a+=`<g transform="translate(${x} ${y})"><circle r="16" fill="#1f2a4a"/><path d="M4 -8a9 9 0 1 0 6 12 7 7 0 0 1-6-12z" fill="#f6f2d0"/></g>`;
      else if(k==='mono')a+=`<g stroke="#5a8a2a" stroke-width="6">${[...Array(9)].map((_,i)=>`<path d="M${120+i*60} 400v-26"/>`).join('')}</g>`;
      else if(k==='buff'||k==='inlet')a+=eeSpr(k==='inlet'?'shrub':'grass',x,y,.6);
      else if(k==='nest')a+=`<g transform="translate(${x} ${y})"><rect x="-16" y="-26" width="32" height="30" rx="3" fill="#b07a4a" stroke="#6a4222" stroke-width="2"/>${[-8,0,8].map(o=>`<circle cx="${o}" cy="-12" r="3" fill="#3a2214"/>`).join('')}</g>`;
      else if(A.spr)a+=eeSpr(A.spr,x,y,.62,false);
      else if(k==='bass')a+=eeSpr('trout',x,y,.5);});});
    P.innerHTML=a;
    const B=q('.eeback');let b='';
    if(S.res&&S.anim!=null){const R=S.res,n=Math.min(16,R.v.sp),pool=L.scene==='pond'?['trout','minnow','smallfish','frog','heron','beaver']:L.scene==='orchard'?['bee','flower','bee','hopper','bee','flower']:['heron','frog','beaver','trout','rabbit','hopper','squirrel','bee'];
      const pts=eeSpots(16,23,215,300,40,720);for(let i=0;i<n;i++){if(i/16>S.anim)break;const [x,y]=pts[i];b+=eeSpr(pool[i%pool.length],x,y,.36,i%2===0,'eepop1');}
      if(L.scene==='pond')b+=`<rect x="0" y="182" width="${EE_W}" height="${EE_H-182}" fill="#4f9a2a" opacity="${(Math.max(0,(70-R.v.water))/120*S.anim+(1-S.anim)*.3).toFixed(2)}"/>`;}
    else if(L.scene==='pond')b+=`<rect x="0" y="182" width="${EE_W}" height="${EE_H-182}" fill="#4f9a2a" opacity=".3"/>`;
    B.innerHTML=b;
    if(S.res&&S.anim!=null)hud=`<g transform="translate(14 14)"><rect width="170" height="34" rx="10" fill="#0f1d3a" opacity=".82"/><text x="12" y="23" font-size="15" font-weight="900" fill="#fff">Year ${Math.round(S.anim*5)} of 5</text></g>`;
  }
  q('.eehud').innerHTML=hud;
}
function eeFruitArt(d,sc){
  const c=d.fcol==='red'?'#e23b4a':'#7a8a3a';let p='';
  if(d.fruit==='wings')p=`<path d="M0 0c-6-24 4-40 10-44 4 14 0 30-10 44z" fill="#d8b878" stroke="#8a6a3a" stroke-width="2"/><ellipse cx="0" cy="2" rx="6" ry="5" fill="#8a6a3a"/>`;
  else if(d.fruit==='hooks')p=`<circle r="12" fill="#8a7a4a" stroke="#4a3a1a" stroke-width="2"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${Math.cos(i*.8)*12} ${Math.sin(i*.8)*12}l${Math.cos(i*.8)*8} ${Math.sin(i*.8)*8}" stroke="#4a3a1a" stroke-width="2"/>`).join('')}`;
  else if(d.fruit==='berry')p=`<path d="M0 -14v-10" stroke="#4a6a2a" stroke-width="2"/>${[[-8,0],[8,0],[0,-8],[0,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="${Art.shade(c,-.4)}" stroke-width="2"/><circle cx="${x-3}" cy="${y-3}" r="2.4" fill="#fff" opacity=".6"/>`).join('')}`;
  else p=`<ellipse rx="13" ry="16" fill="#9a6a3a" stroke="#5a3a1a" stroke-width="2"/><path d="M-13 -6h26c0-12-26-12-26 0z" fill="#6a4a2a"/>`;
  return `<g transform="scale(${sc||1})">${p}</g>`;
}

/* ---------------- the right column: data, graph, meters ---------------- */
function eeGraph(G){
  const S=G.st,L=G.L,W=400,H=176,l=36,b=28,t=10,r=12,pw=W-l-r,ph=H-t-b,ym=L.ymax;
  const x=i=>l+i*pw/L.yrs,y=v=>t+ph-Math.min(1,v/ym)*ph;let s=`<rect x="${l}" y="${t}" width="${pw}" height="${ph}" fill="#f6f8fd" stroke="#d5deee"/>`;
  for(let v=0;v<=ym;v+=ym/4)s+=`<line x1="${l}" x2="${l+pw}" y1="${y(v)}" y2="${y(v)}" stroke="#e3e9f5"/><text x="${l-5}" y="${y(v)+4}" text-anchor="end" font-size="10" fill="#6b7a99">${v}</text>`;
  for(let i=0;i<=L.yrs;i+=2)s+=`<text x="${x(i)}" y="${t+ph+12}" text-anchor="middle" font-size="10" fill="#6b7a99">${i}</text>`;
  s+=`<text x="${l+pw/2}" y="${H-1}" text-anchor="middle" font-size="10" fill="#6b7a99" font-weight="700">years</text>`;
  if(L.event)s+=`<line x1="${x(L.event.yr-.5)}" x2="${x(L.event.yr-.5)}" y1="${t}" y2="${t+ph}" stroke="#d98a30" stroke-width="2" stroke-dasharray="4 4"/><text x="${x(L.event.yr-.5)+4}" y="${t+12}" font-size="10" font-weight="800" fill="#b8641a">drought</text>`;
  if(L.goal)s+=`<line x1="${l}" x2="${l+pw}" y1="${y(L.goal.n)}" y2="${y(L.goal.n)}" stroke="#1f9d55" stroke-width="2" stroke-dasharray="6 4"/><text x="${l+pw-4}" y="${y(L.goal.n)-4}" text-anchor="end" font-size="10" font-weight="800" fill="#1f9d55">goal ${L.goal.n}</text>`;
  if(S.pred!=null&&(L.ask&&L.ask.K||L.goal))s+=`<line x1="${l}" x2="${l+pw}" y1="${y(S.pred)}" y2="${y(S.pred)}" stroke="#e07a1a" stroke-width="2.4" stroke-dasharray="3 3"/><text x="${l+6}" y="${y(S.pred)-4}" font-size="10" font-weight="800" fill="#c25a0a">your prediction ${S.pred}</text>`;
  if(S.res){const pts=S.res.ser.slice(0,Math.min(S.yr,L.yrs)+1).map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    s+=`<polyline points="${pts}" fill="none" stroke="#2153d6" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`;
    const i=Math.min(S.yr,L.yrs);s+=`<circle cx="${x(i)}" cy="${y(S.res.ser[i])}" r="5" fill="#2153d6" stroke="#fff" stroke-width="2"/>`;}
  else s+=`<circle cx="${x(0)}" cy="${y(L.n0)}" r="5" fill="#2153d6" stroke="#fff" stroke-width="2"/>`;
  return ngSvg(W,H,s,'ngchart eegraph',`Population of ${L.who} over ${L.yrs} years`);
}
function eeRight(G){
  const S=G.st,L=G.L;
  if(L.kind==='pop'){
    const c=eeCaps(L,S.acts),rev=!!S.res&&S.yr>=L.yrs;
    const rows=L.res.map(R=>{const add=c.add[R.id]||0;return h('tr',{class:rev&&R.id===(S.res.c2&&L.event?S.res.c2.lim:S.res.c1.lim)?'lim':''},h('td',null,I(R.ic),' ',R.label),
      h('td',null,h('b',null,(R.sup+add).toLocaleString('en-US')),add?h('span',{class:'eeadd'},' +'+add):null,L.event&&rev&&R.id===L.event.res?h('span',{class:'eedrop'},' → '+L.event.sup.toLocaleString('en-US')):null,h('small',null,' '+R.unit)),
      h('td',null,h('b',null,R.need),h('small',null,' each')),h('td',{class:'eefor'},rev?h('b',null,(L.event&&R.id===L.event.res?Math.floor(L.event.sup/R.need)+' after':c.caps[R.id])):'?'));});
    return h('div',{class:'eecol'},h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Habitat data'),h('small',null,`for ${L.who}`)),
      h('table',{class:'eetab'},h('tr',null,h('th',null,'Resource'),h('th',null,'Supply'),h('th',null,'One needs'),h('th',null,'Enough for')),...rows)),
      h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Population graph'),h('small',null,L.goal?`goal: ${L.goal.txt}`:'predict where it levels off')),eeGraph(G)));
  }
  if(L.kind==='flower'){
    const c=eeCost(S.d);
    return h('div',{class:'eecol'},h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Visitor log'),h('small',null,`goal: ${EE_POL[L.goal.p].n} ${L.goal.n}+ visits`)),
      ...Object.keys(EE_POL).map(p=>{const v=S.res?S.shown[p]||0:0;return h('div',{class:'eebar'+(p===L.goal.p?' tgt':'')},h('span',null,EE_POL[p].n,h('small',null,EE_POL[p].time==='day'?' · day':' · night')),
        h('i',null,h('em',{style:`width:${Math.min(100,v/13*100)}%`})),h('b',null,S.res?String(v):'?'));}),
      S.res&&!S.fly?h('div',{class:'eeseeds'},I('sprout'),' ',h('b',null,S.res.seeds),' seeds made'):null),
      h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Plant energy'),h('small',null,`${c} of ${L.budget} points spent`)),h('div',{class:'eeen'},...[...Array(L.budget)].map((_,i)=>h('i',{class:i<c?'on':''}))),
        h('p',{class:'eenote'},'Every showy trait costs the plant energy. Spend it on what your pollinator can actually use.')));
  }
  if(L.kind==='seed'){
    const c=EE_FRUIT[S.d.fruit][1]+(S.d.fcol==='red'?1:0);
    return h('div',{class:'eecol'},h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Seed report'),h('small',null,'goal: reach the hillside, 1 km')),
      S.res&&S.anim>=1?h('div',{class:'eemsg2'},h('b',null,EE_CARRY[S.res.carry][0]+' carried the seeds about '+S.res.dist.toLocaleString('en-US')+' m. '),S.res.note):h('div',{class:'sfwait'},'Pick a fruit, predict who carries it, then let the season run.')),
      h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Plant energy'),h('small',null,`${c} of ${L.budget} points spent`)),h('div',{class:'eeen'},...[...Array(L.budget)].map((_,i)=>h('i',{class:i<c?'on':''})))));
  }
  /* design */
  const R=S.res,show=R&&S.anim>=1;
  if(L.plans){
    const col=k=>{const P=L.plans[k],r=eeDesign(L,P.acts);return h('div',{class:'eeplanc'},h('b',null,P.n),h('ul',null,...P.acts.map(a=>h('li',null,L.acts[a].n,h('small',null,' '+eeMoney(L.acts[a].cost))))),h('div',{class:'eecost'},'Cost: ',h('b',null,eeMoney(r.cost))),
      show?h('div',{class:'eemets'},...L.met.map(m=>eeMeter(m,r.v[m.k]))):null);};
    return h('div',{class:'eecol'},h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Goals'),h('small',null,`${L.met.map(m=>m.n+' '+m.goal+'+').join(' · ')} · up to ${eeMoney(L.budget)}`)),h('div',{class:'eeplans'},col('A'),col('B'))));
  }
  const cur=eeDesign(L,S.acts||[]);
  return h('div',{class:'eecol'},h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Goals after 5 years'),h('small',null,show?'results':'run to find out')),
      ...L.met.map(m=>eeMeter(m,show?R.v[m.k]:null)),show?h('div',{class:'eewhy'},...L.met.map(m=>R.by[m.k].length?h('div',null,h('b',null,m.n.split(' (')[0]+': '),R.by[m.k].map(([n,v])=>`${n} ${v>0?'+':''}${v}`).join(', ')):null)):null),
    h('div',{class:'eecard'},h('div',{class:'eecht'},h('b',null,'Budget'),h('small',null,`${eeMoney(cur.cost)} of ${eeMoney(L.budget)}`)),h('div',{class:'eebud'},h('em',{class:cur.cost>L.budget?'over':'',style:`width:${Math.min(100,cur.cost/L.budget*100)}%`}))));
}
function eeMeter(m,v){
  return h('div',{class:'eemet'+(v==null?'':v>=m.goal?' ok':' no')},h('span',null,m.n),h('i',null,h('em',{style:`width:${v==null?0:Math.max(0,Math.min(100,v/m.max*100))}%`}),h('u',{style:`left:${m.goal/m.max*100}%`})),h('b',null,v==null?'goal '+m.goal:String(v)));
}

/* ---------------- side panel ---------------- */
function eeSide(G){
  const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.mark=null;S.msg=null;S.yr=0;S.anim=null;S.dry=false;S.night=false;S.fly=null;};
  if(L.kind==='pop'){
    if(L.acts){
      const spent=S.acts.reduce((a,k)=>a+L.acts[k].cost,0);
      out.push(step('Choose your fixes',`${eeMoney(spent)} of ${eeMoney(L.budget)}`));
      out.push(h('div',{class:'eeacts2'},...Object.keys(L.acts).map(k=>{const A=L.acts[k],on=S.acts.includes(k),can=on||spent+A.cost<=L.budget;
        return h('button',{type:'button',class:'eeact'+(on?' on':''),disabled:lock||!can,'aria-pressed':on?'true':'false',onclick:()=>{S.acts=on?S.acts.filter(x=>x!==k):S.acts.concat(k);reset();ngRender();}},
          h('b',null,A.n,h('span',null,eeMoney(A.cost))),h('small',null,A.d));})));
    }
    out.push(step('Predict'));
    if(L.ask&&L.ask.lim)out.push(h('div',{class:'sfq'},h('b',null,'Which resource runs out first?'),ngChoices(L.res.map(R=>[R.id,[I(R.ic),' '+R.label.split(' (')[0]]]),S.lim,v=>{S.lim=v;reset();ngRender();},{locked:lock,label:'Limiting resource',mark:S.mark&&S.mark.lim?{[S.lim]:S.mark.lim}:null})));
    if(L.ask&&L.ask.shape)out.push(h('div',{class:'sfq'},h('b',null,'What will the graph look like?'),ngChoices(ngMix(L.shapes),S.shape,v=>{S.shape=v;reset();ngRender();},{cls:'col',locked:lock,label:'Graph shape',mark:S.mark&&S.mark.shape?{[S.shape]:S.mark.shape}:null})));
    if(L.ask&&L.ask.limAfter)out.push(h('div',{class:'sfq'},h('b',null,'In the drought, which resource limits the herd?'),ngChoices(L.res.map(R=>[R.id,[I(R.ic),' '+R.label.split(' (')[0]]]),S.lim,v=>{S.lim=v;reset();ngRender();},{locked:lock,label:'Limiting resource in the drought',mark:S.mark&&S.mark.lim?{[S.lim]:S.mark.lim}:null})));
    if(L.ask&&L.ask.K||L.goal){
      const sl=h('input',{type:'range',min:0,max:L.ymax,step:5,value:S.pred==null?Math.round(L.ymax/2/5)*5:S.pred,disabled:lock,'aria-label':`Predicted number of ${L.who}`,class:'eerange'+(S.mark&&S.mark.K?' '+S.mark.K:'')});
      sl.oninput=()=>{S.pred=+sl.value;reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .eerange');if(e)e.focus();},0);};
      out.push(h('div',{class:'eeslide'},h('b',null,L.goal?`After 12 years there will be about`:'It will level off at about'),h('div',{class:'eesl'},sl,h('output',null,S.pred==null?'—':S.pred+' '+L.who))));
    }
    const ready=(!L.ask||!L.ask.lim&&!L.ask.limAfter||S.lim)&&(!L.ask||!L.ask.shape||S.shape)&&(!(L.ask&&L.ask.K||L.goal)||S.pred!=null);
    out.push(ngBtn([I('play'),S.busy?' Running…':` Run ${L.yrs} years`],eeRun,'good',{disabled:lock||!ready,style:'width:100%;font-size:17px'}));
  }else if(L.kind==='flower'){
    out.push(step('Design your flower',`${eeCost(S.d)} of ${L.budget} energy`));
    out.push(h('div',{class:'eetraits'},...EE_TR.map(T=>h('div',{class:'eetr'},h('span',null,T.n),h('div',{class:'eeopts'},...T.o.map(([v,lab,c])=>{const on=S.d[T.k]===v,nc=eeCost(Object.assign({},S.d,{[T.k]:v}));
      return h('button',{type:'button',class:'eeopt'+(on?' on':''),disabled:lock||(!on&&nc>L.budget),'aria-pressed':on?'true':'false',onclick:()=>{S.d[T.k]=v;reset();ngRender();}},
        T.k==='color'?h('i',{style:`background:${EE_COL[v]}`}):null,lab,c?h('sup',null,c):null);}))))));
    out.push(step('Predict'));
    out.push(h('div',{class:'sfq'},h('b',null,'Who will visit most?'),ngChoices([['bee','Bumblebee'],['hum','Hummingbird'],['moth','Hawk moth']],S.top,v=>{S.top=v;reset();ngRender();},{locked:lock,label:'Top visitor',mark:S.mark&&S.mark.top?{[S.top]:S.mark.top}:null})));
    out.push(h('div',{class:'sfq'},h('b',null,'Why?'),ngChoices(ngMix(L.whyq),S.why,v=>{S.why=v;reset();ngRender();},{cls:'eegrid2',locked:lock,label:'Why',mark:S.mark&&S.mark.why?{[S.why]:S.mark.why}:null})));
    out.push(ngBtn([I('sprout'),S.busy?' Growing…':' Grow for a season'],eeRun,'good',{disabled:lock||!S.top||!S.why,style:'width:100%;font-size:17px'}));
  }else if(L.kind==='seed'){
    const c=EE_FRUIT[S.d.fruit][1]+(S.d.fcol==='red'?1:0);
    out.push(step('Design your fruit',`${c} of ${L.budget} energy`));
    out.push(h('div',{class:'eetraits'},h('div',{class:'eetr'},h('span',null,'Fruit'),h('div',{class:'eeopts'},...Object.keys(EE_FRUIT).map(k=>{const F=EE_FRUIT[k],on=S.d.fruit===k,nc=F[1]+(S.d.fcol==='red'?1:0);
        return h('button',{type:'button',class:'eeopt'+(on?' on':''),disabled:lock||(!on&&nc>L.budget),onclick:()=>{S.d.fruit=k;reset();ngRender();}},F[0],h('sup',null,F[1]));}))),
      h('div',{class:'eetr'},h('span',null,'Color'),h('div',{class:'eeopts'},...[['red','Bright red',1],['green','Dull green',0]].map(([v,lab,cc])=>{const on=S.d.fcol===v,nc=EE_FRUIT[S.d.fruit][1]+cc;
        return h('button',{type:'button',class:'eeopt'+(on?' on':''),disabled:lock||(!on&&nc>L.budget),onclick:()=>{S.d.fcol=v;reset();ngRender();}},h('i',{style:`background:${v==='red'?'#e23b4a':'#7a8a3a'}`}),lab,cc?h('sup',null,cc):null);})))));
    out.push(step('Predict'));
    out.push(h('div',{class:'sfq'},h('b',null,'Who will carry the seeds?'),ngChoices([['wind','The wind'],['deer','A deer'],['bird','A bird'],['squirrel','A squirrel']],S.top,v=>{S.top=v;reset();ngRender();},{locked:lock,label:'Seed carrier',mark:S.mark&&S.mark.top?{[S.top]:S.mark.top}:null})));
    out.push(h('div',{class:'sfq'},h('b',null,'How do seeds get far away?'),ngChoices(ngMix(L.whyq),S.why,v=>{S.why=v;reset();ngRender();},{cls:'eegrid2',locked:lock,label:'Why',mark:S.mark&&S.mark.why?{[S.why]:S.mark.why}:null})));
    out.push(ngBtn([I('sprout'),S.busy?' Growing…':' Run the season'],eeRun,'good',{disabled:lock||!S.top||!S.why,style:'width:100%;font-size:17px'}));
  }else if(L.plans){
    out.push(step('Read both plans','on the right'));
    out.push(h('div',{class:'sfq'},h('b',null,'Which plan meets every goal?'),ngChoices([['A','Plan A'],['B','Plan B'],['both','Both'],['neither','Neither']],S.top,v=>{S.top=v;reset();ngRender();},{locked:lock,label:'Which plan',mark:S.mark&&S.mark.top?{[S.top]:S.mark.top}:null})));
    out.push(h('div',{class:'sfq'},h('b',null,'Which goal will Plan A miss?'),ngChoices(L.missq,S.why,v=>{S.why=v;reset();ngRender();},{cls:'eegrid2',locked:lock,label:'Missed goal',mark:S.mark&&S.mark.why?{[S.why]:S.mark.why}:null})));
    out.push(ngBtn([I('play'),S.busy?' Running…':' Run both plans for 5 years'],eeRun,'good',{disabled:lock||!S.top||!S.why,style:'width:100%;font-size:17px'}));
  }else{
    const cur=eeDesign(L,S.acts);
    out.push(step('Choose actions',`${eeMoney(cur.cost)} of ${eeMoney(L.budget)}`));
    out.push(h('div',{class:'eeacts2'},...Object.keys(L.acts).map(k=>{const A=L.acts[k],on=S.acts.includes(k),can=on||cur.cost+A.cost<=L.budget;
      return h('button',{type:'button',class:'eeact'+(on?' on':''),disabled:lock||!can,'aria-pressed':on?'true':'false',onclick:()=>{S.acts=on?S.acts.filter(x=>x!==k):S.acts.concat(k);reset();ngRender();}},
        h('b',null,A.n,h('span',null,A.cost?eeMoney(A.cost):'free')),h('small',null,A.d));})));
    const m=L.met[0];
    const sl=h('input',{type:'range',min:0,max:m.max,step:1,value:S.pred==null?Math.round(m.max/2):S.pred,disabled:lock,'aria-label':'Predicted '+m.n,class:'eerange'});
    sl.oninput=()=>{S.pred=+sl.value;reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .eerange');if(e)e.focus();},0);};
    out.push(step('Predict'));
    out.push(h('div',{class:'eeslide'},h('b',null,m.n+' after 5 years:'),h('div',{class:'eesl'},sl,h('output',null,S.pred==null?'—':String(S.pred)))));
    out.push(ngBtn([I('play'),S.busy?' Running…':' Run 5 years'],eeRun,'good',{disabled:lock||!S.acts.length||S.pred==null,style:'width:100%;font-size:17px'}));
  }
  return out;
}

/* ---------------- running ---------------- */
const eeWait=ms=>new Promise(r=>setTimeout(r,ms));
async function eeRun(){
  const S=G.st,L=G.L;if(S.busy||G.done)return;
  const key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S,anim=!Art.reduced()&&!ngT();
  if(L.kind==='pop'){
    S.res=eePop(L,S.acts);S.yr=0;
    if(ngT())return eeCheck();
    S.busy=true;ngRender();
    for(let y=1;y<=L.yrs;y++){if(anim)await eeWait(260);if(!alive())return;S.yr=y;if(L.event&&y>=L.event.yr)S.dry=true;ngRender();}
    S.busy=false;return eeCheck();
  }
  if(L.kind==='flower'){
    S.res=eeFlower(L,S.d);S.shown={};
    if(ngT())return eeCheck();
    S.busy=true;S.fly={};ngRender();
    const order=['bee','hum','moth'];
    for(const p of order){
      if(p==='moth'){S.night=true;if(anim)await eeWait(500);if(!alive())return;}
      S.fly[p]={t:0,stay:S.res.vis[p]>=4};
      for(let f=1;f<=24;f++){if(anim)await eeWait(55);if(!alive())return;S.fly[p].t=f/24;if(f===24)S.shown[p]=S.res.vis[p];eeStatic(G);if(f===24)ngRender();}
      if(anim)await eeWait(250);
      S.fly[p].t=0;
    }
    if(!alive())return;S.fly=null;S.busy=false;S.night=S.d.open==='night';return eeCheck();
  }
  if(L.kind==='seed'){
    S.res=eeSeed(L,S.d);if(ngT())return eeCheck();
    S.busy=true;S.anim=0;ngRender();
    for(let f=1;f<=30;f++){if(anim)await eeWait(50);if(!alive())return;S.anim=f/30;eeStatic(G);}
    S.busy=false;return eeCheck();
  }
  S.res=L.plans?eeDesign(L,L.plans.A.acts):eeDesign(L,S.acts);S.run=true;
  if(ngT())return eeCheck();
  S.busy=true;S.anim=0;ngRender();
  for(let f=1;f<=20;f++){if(anim)await eeWait(90);if(!alive())return;S.anim=f/20;eeStatic(G);}
  S.busy=false;return eeCheck();
}
function eeCheck(){
  const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));
  let design=true,pred=true,frac=1;
  if(L.kind==='pop'){
    const R=S.res,lim=(L.event?R.c2:R.c1).lim,limName=id=>L.res.find(r=>r.id===id).label;
    if(L.goal){
      design=R.fin>=L.goal.n;pred=Math.abs(S.pred-R.fin)<=eeTol(R.fin);
      say(design,design?`**${R.fin} ${L.who}**: you reached the goal of ${L.goal.n}.`:`**${R.fin} ${L.who}**, short of ${L.goal.n}. **${limName(R.c1.lim)}** ran out first: enough for only ${R.c1.K}. Only a fix for that resource raises the limit.`);
      if(R.stock)say(false,`The 40 hatchery trout made the count jump in year 1, then it fell back. Adding animals doesn’t add food, water or shelter.`);
      say(pred,pred?`Your prediction (${S.pred}) was close.`:`You predicted ${S.pred}. The stream leveled off at ${R.fin}, the number its ${limName(R.c1.lim).toLowerCase()} can support.`);
      frac=(design+pred)/2;
    }else{
      const parts=[];
      if(L.ask.lim){const ok=S.lim===R.c1.lim;parts.push(ok);S.mark=Object.assign(S.mark||{},{lim:ok?'ok':'no'});
        say(ok,ok?`**${limName(R.c1.lim)}** runs out first: enough for ${R.c1.K} ${L.who}.`:L.mis[S.lim]||`**${limName(R.c1.lim)}** runs out first.`);}
      if(L.ask.K){const ok=Math.abs(S.pred-R.c1.K)<=eeTol(R.c1.K);parts.push(ok);S.mark=Object.assign(S.mark||{},{K:ok?'ok':'no'});
        say(ok,ok?`It leveled off at **${R.fin}**. Your prediction (${S.pred}) was close.`:`It leveled off at **${R.fin}**, not ${S.pred}. The limit is the smallest “enough for” number.`);}
      if(L.ask.shape){const ok=S.shape==='drop';parts.push(ok);S.mark=Object.assign(S.mark||{},{shape:ok?'ok':'no'});
        say(ok,ok?`The herd leveled off at ${R.c1.K}, then dropped to about ${R.c2.K} in the drought.`:L.mis[S.shape]);}
      if(L.ask.limAfter){const ok=S.lim===lim;parts.push(ok);S.mark=Object.assign(S.mark||{},{lim:ok?'ok':'no'});
        say(ok,ok?`In the drought, **${limName(lim)}** became the limit: enough for ${R.c2.K}. Before, it was ${limName(R.c1.lim).toLowerCase()}.`:`In the drought, **${limName(lim)}** limits the herd: 1,000 ÷ 20 = 50 deer. Food still feeds 90.`);}
      design=parts.every(Boolean);pred=true;frac=parts.filter(Boolean).length/parts.length;
    }
  }else if(L.kind==='flower'){
    const R=S.res,P=EE_POL[L.goal.p];design=R.ok;
    const topOk=S.top===R.top,whyOk=S.why==='fit';pred=topOk&&whyOk;S.mark={top:topOk?'ok':'no',why:whyOk?'ok':'no'};
    say(design,design?`**${P.n}: ${R.vis[L.goal.p]} visits** and ${R.seeds} seeds. Your flower fits it.`:`**${P.n}: ${R.vis[L.goal.p]} visits**, short of ${L.goal.n}.`);
    if(!design)eeWhy(L,S.d).forEach(t=>say(false,t));
    say(topOk,topOk?`You predicted the top visitor.`:R.top==='none'?'No pollinator visited much.':`The top visitor was the **${EE_POL[R.top].n}**, not the ${EE_POL[S.top].n}.`);
    say(whyOk,whyOk?'Right reason: flower traits match what the pollinator can see, smell and reach.':L.wmis[S.why]);
    frac=(design+topOk+whyOk)/3;
  }else if(L.kind==='seed'){
    const R=S.res;design=R.ok;const topOk=S.top===R.carry&&(R.carry!=='bird'||R.dist>100),whyOk=S.why==='eat';pred=topOk&&whyOk;S.mark={top:topOk?'ok':'no',why:whyOk?'ok':'no'};
    say(design,design?`**Seeds reached the hillside.** ${R.note}`:`**The seeds didn’t reach the hillside.** ${R.note}`);
    say(topOk,topOk?'You predicted the carrier.':`The seeds were carried by **${EE_CARRY[R.carry][0].toLowerCase()}**${R.dist<100?', but only a short way':''}.`);
    say(whyOk,whyOk?'Right: fruit is a trade. The bird gets food, and the plant gets its seeds carried.':L.wmis[S.why]);
    frac=(design+topOk+whyOk)/3;
  }else if(L.plans){
    const A=eeDesign(L,L.plans.A.acts),B=eeDesign(L,L.plans.B.acts),ans=A.all&&B.all?'both':A.all?'A':B.all?'B':'neither';
    const pOk=S.top===ans,mOk=S.why===L.ans.miss;S.mark={top:pOk?'ok':'no',why:mOk?'ok':'no'};design=pOk&&mOk;
    say(pOk,pOk?`**Plan B meets every goal.** It cuts the fertilizer that feeds the algae.`:`**Plan B meets every goal**, not ${S.top==='both'?'both':S.top==='neither'?'neither':'Plan '+S.top}. It fixes what feeds the algae.`);
    say(mOk,mOk?`Plan A misses **fish species** (${A.v.sp} of ${L.met[0].goal}). The chemical kills algae, but rotting algae use up oxygen.`:`Plan A clears the water, but misses **fish species** (${A.v.sp} of ${L.met[0].goal}): rotting algae use up the oxygen fish need.`);
    frac=(pOk+mOk)/2;
  }else{
    const R=S.res,m=L.met[0];design=R.all;pred=Math.abs(S.pred-R.v[m.k])<=2;
    L.met.forEach(M=>{const ok=R.ok[M.k],by=R.by[M.k];
      say(ok,ok?`**${M.n}: ${R.v[M.k]}** (goal ${M.goal}).`:`**${M.n}: ${R.v[M.k]}**, goal ${M.goal}. ${by.filter(x=>x[1]<0).length?by.filter(x=>x[1]<0).map((x,i)=>i?x[0].toLowerCase():x[0]).join(' and ')+' pulled it down.':'Nothing you chose raised it enough.'}`);});
    say(pred,pred?`Your prediction (${S.pred}) was close.`:`You predicted ${S.pred} ${m.n.toLowerCase()}. It came to ${R.v[m.k]}.`);
    frac=((design?1:0)+(pred?1:0))/2;
  }
  if(ngT())return ngTDone(frac);
  G.tries++;
  if(design){
    const extra=pred?0:1;G.detail={mistakes:G.miss,prediction:pred?'close':'off'};
    S.msg=['ok',lines];fx.pop({icon:'sprout',text:'It worked!',kind:'great'});ngRender();
    ngWin(ngStars(G.miss+extra,0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your prediction was off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'sprout',text:'Not yet. Read why.',kind:'oops'});ngRender();
  ngSay('Read the ✗ lines, change your plan or prediction, then run it again.','alert','.eeright');
}

/* ---------------- definition ---------------- */
ngDef({key:'ecoeng',name:'Ecosystem Engineer',ic:'sprout',std:'MS-LS2-1 · LS1-4 · LS2-5',subj:'life',cap3:true,wide:true,winDelay:900,
  short:'Find what limits a population, design flowers for pollinators, and restore a damaged habitat on a budget.',
  menuDesc:'Read habitat data to predict where a population stops growing. Design flowers and fruit for the animals that carry pollen and seeds. Then restore a riverbank, a farm and a lake within a budget, and check every goal.',
  intro:'You run the habitat. **Predict** first: what runs out, who visits, or how many species return. Then **run** it and see if you were right.',
  how:['**Read** the data: supply, and what one animal needs.','**Design** a fix, a flower or a plan within the budget. **Predict**, then **run**.','A missed goal is a mistake, and a far-off prediction costs a star. No mistakes earns 3 stars.'],
  levels:EE_LEVELS,packs:EE_PACKS,
  cheer:['Habitat saved!','Great engineering!','The ecosystem thanks you!'],
  thumb:()=>ngWrap('ee','#2f7a4a',`<rect width="320" height="180" fill="#bfe6ff"/><path d="M0 90q80-30 160-8t160-6V180H0z" fill="#7cc46a"/><path d="M0 112q90-20 180-2t140-4V180H0z" fill="#4f9a40"/>
    <circle cx="276" cy="34" r="18" fill="#fff2a8"/><g transform="translate(64 150) scale(.5)">${RP_SPR.rabbit('eet1')}</g><g transform="translate(112 156) scale(.4) translate(100 0) scale(-1 1)">${RP_SPR.rabbit('eet2')}</g>
    <g transform="translate(190 130)"><path d="M0 40q-4-30 2-60" stroke="#3f8a3a" stroke-width="4" fill="none"/>${[0,60,120,180,240,300].map(a=>`<ellipse cx="2" cy="-38" rx="9" ry="16" fill="#e23b4a" stroke="#8a1a2a" stroke-width="1.5" transform="rotate(${a} 2 -20)"/>`).join('')}<circle cx="2" cy="-20" r="8" fill="#ffb21f"/></g>
    <g transform="translate(222 70) scale(.42)">${RP_SPR.bee('eet3')}</g>
    <rect x="236" y="104" width="72" height="48" rx="6" fill="#fff" opacity=".9"/><path d="M242 146c14 0 14-30 30-34s18-2 30-2" stroke="#2153d6" stroke-width="3" fill="none"/><path d="M242 112h60" stroke="#1f9d55" stroke-width="1.5" stroke-dasharray="4 3"/>`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='pop'?'paw':L.kind==='design'?'leaf':'sprout')),
  start(G){const L=G.L;
    const base={res:null,mark:null,msg:null,busy:false,svg:null,yr:0,anim:null,dry:false,night:false,fly:null,run:false,pred:null,lim:null,shape:null,top:null,why:null,acts:[]};
    if(L.kind==='flower')base.d={color:'green',shape:'bowl',scent:'none',open:'day',guides:'no',nectar:'norm'};
    if(L.kind==='seed')base.d={fruit:'wings',fcol:'green'};
    G.st=base;},
  hud(G){const L=G.L;return {label:'Mistakes',val:G.miss,target:L.kind==='pop'&&!L.goal?'3 ★ = every prediction right the first time':'3 ★ = goal met first try, prediction right'};},
  render(G,main,side){
    const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'eemain'},h('div',{class:'eeleft'},eeBuild(G)),h('div',{class:'eeright'},eeRight(G),S.msg?h('div',{class:'ppmsg eemsg '+S.msg[0]},...S.msg[1]):null)));
    else{eeStatic(G);const R=main.querySelector('.eeright');if(R)ngRC(R,eeRight(G),S.msg?h('div',{class:'ppmsg eemsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...eeSide(G));
    if(S.msg||S.busy||G.done)return;const L=G.L;
    if(L.kind==='pop'){
      if(L.acts&&!S.acts.length)ngSay('**Step 1:** Read the habitat data. Then pick fixes that raise the resource that runs out first.',null,'.eeacts2');
      else if(L.ask&&(L.ask.lim||L.ask.limAfter)&&!S.lim)ngSay(L.event?'**Step 1:** Read the data. In year 7 the creek shrinks. Predict the graph, and which resource limits the herd in the drought.':'**Step 1:** For each resource, compare the supply with what one rabbit needs. Which runs out first?',null,'.eeright');
      else if(L.ask&&L.ask.shape&&!S.shape)ngSay('**Step 2:** Pick the shape you think the graph will make.',null,'#ngSide .sfq');
      else if(S.pred==null&&(L.ask&&L.ask.K||L.goal))ngSay(`**Step 2:** Drag the slider to predict how many ${L.who} there will be.`,null,'.eeslide');
      else ngSay(`**Step 3:** Press **Run ${L.yrs} years** and watch the graph.`,null,'#ngSide .btn.good');
    }else if(L.kind==='flower'||L.kind==='seed'){
      if(!S.top)ngSay(L.kind==='flower'?`**Step 1:** Design a flower for the **${EE_POL[L.goal.p].n}**. Each trait costs energy. Then predict who will visit.`:'**Step 1:** Pick a fruit and a color. Then predict who will carry the seeds.',null,'.eetraits');
      else if(!S.why)ngSay('**Step 2:** Predict **why**. Pick the reason.',null,'#ngSide .eegrid2');
      else ngSay(`**Step 3:** Press **${L.kind==='flower'?'Grow for a season':'Run the season'}**.`,null,'#ngSide .btn.good');
    }else if(L.plans){
      if(!S.top)ngSay('**Step 1:** Read both plans on the right. Which one meets every goal?',null,'.eeright');
      else if(!S.why)ngSay('**Step 2:** Which goal will Plan A miss?',null,'#ngSide .eegrid2');
      else ngSay('**Step 3:** Press **Run both plans**.',null,'#ngSide .btn.good');
    }else{
      if(!S.acts.length)ngSay('**Step 1:** Choose actions within the budget. Read what each one does.',null,'.eeacts2');
      else if(S.pred==null)ngSay(`**Step 2:** Predict the **${L.met[0].n.toLowerCase()}** after 5 years.`,null,'.eeslide');
      else ngSay('**Step 3:** Press **Run 5 years**.',null,'#ngSide .btn.good');
    }
  },
  hints(G){const L=G.L,sol=eeSolve(L);
    if(L.kind==='pop'&&!L.goal){
      const c1=eeCaps(L,[]);
      if(L.event){const c2=eeCaps(L,[],L.res.map(r=>r.id===L.event.res?Object.assign({},r,{sup:L.event.sup}):r));
        return [L.clue,'Divide each supply by what one deer needs. Do it again for water after the drought.',`Before: food is enough for **${c1.K}**. After: water is enough for **${c2.K}**. The graph levels off at ${c1.K}, then **drops** to about ${c2.K}, limited by **water**.`];}
      return [L.clue,'For each resource, divide the supply by what one animal needs. That number is how many it can support.',
        `${L.res.map(R=>`${R.label.split(' (')[0]}: ${R.sup.toLocaleString('en-US')} ÷ ${R.need} = ${c1.caps[R.id]}`).join('. ')}. The smallest wins: about **${c1.K}**, limited by **${L.res.find(r=>r.id===c1.lim).label.toLowerCase()}**.`];}
    if(L.kind==='pop')return [L.clue,'Divide each supply by what one trout needs. Hiding spots: 30 ÷ 1 = 30. That is the limit right now.',
      `Choose **${sol.s.map(k=>L.acts[k].n).join('** and **')}** (${eeMoney(sol.c)}). The stream then supports about **${sol.fin}** trout.`];
    if(L.kind==='flower'){const T=EE_TR.map(t=>t.o.find(o=>o[0]===sol.d[t.k])[1]);
      return [L.clue,L.goal.p==='hum'?'Hummingbirds see red well, have long thin beaks, and can’t smell much. Don’t pay for what they can’t use.':'Moths fly at night, follow strong smells, and sip with a very long tongue. Pale petals show up in moonlight.',
        `A flower that works: **${EE_TR.map((t,i)=>t.n+': '+T[i]).join(', ')}**. The ${EE_POL[L.goal.p].n.toLowerCase()} visits it most, because its traits match how the animal sees and feeds.`];}
    if(L.kind==='seed')return [L.clue,'Wind and deer stop at the river. Squirrels bury nuts close by. Birds fly far, and they eat bright fruit.',
      'Make a **juicy berry** and color it **bright red**. Birds eat it and drop the seeds on the hillside. That is a bird, because birds eat fruit and drop the seeds far away.'];
    if(L.plans)return [L.clue,'Plan A treats the algae. Plan B stops the fertilizer that feeds it. Which one is more likely to bring fish back?',
      '**Plan B** meets every goal. **Plan A** clears the water but misses **fish species**, because rotting algae use up oxygen.'];
    return [L.clue,'Read each action. Which ones help more than one goal at once? Which ones hurt a goal?',
      `One plan that works: **${sol.s.map(k=>L.acts[k].n.toLowerCase()).join('**, **')}** (${eeMoney(sol.cost)}). About **${sol.sp}** ${L.met[0].n.toLowerCase()}.`];},
  onHint(G){}
});

SC_BANK.push(
SQ('ee1','ecoeng','A meadow has food for 60 rabbits, water for 200 and burrows for 80. How many rabbits can it support, and why?',[
 [['60','sixty'],'You found 60. Great!',['Which resource runs out first?','The food, at 60 rabbits.','Say "...about 60 rabbits..."']],
 [['food','grass','clover'],'You named the food. Excellent!',['What runs out first?','The food.','Say "...because the food runs out first."']],
 [['limit*','run* out','first','smallest','least'],'You explained the limit. Great!',['Why doesn’t the water matter here?','The food runs out before the water does.','Say "...the food runs out first, so it limits the population."']]],
 'About 60 rabbits, because the food runs out first, so food is the limiting resource.','The meadow can support...'),
SQ('ee2','ecoeng','Why are many hummingbird flowers red with a long tube?',[
 [['red','see','color'],'You explained the color. Great!',['What color do hummingbirds see best?','Red.','Say "...hummingbirds see red well..."']],
 [['beak','tongue','tube','long'],'You explained the shape. Excellent!',['What part of the bird fits in a long tube?','Its long beak.','Say "...the long tube fits its long beak..."']],
 [['pollen','pollinat*','seed*','reproduc*'],'You explained why it helps the plant. Great!',['What does the bird carry to the next flower?','Pollen.','Say "...so the bird carries pollen to other flowers."']]],
 'Hummingbirds see red well and have long beaks that fit a long tube, so they visit and carry pollen to other flowers.','Hummingbird flowers are red with long tubes because...'),
SQ('ee3','ecoeng','Why is planting native willows along a river a better fix than a concrete wall?',[
 [['root*','soil','erosion','hold*'],'You explained how roots stop erosion. Great!',['How do willows keep the bank from washing away?','Their roots hold the soil.','Say "...the roots hold the soil..."']],
 [['habitat','home*','species','animal*','biodiversity','live'],'You explained the habitat. Excellent!',['What do willows give that concrete doesn’t?','Homes and food for animals.','Say "...and give animals a habitat..."']]],
 'Willow roots hold the soil to stop erosion, and the plants give animals a habitat, so biodiversity goes up. A concrete wall has no habitat.','Willows are better because...')
);
