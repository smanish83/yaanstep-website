(function(){
  var S=window.YD_STORY, L=window.YD_LANGS, UI=window.YD_UI, KEY='diya-last-'+S.id+'-c'+S.chapter, LK='diya-lang', i=0, lang='en';
  var cards=S.pages.map(function(p){return {img:S.dir+p.img,alt:p.alt,text:p.text};});
  cards.push({title:S.learn.title,text:S.learn.text}); cards.push({title:S.wonder.title,text:S.wonder.text});
  var $=function(id){return document.getElementById(id);};
  try{var s=parseInt(localStorage.getItem(KEY),10); if(s>0&&s<cards.length) i=s; var l=localStorage.getItem(LK); if(l&&L[l]) lang=l;}catch(e){}
  var SOFT=['natural','aria','jenny','sonia','libby','aarohi','swara','google uk english female','samantha','female','google'];
  function pickVoice(){
    if(!window.speechSynthesis) return null;
    var vs=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.toLowerCase().indexOf(L[lang].voice)===0;});
    if(!vs.length) return null;
    for(var k=0;k<SOFT.length;k++){ for(var j=0;j<vs.length;j++){ if(vs[j].name.toLowerCase().indexOf(SOFT[k])>=0) return vs[j]; } }
    return vs[0];
  }
  function stop(){ if(window.speechSynthesis) speechSynthesis.cancel(); $('read').setAttribute('aria-pressed','false'); $('read').textContent=UI[lang].read; }
  function show(){
    stop(); var c=cards[i], u=UI[lang];
    document.documentElement.lang=lang;
    $('stitle').textContent=S.title[lang]; $('ctitle').textContent=u.chapter+' '+S.chapter+': '+S.chapterTitle[lang];
    $('pic').hidden=!c.img; if(c.img){$('pic').src=c.img;$('pic').alt=c.alt[lang];}
    $('ptitle').hidden=!c.title; $('ptitle').textContent=c.title?c.title[lang]:'';
    $('text').textContent=c.text[lang]; $('count').textContent=u.page.replace('{n}',i+1).replace('{t}',cards.length);
    $('back').textContent=u.back; $('next').textContent=u.next; $('first').textContent=u.first; $('langlabel').textContent=u.lang; $('msg').textContent='';
    $('back').disabled=i===0; $('next').disabled=i===cards.length-1;
    try{localStorage.setItem(KEY,String(i));localStorage.setItem(LK,lang);}catch(e){}
  }
  var sel=$('lang'); Object.keys(L).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=L[k].name;sel.appendChild(o);});
  sel.value=lang; sel.onchange=function(){lang=sel.value;show();};
  $('back').onclick=function(){ if(i>0){i--;show();} };
  $('next').onclick=function(){ if(i<cards.length-1){i++;show();} };
  $('first').onclick=function(){ i=0;show(); };
  $('read').onclick=function(){
    if(!window.speechSynthesis){ $('msg').textContent=UI[lang].noread; return; }
    if(speechSynthesis.speaking){ stop(); return; }
    var v=pickVoice(); if(!v){ $('msg').textContent=UI[lang].novoice.replace('{l}',L[lang].name); return; }
    var c=cards[i], u=new SpeechSynthesisUtterance((c.title?c.title[lang]+'. ':'')+c.text[lang]);
    u.voice=v; u.lang=v.lang; u.rate=0.8; u.pitch=1.05; u.volume=0.9; u.onend=stop;
    $('read').setAttribute('aria-pressed','true'); $('read').textContent=UI[lang].stop; speechSynthesis.speak(u);
  };
  if(window.speechSynthesis) speechSynthesis.getVoices();
  $('ver').textContent='Yaanstep Diya version '+window.YD_VERSION+' (draft)';
  show();
})();
