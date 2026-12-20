/* Shows or hides parts of a page from assets/site-config.js. An element with data-show="site.aiNotes" is shown only
   when that setting is true. Hidden parts stay in the page source; nothing is deleted. */
(function(){
  var C=window.YS_CONFIG||{};
  function val(path){ var o=C, p=path.split('.'); for(var i=0;i<p.length;i++){ if(o==null) return false; o=o[p[i]]; } return o===true; }
  function run(){ var els=document.querySelectorAll('[data-show]'); for(var i=0;i<els.length;i++){ els[i].hidden=!val(els[i].getAttribute('data-show')); } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
