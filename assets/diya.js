(function(){
  var STS=window.YD_STORIES, S=STS.datta, L=window.YD_LANGS, UI=window.YD_UI, U2=window.YD_UI2, ORD=window.YD_ORDER, REL=window.YD_RELIGIONS;
  var SK='diya-story', LK='diya-lang', RK='diya-religion', ci=0, pi=0, lang=null, rel='all', tab='stories', started=false;
  var $=function(id){return document.getElementById(id);};
  function tr(a){ return a[ORD.indexOf(lang)]||a[0]; }
  function el(tag,cls,txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
  function cards(c){ var ch=S.chapters[c], a=ch.pages.map(function(p){return {img:S.dir+p.img,alt:p.alt,text:p.text};});
    a.push({title:S.learnTitle,text:ch.learn}); a.push({title:S.wonderTitle,text:ch.wonder}); return a; }
  function key(){ return 'diya-last-'+S.id; }
  function load(id){ S=STS[id]; ci=0; pi=0; try{ var s=JSON.parse(localStorage.getItem(key())||'null'); if(s&&S.chapters[s.c]&&s.p>=0&&s.p<cards(s.c).length){ci=s.c;pi=s.p;} }catch(e){} }
  try{ var sid=localStorage.getItem(SK); if(sid&&STS[sid]){ load(sid); started=true; } else if(localStorage.getItem('diya-last-datta')){ load('datta'); started=true; }
       var l=localStorage.getItem(LK); if(l&&L[l]) lang=l; var r=localStorage.getItem(RK); if(r&&(r==='all'||REL[r])) rel=r; }catch(e){}
  var SOFT=['natural','aria','jenny','sonia','libby','aarohi','swara','dhwani','hemkala','google uk english female','samantha','female','google'];
  var VT={ en:['Reading voice','Automatic','Listen','This is how the story will sound.'], mr:['वाचनाचा आवाज','आपोआप','ऐका','गोष्ट अशी ऐकू येईल.'],
           gu:['વાંચનનો અવાજ','આપોઆપ','સાંભળો','વાર્તા આવી સંભળાશે.'], ne:['पढ्ने आवाज','स्वचालित','सुन्नुहोस्','कथा यस्तो सुनिनेछ।'] };
  function voices(){ if(!window.speechSynthesis) return [];
    return speechSynthesis.getVoices().filter(function(v){return v.lang&&v.lang.toLowerCase().indexOf(L[lang].voice)===0;}); }
  /* English: prefer the device's natural (neural or online) voices, and an Indian English voice for the names in these stories. */
  function score(v){ var n=v.name.toLowerCase(), g=v.lang.toLowerCase().replace('_','-'), s=0;
    if(/natural|neural|online|enhanced|premium|wavenet|siri/.test(n)) s+=40;
    if(/espeak|compact|robot|whisper|novelty/.test(n)) s-=40;
    if(n.indexOf('google')>=0) s+=15;
    if(/female|neerja|heera|aria|jenny|sonia|libby|samantha|karen|veena|rishi|ravi|prabhat/.test(n)) s+=10;
    if(v.localService===false) s+=8;
    if(g==='en-in') s+=30; else if(g==='en-gb') s+=12; else if(g==='en-us'||g==='en-au') s+=10;
    return s; }
  function pickVoice(){
    var vs=voices(); if(!vs.length) return null;
    try{ var want=localStorage.getItem('diya-voice-'+lang); if(want){ for(var i=0;i<vs.length;i++){ if(vs[i].name===want) return vs[i]; } } }catch(e){}
    if(lang==='en'){ var best=vs[0], bs=score(vs[0]); for(var q=1;q<vs.length;q++){ var sc=score(vs[q]); if(sc>bs){ bs=sc; best=vs[q]; } } return best; }
    for(var k=0;k<SOFT.length;k++){ for(var j=0;j<vs.length;j++){ if(vs[j].name.toLowerCase().indexOf(SOFT[k])>=0) return vs[j]; } }
    return vs[0];
  }
  /* Speak sentence by sentence so the voice breathes between sentences instead of running on. */
  var speakRun=0;
  function say(text,v,done){ var run=++speakRun, parts=(text.match(/[^.!?।]+[.!?।]+["'”’)]*|[^.!?।]+$/g)||[text]).map(function(x){return x.trim();}).filter(Boolean), n=0;
    for(var m=parts.length-1;m>0;m--){ if(/^[a-z]/.test(parts[m])){ parts[m-1]+=' '+parts[m]; parts.splice(m,1); } }
    function next(){ if(run!==speakRun) return; if(n>=parts.length){ if(done) done(); return; }
      var u=new SpeechSynthesisUtterance(parts[n++]); u.voice=v; u.lang=v.lang;
      if(lang==='en'){ u.rate=0.92; u.pitch=1; } else { u.rate=0.8; u.pitch=1.05; }
      u.volume=0.9; u.onend=function(){ setTimeout(next,lang==='en'?220:120); }; u.onerror=function(){ if(run===speakRun&&done) done(); };
      speechSynthesis.speak(u); }
    next(); }
  function stop(){ speakRun++; if(window.speechSynthesis) speechSynthesis.cancel(); $('read').setAttribute('aria-pressed','false'); $('read').textContent=UI[lang].read; }
  function view(name){ $('home').hidden=name!=='home'; $('app').hidden=name!=='story'; $('choose').hidden=true; $('opens').hidden=false; window.scrollTo(0,0);
    if(name==='home'){ stop(); home(); } else show(); }
  function openStory(id,c,p){ if(id&&STS[id]&&(id!==S.id||!started)) load(id); if(c!=null){ci=c;pi=p||0;} started=true; try{localStorage.setItem(SK,S.id);}catch(e){} view('story'); }
  function show(){
    var cs=cards(ci), c=cs[pi], u=UI[lang], last=pi===cs.length-1, more=ci<S.chapters.length-1;
    stop(); document.documentElement.lang=lang;
    $('tohome').textContent='\u2190 '+U2[lang].home;
    $('stitle').textContent=S.title[lang]; $('ctitle').textContent=u.chapter+' '+(ci+1)+': '+S.chapters[ci].title[lang];
    $('pic').hidden=!c.img; if(c.img){$('pic').src=c.img;$('pic').alt=lang==='en'?c.alt:'';}
    $('ptitle').hidden=!c.title; $('ptitle').textContent=c.title?c.title[lang]:'';
    $('text').textContent=c.text[lang]; $('count').textContent=u.page.replace('{n}',pi+1).replace('{t}',cs.length);
    $('back').textContent=u.back; $('next').textContent=(last&&more)?u.nextch:u.next; $('first').textContent=u.first;
    $('opens').textContent=u.settings; $('chlabel').textContent=U2[lang].timeline; $('morech').textContent=S.complete?'':U2[lang].morech; $('msg').textContent='';
    $('back').disabled=pi===0&&ci===0; $('next').disabled=last&&!more;
    var box=$('chs'); box.textContent=''; box.className='tl';
    S.chapters.forEach(function(ch,k){ if(k){ box.appendChild(el('span',null,'\u2192')); }
      var b=el('button',null,(k+1)+'. '+ch.title[lang]); b.setAttribute('aria-pressed',k===ci?'true':'false');
      b.onclick=function(){ci=k;pi=0;show();window.scrollTo(0,0);}; box.appendChild(b); });
    if(!S.complete) box.appendChild(el('span',null,'\u2192 \u2026'));
    try{localStorage.setItem(key(),JSON.stringify({c:ci,p:pi}));}catch(e){}
  }
  function fmt(d){ var p=d.split('-'), dt=new Date(+p[0],+p[1]-1,+p[2]); try{ return dt.toLocaleDateString(U2[lang].locale,{day:'numeric',month:'long',year:'numeric'}); }catch(e){ return d; } }
  function home(){
    var u=U2[lang]; document.documentElement.lang=lang; $('opens').textContent=UI[lang].settings;
    var tabs=$('tabs'); tabs.textContent='';
    [['stories',u.stories],['calendar',u.calendar],['values',u.values]].forEach(function(t){ var b=el('button',null,t[1]); b.setAttribute('aria-pressed',tab===t[0]?'true':'false');
      b.onclick=function(){tab=t[0];home();}; tabs.appendChild(b); });
    $('v-stories').hidden=tab!=='stories'; $('v-calendar').hidden=tab!=='calendar'; $('v-values').hidden=tab!=='values';
    var cont=$('cont'); cont.textContent='';
    if(started){ var cb=el('button','primary',u.cont+': '+S.title[lang]+' \u00b7 '+UI[lang].chapter+' '+(ci+1)); cb.onclick=function(){openStory(S.id);}; cont.appendChild(cb); }
    var sh=$('shelves'); sh.textContent='';
    window.YD_SHELVES.forEach(function(shelf){
      var list=shelf.stories.filter(function(x){return rel==='all'||x.r===rel;}); if(!list.length) return;
      var sec=el('div','shelf'); sec.appendChild(el('h3',null,tr(shelf.name))); var g=el('div','slist');
      list.forEach(function(x){ var ok=x.id&&STS[x.id], c=el('div','scard'+(ok?' open':''));
        if(x.cover){ var im=document.createElement('img'); im.src=x.cover; im.alt=''; im.loading='lazy'; im.width=800; im.height=993; c.appendChild(im); }
        c.appendChild(el('div','t',tr(x.n)));
        if(ok){ var b=el('button','primary',u.readnow); b.onclick=function(){openStory(x.id);}; c.appendChild(b); }
        else c.appendChild(el('div','c',u.coming));
        g.appendChild(c); });
      sec.appendChild(g); sh.appendChild(sec); });
    $('later').textContent=u.laterRel;
    $('calnote').textContent=u.calnote; var fs=$('fests'); fs.textContent='';
    var now=new Date(), today=now.getFullYear()+'-'+('0'+(now.getMonth()+1)).slice(-2)+'-'+('0'+now.getDate()).slice(-2), marked=false;
    window.YD_FESTIVALS.filter(function(f){return rel==='all'||f.r===rel;}).forEach(function(f){
      var past=(f.d2||f.d)<today, d=el('div','fest'+(past?' past':'')); if(!past&&!marked){ d.className+=' next'; marked=true; }
      d.appendChild(el('div','d',fmt(f.d)+(f.d2?' / '+fmt(f.d2):'')));
      var n=el('div','n',tr(f.n)); n.appendChild(el('span','tag',tr(REL[f.r]))); d.appendChild(n); d.appendChild(el('div',null,tr(f.b)));
      if(f.story&&STS[f.story]){ var b=el('button',null,u.openstory); b.style.marginTop='8px'; b.onclick=function(){openStory(f.story,0,0);}; d.appendChild(b); }
      fs.appendChild(d); });
    $('valintro').textContent=u.valuesIntro; var vl=$('vals'); vl.textContent='';
    window.YD_VALUES.forEach(function(v){ var li=el('li',null,tr(v.n));
      if(v.story&&STS[v.story]){ var b=el('button',null,STS[v.story].title[lang]+' \u00b7 '+UI[lang].chapter+' '+(v.ch+1)); b.style.cssText='display:block;margin-top:6px;font-size:.95rem'; b.onclick=function(){openStory(v.story,v.ch,0);}; li.appendChild(b); }
      vl.appendChild(li); });
  }
  function refresh(){ if(!$('home').hidden) home(); else if(!$('app').hidden) show(); }
  function setLang(k){ var first=!lang; lang=k; try{localStorage.setItem(LK,k);}catch(e){} if(first) view('home'); else refresh(); }
  function langButtons(box,after){ box.textContent=''; Object.keys(L).forEach(function(k){ var b=el('button',null,L[k].name); b.lang=k;
      b.setAttribute('aria-pressed',k===lang?'true':'false'); b.onclick=function(){setLang(k); if(after) after();}; box.appendChild(b); }); }
  function fillSettings(){ var u=UI[lang], v=U2[lang];
    $('settitle').textContent=u.settings; $('setlang').textContent=u.lang; $('setdone').textContent=u.done; $('setrel').textContent=v.religion; $('setdl').textContent=v.downloads;
    $('dl').textContent=v.download; $('dlrm').textContent=v.remove;
    langButtons($('setlangs'),fillSettings);
    var vt=VT[lang], sel=$('setvoices'), vs=voices(), cur=null; try{cur=localStorage.getItem('diya-voice-'+lang);}catch(e){}
    $('setvoice').textContent=vt[0]; $('setvoicetry').textContent=vt[2]; sel.setAttribute('aria-label',vt[0]); sel.innerHTML='';
    var o0=el('option',null,vt[1]); o0.value=''; sel.appendChild(o0);
    vs.forEach(function(v){ var o=el('option',null,v.name+' ('+v.lang+')'); o.value=v.name; if(v.name===cur) o.selected=true; sel.appendChild(o); });
    $('setvoicerow').hidden=!vs.length; $('setvoice').hidden=!vs.length;
    sel.onchange=function(){ try{ if(sel.value) localStorage.setItem('diya-voice-'+lang,sel.value); else localStorage.removeItem('diya-voice-'+lang); }catch(e){} };
    $('setvoicetry').onclick=function(){ stop(); var v=pickVoice(); if(v) say(vt[3],v,null); };
    var rb=$('setrels'); rb.textContent=''; [['all',v.all]].concat(Object.keys(REL).map(function(k){return [k,tr(REL[k])];})).forEach(function(o){
      var b=el('button',null,o[1]); b.setAttribute('aria-pressed',rel===o[0]?'true':'false'); b.onclick=function(){ rel=o[0]; try{localStorage.setItem(RK,rel);}catch(e){} fillSettings(); refresh(); }; rb.appendChild(b); }); }
  function files(){ var a=['diya.html','assets/diya-stories.js?v='+window.YD_VERSION,'assets/diya-data.js?v='+window.YD_VERSION,'assets/diya.js?v='+window.YD_VERSION];
    Object.keys(STS).forEach(function(k){ var st=STS[k]; if(st.file) a.push(st.file+'?v='+window.YD_VERSION); st.chapters.forEach(function(ch){ ch.pages.forEach(function(p){ a.push(st.dir+p.img); }); }); }); return a; }
  $('dl').onclick=function(){ var m=$('dlmsg'); m.textContent='\u2026';
    if(!window.caches||!navigator.serviceWorker){ m.textContent=U2[lang].dlfail; return; }
    navigator.serviceWorker.register('sw.js').then(function(){ return caches.open('yaanstep-diya'); }).then(function(c){ return c.addAll(files()); })
      .then(function(){ m.textContent=U2[lang].downloaded; }).catch(function(){ m.textContent=U2[lang].dlfail; }); };
  $('dlrm').onclick=function(){ if(window.caches) caches.delete('yaanstep-diya').then(function(){ $('dlmsg').textContent=U2[lang].removed; }); };
  $('tohome').onclick=function(){ view('home'); };
  $('back').onclick=function(){ if(pi>0){pi--;} else if(ci>0){ci--;pi=cards(ci).length-1;} show(); };
  $('next').onclick=function(){ var n=cards(ci).length; if(pi<n-1){pi++;} else if(ci<S.chapters.length-1){ci++;pi=0;window.scrollTo(0,0);} show(); };
  $('first').onclick=function(){ pi=0;show(); };
  $('opens').onclick=function(){ var d=$('settings'); $('dlmsg').textContent=''; fillSettings(); if(d.showModal) d.showModal(); else d.setAttribute('open',''); };
  $('setdone').onclick=function(){ stop(); var d=$('settings'); if(d.close) d.close(); else d.removeAttribute('open'); };
  $('read').onclick=function(){
    if(!window.speechSynthesis){ $('msg').textContent=UI[lang].noread; return; }
    if(speechSynthesis.speaking||$('read').getAttribute('aria-pressed')==='true'){ stop(); return; }
    var v=pickVoice(); if(!v){ $('msg').textContent=UI[lang].novoice.replace('{l}',L[lang].name); return; }
    var c=cards(ci)[pi];
    $('read').setAttribute('aria-pressed','true'); $('read').textContent=UI[lang].stop; say((c.title?c.title[lang]+'. ':'')+c.text[lang],v,stop);
  };
  if(window.speechSynthesis){ speechSynthesis.getVoices(); if('onvoiceschanged' in speechSynthesis) speechSynthesis.onvoiceschanged=function(){ if($('settings').open&&lang) fillSettings(); }; }
  $('ver').textContent='Yaanstep Diya version '+window.YD_VERSION;
  if(lang) view('home'); else { $('choose').hidden=false; $('opens').hidden=true; langButtons($('chooselangs')); }
})();
