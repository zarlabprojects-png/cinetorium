/* ===== পেজ রেন্ডার ===== */
function header(title,sub,acts){return'<div class="vh"><div><h1>'+title+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div><div class="acts">'+(acts||"")+'</div></div>'}
function sortSel(cur,list){return'<select class="sel" id="sortSel" aria-label="Sort">'+list.map(function(k){return'<option value="'+k[0]+'"'+(k[0]===cur?' selected':'')+'>'+k[1]+'</option>'}).join("")+'</select>'}
function sortOpts(){return[["new",tx("sortNew")],["old",tx("sortOld")],["views",tx("sortViews")],["az",tx("sortAZ")]]}
function chipsHtml(l){var cats=[ALL],h="";l.forEach(function(v){if(v.c&&cats.indexOf(v.c)<0)cats.push(v.c)});if(cats.length>1)h='<div class="chips">'+cats.map(function(c){return'<button class="chip'+(c===V.cat?' on':'')+'" data-c="'+esc(c)+'">'+esc(c===ALL?tx("all"):c)+'</button>'}).join("")+'</div>';return h+durHtml()}
function hsvg(p){return'<svg class="i" viewBox="0 0 24 24"><path d="'+p+'"/></svg>'}
var HP_PLAY="M8 5v14l11-7z",HP_ADD="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z",HP_CHK="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z";
function heroLater(on){return hsvg(on?HP_CHK:HP_ADD)+tx("later")}
function heroHtml(l){
  var f=l.filter(function(v){return v.fe}).sort(function(a,b){return(b.d||0)-(a.d||0)}).slice(0,5),want=Math.min(5,l.length);
  if(f.length<want){var ex=sorted(l,"trend").filter(function(v){return f.indexOf(v)<0});f=f.concat(ex.slice(0,want-f.length))}
  if(!f.length)return"";
  var sl=f.map(function(v,k){var so=serOf(v),tg='';
    if(v.fe)tg+='<i class="o">'+tx("pick")+'</i>';else if(isNew(v))tg+='<i class="o">NEW</i>';
    if(v.c)tg+='<i>'+esc(v.c)+'</i>';if(so)tg+='<i>'+tx("ep")+' '+so.e+'</i>';
    var on=S.later.indexOf(v.id)>=0;
    return'<div class="hs'+(k===0?' on':'')+'" role="group" aria-roledescription="slide" aria-label="'+(k+1)+' / '+f.length+'" data-id="'+esc(v.id)+'"><div class="hb">'+art(v)+(k===0?thumb(v,960).replace('loading="lazy"','loading="eager" fetchpriority="high"'):thumb(v,960))+'</div><div class="hv"></div><div class="hi"><div class="hk">'+tg+'</div><h2>'+esc(v.t)+'</h2><div class="hm">'+esc(meta(v))+'</div><div class="ha"><button class="hbtn pr" data-act="play" data-id="'+esc(v.id)+'">'+hsvg(HP_PLAY)+tx("watchNow")+'</button><button class="hbtn" data-hl="'+esc(v.id)+'">'+heroLater(on)+'</button></div></div></div>'}).join("");
  var dots=f.length>1?'<div class="hd">'+f.map(function(v,k){return'<button data-hd="'+k+'" class="'+(k===0?'on':'')+'" aria-label="'+(k+1)+'"><b><i></i></b></button>'}).join("")+'</div><div class="hn"><button data-hd="p" aria-label="Prev">'+ic("left")+'</button><button data-hd="n" aria-label="Next">'+ic("right")+'</button></div>':'';
  return'<section class="hero" id="hero" role="region" aria-roledescription="carousel" aria-label="'+tx("pick")+'">'+sl+dots+'</section>';
}
var HI=0,HZ={},HO=null,HT=0,HE=0,HL=0;
/* v117: স্লাইড নিজে নিজে বদলায় — CSS অ্যানিমেশনের ওপর নির্ভর না করে টাইমারে (৬.৫ সেকেন্ড); হোভার/ফোকাসে থামে (টাচে ভুয়া hover ধরে না), আঙুল ধরলে, লুকানো ট্যাবে বা হিরো স্ক্রিনের বাইরে গেলে থামে */
function HOV(){try{return matchMedia("(hover:hover) and (pointer:fine)").matches}catch(e){return false}}
function heroTimer(){if(HT)return;HL=Date.now();HT=setInterval(function(){var h=$("hero"),n=Date.now(),dt=n-HL;HL=n;if(!h||h.classList.contains("na")){HE=0;return}if(h.classList.contains("pz")||document.hidden)return;HE+=dt;if(HE>=6500){HE=0;heroGo("n")}},200)}
function heroPz(r,on){var h=$("hero");if(on)HZ[r]=1;else delete HZ[r];if(h)h.classList.toggle("pz",Object.keys(HZ).length>0)}
function heroGo(i){var h=$("hero");if(!h)return;var sl=h.querySelectorAll(".hs"),ds=h.querySelectorAll(".hd button");if(!sl.length)return;
  if(i==="p")i=HI-1;else if(i==="n")i=HI+1;i=(i+sl.length)%sl.length;HI=i;HE=0;
  for(var k=0;k<sl.length;k++){sl[k].classList.toggle("on",k===i);sl[k].setAttribute("aria-hidden",k===i?"false":"true");if(ds[k]){ds[k].classList.toggle("on",k===i);ds[k].setAttribute("aria-current",k===i?"true":"false")}}}
function heroInit(){var h=$("hero");if(HO){HO.disconnect();HO=null}if(!h)return;
  var n=h.querySelectorAll(".hs").length;HI=n?HI%n:0;heroGo(HI);
  delete HZ.h;delete HZ.t;delete HZ.f;h.classList.toggle("pz",Object.keys(HZ).length>0);
  if(n<2)h.classList.add("na");
  HE=0;heroTimer();
  h.addEventListener("mouseenter",function(){if(HOV())heroPz("h",1)});h.addEventListener("mouseleave",function(){heroPz("h",0)});
  h.addEventListener("focusin",function(e){try{if(e.target.matches(":focus-visible"))heroPz("f",1)}catch(x){}});h.addEventListener("focusout",function(){heroPz("f",0)});
  h.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){heroGo("n");e.preventDefault()}else if(e.key==="ArrowLeft"){heroGo("p");e.preventDefault()}});
  if(window.IntersectionObserver){HO=new IntersectionObserver(function(en){heroPz("o",!en[0].isIntersecting)},{threshold:.25});HO.observe(h)}
  var x0=null;h.addEventListener("touchstart",function(e){x0=e.touches.length===1?e.touches[0].clientX:null;heroPz("t",1)},{passive:true});
  var te=function(e){heroPz("t",0);if(x0===null||!e.changedTouches||!e.changedTouches[0])return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>48)heroGo(dx<0?"n":"p")};
  h.addEventListener("touchend",te,{passive:true});h.addEventListener("touchcancel",te,{passive:true})}
