/* ===== v54: শেয়ার-টার্গেট, ঘোষণা বার, পুশ নোটিফিকেশন ===== */
(function(){try{
D("annBtn","Announcement","ঘোষণা");
D("annT","Announcement bar","ঘোষণা বার");
D("annM","Message (shown on top of everyone's home)","বার্তা (সবার হোমের ওপরে দেখাবে)");
D("annU","Link (optional, https://…)","লিংক (ঐচ্ছিক, https://…)");
D("annRm","Remove","সরান");
D("annSv","Publish","প্রকাশ করুন");
D("annOk","Announcement updated","ঘোষণা হালনাগাদ হয়েছে");
D("annOpen","Open","খুলুন");
D("annX","Dismiss","বন্ধ করুন");
D("pushT","Notifications","নোটিফিকেশন");
D("pushD","Get alerts for new videos","নতুন ভিডিওর খবর পান");
D("pushIos","Notifications: on iPhone, first use Share › Add to Home Screen","নোটিফিকেশন: iPhone-এ আগে Share › Add to Home Screen করুন");
D("pushOnT","Notifications on","নোটিফিকেশন চালু");
D("pushOffT","Notifications off","নোটিফিকেশন বন্ধ");
D("pushDenied","Notifications are blocked in browser settings","ব্রাউজারের সেটিংয়ে নোটিফিকেশন ব্লক করা আছে");
D("pushFail","Could not set up notifications","নোটিফিকেশন চালু করা যায়নি");
D("pushBtn","Notify everyone","সবাইকে নোটিফাই");
D("pushHint","Pick a video to announce to everyone who turned notifications on.","যাঁরা নোটিফিকেশন চালু করেছেন, তাঁদের কোন ভিডিওর খবর পাঠাবেন বাছুন।");
D("pushMsg","Extra line (optional)","অতিরিক্ত লাইন (ঐচ্ছিক)");
D("pushSending","Sending…","পাঠানো হচ্ছে…");
D("pushDone","Done. Delivered:","শেষ। পৌঁছেছে:");
D("pushFailN","failed:","ব্যর্থ:");
D("pushAuth","Wrong password or admin is locked","পাসওয়ার্ড ভুল বা অ্যাডমিন লক");
D("pushSetup","Push is not set up on the server yet (see README v54)","সার্ভারে পুশ এখনও সেটআপ হয়নি (README v54 দেখুন)");
D("pushClose","Close","বন্ধ");
var $$=function(i){return document.getElementById(i)};
function ub64(s){s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
var ST54={textContent:""};

/* ১) শেয়ার-টার্গেট: অন্য অ্যাপ থেকে লিংক শেয়ার করলে Cinetorium-এ খোলে */
(function(){
  var q=new URLSearchParams(location.search);
  if(!(q.has("url")||q.has("text")||q.has("title")))return;
  var txt=[q.get("url"),q.get("text"),q.get("title")].filter(Boolean).join(" ");
  try{history.replaceState(null,"",location.pathname+location.hash)}catch(e){}
  var y=/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^\s]*&)?v=|shorts\/|embed\/|live\/)|music\.youtube\.com\/watch\?(?:[^\s]*&)?v=)([\w-]{11})/.exec(txt);
  if(y){setTimeout(function(){ytOpenLink(y[1])},900);return}
  var o=/\/v\/([\w-]{10,})|#v=([\w-]{10,})/.exec(txt);
  if(o){var id=o[1]||o[2],n=0,iv=setInterval(function(){if(find(id)){clearInterval(iv);watch(id)}else if(++n>40)clearInterval(iv)},250);return}
  var t=txt.replace(/https?:\/\/\S+/g," ").replace(/\s+/g," ").trim().slice(0,100);
  if(t)setTimeout(function(){doSearch(t)},900);
})();

