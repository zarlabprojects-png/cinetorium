/* ===== YouTube সেকশন: নিজের সার্চ/তালিকা, অফিশিয়াল YouTube প্লেয়ারে প্লে ===== */
var YTK="cinetorium_ytq";
D("yt","YouTube","YouTube");D("ytPh","Search YouTube or paste a link","YouTube-এ সার্চ করুন বা লিংক পেস্ট করুন");D("ytGo","Search","সার্চ");
D("ytPop","Popular now","এখন জনপ্রিয়");D("ytRes","Results for","ফলাফল:");D("ytRel","Relevance","প্রাসঙ্গিক");D("ytNew","Newest","নতুন");D("ytTop","Most viewed","বেশি দেখা");
D("ytMore","Load more","আরও দেখুন");D("ytLoading","Loading…","লোড হচ্ছে…");D("ytNone","No YouTube results","YouTube-এ কিছু পাওয়া যায়নি");
D("ytNoKey","YouTube search is unavailable right now","এই মুহূর্তে YouTube সার্চ পাওয়া যাচ্ছে না");
D("ytNoKeyT","You can still paste any YouTube link above to play it.","তবু উপরে যেকোনো YouTube লিংক পেস্ট করলে ভিডিও চলবে।");
D("ytQuota","Today’s YouTube search limit is reached","আজকের YouTube সার্চ সীমা শেষ");D("ytQuotaT","Try again tomorrow, or paste a YouTube link to play it directly.","কাল আবার চেষ্টা করুন, অথবা সরাসরি YouTube লিংক পেস্ট করে চালান।");
D("ytErr","Couldn’t load YouTube results","YouTube ফলাফল আনা যায়নি");D("ytErrT","Check your connection and try again.","ইন্টারনেট দেখে আবার চেষ্টা করুন।");
D("ytBad","That doesn’t look like a YouTube video link","এটি YouTube ভিডিও লিংক মনে হচ্ছে না");
D("ytOpen","Open on YouTube","YouTube-এ খুলুন");D("ytUp","Up next","এরপর");D("ytVideo","YouTube video","YouTube ভিডিও");
function ytRecent(){try{return JSON.parse(lsg(YTK,"[]"))||[]}catch(e){return[]}}
function ytRecAdd(q){var r=ytRecent().filter(function(x){return x!==q});r.unshift(q);lss(YTK,JSON.stringify(r.slice(0,8)))}
function ytSugShow(){var el=$("ytsug"),inp=$("ytq");if(!el||!inp)return;
  var t=inp.value.trim().toLowerCase(),r=ytRecent().map(function(q,i){return{q:q,i:i}}).filter(function(o){return!t||o.q.toLowerCase().indexOf(t)>=0});
  if(!r.length){el.classList.remove("on");el.innerHTML="";return}
  el.innerHTML='<div class="sl sh"><span>'+tx("recent")+'</span><button type="button" class="sclr" data-act="clearsrch">'+tx("clearAll")+'</button></div>'+r.map(function(o){return'<div class="srow"><button type="button" data-ytq="'+esc(o.q)+'">'+ic("hist")+'<span>'+esc(o.q)+'</span></button><button type="button" class="sx" data-yrq="'+o.i+'" aria-label="'+esc(tx("rmSrch"))+'">'+ic("x")+'</button></div>'}).join("");
  el.classList.add("on")}
