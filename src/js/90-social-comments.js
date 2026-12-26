/* ===== v35: সবার জন্য ভিউ/লাইক, সাবটাইটেল, অ্যাডমিন অ্যানালিটিক্স ===== */
D("anTitle","Analytics","অ্যানালিটিক্স");D("anViews","Views","ভিউ");D("anLikes","Likes","লাইক");D("anToday","Today","আজ");D("anDaily","Last 14 days","গত ১৪ দিন");D("anTop","Top videos","জনপ্রিয় ভিডিও");D("anRep","Most reported","সবচেয়ে বেশি রিপোর্ট");D("anFail","Could not load analytics (redeploy Code.gs)","অ্যানালিটিক্স আনা যায়নি (Code.gs আবার ডিপ্লয় করুন)");D("anNone","No data yet","এখনো কোনো ডেটা নেই");
D("fSub","Subtitles (paste .srt/.vtt text or choose a file)","সাবটাইটেল (.srt/.vtt লেখা পেস্ট করুন বা ফাইল বাছুন)");D("fSubKeep","Leave empty to keep the current subtitles","ফাঁকা রাখলে আগের সাবটাইটেল থাকবে");D("fSubDel","Remove subtitles","সাবটাইটেল মুছুন");D("ccOn","Subtitles on","সাবটাইটেল চালু");D("ccOff","Subtitles off","সাবটাইটেল বন্ধ");D("fSubBig","File is too large (max 2 MB)","ফাইল অনেক বড় (সর্বোচ্চ ২ MB)");
var CID=(function(){var k="cinetorium_cid",v=lsg(k,"");if(!v){v=Math.random().toString(36).slice(2,12)+Date.now().toString(36);lss(k,v)}return v})();
function gPost(b){b.k=CID;try{fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(b)}).catch(function(){})}catch(e){}}
function gLoad(){fetch(API_URL+"?action=stats").then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.s){var gs=JSON.stringify(j.s),ch=gs!==window.__gsig;window.__gsig=gs;G=j.s;if(ch&&!cur&&!$("dlg").classList.contains("open"))render()}}).catch(function(){})}
function gView(id){if(!API_URL)return;var k="cinetorium_gv",o={};try{o=JSON.parse(lsg(k,"{}"))||{}}catch(e){}var now=Date.now();if(o[id]&&now-o[id]<18e5)return;o[id]=now;Object.keys(o).forEach(function(x){if(now-o[x]>864e5)delete o[x]});lss(k,JSON.stringify(o));var g=G[id]=G[id]||[0,0];g[0]++;gPost({action:"view",id:id})}
function gLike(id,on){if(!API_URL)return;var g=G[id]=G[id]||[0,0];g[1]=Math.max(0,g[1]+(on?1:-1));gPost({action:"like",id:id,d:on?1:-1})}
/* সাবটাইটেল */
var SUBS={},CAP={cues:[],on:lsg("cinetorium_cc","1")==="1",zi:(function(){var n=parseInt(lsg("cinetorium_cz","1"),10);return n>=0&&n<=3?n:1})(),id:null,i:-1},capInited=false,CZ=[.8,1,1.3,1.7];
function srtT(s){var m=/^(?:(\d+):)?(\d+):(\d+)[.,](\d{1,3})$/.exec(String(s).trim());if(!m)return NaN;return(+m[1]||0)*3600+(+m[2])*60+(+m[3])+(+((m[4]+"00").slice(0,3)))/1000}
function parseSubs(txt){var out=[];String(txt||"").replace(/^\uFEFF/,"").replace(/\r/g,"").split(/\n{2,}/).forEach(function(b){var ln=b.split("\n"),k=-1,i;for(i=0;i<ln.length;i++)if(ln[i].indexOf("-->")>=0){k=i;break}if(k<0)return;var p=ln[k].split("-->"),s=srtT(p[0]),e=srtT(String(p[1]).trim().split(/\s+/)[0]);if(isNaN(s)||isNaN(e))return;var t=ln.slice(k+1).join("\n").replace(/<[^>]+>/g,"").replace(/\{[^}]*\}/g,"").trim();if(t)out.push({s:s,e:e,t:t})});out.sort(function(a,b){return a.s-b.s});return out}
function parseTracks(txt){var t=String(txt||"").replace(/^\uFEFF/,"").replace(/\r/g,""),p=t.split(/^#lang:(.*)$/m),o=[],c;
  if(p[0].trim()){c=parseSubs(p[0]);if(c.length)o.push({n:"CC",c:c})}
  for(var i=1;i<p.length;i+=2){c=parseSubs(p[i+1]);if(c.length)o.push({n:String(p[i]||"").trim().slice(0,20)||"CC"+(o.length+1),c:c})}
  return o}
function capSet(tr){CAP.tr=tr||[];var pr=lsg("cinetorium_ct",""),k=0;CAP.tr.forEach(function(x,i){if(x.n===pr)k=i});CAP.ti=k;CAP.cues=CAP.tr[k]?CAP.tr[k].c:[]}
function capShow(t){var el=$("cap");if(!el||el.dataset.t===t)return;el.dataset.t=t;el.innerHTML=t?"<span>"+esc(t).replace(/\n/g,"<br>")+"</span>":""}
function capTick(){if(!CAP.on||!CAP.cues.length||!pv){capShow("");return}var t=pv.currentTime,c=CAP.cues[CAP.i];if(!c||t<c.s||t>=c.e){c=null;CAP.i=-1;for(var i=0;i<CAP.cues.length;i++){var q=CAP.cues[i];if(t>=q.s&&t<q.e){c=q;CAP.i=i;break}if(q.s>t)break}}capShow(c?c.t:"")}
function capBtn(){var b=$("vcc");if(b){b.classList.toggle("on",CAP.on);b.style.opacity=CAP.on?1:.55}var c=$("cap");if(c)c.style.setProperty("--cz",CZ[CAP.zi]||1)}
function capInit(){if(capInited||!$("vcc")||!pv)return;capInited=true;durInit();upnInit();smartInit();var c=document.createElement("div");c.id="cap";$("pl").appendChild(c);pv.addEventListener("timeupdate",capTick);pv.addEventListener("seeked",capTick);
  $("vcc").onclick=function(){var T=CAP.tr||[];if(T.length>1){if(!CAP.on){CAP.on=true;CAP.ti=0}else if(CAP.ti<T.length-1)CAP.ti++;else CAP.on=false;CAP.cues=T[CAP.ti]?T[CAP.ti].c:[];lss("cinetorium_cc",CAP.on?"1":"0");if(CAP.on)lss("cinetorium_ct",T[CAP.ti].n);capBtn();capTick();toast(CAP.on?"CC: "+T[CAP.ti].n:tx("ccOff"));return}CAP.on=!CAP.on;lss("cinetorium_cc",CAP.on?"1":"0");capBtn();capTick();toast(tx(CAP.on?"ccOn":"ccOff"))};
  $("vaa").onclick=function(){CAP.zi=(CAP.zi+1)%CZ.length;lss("cinetorium_cz",String(CAP.zi));if(!CAP.on){CAP.on=true;lss("cinetorium_cc","1")}capBtn();capTick()};
  capBtn()}
function capLoad(v){capInit();if(PX)PX.stop=null;upnHide();CAP.id=v.id;CAP.cues=[];CAP.tr=[];CAP.i=-1;capShow("");var has=!!v.sb&&!!API_URL,b1=$("vcc"),b2=$("vaa");if(b1)b1.style.display=has?"":"none";if(b2)b2.style.display=has?"":"none";if(!has)return;
  if(SUBS[v.id]){capSet(SUBS[v.id]);capBtn();return}
  fetch(API_URL+"?action=subs&id="+encodeURIComponent(v.id)).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok||!j.t)return;var c=parseTracks(j.t);SUBS[v.id]=c;if(CAP.id===v.id){capSet(c);capBtn()}}).catch(function(){})}
