(function(){
  var S=window.YD_STORY, L=window.YD_LANGS, UI=window.YD_UI, KEY='diya-last-'+S.id, LK='diya-lang', ci=0, pi=0, lang=null;
  var $=function(id){return document.getElementById(id);};
  function cards(c){ var ch=S.chapters[c], a=ch.pages.map(function(p){return {img:S.dir+p.img,alt:p.alt,text:p.text};});
    a.push({title:S.learnTitle,text:ch.learn}); a.push({title:S.wonderTitle,text:ch.wonder}); return a; }
  try{ var s=JSON.parse(localStorage.getItem(KEY)||'null'); if(s&&S.chapters[s.c]&&s.p>=0&&s.p<cards(s.c).length){ci=s.c;pi=s.p;}
       var l=localStorage.getItem(LK); if(l&&L[l]) lang=l; }catch(e){}
  var SOFT=['natural','aria','jenny','sonia','libby','aarohi','swara','dhwani','hemkala','google uk english female','samantha','female','google'];
  function pickVoice(){
    if(!window.speechSynthesis) return null;
    var vs=speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.toLowerCase().indexOf(L[lang].voice)===0;});
    if(!vs.length) return null;
    for(var k=0;k<SOFT.length;k++){ for(var j=0;j<vs.length;j++){ if(vs[j].name.toLowerCase().indexOf(SOFT[k])>=0) return vs[j]; } }
    return vs[0];
  }
  function stop(){ if(window.speechSynthesis) speechSynthesis.cancel(); $('read').setAttribute('aria-pressed','false'); $('read').textContent=UI[lang].read; }
  function show(){
    var cs=cards(ci), c=cs[pi], u=UI[lang], last=pi===cs.length-1, more=ci<S.chapters.length-1;
    stop(); document.documentElement.lang=lang;
    $('stitle').textContent=S.title[lang]; $('ctitle').textContent=u.chapter+' '+(ci+1)+': '+S.chapters[ci].title[lang];
    $('pic').hidden=!c.img; if(c.img){$('pic').src=c.img;$('pic').alt=lang==='en'?c.alt:'';}
    $('ptitle').hidden=!c.title; $('ptitle').textContent=c.title?c.title[lang]:'';
    $('text').textContent=c.text[lang]; $('count').textContent=u.page.replace('{n}',pi+1).replace('{t}',cs.length);
    $('back').textContent=u.back; $('next').textContent=(last&&more)?u.nextch:u.next; $('first').textContent=u.first;
    $('opens').textContent=u.settings; $('chlabel').textContent=u.chapters; $('msg').textContent='';
    $('back').disabled=pi===0&&ci===0; $('next').disabled=last&&!more;
    var box=$('chs'); box.textContent='';
    S.chapters.forEach(function(ch,k){ var b=document.createElement('button'); b.textContent=(k+1)+'. '+ch.title[lang]; b.setAttribute('aria-pressed',k===ci?'true':'false');
      b.onclick=function(){ci=k;pi=0;show();window.scrollTo(0,0);}; box.appendChild(b); });
    try{localStorage.setItem(KEY,JSON.stringify({c:ci,p:pi}));}catch(e){}
  }
  function setLang(k){ lang=k; try{localStorage.setItem(LK,k);}catch(e){} $('choose').hidden=true; $('app').hidden=false; $('opens').hidden=false; show(); }
  function langButtons(box,after){ box.textContent=''; Object.keys(L).forEach(function(k){ var b=document.createElement('button'); b.textContent=L[k].name; b.lang=k;
      b.setAttribute('aria-pressed',k===lang?'true':'false'); b.onclick=function(){setLang(k); if(after) after();}; box.appendChild(b); }); }
  $('back').onclick=function(){ if(pi>0){pi--;} else if(ci>0){ci--;pi=cards(ci).length-1;} show(); };
  $('next').onclick=function(){ var n=cards(ci).length; if(pi<n-1){pi++;} else if(ci<S.chapters.length-1){ci++;pi=0;window.scrollTo(0,0);} show(); };
  $('first').onclick=function(){ pi=0;show(); };
  $('opens').onclick=function(){ var d=$('settings'); $('settitle').textContent=UI[lang].settings; $('setlang').textContent=UI[lang].lang; $('setdone').textContent=UI[lang].done;
    langButtons($('setlangs'),function(){ $('settitle').textContent=UI[lang].settings; $('setlang').textContent=UI[lang].lang; $('setdone').textContent=UI[lang].done; langButtons($('setlangs'),arguments.callee); });
    if(d.showModal) d.showModal(); else d.setAttribute('open',''); };
  $('setdone').onclick=function(){ var d=$('settings'); if(d.close) d.close(); else d.removeAttribute('open'); };
  $('read').onclick=function(){
    if(!window.speechSynthesis){ $('msg').textContent=UI[lang].noread; return; }
    if(speechSynthesis.speaking){ stop(); return; }
    var v=pickVoice(); if(!v){ $('msg').textContent=UI[lang].novoice.replace('{l}',L[lang].name); return; }
    var c=cards(ci)[pi], u=new SpeechSynthesisUtterance((c.title?c.title[lang]+'. ':'')+c.text[lang]);
    u.voice=v; u.lang=v.lang; u.rate=0.8; u.pitch=1.05; u.volume=0.9; u.onend=stop;
    $('read').setAttribute('aria-pressed','true'); $('read').textContent=UI[lang].stop; speechSynthesis.speak(u);
  };
  if(window.speechSynthesis) speechSynthesis.getVoices();
  $('ver').textContent='Yaanstep Diya version '+window.YD_VERSION;
  if(lang){ $('app').hidden=false; show(); }
  else { $('choose').hidden=false; $('opens').hidden=true; langButtons($('chooselangs')); }
})();
