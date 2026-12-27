/* ================= LIFE 9: BREEDER'S CHOICE (MS-LS1-5, LS3-1, LS4-5) =================
   "Genes set the range. The world decides the rest. People can steer it."

   GROW (LS1-5): a greenhouse. Students pick seeds (genes) and set light, water, fertilizer, space
     or soil. They PREDICT the harvest (a slider) or the flower color, then grow 8 weeks. Genes set
     the most a plant can reach; the environment decides how close it gets. Hydrangeas show the same
     plant turning blue or pink from the soil alone.
   GENE (LS3-1): a real DNA strip, read 3 letters at a time with the real genetic code. Students
     make or compare mutations and PREDICT the protein (the same, changed, or cut short) and the
     trait. The ribosome builds the bead chain; a broken key spot means no pigment. The same white-
     fur mutation is then tested in snow and in a dark forest: harmful or helpful depends on where.
   SELECT (LS4-5): breed corn and guide dogs toward a goal over generations. Before every
     generation, PREDICT the offspring average. Trained dogs look calm, but training isn't passed
     on. The last level matches goals to selective breeding or genetic engineering.

   Pre/Post-Test (levels 2, 5, 8): one try, scored on the design and the predictions. No timers. */

SUBJ_GAMES.life.push('breeder');SUBJ_OF.breeder='life';
Object.assign(ART.P,{dna:'<path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12s10 6 10 6"/><path d="M8.5 7h7M8.5 17h7M10 12h4"/>'});