function subF(v){return'<label class="m" for="ev_sub">'+tx("fSub")+'</label><div class="m">'+tx("fSubHint")+'</div><textarea class="pwi" id="ev_sub" rows="3" style="width:100%" placeholder="'+esc(v.sb?tx("fSubKeep"):"")+'"></textarea><div class="fld"><input type="file" id="ev_subf" accept=".srt,.vtt,text/plain"></div>'+(v.sb?'<button class="chk" id="ev_subx" type="button" data-tg="1"><i>'+ic("chk")+'</i><span>'+tx("fSubDel")+'</span></button>':'')}
document.addEventListener("change",function(e){var t=e.target;if(!t||t.id!=="ev_subf"||!t.files||!t.files[0])return;var f=t.files[0];if(f.size>2e6){toast(tx("fSubBig"));t.value="";return}var r=new FileReader();r.onload=function(){var a=$("ev_sub");if(a){var lb=f.name.replace(/\.[^.]*$/,"").slice(0,20)||"CC",old=(a.value||"").replace(/\s+$/,"");a.value=(old?old+"\n\n":"")+"#lang:"+lb+"\n"+String(r.result||"");a.value=a.value.slice(0,48000)}};r.readAsText(f);t.value=""});
function capSave(id,t,del){if(!API_URL||(!String(t).trim()&&!del))return;api({action:"setsubs",pw:PW,id:id,t:del?"":String(t).slice(0,48000)}).then(function(j){if(!j.ok){toast(tx("saveFail"));return}var v=VIDEOS.filter(function(x){return x.id===id})[0];if(v){if(del)delete v.sb;else v.sb=1}cacheV();delete SUBS[id];if(cur&&cur.id===id){cur=find(id)||cur;capLoad(cur)}}).catch(function(){toast(tx("saveFail"))})}
/* অ্যাডমিন অ্যানালিটিক্স */
function showAnalytics(){
  if(!API_URL){toast(tx("anFail"));return}
  dlg('<h3>&#128202; '+tx("anTitle")+'</h3><p class="m">'+tx("ytLoading")+'</p>');
  api({action:"analytics",pw:PW}).then(function(j){
    if(!j.ok)throw 0;
    var mx=Math.max.apply(null,j.daily.map(function(d){return d[1]}).concat([1]));
    var bars=j.daily.map(function(d){return'<div class="anb" title="'+esc(d[0])+': '+d[1]+'"><i style="height:'+Math.max(3,Math.round(d[1]*100/mx))+'%"></i><span>'+esc(String(d[0]).slice(8))+'</span></div>'}).join("");
    var list=function(a,f){return a.length?a.map(function(r,i){var v=find(r[0]);return'<div class="anr"><span>'+(i+1)+'. '+esc(v?v.t:(r[1]||r[0]))+'</span><b>'+f(r)+'</b></div>'}).join(""):'<p class="m">'+tx("anNone")+'</p>'};
    dlg('<h3>&#128202; '+tx("anTitle")+'</h3><div class="ans"><div><b>'+j.tv+'</b><small>'+tx("anViews")+'</small></div><div><b>'+j.tl+'</b><small>'+tx("anLikes")+'</small></div><div><b>'+j.today+'</b><small>'+tx("anToday")+'</small></div></div>'+(j.users?'<div style="margin-top:12px">'+duHtml(j.users)+'</div>':'')
      +'<h4>'+tx("anDaily")+'</h4><div class="anc">'+bars+'</div>'
      +'<h4>'+tx("anTop")+'</h4>'+list(j.top,function(r){return r[2]+' &#128065; · '+r[3]+' &#9829;'})
      +(j.rep&&j.rep.length?'<h4>'+tx("anRep")+'</h4>'+list(j.rep,function(r){return r[2]}):'')
      +'<div class="fld" style="justify-content:flex-end;margin-top:12px"><button class="pill" data-act="dclose">'+tx("cancel")+'</button></div>');
  }).catch(function(){dlg('<h3>&#128202; '+tx("anTitle")+'</h3><p class="m">'+tx("anFail")+'</p><div class="fld" style="justify-content:flex-end"><button class="pill" data-act="dclose">'+tx("cancel")+'</button></div>')});
}

