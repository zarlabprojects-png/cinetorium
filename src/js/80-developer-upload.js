/* ===== ডেভেলপার মোড (Apps Script) ===== */
function msg(t){var m=$("msg");if(m)m.textContent=t}
function apiAt(url,b){return fetch(url||API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(b)}).then(function(r){return r.json()})}
function api(b){return apiAt(API_URL,b)}
 /* v57: JS error লগ (ব্যাকএন্ডে পাঠায়; সেশনে সর্বোচ্চ ৫টি) */
 var ELN=0,ELS={};function elog(m,w){try{if(!API_URL||ELN>=5||!m)return;m=String(m).slice(0,300);w=String(w||"").slice(0,200);var k=m+"|"+w;if(ELS[k])return;ELS[k]=1;ELN++;fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"elog",m:m,w:w,ua:navigator.userAgent})}).catch(function(){})}catch(x){}}
 window.addEventListener("error",function(e){if(e&&e.message&&!/ResizeObserver|Script error/.test(e.message))elog(e.message,(e.filename||"").split("/").pop()+":"+(e.lineno||0))});
 window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;elog(r&&r.message?r.message:String(r||"rejection"),"promise")});

function parseLines(text){
  var items=[],bad=0;
  text.split(/\r?\n/).forEach(function(line){
    line=line.trim();if(!line)return;
    var p=line.split("|").map(function(x){return x.trim()}),link=p.length>=4?p[2]:p[p.length-1],tl=p.length>=4?p[3]:"";
    var m=link.match(/\/d\/([\w-]{10,})/)||link.match(/[?&]id=([\w-]{10,})/),tm=tl&&(tl.match(/\/d\/([\w-]{10,})/)||tl.match(/[?&]id=([\w-]{10,})/));
    if(!m){bad++;return}
    if(find(m[1])||items.some(function(v){return v.id===m[1]}))return;
    var it={t:p.length>1&&p[0]?p[0]:tx("videoN",all().length+items.length+1),c:p.length>2?p[1]:"",id:m[1],d:Date.now()};if(tm)it.th=tm[1];if(p.length>=5&&p[4]){var q={};p[4].split(/[;,]/).forEach(function(z){var a=z.split("="),n=(a[0]||"").replace(/\D/g,""),r2=a.slice(1).join("="),mm=r2.match(/\/d\/([\w-]{10,})/)||r2.match(/[?&]id=([\w-]{10,})/);if(n&&mm)q[n]=mm[1]});if(Object.keys(q).length)it.q=q}if(p.length>=6&&p[5])it.ch=p[5].slice(0,1500);if(p.length>=7&&/^.+#\d+$/.test(p[6]))it.sr=p[6].slice(0,80);items.push(it);
  });
  return{items:items,bad:bad};
}
function pwPanel(){
  pn('<p class="m">'+tx("pwTitle")+'</p><input class="pwi" id="pw" type="password" autocomplete="current-password" aria-label="'+tx("pwAria")+'"><button class="pill sub" id="pwOk">'+tx("enter")+'</button><p class="m" id="msg" role="status"></p>');
  $("pw").focus();
  function gof(){
    if(!API_URL){msg(tx("noApi"));return}
    var p=$("pw").value;msg(tx("verifying"));
    api({action:"verify",pw:p}).then(function(j){
      if(j.ok){PW=p;ADMIN=true;api({action:"adminlist",pw:p}).then(function(l){if(l&&l.ok&&Array.isArray(l.items)){VIDEOS=l.items;window.__lsig=JSON.stringify(l.items);try{if(!cur)render()}catch(e){}}}).catch(function(){}).then(addPanel)}else msg(tx("wrongPw"));
    }).catch(function(){msg(tx("connFail"))});
  }
  $("pwOk").onclick=gof;$("pw").onkeydown=function(e){if(e.key==="Enter")gof()};
}
/* ===== সরাসরি ভিডিও আপলোড (ব্রাউজার → Google Drive, resumable) ===== */
var UP=[],CH=8*1048576,thIdx=-1;
/* থাম্বনেইল: ১৬:৯ (১২৮০×৭২০) JPEG; ভিডিওর ফ্রেম অথবা নিজের ছবি থেকে বানানো হয় */
function coverDraw(src,sw,sh){var c=document.createElement("canvas");c.width=1280;c.height=720;var x=c.getContext("2d"),r=Math.max(1280/sw,720/sh),w=sw*r,h=sh*r;x.fillStyle="#000";x.fillRect(0,0,1280,720);x.drawImage(src,(1280-w)/2,(720-h)/2,w,h);return c}
function fileToCanvas(file,cb){var url=URL.createObjectURL(file),im=new Image();im.onload=function(){var c=null;try{c=coverDraw(im,im.naturalWidth,im.naturalHeight)}catch(e){}URL.revokeObjectURL(url);cb(c)};im.onerror=function(){URL.revokeObjectURL(url);cb(null)};im.src=url}
function setTh(u,i,cv,custom){
  cv.toBlob(function(bl){if(!bl)return;if(u.thURL)URL.revokeObjectURL(u.thURL);u.thBlob=bl;u.thURL=URL.createObjectURL(bl);u.thCustom=!!custom;
    var r=$("up-"+i);if(r&&UP[i]===u){var t=r.querySelector(".uth");if(t){t.classList.add("has");t.innerHTML='<img alt="" src="'+u.thURL+'"><span class="ucam">'+ic("img")+'</span>'}}},"image/jpeg",.86)}
function upFrameInit(u){
  try{var v=document.createElement("video");v.muted=true;v.playsInline=true;v.preload="auto";u.vurl=URL.createObjectURL(u.file);u.want=true;
    v.onloadedmetadata=function(){u.dur=isFinite(v.duration)?v.duration:0;try{v.currentTime=u.dur?Math.min(u.dur*.1,8):0}catch(e){}var i=UP.indexOf(u),r=i>=0&&$("up-"+i);if(r&&u.dur)r.classList.add("hasfr")};
    v.onseeked=function(){if(u.want&&v.videoWidth){u.want=false;var i=UP.indexOf(u);if(i>=0)setTh(u,i,coverDraw(v,v.videoWidth,v.videoHeight),false)}};
    v.src=u.vurl;u.vid=v}catch(e){}}
function upFree(u){if(u.vid){try{u.vid.removeAttribute("src");u.vid.load()}catch(e){}u.vid=null}if(u.vurl){URL.revokeObjectURL(u.vurl);u.vurl=null}}
function upRow(u,i){
  var d=u.state?' disabled':'';
  return'<div class="upr'+(u.dur&&!u.state?' hasfr':'')+'" id="up-'+i+'"><div class="uth'+(u.thURL?' has':'')+'" data-act="upth" data-i="'+i+'" role="button" tabindex="0" aria-label="'+tx("upThumb")+'">'+(u.thURL?'<img alt="" src="'+u.thURL+'">':'<span class="uph">'+ic("img")+'</span>')+'<span class="ucam">'+ic("img")+'</span></div>'
   +'<div class="uin"><input type="text" class="upt" value="'+esc(u.title)+'" maxlength="150" aria-label="'+tx("upTitle")+'"'+d+'><input type="range" class="ufr" min="0" max="100" value="10" data-i="'+i+'" aria-label="'+tx("upFrame")+'" title="'+tx("upFrame")+'"'+d+'></div>'
   +'<button class="ibs" data-act="upx" data-i="'+i+'" aria-label="'+tx("close")+'">'+ic("x")+'</button><div class="upb"><i style="width:'+u.pct+'%"></i></div><span class="ups">'+upSt(u)+'</span></div>'}
function upSt(u){return u.state==="run"?u.pct+"%":u.state==="init"?tx("upInit"):u.state==="th"?tx("upThUp"):u.state==="fin"?tx("upFin"):u.state==="done"?tx("upDone"):u.state==="fail"?tx("upFail"):u.state==="cancel"?tx("upCan"):tx("upWait")}
function upPaint(i){var u=UP[i],r=$("up-"+i);if(!r||!u)return;r.querySelector(".upb i").style.width=u.pct+"%";var st=r.querySelector(".ups");st.textContent=upSt(u);st.className="ups "+(u.state||"");if(u.state)r.classList.remove("hasfr")}
function upBind(){
  var f=$("upf");if(!f)return;UP=UP.filter(function(u){return u.state==="run"||u.state==="init"||u.state==="th"||u.state==="fin"||!u.state});
  var l=$("upl");if(l)l.innerHTML=UP.map(upRow).join("");if($("upgow"))$("upgow").hidden=!UP.some(function(u){return!u.state});
  f.onchange=function(){
    var bad=0;[].forEach.call(f.files,function(file){if(!/^video\//.test(file.type)&&!/\.(mp4|mkv|webm|mov|avi|m4v|3gp)$/i.test(file.name)){bad++;return}var u={file:file,title:file.name.replace(/\.[^.]+$/,""),pct:0,state:""};UP.push(u);upFrameInit(u)});
    f.value="";if(bad)toast(tx("upNotVideo"));$("upl").innerHTML=UP.map(upRow).join("");$("upgow").hidden=!UP.some(function(u){return!u.state});
  };
  var t=$("upti");if(t)t.onchange=function(){var file=t.files&&t.files[0],i=thIdx,u=UP[i];t.value="";if(!file||!u||u.state)return;
    fileToCanvas(file,function(cv){if(!cv){toast(tx("upBad"));return}u.want=false;setTh(u,i,cv,true)})};
}
var ufrT=null;
document.addEventListener("input",function(e){var t=e.target;if(!t.classList||!t.classList.contains("ufr"))return;
  var i=+t.dataset.i,u=UP[i];if(!u||!u.vid||!u.dur||u.state)return;clearTimeout(ufrT);ufrT=setTimeout(function(){u.want=true;try{u.vid.currentTime=Math.min(u.dur*.999,u.dur*(+t.value)/100)}catch(x){}},120)});
function putBlob(url,blob,tries){
  tries=tries||0;
  return new Promise(function(res,rej){var x=new XMLHttpRequest();x.open("PUT",url);x.setRequestHeader("Content-Range","bytes 0-"+(blob.size-1)+"/"+blob.size);
    function retry(){if(tries<2)setTimeout(function(){putBlob(url,blob,tries+1).then(res,rej)},1200*(tries+1));else rej(new Error("net"))}
    x.onload=function(){if(x.status===200||x.status===201){var id=null;try{id=JSON.parse(x.responseText).id}catch(e){}if(id)res(id);else rej(new Error("resp"))}else retry()};
    x.onerror=retry;x.send(blob)})}
function upThumbBlob(blob,name,node){
  return apiAt(node,{action:"init",pw:PW,kind:"thumb",name:name,mime:"image/jpeg",size:blob.size,origin:location.origin}).then(function(j){if(!j.ok)throw new Error("thinit");return putBlob(j.url,blob)})}
/* v75: একাধিক Drive — আপলোডের আগে প্রতিটি ড্রাইভের ফাঁকা জায়গা দেখে প্রথম উপযুক্তটি বাছা */
var POOL=null,RESERVE=1073741824; /* প্রতি ড্রাইভে ১ GB বাফার (১৫ GB-এর ড্রাইভ ~১৪ GB-এ "ভরা" ধরা হয়) */
function poolLoad(){return api({action:"pool",pw:PW}).then(function(j){if(!j||!j.ok)throw 0;POOL=j.drives;return j.drives})}
function poolFree(d){return d.ok===false?0:(d.limit>0?Math.max(0,d.limit-d.used-RESERVE):Infinity)}
function poolPick(size){if(!POOL)return{u:""};for(var i=0;i<POOL.length;i++){if(poolFree(POOL[i])>=size){if(POOL[i].limit>0)POOL[i].used+=size;return POOL[i]}}return null}
function regPrimary(item,n){return api({action:"add",pw:PW,items:[item]}).then(function(j){if(j&&j.ok)return j;throw new Error("reg")}).catch(function(e){if(n)throw e;return regPrimary(item,1)})}
function upGo(){
  if(!API_URL){toast(tx("noApi"));return}
  UP.forEach(function(u,i){if(!u.state){var t=$("up-"+i+"")&&$("up-"+i).querySelector(".upt");if(t&&t.value.trim())u.title=t.value.trim()}});
  var cat=($("upc")&&$("upc").value.trim())||"";$("upgow").hidden=true;
  poolLoad().catch(function(){POOL=[{u:""}]}).then(function(){(function next(){
    var i=UP.findIndex(function(u){return!u.state});if(i<0){if(window.__upEnd)window.__upEnd();return}
    var u=UP[i];u.state="init";u.cat=cat;upFree(u);upPaint(i);
    upOne(u,i).then(function(){u.state="done";u.pct=100;upPaint(i);toast(tx("upOk"))}).catch(function(e){if(u.state!=="cancel")u.state="fail";upPaint(i);if(u.state==="fail")toast(e&&e.message==="full"?tx("poolFull"):tx("upBad"))}).then(next);
  })()});
}
function upOne(u,i){
  var mime=u.file.type||"video/mp4";if(!/^video\//.test(mime))mime="video/mp4";
  var dr=poolPick(u.file.size);if(!dr)return Promise.reject(new Error("full"));u.node=dr.u||"";
  return apiAt(u.node,{action:"init",pw:PW,name:u.file.name,mime:mime,size:u.file.size,origin:location.origin}).then(function(j){
    if(!j.ok)throw new Error("init");
    return upChunks(u,i,j.url,mime);
  }).then(function(id){
    if(!u.thBlob)return[id,""];
    u.state="th";upPaint(i);
    return upThumbBlob(u.thBlob,"thumb-"+id+".jpg",u.node).then(function(tid){return[id,tid]},function(){toast(tx("upThFail"));return[id,""]});
  }).then(function(r){
    u.state="fin";upPaint(i);
    return apiAt(u.node,{action:"finalize",pw:PW,id:r[0],t:u.title,c:u.cat,th:r[1]}).then(function(j){
      if(!j.ok)throw new Error("fin");return u.node?regPrimary(j.item).then(function(){return j}):j}).then(function(j){
      if(!find(j.item.id)){VIDEOS.push(j.item);cacheV()}
      lkList();if(u.thURL)LT[j.item.id]=u.thURL;if(window.__upDone)window.__upDone([j.item]);
      if(!cur&&!$("dlg").classList.contains("open"))render();else{needRender=true;side()}
    });
  });
}
function upChunks(u,i,url,mime){
  var size=u.file.size,off=0;
  return new Promise(function(res,rej){
    function probe(next){var px=new XMLHttpRequest(),dn=0;function nx(){if(!dn){dn=1;next()}}
      px.open("PUT",url);px.setRequestHeader("Content-Range","bytes */"+size);px.timeout=15000;
      px.onload=function(){if(px.status===200||px.status===201){var id=null;try{id=JSON.parse(px.responseText).id}catch(e){}if(id){dn=1;res(id);return}}
        else if(px.status===308){var r=px.getResponseHeader("Range"),m=r&&/-(\d+)$/.exec(r);off=m?parseInt(m[1],10)+1:0}nx()};
      px.onerror=nx;px.ontimeout=nx;px.send()}
    function send(tries){
      if(u.state==="cancel"){rej(new Error("cancel"));return}
      var end=Math.min(off+CH,size)-1,x=new XMLHttpRequest();u.xhr=x;u.state="run";
      x.open("PUT",url);x.setRequestHeader("Content-Range","bytes "+off+"-"+end+"/"+size);
      x.upload.onprogress=function(e){if(e.lengthComputable){u.pct=Math.min(99,Math.floor((off+e.loaded)*100/size));upPaint(i)}};
      x.onload=function(){
        if(x.status===200||x.status===201){var id=null;try{id=JSON.parse(x.responseText).id}catch(e){}if(id)res(id);else rej(new Error("resp"))}
        else if(x.status===308){var r=x.getResponseHeader("Range"),m=r&&/-(\d+)$/.exec(r);off=m?parseInt(m[1],10)+1:0;u.pct=Math.min(99,Math.floor(off*100/size));upPaint(i);send(0)}
        else retry();
      };
      x.onerror=retry;x.onabort=function(){rej(new Error("cancel"))};
      function retry(){if(u.state==="cancel"){rej(new Error("cancel"));return}if(tries<3)setTimeout(function(){probe(function(){send(tries+1)})},1500*(tries+1));else rej(new Error("net"))}
      x.send(u.file.slice(off,end+1));
    }
    send(0);
  });
}
D("duTools","Tools","টুলস");D("duUp","Add videos","ভিডিও যোগ করুন");D("duTitle","Users & app downloads","ব্যবহারকারী ও অ্যাপ ডাউনলোড");D("duUsers","Total users","মোট ব্যবহারকারী");D("duToday","Active today","আজ সক্রিয়");D("du7","Last 7 days","গত ৭ দিন");D("duInst","App downloads","অ্যাপ ডাউনলোড");D("duApp","Using the app","অ্যাপে ব্যবহারকারী");D("duWeb","Using the website","ওয়েবসাইটে ব্যবহারকারী");D("duNote","Counted from this update onward. One person on two devices counts twice.","এই আপডেটের পর থেকে গণনা শুরু। একজন দুই ডিভাইসে ঢুকলে দুইবার গণনা হয়।");
function duHtml(u){
  function c(n,l){return'<div><b>'+(Number(n)||0)+'</b><small>'+l+'</small></div>'}
  return adh("&#128101;",tx("duTitle"))+'<div class="ans">'+c(u.total,tx("duUsers"))+c(u.today,tx("duToday"))+c(u.d7,tx("du7"))+'</div><div class="ans">'+c(u.inst,tx("duInst"))+c(u.app,tx("duApp"))+c(u.web,tx("duWeb"))+'</div><p class="m adn">'+tx("duNote")+'</p>';
}
function devUsers(){
  var el=$("devUsers");if(!el)return;
  if(!API_URL){el.innerHTML='<p class="m">'+tx("anFail")+'</p>';return}
  api({action:"analytics",pw:PW}).then(function(j){
    if(!j.ok||!j.users)throw 0;
    if($("devUsers"))$("devUsers").innerHTML=duHtml(j.users);
  }).catch(function(){if($("devUsers"))$("devUsers").innerHTML='<p class="m">'+tx("anFail")+'</p>'});
}
/* ব্যবহারকারী/ডাউনলোড গণনা: প্রতি ডিভাইস দিনে একবার */
function ctPing(inst){try{
  if(!API_URL)return;
  var id=localStorage.getItem("ct_uid");
  if(!id){id=(Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/[^a-z0-9]/g,"").slice(0,24);while(id.length<12)id+="x";localStorage.setItem("ct_uid",id)}
  var app=STAND?1:0,day=new Date().toISOString().slice(0,10)+(app?"a":"w"),was=localStorage.getItem("ct_inst")==="1",want=inst||(app&&!was);
  if(!want&&localStorage.getItem("ct_vd")===day)return;
  localStorage.setItem("ct_vd",day);if(want)localStorage.setItem("ct_inst","1");
  fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"visit",uid:id,app:app,inst:want?1:0}),keepalive:true}).catch(function(){});
}catch(x){}}
setTimeout(function(){ctPing(0)},2500);
/* ===== লিংক দিয়ে ভিডিও যোগ: লিংক + থাম্বনেইল বাটন + টাইটেল + আপলোড ===== */
D("lkMulti","Add many links at once","একসাথে অনেক লিংক যোগ");D("lkLink","Paste Drive video link","Drive ভিডিও লিংক পেস্ট করুন");D("lkTitle","Video title","ভিডিও টাইটেল");D("lkUp","Upload","আপলোড");D("lkThAdd","Add thumbnail (optional)","থাম্বনেইল যোগ করুন (ঐচ্ছিক)");D("lkThRm","Remove thumbnail","থাম্বনেইল সরান");D("lkBad","Invalid Drive link. Use a link like https://drive.google.com/file/d/…/view","লিংকটি সঠিক নয়। https://drive.google.com/file/d/…/view ধরনের লিংক দিন।");D("lkDup","This video is already added","এই ভিডিও আগেই যোগ করা আছে");D("lkOk","Video added","ভিডিও যোগ হয়েছে");D("lkHint","Without a thumbnail, the default thumbnail is shown automatically.","থাম্বনেইল না দিলে ডিফল্ট থাম্বনেইল নিজে নিজে দেখাবে।");
var LK={blob:null,url:null,busy:false};
function lkThSet(bl){var b=$("lkth");if(LK.url){URL.revokeObjectURL(LK.url);LK.url=null}LK.blob=bl||null;
  if(bl)LK.url=URL.createObjectURL(bl);
  if(b){b.classList.toggle("has",!!bl);b.innerHTML=bl?'<img alt="" src="'+LK.url+'"><span class="ucam">'+ic("img")+'</span>':ic("img")+'<span>'+tx("lkThAdd")+'</span>'}
  var x=$("lkthx");if(x)x.hidden=!bl}
function lkId(link){var m=String(link||"").match(/\/d\/([\w-]{10,})/)||String(link||"").match(/[?&]id=([\w-]{10,})/)||(/^[\w-]{25,}$/.test(String(link||"").trim())?[0,String(link).trim()]:null);return m?m[1]:""}
function lkGo(){
  if(LK.busy)return;
  if(!API_URL){toast(tx("noApi"));return}
  var id=lkId($("lkl").value);if(!id){toast(tx("lkBad"));$("lkl").focus();return}
  if(find(id)){toast(tx("lkDup"));return}
  var title=$("lkt").value.trim()||tx("videoN",all().length+1),cat=($("upc")&&$("upc").value.trim())||"",bl=LK.blob,go=$("lkgo");
  LK.busy=true;go.disabled=true;go.textContent=tx("upInit");
  function done(){LK.busy=false;go.disabled=false;go.textContent=tx("lkUp")}
  (bl?upThumbBlob(bl,"thumb-"+id+".jpg","").then(function(tid){return tid},function(){toast(tx("upThFail"));return""}):Promise.resolve("")).then(function(tid){
    var it={t:title,c:cat,id:id,d:Date.now()};if(tid)it.th=tid;
    return regPrimary(it).then(function(){
      /* থাম্বনেইল ফাইল পাবলিক (Anyone with the link) করতে setthumb */
      return tid?api({action:"setthumb",pw:PW,id:id,th:tid}).catch(function(){}):0}).then(function(){
      if(!find(id)){VIDEOS.push(it);cacheV()}
      if(LK.url&&tid)LT[id]=LK.url;
      if(window.__upDone)window.__upDone([it]);
      $("lkl").value="";$("lkt").value="";lkThSet(null);lkList();
      toast(tx("lkOk"));
      if(!cur&&!$("dlg").classList.contains("open"))render();else{needRender=true;side()}
    })}).catch(function(){toast(tx("saveFail"))}).then(done)}
function lkHtml(){return'<div class="lkq"><input type="text" id="lkl" class="lkl" inputmode="url" autocomplete="off" placeholder="'+tx("lkLink")+'" aria-label="'+tx("lkLink")+'"><div class="lkr"><span class="lkthw"><button type="button" class="lkth" id="lkth" data-act="lkth" aria-label="'+tx("lkThAdd")+'" title="'+tx("lkThAdd")+'">'+ic("img")+'<span>'+tx("lkThAdd")+'</span></button><button type="button" class="lkthx" id="lkthx" data-act="lkthx" hidden aria-label="'+tx("lkThRm")+'" title="'+tx("lkThRm")+'">'+ic("x")+'</button></span><div class="lkcol"><input type="text" id="lkt" class="lkt" maxlength="150" placeholder="'+tx("lkTitle")+'" aria-label="'+tx("lkTitle")+'"><button type="button" class="pill sub lkgo" id="lkgo" data-act="lkgo">'+tx("lkUp")+'</button></div></div><input type="file" id="lkti" accept="image/*" hidden><p class="m adn">'+tx("lkHint")+'</p></div>'}
function lkBind(){
  var f=$("lkti");if(!f)return;LK.blob=null;LK.url=null;
  f.onchange=function(){var file=f.files&&f.files[0];f.value="";if(!file)return;
    fileToCanvas(file,function(cv){if(!cv){toast(tx("upBad"));return}cv.toBlob(function(bl){if(bl)lkThSet(bl);else toast(tx("upBad"))},"image/jpeg",.86)})};
  $("lkl").onkeydown=$("lkt").onkeydown=function(e){if(e.key==="Enter")lkGo()};
}
/* ===== যোগ করা লিংকের তালিকা (সিরিয়াল ক্রমে) + ডিলিট ===== */
D("lkListT","Added links","যোগ করা লিংক");D("lkDel","Delete","ডিলিট");D("lkDelQ","Delete this video? It will be removed from the site.","এই ভিডিও ডিলিট করবেন? সাইট থেকে মুছে যাবে।");D("lkDeleted","Video deleted","ভিডিও ডিলিট হয়েছে");D("lkNone","No links added yet.","এখনও কোনো লিংক যোগ করা হয়নি।");
function lkList(){
  var el=$("lkls");if(!el)return;
  var a=(VIDEOS||[]).slice().sort(function(x,y){return(Number(x.d)||0)-(Number(y.d)||0)});var lc=$("lkc");if(lc)lc.textContent=a.length;
  el.innerHTML=a.length?a.map(function(v,i){var u="https://drive.google.com/file/d/"+v.id+"/view";
    return'<div class="lkli"><span class="lkn">'+(i+1)+'</span><span class="lkx"><b>'+esc(v.t||"")+'</b><a href="'+u+'" target="_blank" rel="noopener noreferrer">'+u+'</a></span><button type="button" class="ibs lkdl" data-act="lkdel" data-id="'+esc(v.id)+'" aria-label="'+tx("lkDel")+'" title="'+tx("lkDel")+'">'+ic("x")+'</button></div>'}).join(""):'<p class="m">'+tx("lkNone")+'</p>'}
function lkDel(id,btn){
  if(!id||!confirm(tx("lkDelQ")))return;if(btn)btn.disabled=true;
  api({action:"delete",pw:PW,id:id}).then(function(j){
    if(!j||!j.ok)throw 0;
    VIDEOS=VIDEOS.filter(function(x){return x.id!==id});cacheV();lkList();toast(tx("lkDeleted"));
    if(!cur&&!$("dlg").classList.contains("open"))render();else{needRender=true;side()}
  }).catch(function(){if(btn)btn.disabled=false;toast(tx("saveFail"))})}
D("adTitle","Admin panel","অ্যাডমিন প্যানেল");D("adSub","Manage videos, users and tools in one place","ভিডিও, ব্যবহারকারী ও টুলস এক জায়গায়");
function adh(i,t,x){return'<h4 class="adh"><i>'+i+'</i><span>'+t+'</span>'+(x||'')+'</h4>'}
function addPanel(){
  var cs=[];all().forEach(function(v){if(v.c&&cs.indexOf(v.c)<0)cs.push(v.c)});
  pn('<div class="adw"><div class="adhead"><span class="adb">&#9881;</span><div><b>'+tx("adTitle")+'</b><small>'+tx("adSub")+'</small></div></div>'
  +'<section class="adc" id="devUsers"><p class="m">'+tx("ytLoading")+'</p></section>'
  +'<section class="adc">'+adh("&#129520;",tx("duTools"))+'<div class="dvt adt"><button class="pill sub" data-act="analytics"><span class="adi">&#128202;</span><span class="adl">'+tx("anTitle")+'</span></button><button class="pill" data-act="durscan"><span class="adi">&#9201;</span><span class="adl">'+tx("durBtn")+'</span></button><button class="pill" data-act="backup"><span class="adi">&#128190;</span><span class="adl">'+tx("bkBtn")+'</span></button><button class="pill" data-act="inbox"><span class="adi">&#128229;</span><span class="adl">'+tx("inbTitle")+'</span></button><button class="pill" data-act="announce"><span class="adi">&#128226;</span><span class="adl">'+tx("annBtn")+'</span></button><button class="pill" data-act="storage"><span class="adi">&#128451;</span><span class="adl">'+tx("stBtn")+'</span></button><button class="pill" data-act="pushsend"><span class="adi">&#128276;</span><span class="adl">'+tx("pushBtn")+'</span></button></div></section>'
  +'<section class="adc upz">'+adh("&#127910;",tx("duUp"))+'<label class="btn pri adup" for="upf">'+ic("dl").replace("<svg","<svg style=\"transform:rotate(180deg)\"")+tx("upBtn")+'</label><input type="file" id="upf" accept="video/*" multiple hidden><input type="file" id="upti" accept="image/*" hidden><div class="fld"><input type="text" id="upc" list="upcl" maxlength="40" placeholder="'+tx("upCat")+'" aria-label="'+tx("upCat")+'"><datalist id="upcl">'+cs.map(function(c){return'<option value="'+esc(c)+'">'}).join("")+'</datalist></div><div id="upl"></div><p class="m adn">'+tx("upThHint")+'</p><div class="fld" id="upgow" hidden><button class="pill sub" data-act="upgo">'+tx("upGo")+'</button></div><p class="m adn">'+tx("upNote")+'</p></section>'
  +'<section class="adc">'+adh("&#128279;",tx("orLinks"))+lkHtml()+'<button class="pill adsm" id="openAdd">'+tx("lkMulti")+'</button><div id="addBox" hidden>'+tx("bulkHelp")+'<textarea id="bulk" placeholder="'+tx("bulkPh")+'"></textarea><button class="chk on" id="bulkDl" type="button" data-tg="1"><i>'+ic("chk")+'</i><span>'+tx("fDl")+'</span></button><div class="adrow"><button class="pill sub" id="saveBulk">'+tx("save")+'</button><button class="pill" id="exportBtn">'+tx("copyAll")+'</button></div></div></section>'
  +'<section class="adc">'+adh("&#128220;",tx("lkListT"),'<em class="adcnt" id="lkc">0</em>')+'<div id="lkls" class="lkls"></div></section>'
  +'<p class="m" id="msg" role="status"></p></div>');
  lkList();
  $("openAdd").onclick=function(){$("addBox").hidden=false;$("openAdd").hidden=true};
  upBind();lkBind();
  $("saveBulk").onclick=function(){
    var r=parseLines($("bulk").value);
    if(!r.items.length){msg(r.bad?tx("badLinks",r.bad):tx("noNew"));return}
    msg(tx("saving"));
    var items=r.items,done=0,N=100;if(!$("bulkDl").classList.contains("on"))items.forEach(function(it){it.nd=1});
    function step(){
      if(done>=items.length)return Promise.resolve();
      var part=items.slice(done,done+N);
      msg(tx("saving")+" "+Math.min(done+part.length,items.length)+"/"+items.length);
      return api({action:"add",pw:PW,items:part}).then(function(j){
        if(!j.ok)throw 0;
        VIDEOS=VIDEOS.concat(part);cacheV();done+=part.length;return step();
      });
    }
    step().then(function(){
      $("bulk").value="";msg(tx("addedN",items.length,r.bad));if(window.__upDone){window.__upDone(items);window.__upEnd()}lkList();if(!cur)render();
    }).catch(function(){
      if(done){$("bulk").value=items.slice(done).map(function(v){return v.t+" | "+(v.c||"")+" | https://drive.google.com/file/d/"+v.id+"/view"+(v.th?" | https://drive.google.com/file/d/"+v.th+"/view":"")}).join("\n");if(!cur)render()}
      msg(tx("saveFail"));
    });
  };
  $("exportBtn").onclick=function(){var o=VIDEOS.map(function(v){return v.t+" | "+(v.c||"")+" | https://drive.google.com/file/d/"+v.id+"/view"+(v.th?" | https://drive.google.com/file/d/"+v.th+"/view":"")}).join("\n");$("bulk").value=o;try{navigator.clipboard.writeText(o);msg(tx("copied"))}catch(e){msg(tx("copyManual"))}};
  devUsers();
}
