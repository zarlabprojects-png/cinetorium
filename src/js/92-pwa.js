/* ===== PWA: ইনস্টল বাটন, অফলাইন, নেটিভ-অ্যাপ আচরণ ===== */
var dip=null,STAND=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
var IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dip=e});
window.addEventListener("appinstalled",function(){dip=null;STAND=true;ctPing(1);var ps=$("pwaS");if(ps)ps.hidden=true;side();toast(tx("installed"))});
document.addEventListener("click",function(e){
  if(!e.target.closest("#pwaB,#pwaS"))return;
  document.body.classList.remove("open");
  if(dip){var p=dip;dip=null;try{p.prompt();if(p.userChoice)p.userChoice.then(function(r){if(r&&r.outcome==="accepted")toast(tx("installing"))})}catch(x){}return}
  var h=IOS?tx("iosHelp"):tx("andHelp");
  dlg('<h3>'+tx("install")+'</h3><div class="pn" id="pn" style="border:0;margin:0;padding:0">'+h+'<p class="m">'+tx("afterInst")+'</p></div><div class="fld" style="justify-content:flex-end"><button class="pill" data-act="dclose">'+tx("close")+'</button></div>');
});
window.addEventListener("offline",function(){toast(tx("offline"))});
window.addEventListener("online",function(){toast(tx("online"))});
function syncTheme(){var m=$("tc");if(m)m.content=getComputedStyle(document.body).backgroundColor||"#07080c"}
/* ব্যাক বাটন: ভিডিও থেকে ফেরা, ডায়ালগ/মেনু বন্ধ করা */
window.addEventListener("popstate",function(){
  if(skipPop){skipPop=false;return}
  if(!inW)return;
  if(PX&&PX.locked){try{history.pushState({cw:1},"")}catch(e){}toast(tx("lockBack"));return}
  var _pl=$("pl");if(_pl&&_pl.classList.contains("psf")){_pl.classList.remove("psf");document.body.classList.remove("psfo");try{history.pushState({cw:1},"")}catch(e){}return}
  if($("dlg").classList.contains("open")||document.body.classList.contains("open")){closeDlg();document.body.classList.remove("open");try{history.pushState({cw:1},"")}catch(e){}return}
  closeWatch(true);
});
document.addEventListener("contextmenu",function(e){if(!e.target.closest("input,textarea"))e.preventDefault()});
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){var hadCtl=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",function(){if(!hadCtl||$("upd"))return;var b=document.createElement("div");b.id="upd";b.innerHTML="<span>"+tx("updMsg")+"</span><button type=\"button\">"+tx("updBtn")+"</button>";b.querySelector("button").onclick=function(){location.reload()};document.body.appendChild(b)});window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}

function applyStatic(){
  document.documentElement.lang=LANG;var i,e=document.querySelectorAll("[data-ia]");
  for(i=0;i<e.length;i++)e[i].setAttribute("aria-label",tx(e[i].getAttribute("data-ia")));
  e=document.querySelectorAll("[data-iph]");for(i=0;i<e.length;i++)e[i].setAttribute("placeholder",tx(e[i].getAttribute("data-iph")));
  e=document.querySelectorAll("[data-lang]");for(i=0;i<e.length;i++){var on=e[i].getAttribute("data-lang")===LANG;e[i].classList.toggle("on",on);e[i].setAttribute("aria-pressed",on?"true":"false")}
}
var tb=document.createElement("button");tb.id="topB";tb.setAttribute("aria-label","Top");tb.innerHTML=ic("up");document.body.appendChild(tb);
tb.onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};
window.addEventListener("scroll",function(){tb.classList.toggle("show",window.scrollY>600)},{passive:true});

var ac0="violet";try{ac0=localStorage.getItem("cinetorium_ac")||"violet"}catch(e){}
document.documentElement.dataset.ac=ac0;
applyStatic();render();syncTheme();
function srvBar(on){var b=$("srvbar");if(!on){if(b)b.remove();return}if(b)return;b=document.createElement("div");b.id="srvbar";b.setAttribute("role","status");b.style.cssText="position:fixed;left:50%;transform:translateX(-50%);top:calc(10px + env(safe-area-inset-top,0px));z-index:9999;max-width:calc(100vw - 24px);display:flex;gap:10px;align-items:center;background:#222;color:#fff;padding:9px 10px 9px 14px;border-radius:999px;font:500 13px/1.3 system-ui,'Hind Siliguri',sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.35)";b.innerHTML='<span>'+esc(VIDEOS.length?tx("srvDown"):tx("srvDown0"))+'</span><button type="button" style="border:0;border-radius:999px;background:#fff;color:#000;padding:6px 12px;font:600 12px system-ui,sans-serif;cursor:pointer">'+esc(tx("retry"))+'</button>';b.querySelector("button").onclick=function(){srvBar(false);loadList(0)};document.body.appendChild(b)}
function loadList(n){if(!API_URL)return;var pre=n===0&&window.__ctPre;window.__ctPre=null;((ADMIN&&PW)?api({action:"adminlist",pw:PW}):(pre||fetch(API_URL+(API_URL.indexOf("?")<0?"?":"&")+"action=list").then(function(r){return r.json()}))).then(function(j){if(!j||!j.ok)throw 0;var nj=JSON.stringify(j.items),same=!LOADING&&nj===window.__lsig;if(window.__lsig===undefined&&!LOADING)same=nj===JSON.stringify(VIDEOS);window.__lsig=nj;VIDEOS=j.items;if(window.__an)window.__an(j.an);LOADING=false;if(!same)cacheV();srvBar(false);if(!S.seen)S.seen=Date.now();if(!same&&!cur&&!$("dlg").classList.contains("open"))render();openHash()}).catch(function(){srvBar(true);if(LOADING&&n>=4){LOADING=false;if(!cur)render()}if(n<4)setTimeout(function(){loadList(n+1)},10000*(n+1))})}
loadList(0);
window.addEventListener("online",function(){loadList(0)});
if(API_URL)setTimeout(gLoad,0);
function importPl(){var m=/^#pl=([^&]*)&i=([\w,-]+)$/.exec(location.hash||"");if(!m)return false;var l=m[2].split(",").filter(function(x){return find(x)}).slice(0,100);if(!l.length)return false;var n="";try{n=decodeURIComponent(m[1])}catch(e){n=m[1]}n=n.slice(0,60)||"Playlist";var k=l.join(","),p=S.pl.filter(function(q){return q.sh===k})[0];if(!p){p={id:uid(),n:n,items:l,sh:k};S.pl.push(p);save();toast(tx("plImp"))}try{history.replaceState(history.state,"",location.pathname+location.search)}catch(e){}V.tab="pl:"+p.id;render();side();return true}
function openHash(){if(importPl())return;var y=/^#yt=([\w-]{11})$/.exec(location.hash||"");if(y&&!cur&&!YT.cur){ytOpenLink(y[1]);return}var m=/^#v=([\w-]+)/.exec(location.hash||"");if(m&&find(m[1])&&!cur){var tm=/[&?]t=(\d{1,6})/.exec(location.hash||"");pendT=tm?+tm[1]:null;watch(m[1])}}
openHash();