/* ===== v36: সবার জন্য মন্তব্য (মডারেশনসহ), ভিডিওর দৈর্ঘ্য ফিল্টার, ব্যাকআপ ===== */
D("cmSpam","This comment can't be posted (too many links, repeated or not allowed text)","এই মন্তব্য দেওয়া যাচ্ছে না (বেশি লিংক, বারবার একই লেখা বা নিষিদ্ধ শব্দ)");
D("srvDown","Can't reach the server. Showing saved videos.","সার্ভারে সংযোগ হচ্ছে না। সংরক্ষিত ভিডিও দেখানো হচ্ছে।");D("srvDown0","Can't reach the server. Try again in a moment.","সার্ভারে সংযোগ হচ্ছে না। একটু পরে আবার চেষ্টা করুন।");
D("dsave","Data saver","ডেটা সেভার");D("dsaveD","Lowest video quality, smaller thumbnails, no next-video preloading","সবচেয়ে কম কোয়ালিটি, ছোট থাম্বনেইল, পরের ভিডিও আগে লোড বন্ধ");D("dsOn","Data saver on","ডেটা সেভার চালু");D("dsOff","Data saver off","ডেটা সেভার বন্ধ");
D("plShare","Share","শেয়ার");D("plImp","Playlist saved","প্লেলিস্ট সেভ হয়েছে");D("plLink","Playlist link copied","প্লেলিস্টের লিংক কপি হয়েছে");
D("cmSlow","Please wait a few seconds before commenting again","একটু পরে আবার মন্তব্য করুন");
D("durAll","Any length","যেকোনো দৈর্ঘ্য");D("durS","Short (under 5 min)","ছোট (৫ মিনিটের কম)");D("durM","Medium (5–20 min)","মাঝারি (৫–২০ মিনিট)");D("durL","Long (over 20 min)","লম্বা (২০ মিনিটের বেশি)");D("durNone","No videos of this length yet","এই দৈর্ঘ্যের কোনো ভিডিও এখনো নেই");
D("durBtn","Detect video lengths","ভিডিওর দৈর্ঘ্য বের করুন");D("durScan","Checking lengths","দৈর্ঘ্য দেখা হচ্ছে");D("durDone","All video lengths are known","সব ভিডিওর দৈর্ঘ্য জানা আছে");D("durFin","Lengths saved","দৈর্ঘ্য সেভ হয়েছে");
D("bkBtn","Backup now","এখনই ব্যাকআপ");D("bkWait","Backing up…","ব্যাকআপ হচ্ছে…");D("bkOk","Backup saved to Drive","Drive-এ ব্যাকআপ সেভ হয়েছে");D("bkFail","Backup failed (redeploy Code.gs)","ব্যাকআপ হয়নি (Code.gs আবার ডিপ্লয় করুন)");
/* মন্তব্য */
var SC={};
function cmList(id){id=id||(cur&&cur.id);return API_URL?(SC[id]||[]):(S.cm[id]||[])}
function nhue(s){var x=0;s=String(s);for(var i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))%360;return x}
function cmTree(items){var tops=[],by={};(items||[]).forEach(function(x){var c={id:x.id,t:x.t,d:x.d,l:x.l||0,n:x.n,e:x.e?1:0,o:x.o?1:0,x:x.x,r:[]};by[c.id]=c;if(!x.p)tops.push(c)});(items||[]).forEach(function(x){if(x.p&&by[x.p]&&by[x.id])by[x.p].r.push(by[x.id])});return tops}
function cmLoad(v){if(!API_URL)return;var id=v.id;fetch(API_URL+"?action=comments&id="+encodeURIComponent(id)+"&k="+encodeURIComponent(CID)).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)return;SC[id]=cmTree(j.items);if(cur&&cur.id===id){var ci=$("cin");if(ci&&ci.value)paintCm();else paintWatch()}}).catch(function(){})}
function cmPost(txt,parent){
  var id=cur.id,arr=SC[id]=SC[id]||[],c={id:"t"+uid(),t:txt.slice(0,600),d:Date.now(),l:0,r:[],n:me(),o:1},host=null;
  if(parent){var f=findCm(parent);if(!f)return;host=f.c.r;host.push(c)}else{host=arr;arr.unshift(c)}
  replyTo=null;paintWatch();
  function undo(m){var i=host.indexOf(c);if(i>=0)host.splice(i,1);if(m)toast(m);if(cur&&cur.id===id)paintWatch()}
  fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"cpost",vid:id,p:parent||"",n:me(),t:c.t,k:CID})}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok)c.id=j.id;else undo(j&&j.error==="slow"?tx("cmSlow"):(j&&j.error==="links"||j&&j.error==="spam"||j&&j.error==="badword"||j&&j.error==="dup")?tx("cmSpam"):tx("saveFail"))}).catch(function(){undo(tx("saveFail"))});
}
/* দৈর্ঘ্য ফিল্টার */
function durF(l){var d=V.dur;if(!d)return l;return l.filter(function(v){var s=v.du;if(!s)return false;return d==="s"?s<300:d==="m"?(s>=300&&s<=1200):s>1200})}
function durHtml(){var n=0;all().forEach(function(v){if(v.du)n++});if(n<3)return"";var o=[["",tx("durAll")],["s",tx("durS")],["m",tx("durM")],["l",tx("durL")]];return'<div class="chips" style="position:static;padding-top:2px">'+o.map(function(x){return'<button class="chip'+((V.dur||"")===x[0]?' on':'')+'" data-dur="'+x[0]+'">&#9201; '+x[1]+'</button>'}).join("")+'</div>'}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest?e.target.closest("[data-dur]"):null;if(!b)return;V.dur=b.dataset.dur||"";render()});
function durSave(v,s){var x=VIDEOS.filter(function(y){return y.id===v.id})[0];if(x)x.du=s}
function durInit(){if(durInit.d)return;durInit.d=1;pv.addEventListener("loadedmetadata",function(){var v=cur;if(!v||!API_URL||v.du||pv.dataset.id!==v.id||!isFinite(pv.duration)||pv.duration<1)return;var s=Math.round(pv.duration);v.du=s;durSave(v,s);cacheV();gPost({action:"dur",id:v.id,s:s})})}
function scanDur(){
  if(!API_URL)return;var l=all().filter(function(v){return!v.du});if(!l.length){toast(tx("durDone"));return}
  var i=0,got=[];
  function flush(){if(!got.length)return;var part=got.splice(0,got.length);part.forEach(function(p){durSave({id:p[0]},p[1])});cacheV();api({action:"durs",pw:PW,items:part}).catch(function(){})}
  function step(){
    if(i>=l.length){flush();toast(tx("durFin"));render();return}
    toast(tx("durScan")+" "+(i+1)+"/"+l.length);
    var v=l[i],el=document.createElement("video"),done=false,tm;
    function nx(){if(done)return;done=true;clearTimeout(tm);el.removeAttribute("src");try{el.load()}catch(e){}i++;if(i%5===0)flush();step()}
    el.preload="metadata";el.muted=true;
    el.onloadedmetadata=function(){if(isFinite(el.duration)&&el.duration>=1)got.push([v.id,Math.round(el.duration)]);nx()};
    el.onerror=nx;tm=setTimeout(nx,12000);el.src=dUrl(v.id);
  }
  step();
}
/* ব্যাকআপ */
function doBackup(){if(!API_URL)return;toast(tx("bkWait"));api({action:"backup",pw:PW}).then(function(j){toast(j.ok?tx("bkOk"):tx("bkFail"))}).catch(function(){toast(tx("bkFail"))})}

