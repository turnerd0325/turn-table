"""Words for each game's own page (/games/<slug>/). Keyed by the game's name in games.json.
topic: the search phrase in the page title.  lead: what students do.  learn: the science they practice.
miss: misconceptions the game calls out (optional).  packs: how the levels are organized (optional).
img: screenshot file in /games/img/ or /welcome/img/ (optional). Keep every line true to the game."""

P = {
'Cell Shop': dict(
  topic='Cell Organelles Game: Build a Cell',
  lead='A job order comes in, like a cell that has to make lots of protein or a plant cell that has to stand up straight. Students build a cell from organelles that can do that job, then run a day to see if it survives.',
  learn=['What each organelle does: nucleus, mitochondria, ribosomes, chloroplasts, cell wall, membrane and vacuole',
         'How plant, animal and single-celled organisms differ',
         'Cells as the basic unit of life, and how their parts work as a system'],
  miss=['Missing parts fail with a specific consequence, and wrong-kind parts (a cell wall on an animal cell) fail with the reason.'],
  img='/welcome/img/cell.webp'),
'Ripple': dict(
  topic='Food Web Simulation: Predict Population Changes',
  lead='Something changes in an ecosystem: a predator arrives, a drought hits, a plant disappears. Students drag each population’s arrow up, flat or down to predict what happens, then run the season and watch the change ripple through the food web one step at a time.',
  learn=['Food webs, producers, consumers and decomposers',
         'How a change to one population affects others (predator and prey, competition)',
         'How matter and energy move through an ecosystem, and why ecosystems can shift'],
  miss=['A wrong prediction points at the exact step where the reasoning broke.'],
  packs=['Change-and-predict levels across different food webs','Goal levels: pick the one action that reaches the goal, then predict the result']),
'Pup Predictor': dict(
  topic='Punnett Square Game: Predict the Puppies',
  lead='Students choose the parent dogs, fill in the Punnett square and predict the chance of each trait, then breed and see the litter.',
  learn=['Dominant and recessive alleles, genotype and phenotype','Using a Punnett square to predict probabilities',
         'Why sexual reproduction gives offspring a mix of traits from both parents'],
  miss=['Real litters vary: the square gives the chance, not a promise. Mistakes are explained.']),
'Island Drift': dict(
  topic='Natural Selection Simulation: You Are the Predator',
  lead='The environment changes and students predict which variation takes over. Then they play the predator: prey hide on the habitat for 8 seconds and students catch every one they can spot. Survivors have young that look like them, and the graph builds one generation at a time from what students actually caught.',
  learn=['Natural selection and adaptation over generations','How variation and the environment decide which traits become more common',
         'Reading and predicting population graphs (peppered moths, finch beaks, antibiotic and pesticide resistance)'],
  miss=['One answer is always the classic misconception, such as “the moths turned dark”, and choosing it explains why it is wrong.'],
  packs=['Hunt levels where students act as the predator','Environment levels: drag the drought, the antibiotic or the spray onto the habitat each generation']),
'Case Files': dict(
  topic='CER Science Mystery Game: Claim, Evidence, Reasoning',
  lead='Each level is a crime-scene style science mystery, like a wilted hydroponics bed or a tarnished silver artifact. Students inspect the scene, log observations, then build a claim, evidence and reasoning case in a field notebook. Two clues in every scene are red herrings.',
  learn=['Arguing from evidence with claim, evidence and reasoning (science practice 7)','Analyzing data and telling causes from true but unrelated observations',
         'Science across subjects: osmosis, chemical reactions, gas pressure, the water cycle, decomposition, photosynthesis and magnetism'],
  miss=['Citing a red herring, missing a key clue or picking a misconception claim gets a specific investigator debrief, never a dead end.']),
'Sun Factory': dict(
  topic='Photosynthesis and Cellular Respiration Simulation',
  lead='A sealed glass jar holds plants, later snails, and a fixed amount of air. Students set how many plants and snails, how long the lamp is on and how bright, predict the oxygen graph, then run 24 or 72 hours and watch oxygen and carbon dioxide trade back and forth.',
  learn=['Photosynthesis and cellular respiration, and how they depend on each other','How light, plants and animals change oxygen and carbon dioxide levels',
         'Atoms are rearranged, never lost: a carbon ledger tracks every carbon atom in the jar'],
  miss=['Misses name the misconception: plants respire too, a plant’s mass comes from the air, and a sealed jar can run out of carbon dioxide.']),
'Code Blue': dict(
  topic='Body Systems and Nervous System Game',
  lead='Patients arrive with a story and symptoms. Students predict which body system starts the problem, order tests that light up the body scan, then build the cause chain. In signal levels they send a message from a receptor through the nerves to the brain or spinal cord and out to a muscle or a memory.',
  learn=['How body systems work together (circulatory, respiratory, digestive, muscular, nervous and more)',
         'How sensory receptors send signals to the brain for an action or a memory','Reflexes versus decisions'],
  miss=['Every wrong card or wrong stop names the misconception.'],
  img='/games/img/code-blue.webp'),
'Ecosystem Engineer': dict(
  topic='Ecosystem Game: Limiting Factors, Pollinators and Habitat Restoration',
  lead='Students run a living habitat. They predict which resource runs out first and where a population levels off, design flowers and fruit for pollinators and seed carriers, then restore a riverbank, a farm’s native bees or a green lake on a budget.',
  learn=['Limiting resources and carrying capacity','How flowers and fruit help plants reproduce (pollination and seed dispersal)',
         'Comparing design solutions that protect biodiversity and ecosystem services'],
  packs=['Population levels with a resource table and a drought','Flower and seed design levels','Habitat restoration levels with goals and a budget'],
  img='/games/img/ecosystem-engineer.webp'),
'Breeder’s Choice': dict(
  topic='Genetics Game: Genes, Mutations and Selective Breeding',
  lead='Students grow plants in a greenhouse to see what genes and the environment each decide, change DNA letters to see what a mutation does to a protein and a trait, then breed corn and guide dogs toward a goal over generations.',
  learn=['How genes and the environment both affect growth','How a mutation can change a protein and a trait, and why harmful or helpful depends on where an organism lives',
         'Selective breeding and genetic engineering'],
  miss=['Trained dogs look calm, but training is not passed on to puppies.'],
  img='/games/img/breeders-choice.webp'),
'Bone Detective': dict(
  topic='Evidence for Evolution Game: Homologous Structures, Fossils and Embryos',
  lead='Students find the same bones in an arm, a whale flipper, a bat wing and a bird wing, sort homologous from analogous structures, order early whale fossils, predict where to dig for a fish with wrist bones, and compare embryos to build the case for common ancestry.',
  learn=['Homologous and analogous structures','Using the fossil record (whales, horses, Tiktaalik) as evidence of change over time',
         'Comparing embryos as evidence of common ancestry'],
  img='/games/img/bone-detective.webp'),
'Laser Maze': dict(
  topic='Light Reflection and Refraction Game',
  lead='Students bounce a laser off mirrors, through glass and around walls to light every crystal on the board.',
  learn=['How light reflects off mirrors and changes direction','How light passes through or is absorbed by different materials',
         'Modeling the path of a light wave']),
'Blackout!': dict(
  topic='Electric Circuits Game',
  lead='The city has gone dark. Students wire batteries, bulbs and switches to bring the lights back on.',
  learn=['Complete circuits, switches and energy transfer','How electrical energy is converted to light',
         'How electric currents carry energy around a circuit']),
'Coaster Architect': dict(
  topic='Potential and Kinetic Energy Roller Coaster Simulation',
  lead='Students design a roller coaster and watch potential energy turn into kinetic energy as the cart rolls.',
  learn=['Kinetic energy, mass and speed','Potential energy and height','How energy changes form as the cart climbs and drops']),
'Space Courier': dict(
  topic='Newton’s Laws of Motion Game in Space',
  lead='Students plan every thruster burn before launch, then watch the pod fly. In space nothing slows the pod down, so they have to dock at the station exactly, with zero speed.',
  learn=['Newton’s first law: with no force, an object keeps moving','Newton’s second law: the same push changes a heavier pod’s speed less',
         'Planning a series of forces to reach a goal'],
  img='/welcome/img/courier.webp'),
'Keep It Frozen': dict(
  topic='Heat Transfer and Insulation Design Game',
  lead='Students build a cooler: they drag materials into the walls, lid, paint and cold-pack slots, predict the hour the ice cream melts, then test it and watch heat creep through each wall.',
  learn=['Heat always flows from hot to cold','How materials, color and an open top change heat transfer',
         'How mass and the type of matter change temperature, and testing one variable at a time'],
  packs=['Cooler design levels with a budget','Lab bench levels on mass and type of matter','Investigate levels: change one thing, run twice, compare']),
'Field Golf': dict(
  topic='Electric and Magnetic Forces Game',
  lead='No aiming allowed. Students place charges and magnets in fixed spots, predict which way the ball will bend, then launch and let the invisible pushes and pulls steer it into the hole.',
  learn=['Like charges push apart and unlike charges pull together','Forces are stronger when charges are bigger or closer',
         'Fields: forces that act at a distance']),
'Wave Tuner': dict(
  topic='Wave Properties Game: Amplitude, Wavelength and Energy',
  lead='Students drag the wave itself: one knob sets the amplitude and one sets the wavelength. Missions with a sand castle, a radio, a speaker and a wine glass make them measure a wave, match it and predict its energy.',
  learn=['Measuring amplitude and wavelength on a grid','How amplitude relates to a wave’s energy',
         'How wavelength relates to frequency']),
'Siege Lab': dict(
  topic='Catapult Physics Game: Energy, Forces and Newton’s Third Law',
  lead='Students set a catapult’s counterweight and pull-back, pick a pumpkin, stone or iron ball, and predict where it lands, what happens to the wall and which way the catapult rolls. Then they fire and watch stored energy turn into motion.',
  learn=['Stored (potential) energy turning into kinetic energy','How mass changes speed and the result of a collision',
         'Newton’s third law: the catapult rolls backward on launch'],
  miss=['Stars come from the prediction and the result, not from aiming luck.']),
'Gravity & Scale': dict(
  topic='Gravity, Orbits and Solar System Scale Simulation',
  lead='Students place planets so gravity bends a space probe through a ring, set the launch speed to put a satellite in orbit, then use real data to build the solar system to scale.',
  learn=['Gravity depends on mass and distance','What it takes to orbit, crash or escape',
         'The scale of the solar system, using real distances and sizes']),
'Signal Station': dict(
  topic='Digital vs Analog Signals Game',
  lead='Students turn pictures and words into bits, race the same message as an analog wave and as digital pulses through noisy towers, catch a flipped bit with a parity check and plan the link that brings a photo home from Mars.',
  learn=['How pictures, words and sound become digital information','Why digital signals are more reliable than analog signals',
         'Trade-offs like file size, sampling and sending time'],
  img='/games/img/signal-station.webp'),
'Crash Lab': dict(
  topic='Newton’s Third Law and Collisions Game',
  lead='Students crash trucks, carts and eggs to see Newton’s third law, then design crumple zones, bumpers, a phone case and a five-star car.',
  learn=['Equal and opposite forces in a collision','Why the lighter object changes speed more',
         'Designing solutions that soften a collision (crumple zones, bumpers, padding)'],
  img='/games/img/crash-lab.webp'),
'Speed Find': dict(
  topic='Periodic Table Game: Find Elements Fast',
  lead='Students find elements on the periodic table against the clock, by name, number, group or family. Their score is their average time, so the only way to get faster is to really know the table.',
  learn=['Reading the periodic table by period, group and family','Element names, symbols and atomic numbers'],
  miss=['The end screen flags each student’s slowest elements to practice.'],
  img='/welcome/img/speed.webp'),
'Element Trivia': dict(
  topic='Periodic Table Trivia Game: Guess the Element',
  lead='A mystery element with four hints, from a property of matter to a big giveaway. Fewer hints means more points, so every hint a student skips is something they already knew.',
  learn=['Connecting properties, period and size to an element','Metals, nonmetals and element families'],
  img='/welcome/img/trivia.webp'),
'Explore the Table': dict(
  topic='Interactive Periodic Table for Middle School',
  lead='An interactive periodic table. Students click any element to learn about it. There is no score, just discovery.',
  learn=['What each element is and where it sits on the table','How the table is organized']),
'Compound Lab': dict(
  topic='Build Molecules Game: Atoms, Bonds and Compounds',
  lead='Students drop atoms into the lab and drag them together to bond. Every atom has a set number of bonding hands, and when the atoms add up to a real compound like water, it snaps into its real shape.',
  learn=['Atoms combine to make molecules and compounds','Chemical formulas like H₂O and CO₂','Why some atoms can make more bonds than others']),
'Atom Builder': dict(
  topic='Build an Atom Game: Protons, Neutrons and Electrons',
  lead='Students drag protons and neutrons into the nucleus and electrons onto shells to build atoms, ions and isotopes. A live element card, mass number, charge and stability meter update as they go.',
  learn=['Protons decide the element','Mass number, isotopes and ions','Electron shells'],
  miss=['It points to the particle that is off: protons first, then neutrons, then electrons.'],
  img='/welcome/img/atom.webp'),
'Balance It': dict(
  topic='Balancing Chemical Equations Game',
  lead='A real balance scale: reactants on one pan, products on the other. Each coefficient drops a pack of molecules onto its pan as atom balls, and the beam tilts until every element matches.',
  learn=['Conservation of mass: atoms are never lost or made in a reaction','Coefficients versus subscripts','Counting atoms on both sides of an equation']),
'Atom Diner': dict(
  topic='Conservation of Mass Game: Rebuild Atoms into Dishes',
  lead='Students smash ingredients into atoms and rebuild them into the dishes customers ordered, before the customers lose patience.',
  learn=['Atoms are rearranged in a chemical reaction, never lost or made','Counting atoms in molecules']),
'Separation Station': dict(
  topic='Separating Mixtures Game',
  lead='Students build a factory line of magnets, sieves, filters, funnels, evaporators and stills to split a mixture apart, then run it and watch where every substance ends up.',
  learn=['Choosing separation methods from the properties of each substance','Mixtures versus pure substances','Magnetism, particle size, solubility and boiling point as properties'],
  miss=['The run shows which substance got stuck in a mix, with a 3-step hint.'],
  img='/welcome/img/sep.webp'),
'Evidence Lab': dict(
  topic='Physical and Chemical Properties Game: Identify Mystery Samples',
  lead='Students run tests on mystery samples and name each one. Fewer tests earns a higher detective rank.',
  learn=['Using properties like density, solubility and reactions to identify a substance','Telling whether a chemical reaction happened','Density as a characteristic property']),
'Particle Pen': dict(
  topic='States of Matter and Thermal Energy Simulation',
  lead='A glass chamber of glowing particles sits on a lab bench. Students control the energy to melt ice, boil water and lift a piston, predicting the temperature graph and what the particles do before every run. Then they design hand warmers and cold packs for customers.',
  learn=['Adding or removing thermal energy changes particle motion, temperature and state','Why the temperature stays flat while ice melts or water boils',
         'Gas pressure and temperature (a piston and a winter tire)','Designing a device that releases or absorbs thermal energy'],
  miss=['Particles are always drawn the same size, because “particles get bigger when hot” is a classic misconception.'],
  packs=['Heat and motion: melt, boil and freeze 100 g of water','Pressure: a piston and a tire','Hand warmer orders: chemical reactions that release or absorb energy'],
  img='/games/img/particle-pen.webp'),
'Material Lab': dict(
  topic='Synthetic Materials Game: From Natural Resources to Products',
  lead='Students trace plastics and medicines back to natural resources, test whether a reaction made a new substance, cook a corn-starch bioplastic and choose the material that meets every need for a real job.',
  learn=['Synthetic materials come from natural resources through chemical processes','Using characteristic properties to show a new substance formed',
         'How synthetic materials affect people and society'],
  img='/games/img/material-lab.webp'),
'Moonwatch': dict(
  topic='Moon Phases, Eclipses and Seasons Simulation',
  lead='Split screen: a top-down model of the Sun, Earth and Moon on one side and the view from Earth on the other. Students drag the Moon around its orbit to make a phase, line up an eclipse or show what someone in Australia sees. Seasons levels drag Earth around the Sun with its tilted axis.',
  learn=['Why the Moon has phases','What lines up for solar and lunar eclipses','How Earth’s tilt causes the seasons'],
  miss=['Every miss explains what the student actually made.'],
  img='/welcome/img/moon.webp'),
'Deep Time': dict(
  topic='Rock Layers and Relative Dating Game',
  lead='Students drag event cards into a timeline, oldest at the bottom, then press Build. The cliff plays that history: sediment settles, faults slide, magma pushes up and erosion wears it away. A wrong order visibly breaks a law and stops right there with the rule’s name.',
  learn=['Reading rock layers, faults and intrusions to put events in order','Using fossils to tell which living things came first',
         'How rock strata show Earth’s 4.6-billion-year history'],
  img='/welcome/img/strata.webp'),
'Pangaea Rebuild': dict(
  topic='Plate Tectonics and Continental Drift Game',
  lead='Students rebuild the supercontinent Pangaea from real evidence: fossils, glacier scratches and matching rocks. A continent only fits where its evidence matches. Then they predict what forms where plates meet.',
  learn=['Evidence for past plate motions','How fossils, rocks and glacier marks match across oceans','What forms at each kind of plate boundary']),
'Weather Desk': dict(
  topic='Weather Fronts and Air Masses Game',
  lead='Students are on air at a TV forecast desk over a real map of New York and the Great Lakes. They read the station data, drag fronts, air masses, highs and lows into place, forecast every city, then press play and watch tomorrow’s weather sweep in.',
  learn=['How air masses and fronts cause changes in weather','Reading temperature, wind, humidity and pressure',
         'Sea breezes, lake-effect snow and ocean currents'],
  packs=['Front levels with a forecast for every city','Cause levels: air-mass factory, sea breeze, lake-effect bands and ocean currents']),
'Water’s Journey': dict(
  topic='Water Cycle Game',
  lead='Each level gives a water drop a start and a goal across a cross-section of New York, from the Atlantic to the Adirondacks. Students build the trip from process cards (evaporate, transpire, condense, rain, snow, melt, flow, soak in) and tag what drives each step: the Sun, gravity or cooling.',
  learn=['The processes of the water cycle','How the Sun’s energy and gravity drive water through it','Why temperature decides whether water melts, freezes or condenses'],
  miss=['The first impossible step stops the drop and says why, like rain below freezing or melting at −14 °C.']),
'Earth Engine': dict(
  topic='Rock Cycle Game',
  lead='A client orders a rock. Students work out which rock it is from its texture, then route a sample through the rock cycle with process cards (weather, settle, compact, heat and squeeze, melt, cool, erupt, uplift) and tag the energy behind each: the Sun or Earth’s internal heat.',
  learn=['Igneous, sedimentary and metamorphic rocks and how they form','The energy that drives the rock cycle',
         'How Earth’s processes work over very different time scales, from days to millions of years']),
'Planet Steward': dict(
  topic='Human Impact and Climate Change Game',
  lead='Students run a town’s environment office. They place river sensors to prove which source pollutes the river, predict the year the landfill fills, read 140 years of temperature, carbon dioxide and solar data, and choose an emissions path for 2100.',
  learn=['Monitoring and reducing human impact on the environment','How population and how much each person uses add up to total impact',
         'Evidence for what is causing global temperatures to rise'],
  miss=['Monitoring alone never fixes anything. Climate numbers are rounded from NASA, NOAA and IPCC summaries.'],
  img='/games/img/planet-steward.webp'),
'Hazard HQ': dict(
  topic='Natural Hazards Game: Floods, Hurricanes, Earthquakes and Tsunamis',
  lead='Students run a hazard operations center. They read hazard history maps to predict where the next flood, hurricane or earthquake is most likely, place tsunami buoys and quake sensors to predict warning time, read a volcano’s signals and protect a river town on a budget.',
  learn=['Using past data to forecast natural hazards','How early-warning technology gives people time to act',
         'Choosing defenses that reduce damage'],
  img='/games/img/hazard-hq.webp'),
'Prospector': dict(
  topic='Natural Resources Game: Minerals, Oil, Coal and Groundwater',
  lead='Students run a survey company searching for copper, oil, groundwater, gold and coal. They predict where each resource collects from how it formed, place drills and wells, then budget an aquifer and a mine to make them last.',
  learn=['Why minerals, fossil fuels and groundwater are unevenly spread','How geologic processes formed these resources over thousands to millions of years',
         'Why these resources are limited'],
  img='/games/img/prospector.webp'),
}

