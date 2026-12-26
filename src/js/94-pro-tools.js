/* ===== v22: প্রো স্তর — কমান্ড প্যালেট, স্লিপ টাইমার, অফলাইন ইন্ডিকেটর, স্ক্রল প্রগ্রেস ===== */
(function(){try{
D("kpPh","Search videos or type a command…","ভিডিও খুঁজুন বা কমান্ড লিখুন…");
D("kpFt","↑↓ choose · Enter open · Esc close","↑↓ বাছুন · Enter খুলুন · Esc বন্ধ");
D("kpBtn","Quick actions (Ctrl+K)","দ্রুত অ্যাকশন (Ctrl+K)");
D("kpRnd","Play a random video","যেকোনো একটা ভিডিও চালান");
D("kpTh","Switch light / dark theme","লাইট / ডার্ক থিম বদলান");
D("kpLg","Switch language","ভাষা বদলান");
D("kpSh","Share Cinetorium","Cinetorium শেয়ার করুন");
D("kpSl","Sleep timer","স্লিপ টাইমার");
D("kpOff","Sleep timer off","স্লিপ টাইমার বন্ধ");
D("kpMin","min","মিনিট");
D("kpVid","Video","ভিডিও");
D("kpCmd","Go to","যান");
D("netOff","You're offline — saved pages still work","আপনি অফলাইনে — সংরক্ষিত পেজ চলবে");
D("netOn","Back online","আবার অনলাইনে");
D("slpSet","Sleep timer set","স্লিপ টাইমার চালু হয়েছে");
D("slpDone","Sleep timer ended — video paused","স্লিপ টাইমার শেষ — ভিডিও থেমেছে");
D("slpStop","Stop","বন্ধ");
D("shDone","Link copied","লিংক কপি হয়েছে");
function vt(v){return v.title||v.name||v.t||""}
var kp=document.createElement("div");kp.id="kp22";kp.setAttribute("role","dialog");kp.setAttribute("aria-modal","true");
kp.innerHTML='<div class="bx"><input id="kpq" type="text" autocomplete="off" spellcheck="false"><ul id="kpl" role="listbox"></ul><div class="ft"><span id="kpf"></span></div></div>';
document.body.appendChild(kp);
var kq=kp.querySelector("#kpq"),kl=kp.querySelector("#kpl"),sel=0,rows=[];
var slpT=null,slpEnd=0,slpI=null;
var pill=document.createElement("div");pill.id="slp22";document.body.appendChild(pill);
function slpStop(){clearTimeout(slpT);clearInterval(slpI);slpT=null;pill.classList.remove("on")}
function slpTick(){var m=Math.max(0,Math.ceil((slpEnd-Date.now())/60000));pill.innerHTML='<span>'+tx("kpSl")+': '+m+' '+tx("kpMin")+'</span><button type="button">'+tx("slpStop")+'</button>';pill.querySelector("button").onclick=slpStop}
function slpSet(m){slpStop();slpEnd=Date.now()+m*60000;pill.classList.add("on");slpTick();slpI=setInterval(slpTick,20000);
  slpT=setTimeout(function(){try{if(typeof pv!=="undefined"&&pv)pv.pause()}catch(e){}try{var _pf=$("pf");if(_pf&&_pf.getAttribute("src")){try{_pf.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}',"*")}catch(e){}_pf.removeAttribute("src")}}catch(e){}slpStop();toast(tx("slpDone"))},m*60000);toast(tx("slpSet")+" · "+m+" "+tx("kpMin"))}
window.__ctSleep={set:slpSet,stop:slpStop,left:function(){return slpT?Math.max(0,slpEnd-Date.now()):0}};
function cmds(){var c=[],nav=[["home","home"],["trend","trend"],["yt","yt"],["subs","subs"],["new","newVids"],["playlists","playlists"],["stats","stats"],["you","you"]];
  nav.forEach(function(n){c.push({t:tx(n[1]),g:tx("kpCmd"),a:function(){if(n[0]==="yt")ytSite();else go(n[0])}})});
  c.push({t:tx("kpRnd"),a:function(){var a=all();if(a.length)watch(a[Math.floor(Math.random()*a.length)].id)}});
  c.push({t:tx("kpTh"),a:function(){var l=document.documentElement.dataset.theme==="light";setTheme(l?"dark":"light")}});
  c.push({t:tx("kpLg"),a:function(){setLang(LANG==="bn"?"en":"bn")}});
  [15,30,60].forEach(function(m){c.push({t:tx("kpSl")+" — "+m+" "+tx("kpMin"),a:function(){slpSet(m)}})});
  if(slpT)c.push({t:tx("kpOff"),a:slpStop});
  c.push({t:tx("kpSh"),a:function(){var d={title:"Cinetorium",url:location.origin+location.pathname};
    if(navigator.share)navigator.share(d).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(d.url).then(function(){toast(tx("shDone"))})}});
  return c}
function paint(){var q=kq.value.trim().toLowerCase(),r=[];
  cmds().forEach(function(c){if(!q||c.t.toLowerCase().indexOf(q)>-1)r.push(c)});
  if(q){all().filter(function(v){return vt(v).toLowerCase().indexOf(q)>-1}).slice(0,8).forEach(function(v){r.push({t:vt(v),g:tx("kpVid"),a:function(){watch(v.id)}})})}
  rows=r.slice(0,14);if(sel>=rows.length)sel=0;
  kl.innerHTML=rows.map(function(c,i){return'<li role="option" data-i="'+i+'" class="'+(i===sel?"sel":"")+'"><i></i><span>'+esc(c.t)+'</span>'+(c.g?'<small>'+esc(c.g)+'</small>':"")+'</li>'}).join("")}
function run(i){var c=rows[i];if(!c)return;closeKp();c.a()}
function openKp(){kq.placeholder=tx("kpPh");kp.querySelector("#kpf").textContent=tx("kpFt");kq.value="";sel=0;paint();kp.classList.add("on");setTimeout(function(){kq.focus()},30)}
function closeKp(){kp.classList.remove("on");kq.blur()}
kq.addEventListener("input",function(){sel=0;paint()});
kq.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){sel=Math.min(rows.length-1,sel+1);paint();e.preventDefault()}else if(e.key==="ArrowUp"){sel=Math.max(0,sel-1);paint();e.preventDefault()}else if(e.key==="Enter"){run(sel)}else if(e.key==="Escape"){closeKp()}});
kl.addEventListener("click",function(e){var li=e.target.closest("li");if(li)run(+li.dataset.i)});
kp.addEventListener("mousedown",function(e){if(e.target===kp)closeKp()});
document.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();kp.classList.contains("on")?closeKp():openKp()}});
var hr=document.querySelector("header .r");
if(hr){var b=document.createElement("button");b.className="ib kpb";b.type="button";b.setAttribute("aria-label",tx("kpBtn"));b.title=tx("kpBtn");
  b.innerHTML='<svg class="i" viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>';b.onclick=openKp;hr.insertBefore(b,hr.firstChild)}
/* স্ক্রল প্রগ্রেস */
var pg=document.createElement("div");pg.id="pg22";document.body.appendChild(pg);var raf=0;
window.addEventListener("scroll",function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;var h=document.documentElement.scrollHeight-innerHeight;pg.style.transform="scaleX("+(h>0?Math.min(1,scrollY/h):0)+")"})},{passive:true});
/* অনলাইন/অফলাইন */
var nt=document.createElement("div");nt.id="net22";nt.setAttribute("role","status");document.body.appendChild(nt);var nh;
function net(on){clearTimeout(nh);nt.textContent=tx(on?"netOn":"netOff");nt.classList.toggle("ok",on);nt.classList.add("on");if(on)nh=setTimeout(function(){nt.classList.remove("on")},2200)}
window.addEventListener("offline",function(){net(false)});window.addEventListener("online",function(){net(true)});
if(!navigator.onLine)net(false);
/* PWA শর্টকাট: ?tab=trend ইত্যাদি */
var qs=new URLSearchParams(location.search),tb=qs.get("tab");
if(tb&&/^(home|trend|subs|new|playlists|stats|you|search)$/.test(tb))setTimeout(function(){go(tb)},1500);
}catch(err){console.warn("pro22",err)}})();