/* ===== v37: মডারেশন ইনবক্স, সময়সহ শেয়ার লিংক, পরের ভিডিওর কাউন্টডাউন ===== */
D("hToday","Today","আজ");D("hYest","Yesterday","গতকাল");D("hWeek","This week","এই সপ্তাহ");D("hEarlier","Earlier","আরও আগে");D("skT","Intro skip","ইনট্রো স্কিপ");D("skSec","s"," সেকেন্ড");D("seenAll","Mark all watched","সব দেখা হয়েছে");D("ptrGo","Refreshing…","রিফ্রেশ হচ্ছে…");D("ptrDone","Up to date","আপডেট হয়েছে");D("niBtn","Not interested","আগ্রহী নই");D("niDone","Hidden from your home and suggestions","আপনার হোম ও সাজেশন থেকে লুকানো হলো");D("niOff","All hidden videos are back","লুকানো সব ভিডিও ফিরে এসেছে");D("niT","Hidden videos","লুকানো ভিডিও");D("niShow","Show all again","সব আবার দেখান");
D("goalT","Daily watch goal","দৈনিক দেখার লক্ষ্য");D("goalOff","Off","বন্ধ");
D("bmNote","Moment note","মুহূর্তের নোট");D("bmNotePh","e.g. the formula is explained here","যেমন: এখানে সূত্রটা বলছে");
D("shT","Share at this time","এই সময় থেকে শেয়ার");D("shMore","More…","আরও…");D("shCo","Link copied — paste it in {n}","লিংক কপি হয়েছে — {n}-এ পেস্ট করুন");D("copyLk","Copy link","লিংক কপি");D("copy","Copy","কপি");
D("abA","Repeat start (A) set at","রিপিট শুরু (A) ঠিক হলো");D("abMin","Move forward, then press again to set B","একটু এগিয়ে আবার চাপুন, তখন B ঠিক হবে");D("abOn","Repeating","রিপিট চলছে");D("abOff","A–B repeat off","A–B রিপিট বন্ধ");
D("bmT","My moments","আমার মুহূর্ত");D("bmAdd","Moment saved at","মুহূর্ত সেভ হলো");D("bmHave","Already saved here","এখানে আগেই সেভ করা আছে");D("bmFull","Up to 30 moments per video","এক ভিডিওতে সর্বোচ্চ ৩০টি মুহূর্ত");D("bmDel","Remove moment","মুহূর্ত মুছুন");
D("upnIn","Up next in","পরের ভিডিও");D("upSec","s"," সেকেন্ডে");D("upnGo","Play now","এখনই চালান");
D("inbTitle","Moderation inbox","মডারেশন ইনবক্স");D("inbCm","Latest comments","সাম্প্রতিক মন্তব্য");D("inbRep","Reported videos","রিপোর্ট হওয়া ভিডিও");D("inbNone","Nothing to review","দেখার মতো কিছু নেই");D("inbHide","Hide","লুকান");D("inbFail","Could not load the inbox (redeploy Code.gs)","ইনবক্স আনা যায়নি (Code.gs আবার ডিপ্লয় করুন)");
var pendT=null;
/* পরের ভিডিওর কাউন্টডাউন */
function upnHide(){var el=$("upn");if(el)el.classList.remove("on")}
function upnTick(){
  var el=$("upn");if(!el||!cur||!pv)return;var du=pv.duration,rem=du-pv.currentTime;
  if(!PX.auto||PX.stop===cur.id||!du||!isFinite(du)||du<30||rem>8||rem<=0||pv.paused||pv.loop){upnHide();return}
  var nid=peekNext(),nv=nid&&find(nid);if(!nv){upnHide();return}
  $("upn-l").textContent=tx("upnIn")+" "+Math.ceil(rem)+tx("upSec");$("upn-t").textContent=nv.t;$("upn-go").textContent=tx("upnGo");$("upn-x").textContent=tx("cancel");
  el.classList.add("on");
}
function upnInit(){
  if(upnInit.d||!$("pl")||!pv)return;upnInit.d=1;
  var d=document.createElement("div");d.id="upn";d.innerHTML='<div class="uq" id="upn-l"></div><div class="ut" id="upn-t"></div><div class="uc"><button class="go" id="upn-go" type="button"></button><button id="upn-x" type="button"></button></div>';
  $("pl").appendChild(d);
  $("upn-go").onclick=function(){upnHide();goNext()};
  $("upn-x").onclick=function(){if(cur)PX.stop=cur.id;upnHide()};
  pv.addEventListener("timeupdate",upnTick);pv.addEventListener("seeked",upnTick);pv.addEventListener("pause",upnHide);
}
/* মডারেশন ইনবক্স */
function inbShell(body){return'<h3>&#128229; '+tx("inbTitle")+'</h3>'+body+'<div class="fld" style="justify-content:flex-end;margin-top:12px"><button class="pill" data-act="dclose">'+tx("cancel")+'</button></div>'}
function showInbox(){
  if(!API_URL){toast(tx("inbFail"));return}
  dlg(inbShell('<p class="m">'+tx("ytLoading")+'</p>'));
  api({action:"inbox",pw:PW}).then(function(j){
    if(!j.ok)throw 0;
    var cm=(j.items||[]).map(function(c){var v=find(c.v);return'<div class="inb"><div class="inh"><b>'+esc(c.n)+'</b> • '+ago(c.d)+(c.p?' • &#8627;':'')+' • <button class="lk" data-act="inbopen" data-id="'+esc(c.v)+'">'+esc(v?v.t:(c.vt||c.v))+'</button></div><div class="inx">'+esc(c.t)+'</div><button class="pill" data-act="inbdel" data-cid="'+esc(c.id)+'" data-v="'+esc(c.v)+'">'+ic("trash")+tx("del")+'</button></div>'}).join("");
    var rp=(j.rep||[]).map(function(r){var v=find(r[0]);return'<div class="inb"><div class="inh"><button class="lk" data-act="inbopen" data-id="'+esc(r[0])+'">'+esc(v?v.t:(r[1]||r[0]))+'</button> • <b>'+r[2]+'</b></div><div class="fld" style="gap:6px;margin-top:6px"><button class="pill" data-act="inbclr" data-id="'+esc(r[0])+'">'+tx("clear")+'</button>'+(v&&!v.hd?'<button class="pill" data-act="inbhide" data-id="'+esc(r[0])+'">'+tx("inbHide")+'</button>':'')+'</div></div>'}).join("");
    dlg(inbShell('<div style="max-height:62vh;overflow:auto">'+(rp?'<h4>'+tx("inbRep")+'</h4>'+rp:'')+'<h4>'+tx("inbCm")+'</h4>'+(cm||'<p class="m">'+tx("inbNone")+'</p>')+'</div>'));
  }).catch(function(){dlg(inbShell('<p class="m">'+tx("inbFail")+'</p>'))});
}
function inbDel(cid){if(!cid)return;api({action:"cdel",pw:PW,id:cid}).then(function(j){if(!j.ok){toast(tx("saveFail"));return}SC={};showInbox()}).catch(function(){toast(tx("saveFail"))})}
function inbClr(id){api({action:"clrreport",pw:PW,id:id}).then(function(j){if(!j.ok){toast(tx("saveFail"));return}showInbox()}).catch(function(){toast(tx("saveFail"))})}
function inbHide(id){var v=find(id);if(!v)return;api({action:"update",pw:PW,id:id,t:v.t,c:v.c||"",ch:v.ch||"",sr:v.sr||"",fe:v.fe?1:0,hd:1,pa:v.pa||0,co:v.co||""}).then(function(j){if(!j.ok){toast(tx("saveFail"));return}VIDEOS.forEach(function(x){if(x.id===id)x.hd=1});cacheV();showInbox()}).catch(function(){toast(tx("saveFail"))})}
var chId=null;
function chThumb(id){chId=id;var t=$("chti");if(!t){t=document.createElement("input");t.type="file";t.accept="image/*";t.id="chti";t.hidden=true;document.body.appendChild(t);
  t.onchange=function(){var file=t.files&&t.files[0],vid=chId;t.value="";if(!file||!vid)return;
    fileToCanvas(file,function(cv){if(!cv){toast(tx("thBad"));return}
      cv.toBlob(function(bl){if(!bl){toast(tx("thBad"));return}toast(tx("upThUp"));
        upThumbBlob(bl,"thumb-"+vid+".jpg").then(function(tid){return api({action:"setthumb",pw:PW,id:vid,th:tid}).then(function(j){if(!j.ok)throw 0;return tid})}).then(function(tid){
          var v=VIDEOS.filter(function(x){return x.id===vid})[0];if(v)v.th=tid;cacheV();LT[vid]=URL.createObjectURL(bl);toast(tx("thOk"));if(cur)paintWatch()}).catch(function(){toast(tx("thBad"))})},"image/jpeg",.86)})}}
  t.click()}