function ytSugHide(){var el=$("ytsug");if(el){el.classList.remove("on");el.innerHTML=""}}
function ytParse(x){var m=/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|embed\/|shorts\/|live\/|v\/))([\w-]{11})/.exec(String(x||"").trim());return m?m[1]:""}
function ytViews(n){if(!n)return"";var f;try{f=new Intl.NumberFormat(LANG==="bn"?"bn":"en",{notation:"compact"}).format(n)}catch(e){f=String(n)}return LANG==="bn"?f+" বার দেখা":f+" views"}
function ytMeta(it){return[it.ch||"YouTube",ytViews(it.v),it.d?ago(it.d):""].filter(Boolean).join(" • ")}
function ytImg(id){return'<img loading="lazy" decoding="async" alt="" referrerpolicy="no-referrer" src="https://i.ytimg.com/vi/'+esc(id)+'/hqdefault.jpg">'}
function ytCard(it,i){return'<div class="card" tabindex="0" role="button" data-yt="'+esc(it.id)+'" style="--i:'+Math.min(i||0,14)+'"><div class="th">'+ytImg(it.id)+(it.dur?'<span class="dur">'+fmtT(it.dur)+'</span>':'')+PB+'</div><div class="ci">'+avt({c:it.ch||"YouTube"},"sm")+'<div class="tx"><div class="t">'+esc(it.t)+'</div><div class="m">'+esc(ytMeta(it))+'</div></div></div></div>'}
function ytSkel(){var h="";for(var i=0;i<6;i++)h+='<div class="card ytsk"><div class="th"></div><div class="ln" style="width:88%"></div><div class="ln" style="width:55%"></div></div>';return'<div class="grid">'+h+'</div>'}
function ytRes(){
  if(YT.err){var k=YT.err==="nokey"||YT.err==="noApi"?"ytNoKey":(YT.err==="quotaExceeded"||YT.err==="rateLimitExceeded"?"ytQuota":"ytErr");
    return'<div class="ytmsg"><b>'+tx(k)+'</b>'+tx(k==="ytNoKey"?"ytNoKeyT":k==="ytQuota"?"ytQuotaT":"ytErrT")+'</div>'}
  var h='<div class="yth">'+(YT.q?tx("ytRes")+' “'+esc(YT.q)+'”':tx("ytPop"))+'</div>';
  if(!YT.items.length)return h+(YT.busy||!YT.loaded?ytSkel():emptyHtml(tx("ytNone"),tx("tryOther")));
  h+='<div class="grid">'+YT.items.map(ytCard).join("")+'</div>';
  if(YT.tok)h+='<div class="ytmore"><button class="pill" data-act="ytmore"'+(YT.busy?' disabled':'')+'>'+(YT.busy?tx("ytLoading"):tx("ytMore"))+'</button></div>';
  return h}
function ytPaint(){var el=$("ytres");if(el)el.innerHTML=ytRes()}
function vYt(){
  var so=[["relevance","ytRel"],["date","ytNew"],["viewCount","ytTop"]];
  setTimeout(ytEnsure,0);
  return header('<span class="ytl">'+ic("yt")+'YouTube</span>')
   +'<div class="ytw"><form class="ytf" id="ytf" autocomplete="off"><div class="fi">'+ic("srch")+'<input type="search" id="ytq" value="'+esc(YT.q)+'" placeholder="'+esc(tx("ytPh"))+'" aria-label="'+esc(tx("ytPh"))+'" enterkeyhint="search" autocomplete="off"><button type="submit" class="go">'+tx("ytGo")+'</button></div></form><div id="ytsug"></div></div>'
   +(YT.q?'<div class="ytc">'+so.map(function(o){return'<button class="chip'+(YT.order===o[0]?' on':'')+'" data-yts="'+o[0]+'">'+tx(o[1])+'</button>'}).join("")+'</div>':"")
   +'<div id="ytres">'+ytRes()+'</div>'}
