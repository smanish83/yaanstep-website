/* Tap Count: counts objects in a photo or video, in the browser. Nothing is uploaded.
   Detector: YOLOv8n (Ultralytics) run with TensorFlow.js. See assets/tap-count/README.md for licences. */
(function(){
"use strict";
if(!document.getElementById("tapcount")||!window.tf) return;
document.getElementById("tapcount").hidden=false;
const NAMES=["person","bicycle","car","motorcycle","airplane","bus","train","truck","boat","traffic light","fire hydrant","stop sign","parking meter","bench","bird","cat","dog","horse","sheep","cow","elephant","bear","zebra","giraffe","backpack","umbrella","handbag","tie","suitcase","frisbee","skis","snowboard","sports ball","kite","baseball bat","baseball glove","skateboard","surfboard","tennis racket","bottle","wine glass","cup","fork","knife","spoon","bowl","banana","apple","sandwich","orange","broccoli","carrot","hot dog","pizza","donut","cake","chair","couch","potted plant","bed","dining table","toilet","tv","laptop","mouse","remote","keyboard","cell phone","microwave","oven","toaster","sink","refrigerator","book","clock","vase","scissors","teddy bear","hair drier","toothbrush"];
const PLURAL={person:"people",knife:"knives",bench:"benches",sandwich:"sandwiches",couch:"couches",bus:"buses",skis:"skis",scissors:"scissors",sheep:"sheep","wine glass":"wine glasses",mouse:"mice",toothbrush:"toothbrushes",broccoli:"broccoli","sports ball":"sports balls"};
const label=(c,n)=>n===1?NAMES[c]:(PLURAL[NAMES[c]]||NAMES[c]+"s");
const MIN_CONF=0.15, SIZE=640;
const $=id=>document.getElementById(id);
const view=$("view"), vctx=view.getContext("2d");
const inC=document.createElement("canvas"); inC.width=inC.height=SIZE; const ictx=inC.getContext("2d",{willReadFrequently:true});
const S={model:null,kind:null,src:null,dets:[],frames:[],tracks:[],fi:0,sel:null,tap:null,hit:null,thr:0.3,video:null,url:null,busy:false,stop:false};

/* ---------- detector ---------- */
async function loadModel(){
  try{
    await tf.ready();
    S.model=await tf.loadGraphModel("assets/tap-count/model/model.json");
    const z=tf.zeros([1,SIZE,SIZE,3]); const o=S.model.execute(z); await (Array.isArray(o)?o[0]:o).data(); tf.dispose([z,o]);
    $("status").textContent="Detector ready"; $("status").className="ok";
  }catch(e){
    $("status").textContent="The detector could not load. Reload the page to try again."; $("status").className="err"; console.error(e);
  }
}
const modelReady=loadModel();

async function detectRegion(src,sx,sy,sw,sh){
  const r=Math.min(SIZE/sw,SIZE/sh), nw=Math.round(sw*r), nh=Math.round(sh*r), px=(SIZE-nw)/2, py=(SIZE-nh)/2;
  ictx.fillStyle="#727272"; ictx.fillRect(0,0,SIZE,SIZE); ictx.drawImage(src,sx,sy,sw,sh,px,py,nw,nh);
  const out=tf.tidy(()=>S.model.execute(tf.browser.fromPixels(inC).toFloat().div(255).expandDims(0)));
  const o=Array.isArray(out)?out[0]:out, sh3=o.shape, data=await o.data(); tf.dispose(out);
  const chFirst=sh3[1]<sh3[2], N=chFirst?sh3[2]:sh3[1], K=(chFirst?sh3[1]:sh3[2]);
  const get=chFirst?(c,i)=>data[c*N+i]:(c,i)=>data[i*K+c];
  const res=[];
  for(let i=0;i<N;i++){
    let best=0,cls=-1;
    for(let c=4;c<K;c++){const v=get(c,i); if(v>best){best=v;cls=c-4;}}
    if(best<MIN_CONF) continue;
    const cx=get(0,i),cy=get(1,i),w=get(2,i),h=get(3,i);
    const x1=Math.max(sx,(cx-w/2-px)/r+sx), y1=Math.max(sy,(cy-h/2-py)/r+sy);
    const x2=Math.min(sx+sw,(cx+w/2-px)/r+sx), y2=Math.min(sy+sh,(cy+h/2-py)/r+sy);
    if(x2-x1<2||y2-y1<2) continue;
    res.push({x1,y1,x2,y2,s:best,c:cls});
  }
  return res;
}
const area=b=>(b.x2-b.x1)*(b.y2-b.y1);
function inter(a,b){const w=Math.min(a.x2,b.x2)-Math.max(a.x1,b.x1),h=Math.min(a.y2,b.y2)-Math.max(a.y1,b.y1);return w>0&&h>0?w*h:0;}
function iou(a,b){const i=inter(a,b);return i/(area(a)+area(b)-i);}
function nms(list){
  list.sort((a,b)=>b.s-a.s); const keep=[];
  for(const d of list){let ok=true; for(const k of keep){ if(k.c===d.c&&iou(k,d)>0.5){ok=false;break;} } if(ok) keep.push(d);}
  return keep;
}
async function detectPicture(src,fine,onStep){
  const W=src.width,H=src.height;
  const full=nms(await detectRegion(src,0,0,W,H));
  if(!fine||Math.max(W,H)<900) return full;
  const n=Math.max(W,H)>2200?3:2, ov=0.25, tw=W/(n-(n-1)*ov), th=H/(n-(n-1)*ov);
  let all=full.slice(), done=1; const total=n*n+1; onStep&&onStep(done/total);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const sx=i*tw*(1-ov), sy=j*th*(1-ov), m=Math.max(3,tw*0.008);
    const ds=await detectRegion(src,sx,sy,tw,th);
    for(const d of ds){
      // An object cut by a tile border is seen whole in a neighbouring tile or in the full pass, so drop the cut copy.
      if((d.x1<=sx+m&&sx>1)||(d.y1<=sy+m&&sy>1)||(d.x2>=sx+tw-m&&sx+tw<W-1)||(d.y2>=sy+th-m&&sy+th<H-1)) continue;
      // A tile can mistake part of a large object for a whole one.
      if(full.some(f=>f.c===d.c&&area(f)>6*area(d)&&inter(f,d)>0.9*area(d))) continue;
      all.push(d);
    }
    onStep&&onStep(++done/total); await new Promise(r=>setTimeout(r));
  }
  return nms(all);
}

/* ---------- video tracking: one id per object while it stays in view ---------- */
function makeTracker(){
  const tracks=[]; let live=[];
  return {tracks, step(dets,fi){
    const pairs=[];
    live.forEach((t,ti)=>{const p={x1:t.b.x1+t.vx,y1:t.b.y1+t.vy,x2:t.b.x2+t.vx,y2:t.b.y2+t.vy};
      dets.forEach((d,di)=>{ if(d.c!==t.c) return; let v=iou(p,d);
        if(v<0.2){const dx=(d.x1+d.x2-p.x1-p.x2)/2,dy=(d.y1+d.y2-p.y1-p.y2)/2,lim=0.6*Math.max(p.x2-p.x1,p.y2-p.y1); v=Math.hypot(dx,dy)<lim?0.1:0;}
        if(v>0) pairs.push([v,ti,di]); });});
    pairs.sort((a,b)=>b[0]-a[0]); const ut=new Set(),ud=new Set();
    for(const [,ti,di] of pairs){ if(ut.has(ti)||ud.has(di)) continue; ut.add(ti);ud.add(di);
      const t=live[ti],d=dets[di]; t.vx=((d.x1+d.x2)-(t.b.x1+t.b.x2))/2; t.vy=((d.y1+d.y2)-(t.b.y1+t.b.y2))/2;
      t.b=d; t.hits++; t.miss=0; t.max=Math.max(t.max,d.s); d.t=t.id; }
    dets.forEach((d,di)=>{ if(ud.has(di)||d.s<0.25) return; const t={id:tracks.length,c:d.c,b:d,vx:0,vy:0,hits:1,miss:0,max:d.s,first:fi}; tracks.push(t); live.push(t); d.t=t.id; });
    live.forEach((t,ti)=>{ if(!ut.has(ti)&&t.first!==fi){t.miss++; t.vx*=0.7; t.vy*=0.7;} });
    live=live.filter(t=>t.miss<=6);
  }};
}

/* ---------- loading a file ---------- */
function fitCanvas(w,h,max){const k=Math.min(1,max/Math.max(w,h)); const c=document.createElement("canvas"); c.width=Math.round(w*k); c.height=Math.round(h*k); return c;}
function fail(msg){ $("err").textContent=msg; $("err").hidden=false; }
function busy(text,p,canStop){ $("busy").hidden=!text; if(text) $("busyText").textContent=text; $("prog").hidden=p==null; if(p!=null) $("prog").value=p; $("stop").hidden=!canStop; S.busy=!!text; }
function reset(){
  if(S.url) URL.revokeObjectURL(S.url);
  Object.assign(S,{kind:null,src:null,dets:[],frames:[],tracks:[],fi:0,sel:null,tap:null,hit:null,video:null,url:null,stop:false});
  for(const id of ["stage","result","chips","scrub","controls","err"]) $(id).hidden=true;
  $("drop").hidden=false;
}
async function openFile(f){
  if(!f||S.busy) return; reset(); await modelReady;
  if(!S.model){ fail("The detector did not load, so nothing can be counted. Reload the page and try again."); return; }
  $("drop").hidden=true; $("stage").hidden=false; $("controls").hidden=false;
  try{ if(f.type.startsWith("video/")) await openVideo(f); else await openImage(f); }
  catch(e){ console.error(e); busy(null); $("stage").hidden=true; $("drop").hidden=false;
    fail("This file could not be opened here. Try a JPEG or PNG photo, or an MP4 video."); }
}
async function openImage(f){
  let bmp;
  try{ bmp=await createImageBitmap(f,{imageOrientation:"from-image"}); }
  catch(e){ bmp=await new Promise((res,rej)=>{const im=new Image(); const u=URL.createObjectURL(f); im.onload=()=>{URL.revokeObjectURL(u);res(im)}; im.onerror=rej; im.src=u;}); }
  const c=fitCanvas(bmp.width,bmp.height,2400); c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
  S.kind="image"; S.src=c; view.width=c.width; view.height=c.height; draw();
  await analysePhoto();
}
async function analysePhoto(){
  busy("Looking for objects…",0);
  S.dets=await detectPicture(S.src,$("fine").checked,p=>busy("Looking for objects…",p));
  busy(null); S.sel=null; S.hit=null; render();
}
function seek(v,t){ return new Promise(res=>{ let done=false; const fin=()=>{ if(done) return; done=true; v.removeEventListener("seeked",fin); res(); };
  v.addEventListener("seeked",fin); setTimeout(fin,4000); v.currentTime=t; }); }
async function openVideo(f){
  const v=document.createElement("video"); v.muted=true; v.playsInline=true; v.preload="auto";
  S.url=URL.createObjectURL(f); v.src=S.url;
  await new Promise((res,rej)=>{ v.onloadeddata=res; v.onerror=()=>rej(new Error("video")); setTimeout(()=>rej(new Error("timeout")),20000); });
  const dur=isFinite(v.duration)&&v.duration>0?v.duration:0;
  const c=fitCanvas(v.videoWidth,v.videoHeight,960); const cx=c.getContext("2d");
  S.kind="video"; S.video=v; S.src=c; view.width=c.width; view.height=c.height;
  const step=Math.max(0.25,dur/480), n=Math.max(1,Math.floor(dur/step)); const tr=makeTracker();
  for(let i=0;i<n&&!S.stop;i++){
    const t=Math.min(dur-0.05,i*step+0.02); await seek(v,Math.max(0,t)); cx.drawImage(v,0,0,c.width,c.height);
    const dets=nms(await detectRegion(c,0,0,c.width,c.height)); tr.step(dets,i);
    S.frames.push({t,dets}); S.fi=i; S.dets=dets; draw();
    busy("Following objects through the video… "+Math.round((i+1)/n*100)+"%",(i+1)/n,true);
    await new Promise(r=>setTimeout(r));
  }
  S.tracks=tr.tracks; busy(null);
  $("frame").max=S.frames.length-1; $("frame").value=S.fi; $("scrub").hidden=S.frames.length<2;
  render();
}
async function showFrame(i){
  if(S.busy||!S.frames[i]) return; S.fi=i; const fr=S.frames[i];
  await seek(S.video,fr.t); if(S.fi!==i) return;
  S.src.getContext("2d").drawImage(S.video,0,0,S.src.width,S.src.height); S.dets=fr.dets; S.tap=null; render();
}

/* ---------- counting and drawing ---------- */
const visible=()=>S.dets.filter(d=>d.s>=S.thr);
function countedTracks(){ const need=Math.min(3,S.frames.length); return S.tracks.filter(t=>t.hits>=need&&t.max>=S.thr); }
function totals(){
  const m=new Map();
  if(S.kind==="video") for(const t of countedTracks()) m.set(t.c,(m.get(t.c)||0)+1);
  else for(const d of visible()) m.set(d.c,(m.get(d.c)||0)+1);
  return [...m.entries()].sort((a,b)=>b[1]-a[1]);
}
function trackNumbers(c){ const map=new Map(); countedTracks().filter(t=>t.c===c).forEach((t,i)=>map.set(t.id,i+1)); return map; }
function draw(){
  if(!S.src) return;
  vctx.drawImage(S.src,0,0);
  const k=view.width/(view.clientWidth||view.width), lw=Math.max(1.5,2*k), fs=Math.max(11,13*k);
  const vis=visible(), sel=S.sel;
  vctx.lineJoin="round";
  for(const d of vis){ if(d.c===sel) continue; vctx.lineWidth=lw*0.6; vctx.strokeStyle="rgba(255,255,255,.75)"; vctx.strokeRect(d.x1,d.y1,d.x2-d.x1,d.y2-d.y1); }
  if(sel!=null){
    const mine=vis.filter(d=>d.c===sel).sort((a,b)=>(a.y1-b.y1)||(a.x1-b.x1));
    const nums=S.kind==="video"?trackNumbers(sel):null, showNum=mine.length<=80;
    vctx.font="600 "+fs+"px Figtree, system-ui, sans-serif"; vctx.textBaseline="top";
    mine.forEach((d,i)=>{
      vctx.lineWidth=d===S.hit?lw*2:lw; vctx.strokeStyle="#ffb020"; vctx.strokeRect(d.x1,d.y1,d.x2-d.x1,d.y2-d.y1);
      const n=nums?nums.get(d.t):i+1; if(!showNum||n==null) return;
      const txt=String(n), w=vctx.measureText(txt).width+fs*0.6;
      vctx.fillStyle="#ffb020"; vctx.fillRect(d.x1,d.y1,w,fs*1.35); vctx.fillStyle="#1b1300"; vctx.fillText(txt,d.x1+fs*0.3,d.y1+fs*0.2);
    });
  }
  if(S.tap){ vctx.lineWidth=lw; vctx.strokeStyle="#fff"; vctx.beginPath(); vctx.arc(S.tap.x,S.tap.y,9*k,0,6.3); vctx.stroke();
    vctx.strokeStyle="#111"; vctx.beginPath(); vctx.arc(S.tap.x,S.tap.y,11*k,0,6.3); vctx.stroke(); }
}
function render(){
  if(!S.src) return;
  const tot=totals(), isV=S.kind==="video", where=isV?"video":"photo";
  $("result").hidden=false;
  if(S.sel!=null&&!tot.some(([c])=>c===S.sel)&&!visible().some(d=>d.c===S.sel)) S.sel=null;
  if(S.sel!=null){
    const here=visible().filter(d=>d.c===S.sel).length, n=isV?(tot.find(([c])=>c===S.sel)||[0,0])[1]:here;
    $("num").textContent=n; $("what").textContent=label(S.sel,n);
    $("sub").textContent=isV?"different "+label(S.sel,2)+" across the video · "+here+" in this frame":"in this photo, each counted once";
  }else{
    const all=tot.reduce((a,[,n])=>a+n,0);
    $("num").textContent=all; $("what").textContent=all===1?"object found":"objects found";
    $("sub").textContent=S.tap?"Nothing the detector knows at that spot.":all?"Tap one in the "+where+" to count its kind.":"Nothing recognised. Try Catch more, or a clearer "+where+".";
  }
  const chips=$("chips"); chips.textContent=""; chips.hidden=!tot.length;
  for(const [c,n] of tot){ const b=document.createElement("button"); b.type="button"; b.className="chip"; b.setAttribute("aria-pressed",String(c===S.sel));
    const nm=document.createElement("span"); nm.textContent=label(c,n); const ct=document.createElement("b"); ct.textContent=n; b.append(nm,ct);
    b.onclick=()=>{ S.sel=c===S.sel?null:c; S.hit=null; S.tap=null; render(); }; chips.append(b); }
  if(isV&&S.frames.length){ const fr=S.frames[S.fi]; $("frameLabel").textContent="Frame at "+fr.t.toFixed(1)+" s. Drag to move through the video."; }
  draw();
}
view.addEventListener("click",e=>{
  if(S.busy||!S.src) return;
  const r=view.getBoundingClientRect(), x=(e.clientX-r.left)*view.width/r.width, y=(e.clientY-r.top)*view.height/r.height;
  S.tap={x,y};
  const hits=visible().filter(d=>x>=d.x1&&x<=d.x2&&y>=d.y1&&y<=d.y2).sort((a,b)=>area(a)-area(b));
  S.hit=hits[0]||null; S.sel=S.hit?S.hit.c:null; render();
});

/* ---------- controls ---------- */
$("pick").onclick=()=>$("file").click();
$("again").onclick=()=>{ if(!S.busy){ reset(); $("file").value=""; $("file").click(); } };
$("file").onchange=e=>openFile(e.target.files[0]);
$("stop").onclick=()=>{S.stop=true;};
$("sens").onchange=e=>{ S.thr=parseFloat(e.target.value); if(!S.busy) render(); };
$("fine").onchange=()=>{ if(S.kind==="image"&&!S.busy) analysePhoto(); };
$("frame").oninput=e=>showFrame(+e.target.value);
const drop=$("drop");
for(const ev of ["dragenter","dragover"]) document.addEventListener(ev,e=>{e.preventDefault(); drop.classList.add("over");});
for(const ev of ["dragleave","drop"]) document.addEventListener(ev,e=>{e.preventDefault(); drop.classList.remove("over");});
document.addEventListener("drop",e=>{ const f=e.dataTransfer&&e.dataTransfer.files[0]; if(f) openFile(f); });
window.addEventListener("resize",draw);
})();
