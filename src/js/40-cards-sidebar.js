/* ===== কার্ড ও সারি ===== */
var PB='<span class="pb"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';
function kbtn(id,pid){return'<button class="kb" data-act="menu" data-id="'+esc(id)+'"'+(pid?' data-pl="'+esc(pid)+'"':'')+' aria-label="'+tx("moreActs")+'">'+ic("more")+'</button>'}
function card(v,i){var seen=S.hist.indexOf(v.id)>=0;return'<div class="card" tabindex="0" role="button" data-id="'+esc(v.id)+'" style="--i:'+Math.min(i||0,14)+'"><div class="th">'+art(v)+thumb(v)+(v.c?'<span class="tag" style="--tg:'+hue(v.c)+'">'+esc(v.c)+'</span>':'')+(isNew(v)?'<span class="new">NEW</span>':'')+(seen?'<span class="wd">'+ic("eye")+tx("watchedB")+'</span>':'')+(posGet(v.id)>3?'<span class="rs">'+tx("resumeAt")+' '+fmtT(posGet(v.id))+'</span>':'')+PB+kbtn(v.id)+'</div><div class="ci"><div class="tx"><div class="t">'+esc(v.t)+'</div><div class="m">'+esc(meta(v))+'</div></div></div></div>'}
function rowv(v,i,o){o=o||{};return'<div class="rowv" tabindex="0" role="button" data-id="'+esc(v.id)+'"'+(o.pid?' data-pl="'+esc(o.pid)+'" draggable="true"':'')+' style="--i:'+Math.min(i||0,14)+'">'+(o.rank?'<div class="rk">'+o.rank+'</div>':'')+'<div class="th">'+art(v)+thumb(v)+PB+'</div><div class="bd"><div class="t">'+hl(v.t,o.q)+'</div><div class="m">'+esc(meta(v))+'</div></div><div class="acts">'+(o.acts||"")+kbtn(v.id,o.pid).replace('class="kb"','class="ibs"')+'</div></div>'}
function shelf(title,l,more,fn){return'<section><div class="sec"><h2>'+title+'</h2>'+(more||"")+'</div><div class="railw"><button class="rbtn p" data-act="rail" data-d="-1" aria-label="Prev">'+ic("left")+'</button><div class="rail">'+l.map(fn||card).join("")+'</div><button class="rbtn n" data-act="rail" data-d="1" aria-label="Next">'+ic("right")+'</button></div></section>'}
function emptyHtml(h,p){return'<div class="empty"><svg class="reel" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--ac1)"/><stop offset="1" stop-color="var(--ac2)"/></linearGradient></defs><circle cx="60" cy="60" r="52" fill="none" stroke="url(#eg)" stroke-width="5"/><circle cx="60" cy="60" r="9" fill="url(#eg)"/><g fill="url(#eg)"><circle cx="60" cy="28" r="11"/><circle cx="92" cy="60" r="11"/><circle cx="60" cy="92" r="11"/><circle cx="28" cy="60" r="11"/></g></svg><h2>'+h+'</h2><p>'+p+'</p></div>'}

/* ===== সাইডবার / নিচের নেভ ===== */
function newCount(){return all().filter(function(v){return v.d&&v.d>S.seen}).length}
function side(){
  var cs=[];all().forEach(function(v){if(v.c&&cs.indexOf(v.c)<0)cs.push(v.c)});
  function n(tab,label,icon,cnt){return'<button class="nav'+(V.tab===tab?' on':'')+'" data-tab="'+tab+'">'+ic(icon)+'<span>'+label+'</span>'+(cnt?'<em class="cnt" style="font-style:normal">'+cnt+'</em>':'')+'</button>'}
  var nc=newCount();
  $("side").innerHTML=n("home",tx("home"),"home")+n("trend",tx("trend"),"trend")+n("yt",tx("yt"),"yt")+n("subs",tx("subs"),"subs")+n("new",tx("newVids"),"later",nc||"")
   +'<div class="sep"></div><div class="sh">'+tx("library")+'</div>'+n("liked",tx("liked"),"like")+n("later",tx("later"),"later",S.later.length||"")+n("hist",tx("hist"),"hist")+n("queue",tx("queue"),"queue",S.queue.length||"")+n("playlists",tx("playlists"),"plAdd",S.pl.length||"")+(serGroups().length?n("series",tx("series"),"queue",serGroups().length):"")+(Object.keys(offAll()).length?n("offline",tx("offT"),"dl",Object.keys(offAll()).length):"")
   +S.pl.slice(0,5).map(function(p){return'<button class="nav'+(V.tab==="pl:"+p.id?' on':'')+'" data-tab="pl:'+esc(p.id)+'" style="height:38px;padding-left:34px;font-size:13px"><span>'+esc(p.n)+'</span><em class="cnt" style="font-style:normal">'+p.items.length+'</em></button>'}).join("")
   +n("stats",tx("stats"),"chart")
   +(cs.length?'<div class="sep"></div><div class="sh">'+tx("cats")+'</div>'+cs.map(function(c){return'<button class="nav'+(V.tab==="home"&&V.cat===c?' on':'')+'" data-c="'+esc(c)+'">'+avt({c:c},"xs")+'<span>'+esc(c)+'</span></button>'}).join(""):"")
   +pwaBtn()+'<div class="sep"></div><div class="small">Cinetorium • '+tx("tag")+'</div>';
  var bt=V.tab,lib=["liked","later","hist","queue","playlists","series","offline","stats","you"].indexOf(bt)>=0||/^pl:/.test(bt)||/^ser:/.test(bt);
  function b(tab,label,icon,on){return'<button data-tab="'+tab+'" class="'+(on?"on":"")+'">'+ic(icon)+'<span>'+label+'</span></button>'}
  $("bnav").innerHTML=b("home",tx("home"),"home",bt==="home"||bt==="search")+b("trend",tx("trend"),"trend",bt==="trend")+b("yt",tx("yt"),"yt",bt==="yt")+b("subs",tx("subs"),"subs",bt==="subs"||bt==="new")+b("you",tx("you"),"user",lib);
  var dot=$("bdot");if(dot){dot.hidden=!nc;dot.textContent=nc>9?"9+":nc}
  var tn=$("tn");if(tn){var tb=function(tab,label,on,cnt,x){return'<button data-tab="'+tab+'" class="'+(on?"on":"")+(x?" x":"")+'">'+label+(cnt?'<em>'+cnt+'</em>':"")+'</button>'};
    tn.innerHTML=tb("home",tx("home"),bt==="home"||bt==="search")+tb("trend",tx("trend"),bt==="trend")+tb("yt",tx("yt"),bt==="yt",0,1)+tb("subs",tx("subs"),bt==="subs")+tb("new",tx("newVids"),bt==="new",nc||"",1)+tb("you",tx("library"),lib)}
}
function pwaBtn(){return STAND?"":'<button class="nav" id="pwaB">'+ic("dl")+'<span>'+tx("install")+'</span></button>'}

/* ===== হিরো ===== */