/* ===== v147: প্লেয়ার এক্সট্রা — স্ক্রিন লক, থাম্বনেইল প্রিভিউ, অডিও-অনলি, স্লিপ টাইমার মেনু ===== */
function slOpts(){var s=window.__ctSleep,on=s&&s.left()>0,e=PX&&PX.eov&&cur&&PX.eov===cur.id,h="";
  [15,30,60].forEach(function(m){h+='<button data-sl="'+m+'">'+m+' '+tx("slMin")+'</button>'});
  return h+'<button data-sl="end"'+(e?' class="on"':'')+'>'+tx("slEnd")+'</button>'+((on||e)?'<button data-sl="off">'+tx("slOff")+'</button>':'')}
function slPick(v){var s=window.__ctSleep;if(v==="off"){if(s)s.stop();PX.eov=null;toast(tx("slOff"));return}
  if(v==="end"){if(s)s.stop();if(cur)PX.eov=cur.id;toast(tx("slEndSet"));return}
  PX.eov=null;if(s)s.set(+v)}
function plusInit(pl,m){
  if(plusInit.d)return;plusInit.d=1;
  var SV=function(d){return'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'},
  I={lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
     head:'<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
     moon:'<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>'};
  /* ---- ওপরের ডানের বাটন: স্লিপ টাইমার / অডিও-অনলি / লক ---- */
  var x=document.createElement("div");x.id="vx";
  x.innerHTML='<button type="button" id="vxs" aria-label="'+esc(tx("slT"))+'" title="'+esc(tx("slT"))+'">'+SV(I.moon)+'</button><button type="button" id="vxa" aria-label="'+esc(tx("aoT"))+'" title="'+esc(tx("aoT"))+'">'+SV(I.head)+'</button><button type="button" id="vxl" aria-label="'+esc(tx("lockBtn"))+'" title="'+esc(tx("lockBtn"))+'">'+SV(I.lock)+'</button>';
  pl.appendChild(x);
  $("vxs").onclick=function(e){e.stopPropagation();vmenu("t")};
  $("vxa").onclick=function(e){e.stopPropagation();PX.toggleAO()};
  $("vxl").onclick=function(e){e.stopPropagation();PX.setLock(true)};
  /* ---- স্ক্রিন লক: টাচ বন্ধ; আনলক করতে বাটন ০.৭ সেকেন্ড চেপে ধরতে হয় (পকেটে ভুল ট্যাপে খুলবে না) ---- */
  var lk=document.createElement("div");lk.id="vlock";lk.innerHTML='<button type="button" id="vunl" aria-label="'+esc(tx("lockHold"))+'">'+SV(I.lock)+'<i></i></button><span id="vlkm"></span>';pl.appendChild(lk);
  var lkT=0,hT=0,ub=$("vunl");
  function lkShow(){lk.classList.add("show");clearTimeout(lkT);lkT=setTimeout(function(){lk.classList.remove("show")},2600)}
  lk.addEventListener("click",function(e){e.stopPropagation();lkShow()});
  lk.addEventListener("contextmenu",function(e){e.preventDefault()});
  ub.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();ub.classList.add("hold");clearTimeout(hT);clearTimeout(lkT);hT=setTimeout(function(){ub.classList.remove("hold");PX.setLock(false)},700)});
  ["pointerup","pointercancel","pointerleave"].forEach(function(n){ub.addEventListener(n,function(){clearTimeout(hT);ub.classList.remove("hold");if(PX.locked)lkShow()})});
  PX.setLock=function(on,quiet){on=!!on;if(PX.locked===on&&!on)return;PX.locked=on;pl.classList.toggle("locked",on);m.classList.remove("on");clearTimeout(hT);
    if(on){$("vlkm").textContent=tx("lockHold");lkShow();if(!quiet)toast(tx("lockOn"))}else{lk.classList.remove("show");if(!quiet)toast(tx("lockOff"))}};
  try{new MutationObserver(function(){if(PX.locked&&$("watch").classList.contains("mini"))PX.setLock(false,true)}).observe($("watch"),{attributes:true,attributeFilter:["class"]})}catch(e){}
  /* ---- অডিও-অনলি: ছবি বন্ধ, স্ক্রিন নিজে ঘুমাতে পারে (Wake Lock ছাড়া হয়) ---- */
  var ao=document.createElement("div");ao.id="vao";ao.innerHTML='<div class="aoi"><span class="aoh">'+SV(I.head)+'</span><b id="aot"></b><small>'+esc(tx("aoHint"))+'</small></div>';pl.appendChild(ao);
  ao.addEventListener("touchstart",PX.touched,{passive:true});ao.addEventListener("click",PX.tap);
  function aoTitle(){var t=$("aot");if(t)t.textContent=cur?cur.t:""}
  pv.addEventListener("loadstart",aoTitle);
  PX.setAO=function(on,quiet){on=!!on;if(PX.audio===on)return;PX.audio=on;pl.classList.toggle("ao",on);$("vxa").classList.toggle("on",on);aoTitle();
    if(window.__ctWL)window.__ctWL(!on);try{pv.autoPictureInPicture=on?false:autoPipOn()}catch(e){}
    if(!quiet)toast(tx(on?"aoOn":"aoOff"))};
  PX.toggleAO=function(){PX.setAO(!PX.audio)};
  /* ব্রাউজার অ্যাপ লুকানোর মুহূর্তে অডিও থামিয়ে দিলে আবার চালু করার চেষ্টা */
  var hidAt=0;document.addEventListener("visibilitychange",function(){if(document.hidden)hidAt=Date.now()});
  pv.addEventListener("pause",function(){if(PX.audio&&document.hidden&&Date.now()-hidAt<2500&&!pv.ended)setTimeout(function(){if(PX.audio&&pv.paused&&!pv.ended){var p=pv.play();if(p&&p.catch)p.catch(function(){})}},150)});
  /* ---- v148: টাইটেল (ফুলস্ক্রিনে) ও প্লে/পজ ফ্ল্যাশ ---- */
  var ti=document.createElement("div");ti.id="vttl";ti.innerHTML="<b></b>";pl.appendChild(ti);
  pv.addEventListener("loadstart",function(){ti.firstChild.textContent=cur?cur.t:""});
  var fl=document.createElement("div");fl.id="vflash";pl.appendChild(fl);var loadAt=0;
  pv.addEventListener("loadstart",function(){loadAt=Date.now()});
  function flash(ic){if(Date.now()-loadAt<900||pv.seeking||pv.ended||document.hidden||PX.locked||PX.audio||$("watch").classList.contains("mini"))return;fl.innerHTML=ic;fl.classList.remove("go");void fl.offsetWidth;fl.classList.add("go")}
  pv.addEventListener("play",function(){flash(PI.play)});
  pv.addEventListener("pause",function(){flash(PI.pause)});
  /* ---- সিক বারে আঙুল টানলে ছোট ছবি (থাম্বনেইল প্রিভিউ) ---- */
  var sk=$("vseek"),tw=document.createElement("div");tw.id="vthm";tw.innerHTML='<video muted playsinline preload="metadata" tabindex="-1" aria-hidden="true" disablepictureinpicture></video><span></span>';pl.appendChild(tw);
  var tv=tw.firstChild,tl=tw.lastChild,tvs="",tvBusy=0,tvWant=-1,tvWd=0;
  function tvGo(){if(tvWant<0||tv.readyState<1)return;var t=tvWant;tvWant=-1;tvBusy=1;clearTimeout(tvWd);tvWd=setTimeout(function(){tvBusy=0;tvGo()},1500);try{tv.currentTime=t}catch(e){tvBusy=0}}
  tv.addEventListener("seeked",function(){clearTimeout(tvWd);tvBusy=0;tvGo()});
  tv.addEventListener("loadedmetadata",function(){tvBusy=0;tvGo()});
  function tvOff(){tw.classList.remove("on");pl.classList.remove("thm")}
  function tvReset(){tvs="";tvWant=-1;tvBusy=0;tvOff();try{tv.removeAttribute("src");tv.load()}catch(e){}}
  pv.addEventListener("loadstart",tvReset);
  function tvSrc(){if(!cur||DS())return"";var cs=pv.currentSrc||"";if(/^blob:/.test(cs))return cs;if(!pv.getAttribute("src"))return"";var qs=cur.q||{},ks=Object.keys(qs).sort(function(a,b){return a-b});return dUrl(ks.length?qs[ks[0]]:cur.id)}
  function tvShow(e){if(PX.locked)return;var du=pv.duration;if(!du||!isFinite(du))return;var s=tvSrc();if(!s)return;
    var r=sk.getBoundingClientRect(),f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),t=f*du;
    if(tvs!==s){tvs=s;tv.src=s;tv.load()}
    var pr=pl.getBoundingClientRect(),px=Math.max(86,Math.min(pl.clientWidth-86,e.clientX-pr.left));
    tw.style.left=px+"px";tl.textContent=fmtT(t);tw.classList.add("on");pl.classList.add("thm");tvWant=t;if(!tvBusy)tvGo()}
  sk.addEventListener("pointerdown",tvShow);sk.addEventListener("pointermove",tvShow);
  ["pointerup","pointercancel","pointerleave"].forEach(function(n){sk.addEventListener(n,tvOff)});
}
