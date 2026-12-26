/* ===== v147: দেখার প্রগ্রেস, "চালিয়ে যান" সারি, সিরিজ পেজ, অফলাইন সেভ ===== */
var _PM=null;function pmAll(){if(!_PM){try{_PM=JSON.parse(lsg("cinetorium_pmeta","{}"))||{}}catch(e){_PM={}}}return _PM}
var _DN=null;function doneAll(){if(!_DN){try{_DN=JSON.parse(lsg("cinetorium_done","{}"))||{}}catch(e){_DN={}}}return _DN}
function isDone(i){return!!doneAll()[i]}
function markDone(i){if(!i)return;var o=doneAll();if(o[i])return;o[i]=1;var k=Object.keys(o);if(k.length>1500)delete o[k[0]];lss("cinetorium_done",JSON.stringify(o))}
function vidDur(v){return((pmAll()[v.id]||{}).d)||v.du||0}
function vidFrac(v){if(isDone(v.id))return 1;var p=posGet(v.id);if(p<=3)return 0;var du=vidDur(v);return du?Math.min(.99,p/du):0}
function listProg(l){var d=0,f=0;l.forEach(function(v){if(isDone(v.id))d++;f+=vidFrac(v)});return{done:d,n:l.length,pct:l.length?Math.round(100*f/l.length):0}}
function progBar(pr){return'<div class="panel pgp"><div class="hbar"><span>'+tx("progress")+'</span><div class="tr"><i style="width:'+pr.pct+'%"></i></div><b>'+pr.pct+'%</b></div><p class="m" style="margin:6px 0 0">'+tx("serProg",pr.done,pr.n)+'</p></div>'}
/* ---- চালিয়ে যান: শুধু অর্ধেক দেখা ভিডিও, সবচেয়ে নতুন আগে ---- */
function contList(){var o=posAll(),m=pmAll(),a=[];Object.keys(o).forEach(function(id){var v=find(id);if(!v||S.ni.indexOf(id)>=0)return;var p=o[id];if(p<=3)return;var du=vidDur(v);if(du&&p>=du*.95)return;a.push({v:v,s:(m[id]&&m[id].s)||0,h:S.hist.indexOf(id)})});
  a.sort(function(x,y){return(y.s-x.s)||((x.h<0?999:x.h)-(y.h<0?999:y.h))});return a.slice(0,12).map(function(x){return x.v})}
function contCard(v,i){var p=posGet(v.id),du=vidDur(v),pc=du?Math.max(3,Math.min(100,Math.round(p/du*100))):0;
  var x=(pc?'<div class="cprog"><i style="width:'+pc+'%"></i></div>':'')+'<button type="button" class="crm" data-act="contrm" data-id="'+esc(v.id)+'" aria-label="'+esc(tx("contRm"))+'" title="'+esc(tx("contRm"))+'">&times;</button>';
  return card(v,i).replace('</div><div class="ci">',x+'</div><div class="ci">')}
/* ---- সিরিজ: নাম#পর্ব ফরম্যাটের sr ফিল্ড থেকে ---- */
function serGroups(){var m={},o=[];all().forEach(function(v){var s=serOf(v);if(!s)return;(m[s.n]=m[s.n]||[]).push(v)});Object.keys(m).forEach(function(n){var l=m[n].sort(function(a,b){return serOf(a).e-serOf(b).e});if(l.length>=2)o.push({n:n,l:l})});return o}
function serNext(g){for(var i=0;i<g.l.length;i++)if(!isDone(g.l[i].id))return g.l[i];return g.l[0]}
function serCard(g,i){var v=g.l[0],pr=listProg(g.l);return'<div class="card plc" tabindex="0" role="button" data-tab="ser:'+esc(g.n)+'" style="--i:'+Math.min(i||0,14)+'"><div class="th">'+thumb(v)+'<div class="cn">'+g.l.length+'<small>'+tx("serEpsL")+'</small></div>'+(pr.pct?'<div class="cprog"><i style="width:'+pr.pct+'%"></i></div>':'')+'</div><div class="ci"><div class="t">'+esc(g.n)+'</div><div class="m">'+(pr.pct?pr.pct+'% · ':'')+tx("serProg",pr.done,pr.n)+'</div></div></div>'}
function serRow(v,i){var s=serOf(v),f=vidFrac(v),d=f>=1?'<span class="sdn">'+ic("chk")+'</span>':(f>0?'<div class="cprog"><i style="width:'+Math.round(f*100)+'%"></i></div>':'');
  return rowv(v,i,{rank:s?s.e:i+1}).replace('</div><div class="bd">',d+'</div><div class="bd">')}