function queueAdd(id){if(S.queue.indexOf(id)>=0){toast(tx("inQ"));return}S.queue.push(id);save();toast(tx("addedQ"));side();if(cur)paintWatch()}
/* v118: শেয়ার = সোশ্যাল মিডিয়া ডায়ালগ; লিংক বাটন = শুধু ওই ভিডিওর লিংক কপি */
function copyText(u,msg){var done=function(){toast(msg||tx("linkCopied"))},fb=function(){try{var a=document.createElement("textarea");a.value=u;a.setAttribute("readonly","");a.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(a);a.select();a.setSelectionRange(0,u.length);var ok=document.execCommand("copy");a.remove();if(ok)done();else toast(u)}catch(e){toast(u)}};
  try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(u).then(done,fb);return}}catch(e){}fb()}
function copyLink(id){var v=find(id);if(!v)return;copyText(shareUrl(id,0))}
/* v124: শেয়ারের অরিজিনাল অ্যাপ লোগো (Simple Icons CC0; LinkedIn: Bootstrap Icons MIT; Email/SMS: Material Icons Apache-2.0) */
var SHP={"wa":["0 0 24 24",["M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"]],"fb":["0 0 24 24",["M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"]],"tg":["0 0 24 24",["M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"]],"x":["0 0 24 24",["M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"]],"in":["0 0 16 16",["M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"]],"rd":["0 0 24 24",["M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z"]],"em":["0 0 24 24",["M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z"]],"sm":["0 0 24 24",["M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2M9 11H7V9h2zm4 0h-2V9h2zm4 0h-2V9h2z"]],"ms":["0 0 24 24",["M12 0C5.24 0 0 4.952 0 11.64c0 3.499 1.434 6.521 3.769 8.61a.96.96 0 0 1 .323.683l.065 2.135a.96.96 0 0 0 1.347.85l2.381-1.053a.96.96 0 0 1 .641-.046A13 13 0 0 0 12 23.28c6.76 0 12-4.952 12-11.64S18.76 0 12 0m6.806 7.44c.522-.03.971.567.63 1.094l-4.178 6.457a.707.707 0 0 1-.977.208l-3.87-2.504a.44.44 0 0 0-.49.007l-4.363 3.01c-.637.438-1.415-.317-.995-.966l4.179-6.457a.706.706 0 0 1 .977-.21l3.87 2.505c.15.097.344.094.491-.007l4.362-3.008a.7.7 0 0 1 .364-.13"]],"ig":["0 0 24 24",["M7.03.084c-1.277.06-2.149.264-2.91.563a5.9 5.9 0 0 0-2.124 1.388 5.9 5.9 0 0 0-1.38 2.127C.321 4.926.12 5.8.064 7.076s-.069 1.688-.063 4.947.021 3.667.083 4.947c.061 1.277.264 2.149.563 2.911.308.789.72 1.457 1.388 2.123a5.9 5.9 0 0 0 2.129 1.38c.763.295 1.636.496 2.913.552 1.278.056 1.689.069 4.947.063s3.668-.021 4.947-.082c1.28-.06 2.147-.265 2.91-.563a5.9 5.9 0 0 0 2.123-1.388 5.9 5.9 0 0 0 1.38-2.129c.295-.763.496-1.636.551-2.912.056-1.28.07-1.69.063-4.948-.006-3.258-.02-3.667-.081-4.947-.06-1.28-.264-2.148-.564-2.911a5.9 5.9 0 0 0-1.387-2.123 5.86 5.86 0 0 0-2.128-1.38C19.074.322 18.202.12 16.924.066 15.647.009 15.236-.006 11.977 0S8.31.021 7.03.084m.14 21.693c-1.17-.05-1.805-.245-2.228-.408a3.7 3.7 0 0 1-1.382-.895 3.7 3.7 0 0 1-.9-1.378c-.165-.423-.363-1.058-.417-2.228-.06-1.264-.072-1.644-.08-4.848-.006-3.204.006-3.583.061-4.848.05-1.169.246-1.805.408-2.228.216-.561.477-.96.895-1.382a3.7 3.7 0 0 1 1.379-.9c.423-.165 1.057-.361 2.227-.417 1.265-.06 1.644-.072 4.848-.08 3.203-.006 3.583.006 4.85.062 1.168.05 1.804.244 2.227.408.56.216.96.475 1.382.895s.681.817.9 1.378c.165.422.362 1.056.417 2.227.06 1.265.074 1.645.08 4.848.005 3.203-.006 3.583-.061 4.848-.051 1.17-.245 1.805-.408 2.23-.216.56-.477.96-.896 1.38a3.7 3.7 0 0 1-1.378.9c-.422.165-1.058.362-2.226.418-1.266.06-1.645.072-4.85.079s-3.582-.006-4.848-.06m9.783-16.192a1.44 1.44 0 1 0 1.437-1.442 1.44 1.44 0 0 0-1.437 1.442M5.839 12.012a6.161 6.161 0 1 0 12.323-.024 6.162 6.162 0 0 0-12.323.024M8 12.008A4 4 0 1 1 12.008 16 4 4 0 0 1 8 12.008"]],"sc":["0 0 24 24",["M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301a1 1 0 0 1 .464-.104c.182 0 .359.029.509.09.45.149.734.479.734.838q.022.674-1.213 1.168c-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509a.6.6 0 0 1-.045.225c-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03a3 3 0 0 1-.538-.074 6 6 0 0 0-1.273-.135c-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884a7 7 0 0 0-.928-.074c-.54 0-.958.089-1.272.149a3 3 0 0 1-.54.074c-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226a.6.6 0 0 1-.055-.225.496.496 0 0 1 .42-.509c3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809a2 2 0 0 1-.346-.119c-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"]],"pn":["0 0 24 24",["M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026z"]],"tb":["0 0 24 24",["M14.563 24c-5.093 0-7.031-3.756-7.031-6.411V9.747H5.116V6.648c3.63-1.313 4.512-4.596 4.71-6.469C9.84.051 9.941 0 9.999 0h3.517v6.114h4.801v3.633h-4.82v7.47c.016 1.001.375 2.371 2.207 2.371h.09c.631-.02 1.486-.205 1.936-.419l1.156 3.425c-.436.636-2.4 1.374-4.156 1.404h-.178z"]],"vk":["0 0 24 24",["m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516s1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833s-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516S.367 20.221.171 18.48l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833S3.779.367 5.52.171l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013zM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92"]],"vb":["0 0 24 24",["M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.817S.488 18.776 6.12 20.36h.003l-.004 2.416s-.037.977.61 1.177c.777.242 1.234-.5 1.98-1.302.407-.44.972-1.084 1.397-1.58 3.85.326 6.812-.416 7.15-.525.776-.252 5.176-.816 5.892-6.657.74-6.02-.36-9.83-2.34-11.546-.596-.55-3.006-2.3-8.375-2.323 0 0-.395-.025-1.037-.017zm.058 1.693c.545-.004.88.017.88.017 4.542.02 6.717 1.388 7.222 1.846 1.675 1.435 2.53 4.868 1.906 9.897v.002c-.604 4.878-4.174 5.184-4.832 5.395-.28.09-2.882.737-6.153.524 0 0-2.436 2.94-3.197 3.704-.12.12-.26.167-.352.144-.13-.033-.166-.188-.165-.414l.02-4.018c-4.762-1.32-4.485-6.292-4.43-8.895.054-2.604.543-4.738 1.996-6.173 1.96-1.773 5.474-2.018 7.11-2.03zm.38 2.602a.304.304 0 0 0-.004.607c1.624.01 2.946.537 4.028 1.592 1.073 1.046 1.62 2.468 1.633 4.334.002.167.14.3.307.3a.304.304 0 0 0 .3-.304c-.014-1.984-.618-3.596-1.816-4.764-1.19-1.16-2.692-1.753-4.447-1.765zm-3.96.695a.98.98 0 0 0-.616.117l-.01.002c-.43.247-.816.562-1.146.932q-.004.004-.008.008-.4.484-.46.948a.6.6 0 0 0-.007.14q0 .205.065.4l.013.01c.135.48.473 1.276 1.205 2.604.42.768.903 1.5 1.446 2.186q.405.517.87.984l.132.132q.466.463.984.87a15.5 15.5 0 0 0 2.186 1.447c1.328.733 2.126 1.07 2.604 1.206l.01.014a1.3 1.3 0 0 0 .54.055q.466-.055.948-.46c.004 0 .003-.002.008-.005.37-.33.683-.72.93-1.148l.003-.01c.225-.432.15-.842-.18-1.12-.004 0-.698-.58-1.037-.83q-.54-.383-1.113-.71c-.51-.285-1.032-.106-1.248.174l-.447.564c-.23.283-.657.246-.657.246-3.12-.796-3.955-3.955-3.955-3.955s-.037-.426.248-.656l.563-.448c.277-.215.456-.737.17-1.248a13 13 0 0 0-.71-1.115 28 28 0 0 0-.83-1.035.82.82 0 0 0-.502-.297zm4.49.88a.303.303 0 0 0-.018.606c1.16.085 2.017.466 2.645 1.15.63.688.93 1.524.906 2.57a.306.306 0 0 0 .61.013c.025-1.175-.334-2.193-1.067-2.994-.74-.81-1.777-1.253-3.05-1.346h-.024zm.463 1.63a.305.305 0 0 0-.3.287c-.008.167.12.31.288.32.523.028.875.175 1.113.422.24.245.388.62.416 1.164a.304.304 0 0 0 .605-.03c-.03-.644-.215-1.178-.58-1.557-.367-.378-.893-.574-1.52-.607h-.018z"]],"ln":["0 0 24 24",["M19.365 9.863a.631.631 0 0 1 0 1.261H17.61v1.125h1.755a.63.63 0 1 1 0 1.259h-2.386a.63.63 0 0 1-.627-.629V8.108c0-.345.282-.63.63-.63h2.386a.63.63 0 0 1-.003 1.26H17.61v1.125zm-3.855 3.016a.63.63 0 0 1-.631.627.62.62 0 0 1-.51-.25l-2.443-3.317v2.94a.63.63 0 0 1-1.257 0V8.108a.627.627 0 0 1 .624-.628c.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63zm-5.741 0a.63.63 0 0 1-.631.629.63.63 0 0 1-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63zm-2.466.629H4.917a.634.634 0 0 1-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756a.63.63 0 0 1 0 1.259M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"]],"th":["0 0 24 24",["M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a14 14 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.18c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388q.163.07.321.142c1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69q-.362 0-.739.021c-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221"]],"bs":["0 0 24 24",["M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026"]],"dc":["0 0 24 24",["M20.317 4.37a19.8 19.8 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.3 18.3 0 0 0-5.487 0 13 13 0 0 0-.617-1.25.08.08 0 0 0-.079-.037A19.7 19.7 0 0 0 3.677 4.37a.1.1 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.08.08 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13 13 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10 10 0 0 0 .372-.292.07.07 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.07.07 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.08.08 0 0 0 .084.028 19.8 19.8 0 0 0 6.002-3.03.08.08 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03M8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418m7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418"]],"tt":["0 0 24 24",["M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07"]]};
function shSvg(k){var o=SHP[k];return o?'<svg class="i" viewBox="'+o[0]+'" aria-hidden="true" focusable="false"><path d="'+o[1][0]+'"/></svg>':""}
var SHMOB=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"");
var SHN=[["wa","WhatsApp","#25D366","https://wa.me/?text={t}%20{u}"],["fb","Facebook","#1877F2","https://www.facebook.com/sharer/sharer.php?u={u}"],
["ms","Messenger","#0084FF",SHMOB?"fb-messenger://share/?link={u}":"https://www.messenger.com/","c"],
["ig","Instagram","#E4405F","https://www.instagram.com/","c"],
["x","X (Twitter)","#111111","https://twitter.com/intent/tweet?url={u}&text={t}"],
["tg","Telegram","#26A5E4","https://t.me/share/url?url={u}&text={t}"],
["sc","Snapchat","#FFFC00","https://www.snapchat.com/scan?attachmentUrl={u}"],
["th","Threads","#111111","https://www.threads.net/intent/post?text={t}%20{u}"],
["bs","Bluesky","#1185FE","https://bsky.app/intent/compose?text={t}%20{u}"],
["pn","Pinterest","#E60023","https://www.pinterest.com/pin/create/button/?url={u}&description={t}"],
["tb","Tumblr","#36465D","https://www.tumblr.com/widgets/share/tool?canonicalUrl={u}&title={t}"],
["vk","VK","#0077FF","https://vk.com/share.php?url={u}&title={t}"],
["vb","Viber","#7360F2","viber://forward?text={t}%20{u}"],
["ln","LINE","#06C755","https://social-plugins.line.me/lineit/share?url={u}"],
["dc","Discord","#5865F2","https://discord.com/app","c"],
["tt","TikTok","#000000","https://www.tiktok.com/","c"],
["in","LinkedIn","#0A66C2","https://www.linkedin.com/sharing/share-offsite/?url={u}"],["rd","Reddit","#FF4500","https://www.reddit.com/submit?url={u}&title={t}"],["em","Email","#6B7280","mailto:?subject={t}&body={u}"],["sm","SMS","#34B27B","sms:?&body={t}%20{u}"]];

