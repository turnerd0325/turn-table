/* Turn-Table teacher help: a sticky Help button with quick answers, a "reset a student's PIN" finder,
   and a "What's new" window shown once to teachers who have not seen the latest updates.
   TEACHER PAGES ONLY. Nothing in this file runs on a student screen: it stays hidden unless a teacher
   is signed in and a teacher screen is showing.

   To add an update: put a new entry at the TOP of CHANGELOG (id = "YYYY-MM-DD", add a letter for a second
   entry on one day: "2026-12-09b"). Teachers see every entry newer than the last one they closed.
   To add an answer: add a line to FAQ.                                                                     */
(function (global) {
  'use strict';

  var SUPPORT = 'dennisturner@thesciencehooklab.com';
  var C = null;            /* config from init() */
  var fab = null, panel = null, backdrop = null, modalEl = null, lastFocus = null;
  var wnChecked = false;
  var TEACHER_SCREENS = { 's-tdash': 1, 's-teacher': 1, 's-progress': 1, 's-thist': 1, 's-cg': 1, 's-tfb': 1, 's-tfound': 1 };

  /* ------------------------------------------------------------------ content */
  var CHANGELOG = [
    {
      id: '2026-12-27e', date: '2026-12-27', title: 'A calculator in the math games',
      improvements: [
        ['Calculator button', 'The 16 math games now have a Calculator button next to Show work and Formula. It has the keys those games need: squares, square roots, powers and brackets, plus sin for the angles in Siege Lab. It shows the whole problem as students type, and it works with touch, a mouse or the keyboard.'],
        ['Hide it when you want', 'In Teacher Twist you can hide the calculator for a class when you want the arithmetic done by hand.']
      ]
    },
    {
      id: '2026-12-27d', date: '2026-12-27', title: 'Show work pad and formula card in the math games',
      improvements: [
        ['A pad to show their work', 'In the 16 games that use math (Siege Lab, Crash Lab, Space Courier, Particle Pen, Pup Predictor, Atom Builder and more), students tap Show work and write out their math with a finger, a stylus or the mouse. They can hide the pad and their work stays on it for that level.'],
        ['A formula for each level', 'A Formula button shows the formula for the level being played. It stays hidden during Pre-Tests and Post-Tests.'],
        ['You choose in Teacher Twist', 'Set Show work to Required and students must write some work on the pad before they can check an answer on a math level. You can also hide the Formula button. Drawings stay on the student’s device: they are never saved or sent anywhere.']
      ]
    },
    {
      id: '2026-12-27c', date: '2026-12-27', title: 'Siege Lab: Topple the Tower',
      improvements: [
        ['Two new tower levels', 'Siege Lab has a new pack, Topple the Tower (levels 10 and 11). Students launch at a tower of wooden crates and then a tower of stone blocks. A block breaks only if the projectile hits it with enough kinetic energy, so a slow or light shot bounces off.'],
        ['Misses explain the science', 'When a shot bounces off, students see the speed and energy it hit with and how much the blocks need. The stone tower shows that a fast pumpkin still carries less energy than a heavier iron ball (MS-PS3-1).'],
        ['Tests stay the same', 'The Pre-Test and Post-Test use the same levels as before, so earlier scores still compare.']
      ]
    },
    {
      id: '2026-12-27b', date: '2026-12-27', title: 'More realistic game art',
      improvements: [
        ['Real-looking scenes in 21 games', 'Crash Lab, Hazard HQ, Moonwatch, Gravity & Scale, Space Courier, Deep Time, Earth Engine, Water’s Journey, Planet Steward, Ripple, Ecosystem Engineer, Weather Desk, Pangaea Rebuild, Prospector, Siege Lab, Wave Tuner, Keep It Frozen, Breeder’s Choice, Field Golf, Coaster Architect and Evidence Lab now use realistic skies, rock, water, land and space pictures.'],
        ['Same games, same answers', 'Only the art changed. Levels, scoring, Pre-Tests and Post-Tests work exactly as before, and each game loads only its own pictures.']
      ]
    },
    {
      id: '2026-12-27', date: '2026-12-27', title: 'Nothing cut off on Chromebook screens',
      improvements: [
        ['Every word and picture fits', 'Labels, hint cards, info cards and buttons now show in full in every game, on Chromebook and computer screens. Long level stories have a Read button that opens the whole story.'],
        ['Dragging parts works again', 'In Cell Shop, Keep It Frozen, Pangaea Rebuild and Weather Desk, students can drag or tap parts into place again on Chromebooks and computers.'],
        ['Separation Station machines', 'The machines now sit above the belt, so the Run button is always in view.']
      ]
    },
    {
      id: '2026-12-21c', date: '2026-12-21', title: 'Bigger game screens',
      improvements: [
        ['The game fills the screen', 'In every game, the game picture now takes up most of the screen on Chromebooks and computers. Directions, controls and info cards sit in a panel on the right side of the game.'],
        ['Fold the controls away', 'A round button on the edge of that panel tucks it into a small Controls tab, so students can see the whole game. Tap the tab to bring the controls back.'],
        ['Bigger boards in the chemistry games', 'The belt in Separation Station, the lab bench in Evidence Lab and the periodic tables in Speed Find, Element Trivia and Explore the Table now grow to fill the screen.']
      ]
    },
    {
      id: '2026-12-21b', date: '2026-12-21', title: 'Game sounds and a new win screen',
      improvements: [
        ['Game sounds', 'Every game now plays short, quiet sounds when students pick up and place pieces, get an answer right or wrong, and earn stars. Sounds are off during Pre-Tests and Post-Tests. Students can mute them with the speaker button at the top of the screen, and the choice is remembered on that Chromebook.'],
        ['New win screen', 'Stars now land one at a time, followed by a Science says fact and a big Next level button. When a level is not passed yet, a clear Not yet card explains what went wrong and puts Try again first.'],
        ['Science Check after the stars', 'Students see their stars first. The Science Check question opens right after, and the Next level button waits until it is answered.'],
        ['Smaller fixes', 'Badges now appear as a small card in the corner instead of over the game, the orange pointer no longer stays on screen after a click, and Cell Shop, Deep Time and Compound Lab no longer scroll on a 13-inch Chromebook.']
      ]
    },
    {
      id: '2026-12-21', date: '2026-12-21', title: 'Eleven new games and a fairer Science Check',
      games: [
        { name: 'Particle Pen', where: 'Chemistry menu', alignment: 'MS-PS1-4 (particle motion, temperature and state when thermal energy is added or removed) and MS-PS1-6 (devices that release or absorb thermal energy).',
          purpose: 'Students control the energy in a chamber of particles. They melt ice, boil water and lift a piston, then fill orders for hand warmers and cold packs. The particles move the way the science says they should.',
          how: ['Students predict the graph or the result first.', 'They add or remove energy, or choose the chemicals for a pack.', 'They press Run and watch the particles. A miss explains what went wrong.'] },
        { name: 'Code Blue', where: 'Life Science menu', alignment: 'MS-LS1-3 (body systems working together) and MS-LS1-8 (sense receptors, nerves and the brain).',
          purpose: 'Patients arrive with symptoms. Students predict which body system starts the problem, run tests on a body scan and build the cause chain. Later levels send signals from the senses through nerves to the brain for reflexes and memory.',
          how: ['Students predict the system that starts the problem.', 'They choose tests and build the chain of systems.', 'Fewer tests and no mistakes earn more stars.'] },
        { name: 'Ecosystem Engineer', where: 'Life Science menu', alignment: 'MS-LS2-1 (resources and populations), MS-LS1-4 (animal behavior and plant structures in reproduction) and MS-LS2-5 (designs that protect biodiversity).',
          purpose: 'Students read habitat data to predict where a population stops growing, design flowers and fruit for the animals that spread pollen and seeds, and restore a riverbank, a farm and a lake on a budget.',
          how: ['Students predict first.', 'They choose the data, the traits or the design.', 'They run it and check every goal. Misses explain the misconception.'] },
        { name: 'Breeder’s Choice', where: 'Life Science menu', alignment: 'MS-LS1-5 (genes and environment), MS-LS3-1 (mutations and proteins) and MS-LS4-5 (selective breeding and genetic engineering).',
          purpose: 'Students grow beans, pumpkins and hydrangeas to see what genes decide and what the environment decides, change real DNA letters to see what a mutation does, and breed corn and guide dogs over generations.',
          how: ['Students predict the result.', 'They set the conditions, change the DNA or choose the parents.', 'They grow or breed and compare with their prediction.'] },
        { name: 'Planet Steward', where: 'Earth & Space menu', alignment: 'MS-ESS3-3 (monitoring and reducing human impact), MS-ESS3-4 (population and resource use) and MS-ESS3-5 (rising global temperatures).',
          purpose: 'Students run a town’s environment office. They place sensors to find a river polluter and fix it on a budget, see how population and use per person fill a landfill, and read 140 years of climate data to plan a path to 2100.',
          how: ['Students predict first.', 'They place sensors or choose actions within a budget.', 'They run it and see whether every goal is met.'] },
        { name: 'Hazard HQ', where: 'Earth & Space menu', alignment: 'MS-ESS3-2 (using data to forecast natural hazards and reduce their effects).',
          purpose: 'Students use 50 years of floods, hurricanes and earthquakes to forecast where and when the next one will hit, place tsunami and earthquake sensors to buy minutes of warning, read a volcano’s signals and defend a town on a budget.',
          how: ['Students read the data and predict.', 'They choose spots, sensors or a plan.', 'They run it, and misses explain what the data showed.'] },
        { name: 'Bone Detective', where: 'Life Science menu', alignment: 'MS-LS4-2 (similarities in anatomy and common ancestry) and MS-LS4-3 (comparing embryos).',
          purpose: 'Students find the same bones hiding in wings, flippers and legs, put walking-whale fossils in order, predict where to dig for a fish with wrists, line up embryos and build the case for the whale’s closest living relative.',
          how: ['Students predict first.', 'They tap bones, order fossils or match embryos.', 'They check the evidence, and misses explain the mistake.'] },
        { name: 'Prospector', where: 'Earth & Space menu', alignment: 'MS-ESS3-1 (how geologic processes make mineral, energy and groundwater resources uneven).',
          purpose: 'Students run a survey company. They use how each resource formed to predict where it is: copper near old magma, oil under rock domes, water in sand and gravel and gold where rivers slow. Then they budget an aquifer and a copper mine so they last.',
          how: ['Students predict where the resource formed.', 'They choose drill spots or a plan.', 'They drill or run the years and see if they were right.'] },
        { name: 'Material Lab', where: 'Chemistry menu', alignment: 'MS-PS1-3 (synthetic materials come from natural resources and affect society).',
          purpose: 'Students trace a plastic bottle back to oil and aspirin back to willow bark, test whether a reaction made a new substance, cook a corn-starch bioplastic and choose the right material for a water bottle, a jacket and a firefighter’s suit.',
          how: ['Students predict first.', 'They order the steps, run tests or set the recipe.', 'They choose a material using the test results.'] },
        { name: 'Signal Station', where: 'Physics menu', alignment: 'MS-PS4-3 (digital signals are a more reliable way to send information than analog signals).',
          purpose: 'Students rebuild a picture from bits, encode a word in binary, sample a sound wave, race analog and digital signals through noisy towers, place a repeater, catch a flipped bit and plan the link that brings a photo home from Mars.',
          how: ['Students predict first.', 'They set the bits, the cut-off or the plan.', 'They send it, and misses name the misconception.'] },
        { name: 'Crash Lab', where: 'Physics menu', alignment: 'MS-PS2-1 (Newton’s third law and designing for two colliding objects).',
          purpose: 'Students measure the equal and opposite forces when a truck meets a car, choose cart masses for bounces and sticks, save a falling egg, size a crumple zone and design a bumper, a phone case and a five-star car.',
          how: ['Students predict first.', 'They choose masses, pads or safety parts.', 'They run the crash and see the forces. Misses explain what went wrong.'] }
      ],
      improvements: [
        ['The new games are open for your classes', 'All eleven new games are switched on for your classes. To hide one, turn it off in your class’s game list on your dashboard. Every new game has nine levels in three packs, a Pre-Test and Post-Test, and works with Teacher Twist.'],
        ['Science Check asks only what students have played', 'Science Check questions about a later level now wait until the student has finished that level. General review questions can still come up any time.']
      ]
    },
    {
      id: '2026-12-17', date: '2026-12-17', title: 'Live Quiz: explanations, question swapping and 510 new questions',
      improvements: [
        ['Why the answer is correct', 'Every built-in question now comes with an explanation. It pops up on the projector after the answer is revealed, and students see it on their own screens in live and assigned quizzes.'],
        ['Common misconceptions', 'When one of the wrong choices is something students commonly believe, a second box appears next to the explanation and clears it up.'],
        ['Preview and swap questions', 'Before a Live Quiz, tap Preview & swap questions. Swap any question, choose a specific one from the bank, or deal a whole new set.'],
        ['A bigger question bank', '510 new questions, so there are now 1,530: 30 for every topic at each of the three levels.']
      ]
    },
    {
      id: '2026-12-13', date: '2026-12-13', title: 'Teacher Twist (work in progress) and a new dashboard',
      improvements: [
        ['Teacher Twist: your own spin on the games', 'On your dashboard, under your class code. Add a note, a goal for any game or your own warm-up questions. Students see them while they play.'],
        ['Ready-made ideas', 'Pick a game and tap one of three common goals for it, then edit it if you like.'],
        ['Easier science questions', 'Switch a class to Easier and the typed Science Check gives helpful words and a sentence starter from the first try.'],
        ['A clearer dashboard', 'Bigger Play the games button, colored tabs and a more compact class code area.'],
        ['Still a work in progress', 'More is coming, and I want as much teacher input as possible. Email me your idea at dennisturner@thesciencehooklab.com or text me at (518) 245-6916.']
      ]
    },
    {
      id: '2026-12-11', date: '2026-12-11', title: 'Clearer directions, fairer answers, one-screen games',
      improvements: [
        ['Step-by-step directions with a pointer', 'In the subject games, Separation Station, Laser Maze, Blackout!, Coaster Architect and Evidence Lab, the yellow direction bar now gives one numbered step at a time, says where to look (LEFT, RIGHT, BELOW), and an animated hand points to the exact spot whenever the next step moves to a different part of the screen.'],
        ['How to play card', 'Each subject game opens with a short How to play card the first time a student plays it, and whenever a level adds something new. Students can reopen it any time with the How to play button.'],
        ['No more answer patterns', 'Answer choices are now shuffled in every game, and the right answer is no longer the longest one. In Case Files, clue numbers are shuffled each time and the evidence list follows the order the student opened the clues, so the first few are not always the right ones.'],
        ['Case Files notebook in three steps', 'The Field Notebook now walks students through Claim, then Evidence, then Reasoning, one tab at a time, so the whole case fits on one screen.'],
        ['Fits on one screen', 'Games were resized so they can be played on a 13-inch Chromebook with little or no scrolling.']
      ]
    },
    {
      id: '2026-12-09', date: '2026-12-09', title: 'Five new games, plus fixes',
      games: [
        { name: 'Water’s Journey', where: 'Earth & Space menu', alignment: 'MS-ESS2-4: the water cycle, driven by energy from the Sun and by gravity.',
          purpose: 'Students plan one water drop’s whole trip through the water cycle (evaporate, condense, wind, rain, snow, melt, sublimate, transpire, flow downhill, soak in) across a map of the Atlantic, the Hudson Valley and the Adirondacks, and tag what powers every move: the Sun, gravity or cooling. Temperatures matter: below 0 °C clouds drop snow and ice can’t melt.',
          how: ['Students tap process cards to build the trip in order.', 'Under each card they tag what powers it: Sun, gravity or cooling.', 'They press Run the trip. An impossible move stops the drop and explains why. A perfect trip on the first run earns 3 stars.'] },
        { name: 'Earth Engine', where: 'Earth & Space menu', alignment: 'MS-ESS2-1 (the rock cycle and the energy that drives it) and MS-ESS2-2 (processes acting over very different time scales).',
          purpose: 'Students fill rock orders by routing a sample through the rock cycle: weathering and erosion, settling, compaction, burial, heat and pressure, melting, cooling, eruption and uplift. Later orders only describe the rock (crystal size, layers, bands, glassy), so students must identify it from its texture. Deep Time levels add geologic time limits.',
          how: ['Students read the order, then tap cards to build the route.', 'They tag each step’s energy source: the Sun (surface) or Earth’s internal heat.', 'They press Run and watch millions of years go by. Wrong rocks and impossible steps get an explanation.'] },
        { name: 'Sun Factory', where: 'Life Science menu', alignment: 'MS-LS1-6 (photosynthesis cycles matter and energy) and MS-LS1-7 (food molecules are rearranged in respiration).',
          purpose: 'Students run a sealed jar of plants and snails. They set the plants, snails, lamp hours and brightness, predict the oxygen graph, then run the day. A carbon ledger shows every carbon atom moving between the air and the plant, so students see atoms rearranged, never created. It targets the big misconceptions: plants respire too, and a plant’s mass comes from the air.',
          how: ['Students set the controls (gray ones are locked for that level).', 'They pick the shape they predict for the oxygen line and answer the why-question.', 'They press Run and watch the jar, the live graph and the reactions light up. Prediction and goals right on the first run earns 3 stars.'] },
        { name: 'Siege Lab', where: 'Physics menu', alignment: 'MS-PS2-1 (Newton’s third law in collisions), MS-PS2-2 (mass and motion), MS-PS3-1 (kinetic energy, mass and speed) and MS-PS3-5 (energy transfer).',
          purpose: 'A catapult on wheels. Students store energy (counterweight and pull-back), pick a pumpkin, stone or iron ball, aim, and predict the landing, the wall result or the recoil before they fire. Energy bars show the stored energy moving into the projectile, force arrows show equal and opposite forces on impact, and the catapult rolls back. The final level flips to defense: choose a wall facing that lowers the force.',
          how: ['Students set the counterweight, pull-back and projectile, then drag the red aim handle.', 'They predict: drag the blue flag to the landing spot, or choose what the wall or catapult will do.', 'They fire. Each level allows 3 shots; prediction and goal right on the first shot earns 3 stars.'] },
        { name: 'Gravity & Scale', where: 'Physics menu', alignment: 'MS-PS2-4 (gravity depends on mass and distance), MS-ESS1-2 (gravity and orbits in the solar system) and MS-ESS1-3 (scale properties of solar system objects).',
          purpose: 'Students place Moons, Earths and Jupiters to bend a space probe’s path through a target, launch satellites into orbit around light and heavy stars, and use real data to build the solar system to scale: an AU distance line, planet sizes, and a 1-meter-Sun model of the solar system that spans a town.',
          how: ['Slingshot levels: tap a spot, pick a planet, predict, then launch.', 'Orbit levels: choose a launch speed and predict crash, orbit or escape.', 'Scale levels: convert the data in the table and place or choose the answer.'] }
      ],
      improvements: [
        ['The new games are open for your classes', 'All five new games are switched on for your existing classes. To hide one, flip its switch under “Games for your class” on your dashboard. Every new game has a Pre-Test and Post-Test, Science Check questions, and new Live Quiz questions in Class Games.'],
        ['Case Files scores now save', 'Case Files stars were not reaching your dashboard. That is fixed, and new scores show up in Roster & scores. Rounds played before December 9 may not appear.'],
        ['Roster & scores: one game at a time', 'A new Game dropdown shows one game level by level, and the student name column stays in place when you scroll sideways.']
      ]
    },
    {
      id: '2026-12-04', date: '2026-12-04', title: 'Clearer sign-in and built-in help',
      improvements: [
        ['Separate Student and Teacher sign-in', 'The first screen now shows a Student Login Area and a Teacher Login side by side, in different colors, so students and teachers land in the right place.'],
        ['Reset a student’s PIN in a few taps', 'A new “Student forgot their PIN?” button on your dashboard and in the Help panel. Search a nickname, tap Reset PIN, and the student chooses a new PIN the next time they log in.'],
        ['Help button on every teacher page', 'The Help button at the bottom right opens quick answers about getting students in, PINs and passwords, games, tests and billing, with a way to reach us if you are still stuck.'],
        ['This window', 'What’s new opens once when there is something you have not seen. You can open it again any time from the Help panel.']
      ]
    },
    {
      id: '2026-12-03', date: '2026-12-03', title: 'Case Files and a cleaner look',
      games: [{
        name: 'Case Files',
        where: 'Life Science menu',
        alignment: 'NGSS Science and Engineering Practice 7, engaging in argument from evidence, with middle school life, physical and earth and space science standards (MS-LS, MS-PS and MS-ESS).',
        purpose: 'Students practice claim, evidence and reasoning (CER). Each of the 8 cases is a science mystery scene with detailed clues. Some clues are real evidence and two are red herrings, so students have to decide what actually supports their claim and explain why.',
        how: [
          'Open Case Files from the Life Science menu. If it is locked for your class, flip its switch under “Games for your class” on your dashboard.',
          'Students tap the pins in the scene to inspect clues. Every clue goes into their Field Notebook.',
          'They pick a claim, check the clues that are real evidence, and choose the reasoning that connects them. Wrong answers get a short debrief, so they can try again.',
          'Solving a case on the first submission earns 3 stars.',
          'Turn on Projector mode for big text when you want to discuss a case with the whole class.'
        ]
      }],
      improvements: [
        ['Getting started checklist', 'Teachers on a free trial now see a short checklist at the top of the dashboard: make a class, run a class game, get students playing on their own, and share feedback.'],
        ['New look', 'The dashboard, teacher pages and student sign-in have a cleaner, easier-to-read design.']
      ]
    }
  ];

  /* group, question, answer. **bold** is supported. action: optional button. */
  var FAQ = [
    ['Getting students in', 'How do my students join my class?',
      'Give them your **class code** (on your dashboard under Your classes). Students open **{host}**, tap **I’m new here**, and type a nickname, a 4-digit PIN and the 6-letter class code. Remind them: a nickname, never their full name.'],
    ['Getting students in', 'Where do I find or change my class code?',
      'Dashboard, then **Your classes**. The big code is shown with Copy code, Rename class, **New code** and Archive buttons. A new code only affects students who join after you make it.'],
    ['Getting students in', 'Can students use their real names?',
      'No. Students use a made-up nickname. Turn-Table refuses nicknames that look like a first and last name, and it never asks students for an email address.'],

    ['PINs and passwords', 'A student forgot their PIN',
      'Only you, their teacher, can reset it. Tap the button below, find the nickname, and tap **Reset PIN**. The student then taps **I’ve played before**, types their nickname, and chooses a new 4-digit PIN. Their scores are kept.',
      { label: 'Reset a student’s PIN', run: 'pin' }],
    ['PINs and passwords', 'A student is locked out after wrong tries',
      'After too many wrong PINs a student is locked for about 5 minutes. You can wait it out, or reset their PIN right away from the finder.',
      { label: 'Reset a student’s PIN', run: 'pin' }],
    ['PINs and passwords', 'I forgot my own password',
      'On the Teacher Login screen, type your email, then tap **Forgot your password?** A reset link is emailed to you. Open it, choose a new password (at least 8 characters) and you are signed in. If the email does not arrive, check your spam folder and the address you typed.'],

    ['Games and classes', 'How do I open or lock games for my class?',
      'On your dashboard, scroll to **Games for your class** and flip the switch beside each game. Open all and Lock all are above the list. Students see the change the next time they open their menu.'],
    ['Games and classes', 'How do I try a game myself?',
      'Tap **Play the games** at the top of your dashboard. Play any game as a student would. Nothing you do there is saved to a class.'],
    ['Games and classes', 'Where do I see my students’ scores?',
      'Use **Roster & scores** for every student and game, or **Progress & data** for class-level results. The roster can be downloaded as a summary CSV or an every-round CSV.',
      { label: 'Open Roster & scores', run: 'roster' }],
    ['Games and classes', 'How do the Pre-Test and Post-Test work?',
      'On your dashboard, the **Pre-Test and Post-Test** card has a switch for each game: Closed, Pre-Test open or Post-Test open. Each student takes each test once, with the same questions both times and no hints. Compare the two to see growth.'],
    ['Games and classes', 'How do I run a live class game?',
      'Tap **Class Games** on your dashboard, set up the game and start it. Students tap **Class Game** on their menu and type the 4-digit code shown on your screen.'],

    ['Account and billing', 'How do I manage billing or cancel?',
      'Tap **Manage billing** on your dashboard. You can update your card, see receipts or cancel there. If you cancel, you keep access until the end of the period you have already paid for (or the end of your free trial) and you will not be charged again.'],
    ['Account and billing', 'How does the free trial work?',
      'The trial is 7 days with a card on file and nothing is charged until it ends. Cancel any time before then and you will not be charged.'],

    ['School devices and privacy', 'The site or student login will not load on a school Chromebook',
      'A school web filter is usually blocking it. Ask your IT team to allow **turntable.thesciencehooklab.com** and **alhnylmjsvumbjnhsior.supabase.co**. Students do not need any other site.'],
    ['School devices and privacy', 'What student information does Turn-Table store?',
      'A nickname, a hashed PIN, the class code and game scores. No real names, emails or ads on student screens, and teachers only see their own classes. You can delete a student and all of their scores from Roster & scores. Full details are on the [privacy page](/privacy/).']
  ];

  /* ------------------------------------------------------------------ small helpers */
  function el(tag, attrs) {
    var n = document.createElement(tag), i, k, v;
    if (attrs) for (k in attrs) { v = attrs[k]; if (v === false || v == null) continue; if (k === 'class') n.className = v; else if (k.slice(0, 2) === 'on') n[k] = v; else n.setAttribute(k, v === true ? '' : v); }
    for (i = 2; i < arguments.length; i++) add(n, arguments[i]);
    return n;
  }
  function add(n, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(n, x); }); return; }
    n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  /* **bold**, [text](/path) and {host} only. Everything else is plain text. */
  function rich(str) {
    var out = document.createDocumentFragment(), host = (C && C.host) || (location.host || 'turntable.thesciencehooklab.com') + '/play';
    str = String(str).replace(/\{host\}/g, host);
    str.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)]*\))/).forEach(function (p) {
      var m;
      if (!p) return;
      if (p.slice(0, 2) === '**') out.appendChild(el('b', null, p.slice(2, -2)));
      else if ((m = p.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/))) out.appendChild(el('a', { href: m[2], target: '_blank', rel: 'noopener' }, m[1]));
      else out.appendChild(document.createTextNode(p));
    });
    return out;
  }
  function lsGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function teacherReady() { var t = C && C.ta && C.ta(); return !!(t && t.me && t.me.teacher && !(C.student && C.student())); }

  /* ------------------------------------------------------------------ styles */
  function injectCss() {
    if (document.getElementById('tthCss')) return;
    var s = document.createElement('style'); s.id = 'tthCss';
    s.textContent = [
      '.tth-fab{position:fixed;right:20px;bottom:20px;z-index:40;display:inline-flex;align-items:center;gap:10px;padding:12px 20px 12px 12px;border:0;border-radius:999px;background:#12283b;color:#fff;font:700 17px/1 "Inter",system-ui,sans-serif;letter-spacing:.01em;cursor:pointer;box-shadow:0 10px 26px -8px rgba(18,40,59,.65),0 0 0 3px #f08a2c}',
      '.tth-fab:hover{background:#1c3a52}.tth-fab:focus-visible{outline:3px solid #f08a2c;outline-offset:4px}',
      '.tth-fab .q{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#f08a2c;color:#12283b;font-size:20px;font-weight:900}',
      '@media (max-width:560px){.tth-fab{right:12px;bottom:12px;padding:10px 16px 10px 10px;font-size:16px}}',
      '.tth-back{position:fixed;inset:0;z-index:70;background:rgba(18,40,59,.55)}',
      '.tth-panel{position:fixed;top:0;right:0;bottom:0;z-index:71;width:min(460px,100vw);display:flex;flex-direction:column;background:#fff;color:#12283b;box-shadow:-18px 0 44px -18px rgba(18,40,59,.5);font-family:"Inter",system-ui,sans-serif}',
      '.tth-head{padding:20px 22px 14px;background:#12283b;color:#fff;display:flex;gap:12px;align-items:flex-start;justify-content:space-between}',
      '.tth-head h2{margin:0;font-size:24px;font-weight:800;color:#fff}.tth-head p{margin:4px 0 0;font-size:14.5px;color:rgba(255,255,255,.82)}',
      '.tth-x{flex:none;border:0;background:rgba(255,255,255,.14);color:#fff;width:38px;height:38px;border-radius:10px;font-size:22px;line-height:1;cursor:pointer}.tth-x:hover{background:rgba(255,255,255,.26)}',
      '.tth-scroll{flex:1;overflow:auto;padding:16px 22px 10px}',
      '.tth-search{width:100%;box-sizing:border-box;padding:12px 14px;font-size:16px;border:2px solid #c9d2dc;border-radius:10px;margin:0 0 12px}.tth-search:focus{border-color:#18806a;outline:none}',
      '.tth-quick{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 16px}',
      '.tth-qb{padding:11px 10px;border-radius:10px;border:2px solid #12283b;background:#fff;color:#12283b;font:700 14.5px/1.25 "Inter",system-ui,sans-serif;cursor:pointer;text-align:center}.tth-qb:hover{background:#f1f5f9}',
      '.tth-qb.pri{grid-column:1/-1;background:#f08a2c;border-color:#f08a2c;color:#12283b;font-size:16px;padding:13px}.tth-qb.pri:hover{background:#e47d1f}',
      '.tth-g{margin:18px 0 6px;font-size:12.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#4d6073}',
      '.tth-q{border:1px solid #dde3ea;border-radius:12px;margin:0 0 8px;background:#fff}.tth-q[open]{border-color:#18806a;box-shadow:0 0 0 1px #18806a inset}',
      '.tth-q summary{cursor:pointer;list-style:none;padding:13px 40px 13px 14px;font-weight:700;font-size:15.5px;line-height:1.35;position:relative}',
      '.tth-q summary::-webkit-details-marker{display:none}.tth-q summary::after{content:"+";position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:22px;font-weight:600;color:#18806a}.tth-q[open] summary::after{content:"\\2212"}',
      '.tth-a{padding:0 14px 14px;font-size:15px;line-height:1.55;color:#243447}.tth-a a{color:#12634f;font-weight:600}.tth-a .tth-qb{margin-top:10px;display:inline-block;padding:10px 16px}',
      '.tth-none{padding:18px;border:1px dashed #c9d2dc;border-radius:12px;text-align:center;color:#4d6073;font-size:15px}',
      '.tth-foot{padding:14px 22px 18px;border-top:1px solid #dde3ea;background:#f6f8fa;font-size:14.5px;line-height:1.45}.tth-foot a{display:inline-block;margin-top:8px;padding:11px 16px;border-radius:10px;background:#18806a;color:#fff;font-weight:700;text-decoration:none}.tth-foot a:hover{background:#146f5c}',
      '.tth-m{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(18,40,59,.6);font-family:"Inter",system-ui,sans-serif}',
      '.tth-mc{background:#fff;color:#12283b;width:min(640px,100%);max-height:min(88vh,860px);display:flex;flex-direction:column;border-radius:18px;overflow:hidden;box-shadow:0 30px 70px -20px rgba(0,0,0,.6)}',
      '.tth-mh{padding:20px 24px 16px;border-bottom:1px solid #dde3ea;display:flex;gap:12px;justify-content:space-between;align-items:flex-start}.tth-mh h2{margin:0;font-size:24px;font-weight:800}.tth-mh p{margin:4px 0 0;color:#4d6073;font-size:14.5px}',
      '.tth-mh .tth-x{background:#eef1f5;color:#12283b}.tth-mh .tth-x:hover{background:#dde3ea}',
      '.tth-mb{padding:6px 24px 8px;overflow:auto;flex:1}.tth-mf{padding:14px 24px 18px;border-top:1px solid #dde3ea;display:flex;gap:10px;justify-content:flex-end;background:#f6f8fa}',
      '.tth-btn{padding:12px 22px;border-radius:10px;border:0;background:#18806a;color:#fff;font:700 16px/1 "Inter",system-ui,sans-serif;cursor:pointer}.tth-btn:hover{background:#146f5c}.tth-btn.ghost{background:#fff;color:#12283b;border:2px solid #c9d2dc}.tth-btn.ghost:hover{background:#f1f5f9}.tth-btn.warn{background:#a84e12}.tth-btn.warn:hover{background:#8f410d}',
      '.tth-rel{margin:18px 0 0;padding-top:16px;border-top:1px solid #dde3ea}.tth-rel:first-child{margin-top:12px;padding-top:0;border-top:0}',
      '.tth-date{display:inline-block;padding:3px 10px;border-radius:999px;background:#eaf5f1;color:#12634f;font-size:12.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}',
      '.tth-rel h3{margin:8px 0 10px;font-size:20px;font-weight:800}.tth-rel h4{margin:16px 0 6px;font-size:13px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:#4d6073}',
      '.tth-game{border:2px solid #18806a;border-radius:14px;padding:16px 18px;background:#f4faf8}.tth-game h5{margin:0 0 2px;font-size:20px;font-weight:800}.tth-game .where{margin:0 0 10px;font-size:13.5px;font-weight:700;color:#12634f}',
      '.tth-game dt{margin:10px 0 2px;font-size:12.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#4d6073}.tth-game dd{margin:0;font-size:15px;line-height:1.55}.tth-game ol{margin:4px 0 0;padding-left:20px;font-size:15px;line-height:1.55}.tth-game li+li{margin-top:4px}',
      '.tth-imp{margin:0;padding:0;list-style:none}.tth-imp li{padding:10px 0;border-bottom:1px solid #eef1f5;font-size:15px;line-height:1.5}.tth-imp li:last-child{border-bottom:0}.tth-imp b{display:block;font-size:15.5px}',
      '.tth-pin-row{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eef1f5}.tth-pin-row b{font-size:16px}.tth-pin-row small{display:block;color:#4d6073;font-size:13px}',
      '.tth-tag{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:#fff1e2;color:#a84e12;font-size:11.5px;font-weight:800;text-transform:uppercase}',
      '.tth-ok{margin:0 0 10px;padding:11px 13px;border-radius:10px;background:#eaf5f1;border:1px solid #c5e2d9;color:#0f3f34;font-size:15px;line-height:1.45}.tth-bad{margin:0 0 10px;padding:11px 13px;border-radius:10px;background:#fdecea;border:1px solid #f3c1bb;color:#8c2a20;font-size:15px}',
      '.tth-sel{width:100%;box-sizing:border-box;padding:11px 12px;font-size:16px;border:2px solid #c9d2dc;border-radius:10px;margin:0 0 10px;background:#fff}',
      '@media print{.tth-fab,.tth-back,.tth-panel,.tth-m{display:none!important}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------------ focus / dialogs */
  function trap(container) {
    function key(e) {
      if (e.key !== 'Tab') return;
      var f = container.querySelectorAll('button,[href],input,select,summary,[tabindex]:not([tabindex="-1"])');
      f = Array.prototype.filter.call(f, function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    container.addEventListener('keydown', key);
  }
  function restoreFocus() { try { if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus(); } catch (e) {} lastFocus = null; }

  /* ------------------------------------------------------------------ help panel */
  function buildPanel() {
    var search = el('input', { class: 'tth-search', type: 'search', placeholder: 'Search help: PIN, password, class code…', 'aria-label': 'Search help' });
    var list = el('div', { id: 'tthList' });
    var scroll = el('div', { class: 'tth-scroll' },
      search,
      el('div', { class: 'tth-quick' },
        el('button', { class: 'tth-qb pri', type: 'button', onclick: function () { pinFinder(); } }, 'Student forgot their PIN? Reset it'),
        el('button', { class: 'tth-qb', type: 'button', onclick: function () { showWhatsNew(CHANGELOG, false); } }, 'What’s new'),
        el('button', { class: 'tth-qb', type: 'button', onclick: function () { closePanel(); C.openDash(); } }, 'Go to my dashboard')),
      list);
    function render() {
      var q = search.value.trim().toLowerCase(), words = q ? q.split(/\s+/) : [], groups = {}, order = [], shown = 0;
      FAQ.forEach(function (f) {
        var hay = (f[0] + ' ' + f[1] + ' ' + f[2]).toLowerCase();
        if (words.some(function (w) { return hay.indexOf(w) < 0; })) return;
        if (!groups[f[0]]) { groups[f[0]] = []; order.push(f[0]); }
        groups[f[0]].push(f); shown++;
      });
      list.replaceChildren();
      order.forEach(function (g) {
        add(list, el('div', { class: 'tth-g' }, g));
        groups[g].forEach(function (f) {
          var act = f[3];
          add(list, el('details', { class: 'tth-q', open: !!(words.length && shown <= 3) },
            el('summary', null, f[1]),
            el('div', { class: 'tth-a' }, rich(f[2]),
              act ? el('div', null, el('button', { class: 'tth-qb', type: 'button', onclick: function () { runAction(act.run); } }, act.label)) : null)));
        });
      });
      if (!shown) add(list, el('div', { class: 'tth-none' }, 'No answer matches “' + search.value.trim() + '”. Try one word, like “PIN” or “password”, or email us below.'));
    }
    search.addEventListener('input', render);
    render();
    var mail = 'mailto:' + SUPPORT + '?subject=' + encodeURIComponent('Turn-Table question');
    var foot = el('div', { class: 'tth-foot' }, el('b', null, 'Still stuck?'), ' Send us your question and we will get back to you.', el('br'), el('a', { href: mail }, 'Email Turn-Table support'));
    var head = el('div', { class: 'tth-head' },
      el('div', null, el('h2', { id: 'tthT' }, 'Teacher help'), el('p', null, 'Quick answers. Most questions are answered here.')),
      el('button', { class: 'tth-x', type: 'button', 'aria-label': 'Close help', onclick: closePanel }, '×'));
    var p = el('aside', { class: 'tth-panel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'tthT' }, head, scroll, foot);
    trap(p);
    p._search = search;
    return p;
  }
  function runAction(a) {
    if (a === 'pin') pinFinder();
    else if (a === 'roster') { closePanel(); C.openRoster(); }
  }
  function openPanel() {
    if (!C || !teacherReady()) return;
    if (!panel) { backdrop = el('div', { class: 'tth-back', onclick: closePanel }); panel = buildPanel(); }
    lastFocus = document.activeElement;
    document.body.appendChild(backdrop); document.body.appendChild(panel);
    setTimeout(function () { panel._search.focus(); }, 30);
  }
  function closePanel() {
    if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
    if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    restoreFocus();
  }

  /* ------------------------------------------------------------------ generic modal */
  function openModal(title, sub, body, footer, onClose) {
    closeModal(true);
    var x = el('button', { class: 'tth-x', type: 'button', 'aria-label': 'Close', onclick: function () { closeModal(); } }, '×');
    var card = el('div', { class: 'tth-mc', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'tthMT' },
      el('div', { class: 'tth-mh' }, el('div', null, el('h2', { id: 'tthMT' }, title), sub ? el('p', null, sub) : null), x),
      el('div', { class: 'tth-mb' }, body),
      footer ? el('div', { class: 'tth-mf' }, footer) : null);
    modalEl = el('div', { class: 'tth-m' }, card);
    modalEl._onClose = onClose;
    modalEl.addEventListener('mousedown', function (e) { if (e.target === modalEl) closeModal(); });
    trap(card);
    document.body.appendChild(modalEl);
    return card;
  }
  function closeModal(silent) {
    if (!modalEl) return;
    var m = modalEl; modalEl = null;
    if (m.parentNode) m.parentNode.removeChild(m);
    if (!silent && m._onClose) { try { m._onClose(); } catch (e) {} }
    if (!silent) { if (panel && panel.parentNode) { try { panel._search.focus(); } catch (e) {} } else restoreFocus(); }
  }

  /* ------------------------------------------------------------------ reset a student's PIN */
  function pinFinder() {
    if (!C || !teacherReady()) return;
    if (!panel || !panel.parentNode) lastFocus = document.activeElement;
    var T = C.ta(), classes = (T.me && T.me.classes) || [];
    var status = el('div'), listEl = el('div'), students = [], busy = false, confirmId = null;
    var sel = el('select', { class: 'tth-sel', 'aria-label': 'Class' }, el('option', { value: '' }, 'All my classes'),
      classes.filter(function (c) { return !c.archived; }).map(function (c) { return el('option', { value: c.id }, c.name); }));
    var q = el('input', { class: 'tth-search', type: 'search', placeholder: 'Type the student’s nickname', 'aria-label': 'Student nickname' });
    var body = el('div', { style: 'padding-top:12px' },
      el('p', { style: 'margin:0 0 12px;font-size:15px;line-height:1.5;color:#243447' }, 'Find the student, then tap Reset PIN. They tap ', el('b', null, 'I’ve played before'), ', type their nickname, and choose a new 4-digit PIN. Their scores are kept.'),
      sel, q, status, listEl);
    var card = openModal('Reset a student’s PIN', null, body, el('button', { class: 'tth-btn ghost', type: 'button', onclick: function () { closeModal(); } }, 'Done'));
    function say(msg, bad) { status.replaceChildren(msg ? el('div', { class: bad ? 'tth-bad' : 'tth-ok', role: 'status' }, msg) : ''); }
    function draw() {
      var term = q.value.trim().toLowerCase();
      var rows = students.filter(function (s) { return !term || String(s.name).toLowerCase().indexOf(term) >= 0; });
      listEl.replaceChildren();
      if (!students.length) { add(listEl, el('div', { class: 'tth-none' }, 'No students have joined yet. Share your class code and they will appear here.')); return; }
      if (!rows.length) { add(listEl, el('div', { class: 'tth-none' }, 'No nickname matches “' + q.value.trim() + '”.')); return; }
      rows.slice(0, 60).forEach(function (s) {
        var sub = [s['class'] || '', s.has_pin ? '' : 'New PIN pending'].filter(Boolean).join(' · ');
        var right;
        if (confirmId === s.id) {
          right = el('span', { style: 'display:flex;gap:6px' },
            el('button', { class: 'tth-btn warn', type: 'button', style: 'padding:9px 14px;font-size:14.5px', onclick: function () { doReset(s); } }, 'Confirm reset'),
            el('button', { class: 'tth-btn ghost', type: 'button', style: 'padding:9px 14px;font-size:14.5px', onclick: function () { confirmId = null; draw(); } }, 'Cancel'));
        } else {
          right = el('button', { class: 'tth-btn ghost', type: 'button', style: 'padding:9px 14px;font-size:14.5px', 'aria-label': 'Reset PIN for ' + s.name, onclick: function () { confirmId = s.id; say(''); draw(); } }, 'Reset PIN');
        }
        add(listEl, el('div', { class: 'tth-pin-row' }, el('div', null, el('b', null, s.name), s.banned ? el('span', { class: 'tth-tag' }, 'Locked') : null, sub ? el('small', null, sub) : null), right));
      });
      if (rows.length > 60) add(listEl, el('div', { class: 'tth-none', style: 'margin-top:10px' }, 'Showing 60 of ' + rows.length + '. Type more of the nickname to narrow it down.'));
    }
    async function load() {
      listEl.replaceChildren(el('div', { class: 'tth-none' }, 'Loading students…'));
      try {
        var r = await C.rpc('tt_a_overview', { p_class: sel.value || null }, 15000);
        if (!r || !r.ok) throw new Error('x');
        students = (r.students || []).slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
        draw();
      } catch (e) { listEl.replaceChildren(); say('Could not load your students. Check the connection and try again.', true); }
    }
    async function doReset(s) {
      if (busy) return; busy = true;
      try {
        var r = await C.rpc('tt_a_reset_pin', { p_student: s.id }, 15000);
        if (r && r.ok) { s.has_pin = false; confirmId = null; say('PIN reset for ' + s.name + '. Ask them to tap “I’ve played before” and choose a new PIN.'); draw(); q.focus(); }
        else say(r && r.error === 'auth' ? 'That is not allowed, or your sign-in ended. Sign in again.' : 'The reset did not work. Try again.', true);
      } catch (e) { say('Could not reach the server. Try again.', true); }
      busy = false;
    }
    sel.addEventListener('change', function () { confirmId = null; say(''); load(); });
    q.addEventListener('input', function () { confirmId = null; draw(); });
    load();
    setTimeout(function () { q.focus(); }, 40);
    return card;
  }

  /* ------------------------------------------------------------------ what's new */
  function fmtDate(id) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(id); if (!m) return id;
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
  }
  function showWhatsNew(entries, mark) {
    if (!entries.length) return;
    lastFocus = document.activeElement;
    var body = el('div');
    entries.forEach(function (e) {
      var rel = el('section', { class: 'tth-rel' }, el('span', { class: 'tth-date' }, fmtDate(e.date)), el('h3', null, e.title));
      if (e.games && e.games.length) {
        add(rel, el('h4', null, e.games.length > 1 ? 'New games' : 'New game'));
        e.games.forEach(function (g) {
          add(rel, el('div', { class: 'tth-game' }, el('h5', null, g.name), g.where ? el('p', { class: 'where' }, 'Find it in: ' + g.where) : null,
            el('dl', null,
              el('dt', null, 'Alignment'), el('dd', null, g.alignment),
              el('dt', null, 'What it is for'), el('dd', null, g.purpose),
              el('dt', null, 'How to use it'), el('ol', null, g.how.map(function (x) { return el('li', null, x); })))));
        });
      }
      if (e.improvements && e.improvements.length) {
        add(rel, el('h4', null, 'Improvements'));
        add(rel, el('ul', { class: 'tth-imp' }, e.improvements.map(function (i) { return el('li', null, el('b', null, i[0]), i[1]); })));
      }
      add(body, rel);
    });
    var newest = entries[0].id, oldest = entries[entries.length - 1].date;
    var sub = entries.length > 1 ? 'Since ' + fmtDate(oldest) : fmtDate(entries[0].date);
    var done = function () { closeModal(); };
    openModal('What’s new in Turn-Table', sub, body, el('button', { class: 'tth-btn', type: 'button', onclick: done }, 'Got it'), function () { if (mark) markSeen(newest); });
  }
  async function markSeen(id) {
    var T = C.ta(), u = T && T.s && T.s.user, uid = (u && u.id) || '';
    lsSet('tt_wn_' + uid, id);
    try {
      var r = await C.authCall('/user', { method: 'PUT', token: T.s.access_token, body: { data: { tt_whatsnew_seen: id } } });
      if (r && r.ok && r.j && r.j.id) { T.s.user = r.j; if (C.taSave) C.taSave(); }
    } catch (e) { /* the local copy still stops it from showing again on this device */ }
  }
  async function maybeWhatsNew() {
    if (wnChecked || !teacherReady()) return;
    wnChecked = true;
    var T = C.ta(), u = T.s && T.s.user;
    try {
      if (!u && T.s) { var r = await C.authCall('/user', { method: 'GET', token: T.s.access_token }); if (r && r.ok && r.j) { u = T.s.user = r.j; if (C.taSave) C.taSave(); } }
    } catch (e) {}
    var meta = (u && u.user_metadata) || {}, uid = (u && u.id) || '';
    var seen = meta.tt_whatsnew_seen || lsGet('tt_wn_' + uid) || '';
    var created = ((u && u.created_at) || '').slice(0, 10);
    if (!seen && !created) return;   /* cannot tell what is new for this teacher: stay quiet */
    var list = CHANGELOG.filter(function (e) { return seen ? e.id > seen : e.date > created; });
    if (!list.length) return;
    setTimeout(function () {
      var dash = document.getElementById('s-tdash');
      if (!teacherReady() || modalEl || !dash || dash.hidden) { wnChecked = false; return; }
      showWhatsNew(list, true);
    }, 900);
  }

  /* ------------------------------------------------------------------ public */
  function screen(id) {
    if (!C) return;
    var on = !!TEACHER_SCREENS[id] && teacherReady();
    if (on) {
      injectCss();
      if (!fab) { fab = el('button', { class: 'tth-fab', type: 'button', 'aria-haspopup': 'dialog', 'aria-label': 'Open teacher help', onclick: openPanel }, el('span', { class: 'q', 'aria-hidden': 'true' }, '?'), 'Help'); document.body.appendChild(fab); }
      fab.hidden = false;
    } else {
      if (fab) fab.hidden = true;
      closeModal(true); closePanel();
    }
  }
  global.TTTeacherHelp = {
    init: function (cfg) {
      C = cfg;
      if (!global.__tthEsc) {
        global.__tthEsc = 1;
        document.addEventListener('keydown', function (e) {
          if (e.key !== 'Escape') return;
          if (modalEl) { e.preventDefault(); closeModal(); }
          else if (panel && panel.parentNode) { e.preventDefault(); closePanel(); }
        });
      }
    },
    screen: screen,
    afterDash: function () { try { maybeWhatsNew(); } catch (e) { console.error(e); } },
    pinFinder: pinFinder,
    open: openPanel
  };
})(window);