function vSeriesTab(){var g=serGroups();return header(tx("series"),g.length?tx("vids",g.length):"")+(g.length?'<div class="grid">'+g.map(serCard).join("")+'</div>':emptyHtml(tx("empty"),tx("serNone")))}
function vSer(n){var g=serGroups().filter(function(x){return x.n===n})[0];if(!g){V.tab="series";return vSeriesTab()}
  var pr=listProg(g.l),nx=serNext(g),st=pr.pct>0,so=serOf(nx);
  var acts='<button class="pill sub" data-act="serplay" data-id="'+esc(nx.id)+'">'+ic("play")+(st?tx("serCont"):tx("serStart"))+(so?' · '+tx("ep")+' '+so.e:'')+'</button>'+(st?'<button class="pill" data-act="serplay" data-id="'+esc(g.l[0].id)+'">'+tx("serFirst")+'</button>':'');
  return header(esc(n),tx("vids",g.l.length),acts)+progBar(pr)+'<div class="rows">'+g.l.map(serRow).join("")+'</div>'}
/* ===== অফলাইন সেভ: ভিডিও ফোনের IndexedDB-তে থাকে, নেট ছাড়াই চলে ===== */
var OFF_MAX=150*1024*1024,OFFM=null,OFFS={id:"",p:0,ab:null,tok:0,url:"",db:null};
function offAll(){if(!OFFM){try{OFFM=JSON.parse(lsg("cinetorium_off","{}"))||{}}catch(e){OFFM={}}}return OFFM}
function offHas(id){return!!offAll()[id]}
function offMetaSave(){lss("cinetorium_off",JSON.stringify(offAll()))}
function offTotal(){var t=0,o=offAll();Object.keys(o).forEach(function(k){t+=o[k].s||0});return t}
function fmtSz(b){return b>=1048576?(b/1048576).toFixed(b>=1e8?0:1)+" MB":Math.max(1,Math.round(b/1024))+" KB"}
function offDB(){return new Promise(function(ok,no){if(OFFS.db)return ok(OFFS.db);if(!window.indexedDB)return no(new Error("idb"));var r=indexedDB.open("cinetorium_off",1);r.onupgradeneeded=function(){if(!r.result.objectStoreNames.contains("v"))r.result.createObjectStore("v")};r.onsuccess=function(){OFFS.db=r.result;ok(r.result)};r.onerror=function(){no(r.error)}})}
function idbDo(mode,fn){return offDB().then(function(db){return new Promise(function(ok,no){var tx_=db.transaction("v",mode),st=tx_.objectStore("v"),rq=fn(st);tx_.oncomplete=function(){ok(rq&&rq.result)};tx_.onerror=tx_.onabort=function(){no(tx_.error||new Error("idb"))}})})}
function idbGet(id){return idbDo("readonly",function(s){return s.get(id)})}
function idbPut(id,val){return idbDo("readwrite",function(s){return s.put(val,id)})}
function idbDel(id){return idbDo("readwrite",function(s){return s.delete(id)})}
/* ভিডিওর src বসায়: অফলাইন কপি থাকলে সেটা, নইলে Drive */
function offSet(src,id){var tk=++OFFS.tok;if(OFFS.url){try{URL.revokeObjectURL(OFFS.url)}catch(e){}OFFS.url=""}
  if(src!==id||!offHas(id)||!window.indexedDB){pv.src=dUrl(src);return}
  idbGet(id).then(function(r){if(tk!==OFFS.tok)return;if(r&&r.parts&&r.parts.length){OFFS.url=URL.createObjectURL(new Blob(r.parts,{type:r.type||"video/mp4"}));pv.src=OFFS.url}else{delete offAll()[id];offMetaSave();offPaint(id);pv.src=dUrl(src)}}).catch(function(){if(tk===OFFS.tok)pv.src=dUrl(src)})}
function offLabel(id){if(OFFS.id===id)return ic("dl")+tx("offSaving")+" "+Math.round(OFFS.p*100)+"%";if(offHas(id))return ic("chk")+tx("offSaved");return ic("dl")+tx("offSave")}
function offBtn(id){return'<button class="pill'+(offHas(id)?' act':'')+'" data-act="offsave" data-id="'+esc(id)+'">'+offLabel(id)+'</button>'}
function offPaint(id){var a=document.querySelectorAll('[data-act="offsave"]');for(var i=0;i<a.length;i++)if(a[i].dataset.id===id){a[i].innerHTML=offLabel(id);a[i].classList.toggle("act",offHas(id))}}
function b64blob(s){var b=atob(s),n=b.length,u=new Uint8Array(n);for(var i=0;i<n;i++)u[i]=b.charCodeAt(i);return new Blob([u],{type:"video/mp4"})}
/* সরাসরি Drive থেকে (ব্রাউজার CORS দিলে); না দিলে Apps Script-এর টুকরো-ডাউনলোডে যায় */
function offDirect(id,prog,ab){return fetch(dUrl(id),{mode:"cors",credentials:"omit"}).then(function(r){
  if(!r.ok||!r.body)throw{code:"nodirect"};var ct=(r.headers.get("content-type")||"").toLowerCase();if(ct.indexOf("video")<0&&ct.indexOf("octet")<0)throw{code:"nodirect"};
  var size=+r.headers.get("content-length")||0;if(size>OFF_MAX)throw{code:"big"};
  var rd=r.body.getReader(),parts=[],buf=[],bl=0,got=0;
  function flush(){if(buf.length){parts.push(new Blob(buf));buf=[];bl=0}}
  function pump(){if(ab.v){try{rd.cancel()}catch(e){}throw"cancel"}
    return rd.read().then(function(x){if(x.done){flush();return{parts:parts,size:got,type:ct.indexOf("video")>=0?ct.split(";")[0]:"video/mp4"}}
      buf.push(x.value);bl+=x.value.length;got+=x.value.length;if(bl>4194304)flush();
      if(got>OFF_MAX){try{rd.cancel()}catch(e){}throw{code:"big"}}prog(size?got/size:0);return pump()})}
  return pump()})}