function ytEnsure(){if(V.tab==="yt"&&!YT.loaded&&!YT.busy&&!YT.err)ytLoad()}
function ytLoad(more){
  if(!API_URL){YT.err="noApi";ytPaint();return}
  var gen=++YT.gen;YT.busy=true;YT.err="";ytPaint();
  var u=API_URL+"?action=yt&q="+encodeURIComponent(YT.q)+"&order="+YT.order+"&rg=BD"+(more&&YT.tok?"&pt="+encodeURIComponent(YT.tok):"");
  fetch(u).then(function(r){return r.json()}).then(function(j){
    if(gen!==YT.gen)return;YT.busy=false;
    if(!j||!j.ok){YT.err=(j&&j.error)||"yt";ytPaint();return}
    YT.items=more?YT.items.concat(j.items||[]):(j.items||[]);YT.tok=j.next||"";YT.loaded=true;ytPaint();
    if(YT.cur&&YT.list===undefined)YT.list=YT.items;
  }).catch(function(){if(gen!==YT.gen)return;YT.busy=false;YT.err="net";ytPaint()});
}
function ytSearch(q){
  q=String(q||"").trim();
  var id=ytParse(q);if(id){ytOpenLink(id);return}
  if(/^https?:\/\//i.test(q)){toast(tx("ytBad"));return}
  YT.gen++;YT.busy=false;YT.q=q;YT.items=[];YT.tok="";YT.loaded=false;YT.err="";YT.order=q?YT.order:"relevance";
  if(q)ytRecAdd(q);
  go("yt");
}
function ytOpenLink(id){
  var it={id:id,t:tx("ytVideo"),ch:"YouTube",d:0};watchYt(it,YT.items);
  try{fetch("https://www.youtube.com/oembed?format=json&url="+encodeURIComponent("https://www.youtube.com/watch?v="+id)).then(function(r){return r.json()}).then(function(j){
    if(j&&j.title&&YT.cur===it){it.t=j.title;it.ch=j.author_name||it.ch;$("mtt").textContent=it.t;document.title=it.t+" • Cinetorium";paintYt()}}).catch(function(){})}catch(e){}
}
function ytFind(id){var r=null;YT.items.concat(YT.list||[]).forEach(function(x){if(!r&&x.id===id)r=x});return r}
function ytPlay(id){var it=ytFind(id)||{id:id,t:tx("ytVideo"),ch:"YouTube",d:0};watchYt(it,YT.items.length?YT.items:YT.list)}
function ytEmbed(id){return"https://www.youtube.com/embed/"+encodeURIComponent(id)+"?autoplay=1&rel=0&playsinline=1&iv_load_policy=3&hl="+(LANG==="bn"?"bn":"en")}
function watchYt(it,list){
  var was=!!cur||!!YT.cur;
  if(pv){clearTimeout(vfb);pv.onerror=null;if(cur)posSet(cur.id,pv.currentTime);pv.dataset.id="";pv.pause();pv.removeAttribute("src");pv.load()}
  $("pl").classList.remove("nv","drv");cur=null;ctx=null;YT.cur=it;if(list)YT.list=list;
  $("pf").setAttribute("src",ytEmbed(it.id));
  var w=$("watch");w.hidden=false;w.classList.remove("mini");$("content").hidden=true;$("mtt").textContent=it.t;w.style.setProperty("--vh",hue(it.id));
  closeSug();document.body.classList.remove("open","sr");
  document.title=it.t+" • Cinetorium";paintYt();side();window.scrollTo(0,0);
  if(!was&&!inW){try{history.pushState({cw:1},"");inW=true}catch(e){}}
  try{if(location.hash!=="#yt="+it.id)history.replaceState(history.state,"","#yt="+it.id)}catch(e){}
}
function ytStep(d){var L=YT.list||[],i=-1;L.forEach(function(x,k){if(YT.cur&&x.id===YT.cur.id)i=k});var n=L[i+d];if(n)watchYt(n);else toast(tx("sugg"))}
function ytShare(){var it=YT.cur;if(!it)return;shareDlg(location.href.split("#")[0]+"#yt="+it.id,it.t)}
function paintYt(){
  var it=YT.cur;if(!it)return;var L=YT.list||[];
  $("wInfo").innerHTML='<div class="pctl"><button class="pill" data-act="prev">'+ic("prev")+'<span class="hm-d">'+tx("prev")+'</span></button><button class="pill" data-act="next">'+ic("next")+tx("next")+'</button><span class="sp"></span><button class="pill" data-act="theater">'+ic("theater")+'<span class="hm-d">'+tx("theater")+'</span></button><button class="pill" data-act="mini">'+ic("pip")+'<span class="hm-d">'+tx("miniP")+'</span></button><button class="pill" data-act="popup">'+ic("popout")+'<span class="hm-d">'+tx("popP")+'</span></button></div>'
   +'<h1 class="wt">'+esc(it.t)+'</h1>'
   +'<div class="bar"><div class="ch">'+avt({c:it.ch||"YouTube"},"lg")+'<div><b>'+esc(it.ch||"YouTube")+'</b></div></div><div class="acts"><a class="pill" href="https://www.youtube.com/watch?v='+esc(it.id)+'" target="_blank" rel="noopener">'+ic("yt")+'<span class="hm-d">'+tx("ytOpen")+'</span></a><button class="pill" data-act="ytshare">'+ic("share")+'<span class="hm-d">'+tx("share")+'</span></button></div></div>'
   +'<div class="desc"><div class="dh">'+[ytViews(it.v),it.d?ago(it.d):"",it.dur?fmtT(it.dur):""].filter(Boolean).map(function(x,i){return'<span>'+(i?'• ':'')+esc(x)+'</span>'}).join("")+'</div></div>';
  $("wRec").innerHTML=L.length?'<div class="rec-h"><span>'+tx("ytUp")+'</span></div>'+L.map(function(x){return'<div class="rec'+(x.id===it.id?' now':'')+'" tabindex="0" role="button" data-yt="'+esc(x.id)+'"><div class="th">'+ytImg(x.id)+PB+'</div><div><div class="t">'+esc(x.t)+'</div><div class="m">'+esc(ytMeta(x))+'</div></div></div>'}).join(""):"";
}
document.addEventListener("submit",function(e){if(e.target.id==="ytf"){e.preventDefault();var i=$("ytq");ytSearch(i?i.value:"")}});
document.addEventListener("focusin",function(e){if(e.target&&e.target.id==="ytq")ytSugShow()});
document.addEventListener("input",function(e){if(e.target&&e.target.id==="ytq")ytSugShow()});
document.addEventListener("mousedown",function(e){if(e.target.closest&&e.target.closest("#ytsug"))e.preventDefault()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&e.target&&e.target.id==="ytq")ytSugHide()});

function ytSite(){var u="https://www.youtube.com/";try{var w=window.open(u,"_blank","noopener");if(!w)location.href=u}catch(e){location.href=u}}