# Each game's key in the app (/play/?game=<key> opens it). Used by the Share to Google Classroom button.
KEYS = {
 'Cell Shop':'cell','Ripple':'ripple','Pup Predictor':'pup','Island Drift':'drift','Case Files':'casefile','Sun Factory':'sunfac',
 'Code Blue':'codeblue','Ecosystem Engineer':'ecoeng','Breeder’s Choice':'breeder','Bone Detective':'bones',
 'Laser Maze':'laser','Blackout!':'blackout','Coaster Architect':'coaster','Space Courier':'courier','Keep It Frozen':'frozen',
 'Field Golf':'fields','Wave Tuner':'waves','Siege Lab':'siege','Gravity & Scale':'gravity','Signal Station':'signal','Crash Lab':'crash',
 'Speed Find':'speed','Element Trivia':'trivia','Explore the Table':'explore','Compound Lab':'lab','Atom Builder':'atom',
 'Balance It':'balance','Atom Diner':'diner','Separation Station':'sep','Evidence Lab':'evidence','Particle Pen':'ppen','Material Lab':'matlab',
 'Moonwatch':'moon','Deep Time':'strata','Pangaea Rebuild':'pangaea','Weather Desk':'weather','Water’s Journey':'water',
 'Earth Engine':'rocks','Planet Steward':'steward','Hazard HQ':'hazard','Prospector':'prospect',
}

# Which subject page each subject goes to.
SUBJECTS = {
 'life':  dict(slug='life-science',   name='Life Science',  h1='Middle School Life Science Games and Simulations',
               blurb='Cells, body systems, ecosystems, genetics, natural selection and evidence for evolution. Every game is built on a middle school NGSS life science standard.'),
 'phys':  dict(slug='physics',        name='Physics',       h1='Middle School Physics Games and Simulations',
               blurb='Forces and motion, Newton’s laws, energy, heat, electricity and magnetism, waves, light and digital signals.'),
 'chem':  dict(slug='chemistry',      name='Chemistry',     h1='Middle School Chemistry Games and Simulations',
               blurb='The periodic table, atoms and molecules, states of matter, chemical reactions, conservation of mass, mixtures and synthetic materials.'),
 'earth': dict(slug='earth-and-space-science', name='Earth and Space Science', h1='Middle School Earth and Space Science Games and Simulations',
               blurb='Moon phases and eclipses, gravity and the solar system, rock layers, the rock and water cycles, plate tectonics, weather, natural hazards, resources and climate.'),
}