/* ২) ঘোষণা বার */
var AN=jget("ct_an_c",null);
function anSafe(u){return /^https?:\/\//i.test(u||"")||/^#v=[\w-]+/.test(u||"")}
function anPaint(){
  var host=$$("mainc"),bar=$$("an54"),a=AN;
  if(!host)return;
  if(!a||!a.m||String(lsg("ct_an_x",""))===String(a.t)){if(bar)bar.remove();return}
  if(!bar){bar=document.createElement("div");bar.id="an54";bar.setAttribute("role","status")}
  var h='<span class="at">'+esc(a.m)+'</span>'+(a.u&&anSafe(a.u)?'<a href="'+esc(a.u)+'"'+(/^#/.test(a.u)?'':' target="_blank" rel="noopener"')+'>'+tx("annOpen")+'</a>':'')+'<button type="button" aria-label="'+esc(tx("annX"))+'">'+ic("x")+'</button>';
  if(bar.dataset.k!==h){bar.innerHTML=h;bar.dataset.k=h;bar.querySelector("button").onclick=function(){lss("ct_an_x",String(a.t));anPaint()}}
  if(host.firstChild!==bar)host.insertBefore(bar,host.firstChild);
}
window.__an=function(a){AN=(a&&a.m)?a:null;try{lss("ct_an_c",AN?JSON.stringify(AN):"")}catch(e){}anPaint()};
if($$("mainc")){new MutationObserver(function(){var h=$$("mainc");if(AN&&h&&h.firstChild&&h.firstChild.id!=="an54")anPaint();else if(!AN&&$$("an54"))anPaint()}).observe($$("mainc"),{childList:true});}
anPaint();
function annDlg(){
  var a=AN||{};
  dlg('<h3>'+tx("annT")+'</h3><label class="m" for="an_m">'+tx("annM")+'</label><textarea class="pwi" id="an_m" rows="3" maxlength="200" style="width:100%">'+esc(a.m||"")+'</textarea><label class="m" for="an_u">'+tx("annU")+'</label><input class="pwi" id="an_u" type="text" style="width:100%" value="'+esc(a.u||"")+'" placeholder="https://…"><div class="fld" style="justify-content:flex-end;margin-top:14px"><button class="pill" data-act="dclose">'+tx("cancel")+'</button><button class="pill" id="an_rm">'+tx("annRm")+'</button><button class="pill sub" id="an_sv">'+tx("annSv")+'</button></div>');
  function go2(m,u){api({action:"announce",pw:PW,m:m,u:u}).then(function(j){if(!j.ok){toast(tx("saveFail"));return}window.__an(j.an);closeDlg();toast(tx("annOk"))}).catch(function(){toast(tx("saveFail"))})}
  $$("an_sv").onclick=function(){go2($$("an_m").value.trim().slice(0,200),$$("an_u").value.trim().slice(0,300))};
  $$("an_rm").onclick=function(){go2("","")};
}

/* স্টোরেজ ড্রাইভ পুল (v75) */
D("stBtn","Storage","স্টোরেজ");D("stDrT","Storage drives","স্টোরেজ ড্রাইভ");D("stDrDone","Drive list saved","ড্রাইভ তালিকা সেভ হয়েছে");D("stInfo","Uploads go to the first drive with free space. When it is nearly full, the next drive is used automatically.","আপলোড প্রথম ফাঁকা ড্রাইভে যায়। সেটি প্রায় ভরে গেলে পরের ড্রাইভে নিজে থেকে চলে যায়।");D("stMain","Main drive","মূল ড্রাইভ");D("stN","Drive","ড্রাইভ");D("stFull","Full","ভরে গেছে");D("stErr","Cannot reach","সংযোগ হয়নি");D("stAdd","Add drives","ড্রাইভ যোগ করুন");D("stPh","Paste extra drive Web App links (…/exec), one per line","অতিরিক্ত ড্রাইভের Web App লিংক বসান (…/exec), প্রতি লাইনে একটি");D("stRm","Remove","সরান");D("stBad","No valid Web App link found","সঠিক Web App লিংক পাওয়া যায়নি");D("poolFull","All drives are full. Add another drive.","সব ড্রাইভ ভরে গেছে। আরেকটি ড্রাইভ যোগ করুন।");D("stTotal","Total free for uploads","আপলোডের জন্য মোট ফাঁকা");D("stLoad","Checking drives…","ড্রাইভ যাচাই হচ্ছে…");
function storageDlg(){
  var NODE_RE=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/,GB=1073741824,cur2=[];
  dlg('<h3>'+tx("stDrT")+'</h3><p class="m">'+tx("stInfo")+'</p><div id="stList" class="m">'+tx("stLoad")+'</div><label class="m" for="st_u">'+tx("stAdd")+'</label><textarea class="pwi" id="st_u" rows="3" style="width:100%" placeholder="'+esc(tx("stPh"))+'"></textarea><div class="fld" style="justify-content:flex-end;margin-top:14px"><button class="pill" data-act="dclose">'+tx("close")+'</button><button class="pill sub" id="st_sv">'+tx("stAdd")+'</button></div>');
  function gb(n){return(n/GB).toFixed(1)}
  function paint(ds){
    cur2=ds.slice(1).map(function(d){return d.u});var tot=0;
    var h=ds.map(function(d,i){
      var fr=poolFree(d),full=d.ok&&fr===0,pct=d.limit?Math.min(100,Math.round(d.used*100/d.limit)):0;tot+=(d.ok&&isFinite(fr))?fr:0;
      return'<div style="margin-bottom:4px"><b>'+(i?tx("stN")+" "+(i+1):tx("stMain"))+'</b> · '+(d.ok?gb(d.used)+" / "+gb(d.limit)+" GB":tx("stErr"))+(full?' · <span style="color:#e5484d">'+tx("stFull")+'</span>':'')+(i?' <button class="pill" data-i="'+(i-1)+'" type="button">'+tx("stRm")+'</button>':'')
        +'</div><div style="height:6px;border-radius:6px;background:var(--chip);overflow:hidden;margin:0 0 12px"><i style="display:block;height:100%;width:'+pct+'%;background:'+(full||!d.ok?'#e5484d':'var(--ac1)')+'"></i></div>'}).join("");
    $$("stList").innerHTML=h+'<p>'+tx("stTotal")+': <b>'+gb(tot)+' GB</b></p>'}
  function load(){poolLoad().then(paint).catch(function(){$$("stList").textContent=tx("saveFail")})}
  function save(list){return api({action:"drives",pw:PW,drives:list}).then(function(j){if(!j||!j.ok)throw 0;return j.drives})}
  $$("stList").onclick=function(e){var b=e.target.closest("button[data-i]");if(!b)return;var l=cur2.slice();l.splice(+b.dataset.i,1);save(l).then(function(){toast(tx("stDrDone"));load()}).catch(function(){toast(tx("saveFail"))})};
  $$("st_sv").onclick=function(){
    var add=($$("st_u").value||"").split(/[\s,]+/).filter(function(u){return NODE_RE.test(u)});
    if(!add.length){toast(tx("stBad"));return}
    save(cur2.concat(add)).then(function(){$$("st_u").value="";toast(tx("stDrDone"));$$("stList").textContent=tx("stLoad");load()}).catch(function(){toast(tx("saveFail"))})};
  load();
}

/* ৩) পুশ নোটিফিকেশন */
var PUSH_OK=("serviceWorker" in navigator)&&("PushManager" in window)&&("Notification" in window)&&/^https?:$/.test(location.protocol);
var IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function pushSync(){var el=$$("pushRow");if(!el||!PUSH_OK)return;
  navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(sb){el.classList.toggle("on",!!sb&&Notification.permission==="granted")}).catch(function(){})}
window.__pushRow=function(){
  if(PUSH_OK){setTimeout(pushSync,60);return'<button class="chk'+(lsg("ct_push","0")==="1"?' on':'')+'" id="pushRow" data-act="push"><i>'+ic("chk")+'</i><span>'+tx("pushT")+' <small style="opacity:.65">· '+tx("pushD")+'</small></span></button>'}
  if(IOS)return'<div class="m" style="font-size:13px;padding:6px 0">'+tx("pushIos")+'</div>';
  return""};
function pushPost(o){return fetch("/push/sub",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(o)})}
function pushToggle(b){
  navigator.serviceWorker.ready.then(function(reg){return reg.pushManager.getSubscription().then(function(sb){
    if(sb){var ep=sb.endpoint;return sb.unsubscribe().then(function(){pushPost({endpoint:ep,off:1}).catch(function(){});lss("ct_push","0");b.classList.remove("on");toast(tx("pushOffT"))})}
    return Notification.requestPermission().then(function(p){
      if(p!=="granted"){toast(tx("pushDenied"));return}
      return fetch("/push/key").then(function(r){return r.json()}).then(function(j){if(!j||!j.key)throw 0;return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:ub64(j.key)})})
        .then(function(s){return pushPost({endpoint:s.endpoint}).then(function(r){if(!r.ok)throw 0;lss("ct_push","1");b.classList.add("on");toast(tx("pushOnT"))})})
    })})}).catch(function(){toast(tx("pushFail"))});
}
function pushDlg(){
  var l=VIDEOS.slice().sort(function(a,b){return(b.d||0)-(a.d||0)}).filter(function(v){return!v.pa||v.pa<=Date.now()}).slice(0,8);
  dlg('<h3>'+tx("pushBtn")+'</h3><p class="m" style="margin:0 0 10px">'+tx("pushHint")+'</p><label class="m" for="ps_b">'+tx("pushMsg")+'</label><input class="pwi" id="ps_b" type="text" maxlength="100" style="width:100%;margin-bottom:10px">'
    +l.map(function(v){return'<button class="nav" data-psid="'+esc(v.id)+'" style="height:auto;min-height:44px;padding:8px 14px"><span style="overflow-wrap:anywhere">'+esc(v.t)+'</span></button>'}).join("")
    +'<div class="m" id="ps_st" role="status" style="margin-top:10px"></div><div class="fld" style="justify-content:flex-end;margin-top:12px"><button class="pill" data-act="dclose">'+tx("pushClose")+'</button></div>');
}
function pushSend(id,extra,st,done){
  var v=find(id);if(!v)return;
  var body={pw:PW,id:id,t:v.t,th:v.th||id,b:extra||""},sent=0,fail=0;
  st(tx("pushSending"));
  (function step(c){
    fetch("/push/send",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(Object.assign({cursor:c||""},body))}).then(function(r){return r.json()}).then(function(j){
      if(!j.ok){st(j.error==="auth"||j.error==="locked"?tx("pushAuth"):(j.error==="setup"||j.error==="nokv")?tx("pushSetup"):tx("pushFail"));return}
      sent+=j.sent;fail+=j.failed+0;
      if(j.next){st(tx("pushSending")+" "+sent);step(j.next)}else{st(tx("pushDone")+" "+sent+" · "+tx("pushFailN")+" "+fail);if(done)done()}
    }).catch(function(){st(tx("pushFail"))});
  })("");
}
function pushRun(id){pushSend(id,($$("ps_b")&&$$("ps_b").value||"").trim().slice(0,100),function(t){var e=$$("ps_st");if(e)e.textContent=t})}

