(function(){
  var STS=window.YD_STORIES, S=STS.datta, L=window.YD_LANGS, UI=window.YD_UI, U2=window.YD_UI2, ORD=window.YD_ORDER, REL=window.YD_RELIGIONS, SHELVES=window.YD_SHELVES;
  var CFG=(window.YS_CONFIG&&window.YS_CONFIG.diya)||{};
  // English first: a story or chapter written only in English shows the English text in every language until it is translated.
  (function fill(o){ if(!o||typeof o!=='object') return; if(Array.isArray(o)){ o.forEach(fill); return; } if(typeof o.en==='string') ['mr','gu','ne'].forEach(function(k){ if(!o[k]) o[k]=o.en; }); Object.keys(o).forEach(function(k){ if(k!=='en'&&typeof o[k]==='object') fill(o[k]); }); })(STS);
  var SK='diya-story', LK='diya-lang', RK='diya-religion', ci=0, pi=0, lang=null, rel='all', tab='stories', started=false, shelfSel='all', query='', reading=false, pend=null;
  var X={ en:{share:'Share this story',copied:'Link copied. Paste it in a message.',sub:'Stories that light the way',hello:'What shall we read today?',start:'A story for today',see:'See all',fin:'Finished',fest:'Festivals',vals:'Values',find:'Find a story or a place',none:'Nothing found. Try another word.'},
          mr:{share:'ही गोष्ट शेअर करा',copied:'लिंक कॉपी झाली. ती संदेशात पेस्ट करा.',sub:'वाट उजळणाऱ्या गोष्टी',hello:'आज कोणती गोष्ट वाचूया?',start:'आजची गोष्ट',see:'सर्व पहा',fin:'वाचून झाली',fest:'सण',vals:'संस्कार',find:'गोष्ट किंवा ठिकाण शोधा',none:'काही सापडले नाही. दुसरा शब्द वापरून पहा.'},
          gu:{share:'આ વાર્તા શેર કરો',copied:'લિંક કૉપી થઈ. તેને સંદેશમાં પેસ્ટ કરો.',sub:'રસ્તો અજવાળતી વાર્તાઓ',hello:'આજે કઈ વાર્તા વાંચીશું?',start:'આજની વાર્તા',see:'બધી જુઓ',fin:'વંચાઈ ગઈ',fest:'તહેવારો',vals:'સંસ્કાર',find:'વાર્તા કે સ્થળ શોધો',none:'કંઈ મળ્યું નહીં. બીજો શબ્દ અજમાવો.'},
          ne:{share:'यो कथा सेयर गर्नुहोस्',copied:'लिङ्क कपी भयो। यसलाई सन्देशमा पेस्ट गर्नुहोस्।',sub:'बाटो उज्यालो पार्ने कथाहरू',hello:'आज कुन कथा पढौँ?',start:'आजको कथा',see:'सबै हेर्नुहोस्',fin:'पढिसकियो',fest:'चाडपर्व',vals:'संस्कार',find:'कथा वा ठाउँ खोज्नुहोस्',none:'केही भेटिएन। अर्को शब्द प्रयास गर्नुहोस्।'} };
  var $=function(id){return document.getElementById(id);};
  function tr(a){ return a[ORD.indexOf(lang)]||a[0]; }
  function el(tag,cls,txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e; }
  var ICON={ right:'<path d="M9 5l7 7-7 7"/>', check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    lamp:'<path d="M12 3c2.200 2.600 3 4.100 3 5.600a3 3 0 0 1-6 0C9 7.100 9.800 5.600 12 3z"/><path d="M3 13h18c0 4.400-4 7.500-9 7.500S3 17.400 3 13z"/>',
    spark:'<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z"/><path d="M19 15l.8 2.200L22 18l-2.200.8L19 21l-.8-2.200L16 18l2.200-.8z"/>' };
  function ic(n,cls){ if(n==='play') return '<svg class="i f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.200v13.600a1 1 0 0 0 1.500.86l11-6.800a1 1 0 0 0 0-1.720l-11-6.800A1 1 0 0 0 8 5.200z"/></svg>';
    return '<svg class="i'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>'; }
  function cards(c,st){ st=st||S; var ch=st.chapters[c], a=ch.pages.map(function(p){return {img:st.dir+p.img,alt:p.alt,text:p.text};});
    /* both closing cards are optional: a story may simply end */
    if(ch.learn) a.push({title:st.learnTitle,text:ch.learn}); if(ch.wonder) a.push({title:st.wonderTitle,text:ch.wonder,wonder:true});
    /* title page, like the cover of a comic in a series: the app draws the words over one picture from the chapter */
    var cp=ch.pages[ch.cover!=null?ch.cover:Math.floor(ch.pages.length/2)]||ch.pages[0];
    a.unshift({cover:true,img:st.dir+cp.img,alt:'',text:ch.title}); return a; }
  function key(){ return 'diya-last-'+S.id; }
  function get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function put(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  /* From 0.167.0 a chapter is a whole story, so some chapters were joined. `was` says where each old chapter now starts: [chapter, first page, pages]. */
  function place(id){ var st=STS[id], o=null; try{ o=JSON.parse(get('diya-last-'+id)||'null'); }catch(e){}
    if(o&&!o.v&&st.was){ var w=st.was[o.c]; o=w?{c:w[0],p:!o.p&&!w[1]?0:w[1]+Math.min(Math.max(o.p,1),w[2])}:null; } return o; }
  function load(id){ S=STS[id]; ci=0; pi=0; try{ var s=place(id); if(s&&S.chapters[s.c]&&s.p>=0){ci=s.c;pi=Math.min(s.p,cards(s.c).length-1);} }catch(e){} }
  function prog(id){ var st=STS[id], o=place(id), done=get('diya-done-'+id)==='1';
    if(!o||!st.chapters[o.c]) return {frac:0,done:done,any:false};
    var n=cards(o.c,st).length; return {frac:Math.min(1,(o.c+(o.p+1)/n)/st.chapters.length),done:done,any:o.c>0||o.p>0}; }
  function count(st){ var n=st.chapters.length; return lang==='en'?n+(n===1?' chapter':' chapters'):n+' '+UI[lang].chapter; }
  try{ var sid=get(SK); if(sid&&STS[sid]){ load(sid); started=true; } else if(get('diya-last-datta')){ load('datta'); started=true; }
       var l=get(LK); if(l&&L[l]) lang=l; var r=get(RK); if(r&&(r==='all'||REL[r])) rel=r; }catch(e){}

  /* ---------- reading aloud ---------- */
  var SOFT=['natural','aria','jenny','sonia','libby','aarohi','swara','dhwani','hemkala','google uk english female','samantha','female','google'];
  var VT={ en:['Reading voice','Automatic','Listen','This is how the story will sound.','Read aloud is not available on this device for: {l}. We are working on it.'], mr:['वाचनाचा आवाज','आपोआप','ऐका','गोष्ट अशी ऐकू येईल.','या उपकरणावर या भाषेत वाचून दाखवणे उपलब्ध नाही: {l}. आम्ही त्यावर काम करत आहोत.'],
           gu:['વાંચનનો અવાજ','આપોઆપ','સાંભળો','વાર્તા આવી સંભળાશે.','આ ઉપકરણ પર આ ભાષામાં વાંચી સંભળાવવું ઉપલબ્ધ નથી: {l}. અમે તેના પર કામ કરી રહ્યા છીએ.'], ne:['पढ्ने आवाज','स्वचालित','सुन्नुहोस्','कथा यस्तो सुनिनेछ।','यो उपकरणमा यो भाषामा पढेर सुनाउने सुविधा उपलब्ध छैन: {l}। हामी यसमा काम गर्दैछौं।'] };
  /* Android: the voice comes from the phone's own speech engine. These steps help a parent install a better one. Shown in Settings on Android only. */
  var ANDROID=/Android/i.test(navigator.userAgent||'');
  var VH={ en:['Make the voice sound better',['Open your phone\'s Settings and search for "Text-to-speech".','Under "Preferred engine", choose the Google engine.','Tap the settings icon beside it, then "Install voice data".','Choose {l}, download a voice and select it.','Come back here and tap "Listen".'],'Menu names differ from phone to phone. The voice comes from your phone, not from Yaanstep Diya.'],
           mr:['आवाज अधिक चांगला करा',['फोनच्या Settings मध्ये जा आणि "Text-to-speech" शोधा.','"Preferred engine" मध्ये Google चे इंजिन निवडा.','त्याच्या शेजारील सेटिंग्जच्या चिन्हावर टॅप करा आणि "Install voice data" निवडा.','{l} निवडा, एक आवाज डाउनलोड करा आणि तो निवडा.','इथे परत या आणि "ऐका" वर टॅप करा.'],'प्रत्येक फोनमध्ये मेनूची नावे थोडी वेगळी असतात. आवाज तुमच्या फोनमधून येतो, Yaanstep Diya मधून नाही.'],
           gu:['અવાજ વધુ સારો બનાવો',['ફોનના Settings માં જાઓ અને "Text-to-speech" શોધો.','"Preferred engine" માં Google નું એન્જિન પસંદ કરો.','તેની બાજુના સેટિંગ્સના ચિહ્ન પર ટૅપ કરો અને "Install voice data" પસંદ કરો.','{l} પસંદ કરો, એક અવાજ ડાઉનલોડ કરો અને તેને પસંદ કરો.','અહીં પાછા આવો અને "સાંભળો" પર ટૅપ કરો.'],'દરેક ફોનમાં મેનૂનાં નામ થોડાં જુદાં હોય છે. અવાજ તમારા ફોનમાંથી આવે છે, Yaanstep Diya માંથી નહીં.'],
           ne:['आवाज अझ राम्रो बनाउनुहोस्',['फोनको Settings मा जानुहोस् र "Text-to-speech" खोज्नुहोस्।','"Preferred engine" मा Google को इन्जिन छान्नुहोस्।','त्यसको छेउको सेटिङको चिन्हमा ट्याप गर्नुहोस् र "Install voice data" छान्नुहोस्।','{l} छान्नुहोस्, एउटा आवाज डाउनलोड गर्नुहोस् र त्यसलाई छान्नुहोस्।','यहाँ फर्कनुहोस् र "सुन्नुहोस्" मा ट्याप गर्नुहोस्।'],'फोनअनुसार मेनुका नाम अलि फरक हुन्छन्। आवाज तपाईंको फोनबाट आउँछ, Yaanstep Diya बाट होइन।'] };
  /* iPhone and iPad have no Marathi or Nepali voice; their Hindi voice reads the same script, so it is used as a stand-in. */
  var LTAG={en:'en-GB',mr:'mr-IN',gu:'gu-IN',ne:'ne-NP'}, ALT={mr:'hi',ne:'hi'};
  function allVoices(){ try{ return window.speechSynthesis?speechSynthesis.getVoices()||[]:[]; }catch(e){ return []; } }
  function byLang(code){ return allVoices().filter(function(v){return v.lang&&v.lang.toLowerCase().replace('_','-').indexOf(code)===0;}); }
  /* Decided by Manish, 19 Dec 2026: on iPhone and iPad, read aloud is offered in English only. */
  var IOS=/iPad|iPhone|iPod/.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function voicesFor(k){ if(!window.speechSynthesis||(IOS&&k!=='en')) return [];
    var vs=byLang(L[k].voice); if(!vs.length&&ALT[k]) vs=byLang(ALT[k]); return vs; }
  function voices(){ return voicesFor(lang); }
  /* Can this device read language k aloud? true or false once the device has listed its voices; null while the list is still empty (then we try anyway). */
  function canRead(k){ if(!window.speechSynthesis||!window.SpeechSynthesisUtterance) return false; if(IOS&&k!=='en') return false; if(!allVoices().length) return null; return voicesFor(k).length>0; }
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
    var want=get('diya-voice-'+lang); if(want){ for(var i=0;i<vs.length;i++){ if(vs[i].name===want) return vs[i]; } }
    if(lang==='en'){ var best=vs[0], bs=score(vs[0]); for(var q=1;q<vs.length;q++){ var sc=score(vs[q]); if(sc>bs){ bs=sc; best=vs[q]; } } return best; }
    for(var k=0;k<SOFT.length;k++){ for(var j=0;j<vs.length;j++){ if(vs[j].name.toLowerCase().indexOf(SOFT[k])>=0) return vs[j]; } }
    return vs[0];
  }
  /* Speak sentence by sentence so the voice breathes between sentences instead of running on. */
  var speakRun=0;
  function say(text,v,done){ var run=++speakRun, parts=(text.match(/[^.!?।]+[.!?।]+["'”’)]*|[^.!?।]+$/g)||[text]).map(function(x){return x.trim();}).filter(Boolean), n=0;
    for(var m=parts.length-1;m>0;m--){ if(/^[a-z]/.test(parts[m])){ parts[m-1]+=' '+parts[m]; parts.splice(m,1); } }
    function next(){ if(run!==speakRun) return; if(n>=parts.length){ if(done) done(); return; }
      var u=new SpeechSynthesisUtterance(parts[n++]); if(v){ u.voice=v; u.lang=v.lang; } else u.lang=LTAG[lang]; window.__ydU=u; /* kept so Safari does not drop it before it ends */
      /* Natural pitch for every language, and only a little slowing: speech engines sound more mechanical the further they are pushed from their normal pitch and speed. */
      u.pitch=1; u.rate=lang==='en'?0.95:0.88;
      u.volume=0.9; u.onend=function(){ setTimeout(next,320); }; u.onerror=function(){ if(run===speakRun&&done) done(); };
      speechSynthesis.speak(u); }
    next(); }
  /* Read-aloud mode: once "Read to me" is on it stays on, so each new page is read as it opens, until the reader presses the button again or leaves the story. */
  var SPK='<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16.500 8.800a4.500 4.500 0 0 1 0 6.400M19 6.500a8 8 0 0 1 0 11"/>', STP='<rect x="6.500" y="6.500" width="11" height="11" rx="2"/>';
  /* Safari on iPhone can swallow speech that follows a cancel, so cancel only when something is really playing. Returns true if it had to cancel. */
  function quiet(){ speakRun++; var ss=window.speechSynthesis, busy=false; if(ss){ try{ busy=!!(ss.speaking||ss.pending); if(busy) ss.cancel(); }catch(e){} } return busy; }
  function readUI(){ var off=!!lang&&canRead(lang)===false; if(off&&reading){ reading=false; quiet(); } $('read').classList.toggle('off',off); $('read').setAttribute('aria-disabled',off?'true':'false'); $('read').setAttribute('aria-pressed',reading?'true':'false'); $('readi').innerHTML=reading?STP:SPK; if(lang) $('readt').textContent=UI[lang][reading?'stop':'read']; }
  function stop(){ quiet(); reading=false; readUI(); }
  /* iPhone only lets speech start straight from a tap, so speak at once; wait a moment only when other speech was just cancelled. */
  function speak(wasBusy){
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){ reading=false; readUI(); $('msg').textContent=UI[lang].noread; return; }
    var v=pickVoice();
    if(canRead(lang)===false||(!v&&allVoices().length)){ reading=false; readUI(); $('msg').textContent=UI[lang].novoice.replace('{l}',L[lang].name); return; }
    var c=cards(ci)[pi], text=c.cover?(S.title[lang]+'. '+UI[lang].chapter+' '+(ci+1)+'. '+c.text[lang]+'.'):((c.title?c.title[lang]+'. ':'')+c.text[lang]);
    if(!wasBusy){ say(text,v,null); return; }
    var run=speakRun; setTimeout(function(){ if(run!==speakRun||!reading) return; say(text,v,null); },90); }
  function surl(){ return '?story='+encodeURIComponent(S.id)+(ci>0?'&part='+(ci+1):''); }
  function setUrl(push){ var st={diya:'story'}, u=location.pathname+surl();
    try{ if(push) history.pushState(st,'',u); else history.replaceState(st,'',u); }
    catch(e){ try{ if(push) history.pushState(st,''); }catch(e2){} } }

  /* ---------- moving between screens ---------- */
  function closeDlg(id){ var d=$(id); if(d.open){ if(d.close) d.close(); else d.removeAttribute('open'); } }
  function openDlg(id){ var d=$(id); if(d.showModal) d.showModal(); else d.setAttribute('open',''); }
  function view(name){ $('home').hidden=name!=='home'; $('app').hidden=name!=='story'; $('choose').hidden=true; window.scrollTo(0,0);
    if(name==='home'){ stop(); home(); } else show(); }
  function inStory(){ return history.state&&history.state.diya==='story'; }
  function openStory(id,c,p){ if(id&&STS[id]&&(id!==S.id||!started)) load(id); if(c!=null){ci=c;pi=p||0;} started=true; put(SK,S.id);
    if(!inStory()) setUrl(true); view('story'); }
  function goHome(){ if(inStory()){ try{ history.back(); return; }catch(e){} } view('home'); }
  window.addEventListener('popstate',function(e){ if(!lang) return; closeDlg('chsdlg'); closeDlg('settings');
    if(e.state&&e.state.diya==='story'&&started) view('story'); else view('home'); });

  /* ---------- story page ---------- */
  function show(){
    var cs=cards(ci), c=cs[pi], u=UI[lang], last=pi===cs.length-1, more=ci<S.chapters.length-1, end=last&&!more;
    var busy=quiet(); document.documentElement.lang=lang;
    $('tohome').setAttribute('aria-label',U2[lang].home); $('share').setAttribute('aria-label',X[lang].share); $('openchs').setAttribute('aria-label',U2[lang].timeline);
    $('stitle').textContent=S.title[lang];
    var one=S.chapters.length===1; /* a story told in one chapter needs no chapter number */
    $('ctitle').textContent=one?S.title[lang]:S.title[lang]+' \u00b7 '+u.chapter+' '+(ci+1)+' \u00b7 '+S.chapters[ci].title[lang];
    var pic=$('pic'), st=$('stage'); pic.hidden=!c.img; $('lcard').hidden=!!c.img;
    if(c.img){ pic.src=c.img; pic.alt=lang==='en'?c.alt:''; st.style.setProperty('--pic','url("'+c.img+'")'); st.classList.remove('plain'); }
    else { var w=!!c.wonder; $('lcard').className='lcard'+(w?' wonder':''); $('licon').innerHTML=ic(w?'spark':'lamp','f'); $('ptitle').textContent=c.title[lang]; st.classList.add('plain'); }
    var sg=$('segs'); sg.textContent=''; cs.forEach(function(_,k){ var i=el('i'); if(k<=pi) i.className='d'; sg.appendChild(i); });
    var cv=$('cover'); cv.hidden=!c.cover; $('app').classList.toggle('oncover',!!c.cover);
    if(c.cover){ $('cvs').textContent=one?'':S.title[lang]; $('cvn').textContent=one?'':u.chapter+' '+(ci+1); $('cvs').hidden=$('cvn').hidden=one; $('cvt').textContent=c.text[lang]; }
    $('text').textContent=c.cover?'':c.text[lang]; $('count').textContent=u.page.replace('{n}',pi+1).replace('{t}',cs.length);
    $('back').setAttribute('aria-label',u.back); $('back').disabled=pi===0&&ci===0;
    var nx=$('next'); nx.setAttribute('aria-label',end?U2[lang].home:(last?u.nextch:u.next)); nx.innerHTML=ic(end?'check':'right'); nx.className='nav go'+(end?' fin':'');
    $('msg').textContent=end&&!S.complete?U2[lang].morech:''; $('sheet').scrollTop=0;
    put(key(),JSON.stringify({c:ci,p:pi,v:2})); if(end&&S.complete) put('diya-done-'+S.id,'1');
    var nxt=cs[pi+1]||(more?cards(ci+1)[0]:null); if(nxt&&nxt.img){ var pre=new Image(); pre.src=nxt.img; }
    if(inStory()) setUrl(false); readUI(); if(reading) speak(busy);
  }
  function fillChs(){ $('chlabel').textContent=U2[lang].timeline; $('chstory').textContent=S.title[lang]; var box=$('chs'); box.textContent='';
    S.chapters.forEach(function(ch,k){ var li=el('li'), b=el('button','chb'); b.type='button'; b.appendChild(el('span','no',String(k+1))); b.appendChild(el('span',null,ch.title[lang]));
      if(k===ci) b.setAttribute('aria-current','true'); b.onclick=function(){ ci=k; pi=0; closeDlg('chsdlg'); show(); }; li.appendChild(b); box.appendChild(li); });
    $('morech').textContent=S.complete?'':U2[lang].morech; $('first').textContent=UI[lang].first; $('chsdone').textContent=UI[lang].done; }

  /* ---------- home ---------- */
  function fmt(d){ var p=d.split('-'), dt=new Date(+p[0],+p[1]-1,+p[2]); try{ return dt.toLocaleDateString(U2[lang].locale,{day:'numeric',month:'long',year:'numeric'}); }catch(e){ return d; } }
  function relOK(x){ return rel==='all'||x.r===rel; }
  function isOpen(x){ return !!(x.id&&STS[x.id]); }
  function book(x){ var st=STS[x.id], pg=prog(x.id), b=el('button','bk'), c=el('span','c'); b.type='button';
    if(x.cover){ var im=document.createElement('img'); im.src=x.cover; im.alt=''; im.loading='lazy'; im.width=272; im.height=340; c.appendChild(im); }
    if(pg.done){ var t=el('span','tick'); t.innerHTML=ic('check'); c.appendChild(t); }
    else if(pg.any){ var p=el('span','prog'), i=el('i'); i.style.width=Math.max(6,Math.round(pg.frac*100))+'%'; p.appendChild(i); c.appendChild(p); }
    b.appendChild(c); b.appendChild(el('span','n',tr(x.n))); b.appendChild(el('span','m',count(st)));
    b.setAttribute('aria-label',tr(x.n)+', '+count(st)+(pg.done?', '+X[lang].fin:''));
    b.onclick=function(){ openStory(x.id); }; return b; }
  function chipsOf(list){ var s=el('div','soon'); list.forEach(function(x){ s.appendChild(el('span',null,tr(x.n))); }); return s; }
  function soon(list,into,inline){ if(!list.length) return;
    if(inline){ var h=el('div','shelfh'); h.appendChild(el('h2',null,U2[lang].coming)); into.appendChild(h); into.appendChild(chipsOf(list)); return; }
    var b=el('button','soonbtn',(U2[lang].soonbtn||U2.en.soonbtn).replace('{n}',list.length)); b.type='button';
    b.onclick=function(){ var bx=$('soonbody'); bx.textContent=''; $('soontitle').textContent=U2[lang].coming; var pc=(window.YD_PLACESUI[lang]||window.YD_PLACESUI.en).close; $('soonclose').textContent=pc; $('soonclose').setAttribute('aria-label',pc); bx.appendChild(el('p',null,U2[lang].soonintro||U2.en.soonintro));
      SHELVES.forEach(function(sh){ var l=list.filter(function(x){ return sh.stories.indexOf(x)>=0; }); if(!l.length) return; bx.appendChild(el('h3',null,tr(sh.name)+' ('+l.length+')')); bx.appendChild(chipsOf(l)); });
      $('soondlg')._from=b; openDlg('soondlg'); bx.scrollTop=0; $('soonclose').focus(); };
    into.appendChild(b); }
  /* "What shall we read today?": a story the reader has not opened yet, chosen at random. A tradition is drawn first and then a story
     inside it, so every tradition has the same chance however many stories it has. A story being read keeps a smaller card below. */
  var todayPick=null;
  function pickNew(all){ var cur=started?S.id:null;
    var pool=all.filter(function(x){ if(!isOpen(x)||x.id===cur) return false; var g=prog(x.id); return !g.done&&!g.any; });
    if(!pool.length) pool=all.filter(function(x){ return isOpen(x)&&x.id!==cur&&!prog(x.id).done; });
    if(!pool.length) return null;
    var keep=pool.filter(function(x){ return x.id===todayPick; })[0]; if(keep) return keep;
    var by={}; pool.forEach(function(x){ (by[x.r]=by[x.r]||[]).push(x); }); var rs=Object.keys(by), l=by[rs[Math.floor(Math.random()*rs.length)]];
    var x=l[Math.floor(Math.random()*l.length)]; todayPick=x.id; return x; }
  function heroCard(box,id,img,lab,title,sub,c,p,bar,small){
    var b=el('button','cont'+(small?' sm':'')); b.type='button'; if(img) b.style.backgroundImage='url("'+img+'")';
    var inn=el('span','in'), tx=el('span','tx'); tx.appendChild(el('span','k',lab)); tx.appendChild(el('span','t',title)); tx.appendChild(el('span','s',sub)); if(bar) tx.appendChild(bar);
    var pl=el('span','play'); pl.innerHTML=ic('play'); inn.appendChild(tx); inn.appendChild(pl); b.appendChild(inn);
    b.setAttribute('aria-label',lab+': '+title+', '+sub); b.onclick=function(){ todayPick=null; if(c===0) openStory(id,0,0); else openStory(id); }; box.appendChild(b); }
  /* Today's festivals at the top of the home page (23 Dec 2026): one card for each festival whose date range covers today,
     with the story's picture, a short line, "Learn about it" and "Read the story". */
  var TODAY_L={en:'Today',mr:'\u0906\u091c',gu:'\u0a86\u0a9c\u0ac7',ne:'\u0906\u091c'};
  function todayKey(){ var n=new Date(); return n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2); }
  function coverOf(id){ var c=null; SHELVES.forEach(function(sh){ sh.stories.forEach(function(x){ if(x.id===id&&x.cover) c=x.cover; }); }); return c; }
  function todayFests(box){
    var t=todayKey(), u=U2[lang];
    (window.YD_FESTIVALS||[]).filter(relOK).filter(function(f){ return f.d<=t&&t<=(f.d2||f.d); }).forEach(function(f){
      var c=el('div','tfest'), img=f.story?coverOf(f.story):null;
      if(img){ var im=el('img'); im.src=img; im.alt=''; im.loading='lazy'; c.appendChild(im); }
      var tx=el('div','tx'); tx.appendChild(el('span','k',TODAY_L[lang]||TODAY_L.en)); tx.appendChild(el('span','t',tr(f.n))); tx.appendChild(el('span','s',tr(f.b)));
      var row=el('div','fbtns');
      if(f.info){ var ib=el('button','btn finfo',(window.YD_FESTUI[lang]||window.YD_FESTUI.en).learn); ib.type='button'; ib.onclick=function(){ festInfo(f,ib); }; row.appendChild(ib); }
      if(f.story&&STS[f.story]){ var b=el('button','btn',u.openstory||UI[lang].read||'Read'); b.type='button'; b.onclick=function(){ openStory(f.story,f.ch||0,0); }; row.appendChild(b); }
      if(row.childNodes.length) tx.appendChild(row);
      c.appendChild(tx); box.appendChild(c); });
  }
  function hero(all){ var box=$('cont'); box.textContent=''; todayFests(box);
    var pick=pickNew(all); if(pick) heroCard(box,pick.id,pick.cover,X[lang].start,tr(pick.n),count(STS[pick.id]),0,0,null,false);
    var fresh=started&&!(prog(S.id).done&&ci===0&&pi===0);
    if(fresh){ var cs=cards(ci), bar=null;
      if(S.chapters.length<=12){ bar=el('span','bar'); S.chapters.forEach(function(_,k){ var b=el('b'), i=el('i'); i.style.width=(k<ci?100:k===ci?Math.round((pi+1)/cs.length*100):0)+'%'; b.appendChild(i); bar.appendChild(b); }); }
      heroCard(box,S.id,cs[pi].img||cs[1].img,U2[lang].cont,S.title[lang],UI[lang].chapter+' '+(ci+1)+' \u00b7 '+S.chapters[ci].title[lang],null,null,bar,!!pick); } }
  function match(x,sh,words){ var hay=(x.n.join(' ')+' '+(x.k||'')+' '+sh.name.join(' ')+' '+REL[x.r].join(' ')).toLowerCase(); return words.every(function(w){ return hay.indexOf(w)>=0; }); }
  function shelves(){
    var u=U2[lang], sh=$('shelves'), groups=[], all=[]; sh.textContent='';
    SHELVES.forEach(function(s,si){ var l=s.stories.filter(relOK); if(l.length){ groups.push({si:si,s:s,list:l,open:l.filter(isOpen)}); all=all.concat(l); } });
    if(shelfSel!=='all'&&!groups.some(function(g){return g.si===shelfSel;})) shelfSel='all';
    var ch=$('chips'); ch.textContent='';
    function chip(label,val){ var b=el('button','chip',label); b.type='button'; b.setAttribute('aria-pressed',shelfSel===val&&!query?'true':'false');
      b.onclick=function(){ shelfSel=val; query=''; $('q').value=''; shelves(); }; ch.appendChild(b); }
    chip(u.all,'all'); groups.filter(function(g){return g.open.length;}).concat(groups.filter(function(g){return !g.open.length;})).forEach(function(g){ chip(tr(g.s.name),g.si); });
    var words=query.toLowerCase().split(/\s+/).filter(Boolean);
    if(words.length){ var hits=[]; groups.forEach(function(g){ g.list.forEach(function(x){ if(match(x,g.s,words)) hits.push(x); }); });
      var op=hits.filter(isOpen); if(!hits.length){ sh.appendChild(el('p','soft empty',X[lang].none)); return all; }
      if(op.length){ var gr=el('div','gridx'); gr.style.paddingTop='14px'; op.forEach(function(x){ gr.appendChild(book(x)); }); sh.appendChild(gr); }
      soon(hits.filter(function(x){return !isOpen(x);}),sh,true); return all; }
    if(shelfSel==='all'){
      groups.forEach(function(g){ if(!g.open.length) return; var h=el('div','shelfh'); h.appendChild(el('h2',null,tr(g.s.name)));
        var sa=el('button',null,X[lang].see+' ('+g.open.length+')'); sa.type='button'; sa.onclick=function(){ shelfSel=g.si; shelves(); window.scrollTo(0,0); }; h.appendChild(sa); sh.appendChild(h);
        var row=el('div','rowx'); g.open.forEach(function(x){ row.appendChild(book(x)); }); sh.appendChild(row); });
      soon(all.filter(function(x){return !isOpen(x);}),sh);
    } else { var g=groups.filter(function(q){return q.si===shelfSel;})[0], h=el('div','shelfh'); h.appendChild(el('h2',null,tr(g.s.name))); sh.appendChild(h);
      if(g.open.length){ var grid=el('div','gridx'); g.open.forEach(function(x){ grid.appendChild(book(x)); }); sh.appendChild(grid); }
      soon(g.list.filter(function(x){return !isOpen(x);}),sh); }
    return all; }
  var plView='f', wReg='all', wRel='all';
  function renderPlaces(){ var pu=window.YD_PLACESUI[lang]||window.YD_PLACESUI.en, pl=$('places');
    $('pltitle').textContent=pu.title; $('plintro').textContent=pu.intro; $('plmore').textContent=pu.more; $('plnote').textContent=pu.note; $('wintro').textContent=pu.wintro; $('wnote').textContent=pu.mapnote;
    $('plseg-f').textContent=pu.segf; $('plseg-w').textContent=pu.segw; $('pldclose').textContent=pu.close; $('pldclose').setAttribute('aria-label',pu.close);
    $('plseg-f').setAttribute('aria-selected',plView==='f'?'true':'false'); $('plseg-w').setAttribute('aria-selected',plView==='w'?'true':'false');
    $('pl-faiths').hidden=plView!=='f'; $('pl-world').hidden=plView!=='w';
    pl.textContent='';
    window.YD_PLACES.filter(relOK).forEach(function(q){ var b=el('button','pltile r-'+q.r); b.type='button'; var im=document.createElement('img'); im.src='assets/diya/places/'+q.r+'.jpg'; im.alt=''; im.loading='lazy'; im.width=800; im.height=800; b.appendChild(im); b.appendChild(el('span',null,tr(q.n)));
      b.onclick=function(){ placeInfo(q,b); }; pl.appendChild(b); });
    var cr=$('plcred'); cr.textContent=''; cr.appendChild(el('h3',null,pu.pcred)); cr.appendChild(el('p','soft',pu.pcredi)); var ul=el('ul');
    window.YD_PLACES.forEach(function(q){ if(!q.photo) return; var ph=q.photo, li=el('li'); li.appendChild(document.createTextNode(tr(ph.place)+' \u2014 '+ph.au+', ')); var la=document.createElement('a'); la.href=ph.lu; la.target='_blank'; la.rel='noopener noreferrer'; la.textContent=ph.lic; li.appendChild(la); li.appendChild(document.createTextNode(' \u00b7 ')); var sa=document.createElement('a'); sa.href=ph.page; sa.target='_blank'; sa.rel='noopener noreferrer'; sa.textContent='Wikimedia Commons'; li.appendChild(sa); ul.appendChild(li); }); cr.appendChild(ul);
    var W=(window.YD_WORLD||[]).filter(relOK), rg=$('wregion'), fr=$('wfaith'), wl=$('world');
    rg.textContent=''; [['all',pu.all],['india',pu.india],['nepal',pu.nepal],['world',pu.world]].forEach(function(r){ if(r[0]!=='all'&&!W.some(function(x){return x.g===r[0];})) return; var c=el('button','chip',r[1]); c.type='button'; c.setAttribute('aria-pressed',wReg===r[0]?'true':'false'); c.onclick=function(){ wReg=r[0]; renderPlaces(); $('wregion').querySelector('[aria-pressed=true]').focus(); }; rg.appendChild(c); });
    var W1=W.filter(function(x){ return wReg==='all'||x.g===wReg; }); var fs=[]; W1.forEach(function(x){ if(fs.indexOf(x.r)<0) fs.push(x.r); }); if(wRel!=='all'&&fs.indexOf(wRel)<0) wRel='all';
    fr.textContent=''; fr.hidden=fs.length<2; ['all'].concat(fs).forEach(function(r){ var c=el('button','chip'+(r==='all'?'':' r-'+r),r==='all'?pu.all:tr(REL[r])); c.type='button'; c.setAttribute('aria-pressed',wRel===r?'true':'false'); c.onclick=function(){ wRel=r; renderPlaces(); $('wfaith').querySelector('[aria-pressed=true]').focus(); }; fr.appendChild(c); });
    wl.textContent='';
    W1.filter(function(x){ return wRel==='all'||x.r===wRel; }).forEach(function(q){ var li=el('li'), d=el('details','wrow r-'+q.r), s=el('summary'), t=el('span','wt'); t.appendChild(el('span','wn',tr(q.n))); t.appendChild(el('span','ww',tr(q.w))); s.appendChild(t); d.appendChild(s);
      var b=el('div','wb'); b.appendChild(el('p',null,tr(q.d))); var a=document.createElement('a'); a.className='wmap'; a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q.q); a.target='_blank'; a.rel='noopener noreferrer'; a.textContent=pu.map+' \u2197'; b.appendChild(a); d.appendChild(b); li.appendChild(d); wl.appendChild(li); });
  }
  function placeInfo(q,from){ var pu=window.YD_PLACESUI[lang]||window.YD_PLACESUI.en, g=$('pldlg'), bx=$('pldbody'); g.className='fdlg r-'+q.r; $('pldtitle').textContent=tr(q.n); bx.textContent='';
    var im=document.createElement('img'); im.className='pldimg'; im.src='assets/diya/places/'+q.r+'.jpg'; im.alt=tr(q.alt); im.width=800; im.height=993; bx.appendChild(im);
    if(q.photo){ var ph=q.photo, fg=el('figure','plph'); fg.appendChild(el('h3',null,pu.photo+': '+tr(ph.place))); var pi=document.createElement('img'); pi.className='pldimg'; pi.src='assets/diya/places/'+ph.src; pi.alt=pu.photo+': '+tr(ph.place); pi.loading='lazy'; fg.appendChild(pi);
      var cap=el('figcaption','plcap'); cap.appendChild(document.createTextNode(pu.by+' '+ph.au+', ')); var la=document.createElement('a'); la.href=ph.lu; la.target='_blank'; la.rel='noopener noreferrer'; la.textContent=ph.lic; cap.appendChild(la); cap.appendChild(document.createTextNode(' \u00b7 ')); var sa=document.createElement('a'); sa.href=ph.page; sa.target='_blank'; sa.rel='noopener noreferrer'; sa.textContent='Wikimedia Commons'; cap.appendChild(sa); fg.appendChild(cap); bx.appendChild(fg); }
    [['out',pu.out],['inside',pu.inside],['do',pu['do']],['respect',pu.respect]].forEach(function(k){ var sc=el('section'); sc.appendChild(el('h3',null,k[1])); sc.appendChild(el('p',null,tr(q[k[0]]))); bx.appendChild(sc); });
    g._from=from; openDlg('pldlg'); bx.scrollTop=0; $('pldclose').focus(); }
  function festInfo(f,from){ var t=window.YD_FESTUI[lang]||window.YD_FESTUI.en, g=$('festdlg'), bx=$('festbody'), h=$('festhead');
    g.className='fdlg r-'+f.r; $('festtitle').textContent=tr(f.n); $('festtag').textContent=tr(REL[f.r])+' \u00b7 '+fmt(f.d)+(f.d2?' / '+fmt(f.d2):'');
    bx.textContent=''; [['why',t.why],['how',t.how],['say',t.say],['songs',t.songs]].forEach(function(q){ var sec=el('section'); sec.appendChild(el('h3',null,q[1])); sec.appendChild(el('p',null,tr(f.info[q[0]]))); bx.appendChild(sec); });
    bx.appendChild(el('p','soft fnote',t.note)); $('festclose').textContent=t.close; $('festclose').setAttribute('aria-label',t.close);
    g._from=from; openDlg('festdlg'); bx.scrollTop=0; $('festclose').focus(); }
  function home(){
    var u=U2[lang], x=X[lang]; document.documentElement.lang=lang;
    [['stories','tab-stories',u.stories],['calendar','tab-calendar',x.fest],['values','tab-values',x.vals],['places','tab-places',(window.YD_PLACESUI[lang]||window.YD_PLACESUI.en).tab]].forEach(function(t){ var b=$(t[1]); b.querySelector('.l').textContent=t[2];
      if(tab===t[0]) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current'); });
    $('opens').querySelector('.l').textContent=UI[lang].settings;
    $('v-stories').hidden=tab!=='stories'; $('v-calendar').hidden=tab!=='calendar'; $('v-values').hidden=tab!=='values'; $('v-places').hidden=tab!=='places';
    $('sub').textContent=x.sub; $('hello').textContent=x.hello; $('q').placeholder=x.find; $('q').setAttribute('aria-label',x.find);
    hero(shelves()); $('later').textContent=u.laterRel;
    $('caltitle').textContent=u.calendar; $('calnote').textContent=u.calnote; var fs=$('fests'); fs.textContent='';
    var now=new Date(), today=now.getFullYear()+'-'+('0'+(now.getMonth()+1)).slice(-2)+'-'+('0'+now.getDate()).slice(-2), marked=false;
    window.YD_FESTIVALS.filter(relOK).forEach(function(f){
      var past=(f.d2||f.d)<today, d=el('div','fest'+(past?' past':'')); if(!past&&!marked){ d.className+=' next'; marked=true; }
      d.appendChild(el('div','d',fmt(f.d)+(f.d2?' / '+fmt(f.d2):'')));
      var n=el('div','n',tr(f.n)); n.appendChild(el('span','tag',tr(REL[f.r]))); d.appendChild(n); d.appendChild(el('div',null,tr(f.b)));
      var row=el('div','fbtns');
      if(f.info){ var ib=el('button','btn finfo',(window.YD_FESTUI[lang]||window.YD_FESTUI.en).learn); ib.type='button'; ib.onclick=function(){ festInfo(f,ib); }; row.appendChild(ib); }
      if(f.story&&STS[f.story]){ var b=el('button','btn',u.openstory); b.type='button'; b.onclick=function(){openStory(f.story,f.ch||0,0);}; row.appendChild(b); }
      if(row.childNodes.length) d.appendChild(row);
      fs.appendChild(d); });
    renderPlaces();
    $('valtitle').textContent=u.values; $('valintro').textContent=u.valuesIntro; var vl=$('vals'); vl.textContent='';
    window.YD_VALUES.forEach(function(v){ var li=el('li',null,tr(v.n));
      var lk=v.links||(v.story?[{s:v.story,c:v.ch||0}]:[]), box=el('span','vlinks');
      lk.forEach(function(q){ if(!STS[q.s]||!STS[q.s].chapters[q.c]) return; var b=el('button','btn',STS[q.s].title[lang]+(STS[q.s].chapters.length>1?' \u00b7 '+UI[lang].chapter+' '+(q.c+1):'')); b.type='button'; b.onclick=function(){openStory(q.s,q.c,0);}; box.appendChild(b); });
      if(box.childNodes.length) li.appendChild(box);
      vl.appendChild(li); });
  }
  function refresh(){ if(!$('home').hidden) home(); else if(!$('app').hidden) show(); }

  /* ---------- language and settings ---------- */
  function setLang(k){ var first=!lang; lang=k; put(LK,k); if(first){ view('home'); if(pend){ var q=pend; pend=null; openStory(q.id,q.c,q.p); } } else refresh(); }
  function langButtons(box,after){ box.textContent=''; Object.keys(L).forEach(function(k){ var b=el('button','btn',L[k].name); b.type='button'; b.lang=k;
      b.setAttribute('aria-pressed',k===lang?'true':'false'); b.onclick=function(){setLang(k); if(after) after();}; box.appendChild(b); }); }
  function fillSettings(){ var u=UI[lang], v=U2[lang];
    $('settitle').textContent=u.settings; $('setlang').textContent=u.lang; $('setdone').textContent=u.done; $('setrel').textContent=v.religion; $('setdl').textContent=v.downloads;
    $('dl').textContent=v.download; $('dlrm').textContent=v.remove;
    langButtons($('setlangs'),fillSettings);
    var vt=VT[lang], sel=$('setvoices'), vs=voices(), cur=get('diya-voice-'+lang);
    $('setvoice').textContent=vt[0]; $('setvoicetry').textContent=vt[2]; sel.setAttribute('aria-label',vt[0]); sel.innerHTML='';
    var o0=el('option',null,vt[1]); o0.value=''; sel.appendChild(o0);
    vs.forEach(function(vv){ var o=el('option',null,vv.name+' ('+vv.lang+')'); o.value=vv.name; if(vv.name===cur) o.selected=true; sel.appendChild(o); });
    $('setvoicerow').hidden=!vs.length; $('setvoice').hidden=!vs.length;
    var vh=VH[lang], hb=$('setvoicehelp'), ol=$('setvoicehelpl'); hb.hidden=!ANDROID||!window.speechSynthesis; $('setvoicehelps').textContent=vh[0]; ol.textContent='';
    vh[1].forEach(function(t){ ol.appendChild(el('li',null,t.replace('{l}',L[lang].name))); }); $('setvoicehelpn').textContent=vh[2];
    var none=Object.keys(L).filter(function(k){return canRead(k)===false;}).map(function(k){return L[k].name;});
    $('setlangnote').hidden=!none.length||!window.speechSynthesis; $('setlangnote').textContent=none.length?vt[4].replace('{l}',none.join(', ')):'';
    sel.onchange=function(){ try{ if(sel.value) localStorage.setItem('diya-voice-'+lang,sel.value); else localStorage.removeItem('diya-voice-'+lang); }catch(e){} };
    $('setvoicetry').onclick=function(){ stop(); var pv=pickVoice(); if(canRead(lang)!==false&&(pv||!allVoices().length)) say(vt[3],pv,null); };
    var rb=$('setrels'); rb.textContent=''; [['all',v.all]].concat(Object.keys(REL).map(function(k){return [k,tr(REL[k])];})).forEach(function(o){
      var b=el('button','btn',o[1]); b.type='button'; b.setAttribute('aria-pressed',rel===o[0]?'true':'false'); b.onclick=function(){ rel=o[0]; put(RK,rel); fillSettings(); refresh(); }; rb.appendChild(b); }); }
  function files(){ var V='?v='+window.YD_VERSION, a=['diya.html','assets/diya-stories.js'+V,'assets/diya-data.js'+V,'assets/diya.js'+V,
      'assets/diya-fonts/baloo-2-latin-700.woff2','assets/diya-fonts/baloo-2-devanagari-700.woff2','assets/diya-fonts/baloo-bhai-2-gujarati-700.woff2'];
    Object.keys(STS).forEach(function(k){ var st=STS[k]; if(st.file) a.push(st.file+V); st.chapters.forEach(function(ch){ ch.pages.forEach(function(p){ a.push(st.dir+p.img); }); }); }); return a; }
  $('dl').onclick=function(){ var m=$('dlmsg'); m.textContent='\u2026';
    if(!window.caches||!navigator.serviceWorker){ m.textContent=U2[lang].dlfail; return; }
    navigator.serviceWorker.register('sw.js').then(function(){ return caches.open('yaanstep-diya'); }).then(function(c){ return c.addAll(files()); })
      .then(function(){ m.textContent=U2[lang].downloaded; }).catch(function(){ m.textContent=U2[lang].dlfail; }); };
  $('dlrm').onclick=function(){ if(window.caches) caches.delete('yaanstep-diya').then(function(){ $('dlmsg').textContent=U2[lang].removed; }); };

  /* ---------- buttons ---------- */
  $('tohome').onclick=goHome;
  $('back').onclick=function(){ if(pi>0){pi--;} else if(ci>0){ci--;pi=cards(ci).length-1;} show(); };
  $('next').onclick=function(){ var n=cards(ci).length; if(pi<n-1){pi++;} else if(ci<S.chapters.length-1){ci++;pi=0;}
    else { if(S.complete){ ci=0; pi=0; put(key(),JSON.stringify({c:0,p:0,v:2})); } goHome(); return; } show(); };
  $('openchs').onclick=function(){ stop(); fillChs(); openDlg('chsdlg'); };
  $('chsdone').onclick=function(){ closeDlg('chsdlg'); };
  $('first').onclick=function(){ ci=0; pi=0; closeDlg('chsdlg'); show(); };
  $('opens').onclick=function(){ $('dlmsg').textContent=''; fillSettings(); openDlg('settings'); };
  $('setdone').onclick=function(){ stop(); closeDlg('settings'); };
  $('festclose').onclick=function(){ closeDlg('festdlg'); };
  $('pldclose').onclick=function(){ closeDlg('pldlg'); };
  $('soonclose').onclick=function(){ closeDlg('soondlg'); }; $('soondlg').addEventListener('close',function(){ var f=$('soondlg')._from; if(f&&f.focus) f.focus(); }); $('soondlg').addEventListener('click',function(e){ if(e.target===this) closeDlg('soondlg'); });
  $('pldlg').addEventListener('click',function(e){ if(e.target===this) closeDlg('pldlg'); });
  $('pldlg').addEventListener('close',function(){ var b=this._from; this._from=null; if(b&&document.body.contains(b)) b.focus(); });
  $('plseg-f').onclick=function(){ plView='f'; renderPlaces(); $('plseg-f').focus(); };
  $('plseg-w').onclick=function(){ plView='w'; renderPlaces(); $('plseg-w').focus(); };
  $('festdlg').addEventListener('click',function(e){ if(e.target===this) closeDlg('festdlg'); });
  $('festdlg').addEventListener('close',function(){ var b=this._from; this._from=null; if(b&&document.body.contains(b)) b.focus(); });
  [['tab-stories','stories'],['tab-calendar','calendar'],['tab-values','values'],['tab-places','places']].forEach(function(t){ $(t[0]).onclick=function(){ tab=t[1]; home(); window.scrollTo(0,0); }; });
  $('q').oninput=function(){ query=$('q').value; shelves(); };
  $('read').onclick=function(){ if(reading){ stop(); return; } reading=true; readUI(); speak(quiet()); };
  $('share').onclick=function(){ var url=location.href.split('#')[0].split('?')[0]+surl(), t=S.title[lang], m=$('msg');
    if(navigator.share){ navigator.share({title:t+' \u00b7 Yaanstep Diya',text:t,url:url}).catch(function(){}); return; }
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(url).then(function(){ m.textContent=X[lang].copied; },function(){ m.textContent=url; }); }
    else m.textContent=url; };
  var tx=null, ty=0;
  $('stage').addEventListener('touchstart',function(e){ if(e.touches.length===1){ tx=e.touches[0].clientX; ty=e.touches[0].clientY; } else tx=null; },{passive:true});
  $('stage').addEventListener('touchend',function(e){ if(tx==null) return; var t=e.changedTouches[0], dx=t.clientX-tx, dy=t.clientY-ty; tx=null;
    if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy)*1.5) return; var atEnd=pi===cards(ci).length-1&&ci===S.chapters.length-1;
    if(dx<0){ if(!atEnd) $('next').click(); } else if(!$('back').disabled) $('back').click(); },{passive:true});
  document.addEventListener('keydown',function(e){ if($('app').hidden||document.querySelector('dialog[open]')) return;
    if(e.key==='ArrowRight'){ if(!(pi===cards(ci).length-1&&ci===S.chapters.length-1)) $('next').click(); } else if(e.key==='ArrowLeft'&&!$('back').disabled) $('back').click(); });
  if(window.speechSynthesis){ speechSynthesis.getVoices(); if('onvoiceschanged' in speechSynthesis) speechSynthesis.onvoiceschanged=function(){ if(lang) readUI(); if($('settings').open&&lang) fillSettings(); }; }
  Array.prototype.forEach.call(document.querySelectorAll('.ainote'),function(n){ n.hidden=!CFG.aiNote; });
  /* A shared link looks like diya.html?story=krishna or diya.html?story=krishna&part=3 and opens that story.
     Links shared before 0.167.0 say ch= and count the old, shorter chapters. */
  var qp=null; try{ var sp=new URLSearchParams(location.search), qs=sp.get('story'); if(qs&&STS[qs]){ var qc=parseInt(sp.get('part'),10), qo=parseInt(sp.get('ch'),10), qw=STS[qs].was, qg=0;
    if(!qc&&qo>=1){ if(qw&&qw[qo-1]){ qc=qw[qo-1][0]+1; qg=qw[qo-1][1]?qw[qo-1][1]+1:0; } else qc=qo; }
    qp={id:qs,c:(qc>=1&&qc<=STS[qs].chapters.length)?qc-1:null,p:qg}; } }catch(e){}
  if(inStory()||location.search){ try{ history.replaceState(null,'',location.pathname); }catch(e){ try{ history.replaceState(null,''); }catch(e2){} } }
  if(lang){ view('home'); if(qp) openStory(qp.id,qp.c,qp.p); } else { pend=qp; $('choose').hidden=false; langButtons($('chooselangs')); }
})();