function shareDlg(u,title,msg,opt){title=title||"Cinetorium";var eu=encodeURIComponent(u),et=encodeURIComponent(title);
  var tiles=SHN.map(function(n){var h=n[3].replace(/\{u\}/g,eu).replace(/\{t\}/g,et),fl=/^(fb|tg|rd|in)$/.test(n[0]),co=n[4]==="c"&&!/^fb-messenger:/.test(h);return'<a class="shT" href="'+esc(h)+'" target="_blank" rel="noopener noreferrer" data-act="'+(co?'shco':'shclose')+'" data-n="'+esc(n[1])+'"><span class="shI'+(fl?' fl':'')+(n[0]==="in"?' sq':'')+(n[0]==="x"||n[0]==="th"?' xx':'')+(n[0]==="sc"?' dk':'')+'" style="'+(fl?'color:':'background:')+n[2]+'">'+shSvg(n[0])+'</span><span>'+esc(n[1])+'</span></a>'}).join("");
  var qrT='<button class="shT" type="button" data-act="shqr"><span class="shI" style="background:#fff;color:#000"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8v8H3zm2 2v4h4V5zm8-2h8v8h-8zm2 2v4h4V5zM3 13h8v8H3zm2 2v4h4v-4zm10-2h2v2h-2zm-2 0h-0v0zm4 2h2v2h-2zm-4 2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2z"/></svg></span><span>'+tx("shQr")+'</span></button>';
  var tsb=opt&&opt.ct?'<button class="pill'+(opt.on?' act':'')+'" type="button" role="switch" aria-checked="'+(opt.on?'true':'false')+'" data-act="shts" style="margin:0 0 12px">'+tx("shAt")+' '+fmtT(opt.ct)+'</button>':"";
  var more=navigator.share?'<button class="shT" type="button" data-act="shnative"><span class="shI" style="background:var(--chip2);color:var(--text)">'+ic("more")+'</span><span>'+tx("shMore")+'</span></button>':"";
  dlg('<h3>'+tx("share")+'</h3><p class="m" style="margin:-4px 0 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(title)+'</p>'+tsb+'<div class="shG" id="shG">'+tiles+qrT+more+'</div><div id="shQ" class="shQ"></div><div class="shL"><input class="pwi" id="shU" readonly value="'+esc(u)+'" aria-label="Link"><button class="pill sub" type="button" data-act="shcopy">'+ic("link")+tx("copy")+'</button></div><div class="fld" style="justify-content:flex-end;margin-top:14px"><button class="pill" data-act="dclose">'+tx("close")+'</button></div>');
  SHD={u:u,t:title,m:msg,id:opt&&opt.id,ct:opt&&opt.ct,on:opt&&opt.on}}
var SHD=null;
function share(id,t){var v=find(id),ct=(cur&&cur.id===id&&pv&&pv.duration&&pv.currentTime>=5)?Math.floor(pv.currentTime):0;shareDlg(shareUrl(id,t),v?v.t:"Cinetorium",undefined,ct?{id:id,ct:ct,on:t>=1}:null)}
function dl(id){var v=find(id);if(v&&v.nd){toast(tx("dlOff"));return}
  var a=document.createElement("a");a.href=dUrl(id);a.download=((v&&v.t)||"video").replace(/[\\\/:*?"<>|]+/g," ").trim().slice(0,100)+".mp4";a.rel="noopener";a.style.display="none";document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},1000);toast(tx("dlStart"))}
function setTheme(t){try{localStorage.setItem("cinetorium_theme",t)}catch(e){}document.documentElement.dataset.theme=t;syncTheme()}
function setAc(a){try{localStorage.setItem("cinetorium_ac",a)}catch(e){}document.documentElement.dataset.ac=a;syncTheme()}
function setLang(l){if(l!=="bn")l="en";if(l===LANG)return;LANG=l;try{localStorage.setItem("cinetorium_lang",LANG)}catch(e){}applyStatic();var y=window.scrollY;render();if(cur)paintWatch();if($("dlg").classList.contains("open"))openSettings();window.scrollTo(0,y)}
document.addEventListener("click",function(e){
  var t=e.target,c,a;
  if(popEl&&!t.closest(".pop")&&!t.closest('[data-act="menu"]'))closePop();
  if(t.id==="dlg"){closeDlg();return}
  if(!t.closest("#sfw"))closeSug();
  if(!t.closest(".ytw"))ytSugHide();
  if(c=t.closest("[data-lang]")){setLang(c.dataset.lang);return}
  if(c=t.closest(".swt [data-ac]")){setAc(c.dataset.ac);if($("dlg").classList.contains("open"))openSettings();return}
  if(a=t.closest("[data-act]")){e.preventDefault();act(a.dataset.act,a);return}
  if(c=t.closest("[data-hd]")){var hv=c.dataset.hd;heroGo(hv==="p"||hv==="n"?hv:+hv);return}
  if(c=t.closest("[data-hl]")){var hid=c.dataset.hl,hon=tog(S.later,hid);save();toast(hon?tx("saved"):tx("later"));side();c.innerHTML=heroLater(hon);return}
  if(c=t.closest("[data-seek]")){if(pv&&cur){pv.currentTime=+c.dataset.seek;var pr=pv.play();if(pr&&pr.catch)pr.catch(function(){})}return}
  if(c=t.closest("[data-rsq]")){e.preventDefault();S.rs.splice(+c.dataset.rsq,1);save();sugShow();return}
  if(c=t.closest("[data-sq]")){doSearch(c.dataset.sq);return}
  if(c=t.closest("[data-sc]")){$("q").value="";go("home",{cat:c.dataset.sc});return}
  if(c=t.closest("[data-cs]")){V.cat=c.dataset.cs;render();return}
  if(c=t.closest("[data-yts]")){YT.order=c.dataset.yts;YT.items=[];YT.tok="";YT.loaded=false;YT.err="";render();return}
  if(c=t.closest("[data-yrq]")){e.preventDefault();var yr=ytRecent();yr.splice(+c.dataset.yrq,1);lss(YTK,JSON.stringify(yr));ytSugShow();return}
  if(c=t.closest("[data-ytq]")){ytSearch(c.dataset.ytq);return}
  if(c=t.closest("[data-yt]")){ytPlay(c.dataset.yt);return}
  if(c=t.closest("[data-id]")){if(c.closest("#pl"))return;watch(c.dataset.id,c.dataset.pl);return}
  if(c=t.closest("[data-tab]")){if(c.dataset.tab==="yt"){ytSite();return}go(c.dataset.tab);return}
  if(c=t.closest("[data-c]")){go("home",{cat:c.dataset.c});return}
  if(t.closest("#home")){$("q").value="";go("home")}
});
document.addEventListener("change",function(e){if(e.target.id==="sortSel"){V.sort=e.target.value;var y=window.scrollY;render();window.scrollTo(0,y)}});
document.addEventListener("input",function(e){
  var t=e.target;if(t.id==="cin"){$("cinw").classList.add("open");t.style.height="auto";t.style.height=Math.min(160,t.scrollHeight)+"px"}
});
document.addEventListener("focusin",function(e){if(e.target.id==="cin")$("cinw").classList.add("open")});
function typing(){var n=document.activeElement&&document.activeElement.tagName;return/INPUT|TEXTAREA|SELECT/.test(n||"")}
document.addEventListener("keydown",function(e){
  var t=e.target;
  if(e.key==="Escape"){closePop();closeDlg();closeSug();document.body.classList.remove("open","sr");return}
  if(t.id==="cin"&&e.key==="Enter"&&!e.shiftKey){e.preventDefault();postCm(t.value);return}
  if(t.id==="rin"&&e.key==="Enter"&&!e.shiftKey){e.preventDefault();var b=document.querySelector('[data-act="reply-post"]');if(b)postCm(t.value,b.dataset.cid);return}
  if(t.id==="npn"&&e.key==="Enter"){var b2=$("dbox").querySelector('[data-act="plmk"],[data-act="plnew"],[data-act="plren"]');if(!b2){var q2=$("dbox").querySelector('.fld .pill.sub');b2=q2}if(b2)b2.click();return}
  if((e.key==="Enter"||e.key===" ")&&t.getAttribute&&t.getAttribute("role")==="button"&&(t.dataset.id||t.dataset.tab)){e.preventDefault();t.click();return}
  if(t.id==="q"){var bs=[].slice.call($("sug").querySelectorAll("button")),h=$("sug").querySelector(".hl"),i=bs.indexOf(h);
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!bs.length)return;if(h)h.classList.remove("hl");i=e.key==="ArrowDown"?(i+1)%bs.length:(i<=0?bs.length-1:i-1);bs[i].classList.add("hl");return}
    if(e.key==="Enter"&&h){e.preventDefault();h.click();return}return}
  if(typing()||e.ctrlKey||e.metaKey||e.altKey)return;
  var k=e.key;
  if(k==="/"){e.preventDefault();if(innerWidth<=1480)document.body.classList.add("sropen");$("q").focus();sugShow()}
  else if(k==="?"){kbdDlg()}
  else if(k==="r"||k==="R"){surprise()}
  else if(cur){
    if(k==="t"||k==="T")$("watch").classList.toggle("theater");
    else if(k==="m"||k==="M"){if($("watch").classList.contains("mini"))expand();else miniOn()}
    else if(k==="n"||k==="N")goNext();else if(k==="p"||k==="P")goPrev();
    else if(k==="l"||k==="L"){var _lo=tog(S.likes,cur.id);save();gLike(cur.id,_lo);paintWatch()}
    else if(k==="s"||k==="S"){tog(S.later,cur.id);save();paintWatch();side()}
    else if(k==="q"||k==="Q")queueAdd(cur.id);
  }else if(YT.cur){
    if(k==="t"||k==="T")$("watch").classList.toggle("theater");
    else if(k==="m"||k==="M"){if($("watch").classList.contains("mini"))expand();else miniOn()}
    else if(k==="n"||k==="N")ytStep(1);else if(k==="p"||k==="P")ytStep(-1);
  }
});
function surprise(){var l=all();if(!l.length)return;var u=l.filter(function(v){return!S.views[v.id]});var p=u.length?u:l;watch(p[Math.floor(Math.random()*p.length)].id)}
$("rnd").onclick=surprise;
$("bell").onclick=function(){go("new")};
$("sf").addEventListener("submit",function(e){e.preventDefault();var h=$("sug").querySelector(".hl");if(h){h.click();return}doSearch($("q").value)});
$("q").addEventListener("input",sugShow);$("q").addEventListener("focus",sugShow);
$("sug").addEventListener("mousedown",function(e){e.preventDefault()});
$("sbtn").onclick=function(){document.body.classList.add("sropen");$("q").focus()};
$("menu").onclick=function(){document.body.classList.toggle("open")};
$("ov").onclick=function(){document.body.classList.remove("open")};
$("setBtn").onclick=openSettings;$("me").onclick=function(){go("you")};
$("theme").onclick=function(){setTheme(document.documentElement.dataset.theme==="light"?"dark":"light")};
function mq(){var m=innerWidth<=1480;$("sbtn").style.display=m?"":"none"}mq();addEventListener("resize",mq);
document.addEventListener("click",function(e){if(document.body.classList.contains("sropen")&&!e.target.closest("#sfw,#sbtn")){document.body.classList.remove("sropen");closeSug()}});