document.addEventListener("visibilitychange",function(){heroPz("v",document.hidden)});
function vHome(){
  var l0=sorted(niF(all()),"new"),l=durF(l0);
  if(!l0.length)return emptyHtml(tx("noneYet"),tx("soon")+(ADMIN?"<br><span style='font-size:12.5px;opacity:.8'>"+tx("emptyHint")+"</span>":""));
  var cats=[];l0.forEach(function(v){if(v.c&&cats.indexOf(v.c)<0)cats.push(v.c)});
  if(V.cat!==ALL&&cats.indexOf(V.cat)<0)V.cat=ALL;
  if(!l.length)return chipsHtml(l0)+emptyHtml(tx("durNone"),"");
  if(V.cat!==ALL){var cl=sorted(l.filter(function(v){return v.c===V.cat}),V.sort);
    return chipsHtml(l0)+header(esc(V.cat),tx("vids",cl.length),subBtn(V.cat)+'<button class="pill" data-act="catseen" data-c="'+esc(V.cat)+'">'+tx("seenAll")+'</button>'+sortSel(V.sort,sortOpts()))+'<div class="grid">'+cl.map(card).join("")+'</div>'}
  var h=contList(),h2="",sg=serGroups();
  h2=offBanner()+heroHtml(l)+chipsHtml(l0);
  if(h.length)h2+=shelf(tx("cont"),h,"",contCard);
  if(sg.length)h2+=shelf(tx("series"),sg.slice(0,12),'<button class="more" data-tab="series">'+tx("seeAll")+'</button>',serCard);
  var lw=find(S.hist[0]);if(lw){var by=related(lw).filter(function(x){return S.hist.indexOf(x.id)<0}).slice(0,10);if(by.length>=3)h2+=shelf((LANG==="bn"?"দেখেছেন বলে: ":"Because you watched ")+esc(lw.t),by)}
  if(l.length>=5)h2+=shelf(tx("top10"),top10(l),"",topCard);
  var fy=forYou(l);if(fy.length>=3)h2+=shelf(tx("forYou"),fy);
  colls(l).forEach(function(c){h2+=shelf(esc(c[0]),sorted(c[1],"new").slice(0,12))});
  if(l.length>=4)h2+=shelf(tx("trendNow"),sorted(l,"trend").slice(0,10),'<button class="more" data-tab="trend">'+tx("seeAll")+'</button>');
  if(cats.length>1)cats.forEach(function(c){var cl=l.filter(function(v){return v.c===c});h2+=shelf(esc(c),cl.slice(0,12),'<button class="more" data-c="'+esc(c)+'">'+tx("seeAll")+'</button>')});
  h2+='<section><div class="sec"><h2>'+tx("latest")+'</h2>'+sortSel(V.sort,sortOpts())+'</div><div class="grid">'+sorted(l,V.sort).map(card).join("")+'</div></section>';
  return h2+'<footer class="foot"><div class="fc"><div class="fl"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#f5164e"/><g fill="#fff"><circle cx="16" cy="8" r="3"/><circle cx="23.6" cy="13.5" r="3"/><circle cx="20.7" cy="22.5" r="3"/><circle cx="11.3" cy="22.5" r="3"/><circle cx="8.4" cy="13.5" r="3"/><circle cx="16" cy="16" r="1.8"/></g></svg><span class="fw">cine<b>torium</b></span></div><p>'+tx("tag")+'</p></div>'
    +'<div class="fc"><h4>'+(LANG==="bn"?"এক্সপ্লোর":"Explore")+'</h4><button data-tab="home">'+tx("home")+'</button><button data-tab="trend">'+tx("trend")+'</button><button data-tab="new">'+tx("newVids")+'</button><button data-tab="subs">'+tx("subs")+'</button></div>'
    +'<div class="fc"><h4>'+(LANG==="bn"?"তথ্য":"Info")+'</h4><a href="/privacy.html">'+(LANG==="bn"?"গোপনীয়তা":"Privacy")+'</a><a href="/terms.html">'+(LANG==="bn"?"শর্ত":"Terms")+'</a><a href="/copyright.html">'+(LANG==="bn"?"কপিরাইট":"Copyright")+'</a><a href="/contact.html">'+(LANG==="bn"?"যোগাযোগ":"Contact")+'</a></div>'
    +'<div class="fb"><span>&copy; '+new Date().getFullYear()+' Cinetorium</span></div></footer>';
}
function subBtn(c){var on=S.subsC.indexOf(c)>=0;return'<button class="pill sub'+(on?' on':'')+'" data-act="sub" data-c="'+esc(c)+'">'+(on?tx("subbed"):tx("sub"))+'</button>'}
function vTrend(){var l=sorted(niF(all()),"trend").slice(0,20);return header(tx("trend"),"")+(l.length?'<div class="rows">'+l.map(function(v,i){return rowv(v,i,{rank:i+1})}).join("")+'</div>':emptyHtml(tx("noneYet"),tx("soon")))}
function vSubs(){
  if(!S.subsC.length)return header(tx("subs"),"")+emptyHtml(tx("subEmpty"),tx("subHint"));
  var l=sorted(all().filter(function(v){return S.subsC.indexOf(v.c)>=0}),"new");
  return header(tx("subs"),"")+'<div class="chips" style="position:static">'+S.subsC.map(function(c){return'<button class="chip" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("")+'</div>'+(l.length?'<div class="grid" style="margin-top:14px">'+l.map(card).join("")+'</div>':emptyHtml(tx("noVid"),""))}
function vNew(){
  var l=sorted(all().filter(function(v){return v.d&&v.d>S.seen}),"new");var out;
  if(l.length)out=header(tx("sinceVisit"),tx("sinceN",l.length))+'<div class="grid">'+l.map(card).join("")+'</div>';
  else out=header(tx("newVids"),"")+emptyHtml(tx("allCaught"),tx("caughtP"))+(all().length?shelf(tx("latest"),sorted(all(),"new").slice(0,8)):"");
  S.seen=Date.now();save();setTimeout(side,0);return out}
function vList(kind){
  var l,title=tx(kind==="hist"?"hist":kind),acts="";
  if(kind==="liked")l=ids(S.likes).reverse();else if(kind==="later")l=ids(S.later).reverse();else if(kind==="hist")l=ids(S.hist);else l=ids(S.queue);
  if(kind==="hist")acts='<button class="pill" data-act="clearh">'+ic("trash")+tx("clear")+'</button>';
  if(kind==="queue")acts='<button class="pill" data-act="clearq">'+ic("trash")+tx("clear")+'</button>';
  if(l.length&&kind!=="hist")acts='<button class="pill sub" data-act="playlist" data-k="'+kind+'">'+ic("play")+tx("playAll")+'</button><button class="pill" data-act="playlist" data-k="'+kind+'" data-sh="1">'+ic("shuf")+tx("shuffle")+'</button>'+acts;
  var emp={liked:"empLiked",later:"empLater",hist:"empHist",queue:"empQ"}[kind];
  if(kind==="hist"&&l.length){var lt={},now=new Date(),t0=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime(),D1=864e5,gs=[[0,tx("hToday")],[1,tx("hYest")],[2,tx("hWeek")],[3,tx("hEarlier")]],bk=[[],[],[],[]],h="";
    S.log.forEach(function(e){lt[e.id]=Math.max(lt[e.id]||0,e.t)});
    l.forEach(function(v){var t=lt[v.id],g=!t?3:t>=t0?0:t>=t0-D1?1:t>=t0-6*D1?2:3;bk[g].push(v)});
    var n=0;gs.forEach(function(g){var x=bk[g[0]];if(!x.length)return;h+='<div class="dh" style="margin:16px 0 6px"><span><b>'+g[1]+'</b> · '+x.length+'</span></div><div class="rows">'+x.map(function(v){return rowv(v,n++)}).join("")+'</div>'});
    return header(title,tx("vids",l.length),acts)+h}
  return header(title,l.length?tx("vids",l.length):"",acts)+(l.length?'<div class="rows">'+l.map(function(v,i){return rowv(v,i)}).join("")+'</div>':emptyHtml(tx("empty"),tx(emp)))}
function plCard(p,i){var v=ids(p.items)[0];return'<div class="card plc" tabindex="0" role="button" data-tab="pl:'+esc(p.id)+'" style="--i:'+i+'"><div class="th">'+(v?art(v)+thumb(v):'<div class="stk" style="display:grid;place-items:center;color:var(--faint)">'+ic("plAdd")+'</div>')+'<div class="cn">'+p.items.length+'<small>'+(LANG==="bn"?"ভিডিও":"videos")+'</small></div></div><div class="ci"><div class="t">'+esc(p.n)+'</div></div></div>'}
function vPlaylists(){return header(tx("playlists"),"",'<button class="pill sub" data-act="newpl">'+ic("add")+tx("newPl")+'</button>')+(S.pl.length?'<div class="grid">'+S.pl.map(plCard).join("")+'</div>':emptyHtml(tx("empty"),tx("noPl")))}
function vPl(id){
  var p=getPl(id);if(!p){V.tab="playlists";return vPlaylists()}
  var l=ids(p.items);
  var acts=(l.length?'<button class="pill sub" data-act="playlist" data-k="pl" data-p="'+esc(id)+'">'+ic("play")+tx("playAll")+'</button><button class="pill" data-act="playlist" data-k="pl" data-p="'+esc(id)+'" data-sh="1">'+ic("shuf")+tx("shuffle")+'</button>':"")+(l.length?'<button class="pill" data-act="plshare" data-p="'+esc(id)+'">'+ic("share")+tx("plShare")+'</button>':"")+'<button class="pill" data-act="renpl" data-p="'+esc(id)+'">'+ic("edit")+tx("rename")+'</button><button class="pill" data-act="delpl" data-p="'+esc(id)+'">'+ic("trash")+tx("delPl")+'</button>';
  return header(esc(p.n),tx("vids",l.length),acts)+(l.length>1?progBar(listProg(l)):"")+(l.length?'<div class="rows">'+l.map(function(v,i){return rowv(v,i,{pid:id,acts:'<button class="ibs" data-act="mv" data-d="-1" data-p="'+esc(id)+'" data-id="'+esc(v.id)+'" aria-label="'+tx("moveUp")+'"'+(i?'':' disabled')+'>'+ic("up")+'</button><button class="ibs flip" data-act="mv" data-d="1" data-p="'+esc(id)+'" data-id="'+esc(v.id)+'" aria-label="'+tx("moveDown")+'"'+(i<l.length-1?'':' disabled')+'>'+ic("up")+'</button>'})}).join("")+'</div>':emptyHtml(tx("empty"),tx("empLater")))}
var BNM={"ক":"k","খ":"k","গ":"g","ঘ":"g","ঙ":"n","চ":"c","ছ":"c","জ":"j","ঝ":"j","ঞ":"n","ট":"t","ঠ":"t","ড":"d","ঢ":"d","ণ":"n","ত":"t","থ":"t","দ":"d","ধ":"d","ন":"n","প":"p","ফ":"p","ব":"b","ভ":"b","ম":"m","য":"j","র":"r","ল":"l","শ":"s","ষ":"s","স":"s","হ":"","ড়":"r","ঢ়":"r","য়":"","ৎ":"t","ং":"n"};
function sk(x){x=String(x).toLowerCase().replace(/[\u0980-\u09FF]/g,function(c){return BNM[c]||""});return x.replace(/(sh|ch|th|dh|bh|kh|gh|ph|jh)/g,function(m){return m[0]}).replace(/ng/g,"n").replace(/[fv]/g,function(c){return c==="f"?"p":"b"}).replace(/z/g,"j").replace(/q/g,"k").replace(/[^a-z]/g,"").replace(/[aeiouhyw]/g,"").replace(/(.)\1+/g,"$1")}
function skMatch(q,v){if(/[\u0980-\u09FF]/.test(q))return false;var ws=String(q).toLowerCase().split(/\s+/).filter(Boolean),h=sk(v.t+" "+(v.c||""));return ws.length>0&&ws.every(function(w){var k=sk(w);return k.length>=2&&h.indexOf(k)>=0})}
function matchList(q){var ws=words(q);if(!ws.length)return[];return all().map(function(v){var hay=words(v.t+" "+(v.c||"")),t=String(v.t).toLowerCase(),ok=ws.every(function(w){return hay.some(function(h){return h.indexOf(w)>=0})});if(!ok){if(skMatch(q,v))return{v:v,s:0};return null}var s=(t.indexOf(ws[0])===0?3:0)+(v.c&&String(v.c).toLowerCase()===q.toLowerCase()?2:0)+ws.length;return{v:v,s:s}}).filter(Boolean).sort(function(a,b){return b.s-a.s||b.v.n-a.v.n}).map(function(o){return o.v})}
function vSearch(){
  var l=matchList(V.term),cats=[ALL];l.forEach(function(v){if(v.c&&cats.indexOf(v.c)<0)cats.push(v.c)});
  if(cats.indexOf(V.cat)<0)V.cat=ALL;if(V.cat!==ALL)l=l.filter(function(v){return v.c===V.cat});l=durF(l);
  if(V.sort!=="rel")l=sorted(l,V.sort);
  var opts=[["rel",tx("sortRel")]].concat(sortOpts());
  return header(tx("results"),'“'+esc(V.term)+'” • '+tx("vids",l.length),sortSel(V.sort,opts))+durHtml()+(cats.length>2?'<div class="chips" style="position:static;padding-top:6px">'+cats.map(function(c){return'<button class="chip'+(c===V.cat?' on':'')+'" data-cs="'+esc(c)+'">'+esc(c===ALL?tx("all"):c)+'</button>'}).join("")+'</div>':"")+(l.length?'<div class="rows" style="margin-top:12px">'+l.map(function(v,i){return rowv(v,i,{q:V.term})}).join("")+'</div>':emptyHtml(tx("noVid"),tx("tryOther")))}
function vYou(){
  function t(tab,icon,label,sub){return'<button class="tile" data-tab="'+tab+'"><span class="ti">'+ic(icon)+'</span><b>'+label+'</b><span>'+sub+'</span></button>'}
  return'<div class="vh"><div style="display:flex;gap:16px;align-items:center">'+myAv("lg","width:64px;height:64px;font-size:28px")+'<div><h1>'+esc(me())+'</h1><p>'+esc(S.bio||tx("libH"))+'</p><div class="pst"><span><b>'+S.hist.length+'</b> '+tx("stW")+'</span><span><b>'+S.likes.length+'</b> '+tx("stL")+'</span><span><b>'+S.pl.length+'</b> '+tx("stP")+'</span></div></div></div><div class="acts"><button class="pill" data-act="settings">'+ic("edit")+tx("profile")+'</button></div></div>'
   +'<div class="tiles">'+t("liked","like",tx("liked"),tx("vids",S.likes.length))+t("later","later",tx("later"),tx("vids",S.later.length))+t("hist","hist",tx("hist"),tx("vids",S.hist.length))+t("queue","queue",tx("queue"),tx("vids",S.queue.length))+t("playlists","plAdd",tx("playlists"),String(S.pl.length))+t("stats","chart",tx("stats"),tx("plays")+": "+S.log.length)+'</div>'}
function vStats(){
  var log=S.log,uniq={},cats={},days={},i;
  log.forEach(function(e){uniq[e.id]=1;var v=find(e.id);if(v&&v.c)cats[v.c]=(cats[v.c]||0)+1;days[dkey(e.t)]=(days[dkey(e.t)]||0)+1});
  if(!log.length)return header(tx("stats"),"")+goalHtml()+emptyHtml(tx("empty"),tx("noStats"));
  var st=0,d=new Date();if(!days[dkey(d)])d.setDate(d.getDate()-1);while(days[dkey(d)]){st++;d.setDate(d.getDate()-1)}
  var ser=[],mx=1;for(i=13;i>=0;i--){var dd=new Date();dd.setDate(dd.getDate()-i);var c=days[dkey(dd)]||0;ser.push({d:dd.getDate(),c:c});if(c>mx)mx=c}
  var W=560,H=170,bw=28,gap=(W-14*bw)/13,svg='<svg class="chart" viewBox="0 0 '+W+' '+(H+24)+'" width="100%" style="max-width:640px;display:block" role="img" aria-label="'+tx("last14")+'"><line x1="0" y1="'+H+'" x2="'+W+'" y2="'+H+'" stroke="var(--line2)"/>';
  ser.forEach(function(s,k){var h=Math.max(s.c?6:0,Math.round((H-22)*s.c/mx)),x=k*(bw+gap);svg+='<rect x="'+x.toFixed(1)+'" y="'+(H-h)+'" width="'+bw+'" height="'+h+'" rx="6" style="fill:var(--ac1)"/>'+(s.c?'<text x="'+(x+bw/2).toFixed(1)+'" y="'+(H-h-6)+'" text-anchor="middle">'+s.c+'</text>':"")+'<text x="'+(x+bw/2).toFixed(1)+'" y="'+(H+16)+'" text-anchor="middle">'+s.d+'</text>'});
  svg+='</svg>';
  var cl=Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).slice(0,6),cm=cats[cl[0]]||1;
  return header(tx("stats"),"")+goalHtml()+'<div class="stat"><div class="sc"><b>'+Object.keys(uniq).length+'</b><span>'+tx("watched")+'</span></div><div class="sc"><b>'+log.length+'</b><span>'+tx("plays")+'</span></div><div class="sc"><b>'+st+'</b><span>'+tx("streak")+'</span></div><div class="sc"><b>'+cl.length+'</b><span>'+tx("catsE")+'</span></div></div>'
   +'<div class="panel"><h3>'+tx("last14")+'</h3>'+svg+'</div>'+(cl.length?'<div class="panel"><h3>'+tx("topCats")+'</h3>'+cl.map(function(c){return'<div class="hbar"><span>'+esc(c)+'</span><div class="tr"><i style="width:'+Math.round(100*cats[c]/cm)+'%"></i></div><b>'+cats[c]+'</b></div>'}).join("")+'</div>':"")}
function lazyGrids(root){var P=24;root.querySelectorAll(".grid").forEach(function(g){var c=[].slice.call(g.children).filter(function(x){return x.classList.contains("card")});if(c.length<=P+6)return;var n=P,io=null,b=document.createElement("button");c.slice(n).forEach(function(x){x.hidden=true});b.type="button";b.className="pill more-b";
    function lab(){b.textContent=tx("moreV")+" ("+(c.length-n)+")"}
    function more(){c.slice(n,n+P).forEach(function(x){x.hidden=false});n+=P;if(n>=c.length){b.remove();if(io)io.disconnect()}else lab()}
    lab();b.onclick=more;g.parentNode.insertBefore(b,g.nextSibling);
    if("IntersectionObserver" in window){io=new IntersectionObserver(function(e){if(e[0].isIntersecting)more()},{rootMargin:"500px"});io.observe(b)}})}
function render(){
  var t=V.tab,h;
  if(t==="home")h=vHome();else if(t==="trend")h=vTrend();else if(t==="subs")h=vSubs();else if(t==="new")h=vNew();else if(t==="playlists")h=vPlaylists();else if(/^pl:/.test(t))h=vPl(t.slice(3));else if(t==="series")h=vSeriesTab();else if(/^ser:/.test(t))h=vSer(t.slice(4));else if(t==="offline")h=vOffline();
  else if(t==="search")h=vSearch();else if(t==="yt")h=vYt();else if(t==="you")h=vYou();else if(t==="stats")h=vStats();else h=vList(t);
  if(LOADING&&!VIDEOS.length&&(t==="home"||t==="trend"||t==="new"||t==="search"))h=skelHtml();
  var cc=$("content");cc.innerHTML=h;lazyGrids(cc);heroInit();side();paintMe();badge();
}
function go(tab,o){
  o=o||{};V.tab=tab;V.cat=o.cat||ALL;if(o.term!==undefined)V.term=o.term;  if(tab==="home"||tab==="search"){if(V.sort==="rel"&&tab==="home")V.sort="new"}
  if(!$("watch").hidden&&!$("watch").classList.contains("mini")){if(cur&&pv&&!pv.paused&&!pv.ended){$("watch").classList.add("mini");$("watch").classList.remove("theater");$("content").hidden=false}else closeWatch()}
  $("content").hidden=false;document.body.classList.remove("open","sr");closeSug();if(tab!=="search")$("q").value="";render();window.scrollTo(0,0)}