/* v55: আপলোড শেষে "নোটিফাই করবেন?" */
D("upAsk1","Video uploaded. Notify subscribers?","ভিডিও আপলোড হয়েছে। সবাইকে নোটিফাই করবেন?");
D("upAskN","new videos added. Notify subscribers?","টি নতুন ভিডিও যোগ হয়েছে। সবাইকে নোটিফাই করবেন?");
D("upAskGo","Notify","নোটিফাই");
D("upMany","new videos","টি নতুন ভিডিও");
var UPQ=[],ASKED=null;
window.__upDone=function(items){(items||[]).forEach(function(v){if(v&&v.id&&!v.pa&&!UPQ.some(function(x){return x.id===v.id}))UPQ.push(v)})};
window.__upEnd=function(){
  if(!UPQ.length||!ADMIN)return;
  var q=UPQ.slice();UPQ=[];
  (ASKED||(ASKED=fetch("/push/key").then(function(r){return r.json()}).then(function(j){return!!(j&&j.ok)}).catch(function(){return false}))).then(function(ok){
    if(!ok)return;
    var old=$$("ask55");if(old)old.remove();
    var el=document.createElement("div");el.id="ask55";el.setAttribute("role","status");
    el.innerHTML='<span class="at">'+(q.length>1?q.length+" "+tx("upAskN"):tx("upAsk1"))+'</span><button type="button" class="go">'+tx("upAskGo")+'</button><button type="button" class="x" aria-label="'+esc(tx("annX"))+'">'+ic("x")+'</button>';
    document.body.appendChild(el);
    el.querySelector(".x").onclick=function(){el.remove()};
    el.querySelector(".go").onclick=function(){
      var at=el.querySelector(".at"),g=el.querySelector(".go");g.disabled=true;
      pushSend(q[q.length-1].id,q.length>1?q.length+" "+tx("upMany"):"",function(t){at.textContent=t},function(){setTimeout(function(){el.remove()},3000)});
    };
  });
};
ST54.textContent=0;

