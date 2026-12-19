(function(){
  var S=window.YD_STORY, KEY='diya-last-'+S.id+'-c'+S.chapter, i=0;
  var cards=S.pages.map(function(p){return {img:S.dir+p.img,alt:p.alt,text:p.text};});
  cards.push({title:S.learn.title,text:S.learn.text}); cards.push({title:S.wonder.title,text:S.wonder.text});
  var $=function(id){return document.getElementById(id);};
  try{var s=parseInt(localStorage.getItem(KEY),10); if(s>0&&s<cards.length) i=s;}catch(e){}
  function stop(){ if(window.speechSynthesis) speechSynthesis.cancel(); $('read').setAttribute('aria-pressed','false'); $('read').textContent='Read to me'; }
  function show(){
    stop(); var c=cards[i];
    $('pic').hidden=!c.img; if(c.img){$('pic').src=c.img;$('pic').alt=c.alt;}
    $('ptitle').hidden=!c.title; $('ptitle').textContent=c.title||'';
    $('text').textContent=c.text; $('count').textContent='Page '+(i+1)+' of '+cards.length;
    $('back').disabled=i===0; $('next').disabled=i===cards.length-1;
    try{localStorage.setItem(KEY,String(i));}catch(e){}
  }
  $('back').onclick=function(){ if(i>0){i--;show();} };
  $('next').onclick=function(){ if(i<cards.length-1){i++;show();} };
  $('first').onclick=function(){ i=0;show(); };
  $('read').onclick=function(){
    if(!window.speechSynthesis){ $('msg').textContent='This device cannot read aloud. Please read the page together.'; return; }
    if(speechSynthesis.speaking){ stop(); return; }
    var c=cards[i], u=new SpeechSynthesisUtterance((c.title?c.title+'. ':'')+c.text);
    u.lang='en'; u.rate=0.85; u.onend=stop;
    $('read').setAttribute('aria-pressed','true'); $('read').textContent='Stop reading'; speechSynthesis.speak(u);
  };
  $('stitle').textContent=S.title; $('ctitle').textContent='Chapter '+S.chapter+': '+S.chapterTitle;
  $('ver').textContent='Yaanstep Diya version '+window.YD_VERSION+' (draft)';
  show();
})();
