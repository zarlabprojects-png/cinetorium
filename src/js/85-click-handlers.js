/* ===== ক্লিক হ্যান্ডলার ===== */
function shareUrl(id,t){var ts=t>=1?Math.floor(t):0;if(API_URL&&/^https?:$/.test(location.protocol)&&!/claude|localhost/.test(location.hostname))return location.origin+"/v/"+encodeURIComponent(id)+(ts?"?t="+ts:"");return location.href.split("#")[0]+"#v="+id+(ts?"&t="+ts:"")}
function playList(kind,pid,sh){
  var l=kind==="liked"?S.likes.slice().reverse():kind==="later"?S.later.slice().reverse():kind==="queue"?S.queue.slice():(getPl(pid)||{items:[]}).items.slice();
  if(!l.length)return;
  if(sh)l.sort(function(){return Math.random()-.5});
  if(kind==="pl"){if(sh){S.queue=l.slice(1).filter(function(x){return find(x)});save()}watch(l[0],pid);return}
  if(kind==="queue"){watch(l[0]);return}
  S.queue=l.slice(1).filter(function(x){return find(x)});save();watch(l[0]);toast(tx("addedQ"))
}
function act(a,el){
  var id=el.dataset.id,v=id&&find(id);
  switch(a){
  case"play":watch(id);break;
  case"ytmore":ytLoad(true);break;
  case"ytshare":ytShare();break;
  case"rail":var r=el.parentNode.querySelector(".rail");r.scrollBy({left:+el.dataset.d*r.clientWidth*.85,behavior:"smooth"});break;
  case"menu":(function(){var pid=el.dataset.pl,vid=id,items=[
     {i:"queue",l:tx("addQ"),f:function(){queueAdd(vid)}},
     {i:"later",l:S.later.indexOf(vid)>=0?tx("saved"):tx("later"),f:function(){var on=tog(S.later,vid);save();toast(on?tx("saved"):tx("later"));side();if(V.tab==="later"&&!cur)render()}},
     {i:"plAdd",l:tx("addPl"),f:function(){plDlg(vid)}},
     {i:"trash",l:tx("niBtn"),f:function(){niAdd(vid)}},
     {i:"share",l:tx("share"),f:function(){share(vid)}},
     {i:"link",l:tx("copyLk"),f:function(){copyLink(vid)}},
     {i:"dl",l:tx("download"),f:function(){dl(vid)}},
     {i:"dl",l:offHas(vid)?tx("offSaved"):tx("offSave"),f:function(){offStart(vid)}}];
     if(pid)items.push({i:"trash",l:tx("rmPl"),f:function(){var p=getPl(pid);if(p){p.items=p.items.filter(function(x){return x!==vid});save();render()}}});
     if(V.tab==="queue"&&!cur)items.push({i:"trash",l:tx("rmQ"),f:function(){S.queue=S.queue.filter(function(x){return x!==vid});save();render()}});
     pop(el,items)})();break;
  case"later":if(v){var on=tog(S.later,id);save();toast(on?tx("saved"):tx("later"));side();if(cur)paintWatch()}break;
  case"like":if(cur){var lo=tog(S.likes,cur.id);save();gLike(cur.id,lo);paintWatch()}break;
  case"queueadd":queueAdd(id);break;
  case"addpl":plDlg(id);break;
  case"retry":if(cur)startPlay(cur.id);break;
  case"share":share(id);break;
  case"report":(function(){var k="cinetorium_rp",o={};try{o=JSON.parse(lsg(k,"{}"))||{}}catch(e){}var d=new Date().toDateString();if(o[id]!==d){o[id]=d;lss(k,JSON.stringify(o));if(API_URL){try{fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"report",id:id})}).catch(function(){})}catch(e){}}}toast(tx("reported"))})();break;
  case"dl":dl(id);break;case"offsave":offStart(id);break;case"offrm":offConfirmRm(id);break;case"offrm2":closeDlg();offRemove(id);break;case"contrm":posSet(id,0);toast(tx("contRm"));render();break;case"serplay":watch(id);break;
  case"sub":var c=el.dataset.c;tog(S.subsC,c);save();if(cur)paintWatch();else render();break;
  case"theater":$("watch").classList.toggle("theater");break;
  case"mini":miniOn();break;
  case"popup":popOut();break;
  case"expand":expand();break;
  case"closew":closeWatch();break;
  case"next":goNext();break;
  case"prev":goPrev();break;
  case"stopctx":ctx=null;paintWatch();break;
  case"csort":V.csort=V.csort==="top"?"new":"top";paintWatch();break;
  case"cin-post":postCm($("cin").value);break;
  case"cin-cancel":$("cin").value="";$("cinw").classList.remove("open");break;
  case"cmlike":(function(){var f=findCm(el.dataset.cid);if(!f)return;if(S.cl[el.dataset.cid]){delete S.cl[el.dataset.cid];f.c.l=Math.max(0,(f.c.l||1)-1)}else{S.cl[el.dataset.cid]=1;f.c.l=(f.c.l||0)+1}save();if(API_URL)gPost({action:"clike",id:el.dataset.cid,d:S.cl[el.dataset.cid]?1:-1});paintCm()})();break;
  case"cmreply":replyTo=el.dataset.cid;editing=null;paintCm();setTimeout(function(){var i=$("rin");if(i)i.focus()},20);break;
  case"reply-cancel":replyTo=null;paintCm();break;
  case"reply-post":postCm($("rin").value,el.dataset.cid);break;
  case"cmedit":editing=el.dataset.cid;replyTo=null;paintCm();setTimeout(function(){var i=$("edt");if(i)i.focus()},20);break;
  case"edit-cancel":editing=null;paintCm();break;
  case"edit-save":(function(){var f=findCm(el.dataset.cid),t=$("edt").value.trim();if(f&&t){f.c.t=t;f.c.e=1;save();if(API_URL)gPost({action:"cedit",id:f.c.id,t:t.slice(0,600)})}editing=null;paintWatch()})();break;
  case"cmdel":(function(){var f=findCm(el.dataset.cid);if(f){if(API_URL)gPost(ADMIN&&!f.c.o?{action:"cdel",id:f.c.id,pw:PW}:{action:"cdel",id:f.c.id});f.arr.splice(f.i,1);save();paintWatch()}})();break;
  case"clearh":S.hist=[];save();toast(tx("cleared"));render();break;
  case"voice":voiceSearch();break;
  case"clearsrch":S.rs=[];lss(YTK,"[]");save();toast(tx("srchCleared"));if(V.tab==="yt")ytSugHide();else sugShow();break;
  case"clearh2":S.hist=[];S.log=[];save();toast(tx("cleared"));side();break;
  case"clearq":S.queue=[];save();if(cur)paintWatch();else render();break;
  case"hap":S.hap=S.hap?0:1;save();el.classList.toggle("on",!!S.hap);toast(tx(S.hap?"hapOn":"hapOff"));break;   case"ds":S.ds=!S.ds;save();el.classList.toggle("on",S.ds);toast(tx(S.ds?"dsOn":"dsOff"));break;
  case"plshare":(function(){var p=getPl(el.dataset.p);if(!p)return;var l=p.items.filter(function(x){return find(x)});if(!l.length)return;var base=(API_URL&&/^https?:$/.test(location.protocol)&&!/claude|localhost/.test(location.hostname))?location.origin+"/":location.href.split("#")[0],u=base+"#pl="+encodeURIComponent(p.n)+"&i="+l.join(",");shareDlg(u,p.n,tx("plLink"))})();break;
  case"ni":niAdd(id);break;
  case"skipcyc":(function(){var n=el.dataset.sn,o=[0,10,20,30,60],k=(S.sk&&S.sk[n])||0,nx=o[(o.indexOf(k)+1)%o.length];S.sk=S.sk||{};if(nx)S.sk[n]=nx;else delete S.sk[n];save();el.innerHTML="&#9197; "+skLabel(n);toast(skLabel(n))})();break;
  case"catseen":(function(){var c=el.dataset.c,n=0;all().forEach(function(x){if(x.c===c&&S.hist.indexOf(x.id)<0){S.hist.push(x.id);n++}});S.hist=S.hist.slice(0,200);save();toast(tx("seenDone",n));render()})();break;
  case"niclear":S.ni=[];save();toast(tx("niOff"));openSettings();if(!cur)render();break;
  case"goal":S.goal=+el.dataset.m||0;save();openSettings();break;
  case"hp":S.hp=!S.hp;save();el.classList.toggle("on",S.hp);break;
  case"playlist":playList(el.dataset.k,el.dataset.p,el.dataset.sh);break;
  case"newpl":nameDlg(tx("newPl"),"","plmk");break;
  case"plmk":(function(){var n=$("npn").value.trim();if(!n)return;var p={id:uid(),n:n,items:[]};S.pl.push(p);save();closeDlg();toast(tx("plCreated"));render()})();break;
  case"plnew":(function(){var n=$("npn").value.trim();if(!n)return;var p={id:uid(),n:n,items:[id]};S.pl.push(p);save();toast(tx("plCreated"));plDlg(id);side()})();break;
  case"plt":(function(){var on=addToPl(el.dataset.p,id);el.classList.toggle("on",on);side()})();break;
  case"renpl":(function(){var p=getPl(el.dataset.p);if(p)nameDlg(tx("rename"),p.n,"plren",p.id)})();break;
  case"plren":(function(){var p=getPl(el.dataset.p),n=$("npn").value.trim();if(p&&n){p.n=n;save();closeDlg();render()}})();break;
  case"delpl":(function(){var pid=el.dataset.p;dlg('<h3>'+tx("delPl")+'?</h3><div class="fld" style="justify-content:flex-end"><button class="pill" data-act="dclose">'+tx("cancel")+'</button><button class="pill sub" data-act="delpl2" data-p="'+esc(pid)+'">'+tx("confirmYes")+'</button></div>')})();break;
  case"delpl2":S.pl=S.pl.filter(function(p){return p.id!==el.dataset.p});save();closeDlg();go("playlists");break;
  case"mv":(function(){var p=getPl(el.dataset.p),i=p.items.indexOf(id),j=i+ +el.dataset.d;if(j<0||j>=p.items.length)return;var t=p.items[i];p.items[i]=p.items[j];p.items[j]=t;save();render()})();break;
  case"upgo":upGo();break;
  case"lkth":(function(){var t=$("lkti");if(t)t.click()})();break;
  case"lkthx":lkThSet(null);break;
  case"lkgo":lkGo();break;
  case"lkdel":lkDel(el.dataset.id,el);break;
  case"upth":(function(){var i=+el.dataset.i,u=UP[i];if(!u||u.state)return;thIdx=i;var t=$("upti");if(t)t.click()})();break;
  case"chth":chThumb(id);break;
  case"upx":(function(){var u=UP[+el.dataset.i];if(!u)return;if(u.state==="run"||u.state==="init"||u.state==="th"){u.state="cancel";if(u.xhr)u.xhr.abort();upPaint(+el.dataset.i)}else{upFree(u);UP.splice(+el.dataset.i,1);upBind()}})();break;
  case"dclose":closeDlg();break;
  case"settings":openSettings();break;
  case"hue":S.hue=+el.dataset.h;save();openSettings();render();if(cur)paintWatch();break;
  case"themeset":setTheme(el.dataset.t);openSettings();break;
  case"kbd":kbdDlg();break;
  case"export":(function(){var o=JSON.stringify({cinetorium:3,S:S,store:store}),b=$("bk");b.value=o;b.select();try{var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([o],{type:"application/json"}));a.download="cinetorium-backup.json";document.body.appendChild(a);a.click();a.remove()}catch(e){}try{navigator.clipboard.writeText(o);toast(tx("copied"))}catch(e){toast(tx("copyManual"))}})();break;
  case"import":(function(){try{var o=JSON.parse($("bk").value);if(!o||typeof o!=="object"||!o.S||typeof o.S!=="object"||Array.isArray(o.S))throw 0;var _n={};Object.keys(o.S).forEach(function(k){if(k==="__proto__"||k==="constructor"||k==="prototype")return;var a=S[k],b=o.S[k];if(a===undefined){if(b===null||typeof b==="function")return;_n[k]=b;return}if(Array.isArray(a)){if(Array.isArray(b))_n[k]=b.filter(function(x){return typeof x!=="function"}).slice(0,5000)}else if(a&&typeof a==="object"){if(b&&typeof b==="object"&&!Array.isArray(b))_n[k]=b}else if(typeof a===typeof b)_n[k]=b});S=Object.assign(S,_n);if(Array.isArray(o.store))store=o.store.filter(function(x){return x&&typeof x==="object"&&typeof x.id==="string"});save();toast(tx("importOk"));render()}catch(e){toast(tx("importBad"))}})();break;
  case"delv":(function(){var did=cur.id;dlg('<h3>'+tx("confirmDel")+'</h3><div class="fld" style="justify-content:flex-end"><button class="pill" data-act="dclose">'+tx("cancel")+'</button><button class="pill sub" data-act="delv2" data-id="'+esc(did)+'">'+tx("confirmYes")+'</button></div>')})();break;
  case"editv":(function(){var v=find(id);if(!v)return;var F=function(i,l,x,m){return'<label class="m" for="'+i+'">'+l+'</label>'+(m?'<textarea class="pwi" id="'+i+'" rows="2" style="width:100%">'+esc(x||"")+'</textarea>':'<input class="pwi" id="'+i+'" type="text" style="width:100%" value="'+esc(x||"")+'">')};
    dlg('<h3>'+tx("editV")+'</h3>'+F("ev_t",tx("fTitle"),v.t)+F("ev_c",tx("fCat"),v.c)+F("ev_ch",tx("fCh"),v.ch,1)+F("ev_sr",tx("fSr"),v.sr)+F("ev_co",tx("fCo"),v.co)+'<label class="m" for="ev_pa">'+tx("fPub")+'</label><input class="pwi" id="ev_pa" type="datetime-local" style="width:100%" value="'+(v.pa?(function(d){var z=function(n){return(n<10?"0":"")+n};return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())+"T"+z(d.getHours())+":"+z(d.getMinutes())})(new Date(v.pa)):"")+'">'+subF(v)+'<button class="chk'+(v.fe?' on':'')+'" id="ev_fe" type="button" data-tg="1"><i>'+ic("chk")+'</i><span>'+tx("fFe")+'</span></button><button class="chk'+(v.hd?' on':'')+'" id="ev_hd" type="button" data-tg="1"><i>'+ic("chk")+'</i><span>'+tx("fHd")+'</span></button><button class="chk'+(v.nd?'':' on')+'" id="ev_dl" type="button" data-tg="1"><i>'+ic("chk")+'</i><span>'+tx("fDl")+'</span></button><div class="fld" style="justify-content:flex-end"><button class="pill" data-act="dclose">'+tx("cancel")+'</button><button class="pill sub" data-act="evsave" data-id="'+esc(id)+'">'+tx("saveE")+'</button></div>')})();break;
  case"analytics":showAnalytics();break;
  case"durscan":scanDur();break;
  case"backup":doBackup();break;
  case"inbox":showInbox();break;
  case"inbdel":inbDel(el.dataset.cid);break;
  case"inbopen":closeDlg();watch(el.dataset.id);break;
  case"inbclr":inbClr(el.dataset.id);break;
  case"inbhide":inbHide(el.dataset.id);break;
  case"copylink":copyLink(id);break;
  case"shcopy":if(SHD)copyText(SHD.u,SHD.m);break;
  case"shnative":if(SHD){try{navigator.share({title:SHD.t,url:SHD.u}).then(closeDlg,function(){})}catch(e){}}break;
  case"stillgo":closeDlg();goNext();break;
  case"shqr":(function(){var q=$("shQ");if(!q||!SHD)return;var g=$("shG");if(q.innerHTML){q.innerHTML="";if(g)g.hidden=false;return}if(g)g.hidden=true;q.innerHTML=qrSvg(SHD.u,196)+'<p class="m">'+tx("shQrH")+'</p>'})();break;
  case"shts":if(SHD&&SHD.id)share(SHD.id,SHD.on?0:SHD.ct);break;
  case"shco":if(SHD)copyText(SHD.u,tx("shCo").replace("{n}",el.dataset.n||""));setTimeout(closeDlg,50);break;
  case"shclose":setTimeout(closeDlg,50);break;
  case"evsave":(function(){var g=function(i){return($(i).value||"").trim()},ch=$("ev_fe").classList.contains("on"),hd=$("ev_hd").classList.contains("on"),b={action:"update",pw:PW,id:id,t:g("ev_t").slice(0,150),c:g("ev_c").slice(0,40),ch:g("ev_ch").slice(0,1500),sr:g("ev_sr").slice(0,80),fe:ch?1:0,hd:hd?1:0,nd:$("ev_dl").classList.contains("on")?0:1,co:g("ev_co").slice(0,100),pa:($("ev_pa")&&$("ev_pa").value)?(new Date($("ev_pa").value).getTime()||0):0};if(!b.t){return}
    var sbT=$("ev_sub")?$("ev_sub").value:"",sbX=!!($("ev_subx")&&$("ev_subx").classList.contains("on"));
    api(b).then(function(j){if(!j.ok){toast(tx("saveFail"));return}capSave(id,sbT,sbX);VIDEOS.forEach(function(x){if(x.id===id){x.t=b.t;x.c=b.c;x.ch=b.ch||undefined;x.sr=b.sr||undefined;x.fe=b.fe||undefined;x.hd=b.hd||undefined;x.nd=b.nd||undefined;x.pa=b.pa||undefined;x.co=b.co||undefined}});cacheV();closeDlg();if(cur&&cur.id===id){cur=find(id)||cur;paintWatch()}render();toast(tx("saved2"))}).catch(function(){toast(tx("saveFail"))})})();break;
  case"delv2":api({action:"delete",pw:PW,id:id}).then(function(j){if(j.ok){VIDEOS=VIDEOS.filter(function(x){return x.id!==id});cacheV();closeDlg();closeWatch();render()}else toast(tx("saveFail"))}).catch(function(){toast(tx("saveFail"))});break;
  }
}
