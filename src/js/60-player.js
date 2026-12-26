/* ===== প্লেয়ার ও ভিডিও পেজ ===== */
var inW=false,skipPop=false,docT=document.title;
var pv,vfb,vrate=Math.max(.5,Math.min(2,+lsg("cinetorium_rate","1")||1)),PX=null;
var PI=(function(){function S(d){return'<svg class="pi" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'}return{play:S('<path d="M8 5.2v13.6a1 1 0 001.5.86l11-6.8a1 1 0 000-1.72l-11-6.8A1 1 0 008 5.2z"/>'),pause:S('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>'),vol:S('<path d="M4 9.5v5h3.6l4.4 3.7V5.8L7.6 9.5H4z"/><path d="M15.2 8.6a4.6 4.6 0 010 6.8M17.6 6.2a8 8 0 010 11.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),mute:S('<path d="M4 9.5v5h3.6l4.4 3.7V5.8L7.6 9.5H4z"/><path d="M16 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),fs:S('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),nx:S('<path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>'),gear:S('<path d="M19.4 13a7.7 7.7 0 000-2l2.1-1.6a.5.5 0 00.1-.6l-2-3.5a.5.5 0 00-.6-.2l-2.5 1a7.3 7.3 0 00-1.7-1l-.4-2.6a.5.5 0 00-.5-.4h-4a.5.5 0 00-.5.4l-.4 2.6a7.3 7.3 0 00-1.7 1l-2.5-1a.5.5 0 00-.6.2l-2 3.5a.5.5 0 00.1.6L4.6 11a7.7 7.7 0 000 2l-2.1 1.6a.5.5 0 00-.1.6l2 3.5c.1.2.4.3.6.2l2.5-1c.5.4 1.1.7 1.7 1l.4 2.6c0 .2.3.4.5.4h4c.2 0 .5-.2.5-.4l.4-2.6c.6-.3 1.2-.6 1.7-1l2.5 1c.2.1.5 0 .6-.2l2-3.500a.5.5 0 00-.1-.6L19.4 13zM12 15.500a3.5 3.5 0 110-7 3.5 3.5 0 010 7z"/>'),mini:S('<path d="M19 5H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V7a2 2 0 00-2-2zm0 12H5V7h14v10zM12 11h6v4h-6z" fill="currentColor"/>'),pip:S('<path d="M19 11h-8v6h8v-6zm4 8V4.98C23 3.88 22.1 3 21 3H3c-1.1 0-2 .88-2 1.98V19c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2zm-2 .02H3V4.97h18v14.05z"/>'),pop:S('<path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>'),th:S('<path d="M19 7H5c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm0 8H5V9h14v6z"/>')}})();
PI.smfit='<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8" y="9" width="8" height="6" rx="1"/></svg>';
PI.smfull='<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 10L6.8 6.8M6.8 6.8V9.6M6.8 6.8H9.6M14 14l3.2 3.2M17.2 17.2V14.4M17.2 17.2H14.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
PI.smzoom='<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5.5 5.5M10.5 8v5M8 10.5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
/* ===== স্ক্রিন মোড: Fit Screen / Full Screen / Pinch Zoom Screen ===== */
var SMODE="fit";
function smName(k){return k==="full"?L2("Full Screen","ফুল স্ক্রিন"):k==="zoom"?L2("Pinch Zoom Screen","পিঞ্চ জুম স্ক্রিন"):L2("Fit Screen","ফিট স্ক্রিন")}
function smDesc(k){return k==="full"?L2("No black bars","কালো বার ছাড়া"):k==="zoom"?L2("Pinch & drag","পিঞ্চ ও টানুন"):L2("Whole video","পুরো ভিডিও")}
function dUrl(i){return"https://drive.usercontent.google.com/download?id="+encodeURIComponent(i)+"&export=download&confirm=t"}
/* ===== ন্যাটিভ অ্যাপের মতো: কম্পন, বাঁ-প্রান্ত থেকে সোয়াইপে পেছনে, ফুলস্ক্রিনে আড়াআড়ি লক ===== */
(function(){
  var co=window.matchMedia&&matchMedia("(pointer:coarse)").matches,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(co&&navigator.vibrate&&!rm)document.addEventListener("click",function(e){if(!S.hap)return;var t=e.target.closest&&e.target.closest("button,.card,.nav,.rowv,[data-act]");if(t)try{navigator.vibrate(6)}catch(x){}},{passive:true});
  var x0=0,y0=0,on=false;
  document.addEventListener("touchstart",function(e){var t=e.touches[0];on=e.touches.length===1&&t.clientX<22&&!(e.target.closest&&e.target.closest("#pl,input,textarea"));x0=t.clientX;y0=t.clientY},{passive:true});
  document.addEventListener("touchend",function(e){if(!on)return;on=false;var t=e.changedTouches[0];
    if(t.clientX-x0>80&&Math.abs(t.clientY-y0)<60){
      if(inW||$("dlg").classList.contains("open")||document.body.classList.contains("open"))history.back();
      else if(V.tab!=="home")go("home")}},{passive:true});
  document.addEventListener("fullscreenchange",function(){try{var o=screen.orientation;if(!o)return;
    if(document.fullscreenElement){if(pv&&pv.videoWidth>=pv.videoHeight&&o.lock)o.lock("landscape").catch(function(){})}
    else if(o.unlock)o.unlock()}catch(e){}});
})();
function badge(){try{if(!navigator.setAppBadge)return;var n=newCount();if(n>0)navigator.setAppBadge(n);else navigator.clearAppBadge()}catch(e){}}
/* ===== অ্যাপ/সাইট খোলা থাকলে স্ক্রিন সবসময় চালু থাকে (Screen Wake Lock; বন্ধ করার সেটিং নেই) ===== */
(function(){var wl=null,busy=false;
  function lock(){if(wl||busy||!navigator.wakeLock||document.visibilityState!=="visible")return;busy=true;
    try{navigator.wakeLock.request("screen").then(function(r){busy=false;wl=r;r.addEventListener("release",function(){wl=null})}).catch(function(){busy=false})}catch(e){busy=false}}
  lock();document.addEventListener("visibilitychange",lock);window.addEventListener("pageshow",lock);window.addEventListener("focus",lock);
  ["pointerdown","touchend","keydown","click"].forEach(function(n){document.addEventListener(n,lock,{passive:true})});
})();
/* ===== কার্ডে হোভার প্রিভিউ (ডেস্কটপ, মিউট, ডেটা সেভারে বন্ধ) ===== */
(function(){var hv=null,ht=0;
  function stop(){clearTimeout(ht);if(hv){try{hv.pause()}catch(e){}hv.remove();hv=null}}
  document.addEventListener("mouseover",function(e){
    if(!window.matchMedia||!matchMedia("(hover:hover) and (pointer:fine)").matches||DS()||!navigator.onLine)return;
    var th=e.target.closest&&e.target.closest(".card .th");
    if(!th||(hv&&hv.parentNode===th))return;
    stop();var c=th.closest(".card");if(!c||!c.dataset.id)return;
    ht=setTimeout(function(){var v=document.createElement("video");
      v.className="hv";v.muted=true;v.loop=true;v.playsInline=true;v.preload="metadata";v.setAttribute("aria-hidden","true");
      v.onloadedmetadata=function(){if(v.duration>40)try{v.currentTime=Math.min(v.duration*.15,60)}catch(x){}var p=v.play();if(p&&p.catch)p.catch(stop)};
      v.onplaying=function(){v.classList.add("on")};v.onerror=stop;
      v.src=dUrl(c.dataset.id);th.appendChild(v);hv=v},700)});
  document.addEventListener("mouseout",function(e){var th=e.target.closest&&e.target.closest(".card .th");if(th&&!th.contains(e.relatedTarget))stop()});
  document.addEventListener("click",stop,true);window.addEventListener("scroll",stop,{passive:true});
})();
function lsg(k,d){try{var x=localStorage.getItem(k);return x==null?d:x}catch(e){return d}}
function lss(k,x){try{localStorage.setItem(k,x)}catch(e){}}
var _PC=null;function posAll(){if(!_PC){try{_PC=JSON.parse(lsg("cinetorium_pos","{}"))||{}}catch(e){_PC={}}}return _PC}
function posGet(i){return posAll()[i]||0}
function posSet(i,t){try{var o=posAll(),m=pmAll(),du=(pv&&pv.dataset&&pv.dataset.id===i&&pv.duration>0&&isFinite(pv.duration))?pv.duration:((m[i]&&m[i].d)||0);if(du&&t>=du*.92)markDone(i);if(t>3){o[i]=Math.floor(t);m[i]={d:Math.floor(du),s:Date.now()}}else{delete o[i];delete m[i]}var k=Object.keys(o);if(k.length>300){delete o[k[0]];delete m[k[0]]}lss("cinetorium_pos",JSON.stringify(o));lss("cinetorium_pmeta",JSON.stringify(m))}catch(e){}}
(function(){var dr=null;
  document.addEventListener("dragstart",function(e){var r=e.target.closest&&e.target.closest(".rowv[data-pl]");if(!r)return;dr=r;r.classList.add("dragging");try{e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",r.dataset.id)}catch(x){}});
  document.addEventListener("dragover",function(e){var r=e.target.closest&&e.target.closest(".rowv[data-pl]");if(!dr||!r||r===dr||r.dataset.pl!==dr.dataset.pl)return;e.preventDefault();document.querySelectorAll(".rowv.dover").forEach(function(x){x.classList.remove("dover")});r.classList.add("dover")});
  document.addEventListener("dragend",function(){document.querySelectorAll(".rowv.dover,.rowv.dragging").forEach(function(x){x.classList.remove("dover","dragging")});dr=null});
  document.addEventListener("drop",function(e){var r=e.target.closest&&e.target.closest(".rowv[data-pl]");if(!dr||!r||r===dr||r.dataset.pl!==dr.dataset.pl)return;e.preventDefault();var p=getPl(r.dataset.pl);if(!p)return;var i=p.items.indexOf(dr.dataset.id),j=p.items.indexOf(r.dataset.id);if(i<0||j<0)return;p.items.splice(j,0,p.items.splice(i,1)[0]);dr=null;save();render()})})();
/* নিচে টানলে রিফ্রেশ (ফোন/অ্যাপ) */
(function(){var ind=null,y0=0,dy=0,on=false;
  function mk(){if(ind)return ind;ind=document.createElement("div");ind.id="ptr";ind.setAttribute("aria-hidden","true");ind.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M17.65 6.35A7.96 7.96 0 0012 4a8 8 0 108 8h-2a6 6 0 11-1.76-4.24L13 11h7V4l-2.35 2.35z"/></svg>';document.body.appendChild(ind);return ind}
  function ok(t){return window.scrollY<=0&&!document.body.classList.contains("open")&&!$("dlg").classList.contains("open")&&!(t.closest&&t.closest("#pl,.rail,input,textarea,select"))&&($("watch").hidden||$("watch").classList.contains("mini"))}
  document.addEventListener("touchstart",function(e){on=e.touches.length===1&&ok(e.target);y0=e.touches[0].clientY;dy=0},{passive:true});
  document.addEventListener("touchmove",function(e){if(!on)return;dy=e.touches[0].clientY-y0;if(dy<=0||window.scrollY>0){if(ind)ind.style.opacity=0;return}var el=mk(),h=Math.min(dy*.5,70);el.style.opacity=Math.min(1,h/50);el.style.transform="translate(-50%,"+h+"px) rotate("+h*5+"deg)"},{passive:true});
  document.addEventListener("touchend",function(){if(!on)return;on=false;var go=dy>130&&window.scrollY<=0;if(ind){ind.style.opacity=0;ind.style.transform="translate(-50%,0)"}if(go){toast(tx("ptrGo"));if(API_URL){loadList(0);gLoad()}else if(!cur)render();setTimeout(function(){toast(tx("ptrDone"))},1800)}dy=0},{passive:true})})();
function niAdd(id){if(!id)return;if(S.ni.indexOf(id)<0)S.ni.push(id);save();toast(tx("niDone"));if(cur&&cur.id===id){var n=peekNext();if(n&&n!==id)watch(n);else{closeWatch();go("home")}}else render()}
function goalHtml(){var d=Math.floor(((S.wt||{})[dkey(Date.now())]||0)/60),g=S.goal||0;
  return'<div class="panel"><h3>'+tx("goalT")+'</h3>'+(g?'<div class="hbar"><span>'+tx("goalToday",d,g)+'</span><div class="tr"><i style="width:'+Math.min(100,Math.round(100*d/g))+'%"></i></div><b>'+(d>=g?"✓":Math.round(100*d/g)+"%")+'</b></div>':'<p class="m" style="margin:0">'+tx("goalSet",d)+'</p>')+'</div>'}
function bmHtml(id){var l=(S.bm&&S.bm[id])||[];if(!l.length)return"";return'<div class="dh" style="margin-top:10px"><span>'+tx("bmT")+'</span></div><div class="chp">'+l.map(function(x,i){return'<span class="chip bmc"><button type="button" data-seek="'+x.t+'" class="bmg">&#128278; <b>'+fmtT(x.t)+'</b>'+(x.n?' <span class="bmn">'+esc(x.n)+'</span>':'')+'</button><button type="button" data-bmedit="'+i+'" aria-label="'+esc(tx("bmNote"))+'" class="bmx">&#9998;</button><button type="button" data-bmdel="'+i+'" aria-label="'+esc(tx("bmDel"))+'" class="bmx">&times;</button></span>'}).join("")+'</div>'}
function bmPaint(){var b=$("bmBox");if(b&&cur)b.innerHTML=bmHtml(cur.id);if(PX&&PX.mk)PX.mk()}
document.addEventListener("click",function(e){var ed=e.target.closest&&e.target.closest("[data-bmedit]");if(ed&&cur){e.stopPropagation();var l0=S.bm[cur.id]||[],it=l0[+ed.dataset.bmedit];if(!it)return;dlg('<h3>'+tx("bmNote")+' · '+fmtT(it.t)+'</h3><input type="text" class="pwi" id="bmn" maxlength="60" style="width:100%" value="'+esc(it.n||"")+'" placeholder="'+esc(tx("bmNotePh"))+'"><div class="fld" style="justify-content:flex-end;margin-top:14px;gap:8px"><button class="pill" data-act="dclose">'+tx("cancel")+'</button><button class="pill sub" id="bmOk">'+tx("save")+'</button></div>');var inp=$("bmn");function ok(){it.n=inp.value.trim().slice(0,60);if(!it.n)delete it.n;save();closeDlg();bmPaint()}$("bmOk").onclick=ok;inp.onkeydown=function(k){if(k.key==="Enter"){k.preventDefault();ok()}};inp.focus();return}
  var d=e.target.closest&&e.target.closest("[data-bmdel]");if(!d||!cur)return;e.stopPropagation();var l=S.bm[cur.id]||[];l.splice(+d.dataset.bmdel,1);if(!l.length)delete S.bm[cur.id];save();bmPaint()},true);
function serOf(v){var m=String((v&&v.sr)||"").match(/^(.+?)#(\d+)\s*$/);return m?{n:m[1].trim(),e:+m[2]}:null}
function seriesList(v){var o=serOf(v);if(!o)return[];return all().filter(function(x){var y=serOf(x);return y&&y.n===o.n}).sort(function(a,b){return serOf(a).e-serOf(b).e})}
function serHtml(v){var l=seriesList(v);if(l.length<2)return"";var pr=listProg(l);return'<div class="dh" style="margin-top:10px"><span>'+tx("series")+': '+esc(serOf(v).n)+' · '+tx("serProg",pr.done,pr.n)+' · '+pr.pct+'%</span></div><div class="pgp"><div class="hbar"><div class="tr"><i style="width:'+pr.pct+'%"></i></div></div></div><div class="chp"><button class="chip" data-tab="ser:'+esc(serOf(v).n)+'">'+tx("serPage")+'</button>'+l.map(function(x){return'<button class="chip'+(x.id===v.id?' on':'')+'" data-id="'+esc(x.id)+'">'+tx("ep")+' '+serOf(x).e+'</button>'}).join("")+'<button class="chip" data-act="skipcyc" data-sn="'+esc(serOf(v).n)+'">&#9197; '+skLabel(serOf(v).n)+'</button></div>'}
function skLabel(n){var k=(S.sk&&S.sk[n])||0;return tx("skT")+": "+(k?k+tx("skSec"):tx("goalOff"))}
function chaps(v){var o=[];String((v&&v.ch)||"").split(/;|\n/).forEach(function(l){var m=l.match(/^\s*(?:(\d+):)?(\d{1,2}):(\d{2})\s+(.+)$/);if(m)o.push({t:(+m[1]||0)*3600+ +m[2]*60+ +m[3],l:m[4].trim()})});return o.sort(function(a,b){return a.t-b.t})}
function fmtT(t){t=Math.max(0,Math.floor(t||0));var h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return(h?h+":"+(m<10?"0":""):"")+m+":"+(s<10?"0":"")+s}
function showQ(i){var b=$("pbar");if(b)b.hidden=true}
function vfallback(){var pl=$("pl"),f=$("pf"),i=pv.dataset.id;showQ(i);clearTimeout(vfb);pv.onerror=null;pv.pause();pv.removeAttribute("src");pv.load();pl.classList.remove("nv");pl.classList.add("drv");f.setAttribute("src","https://drive.google.com/file/d/"+encodeURIComponent(i)+"/preview")}
function loadDirect(src,id,t){
  var pl=$("pl");clearTimeout(vfb);$("pf").removeAttribute("src");pl.classList.remove("drv");pl.classList.add("nv");if(pv.dataset.id!==id&&PX&&PX.abReset)PX.abReset();pv.dataset.id=id;var pq=$("pbar");if(pq)pq.hidden=true;
  var pos=t==null?posGet(id):t;
  pv.onloadedmetadata=function(){clearTimeout(vfb);if(pos>3&&pos<pv.duration-5)pv.currentTime=pos;else{var so=serOf(find(id)),sk=so&&S.sk&&S.sk[so.n];if(sk&&sk<pv.duration-10)pv.currentTime=sk}pv.playbackRate=vrate;var p=pv.play();if(p&&p.catch)p.catch(function(){})};
  pv.onerror=vfallback;vfb=setTimeout(function(){if(pv.readyState<1)vfallback()},9000);
  var tv=find(id)||{};pv.poster=LT[id]||TB+encodeURIComponent(tv.th||id)+"&sz=w"+(DS()?360:1280);offSet(src,id);
}
function startPlay(id){ensurePlayer();var v=find(id)||{},qs=v.q||{},sel="";PX.q=sel;var st0=pendT;pendT=null;loadDirect(sel?qs[sel]:id,id,st0);qlabel()}
function qlabel(){var b=$("vqb");if(b)b.textContent=PX.q?PX.q+"p":"HD"}
function L2(en,bn){return LANG==="bn"?bn:en}
function sw(on){return'<b class="sw'+(on?' on':'')+'"></b>'}
function vmenu(kind){
  var m=$("vm"),h="";if(m.dataset.k===kind&&m.classList.contains("on")){m.classList.remove("on");return}
  m.dataset.k=kind;
  if(kind==="s"){
    var qv=PX.q?PX.q+"p":L2("Original","অরিজিনাল"),aa=$("vaa"),hasCc=aa&&aa.style.display!=="none",ab=$("vab");
    h='<button data-do="auto"><span>'+L2("Autoplay","অটোপ্লে")+'</span>'+sw(PX.auto)+'</button>'
     +'<button data-go="r"><span>'+L2("Playback speed","স্পিড")+'</span><em>'+(vrate===1?L2("Normal","নরমাল"):vrate+"x")+'</em><u>\u203A</u></button>'
     +'<button data-go="q"><span>'+L2("Quality","কোয়ালিটি")+'</span><em>'+qv+'</em><u>\u203A</u></button>'
     +'<button data-do="loop"><span>'+L2("Loop","লুপ")+'</span>'+sw(pv.loop)+'</button>'
     +'<button data-do="ab"><span>'+L2("A\u2013B repeat","A\u2013B রিপিট")+'</span><em>'+(ab?ab.textContent:"")+'</em></button>'
     +'<button data-do="bm"><span>'+L2("Save this moment","এই মুহূর্ত সেভ")+'</span></button>'
     +(hasCc?'<button data-do="aa"><span>'+L2("Subtitle size","সাবটাইটেল সাইজ")+'</span></button>':'')
     +($("vec")?'<button data-do="eye"><span>'+L2("Eye comfort","আই কমফোর্ট")+'</span></button>':'')
     +(pipOk()?'<button data-do="apip"><span>'+L2("Auto pop-up when leaving app","অ্যাপ ছাড়লে অটো পপ-আপ")+'</span>'+sw(autoPipOn())+'</button>':'');
  }else{
    h=kind==="t"?"":'<button data-go="s" class="vb"><u>\u2039</u><span>'+L2("Settings","সেটিংস")+'</span></button>';
    if(kind==="t"){h+=slOpts()}else if(kind==="r")[0.5,0.75,1,1.25,1.5,2].forEach(function(r){h+='<button data-r="'+r+'"'+(r===vrate?' class="on"':'')+'>'+(r===1?"Normal":r+"x")+'</button>'});
    else{var qs=(cur&&cur.q)||{},ks=Object.keys(qs);h+='<button data-qq=""'+(!PX.q?' class="on"':'')+'>Original</button>';ks.forEach(function(k){h+='<button data-qq="'+k+'"'+(PX.q===k?' class="on"':'')+'>'+k+'p</button>'});if(!ks.length)h+='<small>'+(LANG==="bn"?"360|720|1080 লিংক যোগ করলে এখানে কোয়ালিটি বদলানো যাবে":"Add 360/720/1080 links to this video to switch quality")+'</small>'}
  }
  m.innerHTML=h;m.classList.add("on")}
function setQ(k){if(!cur||!pv)return;var qs=cur.q||{};if(k&&!qs[k])return;var t=pv.currentTime;PX.q=k;loadDirect(k?qs[k]:cur.id,cur.id,t);qlabel()}
/* ===== পপ-আপ (Picture-in-Picture): অন্য অ্যাপ/ট্যাবে গেলেও ভিডিও ছোট ভাসমান উইন্ডোতে চলে ===== */
function pipOk(){var v=pv||$("pv");return!!(v&&(document.pictureInPictureEnabled&&v.requestPictureInPicture&&!v.disablePictureInPicture||v.webkitSupportsPresentationMode&&v.webkitSupportsPresentationMode("picture-in-picture")))}
function autoPipOn(){return lsg("cinetorium_autopip","1")!=="0"}
function inPipNow(){return!!pv&&(document.pictureInPictureElement===pv||pv.webkitPresentationMode==="picture-in-picture")}
function miniFallback(){toast(L2("Opened in mini player","মিনি প্লেয়ারে খোলা হলো"));miniOn()}
function popOut(){
  if(!cur&&!YT.cur)return;
  var nat=pv&&$("pl").classList.contains("nv")&&pv.getAttribute("src");
  if(!nat||!pipOk()){miniFallback();return}
  try{
    if(inPipNow()){if(document.pictureInPictureElement)document.exitPictureInPicture();else pv.webkitSetPresentationMode("inline");return}
    if(document.pictureInPictureEnabled&&pv.requestPictureInPicture){Promise.resolve(pv.requestPictureInPicture()).catch(function(){miniFallback()})}
    else pv.webkitSetPresentationMode("picture-in-picture");
  }catch(e){miniFallback()}
}
function pipPaint(){var on=inPipNow(),pl=$("pl"),b=$("vpip");if(pl){pl.classList.toggle("inpip",on);pl.dataset.pipmsg=L2("Playing in pop-up player","পপ-আপ প্লেয়ারে চলছে")}if(b)b.classList.toggle("on",on)}
function vdo(a){
  if(a==="auto")$("vau").click();else if(a==="loop")$("vlp").click();else if(a==="fit")$("vfit").click();
  else if(a==="ab")PX.abCycle();else if(a==="bm")PX.bmAdd();else if(a==="aa"){var x=$("vaa");if(x)x.click()}
  else if(a==="eye"){var e=$("vec");if(e)e.click()}
  else if(a==="pip")popOut();
  else if(a==="apip"){var n=!autoPipOn();lss("cinetorium_autopip",n?"1":"0");try{pv.autoPictureInPicture=n}catch(x){}toast(n?L2("Auto pop-up on","অটো পপ-আপ চালু"):L2("Auto pop-up off","অটো পপ-আপ বন্ধ"))}
}
function ensurePlayer(){
  if(PX)return;pv=$("pv");var pl=$("pl");PX={q:"",auto:lsg("cinetorium_auto","1")==="1",last:0,idle:0};
  var d=document.createElement("div");d.className="vc";d.id="vc";
  d.innerHTML='<input type="range" id="vseek" min="0" max="1000" value="0" aria-label="Seek"><div class="row"><div class="vl"><button id="vpp" aria-label="Play">'+PI.play+'</button><button id="vnx" data-act="next" title="Next" aria-label="Next">'+PI.nx+'</button><div class="vvw"><button id="vmu" aria-label="Mute">'+PI.vol+'</button><input type="range" id="vvol" min="0" max="1" step="0.05" value="1" aria-label="Volume"></div><span id="vtm">0:00 / 0:00</span></div><div class="vr"><button id="vcc" title="Subtitles" style="display:none">CC</button><button id="vset" title="Settings" aria-label="Settings">'+PI.gear+'</button><button id="vmini" data-act="mini" title="Miniplayer" aria-label="Miniplayer">'+PI.pip+'</button><button id="vth" data-act="theater" title="Theater mode" aria-label="Theater mode">'+PI.th+'</button><button id="vsm" title="Screen mode (Z)" aria-label="Screen mode">'+PI.smfit+'</button><button id="vpip" title="Pop-up player (P)" aria-label="Pop-up player">'+PI.pop+'</button><button id="vfs" title="Fullscreen (F)" aria-label="Fullscreen">'+PI.fs+'</button></div><div class="vhid" hidden><button id="vaa" style="display:none">Aa</button><button id="vau"></button><button id="vsp">1x</button><button id="vqb">HD</button><button id="vab">A\u2013B</button><button id="vbm"></button><button id="vlp"></button><button id="vfit"></button><button id="vmore"></button></div></div>';
  var m=document.createElement("div");m.className="vm";m.id="vm";var bp=document.createElement("div");bp.className="bigp";bp.innerHTML=PI.play;var sp=document.createElement("div");sp.className="vspin";pl.appendChild(bp);pl.appendChild(sp);pl.appendChild(d);pl.appendChild(m);["waiting","seeking"].forEach(function(n){pv.addEventListener(n,function(){pl.classList.add("wait")})});["playing","canplay","seeked","pause","emptied"].forEach(function(n){pv.addEventListener(n,function(){pl.classList.remove("wait")})});d.addEventListener("click",function(x){var b=x.target.closest&&x.target.closest("#vmore");if(b){this.classList.toggle("more");b.classList.toggle("on")}});
  function pp(){if(pv.paused)pv.play();else pv.pause()}
  function au(){$("vau").textContent=PX.auto?"Auto \u2713":"Auto \u2715";}au();$("vset").onclick=function(e){e.stopPropagation();vmenu("s")};
  function sr(r){vrate=Math.max(.5,Math.min(2,r));pv.playbackRate=vrate;$("vsp").textContent=vrate+"x";lss("cinetorium_rate",String(vrate))}$("vsp").textContent=vrate+"x";
  var lastTouch=0,tapTm=0,tapSide=-9,tapSt=0,accSum=0,accBase=0,accSide=0,accT=0,accEl=null,accTm=0;
  function skFx(f,s){var el=document.createElement("div");el.className="skfx "+(f<0?"l":"r");el.textContent=(f<0?"\u23EA ":"")+s+"s"+(f>0?" \u23E9":"");pl.appendChild(el);setTimeout(function(){el.remove()},650)}PX.skFx=skFx;
  /* v147: বারবার ট্যাপে সিক জমে (১০, ২০, ৩০ সেকেন্ড…), YouTube-এর মতো */
  function accEnd(){var e=accEl;accEl=null;accSide=0;accSum=0;if(e){e.classList.add("out");setTimeout(function(){e.remove()},260)}}
  function seekAcc(side){var n=Date.now();if(!accSide||accSide!==side||n-accT>800){accSum=0;accBase=pv.currentTime;accSide=side}
    accSum+=10;accT=n;var du=pv.duration||1e9;pv.currentTime=Math.max(0,Math.min(du-.1,accBase+side*accSum));
    if(!accEl||!accEl.parentNode||accEl.dataset.s!==String(side)){if(accEl)accEl.remove();accEl=document.createElement("div");accEl.className="skfx acc "+(side<0?"l":"r");accEl.dataset.s=String(side);pl.appendChild(accEl)}
    accEl.textContent=(side<0?"\u23EA ":"")+accSum+"s"+(side>0?" \u23E9":"");clearTimeout(accTm);accTm=setTimeout(accEnd,800)}
  function onTap(e){if(PX.locked||Date.now()-(PX.holdEnd||0)<600)return;if($("watch").classList.contains("mini")){pp();return}
    var n=Date.now(),touch=n-lastTouch<700,r=pv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,side=x<.33?-1:x>.67?1:0;
    if(!touch){pp();return}
    if(side&&accSide===side&&n-accT<800){clearTimeout(tapSt);tapSt=0;tapTm=n;tapSide=side;seekAcc(side);return}
    if(n-tapTm<300&&tapSide===side){clearTimeout(tapSt);tapSt=0;tapTm=0;if(side)seekAcc(side);else $("vfs").click();return}
    tapTm=n;tapSide=side;clearTimeout(tapSt);tapSt=setTimeout(function(){tapSt=0;pp()},260)}
  PX.tap=onTap;PX.touched=function(){lastTouch=Date.now()};
  pv.addEventListener("touchstart",PX.touched,{passive:true});pv.addEventListener("click",onTap);
  pv.addEventListener("dblclick",function(e){if(Date.now()-lastTouch<700||PX.locked)return;var r=pv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;if(x<.33)seekAcc(-1);else if(x>.67)seekAcc(1);else $("vfs").click()});
  (function(){var g=document.createElement("div");g.id="spd2";pl.appendChild(g);
    var bi=document.createElement("div");bi.id="gind";bi.innerHTML='<span class="gi"></span><div class="gb"><i></i></div><b></b>';pl.appendChild(bi);
    var th,held=false,sy=0,sx=0,sv=0,sb=1,mode=0,pd=0,z0=1,Z=1,TX=0,TY=0,tx0=0,ty0=0,ux=0,uy=0,cx=0,cy=0,hide,tipT,zAuto=false,prevSM="fit",md=false,mx0=0,my0=0,dragged=0,BR=parseFloat(lsg("cinetorium_bri","1"));
    if(!isFinite(BR)||BR<.2||BR>1.8)BR=1;
    var zr=document.createElement("button");zr.id="vzr";zr.type="button";zr.setAttribute("aria-label","Reset zoom");pl.appendChild(zr);
    function cl(v,a,b){return Math.max(a,Math.min(b,v))}
    function applyB(){pv.style.filter=BR===1?"":"brightness("+BR+")"}
    function isCover(){return pv.style.objectFit==="cover"}
    /* জুম করা ভিডিও যেন ফ্রেমের বাইরে হারিয়ে না যায় — পান সীমা */
    function clampT(){var W=pv.clientWidth,H=pv.clientHeight,vw=pv.videoWidth,vh=pv.videoHeight,cw=W,ch=H;
      if(vw&&vh&&W&&H){var s=isCover()?Math.max(W/vw,H/vh):Math.min(W/vw,H/vh);cw=vw*s;ch=vh*s}
      var mx=Math.max(0,(cw*Z-W)/2),my=Math.max(0,(ch*Z-H)/2);TX=cl(TX,-mx,mx);TY=cl(TY,-my,my)}
    function zpaint(){if(Z>1.01){zr.textContent="\uD83D\uDD0D "+Z.toFixed(1)+"x  \u2715";zr.classList.add("on")}else zr.classList.remove("on")}
    function applyZ(){if(Z<=1.001){Z=1;TX=0;TY=0}else clampT();
      pv.style.transform=Z===1?"":"translate("+TX.toFixed(1)+"px,"+TY.toFixed(1)+"px) scale("+Z.toFixed(3)+")";
      pl.classList.toggle("zm",Z>1.01);zpaint()}
    function anim(){pv.classList.add("smanim");setTimeout(function(){pv.classList.remove("smanim")},300)}
    function tip(t){g.textContent=t;g.classList.add("on")}
    function tipFor(t,ms){tip(t);clearTimeout(tipT);tipT=setTimeout(function(){g.classList.remove("on")},ms||1100)}
    function ind(ic,v,txt,left){bi.className="on "+(left?"gr":"gl");bi.querySelector(".gi").textContent=ic;bi.querySelector("i").style.height=Math.round(cl(v,0,1)*100)+"%";bi.querySelector("b").textContent=txt;clearTimeout(hide);hide=setTimeout(function(){bi.className=""},800)}
    function dist(e){var a=e.touches[0],c=e.touches[1];return Math.hypot(a.clientX-c.clientX,a.clientY-c.clientY)}
    function mid(e){var a=e.touches[0],c=e.touches[1];return{x:(a.clientX+c.clientX)/2,y:(a.clientY+c.clientY)/2}}
    /* ---- স্ক্রিন মোড ---- */
    function smPaint(){var b=$("vsm");if(b){b.innerHTML=PI["sm"+SMODE];b.title=smName(SMODE)+" (Z)";b.setAttribute("aria-label",smName(SMODE));b.classList.toggle("on",SMODE!=="fit")}pl.dataset.sm=SMODE}
    function setSM(k,quiet){
      if(k!=="full"&&k!=="zoom")k="fit";
      SMODE=k;zAuto=false;pv.style.objectFit=k==="full"?"cover":"";
      Z=1;TX=0;TY=0;anim();applyZ();smPaint();
      if(!quiet){lss("cinetorium_scrmode",k);tipFor(smName(k)+" \u00B7 "+smDesc(k),1300)}}
    function cycleSM(){setSM(SMODE==="fit"?"full":SMODE==="full"?"zoom":"fit")}
    /* Fit/Full-এ পিঞ্চ করলে নিজে থেকে Pinch Zoom মোডে যায়; জুম ১x-এ ফিরলে আগের মোডে ফেরে */
    function autoZoom(){prevSM=SMODE;SMODE="zoom";zAuto=true;smPaint()}
    function resetZ(a){if(a)anim();Z=1;TX=0;TY=0;applyZ();if(zAuto){zAuto=false;SMODE=prevSM;pv.style.objectFit=SMODE==="full"?"cover":"";smPaint()}}
    PX.setSM=setSM;PX.cycleSM=cycleSM;PX.resetZ=resetZ;
    zr.onclick=function(e){e.stopPropagation();resetZ(true)};
    var sm=$("vsm");if(sm)sm.onclick=function(e){e.stopPropagation();cycleSM()};
    applyB();
    /* ---- টাচ: পিঞ্চ জুম (আঙুলের মাঝখান ধরে), জুমে এক আঙুলে পান, নইলে উজ্জ্বলতা/ভলিউম/হোল্ড-২x ---- */
    pv.addEventListener("touchstart",function(e){
      if($("watch").classList.contains("mini")){clearTimeout(th);held=false;mode=2;pd=0;return}
      if(e.touches.length===2){clearTimeout(th);held=false;mode=2;pd=dist(e);z0=Z;
        var rc=pv.getBoundingClientRect(),m=mid(e);cx=rc.left+rc.width/2-TX;cy=rc.top+rc.height/2-TY;
        ux=((m.x-cx)-TX)/Z;uy=((m.y-cy)-TY)/Z;return}
      var t=e.touches[0];sy=t.clientY;sx=t.clientX;sv=pv.volume;sb=BR;held=false;clearTimeout(th);
      if(Z>1.01){mode=3;tx0=TX;ty0=TY;return}
      mode=0;
      th=setTimeout(function(){if(!mode){held=true;pv.dataset.r=pv.playbackRate;pv.playbackRate=2;tip("2x \u25B6\u25B6")}},450)},{passive:true});
    pv.addEventListener("touchmove",function(e){
      if(e.touches.length===2&&pd){
        var nz=cl(z0*dist(e)/pd,1,5);
        if(SMODE!=="zoom"){if(nz>1.02)autoZoom();else return}
        var m=mid(e);Z=nz;TX=(m.x-cx)-ux*Z;TY=(m.y-cy)-uy*Z;applyZ();return}
      if(mode===3){var q=e.touches[0];TX=tx0+(q.clientX-sx);TY=ty0+(q.clientY-sy);applyZ();return}
      if(mode===2||held)return;
      var t=e.touches[0],dy=sy-t.clientY;if(!mode&&Math.abs(t.clientX-sx)>18)clearTimeout(th);
      if(mode===1||(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(t.clientX-sx))){
        mode=1;clearTimeout(th);
        var rc=pl.getBoundingClientRect(),left=sx<rc.left+rc.width/2,k=dy/Math.max(120,rc.height*.8);
        if(left){BR=Math.round(cl(sb+k*1.6,.2,1.8)*100)/100;applyB();lss("cinetorium_bri",String(BR));ind("\u2600",(BR-.2)/1.6,Math.round(BR*100)+"%",true)}
        else{pv.muted=false;pv.volume=cl(sv+k,0,1);ind(pv.volume<.01?"\uD83D\uDD07":"\uD83D\uDD0A",pv.volume,Math.round(pv.volume*100)+"%",false)}
      }},{passive:true});
    function end(e){clearTimeout(th);if(held){pv.playbackRate=+pv.dataset.r||1;held=false;PX.holdEnd=Date.now()}
      var left=e&&e.touches?e.touches.length:0;
      if(left<2){if(pd&&Z>1&&Z<1.06){Z=1;applyZ()}pd=0}
      if(!left&&Z<=1.01&&zAuto)resetZ(false);
      setTimeout(function(){g.classList.remove("on")},600)}
    pv.addEventListener("touchend",end);pv.addEventListener("touchcancel",end);
    /* ---- ডেস্কটপ: Pinch Zoom মোডে মাউস হুইলে জুম, টেনে পান ---- */
    pv.addEventListener("wheel",function(e){
      if(SMODE!=="zoom"||$("watch").classList.contains("mini"))return;
      e.preventDefault();
      var rc=pv.getBoundingClientRect(),c0x=rc.left+rc.width/2-TX,c0y=rc.top+rc.height/2-TY,nz=cl(Z*Math.exp(-e.deltaY*.0018),1,5);
      if(nz===Z)return;
      var u0=((e.clientX-c0x)-TX)/Z,v0=((e.clientY-c0y)-TY)/Z;
      Z=nz;TX=(e.clientX-c0x)-u0*Z;TY=(e.clientY-c0y)-v0*Z;applyZ()},{passive:false});
    pv.addEventListener("mousedown",function(e){if(e.button||SMODE!=="zoom"||Z<=1.01)return;md=true;dragged=0;mx0=e.clientX;my0=e.clientY;tx0=TX;ty0=TY;e.preventDefault()});
    window.addEventListener("mousemove",function(e){if(!md)return;var dx=e.clientX-mx0,dy=e.clientY-my0;if(Math.abs(dx)+Math.abs(dy)>4)dragged=1;TX=tx0+dx;TY=ty0+dy;applyZ()});
    window.addEventListener("mouseup",function(){if(md){md=false;setTimeout(function(){dragged=0},0)}});
    pl.addEventListener("click",function(e){if(dragged&&e.target===pv){e.stopPropagation();e.preventDefault();dragged=0}},true);
    /* ফুলস্ক্রিন/রোটেশনে মাপ বদলালে পান সীমা আবার ঠিক */
    function rc2(){if(Z>1)setTimeout(applyZ,120)}
    window.addEventListener("resize",rc2);document.addEventListener("fullscreenchange",rc2);document.addEventListener("webkitfullscreenchange",rc2);
    var fb=$("vfit");if(fb)fb.onclick=cycleSM;
    pv.addEventListener("loadstart",function(){resetZ(false)});
    setSM(lsg("cinetorium_scrmode","fit"),true);
    /* মিনি প্লেয়ারে গেলে জুম রিসেট (নইলে ছোট উইন্ডোতে বড় হয়ে আটকে থাকত) */
    try{new MutationObserver(function(){if($("watch").classList.contains("mini")&&(Z>1||zAuto))resetZ(false)}).observe($("watch"),{attributes:true,attributeFilter:["class"]})}catch(e){}
  })();
  (function(){
    try{var mq=matchMedia("(orientation: landscape)"),oc=function(){if(!cur||pv.paused||$("watch").hidden||innerWidth>1000||!("ontouchstart" in window))return;var fs=document.fullscreenElement||document.webkitFullscreenElement;if(mq.matches&&!fs)$("vfs").click();else if(!mq.matches&&fs)$("vfs").click()};mq.addEventListener?mq.addEventListener("change",oc):mq.addListener(oc)}catch(e){}
    var pre="";pv.addEventListener("timeupdate",function(){var du=pv.duration;if(!cur||!du||du-pv.currentTime>25||pre===cur.id||DS())return;pre=cur.id;var nid=peekNext();if(!nid)return;try{var o=window._pre;if(o){o.removeAttribute("src");o.load()}var w=document.createElement("video");w.preload="metadata";w.muted=true;w.src=dUrl(nid);window._pre=w}catch(e){}})})();
  pv.addEventListener("play",function(){pl.classList.remove("paused");$("vpp").innerHTML=PI.pause});
  pv.addEventListener("pause",function(){pl.classList.add("paused");$("vpp").innerHTML=PI.play});
  pv.addEventListener("timeupdate",function(){var du=pv.duration||0;$("vseek").value=du?pv.currentTime/du*1000:0;seekFill();$("vtm").textContent=fmtT(pv.currentTime)+" / "+fmtT(du);var n=Date.now();if(n-PX.last>5000&&pv.dataset.id&&pv.getAttribute("src")){PX.last=n;posSet(pv.dataset.id,pv.currentTime)}});
  (function(){var lt=0;pv.addEventListener("timeupdate",function(){var n=Date.now();if(pv.paused||!lt||n-lt>3000||n-lt<=0){lt=n;return}var dt=(n-lt)/1000;lt=n;var k=dkey(n);S.wt=S.wt||{};var before=S.wt[k]||0;S.wt[k]=before+dt;if(S.goal&&before<S.goal*60&&S.wt[k]>=S.goal*60)toast(tx("goalHit",S.goal));if(n-(PX.wsv||0)>10000){PX.wsv=n;var ks=Object.keys(S.wt);if(ks.length>60)delete S.wt[ks[0]];save()}});pv.addEventListener("pause",function(){lt=0;save()})})();
  pv.addEventListener("ended",function(){markDone(pv.dataset.id);posSet(pv.dataset.id,0);if(PX.eov===pv.dataset.id){PX.eov=null;toast(tx("slDone"));return}if(PX.auto&&PX.stop!==pv.dataset.id&&smartChain())goNext()});
  PX.mk=function(){var m=$("vmk");if(!m){m=document.createElement("div");m.id="vmk";d.insertBefore(m,d.firstChild)}var du=pv.duration||0,l=(cur&&S.bm[cur.id])||[];m.innerHTML=du?l.map(function(x){return"<i style=\"left:"+Math.min(100,x.t/du*100)+"%\"></i>"}).join(""):""};pv.addEventListener("loadedmetadata",PX.mk);function seekFill(){var s=$("vseek"),du=pv.duration||0;if(!s||!du)return;var b=0;try{var br=pv.buffered,ct=pv.currentTime;for(var i=0;i<br.length;i++){if(br.start(i)<=ct+.5&&br.end(i)>=ct){b=br.end(i);break}}if(!b&&br.length)b=br.end(br.length-1)}catch(e){}s.style.setProperty("--p",(pv.currentTime/du*100)+"%");s.style.setProperty("--b",Math.max(pv.currentTime,b)/du*100+"%")}pv.addEventListener("progress",seekFill);pv.addEventListener("loadedmetadata",seekFill);pv.addEventListener("seeked",seekFill);$("vseek").oninput=function(){if(pv.duration){pv.currentTime=this.value/1000*pv.duration;seekFill()}};
  (function(){var tp=document.createElement("div");tp.id="vtip";pl.appendChild(tp);var sk=$("vseek");
    function mv(e){var r=sk.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));if(!pv.duration)return;tp.textContent=fmtT(x*pv.duration);tp.style.left=Math.max(24,Math.min(pl.clientWidth-24,e.clientX-pl.getBoundingClientRect().left))+"px";tp.classList.add("on")}
    sk.addEventListener("mousemove",mv);sk.addEventListener("mouseleave",function(){tp.classList.remove("on")})})();
  try{var sv0=parseFloat(lsg("cinetorium_vol",""));if(isFinite(sv0)){pv.volume=Math.max(0,Math.min(1,sv0));$("vvol").value=pv.volume}}catch(e){}
  pv.addEventListener("volumechange",function(){lss("cinetorium_vol",String(pv.volume))});
  /* A–B repeat */
  function abPaint(){var b=$("vab");b.classList.toggle("on",PX.a!=null);b.textContent=PX.a==null?"A–B":(PX.b==null?"A–":"A–B ✓");b.style.background=PX.a!=null?"rgba(255,255,255,.28)":""}
  PX.abCycle=function(){if(!pv.duration)return;if(PX.a==null){PX.a=pv.currentTime;PX.b=null;toast(tx("abA")+" "+fmtT(PX.a))}else if(PX.b==null){if(pv.currentTime<=PX.a+1){toast(tx("abMin"));return}PX.b=pv.currentTime;pv.currentTime=PX.a;toast(tx("abOn")+" "+fmtT(PX.a)+" – "+fmtT(PX.b))}else{PX.a=PX.b=null;toast(tx("abOff"))}abPaint()};
  PX.abReset=function(){PX.a=PX.b=null;abPaint()};
  $("vab").onclick=PX.abCycle;
  pv.addEventListener("timeupdate",function(){if(PX.a!=null&&PX.b!=null&&pv.currentTime>=PX.b)pv.currentTime=PX.a});
  /* সেভ করা মুহূর্ত */
  PX.bmAdd=function(){if(!cur||!pv.duration)return;var l=S.bm[cur.id]||(S.bm[cur.id]=[]),t=Math.floor(pv.currentTime);if(l.some(function(x){return Math.abs(x.t-t)<2})){toast(tx("bmHave"));return}if(l.length>=30){toast(tx("bmFull"));return}l.push({t:t});l.sort(function(a,b){return a.t-b.t});var ks=Object.keys(S.bm);if(ks.length>500)delete S.bm[ks[0]];save();bmPaint();toast(tx("bmAdd")+" "+fmtT(t))};
  $("vbm").onclick=PX.bmAdd;
  $("vpp").onclick=pp;$("vvol").oninput=function(){pv.volume=+this.value;pv.muted=false};
  $("vmu").onclick=function(){pv.muted=!pv.muted;this.innerHTML=pv.muted?PI.mute:PI.vol};
  $("vau").onclick=function(){PX.auto=!PX.auto;lss("cinetorium_auto",PX.auto?"1":"0");au()};
  $("vlp").onclick=function(){pv.loop=!pv.loop;this.style.background=pv.loop?"rgba(255,255,255,.28)":""};$("vsp").onclick=function(){vmenu("r")};$("vqb").onclick=function(){};
  $("vpip").onclick=function(e){e.stopPropagation();popOut()};["enterpictureinpicture","leavepictureinpicture","webkitpresentationmodechanged","loadstart","emptied"].forEach(function(n){pv.addEventListener(n,pipPaint)});pipPaint();
  $("vfs").onclick=(function(){function _on(){pl.classList.add("psf");document.body.classList.add("psfo")}function _off(){pl.classList.remove("psf");document.body.classList.remove("psfo")}function _fs(){return document.fullscreenElement||document.webkitFullscreenElement}function _chg(){if(_fs())_off()}document.addEventListener("fullscreenchange",_chg);document.addEventListener("webkitfullscreenchange",_chg);return function(){try{if(_fs()){Promise.resolve((document.exitFullscreen||document.webkitExitFullscreen).call(document)).catch(function(){});return}if(pl.classList.contains("psf")){_off();return}var rq=pl.requestFullscreen||pl.webkitRequestFullscreen;if(!rq||(document.fullscreenEnabled===false&&!document.webkitFullscreenEnabled)){_on();return}var r=rq.call(pl);if(r&&r.then){r.then(null,function(){_on()})}else setTimeout(function(){if(!_fs())_on()},900)}catch(e){_on()}}})();
  m.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    if(b.dataset.sl!=null){slPick(b.dataset.sl);m.classList.remove("on");return}
    if(b.dataset.go){var g=b.dataset.go;m.dataset.k="";vmenu(g);return}
    if(b.dataset.do){vdo(b.dataset.do);m.classList.remove("on");return}
    if(b.dataset.r)sr(+b.dataset.r);
    if(b.hasAttribute("data-qq"))setQ(b.dataset.qq);
    m.classList.remove("on")});
  /* মেনুর বাইরে ট্যাপ করলে বন্ধ */
  pl.addEventListener("click",function(e){if(m.classList.contains("on")&&!e.target.closest("#vm,#vset,#vxs"))m.classList.remove("on")},true);
  /* ফোন/নোটিফিকেশন/PiP উইন্ডোর কন্ট্রোলে প্লে-পজ অবস্থা ও সিক বার */
  (function(){if(!("mediaSession" in navigator))return;var ms=navigator.mediaSession,lp=0;
    function st(){try{ms.playbackState=pv.paused?"paused":"playing"}catch(e){}}
    pv.addEventListener("play",st);pv.addEventListener("pause",st);pv.addEventListener("emptied",function(){try{ms.playbackState="none"}catch(e){}});
    pv.addEventListener("timeupdate",function(){var n=Date.now();if(n-lp<1000||!isFinite(pv.duration)||pv.duration<=0)return;lp=n;try{ms.setPositionState({duration:pv.duration,playbackRate:pv.playbackRate||1,position:Math.min(pv.currentTime,pv.duration)})}catch(e){}})})();
  pl.addEventListener("mousemove",function(){pl.classList.remove("idle");clearTimeout(PX.idle);PX.idle=setTimeout(function(){pl.classList.add("idle");m.classList.remove("on")},2800)});
  document.addEventListener("keydown",function(e){if(PX.locked||!pl.classList.contains("nv")||$("watch").hidden||$("watch").classList.contains("mini")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||"")||e.ctrlKey||e.metaKey)return;
    var k=e.key,h=true;if(k===" "||k==="k")pp();else if(k==="ArrowRight"||k==="l"){pv.currentTime+=5;PX.skFx(1,5)}else if(k==="ArrowLeft"||k==="j"){pv.currentTime-=5;PX.skFx(-1,5)}else if(k==="f")$("vfs").click();else if(k==="m")$("vmu").click();else if(k==="p")$("vpip").click();else if(k==="z"||k==="Z")PX.cycleSM();else if(k===">")sr(vrate+.25);else if(k==="<")sr(vrate-.25);else if(k==="a"||k==="A")PX.abCycle();else if(k==="b"||k==="B")PX.bmAdd();else if(/^[0-9]$/.test(k)&&pv.duration)pv.currentTime=pv.duration*(+k)/10;else if(k==="Home")pv.currentTime=0;else if(k==="End"&&pv.duration)pv.currentTime=Math.max(0,pv.duration-1);else if(k==="ArrowUp"){pv.muted=false;pv.volume=Math.min(1,pv.volume+.05);$("vvol").value=pv.volume}else if(k==="ArrowDown"){pv.volume=Math.max(0,pv.volume-.05);$("vvol").value=pv.volume}else h=false;
    if(h)e.preventDefault()});
  plusInit(pl,m);
}
function mediaMeta(v){try{if(!("mediaSession" in navigator))return;var im=(/^https?:$/.test(location.protocol)?location.origin+"/icons/icon-512.png":"");navigator.mediaSession.metadata=new MediaMetadata({title:v.t,artist:v.c||"Cinetorium",album:"Cinetorium",artwork:[{src:"https://drive.google.com/thumbnail?id="+encodeURIComponent(v.th||v.id)+"&sz=w512",sizes:"512x288",type:"image/jpeg"}].concat(im?[{src:im,sizes:"512x512",type:"image/png"}]:[])})}catch(e){}}
function mediaInit(){try{if(!("mediaSession" in navigator))return;var m=navigator.mediaSession,h=function(a,f){try{m.setActionHandler(a,f)}catch(e){}};
  h("play",function(){if(pv)pv.play()});h("pause",function(){if(pv)pv.pause()});h("nexttrack",goNext);h("previoustrack",goPrev);
  h("seekbackward",function(){if(pv)pv.currentTime=Math.max(0,pv.currentTime-10)});h("seekforward",function(){if(pv)pv.currentTime+=10});
  h("seekto",function(d){if(pv&&d.seekTime!=null)pv.currentTime=d.seekTime})}catch(e){}}
function watch(id,c){
  var v=find(id);if(!v)return;
  var was=!!cur||!!YT.cur;YT.cur=null;cur=v;ctx=c||null;
  startPlay(id); /* ভিডিওর রিকোয়েস্ট সবার আগে — বাকি কাজ (সেভ, কমেন্ট, UI) পরে */
  var qi=S.queue.indexOf(id);if(qi>=0)S.queue.splice(qi,1);
  S.views[id]=(S.views[id]||0)+1;gView(id);
  if(!S.hp){S.hist=[id].concat(S.hist.filter(function(x){return x!==id})).slice(0,80);S.log.push({id:id,t:Date.now()});if(S.log.length>600)S.log=S.log.slice(-600)}
  save();capLoad(v);cmLoad(v);mediaMeta(v);if(!window._mi){window._mi=1;mediaInit()}
  $("watch").hidden=false;$("watch").classList.remove("mini");$("content").hidden=true;$("mtt").textContent=v.t;$("watch").style.setProperty("--vh",hue(id));
  closeSug();document.body.classList.remove("open","sr");
  document.title=v.t+" • Cinetorium";paintWatch();side();window.scrollTo(0,0);
  if(!was&&!inW){try{history.pushState({cw:1},"");inW=true}catch(e){}}
  try{if(location.hash!=="#v="+id)history.replaceState(history.state,"","#v="+id)}catch(e){}
}
function closeWatch(fromPop){
  if(PX){if(PX.locked)PX.setLock(false,true);if(PX.audio)PX.setAO(false,true);PX.eov=null}
  try{var _p=$("pl");if(_p)_p.classList.remove("psf");document.body.classList.remove("psfo");if(document.fullscreenElement||document.webkitFullscreenElement)Promise.resolve((document.exitFullscreen||document.webkitExitFullscreen).call(document)).catch(function(){})}catch(_e){}
  var f=$("pf");f.removeAttribute("src");if(pv){clearTimeout(vfb);pv.onerror=null;if(cur)posSet(cur.id,pv.currentTime);pv.dataset.id="";pv.pause();pv.removeAttribute("src");pv.load();$("pl").classList.remove("nv","drv")}cur=null;ctx=null;YT.cur=null;$("watch").hidden=true;$("watch").classList.remove("mini","theater");$("content").hidden=false;document.title=docT;
  try{if(location.hash)history.replaceState(history.state,"",location.pathname+location.search)}catch(e){}
  if(inW&&!fromPop){inW=false;skipPop=true;try{history.back()}catch(e){skipPop=false}setTimeout(function(){try{if(!cur&&/^#v=/.test(location.hash))history.replaceState(history.state,"",location.pathname+location.search)}catch(e){}},300)}else inW=false;
}
function miniOn(){if(!cur&&!YT.cur)return;if(!$("content").innerHTML)render();$("watch").classList.add("mini");$("watch").classList.remove("theater");$("content").hidden=false;side()}
function expand(){$("watch").classList.remove("mini");$("content").hidden=true;window.scrollTo(0,0)}
function peekNext(){if(!cur)return null;var id=null;if(S.queue.length)id=S.queue[0];else if(ctx){var p=getPl(ctx);if(p){id=p.items[p.items.indexOf(cur.id)+1]}}
  if(!id){var sl=seriesList(cur),si=sl.map(function(x){return x.id}).indexOf(cur.id);if(si>=0&&sl[si+1])id=sl[si+1].id}
  if(!id){var r=related(cur);id=r[0]&&r[0].id}return id||null}
function goNext(){
  if(!cur){if(YT.cur)ytStep(1);return}var id=null,c=ctx;
  if(S.queue.length)id=S.queue[0];
  else if(ctx){var p=getPl(ctx);if(p){var i=p.items.indexOf(cur.id);id=p.items[i+1]}}
  if(!id){var sl=seriesList(cur),si=sl.map(function(x){return x.id}).indexOf(cur.id);if(si>=0&&sl[si+1])id=sl[si+1].id}
  if(!id){var r=related(cur);id=r[0]&&r[0].id}
  if(id)watch(id,c);else toast(tx("sugg"));
}
function goPrev(){
  if(!cur){if(YT.cur)ytStep(-1);return}var id=null;
  if(ctx){var p=getPl(ctx);if(p){var i=p.items.indexOf(cur.id);id=p.items[i-1]}}
  if(!id)id=S.hist[1];
  if(id&&id!==cur.id)watch(id,ctx)
}
function paintWatch(){
  if(!cur)return;var v=cur,id=v.id,liked=S.likes.indexOf(id)>=0,later=S.later.indexOf(id)>=0,sub=v.c&&S.subsC.indexOf(v.c)>=0,cm=cmList(id),p=ctx&&getPl(ctx);
  var tot=cm.reduce(function(a,c){return a+1+c.r.length},0);
  $("wInfo").innerHTML='<div class="pctl"><button class="pill" data-act="prev">'+ic("prev")+'<span class="hm-d">'+tx("prev")+'</span></button><button class="pill" data-act="next">'+ic("next")+tx("next")+'</button><span class="sp"></span><button class="pill" data-act="theater">'+ic("theater")+'<span class="hm-d">'+tx("theater")+'</span></button><button class="pill" data-act="mini">'+ic("pip")+'<span class="hm-d">'+tx("miniP")+'</span></button><button class="pill" data-act="popup">'+ic("popout")+'<span class="hm-d">'+tx("popP")+'</span></button></div>'
   +(p?'<div class="ctxb">'+ic("plAdd")+'<span>'+tx("fromPl")+': <b>'+esc(p.n)+'</b> • '+(p.items.indexOf(id)+1)+'/'+p.items.length+'</span></div>':"")
   +'<h1 class="wt">'+esc(v.t)+'</h1>'
   +'<div class="bar"><div class="ch">'+avt(v)+'<div><b>'+esc(v.c||"Cinetorium")+'</b></div>'+(v.c?'<button class="pill sub'+(sub?' on':'')+'" data-act="sub" data-c="'+esc(v.c)+'">'+(sub?tx("subbed"):tx("sub"))+'</button>':'')+'</div>'
   +'<div class="acts"><button class="pill'+(liked?' act':'')+'" data-act="like">'+ic("like")+(liked?tx("likedBtn"):tx("like"))+(G[id]&&G[id][1]>0?' <span class="m">'+G[id][1]+'</span>':'')+'</button><button class="pill'+(later?' act':'')+'" data-act="later" data-id="'+esc(id)+'">'+ic("later")+(later?tx("saved"):tx("later"))+'</button><button class="pill" data-act="addpl" data-id="'+esc(id)+'">'+ic("plAdd")+'<span class="hm-d">'+tx("addPl")+'</span></button><button class="pill" data-act="queueadd" data-id="'+esc(id)+'">'+ic("queue")+'<span class="hm-d">'+tx("addQ")+'</span></button><button class="pill" data-act="share" data-id="'+esc(id)+'">'+ic("share")+tx("share")+'</button><button class="pill" data-act="copylink" data-id="'+esc(id)+'" title="'+tx("copyLk")+'" aria-label="'+tx("copyLk")+'">'+ic("link")+'<span class="hm-d">'+tx("copyLk")+'</span></button><button class="pill" data-act="report" data-id="'+esc(id)+'">'+ic("flag")+tx("report")+'</button><button class="pill" data-act="ni" data-id="'+esc(id)+'" aria-label="'+tx("niBtn")+'" title="'+tx("niBtn")+'">'+ic("trash")+tx("niBtn")+'</button><button class="pill'+((cur&&cur.nd)?' dloff':'')+'" data-act="dl" data-id="'+esc(id)+'"'+((cur&&cur.nd)?' aria-disabled="true" title="'+tx("dlOff")+'"':'')+'>'+ic("dl")+'<span class="hm-d">'+tx("download")+'</span></button>'+offBtn(id)+(ADMIN?'<button class="pill" data-act="chth" data-id="'+esc(id)+'">'+ic("img")+'<span class="hm-d">'+tx("chTh")+'</span></button><button class="pill" data-act="editv" data-id="'+esc(id)+'">'+ic("edit")+tx("editV")+'</button><button class="pill" id="delB" data-act="delv">'+ic("trash")+tx("del")+'</button>':'')+'</div></div>'
   +'<div class="desc"><div class="dh"><span>'+tx("views",vw(id))+'</span>'+(v.d?'<span>• '+ago(v.d)+'</span>':'')+(v.c?'<span>• '+esc(v.c)+'</span>':'')+'</div>'+(chaps(v).length?'<div class="chp">'+chaps(v).map(function(c){return'<button class="chip" data-seek="'+c.t+'"><b>'+fmtT(c.t)+'</b> '+esc(c.l)+'</button>'}).join("")+'</div>':"")+serHtml(v)+'<div id="bmBox">'+bmHtml(id)+'</div></div>'
   +'<div class="cm"><h3>'+tx("comments",tot)+(cm.length>1?'<button class="pill" data-act="csort">'+(V.csort==="top"?tx("topC"):tx("newC"))+'</button>':'')+'</h3><div class="cin" id="cinw">'+myAv("lg")+'<div style="flex:1;min-width:0"><textarea id="cin" rows="1" placeholder="'+tx("cmPh")+'" aria-label="'+tx("comment")+'"></textarea><div class="go"><button class="pill" data-act="cin-cancel">'+tx("cancel")+'</button><button class="pill sub" data-act="cin-post">'+tx("send")+'</button></div></div></div><div id="cms"></div></div>';
  paintCm();
  var rec="",pl2=p?ids(p.items):[],q=ids(S.queue),shown={};shown[id]=1;
  function rr(x,k,pid){shown[x.id]=1;return'<div class="rec'+(x.id===id?' now':'')+'" tabindex="0" role="button" data-id="'+esc(x.id)+'"'+(pid?' data-pl="'+esc(pid)+'"':'')+'><div class="th">'+art(x)+thumb(x)+PB+'</div><div><div class="t">'+esc(x.t)+'</div><div class="m">'+esc(meta(x))+'</div>'+(k?'<div class="qlbl">'+k+'</div>':'')+'</div></div>'}
  if(p)rec+='<div class="rec-h"><span>'+esc(p.n)+'</span><button class="ibs" data-act="stopctx" aria-label="'+tx("close")+'">'+ic("x")+'</button></div>'+pl2.map(function(x){return rr(x,"",p.id)}).join("");
  if(q.length)rec+='<div class="rec-h" style="margin-top:14px"><span>'+tx("queue")+'</span><button class="pill" data-act="clearq" style="height:28px;font-size:12px">'+tx("clear")+'</button></div>'+q.map(function(x){return rr(x,tx("queue"))}).join("");
  var rl=related(v).filter(function(x){return!shown[x.id]}).slice(0,16);
  rec+='<div class="rec-h" style="margin-top:'+((p||q.length)?14:0)+'px"><span>'+tx("upNext")+'</span></div>'+(rl.length?rl.map(function(x){return rr(x)}).join(""):'<div class="m">'+tx("sugg")+'</div>');
  $("wRec").innerHTML=rec;
}
/* মন্তব্য */
var replyTo=null,editing=null;
function cmItem(c,top){
  var likedC=S.cl[c.id],ed=editing===c.id;
  var body=ed?'<div class="rbox"><textarea id="edt" rows="2">'+esc(c.t)+'</textarea><div class="go"><button class="pill" data-act="edit-cancel">'+tx("cancel")+'</button><button class="pill sub" data-act="edit-save" data-cid="'+c.id+'">'+tx("save")+'</button></div></div>':'<div class="tx">'+esc(c.t)+'</div>';
  return'<div class="cmt">'+(((!API_URL||!c.n||c.n===S.name)&&S.photo)?myAv(top?"lg":"xs"):'<div class="av '+(top?'lg':'xs')+'" style="--h:'+(API_URL&&c.n?nhue(c.n):S.hue)+'">'+esc((c.n||me()).charAt(0).toUpperCase())+'</div>')+'<div><div class="who"><b>'+esc(c.n||me())+'</b><span class="m">'+ago(c.d)+(c.e?" • "+tx("edited"):"")+'</span></div>'+body
   +'<div class="ca"><button class="'+(likedC?'on':'')+'" data-act="cmlike" data-cid="'+c.id+'" aria-label="'+tx("like")+'">'+ic("like")+(c.l||"")+'</button>'+(top?'<button data-act="cmreply" data-cid="'+c.id+'">'+tx("reply")+'</button>':'')+(!API_URL||c.o?'<button data-act="cmedit" data-cid="'+c.id+'" aria-label="'+tx("edit")+'">'+ic("edit")+'</button>':'')+(!API_URL||c.o||ADMIN?'<button data-act="cmdel" data-cid="'+c.id+'" aria-label="'+tx("del")+'">'+ic("trash")+'</button>':'')+'</div>'+(window.__rx?window.__rx(c):"")
   +(top&&replyTo===c.id?'<div class="rbox"><textarea id="rin" rows="2" placeholder="'+tx("replyPh")+'"></textarea><div class="go"><button class="pill" data-act="reply-cancel">'+tx("cancel")+'</button><button class="pill sub" data-act="reply-post" data-cid="'+c.id+'">'+tx("send")+'</button></div></div>':'')
   +(top&&c.r.length?'<div class="rp">'+c.r.map(function(r){return cmItem(r,false)}).join("")+'</div>':'')+'</div></div>'}
function findCm(cid){var a=cmList(),i,j;for(i=0;i<a.length;i++){if(a[i].id===cid)return{c:a[i],arr:a,i:i};for(j=0;j<a[i].r.length;j++)if(a[i].r[j].id===cid)return{c:a[i].r[j],arr:a[i].r,i:j}}return null}
function paintCm(){
  var el=$("cms");if(!el||!cur)return;var cm=cmList().slice();
  if(V.csort==="top")cm.sort(function(a,b){return(b.l||0)-(a.l||0)||b.d-a.d});else cm.sort(function(a,b){return b.d-a.d});
  el.innerHTML=cm.map(function(c){return cmItem(c,true)}).join("");
}
function postCm(txt,parent){
  txt=txt.trim();if(!txt||!cur)return;if(API_URL){cmPost(txt,parent);return}var arr=S.cm[cur.id]=S.cm[cur.id]||[];
  var c={id:uid(),t:txt,d:Date.now(),l:0,r:[],n:me()};
  if(parent){var f=findCm(parent);if(f)f.c.r.push({id:c.id,t:c.t,d:c.d,l:0,r:[],n:c.n})}else arr.unshift(c);
  save();replyTo=null;paintWatch();
}

/* v143: প্লেয়ারের ওপরের ডান কোণার Fullscreen বাটন — নেটিভ প্লেয়ার, Drive ফলব্যাক ও YouTube সব মোডে কাজ করে */
(function(){
  var b=$("pfs"),box=$("pl");if(!b||!box)return;
  function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement}
  function pOn(){box.classList.add("psf");document.body.classList.add("psfo")}
  function pOff(){box.classList.remove("psf");document.body.classList.remove("psfo")}
  function sync(){var a=!!fsEl()||box.classList.contains("psf");b.classList.toggle("on",a);b.title=b.ariaLabel=a?"Exit fullscreen":"Fullscreen";b.setAttribute("aria-label",a?"Exit fullscreen":"Fullscreen")}
  b.addEventListener("click",function(e){
    e.preventDefault();e.stopPropagation();
    try{
      if(fsEl()){Promise.resolve((document.exitFullscreen||document.webkitExitFullscreen).call(document)).catch(function(){});return}
      if(box.classList.contains("psf")){pOff();sync();return}
      var rq=box.requestFullscreen||box.webkitRequestFullscreen;
      if(!rq||(document.fullscreenEnabled===false&&!document.webkitFullscreenEnabled)){pOn();sync();return}
      var r=rq.call(box);
      if(r&&r.then)r.then(sync,function(){pOn();sync()});else setTimeout(function(){if(!fsEl())pOn();sync()},900)
    }catch(err){pOn();sync()}
  });
  document.addEventListener("fullscreenchange",sync);document.addEventListener("webkitfullscreenchange",sync);
  try{new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:["class"]})}catch(e){}
  sync();
})();
