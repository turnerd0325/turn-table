/* Turn-Table: game lane (see tt-game-fit.css, "Game lane").
   On computer and Chromebook screens the game picture gets the whole play area. The directions,
   the controls and the game's info cards float in one glass lane on the right, over the play area,
   and the lane folds away (button or the L key is not used: keys belong to the games) so the picture
   can use the full width. Nothing in a game changes: the same elements are moved into the lane and
   put back where they were on small screens.
   Screens: the subject games (#s-ng) and the placement games (#s-laser, #s-blackout, #s-coaster). */
(function(){
  'use strict';
  var IDS=['s-ng','s-laser','s-blackout','s-coaster'];
  var SIDE='.ngside,.oside,.caside',MAIN='.ngmain,.omain,.camain';
  var mq=window.matchMedia('(min-width:1100px) and (min-height:480px)');
  var KEY='tt_lane_off';
  var off={};try{off=JSON.parse(sessionStorage.getItem(KEY)||'{}')||{};}catch(e){}
  var homes=new Map();   /* element -> [parent, nextSibling] before it moved into the lane */
  function remember(el){if(el&&!homes.has(el))homes.set(el,[el.parentNode,el.nextSibling]);}
  function putBack(el){var h=homes.get(el);if(!h)return;try{h[0].insertBefore(el,h[1]&&h[1].parentNode===h[0]?h[1]:null);}catch(e){h[0].appendChild(el);}homes.delete(el);}
  function key(s){return s.id==='s-ng'?(s.dataset.g||'ng'):s.id;}
  function laneOf(s){
    var l=s.querySelector(':scope>.tt-lane');if(l)return l;
    l=document.createElement('div');l.className='tt-lane';
    var body=document.createElement('div');body.className='tt-lane-body';
    var info=document.createElement('div');info.className='tt-lane-info';info.setAttribute('aria-hidden','true');
    var fold=document.createElement('button');fold.type='button';fold.className='tt-lane-fold';
    fold.addEventListener('click',function(){var k=key(s);off[k]=!off[k];try{sessionStorage.setItem(KEY,JSON.stringify(off));}catch(e){}
      try{if(window.Snd)Snd.play('tap');}catch(x){}apply(s);});
    l.appendChild(body);l.appendChild(info);s.appendChild(l);s.appendChild(fold);
    return l;
  }
  function parts(s){
    var c=s.querySelector('.coach'),intro=s.id==='s-ng'?document.getElementById('ngIntro'):null,side=s.querySelector(SIDE);
    return [c,intro,side].filter(Boolean);
  }
  function on(s){return s.classList.contains('tt-lane-on');}
  function apply(s){
    if(!s)return;
    var want=mq.matches&&document.body.classList.contains('ingame')&&!s.hidden;
    var fold=s.querySelector(':scope>.tt-lane-fold');
    if(!want){
      if(on(s)){parts(s).concat(homesOf(s)).forEach(putBack);s.classList.remove('tt-lane-on','tt-lane-off');}
      return;
    }
    var l=laneOf(s),body=l.querySelector('.tt-lane-body');fold=s.querySelector(':scope>.tt-lane-fold');
    if(!body.__ttObs){body.__ttObs=1;mo2.observe(body,{childList:true,subtree:true,characterData:true});}
    parts(s).forEach(function(p){if(p.parentNode!==body){remember(p);body.appendChild(p);}});
    var before=(on(s)?1:0)+(s.classList.contains('tt-lane-off')?2:0);
    s.classList.add('tt-lane-on');
    var isOff=!!off[key(s)];s.classList.toggle('tt-lane-off',isOff);
    if(before!==1+(isOff?2:0))setTimeout(function(){dispatchEvent(new Event('resize'));},30);
    fold.setAttribute('aria-expanded',isOff?'false':'true');
    fold.title=isOff?'Show the directions and controls':'Hide the directions and controls to see the whole game';
    fold.innerHTML=isOff?'<span aria-hidden="true">&#9664;</span><b>Controls</b>':'<span aria-hidden="true">&#9654;</span>';
    fold.setAttribute('aria-label',fold.title);
    place(s);
  }
  function homesOf(s){var out=[];homes.forEach(function(v,k){if(s.contains(k))out.push(k);});return out;}
  /* the lane starts where the game picture starts and ends at the bottom of the screen.
     The game's info cards (subject games) stay where the game drew them and float at the
     bottom of the lane; a spacer of the same height keeps the controls above them. */
  function place(s){
    var m=s.querySelector(MAIN);if(!m)return;
    var top=Math.max(0,Math.round(m.getBoundingClientRect().top));
    s.style.setProperty('--lane-top',top+'px');
    var l=s.querySelector(':scope>.tt-lane');if(!l)return;
    var body=l.querySelector('.tt-lane-body'),info=l.querySelector('.tt-lane-info');
    var dock=s.querySelector('.stg>.stg-dock'),ih=0;
    if(dock&&!s.classList.contains('tt-lane-off')){
      /* the controls come first; the info cards get the room that is left, or fold to one line */
      var laneH=window.innerHeight-top-10,need=body.scrollHeight+2,room=laneH-need-8,nat=dock.scrollHeight;
      var mini=room<Math.min(nat,130);
      dock.classList.toggle('tt-mini',mini);
      if(!mini){dock.classList.remove('tt-open');dock.style.setProperty('--dock-max',Math.max(60,Math.min(room,Math.round(window.innerHeight*.5)))+'px');}
      if(!dock.__ttMini){dock.__ttMini=1;
        dock.addEventListener('click',function(e){if(dock.classList.contains('tt-mini')&&!dock.classList.contains('tt-open')){e.preventDefault();e.stopPropagation();dock.classList.add('tt-open');}},true);
        document.addEventListener('pointerdown',function(e){if(dock.classList.contains('tt-open')&&!dock.contains(e.target))dock.classList.remove('tt-open');},true);}
      ih=(mini?46:Math.ceil(Math.min(nat+2,parseFloat(dock.style.getPropertyValue('--dock-max'))||nat)))+8;
    }
    if(info)info.style.height=ih+'px';
    if(body)body.classList.toggle('tt-more',body.scrollHeight>body.clientHeight+4);
  }
  var queued=false;
  function all(){queued=false;IDS.forEach(function(id){apply(document.getElementById(id));});}
  function later(){if(queued)return;queued=true;requestAnimationFrame(all);}
  addEventListener('resize',later);
  if(mq.addEventListener)mq.addEventListener('change',later);
  new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:['class']});
  var ro=window.ResizeObserver?new ResizeObserver(function(){IDS.forEach(function(id){var s=document.getElementById(id);if(s&&on(s))place(s);});}):null;
  var mo2=new MutationObserver(function(){IDS.forEach(function(id){var s=document.getElementById(id);if(s&&on(s))place(s);});});
  IDS.forEach(function(id){
    var s=document.getElementById(id);if(!s)return;
    new MutationObserver(later).observe(s,{attributes:true,attributeFilter:['hidden','data-g']});
    var m=s.querySelector(MAIN);
    if(m){new MutationObserver(function(){later();if(ro){var d=s.querySelector('.stg>.stg-dock');if(d&&!d.__ttl){d.__ttl=1;ro.observe(d);}}}).observe(m,{childList:true,subtree:false});if(ro)ro.observe(m);}
  });
  all();
  window.TTLane={refresh:later};
})();