const BX_W=760,BX_H=420;
/* seeded random, so a level plays the same for everyone and in tests */
function bxRng(seed){let a=seed>>>0;return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function bxNorm(r){let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}

/* ---------------- the real genetic code (DNA coding strand) ---------------- */
const BX_B='TCAG',BX_AA='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const bxAA=c=>BX_AA[BX_B.indexOf(c[0])*16+BX_B.indexOf(c[1])*4+BX_B.indexOf(c[2])];
const BX_AAN={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly','*':'STOP'};
const BX_AAC=a=>a==='*'?'#24324e':'FLIMVWA'.includes(a)?'#f2b13a':'KRH'.includes(a)?'#4a7dff':'DE'.includes(a)?'#e5484d':'#3fc07c';
const BX_BC={A:'#3fc07c',T:'#e5484d',C:'#4a7dff',G:'#f2b13a'};
function bxProt(dna){const out=[];for(let i=0;i+3<=dna.length;i+=3){const a=bxAA(dna.slice(i,i+3));out.push(a);if(a==='*')break;}return out;}
/* compare a protein to the working one: same, changed (key spot or not), or cut short */
function bxJudge(L,dna){
  const ref=bxProt(L.dna),p=bxProt(dna);
  if(p.join('')===ref.join(''))return {kind:'same',works:true,p};
  const stop=p.indexOf('*');if(stop>=0&&stop<ref.length-1)return {kind:'short',works:false,p,at:stop};
  const diff=p.findIndex((a,i)=>a!==ref[i]),key=L.key.includes(diff);
  return {kind:'changed',works:!key,key,p,at:diff};
}

/* ---------------- greenhouse models (LS1-5) ---------------- */
const BX_PUMP={seed:{giant:['Giant Atlantic seeds',8,600],field:['Field pumpkin seeds',1,25]},
  water:{low:['A little',0,.5],right:['Deep, every few days',2,1],flood:['Flood it daily',4,.45]},
  fert:{none:['None',0,.55],some:['Compost',4,1],lots:['Lots of chemical fertilizer',8,.7]},
  space:{crowd:['Crowded',0,.5],roomy:['Roomy, 1 vine per patch',6,1]}};
const BX_PART={seed:'Seeds',water:'Water',fert:'Fertilizer',space:'Space'};
function bxPump(d){const v=BX_PUMP;const kg=v.seed[d.seed][2]*v.water[d.water][2]*v.fert[d.fert][2]*v.space[d.space][2];
  return {lb:Math.round(kg),cost:Object.keys(v).reduce((a,k)=>a+v[k][d[k]][1],0)};}
const BX_HYD={vari:{big:['Bigleaf hydrangea',0],white:['White ‘Annabelle’',0]},soil:{lime:['Add lime (less acid)',2],none:['Leave the soil',0],sulfur:['Add sulfur (more acid)',2]}};
const bxHyd=d=>d.vari==='white'?'white':d.soil==='sulfur'?'blue':d.soil==='lime'?'pink':'purple';
const BX_HCOL={blue:'#5a7dff',pink:'#ff7ab8',purple:'#a070e8',white:'#f4f4fb'};

/* ---------------- breeding models (LS4-5) ---------------- */
function bxTrain(L,pop){if(!L.train)return pop;[...pop].sort((a,b)=>a.g-b.g).slice(0,2).forEach(d=>{d.tr=true;d.ph=Math.min(L.max,Math.round((d.ph+L.train)*10)/10);});return pop;}
function bxPopStart(L){const r=bxRng(L.seed),out=[];for(let i=0;i<L.n;i++){const g=L.g0+bxNorm(r)*L.sd;
  out.push({id:i,g,tr:false,ph:Math.max(L.min,Math.min(L.max,Math.round((g+bxNorm(r)*L.noise)*10)/10))});}return bxTrain(L,out);}
function bxBreed(L,pop,picks,gen){
  const r=bxRng(L.seed*31+gen*977+picks.reduce((a,i)=>a*7+i,1)),par=picks.map(i=>pop[i]),mg=par.reduce((a,d)=>a+d.g,0)/par.length,out=[];
  for(let i=0;i<L.n;i++){const g=mg+bxNorm(r)*L.osd;out.push({id:i,g,tr:false,ph:Math.max(L.min,Math.min(L.max,Math.round((g+bxNorm(r)*L.noise)*10)/10))});}
  return bxTrain(L,out);}
/* the average that counts: what the genes give (training taken off) */
const bxAvg=(p,L)=>Math.round(p.reduce((a,d)=>a+d.ph-(d.tr?L.train||0:0),0)/p.length*10)/10;

/* ---------------- levels ---------------- */
const BX_LEVELS=[
  /* Pack 1: Genes and environment (LS1-5) */
  {name:'Twin seeds',kind:'twin',
   pots:[{n:'Pot A',light:12,lab:'Sunny window, 12 hours of light'},{n:'Pot B',light:3,lab:'Shady corner, 3 hours of light'}],
   q:{t:'Which plant will make more beans?',o:[['A','Pot A'],['B','Pot B'],['same','About the same']]},
   whyq:[['env','They have the same genes, so the light makes the difference'],['genes','Pot A got better genes from the parent'],['same','Same genes means they grow the same'],['luck','It’s random luck']],
   wmis:{genes:'Both seeds came from the same parent plant line: their genes for growth are the same. Only the light is different.',same:'Genes set what a plant can do. The environment decides how much of it happens. Less light means less food made.',luck:'Light is the change here. Plants use light to make the sugar they grow from.'},
   story:'Two bean seeds come from the same parent plant, so they have the same genes. One pot gets sun, one gets shade. Predict the harvest.',
   clue:'Plants make their own food from light. What happens with only 3 hours of it?',
   fact:'Identical twins have the same genes, but they can still grow to different heights if they eat differently or get sick. Genes and environment both matter.'},
  {name:'Prize pumpkin',kind:'pump',goal:300,budget:20,
   story:'The county fair prize goes to a pumpkin of 300 lb or more. Spend up to $20 on seeds and care, then predict the weight.',
   clue:'Genes set the biggest a pumpkin can get. Care decides how close it comes.',
   fact:'Giant Atlantic pumpkins can pass 2,000 lb with expert care. Field pumpkin seeds never get close, whatever the care, because their genes set a smaller limit.'},
  {name:'Wedding blue',kind:'hyd',goal:'blue',budget:2,
   story:'A couple wants blue flowers for their garden wedding. Choose the plant and the soil treatment, then predict the flower color.',
   clue:'Some hydrangea colors depend on the soil. Others are set by the plant’s genes alone.',
   fact:'Bigleaf hydrangeas turn blue when acid soil lets them take up aluminum, and pink when the soil is less acid. White kinds stay white anywhere.'},
  /* Pack 2: Mutations (LS3-1) */
  {name:'Silent change',kind:'gene',sub:'edit',org:'beetle',dna:'ATGGGCTTTTGCCATAAATAA',key:[2,3],
   q:{t:'What will happen to the protein?',o:[['same','It stays the same'],['changed','One amino acid changes'],['short','It gets cut short']]},
   goal:'same',
   story:'This gene tells a beetle’s cells how to build a green pigment protein. Change ONE letter so the protein comes out exactly the same.',
   clue:'The DNA is read 3 letters at a time. Some different 3-letter codes stand for the same amino acid.',
   fact:'Many mutations are silent. The genetic code has 64 three-letter codes but only 20 amino acids, so several codes mean the same thing.'},
  {name:'The white mouse',kind:'gene',sub:'pick',org:'mouse',dna:'ATGGGCTTTTGCCATAAATAA',key:[2,3],
   muts:{a:{n:'Mutation A',at:5,to:'A',d:'GGC → GGA in the 2nd code'},b:{n:'Mutation B',at:16,to:'G',d:'AAA → AGA in the 6th code'},c:{n:'Mutation C',at:11,to:'A',d:'TGC → TGA in the 4th code'}},
   q:{t:'Which mutation made the white mouse?',o:[['a','Mutation A'],['b','Mutation B'],['c','Mutation C']]},ans:'c',
   q2:{t:'What did that mutation do to the pigment protein?',o:[['short','Cut it short, so it can’t work'],['same','Nothing. It’s the same protein'],['more','Made more pigment']]},ans2:'short',
   story:'Two brown mice had a white baby. Its pigment gene has one of these three mutations. Predict which one made it white.',
   clue:'A protein only works if its key spot is built right. A STOP code ends the protein early.',
   fact:'White lab mice carry a mutation that stops their pigment protein from working. One letter can change a whole trait.'},
  {name:'Snow or forest',kind:'habitat',org:'mouse',
   hab:{snow:{n:'Snowy field',bg:'#eef4fb'},forest:{n:'Dark forest floor',bg:'#4a3a2a'}},
   ans:{snow:'help',forest:'harm'},
   opts:[['help','Helpful'],['harm','Harmful'],['neutral','Neither']],
   story:'The same white-fur mutation shows up in two mouse populations. Hawks hunt both. Predict whether the mutation helps or harms in each place.',
   clue:'A hawk hunts what it can see. Which mice blend in where?',
   fact:'Whether a mutation is harmful, helpful or neutral depends on the environment. Snowshoe hares turn white in winter for the same reason.'},
  /* Pack 3: People choose (LS4-5) */
  {name:'Longer corn',kind:'sel',who:'corn',unit:'cm',trait:'Ear length',n:12,pick:3,gens:5,goal:22,seed:11,g0:16,sd:2.6,osd:1.6,noise:.8,min:6,max:34,
   story:'Farmers want longer ears of corn. Each generation, pick 3 plants to be the parents. Get the average to 22 cm within 5 rounds of breeding.',
   clue:'Offspring tend to be like their parents. Which plants should pass on their genes?',
   fact:'Corn was bred from a wild grass called teosinte, whose “ears” were about 2 cm long. Thousands of years of choosing the best plants made modern corn.'},
  {name:'Calm guide dogs',kind:'sel',who:'dogs',unit:'',trait:'Calm score',n:8,pick:2,gens:3,goal:7,seed:5,g0:4.6,sd:1.2,osd:.6,noise:.4,min:1,max:10,train:4,
   story:'A guide dog school wants calmer puppies. Pick 2 parents each generation. Reach an average calm score of 7 within 3 rounds of breeding. Some dogs had extra training.',
   clue:'Training changes how a dog acts, but it doesn’t change its genes. Puppies get genes, not training.',
   fact:'Guide dog schools breed from dogs whose calm temper comes from their genes and check their puppies for generations.'},
  {name:'Pick the method',kind:'method',
   goals:[{id:'straw',n:'Sweeter strawberries',d:'Some strawberry plants already make sweeter fruit than others.',ans:'breed'},
     {id:'rice',n:'Rice with vitamin A',d:'No rice plant makes vitamin A in its grains. Corn and daffodils have the genes for it.',ans:'gene'},
     {id:'corn',n:'Corn that caterpillars can’t eat',d:'A soil bacterium has a gene for a protein that is toxic to caterpillars but safe for people.',ans:'gene'}],
   why:{straw:{gene:'Engineering could work, but the trait already varies in strawberries. Choosing the sweetest plants for a few generations does it.',breed:'The trait already varies, so breeding the sweetest plants works.'},
     rice:{breed:'Breeding can only choose traits that already vary. No rice plant has the vitamin A gene, so there is nothing to choose from.',gene:'Genetic engineering moves the gene from another plant into rice.'},
     corn:{breed:'No corn plant has this gene. Only engineering can add a gene from a bacterium.',gene:'Engineers add the bacterium’s gene to the corn.'}},
   story:'Match each goal to selective breeding or genetic engineering. Then run the plans and see how long each takes.',
   clue:'Selective breeding works with traits a species already has. Genetic engineering can move a gene from another living thing.',
   fact:'“Golden Rice” was engineered with genes from corn and a bacterium so its grains make beta-carotene, which the body turns into vitamin A.'}
];
const BX_PACKS={0:'Genes and environment · LS1-5',3:'Mutations · LS3-1',6:'People choose · LS4-5'};

/* ---------------- art ---------------- */
function bxHouse(){return `<defs><linearGradient id="bxsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8ff"/><stop offset="1" stop-color="#eaf8ff"/></linearGradient><linearGradient id="bxbench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07a4a"/><stop offset="1" stop-color="#7a4e2a"/></linearGradient></defs>
  <rect width="${BX_W}" height="${BX_H}" fill="url(#bxsky)"/><image href="art/sky-day.webp" x="0" y="0" width="${BX_W}" height="330" preserveAspectRatio="xMidYMid slice" opacity=".8"/><image href="art/hills-far.webp" x="0" y="200" width="${BX_W}" height="140" preserveAspectRatio="none" opacity=".75"/><path d="M0 120L380 20 760 120V420H0z" fill="#e8f6ff" opacity=".42"/>
  <g stroke="#9fc4dc" stroke-width="5" fill="none"><path d="M0 120L380 20 760 120"/>${[95,190,285,475,570,665].map(x=>`<path d="M${x} ${x<380?120-x*.26:120-(760-x)*.26}V330"/>`).join('')}<path d="M380 20V330"/><path d="M0 220H760"/></g>
  <g fill="#fff" opacity=".35"><path d="M120 60l40-10-60 120-30 6z"/><path d="M520 60l40 10-30 110-30-6z"/></g>
  <rect x="0" y="330" width="${BX_W}" height="18" fill="url(#bxbench)"/>${RK.tex([0,330,BX_W,18],'wood',.8)}<rect x="0" y="330" width="${BX_W}" height="3" fill="#e0b080" opacity=".6"/><rect x="0" y="348" width="${BX_W}" height="72" fill="#5a6a54"/>${RK.tex([0,348,BX_W,72],'concrete',.6)}<rect x="0" y="348" width="${BX_W}" height="14" fill="#000" opacity=".18"/><g fill="#4a3a28">${[40,300,460,720].map(x=>`<rect x="${x}" y="348" width="14" height="72"/>`+RK.tex([x,348,14,72],'wood',.6)).join('')}</g>`;}
function bxPot(x,lab){return `<g transform="translate(${x} 330)">${RK.shadow(0,0,46,5,.7)}<path d="M-42 -44h84l-10 44h-64z" fill="#c8643a" stroke="#7a3a1a" stroke-width="1.6"/>${RK.tex('M-42 -44h84l-10 44h-64z','grain',.8)}<path d="M-42 -44h84l-10 44h-64z" fill="url(#rk-cyl)" opacity=".8"/><rect x="-46" y="-50" width="92" height="12" rx="4" fill="#d8784a" stroke="#7a3a1a" stroke-width="1.6"/><rect x="-46" y="-50" width="92" height="12" rx="4" fill="url(#rk-cyl)" opacity=".7"/><ellipse cx="0" cy="-48" rx="40" ry="5" fill="#4a3020"/><ellipse cx="0" cy="-48" rx="40" ry="5" fill="url(#rk-t-soil)" opacity=".8"/>${lab?`<text y="-16" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${lab}</text>`:''}</g>`;}
function bxBean(x,t,size){/* t 0..1 growth, size 0..1 vigor */
  const H=40+t*200*(.35+.65*size),y0=280,lv=Math.max(1,Math.round(t*7*(.4+.6*size)));let s=`<g transform="translate(${x} 0)"><path d="M0 ${y0}c-6 -${H*.3} 8 -${H*.6} 0 -${H}" stroke="#3f8a3a" stroke-width="${3+size*3}" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<lv;i++){const yy=y0-H*(i+1)/(lv+1),d=i%2?1:-1,sz=10+size*12;s+=`<path d="M0 ${yy}c${d*sz*.6} ${-sz*.8} ${d*sz*1.8} ${-sz*.6} ${d*sz*1.8} 0 ${-d*sz*.6} ${sz*.6} ${-d*sz*1.4} ${sz*.4} ${-d*sz*1.8} 0z" fill="${size>.5?'#58b048':'#9ab858'}" stroke="#2f6a2a" stroke-width="1.5"/>`;}
  if(t>.7){const n=Math.round(size*7*(t-.7)/.3);for(let i=0;i<n;i++){const yy=y0-H*(.3+i*.08),d=i%2?1:-1;s+=`<path d="M${d*6} ${yy}q${d*10} 6 ${d*4} 26" stroke="#5a9a2a" stroke-width="5" fill="none" stroke-linecap="round"/>`;}}
  return s+'</g>';}
function bxPumpkin(x,lb,t){const r=8+Math.sqrt(Math.max(1,lb*t))*4.4;return `<g transform="translate(${x} 330)"><path d="M-160 -4c40-30 80 10 120-14s90 12 140-6 60 10 60 10" stroke="#3f8a3a" stroke-width="5" fill="none"/>
  <g transform="translate(0 ${-r*.8})">${[-.55,-.25,.25,.55,0].map(o=>`<ellipse cx="${o*r}" cy="0" rx="${r*.55}" ry="${r*.8}" fill="${o?'#f08a24':'#ff9a30'}" stroke="#a8520e" stroke-width="2"/>`).join('')}<path d="M0 ${-r*.8}c-2-10 4-16 10-18" stroke="#4a6a2a" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  ${[-120,90].map(o=>`<path d="M${o} -10c-14-22 10-34 22-18 10-16 32-4 18 18z" fill="#58b048" stroke="#2f6a2a" stroke-width="1.5"/>`).join('')}</g>`;}
function bxHydArt(x,col,t){const c=BX_HCOL[col]||'#a070e8',d=Art.shade(c,-.3);let s=`<g transform="translate(${x} 0)"><path d="M0 282v-${40+t*70}M0 260l-40-20M0 250l40-24" stroke="#3f7a3a" stroke-width="5" fill="none"/>`;
  [[-40,240],[40,226],[0,282-40-t*70]].forEach(([cx,cy],k)=>{const R=(14+t*22)*(k===2?1.2:1);for(let i=0;i<14;i++){const a=i*2.4,rr=R*Math.sqrt(i/14);s+=`<g transform="translate(${cx+Math.cos(a)*rr} ${cy+Math.sin(a)*rr*.8})">${[0,90,180,270].map(r=>`<ellipse cx="0" cy="-4" rx="3.4" ry="4.6" fill="${t>.5?c:'#b8d890'}" stroke="${t>.5?d:'#7a9a5a'}" stroke-width=".8" transform="rotate(${r})"/>`).join('')}</g>`;}});
  [[-30,270],[30,272]].forEach(([lx,ly])=>{s+=`<path d="M${lx} ${ly}c${lx>0?16:-16} -14 ${lx>0?36:-36} -8 ${lx>0?40:-40} 6 -14 12 -32 8 -40-6z" fill="#4f9a3a" stroke="#2f6a2a" stroke-width="1.5"/>`;});
  return s+'</g>';}
function bxBeetle(on){const c=on?'#3fae4a':'#e8e2cc',d=on?'#1f6a2a':'#a8a28a';return `<g><ellipse cx="0" cy="8" rx="34" ry="40" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M0 -30V48" stroke="${d}" stroke-width="3"/><circle cx="0" cy="-38" r="16" fill="#2a2a2a"/>
  <g stroke="#2a2a2a" stroke-width="3" stroke-linecap="round">${[-1,1].map(s=>`<path d="M${s*30} -6l${s*16} -10M${s*32} 12l${s*18} 0M${s*28} 30l${s*16} 12M${s*6} -50l${s*8} -14"/>`).join('')}</g><ellipse cx="-12" cy="-6" rx="8" ry="14" fill="#fff" opacity=".25"/></g>`;}
function bxMouse(white,sc){const c=white?'#f6f4ee':'#8a6a4a',d=white?'#b8b2a4':'#4a3a2a';return `<g transform="scale(${sc||1})"><path d="M30 10c24 4 36 14 30 26" stroke="${white?'#e8b8b8':'#c89090'}" stroke-width="3" fill="none"/><ellipse cx="0" cy="8" rx="32" ry="20" fill="${c}" stroke="${d}" stroke-width="2.5"/>
  <circle cx="-26" cy="-8" r="13" fill="${c}" stroke="${d}" stroke-width="2.5"/><circle cx="-24" cy="-20" r="8" fill="${white?'#f8d8d8':'#c8a080'}" stroke="${d}" stroke-width="2"/><circle cx="-34" cy="-8" r="2.4" fill="${white?'#d84a5a':'#111'}"/><circle cx="-42" cy="-4" r="2.4" fill="#e88a9a"/>
  <path d="M-40 -2l-12 -4M-40 0l-12 2" stroke="${d}" stroke-width="1"/></g>`;}
function bxCorn(x,y,len,s,pick){const L=len*3.4;return `<g transform="translate(${x} ${y}) scale(${s})" class="bxsel${pick?' on':''}"><path d="M0 0v-150" stroke="#5a9a2a" stroke-width="6"/>${[-40,-80,-120].map((yy,i)=>`<path d="M0 ${yy}c${i%2?30:-30} -6 ${i%2?50:-50} 10 ${i%2?60:-60} 30" stroke="#6aae3a" stroke-width="5" fill="none"/>`).join('')}
  <g transform="translate(6 -70) rotate(18)"><path d="M0 0c-10 -${L*.5} -8 -${L} 0 -${L} 8 0 10 -${L*.5} 0 -${L}" fill="#f4d04a" stroke="#c89a1a" stroke-width="2"/><path d="M0 0c-14 -${L*.4} -14 -${L*.7} -4 -${L*.95}M0 0c14 -${L*.4} 14 -${L*.7} 4 -${L*.95}" fill="none" stroke="#8ac04a" stroke-width="4"/><path d="M0 -${L}l-4 -10M0 -${L}l4 -12" stroke="#c8a05a" stroke-width="2"/></g></g>`;}

/* ---------------- board ---------------- */
function bxBuild(G){
  const S=G.st,L=G.L,svg=ngSvg(BX_W,BX_H,'','ngsvg bxsvg',"Breeder's lab");S.svg=svg;
  if(L.kind==='sel'&&L.who==='dogs')ppDefs();
  svg.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('[data-pick]');if(n)bxPick(+n.dataset.pick);});
  svg.addEventListener('keydown',e=>{const n=e.target.closest&&e.target.closest('[data-pick]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const k=n.dataset.pick;bxPick(+k);setTimeout(()=>{const m=G.st.svg&&G.st.svg.querySelector(`[data-pick="${k}"]`);if(m)m.focus();},0);}});
  const w=h('div',{class:'bxboard'},svg);bxStatic(G);return w;
}
function bxStatic(G){
  const S=G.st,L=G.L,svg=S.svg;if(!svg)return;let t='';const T=S.t==null?0:S.t;
  if(L.kind==='twin'){t+=bxHouse()+`<g fill="#fff8c8" opacity=".5"><path d="M0 0h200l60 330H0z"/></g><g fill="#2a3a54" opacity=".25"><path d="M480 0h280v330H520z"/></g>`;
    const R=S.res;L.pots.forEach((p,i)=>{const x=i?560:200;t+=bxBean(x,R?T:0,R?R.v[i]:.5)+bxPot(x,p.n)+`<text x="${x}" y="${i?40:40}" text-anchor="middle" font-size="14" font-weight="900" fill="#24324e">${i?'☁ 3 hours of light':'☀ 12 hours of light'}</text>`;
      if(R&&T>=1)t+=`<g transform="translate(${x} 380)"><rect x="-70" y="-16" width="140" height="32" rx="16" fill="#fff"/><text y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#116b3a">${R.g[i]} g of beans</text></g>`;});
    t+=`<text stroke="#fff" stroke-width="3.2" paint-order="stroke" x="380" y="300" text-anchor="middle" font-size="13" font-weight="800" fill="#3a4660">same parent, same genes</text><path d="M260 290h70M430 290h70" stroke="#3a4660" stroke-width="2" stroke-dasharray="4 4"/>`;}
  else if(L.kind==='pump'){t+=bxHouse().replace(/#bfe8ff/,'#cfeeff');const R=S.res;t+=bxPumpkin(380,R?R.lb:BX_PUMP.seed[S.d.seed][2]*.05,R?T:1);
    t+=`<g transform="translate(18 18)"><rect width="250" height="36" rx="10" fill="#0f1d3a" opacity=".84"/><text x="12" y="24" font-size="15" font-weight="900" fill="#fff">Week ${R?Math.round(T*8):0} of 8</text><text x="238" y="24" text-anchor="end" font-size="15" font-weight="900" fill="#ffe066">${R?Math.round(R.lb*T)+' lb':''}</text></g>`;
    if(S.d.space==='crowd')t+=[180,580].map(x=>`<g transform="translate(${x} 316)">${[-.4,0,.4].map(o=>`<ellipse cx="${o*24}" cy="0" rx="14" ry="18" fill="#e88a30" stroke="#a8520e" stroke-width="2"/>`).join('')}</g>`).join('');
    if(S.d.water==='flood')t+=`<ellipse cx="380" cy="344" rx="260" ry="10" fill="#4fa6d8" opacity=".55"/>`;
    t+=`<g transform="translate(${BX_W-18} 18)"><rect x="-160" width="160" height="30" rx="10" fill="#fff" opacity=".9"/><text x="-80" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="#a8520e">Prize line: 300 lb</text></g>`;}
  else if(L.kind==='hyd'){t+=bxHouse();const R=S.res,col=R?R.col:'green';t+=bxHydArt(380,col,R?T:.2)+bxPot(380,'');
    const sc={lime:['#f4f4f4','LIME'],sulfur:['#f2e04a','SULFUR']}[S.d.soil];if(sc)t+=`<g transform="translate(520 300)"><rect x="-26" y="-34" width="52" height="40" rx="5" fill="${sc[0]}" stroke="#8a8a6a" stroke-width="2"/><text y="-9" text-anchor="middle" font-size="11" font-weight="900" fill="#5a5a3a">${sc[1]}</text></g>`;
    t+=`<g transform="translate(200 300)"><rect x="-56" y="-22" width="112" height="30" rx="8" fill="#fff" opacity=".9"/><text y="-2" text-anchor="middle" font-size="12" font-weight="900" fill="#3a4660">${S.d.soil==='sulfur'?'Soil: acid':S.d.soil==='lime'?'Soil: less acid':'Soil: in between'}</text></g>`;}
  else if(L.kind==='gene'){t+=bxGeneArt(G);}
  else if(L.kind==='habitat'){t+=bxHabArt(G);}
  else if(L.kind==='sel'){t+=bxSelArt(G);}
  else t+=bxMethArt(G);
  svg.innerHTML=t;
}
function bxGeneArt(G){
  const S=G.st,L=G.L,dna=S.dna,n=dna.length,cw=33,x0=(BX_W-n*cw)/2;let t=`<rect width="${BX_W}" height="${BX_H}" fill="#0f1d3a"/><rect width="${BX_W}" height="${BX_H}" fill="url(#bxgrid)"/><defs><pattern id="bxgrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern></defs>`;
  t+=`<text x="20" y="30" font-size="13" font-weight="900" fill="#9fb4d8">DNA · the ${L.org==='beetle'?'green pigment':'fur pigment'} gene · read 3 letters at a time</text>`;
  const ref=L.dna;
  for(let i=0;i<n;i++){const c=dna[i],x=x0+i*cw,cod=Math.floor(i/3),chg=c!==ref[i],edit=L.sub==='edit'&&!S.locked;
    t+=`<g ${edit?`data-pick="${i}" class="bxbase${S.sel===i?' on':''}" role="button" tabindex="0" aria-label="Letter ${i+1}: ${c}"`:''} transform="translate(${x} 48)"><rect x="1" y="0" width="${cw-2}" height="40" rx="6" fill="${BX_BC[c]}" stroke="${chg?'#fff':S.sel===i?'#ffe066':'#0f1d3a'}" stroke-width="${chg||S.sel===i?3:1}"/><text x="${cw/2}" y="27" text-anchor="middle" font-size="19" font-weight="900" fill="#0f1d3a">${c}</text></g>`;
    if(i%3===0)t+=`<path d="M${x+2} 96h${cw*3-4}" stroke="${cod%2?'#9fb4d8':'#ffe066'}" stroke-width="3"/><text x="${x+cw*1.5}" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#9fb4d8">code ${cod+1}</text>`;}
  const p=S.res?S.res.p:bxProt(dna),show=S.res?Math.min(p.length,Math.ceil(S.t*p.length+.001)):0;
  t+=`<g transform="translate(0 168)"><text x="20" y="0" font-size="13" font-weight="900" fill="#9fb4d8">Protein (amino acids, built by the ribosome)</text>`;
  for(let i=0;i<show;i++){const a=p[i],x=x0+i*cw*3+cw*1.5,key=L.key.includes(i);
    t+=`<g transform="translate(${x} 34)"><circle r="20" fill="${BX_AAC(a)}" stroke="${key?'#ffe066':'#fff'}" stroke-width="${key?4:2}"/><text y="5" text-anchor="middle" font-size="12" font-weight="900" fill="#0f1d3a">${BX_AAN[a]}</text></g>${i?`<path d="M${x-cw*3+20} 34h${cw*3-40}" stroke="#fff" stroke-width="3"/>`:''}`;}
  t+=`<text x="${x0+L.key[0]*cw*3}" y="72" font-size="11" font-weight="800" fill="#ffe066">★ key spot: must be built right</text></g>`;
  const ok=S.res&&S.t>=1?S.res.works:null;
  t+=`<g transform="translate(600 330)"><circle r="70" fill="#1a2a4a" stroke="#2a3a5e" stroke-width="3"/>${L.org==='beetle'?bxBeetle(ok!==false):bxMouse(ok===false,1.4)}</g>`;
  t+=`<text x="600" y="420" text-anchor="middle" font-size="12" font-weight="900" fill="#9fb4d8"> </text>`;
  if(S.res&&S.t>=1)t+=`<g transform="translate(250 330)"><rect x="-200" y="-34" width="400" height="68" rx="14" fill="${ok?'#e9f9ef':'#fff0f0'}"/><text y="-6" text-anchor="middle" font-size="17" font-weight="900" fill="${ok?'#116b3a':'#8a1f1f'}">${ok?'The pigment protein works':'The pigment protein doesn’t work'}</text><text y="18" text-anchor="middle" font-size="13" font-weight="800" fill="${ok?'#116b3a':'#8a1f1f'}">${L.org==='beetle'?(ok?'The beetle stays green.':'The beetle comes out pale.'):(ok?'The mouse is brown.':'The mouse is white.')}</text></g>`;
  else if(L.sub==='pick')t+=`<g transform="translate(250 330)">${Object.keys(L.muts).map((k,i)=>{const M=L.muts[k];return `<g transform="translate(0 ${i*28-28})"><rect x="-200" y="-12" width="400" height="24" rx="8" fill="${S.view===k?'#2a4a8a':'#1a2a4a'}"/><text x="-188" y="5" font-size="13" font-weight="900" fill="#fff">${M.n}: <tspan fill="#ffe066">${M.d}</tspan></text></g>`;}).join('')}</g>`;
  return t;
}
function bxHabArt(G){
  const S=G.st,L=G.L;let t='';
  ['snow','forest'].forEach((k,i)=>{const x=i*380,H=L.hab[k],R=S.res,T=S.t||0;
    t+=`<g transform="translate(${x} 0)"><rect width="380" height="${BX_H}" fill="${H.bg}"/>`;
    if(k==='snow')t+=`<path d="M0 120q90-30 190-10t190 0V420H0z" fill="#fff"/><g fill="#dfe8f2">${[40,140,260,330].map(xx=>`<path d="M${xx} 140l20-50 20 50z"/>`).join('')}</g>`;
    else t+=`<path d="M0 110q90-20 190 0t190-10V420H0z" fill="#5a4630"/><g fill="#2f4a2a">${[30,120,240,330].map(xx=>`<rect x="${xx}" y="40" width="16" height="90" fill="#3a2a1a"/><circle cx="${xx+8}" cy="40" r="34"/>`).join('')}</g><g fill="#6a5238">${[...Array(16)].map((_,j)=>`<ellipse cx="${(j*61)%370}" cy="${160+(j*47)%240}" rx="12" ry="5"/>`).join('')}</g>`;
    t+=`<text x="190" y="30" text-anchor="middle" font-size="16" font-weight="900" fill="${k==='snow'?'#24324e':'#fff'}">${H.n}</text>`;
    const pop=R?R[k]:{white:5,brown:5};const nW=Math.round(5+(pop.white-5)*T),nB=Math.round(5+(pop.brown-5)*T);
    for(let j=0;j<10;j++){const w=j<5?j<nW:(j-5)<nB,white=j<5;if(!w)continue;const xx=40+(j*71)%300,yy=200+(j*53)%170;t+=`<g transform="translate(${xx} ${yy})">${bxMouse(white,.6)}</g>`;}
    if(R&&T>0&&T<1)t+=`<g transform="translate(${190+Math.sin(T*9)*120} ${80+T*40})"><path d="M-40 0c14-14 28-14 40 0 12-14 26-14 40 0-14 4-26 6-40 4-14 2-26 0-40-4z" fill="#6a4a2a" stroke="#3a2a1a" stroke-width="2"/></g>`;
    if(R&&T>=1)t+=`<g transform="translate(190 396)"><rect x="-150" y="-16" width="300" height="30" rx="12" fill="#fff" opacity=".92"/><text y="5" text-anchor="middle" font-size="13" font-weight="900" fill="#24324e">Survived: ${R[k].white} white · ${R[k].brown} brown</text></g>`;
    t+='</g>';});
  return t+`<path d="M380 0V420" stroke="#24324e" stroke-width="4"/>`;
}
function bxSelArt(G){
  const S=G.st,L=G.L,pop=S.pop,dog=L.who==='dogs';let t='';
  t+=dog?`<rect width="${BX_W}" height="${BX_H}" fill="#e8f4e0"/><image href="art/rp-meadow.webp" width="${BX_W}" height="${BX_H}" preserveAspectRatio="none"/>`
    :`<rect width="${BX_W}" height="${BX_H}" fill="#cfeeff"/><image href="art/sky-day.webp" width="${BX_W}" height="240" preserveAspectRatio="xMidYMid slice"/><path d="M0 170q190-40 380-10t380-6V420H0z" fill="#8a6a3a"/>${RK.tex('M0 170q190-40 380-10t380-6V420H0z','soil',.9)}<path d="M0 200q190-20 380 0t380-4V420H0z" fill="#7a5a2a"/>${RK.tex('M0 200q190-20 380 0t380-4V420H0z','soil',.9)}${[...Array(9)].map((_,i)=>`<path d="M0 ${214+i*24}q190-${14-i} 380 0t380-4" stroke="#5a3e1c" stroke-width="3" fill="none" opacity=".35"/>`).join('')}`;
  t+=`<g transform="translate(16 14)"><rect width="300" height="34" rx="10" fill="#0f1d3a" opacity=".84"/><text x="12" y="23" font-size="15" font-weight="900" fill="#fff">Generation ${S.gen+1}</text><text x="288" y="23" text-anchor="end" font-size="15" font-weight="900" fill="#ffe066">Average ${bxAvg(pop,L)}${L.unit?' '+L.unit:''}</text></g>`;
  t+=`<g transform="translate(${BX_W-16} 14)"><rect x="-200" width="200" height="30" rx="10" fill="#fff" opacity=".92"/><text x="-100" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="#1f6a3a">Goal: average ${L.goal}${L.unit?' '+L.unit:''}</text></g>`;
  const cols=dog?4:6;pop.forEach((d,i)=>{const cx=70+(i%cols)*(dog?180:124),cy=dog?(i<cols?190:330):(i<cols?236:396),on=S.picks.includes(i),lock=S.busy||G.done;
    if(dog){t+=`<g data-pick="${i}" class="bxsel${on?' on':''}" role="button" tabindex="0" aria-label="Dog ${i+1}, calm score ${d.ph}${d.tr?', trained':''}" transform="translate(${cx-50} ${cy-90})"><rect x="-6" y="-4" width="112" height="128" rx="14" fill="${on?'#fff6c8':'#fff'}" stroke="${on?'#e0a01a':'#cfd9ea'}" stroke-width="3" opacity=".95"/>
      <g transform="translate(5 2) scale(.9)">${ppPupArt(['brown','black','grey'][d.id%3],{collar:d.tr?'#2153d6':null})}</g><text x="50" y="104" text-anchor="middle" font-size="14" font-weight="900" fill="#24324e">Calm ${d.ph}</text>${d.tr?`<g transform="translate(78 8)"><rect x="-26" y="-9" width="52" height="18" rx="9" fill="#2153d6"/><text y="4" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">TRAINED</text></g>`:''}</g>`;}
    else t+=`<g data-pick="${i}" role="button" tabindex="0" aria-label="Corn plant ${i+1}, ear ${d.ph} centimeters">${on?`<ellipse cx="${cx}" cy="${cy-52}" rx="42" ry="70" fill="#ffe066" opacity=".45"/>`:''}${bxCorn(cx,cy,d.ph,.66,on)}<rect x="${cx-34}" y="${cy+2}" width="68" height="22" rx="8" fill="${on?'#ffe066':'#fff'}" stroke="#c89a1a" stroke-width="1.5"/><text x="${cx}" y="${cy+18}" text-anchor="middle" font-size="13" font-weight="900" fill="#24324e">${d.ph} cm</text><rect x="${cx-50}" y="${cy-124}" width="100" height="150" fill="transparent"/></g>`;});
  return t;
}
function bxMethArt(G){
  const S=G.st,L=G.L,T=S.t||0;let t=`<rect width="${BX_W}" height="${BX_H}" fill="#f4f8ff"/>`;
  L.goals.forEach((g,i)=>{const y=40+i*126,ch=S.ch[g.id],R=S.res;
    t+=`<g transform="translate(20 ${y})"><rect width="720" height="108" rx="14" fill="#fff" stroke="#d5deee" stroke-width="2"/><text x="18" y="30" font-size="17" font-weight="900" fill="#24324e">${ngEsc(g.n)}</text>`;
    const icon=g.id==='straw'?`<g transform="translate(60 72)"><path d="M0 -22c-22 0-26 20-14 34 8 8 14 10 14 10s6-2 14-10c12-14 8-34-14-34z" fill="#e5484d"/><path d="M-8 -22l8-8 8 8" stroke="#3f8a3a" stroke-width="4" fill="none"/></g>`:g.id==='rice'?`<g transform="translate(60 72)">${[-12,0,12].map(o=>`<ellipse cx="${o}" cy="0" rx="5" ry="10" fill="${R&&T>=1&&ch==='gene'?'#f2c23a':'#f4efe0'}" stroke="#a8a28a" stroke-width="1.5"/>`).join('')}</g>`:`<g transform="translate(60 72)">${bxCorn(0,30,12,.35,false)}</g>`;
    t+=icon;
    if(R){const ok=ch===g.ans,yrs=ch==='breed'?(ok?8:null):(ok?12:12),w=500*Math.min(1,T);
      t+=`<rect x="120" y="58" width="500" height="18" rx="9" fill="#eef2fa"/><rect x="120" y="58" width="${w}" height="18" rx="9" fill="${ok?'#1f9d55':'#e5484d'}"/>`;
      if(T>=1)t+=`<text x="630" y="72" font-size="13" font-weight="900" fill="${ok?'#116b3a':'#b21f2a'}">${ok?`done in ~${yrs} yrs`:'can’t work'}</text>`;}
    else t+=`<text x="120" y="72" font-size="13" font-weight="700" fill="#5a6785">${ngEsc(g.d)}</text>`;
    t+=`<text x="702" y="30" text-anchor="end" font-size="13" font-weight="900" fill="${ch?'#2153d6':'#8a97b4'}">${ch==='breed'?'Selective breeding':ch==='gene'?'Genetic engineering':'choose a method'}</text></g>`;});
  return t;
}

/* ---------------- right column ---------------- */
function bxRight(G){
  const S=G.st,L=G.L,card=(t,sm,...k)=>h('div',{class:'bxcard'},h('div',{class:'bxcht'},h('b',null,t),sm?h('small',null,sm):null),...k);
  if(L.kind==='twin')return h('div',{class:'bxcol'},card('Grow log','8 weeks',h('table',{class:'bxtab'},h('tr',null,h('th',null,''),h('th',null,'Light'),h('th',null,'Water'),h('th',null,'Beans')),
    ...L.pots.map((p,i)=>h('tr',null,h('td',null,h('b',null,p.n)),h('td',null,p.light+' h a day'),h('td',null,'same'),h('td',null,h('b',null,S.res&&S.t>=1?S.res.g[i]+' g':'?')))))),
    card('Genes',null,h('p',{class:'bxnote'},'Both seeds came from the same parent plant line, so their genes for growth match.')));
  if(L.kind==='pump'){const r=bxPump(S.d);return h('div',{class:'bxcol'},card('Budget',`${bxMoney(r.cost)} of ${bxMoney(L.budget)}`,h('div',{class:'bxbud'},h('em',{class:r.cost>L.budget?'over':'',style:`width:${Math.min(100,r.cost/L.budget*100)}%`}))),
    card('Seed packet',null,h('p',{class:'bxnote'},S.d.seed==='giant'?'Giant Atlantic: a line bred for giant fruit. Record pumpkins grow from these genes.':'Field pumpkin: the kind for pies and carving. Usually 10 to 25 lb.')),
    S.res&&S.t>=1?card('Weigh-in',null,h('div',{class:'bxbig'},S.res.lb+' lb')):null);}
  if(L.kind==='hyd')return h('div',{class:'bxcol'},card('Plant tag',null,h('p',{class:'bxnote'},S.d.vari==='big'?'Bigleaf hydrangea. Its flower color depends on what it can take up from the soil.':'Annabelle hydrangea. Its genes make white flowers.')),
    card('Soil test',null,h('p',{class:'bxnote'},'Acid soil lets roots take up aluminum, which changes some flower pigments.')),S.res&&S.t>=1?card('Result',null,h('div',{class:'bxbig',style:`color:${Art.shade(BX_HCOL[S.res.col],-.3)}`},S.res.col[0].toUpperCase()+S.res.col.slice(1))):null);
  if(L.kind==='gene'){const ref=bxProt(L.dna),p=S.res?S.res.p:null;
    return h('div',{class:'bxcol'},card('Codes in this gene','DNA → amino acid',h('div',{class:'bxcodes'},...Array.from({length:L.dna.length/3},(_,i)=>{const c=S.dna.slice(i*3,i*3+3),a=bxAA(c);return h('span',{class:'bxcode'+(c!==L.dna.slice(i*3,i*3+3)?' chg':'')+(L.key.includes(i)?' key':'')},h('b',null,c),' ',BX_AAN[a]);}))),
      card('Code book','a few codes that mean the same thing',h('p',{class:'bxnote'},'GGA, GGC, GGG, GGT → Gly · TTT, TTC → Phe · TGT, TGC → Cys · CAT, CAC → His · AAA, AAG → Lys · TAA, TAG, TGA → STOP')),
      p&&S.t>=1?card('Protein',null,h('p',{class:'bxnote'},h('b',null,p.map(a=>BX_AAN[a]).join('–')),' (working one: '+ref.map(a=>BX_AAN[a]).join('–')+')')):null);}
  if(L.kind==='habitat')return h('div',{class:'bxcol'},card('The mutation',null,h('p',{class:'bxnote'},'One letter change cuts the fur pigment protein short, so the fur comes out white. It is the same mutation in both places.')),
    card('Who hunts here?',null,h('p',{class:'bxnote'},'Red-tailed hawks spot mice from high above. Mice that stand out against the ground get caught more.')));
  if(L.kind==='sel'){const W=380,H=150,l=30,b=22,t=8,pw=W-l-10,ph=H-t-b,ymin=L.min,ymax=L.max,y=v=>t+ph-(v-ymin)/(ymax-ymin)*ph,x=i=>l+i*pw/L.gens;
    let s=`<rect x="${l}" y="${t}" width="${pw}" height="${ph}" fill="#f6f8fd" stroke="#d5deee"/><line x1="${l}" x2="${l+pw}" y1="${y(L.goal)}" y2="${y(L.goal)}" stroke="#1f9d55" stroke-width="2" stroke-dasharray="6 4"/><text x="${l+pw-4}" y="${y(L.goal)-4}" text-anchor="end" font-size="10" font-weight="800" fill="#1f9d55">goal ${L.goal}</text>`;
    for(let i=0;i<=L.gens;i++)s+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle" font-size="10" fill="#6b7a99">${i+1}</text>`;
    [ymin,(ymin+ymax)/2,ymax].forEach(v=>{s+=`<text x="${l-4}" y="${y(v)+4}" text-anchor="end" font-size="10" fill="#6b7a99">${Math.round(v)}</text>`;});
    const pts=S.hist.map((v,i)=>`${x(i)},${y(v)}`).join(' ');s+=`<polyline points="${pts}" fill="none" stroke="#2153d6" stroke-width="3"/>`+S.hist.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#2153d6"/>`).join('');
    S.preds.forEach((v,i)=>{if(v!=null)s+=`<circle cx="${x(i+1)}" cy="${y(v)}" r="5" fill="none" stroke="#e07a1a" stroke-width="2.5"/>`;});
    return h('div',{class:'bxcol'},card(`${L.trait} by generation`,'○ = your prediction',ngSvg(W,H,s,'ngchart bxgraph','Average by generation')),
      card('Parents',`${S.picks.length} of ${L.pick} picked`,h('p',{class:'bxnote'},S.picks.length?S.picks.map(i=>`${L.who==='dogs'?'Dog':'Plant'} ${i+1}: ${S.pop[i].ph}${L.unit?' '+L.unit:''}${S.pop[i].tr?' (trained)':''}`).join(' · '):`Tap ${L.pick} ${L.who==='dogs'?'dogs':'plants'} on the field to pick the parents.`)));}
  return h('div',{class:'bxcol'},card('Two ways to change a crop',null,h('p',{class:'bxnote'},h('b',null,'Selective breeding: '),'choose parents with the trait you want, generation after generation.'),h('p',{class:'bxnote'},h('b',null,'Genetic engineering: '),'scientists move a gene into the cells, even from another kind of living thing.')));
}
const bxMoney=n=>'$'+n.toLocaleString('en-US');

/* ---------------- side panel ---------------- */
function bxSide(G){
  const S=G.st,L=G.L,lock=S.busy||G.done,out=[];let n=1;
  const step=(t,sm)=>h('div',{class:'osl'},h('span',{class:'stepchip'},String(n++)),t,sm?h('small',null,sm):null);
  const reset=()=>{S.res=null;S.t=null;S.mark=null;S.msg=null;};
  const q=(t,opts,key,cls)=>h('div',{class:'sfq'},h('b',null,t),ngChoices(opts,S[key],v=>{S[key]=v;reset();ngRender();},{cls,locked:lock,label:t,mark:S.mark&&S.mark[key]?{[S[key]]:S.mark[key]}:null}));
  const slide=(lab,min,max,stp,unit)=>{const sl=h('input',{type:'range',min,max,step:stp,value:S.pred==null?Math.round((min+max)/2/stp)*stp:S.pred,disabled:lock,'aria-label':lab,class:'bxrange'});
    sl.oninput=()=>{S.pred=+sl.value;reset();ngRender();setTimeout(()=>{const e=document.querySelector('#ngSide .bxrange');if(e)e.focus();},0);};
    return h('div',{class:'bxslide'},h('b',null,lab),h('div',{class:'bxsl'},sl,h('output',null,S.pred==null?'—':S.pred+unit)));};
  const go=(lab,ok)=>ngBtn([I('play'),S.busy?' Running…':' '+lab],bxRun,'good',{disabled:lock||!ok,style:'width:100%;font-size:17px'});
  const opts=(k,map,costed)=>h('div',{class:'bxtr'},h('span',null,BX_PART[k]||(k==='vari'?'Plant':'Soil')),h('div',{class:'bxopts'},...Object.keys(map).map(v=>{const on=S.d[k]===v,c=map[v][1];
    return h('button',{type:'button',class:'bxopt'+(on?' on':''),disabled:lock,'aria-pressed':on?'true':'false',onclick:()=>{S.d[k]=v;reset();ngRender();}},map[v][0],costed&&c?h('sup',null,'$'+c):null);})));
  if(L.kind==='twin'){out.push(step('Predict'));out.push(q(L.q.t,L.q.o,'top'));out.push(q('Why?',ngMix(L.whyq),'why','bxgrid2'));out.push(go('Grow 8 weeks',S.top&&S.why));}
  else if(L.kind==='pump'){const r=bxPump(S.d);out.push(step('Choose seeds and care',`${bxMoney(r.cost)} of ${bxMoney(L.budget)}`));
    out.push(h('div',{class:'bxtraits'},...Object.keys(BX_PUMP).map(k=>opts(k,BX_PUMP[k],true))));
    out.push(step('Predict'));out.push(slide('Harvest weight',0,700,10,' lb'));out.push(go('Grow 8 weeks',S.pred!=null&&r.cost<=L.budget));
    if(r.cost>L.budget)out.push(h('div',{class:'bxwarn'},'Over budget. Drop something to run.'));}
  else if(L.kind==='hyd'){out.push(step('Choose the plant and the soil'));out.push(h('div',{class:'bxtraits'},opts('vari',BX_HYD.vari),opts('soil',BX_HYD.soil)));
    out.push(step('Predict'));out.push(q('What color will the flowers be?',[['blue','Blue'],['pink','Pink'],['purple','Purple'],['white','White']],'top'));
    out.push(q('What decides the color?',[['both','Genes and soil together'],['genes','Only the genes'],['soil','Only the soil']],'why','col'));out.push(go('Grow 8 weeks',S.top&&S.why));}
  else if(L.kind==='gene'&&L.sub==='edit'){
    out.push(step('Change one letter','tap a letter on the DNA'));
    out.push(h('div',{class:'bxbases'},S.sel==null?h('span',{class:'bxnote'},'Tap any letter on the DNA strip.'):h('span',null,`Letter ${S.sel+1} → `),...(S.sel==null?[]:['A','T','C','G'].map(b=>h('button',{type:'button',class:'bxbase2'+(S.dna[S.sel]===b?' on':''),disabled:lock||L.dna[S.sel]===b&&S.dna[S.sel]===b,style:`--bc:${BX_BC[b]}`,onclick:()=>{S.dna=L.dna.slice(0,S.sel)+b+L.dna.slice(S.sel+1);reset();ngRender();}},b))),
      S.dna!==L.dna?ngBtn('Undo',()=>{S.dna=L.dna;S.sel=null;reset();ngRender();},'ghost sm',{disabled:lock}):null));
    out.push(step('Predict'));out.push(q(L.q.t,L.q.o,'top'));out.push(go('Build the protein',S.dna!==L.dna&&S.top));}
  else if(L.kind==='gene'){out.push(step('Look at each mutation','tap to see it'));
    out.push(h('div',{class:'bxmuts'},...Object.keys(L.muts).map(k=>ngBtn(L.muts[k].n,()=>{S.view=k;S.dna=L.dna.slice(0,L.muts[k].at)+L.muts[k].to+L.dna.slice(L.muts[k].at+1);reset();ngRender();},'ghost sm'+(S.view===k?' on':''),{disabled:lock}))));
    out.push(step('Predict'));out.push(q(L.q.t,L.q.o,'top'));out.push(q(L.q2.t,L.q2.o,'why','col'));out.push(go('Build all three proteins',S.top&&S.why));}
  else if(L.kind==='habitat'){out.push(step('Predict for each place'));
    ['snow','forest'].forEach(k=>out.push(h('div',{class:'sfq'},h('b',null,`${L.hab[k].n}: the white-fur mutation is…`),ngChoices(L.opts,S.hp[k],v=>{S.hp[k]=v;reset();ngRender();},{locked:lock,label:L.hab[k].n,mark:S.mark&&S.mark[k]?{[S.hp[k]]:S.mark[k]}:null}))));
    out.push(go('Run a hunting season',S.hp.snow&&S.hp.forest));}
  else if(L.kind==='sel'){
    out.push(step(`Pick ${L.pick} parents`,`round ${S.gen+1} of ${L.gens}`));
    out.push(h('div',{class:'bxpicks'},...S.pop.map((d,i)=>{const on=S.picks.includes(i);return h('button',{type:'button',class:'bxpk'+(on?' on':'')+(d.tr?' tr':''),disabled:lock||(!on&&S.picks.length>=L.pick),'aria-pressed':on?'true':'false',onclick:()=>bxPick(i)},String(d.ph),d.tr?h('small',null,'trained'):null);})));
    out.push(step('Predict'));out.push(slide('Offspring average',L.min,L.max,L.who==='dogs'?.5:1,L.unit?' '+L.unit:''));
    out.push(go('Breed the next generation',S.picks.length===L.pick&&S.pred!=null));}
  else{out.push(step('Choose a method for each goal'));
    L.goals.forEach(g=>out.push(h('div',{class:'sfq'},h('b',null,g.n),ngChoices([['breed','Selective breeding'],['gene','Genetic engineering']],S.ch[g.id],v=>{S.ch[g.id]=v;reset();ngRender();},{locked:lock,label:g.n,mark:S.mark&&S.mark[g.id]?{[S.ch[g.id]]:S.mark[g.id]}:null}))));
    out.push(go('Run all three plans',L.goals.every(g=>S.ch[g.id])));}
  return out;
}
function bxPick(i){const S=G.st,L=G.L;if(S.busy||G.done)return;
  if(L.kind==='gene'&&L.sub==='edit'){S.sel=i;S.res=null;S.t=null;S.msg=null;ngRender();return;}
  if(L.kind!=='sel')return;
  if(S.picks.includes(i))S.picks=S.picks.filter(x=>x!==i);else if(S.picks.length<L.pick)S.picks=S.picks.concat(i);
  S.res=null;S.msg=null;S.mark=null;ngRender();}

/* ---------------- running and checking ---------------- */
const bxWait=ms=>new Promise(r=>setTimeout(r,ms));
async function bxAnim(steps,ms){const S=G.st,key=G.key,lv=G.i,alive=()=>G&&G.key===key&&G.i===lv&&G.st===S;S.busy=true;S.t=0;ngRender();
  for(let f=1;f<=steps;f++){if(!Art.reduced()&&!ngT())await bxWait(ms);if(!alive())return false;S.t=f/steps;bxStatic(G);}
  S.busy=false;return alive();}
async function bxRun(){
  const S=G.st,L=G.L;if(S.busy||G.done)return;
  if(L.kind==='twin'){S.res={v:[1,.25],g:[120,22]};}
  else if(L.kind==='pump')S.res=bxPump(S.d);
  else if(L.kind==='hyd')S.res={col:bxHyd(S.d)};
  else if(L.kind==='gene'&&L.sub==='edit')S.res=bxJudge(L,S.dna);
  else if(L.kind==='gene'){const k=L.ans;S.view=k;S.dna=L.dna.slice(0,L.muts[k].at)+L.muts[k].to+L.dna.slice(L.muts[k].at+1);S.res=bxJudge(L,S.dna);S.all=Object.keys(L.muts).map(m=>[m,bxJudge(L,L.dna.slice(0,L.muts[m].at)+L.muts[m].to+L.dna.slice(L.muts[m].at+1))]);}
  else if(L.kind==='habitat')S.res={snow:{white:4,brown:1},forest:{white:0,brown:4}};
  else if(L.kind==='sel'){S.next=bxBreed(L,S.pop,S.picks,S.gen);S.res={avg:bxAvg(S.next,L)};}
  else S.res={};
  if(ngT()&&L.kind!=='sel'){S.t=1;return bxCheck();}
  if(L.kind==='sel'){if(!ngT()){S.busy=true;ngRender();await bxWait(Art.reduced()?0:500);if(G.st!==S)return;S.busy=false;}return bxCheck();}
  if(!await bxAnim(L.kind==='gene'?18:20,L.kind==='gene'?90:70))return;
  bxCheck();
}
function bxCheck(){
  const S=G.st,L=G.L,lines=[],say=(ok,t)=>lines.push(h('div',null,ok?'✓ ':'✗ ',...ngRich(t)));
  let design=true,pred=true,frac=1;S.mark={};
  if(L.kind==='twin'){const a=S.top==='A',w=S.why==='env';S.mark={top:a?'ok':'no',why:w?'ok':'no'};design=a&&w;
    say(a,a?'**Pot A** made 120 g of beans. Pot B made only 22 g.':'**Pot A** made more: 120 g of beans, against 22 g in the shade.');
    say(w,w?'Same genes, different light. The environment made the difference.':L.wmis[S.why]);frac=(a+w)/2;}
  else if(L.kind==='pump'){const R=S.res;design=R.lb>=L.goal;pred=Math.abs(S.pred-R.lb)<=Math.max(10,R.lb*.15);
    say(design,design?`**${R.lb} lb.** That wins the prize.`:`**${R.lb} lb**, short of ${L.goal}.`);
    if(!design){if(S.d.seed==='field')say(false,'Field pumpkin genes top out near 25 lb. No amount of care turns them into giants.');
      if(S.d.water==='flood')say(false,'Flooding every day rotted the roots.');if(S.d.water==='low')say(false,'Too little water: a pumpkin is about 90% water.');
      if(S.d.fert==='lots')say(false,'Too much chemical fertilizer burned the roots.');if(S.d.fert==='none')say(false,'With no compost, the soil ran low on nutrients.');
      if(S.d.space==='crowd')say(false,'Crowded vines shared the light, water and nutrients.');}
    say(pred,pred?`Your prediction (${S.pred} lb) was close.`:`You predicted ${S.pred} lb.`);frac=(design+pred)/2;}
  else if(L.kind==='hyd'){const c=S.res.col,cOk=S.top===c,wOk=S.why==='both';design=c==='blue';pred=cOk&&wOk;S.mark={top:cOk?'ok':'no',why:wOk?'ok':'no'};
    say(design,design?'**Blue flowers.** Acid soil plus a bigleaf hydrangea did it.':`**${c[0].toUpperCase()+c.slice(1)} flowers**, not blue. ${S.d.vari==='white'?'Annabelle’s genes make white flowers, whatever the soil.':S.d.soil==='lime'?'Lime makes the soil less acid, so the flowers turn pink.':'In-between soil gives purple. Add sulfur to make it more acid.'}`);
    say(cOk,cOk?'You predicted the color.':`You predicted ${S.top}.`);say(wOk,wOk?'Right: genes decide whether the color can change, and the soil decides which color.':S.why==='genes'?'The same bigleaf plant turns blue or pink from the soil alone.':'A white Annabelle stays white in any soil, so genes matter too.');
    frac=(design+cOk+wOk)/3;}
  else if(L.kind==='gene'&&L.sub==='edit'){const R=S.res,pOk=S.top===R.kind;design=R.kind==='same';pred=pOk;S.mark={top:pOk?'ok':'no'};
    const c=Math.floor(S.sel/3),from=L.dna.slice(c*3,c*3+3),to=S.dna.slice(c*3,c*3+3);
    say(design,design?`**${from} → ${to}** still codes for ${BX_AAN[bxAA(to)]}. The protein is the same, so the beetle stays green.`:R.kind==='short'?`**${from} → ${to}** is a STOP code. The protein is cut short and doesn’t work.`:`**${from} → ${to}** changes ${BX_AAN[bxAA(from)]} to ${BX_AAN[bxAA(to)]}.${R.key?' That is a key spot, so the protein doesn’t work.':' It isn’t a key spot, so the protein still works, but it isn’t the same.'}`);
    say(pOk,pOk?'You predicted it.':`You predicted “${L.q.o.find(o=>o[0]===S.top)[1].toLowerCase()}”.`);frac=(design+pOk)/2;}
  else if(L.kind==='gene'){const a=S.top===L.ans,b=S.why===L.ans2;design=a&&b;S.mark={top:a?'ok':'no',why:b?'ok':'no'};
    S.all.forEach(([m,r])=>{const M=L.muts[m];say(m===L.ans?a:true,`**${M.n}** (${M.d}): ${r.kind==='same'?'same protein. Silent.':r.kind==='short'?'a STOP code. The protein is cut short: no pigment, white fur.':r.key?'a key spot changed. The protein breaks.':`${BX_AAN[r.p[r.at]]} instead of ${BX_AAN[bxProt(L.dna)[r.at]]}, away from the key spot. The protein still works.`}`);});
    if(!b)say(false,S.why==='same'?'The protein can’t be the same: the mouse lost its color.':'A broken pigment protein makes less color, not more.');frac=(a+b)/2;}
  else if(L.kind==='habitat'){const s=S.hp.snow===L.ans.snow,f=S.hp.forest===L.ans.forest;design=s&&f;S.mark={snow:s?'ok':'no',forest:f?'ok':'no'};
    say(s,s?'**Snowy field: helpful.** White mice blend in, so 4 of 5 survived. Only 1 brown mouse made it.':'**Snowy field: helpful.** White mice blend in with snow, so hawks caught the brown ones.');
    say(f,f?'**Dark forest: harmful.** Every white mouse was caught.':'**Dark forest: harmful.** White mice stand out on dark ground, and hawks caught all of them.');frac=(s+f)/2;}
  else if(L.kind==='sel'){const avg=S.res.avg,parAvg=Math.round(S.picks.reduce((a,i)=>a+S.pop[i].ph,0)/L.pick*10)/10,tol=L.who==='dogs'?1:1.5;
    const pOk=Math.abs(S.pred-avg)<=tol;S.preds[S.gen]=S.pred;S.predHits+=pOk?1:0;
    const trained=S.picks.filter(i=>S.pop[i].tr).length;
    S.pop=S.next;S.gen++;S.hist.push(avg);const hit=avg>=L.goal,out=S.gen>=L.gens;
    say(true,`Generation ${S.gen+1} average: **${avg}${L.unit?' '+L.unit:''}** (parents averaged ${parAvg}).`);
    say(pOk,pOk?`Your prediction (${S.pred}) was close.`:`You predicted ${S.pred}. Offspring tend to land near the parents’ average${trained?', without the training':''}.`);
    if(trained)say(false,`${trained===1?'One parent was':'Both parents were'} calm partly from training. Training isn’t passed on in genes, so the puppies didn’t get it.`);
    S.picks=[];S.pred=null;S.next=null;S.res=null;
    if(!hit&&!out){S.msg=['ok',lines];ngRender();ngSay(`Pick the next ${L.pick} parents.`,null,'.bxpicks');return;}
    pred=S.predHits>=Math.ceil(S.gen/2);design=hit;frac=(hit?.5:0)+.5*S.predHits/S.gen;
    if(!hit)say(false,`Out of rounds: the average is ${avg}, short of ${L.goal}. Pick the parents with the most of the trait from their genes.`);
    else say(true,`**Goal reached after ${S.gen} round${S.gen>1?'s':''} of breeding.**`);}
  else{const marks={};let all=true;L.goals.forEach(g=>{const ok=S.ch[g.id]===g.ans;marks[g.id]=ok?'ok':'no';all=all&&ok;say(ok,`**${g.n}:** ${L.why[g.id][S.ch[g.id]]}`);});S.mark=marks;design=all;frac=L.goals.filter(g=>S.ch[g.id]===g.ans).length/L.goals.length;}
  if(ngT())return ngTDone(frac);
  G.tries++;
  if(design){G.detail={mistakes:G.miss,prediction:pred?'close':'off'};S.msg=['ok',lines];fx.pop({icon:'dna',text:'It worked!',kind:'great'});ngRender();
    ngWin(ngStars(G.miss+(pred?0:1),0,1),[G.miss?`${G.miss} mistake${G.miss>1?'s':''} along the way. `:'No mistakes! ',pred?'':'Your predictions were often off, so this costs a star.']);return;}
  G.miss++;S.msg=['no',lines];fx.pop({icon:'dna',text:'Not yet. Read why.',kind:'oops'});
  if(L.kind==='sel'){const lv=G.i;ngRender();setTimeout(()=>{if(G&&G.i===lv&&!G.done){Object.assign(S,bxSelStart(L));ngRender();ngSay('Read the ✗ lines. The field starts over. Try different parents.','alert','.bxright');}},50);return;}
  ngRender();ngSay('Read the ✗ lines, change your choices, then run it again.','alert','.bxright');
}
function bxSelStart(L){const pop=bxPopStart(L);return {pop,gen:0,picks:[],hist:[bxAvg(pop,L)],preds:[],predHits:0,pred:null,next:null};}

/* ---------------- definition ---------------- */
ngDef({key:'breeder',name:'Breeder’s Choice',ic:'dna',std:'MS-LS1-5 · LS3-1 · LS4-5',subj:'life',cap3:true,wide:true,winDelay:900,
  short:'Grow plants where genes and the environment both count, read real DNA mutations, and breed corn and dogs toward a goal.',
  menuDesc:'Grow beans, pumpkins and hydrangeas to see what genes decide and what the environment decides. Change real DNA letters to see what a mutation does. Then breed corn and guide dogs over generations, and pick breeding or genetic engineering for each goal.',
  intro:'You run the breeding lab. **Predict** first: the harvest, the protein, or the next generation’s average. Then **run** it and see if you were right.',
  how:['**Choose** seeds, care, a DNA letter or the parents.','**Predict**, then **run**. Each result explains what happened.','A missed goal is a mistake, and a far-off prediction costs a star. No mistakes earns 3 stars.'],
  levels:BX_LEVELS,packs:BX_PACKS,
  cheer:['Blue ribbon!','Master breeder!','Great genetics!'],
  thumb:()=>ngWrap('bx','#2a5a3a',`<rect width="320" height="180" fill="#dff2e6"/><rect y="140" width="320" height="40" fill="#8a6a3a"/>
    <g transform="translate(18 24)">${'ATGGGCTTT'.split('').map((c,i)=>`<rect x="${i*22}" y="0" width="20" height="26" rx="4" fill="${BX_BC[c]}"/><text x="${i*22+10}" y="18" text-anchor="middle" font-size="14" font-weight="900" fill="#0f1d3a" font-family="Fredoka,system-ui">${c}</text>`).join('')}</g>
    <g transform="translate(80 140)"><ellipse cx="0" cy="-24" rx="22" ry="26" fill="#f08a24" stroke="#a8520e" stroke-width="2"/><ellipse cx="-14" cy="-24" rx="14" ry="25" fill="#ff9a30" stroke="#a8520e" stroke-width="2"/><ellipse cx="14" cy="-24" rx="14" ry="25" fill="#ff9a30" stroke="#a8520e" stroke-width="2"/><path d="M0 -50c-2-8 3-12 8-14" stroke="#4a6a2a" stroke-width="4" fill="none"/></g>
    <g transform="translate(150 70) scale(.8)">${ppPupArt('brown',{collar:'#2153d6'},'tbc')}</g>
    <g transform="translate(240 140)">${bxCorn(0,0,14,.5,false)}</g>${ppDefsMarkup('tbc')}`),
  mini:L=>h('span',{class:'wjmini'},I(L.kind==='gene'||L.kind==='habitat'?'dna':L.kind==='sel'||L.kind==='method'?'paw':'leaf')),
  start(G){const L=G.L,base={res:null,t:null,mark:null,msg:null,busy:false,svg:null,pred:null,top:null,why:null};
    if(L.kind==='pump')base.d={seed:'field',water:'low',fert:'none',space:'crowd'};
    if(L.kind==='hyd')base.d={vari:'white',soil:'none'};
    if(L.kind==='gene'){base.dna=L.dna;base.sel=null;base.view=null;}
    if(L.kind==='habitat')base.hp={snow:null,forest:null};
    if(L.kind==='sel')Object.assign(base,bxSelStart(L));
    if(L.kind==='method')base.ch={};
    G.st=base;},
  hud(G){const L=G.L;return {label:'Mistakes',val:G.miss,target:L.kind==='sel'?'3 ★ = goal reached, most predictions close':'3 ★ = right the first time, prediction close'};},
  render(G,main,side){
    const S=G.st;
    if(!S.svg||!S.svg.isConnected)ngRC(main,h('div',{class:'bxmain'},h('div',{class:'bxleft'},bxBuild(G)),h('div',{class:'bxright'},bxRight(G),S.msg?h('div',{class:'ppmsg bxmsg '+S.msg[0]},...S.msg[1]):null)));
    else{bxStatic(G);const R=main.querySelector('.bxright');if(R)ngRC(R,bxRight(G),S.msg?h('div',{class:'ppmsg bxmsg '+S.msg[0]},...S.msg[1]):null);}
    ngRC(side,...bxSide(G));
    if(S.msg||S.busy||G.done)return;const L=G.L;
    const say=(t,at)=>ngSay(t,null,at);
    if(L.kind==='twin'){if(!S.top)say('**Step 1:** Both seeds have the same genes. Predict which pot makes more beans.','#ngSide .sfq');else if(!S.why)say('**Step 2:** Predict **why**.','#ngSide .bxgrid2');else say('**Step 3:** Press **Grow 8 weeks**.','#ngSide .btn.good');}
    else if(L.kind==='pump'){if(S.pred==null)say('**Step 1:** Pick seeds, water, fertilizer and space within $20. **Step 2:** Predict the weight.','.bxtraits');else say('**Step 3:** Press **Grow 8 weeks**.','#ngSide .btn.good');}
    else if(L.kind==='hyd'){if(!S.top)say('**Step 1:** Pick the plant and the soil. Then predict the flower color.','.bxtraits');else if(!S.why)say('**Step 2:** What decides the color?','#ngSide .ngch.col');else say('**Step 3:** Press **Grow 8 weeks**.','#ngSide .btn.good');}
    else if(L.kind==='gene'&&L.sub==='edit'){if(S.dna===L.dna)say('**Step 1:** Tap one letter on the DNA, then pick a new letter for it. Use the code book.','.bxleft');else if(!S.top)say('**Step 2:** Predict what happens to the protein.','#ngSide .sfq');else say('**Step 3:** Press **Build the protein**.','#ngSide .btn.good');}
    else if(L.kind==='gene'){if(!S.top)say('**Step 1:** Tap each mutation to see it on the DNA. Which one made the mouse white?','.bxmuts');else if(!S.why)say('**Step 2:** What did it do to the protein?','#ngSide .ngch.col');else say('**Step 3:** Press **Build all three proteins**.','#ngSide .btn.good');}
    else if(L.kind==='habitat'){if(!S.hp.snow||!S.hp.forest)say('**Step 1:** Predict: helpful, harmful or neither, in each place.','#ngSide .sfq');else say('**Step 2:** Press **Run a hunting season**.','#ngSide .btn.good');}
    else if(L.kind==='sel'){if(S.picks.length<L.pick)say(`**Step 1:** Tap ${L.pick} ${L.who==='dogs'?'dogs':'plants'} to be the parents.`,'.bxleft');else if(S.pred==null)say('**Step 2:** Predict the next generation’s average.','.bxslide');else say('**Step 3:** Press **Breed the next generation**.','#ngSide .btn.good');}
    else{if(!L.goals.every(g=>S.ch[g.id]))say('**Step 1:** Pick a method for each goal. Read what each crop already has.','#ngSide .sfq');else say('**Step 2:** Press **Run all three plans**.','#ngSide .btn.good');}
  },
  hints(G){const L=G.L;
    if(L.kind==='twin')return [L.clue,'The genes are the same in both pots. Only one thing differs: the light.','**Pot A** makes more, because it gets more light. Same genes, different environment.'];
    if(L.kind==='pump')return [L.clue,'Pick the seeds whose genes can reach 300 lb first. Then give them the best care you can afford.','**Giant Atlantic seeds**, deep watering every few days and compost. With roomy space it reaches 600 lb; crowded, about 300 lb.'];
    if(L.kind==='hyd')return [L.clue,'Only bigleaf hydrangeas change color. Acid soil turns them blue.','Choose the **bigleaf hydrangea** and **add sulfur**. The flowers turn blue: genes and soil together.'];
    if(L.kind==='gene'&&L.sub==='edit')return [L.clue,'Change the 3rd letter of a code. Check the code book: GGC and GGA both mean Gly.','Tap the **C** at letter 6 (the end of GGC) and change it to **A**. GGA still means Gly, so the protein stays the same.'];
    if(L.kind==='gene')return [L.clue,'Check each new code in the code book. Which one became a STOP?','**Mutation C**: TGC becomes TGA, a STOP code. The protein is cut short.'];
    if(L.kind==='habitat')return [L.clue,'White stands out on dark ground. Brown stands out on snow.','In snow it is **helpful**. In the forest it is **harmful**.'];
    if(L.kind==='sel')return [L.clue,L.who==='dogs'?'Look for dogs with a high calm score and no TRAINED tag.':'Pick the 3 plants with the longest ears.',
      L.who==='dogs'?'Pick the two calmest dogs **without** training each time. The puppies’ average lands near their parents’ average.':'Each generation, pick the **3 longest ears**. Predict about the parents’ average, a little lower.'];
    return [L.clue,'Does the crop already vary in this trait? If not, breeding has nothing to choose from.','Strawberries: **breeding**. Rice with vitamin A: **engineering**. Caterpillar-proof corn: **engineering**.'];},
  onHint(G){}
});

SC_BANK.push(
SQ('bx1','breeder','Two bean seeds have the same genes. One grows in sun and one in shade. Why do they grow differently?',[
 [['environment','light','sun','shade'],'You named the environment. Great!',['What is different between the pots?','The light.','Say "...because they get different amounts of light..."']],
 [['gene*','same'],'You said the genes are the same. Excellent!',['What do the two seeds share?','The same genes.','Say "...they have the same genes, but..."']]],
 'They have the same genes, but the environment is different: the plant in the sun gets more light, so it grows more.','They grow differently because...'),
SQ('bx2','breeder','How can changing one letter of DNA change an animal’s fur color?',[
 [['protein*'],'You named the protein. Great!',['What does a gene tell the cell to build?','A protein.','Say "...changes the protein..."']],
 [['pigment','color','work*','break*','broken','stop*'],'You explained what happens to the protein. Excellent!',['What job does the pigment protein do?','It makes the fur color.','Say "...so the pigment protein doesn’t work..."']]],
 'One letter can change or stop the protein the gene codes for, so the pigment protein doesn’t work and the fur color changes.','Changing one letter...'),
SQ('bx3','breeder','Why didn’t picking trained dogs as parents make calmer puppies?',[
 [['train*','learn*','environment'],'You named the training. Great!',['Where did the trained dogs’ calm come from?','Their training.','Say "...their calm came from training..."']],
 [['gene*','inherit*','pass*'],'You explained inheritance. Excellent!',['What do puppies get from their parents?','Genes.','Say "...training is not passed on in genes."']]],
 'Their calm came partly from training, and training is not passed on in genes, so the puppies did not inherit it.','Picking trained dogs didn’t help because...')
);