function offChunks(id,prog,ab){var parts=[],n=0;
  function one(k,tr){if(ab.v)return Promise.reject("cancel");
    return fetch(API_URL+(API_URL.indexOf("?")<0?"?":"&")+"action=vchunk&id="+encodeURIComponent(id)+"&n="+k).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.ok){var e={code:(j&&j.error)||"fail"};if(e.code==="busy"||e.code==="fail"){if(tr<3)return new Promise(function(ok){setTimeout(ok,1500*(tr+1))}).then(function(){return one(k,tr+1)})}throw e}return j},function(err){if(tr<3)return new Promise(function(ok){setTimeout(ok,1500*(tr+1))}).then(function(){return one(k,tr+1)});throw err})}
  function next(){return one(n,0).then(function(j){parts.push(b64blob(j.d));n++;prog(Math.min(1,n/j.chunks));if(n<j.chunks)return next();return{parts:parts,size:j.size,type:"video/mp4"}})}
  return next()}
function offFetch(id,prog,ab){return offDirect(id,prog,ab).catch(function(e){if(ab.v||e==="cancel")throw"cancel";if(e&&e.code==="big")throw e;if(!API_URL)throw e;return offChunks(id,prog,ab)})}
function offStart(id){var v=find(id);if(!v)return;
  if(v.nd){toast(tx("dlOff"));return}
  if(offHas(id)){offConfirmRm(id);return}
  if(OFFS.id){if(OFFS.id===id){OFFS.ab.v=1;toast(tx("offCancel"))}else toast(tx("offBusy"));return}
  if(!navigator.onLine){toast(tx("offNeedNet"));return}
  if(!window.indexedDB){toast(tx("offFail"));return}
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
  var ab={v:0};OFFS.id=id;OFFS.p=0;OFFS.ab=ab;offPaint(id);
  function prog(f){OFFS.p=f;offPaint(id)}
  var chk=(navigator.storage&&navigator.storage.estimate)?navigator.storage.estimate().then(function(e){if(e&&e.quota&&e.quota-e.usage<30*1048576)throw{code:"full"}},function(){}):Promise.resolve();
  chk.then(function(){return offFetch(id,prog,ab)}).then(function(res){if(ab.v)throw"cancel";
    return idbPut(id,{parts:res.parts,type:res.type,size:res.size,t:Date.now()}).then(function(){offAll()[id]={s:res.size,t:Date.now()};offMetaSave();toast(tx("offDone"))})})
  .catch(function(e){if(e==="cancel"||ab.v)return;toast(e&&e.code==="big"?tx("offBig").replace("{n}",Math.round(OFF_MAX/1048576)):(e&&(e.code==="full"||e.name==="QuotaExceededError"))?tx("offFull"):tx("offFail"))})
  .then(function(){OFFS.id="";OFFS.ab=null;OFFS.p=0;offPaint(id);if(V.tab==="offline"&&!cur)render();side()})}
function offConfirmRm(id){dlg('<h3>'+tx("offRmQ")+'</h3><div class="fld" style="justify-content:flex-end;margin-top:14px;gap:8px"><button class="pill" data-act="dclose">'+tx("cancel")+'</button><button class="pill sub" data-act="offrm2" data-id="'+esc(id)+'">'+tx("offRmB")+'</button></div>')}
function offRemove(id){idbDel(id).catch(function(){});delete offAll()[id];offMetaSave();toast(tx("offRemoved"));offPaint(id);if(cur&&cur.id===id&&pv&&pv.dataset.id===id&&OFFS.url){/* চলমান কপি চলতে থাকে */}if(V.tab==="offline"&&!cur)render();side()}
function vOffline(){var o=offAll(),l=Object.keys(o).map(find).filter(Boolean);
  return header(tx("offT"),l.length?tx("vids",l.length)+" · "+fmtSz(offTotal()):"")+(l.length?'<div class="rows">'+l.map(function(v,i){return rowv(v,i,{acts:'<button class="ibs" data-act="offrm" data-id="'+esc(v.id)+'" aria-label="'+esc(tx("offRmB"))+'" title="'+esc(tx("offRmB"))+'">'+ic("trash")+'</button>'})}).join("")+'</div>':emptyHtml(tx("empty"),tx("offEmpty")))}
function offBanner(){if(navigator.onLine!==false||!Object.keys(offAll()).length)return"";return'<div class="panel offb"><span>'+tx("offBan")+'</span><button class="pill sub" data-tab="offline">'+tx("offOpen")+'</button></div>'}
