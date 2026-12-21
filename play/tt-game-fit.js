/* Turn-Table: full-screen game frame (see tt-game-fit.css).
   Measures the room left for the game picture and publishes it as --tt-fit on the open game screen,
   so the picture grows to the bottom of the window without making the page scroll. */
(function(){
  'use strict';
  var IDS=['s-ng','s-laser','s-blackout','s-coaster','s-evidence'];
  var MAIN='.ngmain,.omain,.camain,.evbenchwrap';
  /* the element that decides how big each game's picture is: a width-driven board, or the picture itself */
  var BOARDS='.cswrap,.drboard,.mwboard,.dtwrap,.pgwrap,.wdwrap,.scwrap,.wvwrap,.rpboard,.kfwrap';
  var PICS='.evstage,.wjsvg,.sgsvg,.gvsvg,.cfscenewrap svg,.sfjar,#lzBoard,#boBoard,#caBoard,.ngsvg';
  var mq=window.matchMedia('(min-width:1100px) and (min-height:480px)');
  var queued=false;
  function shown(e){return e&&e.getClientRects().length>0;}
  function pick(m){
    var e=m.querySelector(BOARDS);if(shown(e))return e;
    var list=m.querySelectorAll(PICS);for(var i=0;i<list.length;i++){if(shown(list[i]))return list[i];}
    return null;
  }
  function ratioOf(e,r){
    if(e.tagName.toLowerCase()==='svg'){var vb=(e.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number);
      if(vb.length===4&&vb[2]>0&&vb[3]>0)return vb[2]/vb[3];}
    return r.height>0?r.width/r.height:0;
  }
  function clear(s){s.style.removeProperty('--tt-fit');s.style.removeProperty('--tt-fit-w');}
  var SIDE='.ngside,.oside,.caside';
  function measure(s){
    var m=s.querySelector(MAIN);if(!m)return;
    var e=pick(m);if(!e)return;
    var r=e.getBoundingClientRect(),mr=m.getBoundingClientRect(),ratio=ratioOf(e,r);if(!ratio)return;
    var room=(e.parentElement||m).clientWidth||mr.width;
    var below=Math.max(0,mr.bottom-r.bottom);
    var h=Math.floor(window.innerHeight-(r.top+window.scrollY)-below-10);
    h=Math.max(220,e.classList.contains('evstage')?h:Math.min(h,Math.floor(room/ratio)));
    var old=s.querySelector('.tt-stage');if(old!==e){if(old)old.classList.remove('tt-stage');e.classList.add('tt-stage');}
    if(Math.abs(h-(parseFloat(s.style.getPropertyValue('--tt-fit'))||0))>1){
      s.style.setProperty('--tt-fit',h+'px');s.style.setProperty('--tt-fit-w',Math.floor(h*ratio)+'px');}
  }
  function fitOne(s){
    if(!s||s.hidden)return;
    if(!mq.matches||!document.body.classList.contains('ingame')){clear(s);s.classList.remove('tt-tight');return;}
    /* directions sit above the controls while the controls still fit on the screen */
    var side=s.querySelector(SIDE);
    if(s.classList.contains('tt-lane-on'))s.classList.remove('tt-tight');
    else if(side&&shown(side)){
      var slack=window.innerHeight-(side.getBoundingClientRect().bottom+window.scrollY);
      if(!s.classList.contains('tt-tight')){if(slack<4)s.classList.add('tt-tight');}
      else if(slack>120)s.classList.remove('tt-tight');
    }
    measure(s);
  }
  function fit(){
    queued=false;
    var hd=document.querySelector('header');
    document.documentElement.style.setProperty('--tt-head',(hd?hd.offsetHeight:0)+'px');
    IDS.forEach(function(id){fitOne(document.getElementById(id));});
  }
  function later(){if(queued)return;queued=true;window.requestAnimationFrame(fit);}
  window.addEventListener('resize',later);
  if(mq.addEventListener)mq.addEventListener('change',later);
  var mo=new MutationObserver(function(){fit();});
  mo.observe(document.body,{attributes:true,attributeFilter:['class']});
  var ro=window.ResizeObserver?new ResizeObserver(later):null;
  IDS.forEach(function(id){
    var s=document.getElementById(id);if(!s)return;
    mo.observe(s,{attributes:true,attributeFilter:['hidden','data-g']});
    var m=s.querySelector(MAIN);
    if(m){mo.observe(m,{childList:true});if(ro)ro.observe(m);}
    var sd=s.querySelector(SIDE);if(sd&&ro)ro.observe(sd);
    /* a new level starts with the directions back above the controls */
    var nm=s.querySelector('.clue.cacl b');
    if(nm)new MutationObserver(function(){s.classList.remove('tt-tight');later();}).observe(nm,{childList:true,characterData:true,subtree:true});
  });
  /* new directions flash once so nobody misses that they changed */
  Array.prototype.forEach.call(document.querySelectorAll('.coach'),function(c){
    var t=0;new MutationObserver(function(){
      if(!document.body.classList.contains('ingame'))return;
      c.classList.remove('tt-new');void c.offsetWidth;c.classList.add('tt-new');
      clearTimeout(t);t=setTimeout(function(){c.classList.remove('tt-new');},950);later();
    }).observe(c,{childList:true});
  });
  fit();
})();