/* v55: ক্যাপশন স্টাইল (সাইজ, রং, ব্যাকগ্রাউন্ড) */
D("capT","Captions","ক্যাপশন");
D("capSize","Size","সাইজ");
D("capCol","Text color","লেখার রং");
D("capBg","Background","ব্যাকগ্রাউন্ড");
D("capDim","Dim","ম্লান");
D("capSolid","Solid","গাঢ়");
D("capNone","None","নেই");
D("capSample","Sample caption · নমুনা ক্যাপশন","Sample caption · নমুনা ক্যাপশন");
var CS=jget("ct_capst",null)||{};
var CCOL=["#ffffff","#ffe14d","#7df9ff","#8cff8c"],CBG=[["rgba(0,0,0,.72)","capDim"],["#000000","capSolid"],["transparent","capNone"]];
function capApply(){
  var r=document.documentElement.style,c=CCOL.indexOf(CS.c)>=0?CS.c:CCOL[0],b=CBG.some(function(x){return x[0]===CS.b})?CS.b:CBG[0][0];
  r.setProperty("--cc",c);r.setProperty("--cb",b);r.setProperty("--cs",b==="transparent"?"0 1px 3px #000,0 0 8px #000,0 0 2px #000":"none");
}
capApply();
window.__capRow=function(){
  var zi=CAP.zi,c=CCOL.indexOf(CS.c)>=0?CS.c:CCOL[0],b=CBG.some(function(x){return x[0]===CS.b})?CS.b:CBG[0][0];
  function R(l,k){return'<div class="sr"><div class="sl"><b>'+l+'</b></div><div class="sk">'+k+'</div></div>'}
  return R(tx("capSize"),'<div class="seg">'+["S","M","L","XL"].map(function(n,i){return'<button data-cs="z" data-v="'+i+'" class="'+(zi===i?'on':'')+'">'+n+'</button>'}).join("")+'</div>')
   +R(tx("capCol"),'<div class="swt">'+CCOL.map(function(x){return'<button data-cs="c" data-v="'+x+'" class="'+(c===x?'on':'')+'" style="--sw:'+x+'" aria-label="'+x+'"></button>'}).join("")+'</div>')
   +R(tx("capBg"),'<div class="seg">'+CBG.map(function(x){return'<button data-cs="b" data-v="'+x[0]+'" class="'+(b===x[0]?'on':'')+'">'+tx(x[1])+'</button>'}).join("")+'</div>')
   +'<div class="cappv" style="--cz:'+(CZ[zi]||1)+'"><span>'+tx("capSample")+'</span></div>'};
ST54.textContent=0;
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-cs]");if(!t)return;
  var k=t.dataset.cs,v=t.dataset.v;
  if(k==="z"){CAP.zi=+v;lss("cinetorium_cz",String(CAP.zi));capBtn()}
  else{CS[k]=v;lss("ct_capst",JSON.stringify(CS));capApply()}
  openSettings();
});
document.addEventListener("click",function(e){
  var t=e.target.closest&&e.target.closest("[data-act='push'],[data-act='announce'],[data-act='storage'],[data-act='pushsend'],[data-psid]");if(!t)return;
  if(t.dataset.psid){pushRun(t.dataset.psid);return}
  var a=t.dataset.act;
  if(a==="push")pushToggle(t);else if(a==="announce"&&ADMIN)annDlg();else if(a==="storage"&&ADMIN)storageDlg();else if(a==="pushsend"&&ADMIN)pushDlg();
});
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",function(e){var d=e.data||{};if(d.ct==="open"&&/^[\w-]+$/.test(d.id||"")){location.hash="#v="+d.id;if(find(d.id)&&!cur)watch(d.id)}});
